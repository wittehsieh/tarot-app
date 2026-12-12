(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",df=0,Yc=1,uf=2,Dd=1,ff=2,Zn=3,Di=0,Zt=1,ii=2,Pi=0,Is=1,tl=2,Zc=3,jc=4,pf=5,$i=100,mf=101,gf=102,_f=103,vf=104,xf=200,Sf=201,Mf=202,yf=203,nl=204,il=205,bf=206,Ef=207,Tf=208,wf=209,Af=210,Cf=211,Rf=212,Pf=213,Lf=214,sl=0,rl=1,al=2,Fs=3,ol=4,ll=5,cl=6,hl=7,Ud=0,If=1,Df=2,Li=0,Uf=1,Nf=2,Ff=3,Nd=4,Bf=5,Of=6,kf=7,Fd=300,Bs=301,Os=302,dl=303,ul=304,Qa=306,fl=1e3,Qi=1001,pl=1002,nn=1003,zf=1004,Gr=1005,Un=1006,uo=1007,Ji=1008,hi=1009,Bd=1010,Od=1011,Cr=1012,ic=1013,is=1014,Nn=1015,Ur=1016,sc=1017,rc=1018,ks=1020,kd=35902,zd=1021,Gd=1022,yn=1023,Hd=1024,Vd=1025,Ds=1026,zs=1027,ac=1028,oc=1029,Wd=1030,lc=1031,cc=1033,xa=33776,Sa=33777,Ma=33778,ya=33779,ml=35840,gl=35841,_l=35842,vl=35843,xl=36196,Sl=37492,Ml=37496,yl=37808,bl=37809,El=37810,Tl=37811,wl=37812,Al=37813,Cl=37814,Rl=37815,Pl=37816,Ll=37817,Il=37818,Dl=37819,Ul=37820,Nl=37821,ba=36492,Fl=36494,Bl=36495,Xd=36283,Ol=36284,kl=36285,zl=36286,Gf=3200,Hf=3201,qd=0,Vf=1,bi="",gt="srgb",Ks="srgb-linear",Ja="linear",tt="srgb",ds=7680,Kc=519,Wf=512,Xf=513,qf=514,$d=515,$f=516,Yf=517,Zf=518,jf=519,Qc=35044,Nr=35048,Jc="300 es",si=2e3,Ua=2001;class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const Mr=Math.PI/180,Gs=180/Math.PI;function Js(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function hc(i,e){return(i%e+e)%e}function Kf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qf(i,e,t){return i!==e?(t-i)/(e-i):0}function yr(i,e,t){return(1-t)*i+t*e}function Jf(i,e,t,n){return yr(i,e,1-Math.exp(-t*n))}function ep(i,e=1){return e-Math.abs(hc(i,e*2)-e)}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ip(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sp(i,e){return i+Math.random()*(e-i)}function rp(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(eh=i);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(i){return i*Mr}function lp(i){return i*Gs}function cp(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),c=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*c,l*d,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*d,o*h);break;case"ZXZ":i.set(l*d,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*g,l*p,o*h);break;case"YXY":i.set(l*p,o*c,l*g,o*h);break;case"ZYZ":i.set(l*g,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function As(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yd={DEG2RAD:Mr,RAD2DEG:Gs,generateUUID:Js,clamp:Ot,euclideanModulo:hc,mapLinear:Kf,inverseLerp:Qf,lerp:yr,damp:Jf,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:cp,ceilPowerOfTwo:hp,floorPowerOfTwo:dp,setQuaternionFromProperEuler:up,normalize:Nt,denormalize:As};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,n,s,r,a,o,l,h){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],S=s[4],v=s[7],C=s[2],T=s[5],w=s[8];return r[0]=a*_+o*M+l*C,r[3]=a*m+o*S+l*T,r[6]=a*f+o*v+l*w,r[1]=h*_+c*M+d*C,r[4]=h*m+c*S+d*T,r[7]=h*f+c*v+d*w,r[2]=u*_+p*M+g*C,r[5]=u*m+p*S+g*T,r[8]=u*f+p*v+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*r,p=h*r-a*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*h-c*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(c*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-h*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fo.makeScale(e,t)),this}rotate(e){return this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new Ne;function Zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){const i=Rr("canvas");return i.style.display="block",i}const th={};function vr(i){i in th||(th[i]=!0,console.warn(i))}function pp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ye={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Ja:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Ks]:{primaries:nh,whitePoint:sh,transfer:Ja,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:nh,whitePoint:sh,transfer:tt,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});let us;class _p{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{us===void 0&&(us=Rr("canvas")),us.width=e.width,us.height=e.height;const n=us.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vp=0;class jd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_p.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xp=0;class wt extends Qs{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=Qi,s=Qi,r=Un,a=Ji,o=yn,l=hi,h=wt.DEFAULT_ANISOTROPY,c=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Js(),this.name="",this.source=new jd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Fd;wt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,s=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(h+1)/2,v=(p+1)/2,C=(f+1)/2,T=(c+u)/4,w=(d+_)/4,R=(g+m)/4;return S>v&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=w/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-c)/M,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends Qs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends Sp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kd extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mp extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3];const u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||h!==p||c!==g){let m=1-o;const f=l*u+h*p+c*g+d*_,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const C=Math.sqrt(S),T=Math.atan2(C,f*M);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}const v=o*M;if(l=l*m+u*v,h=h*m+p*v,c=c*m+g*v,d=d*m+_*v,m===1-o){const C=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=C,h*=C,c*=C,d*=C}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+c*d+l*p-h*u,e[t+1]=l*g+c*u+h*d-o*p,e[t+2]=h*g+c*p+o*u-l*d,e[t+3]=c*g-o*d-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d-u*p*g;break;case"YXZ":this._x=u*c*d+h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d+u*p*g;break;case"ZXY":this._x=u*c*d-h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d-u*p*g;break;case"ZYX":this._x=u*c*d-h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d+u*p*g;break;case"YZX":this._x=u*c*d+h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d-u*p*g;break;case"XZY":this._x=u*c*d-h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new N,oh=new Ui;class cs{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Vr.subVectors(this.max,or),fs.subVectors(e.a,or),ps.subVectors(e.b,or),ms.subVectors(e.c,or),pi.subVectors(ps,fs),mi.subVectors(ms,ps),Bi.subVectors(fs,ms);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Bi.z,Bi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Bi.z,0,-Bi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Bi.y,Bi.x,0];return!go(t,fs,ps,ms,Vr)||(t=[1,0,0,0,1,0,0,0,1],!go(t,fs,ps,ms,Vr))?!1:(Wr.crossVectors(pi,mi),t=[Wr.x,Wr.y,Wr.z],go(t,fs,ps,ms,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wn=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,Hr=new cs,fs=new N,ps=new N,ms=new N,pi=new N,mi=new N,Bi=new N,or=new N,Vr=new N,Wr=new N,Oi=new N;function go(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);const o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),h=t.dot(Oi),c=n.dot(Oi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const yp=new cs,lr=new N,_o=new N;class er{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);const t=lr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(_o)),this.expandByPoint(lr.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new N,vo=new N,Xr=new N,gi=new N,xo=new N,qr=new N,So=new N;class dc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(vo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=gi.dot(this.direction),l=-gi.dot(Xr),h=gi.lengthSq(),c=Math.abs(1-a*a);let d,u,p,g;if(c>0)if(d=a*l-o,u=a*o-l,g=r*c,d>=0)if(u>=-g)if(u<=g){const _=1/c;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vo).addScaledVector(Xr,u),p}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){xo.subVectors(t,e),qr.subVectors(n,e),So.crossVectors(xo,qr);let a=this.direction.dot(So),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,e);const l=o*this.direction.dot(qr.crossVectors(gi,qr));if(l<0)return null;const h=o*this.direction.dot(xo.cross(gi));if(h<0||l+h>a)return null;const c=-o*gi.dot(So);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class et{constructor(e,t,n,s,r,a,o,l,h,c,d,u,p,g,_,m){et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,d,u,p,g,_,m)}set(e,t,n,s,r,a,o,l,h,c,d,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*c,p=a*d,g=o*c,_=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=p+g*h,t[5]=u-_*h,t[9]=-o*l,t[2]=_-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){const u=l*c,p=l*d,g=h*c,_=h*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*c,p=l*d,g=h*c,_=h*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*c,t[9]=_-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*c,p=a*d,g=o*c,_=o*d;t[0]=l*c,t[4]=g*h-p,t[8]=u*h+_,t[1]=l*d,t[5]=_*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*h,g=o*l,_=o*h;t[0]=l*c,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,p=a*h,g=o*l,_=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+_,t[5]=a*c,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*c,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Ep)}lookAt(e,t,n){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),_i.crossVectors(n,Kt),_i.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),_i.crossVectors(n,Kt)),_i.normalize(),$r.crossVectors(Kt,_i),s[0]=_i.x,s[4]=$r.x,s[8]=Kt.x,s[1]=_i.y,s[5]=$r.y,s[9]=Kt.y,s[2]=_i.z,s[6]=$r.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],S=n[7],v=n[11],C=n[15],T=s[0],w=s[4],R=s[8],b=s[12],x=s[1],P=s[5],B=s[9],F=s[13],G=s[2],X=s[6],V=s[10],Q=s[14],H=s[3],ie=s[7],ae=s[11],_e=s[15];return r[0]=a*T+o*x+l*G+h*H,r[4]=a*w+o*P+l*X+h*ie,r[8]=a*R+o*B+l*V+h*ae,r[12]=a*b+o*F+l*Q+h*_e,r[1]=c*T+d*x+u*G+p*H,r[5]=c*w+d*P+u*X+p*ie,r[9]=c*R+d*B+u*V+p*ae,r[13]=c*b+d*F+u*Q+p*_e,r[2]=g*T+_*x+m*G+f*H,r[6]=g*w+_*P+m*X+f*ie,r[10]=g*R+_*B+m*V+f*ae,r[14]=g*b+_*F+m*Q+f*_e,r[3]=M*T+S*x+v*G+C*H,r[7]=M*w+S*P+v*X+C*ie,r[11]=M*R+S*B+v*V+C*ae,r[15]=M*b+S*F+v*Q+C*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*h*d-r*o*u+n*h*u+s*o*p-n*l*p)+_*(+t*l*p-t*h*u+r*a*u-s*a*p+s*h*c-r*l*c)+m*(+t*h*d-t*o*p-r*a*d+n*a*p+r*o*c-n*h*c)+f*(-s*o*c-t*l*d+t*o*u+s*a*d-n*a*u+n*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=d*m*h-_*u*h+_*l*p-o*m*p-d*l*f+o*u*f,S=g*u*h-c*m*h-g*l*p+a*m*p+c*l*f-a*u*f,v=c*_*h-g*d*h+g*o*p-a*_*p-c*o*f+a*d*f,C=g*d*l-c*_*l-g*o*u+a*_*u+c*o*m-a*d*m,T=t*M+n*S+s*v+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=M*w,e[1]=(_*u*r-d*m*r-_*s*p+n*m*p+d*s*f-n*u*f)*w,e[2]=(o*m*r-_*l*r+_*s*h-n*m*h-o*s*f+n*l*f)*w,e[3]=(d*l*r-o*u*r-d*s*h+n*u*h+o*s*p-n*l*p)*w,e[4]=S*w,e[5]=(c*m*r-g*u*r+g*s*p-t*m*p-c*s*f+t*u*f)*w,e[6]=(g*l*r-a*m*r-g*s*h+t*m*h+a*s*f-t*l*f)*w,e[7]=(a*u*r-c*l*r+c*s*h-t*u*h-a*s*p+t*l*p)*w,e[8]=v*w,e[9]=(g*d*r-c*_*r-g*n*p+t*_*p+c*n*f-t*d*f)*w,e[10]=(a*_*r-g*o*r+g*n*h-t*_*h-a*n*f+t*o*f)*w,e[11]=(c*o*r-a*d*r-c*n*h+t*d*h+a*n*p-t*o*p)*w,e[12]=C*w,e[13]=(c*_*s-g*d*s+g*n*u-t*_*u-c*n*m+t*d*m)*w,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*w,e[15]=(a*d*s-c*o*s+c*n*l-t*d*l-a*n*u+t*o*u)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,d=o+o,u=r*h,p=r*c,g=r*d,_=a*c,m=a*d,f=o*d,M=l*h,S=l*c,v=l*d,C=n.x,T=n.y,w=n.z;return s[0]=(1-(_+f))*C,s[1]=(p+v)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(u+f))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+S)*w,s[9]=(m-M)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const a=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);const h=1/r,c=1/a,d=1/o;return pn.elements[0]*=h,pn.elements[1]*=h,pn.elements[2]*=h,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=si){const l=this.elements,h=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let p,g;if(o===si)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ua)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si){const l=this.elements,h=1/(t-e),c=1/(n-s),d=1/(a-r),u=(t+e)*h,p=(n+s)*c;let g,_;if(o===si)g=(a+r)*d,_=-2*d;else if(o===Ua)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new N,pn=new et,bp=new N(0,0,0),Ep=new N(1,1,1),_i=new N,$r=new N,Kt=new N,lh=new et,ch=new Ui;class kn{constructor(e=0,t=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tp=0;const hh=new N,_s=new Ui,qn=new et,Yr=new N,cr=new N,wp=new N,Ap=new Ui,dh=new N(1,0,0),uh=new N(0,1,0),fh=new N(0,0,1),ph={type:"added"},Cp={type:"removed"},vs={type:"childadded",child:null},Mo={type:"childremoved",child:null};class vt extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new N,t=new kn,n=new Ui,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Ne}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(cr,Yr,this.up):qn.lookAt(Yr,cr,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(qn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cp),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new N(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new N,$n=new N,yo=new N,Yn=new N,xs=new N,Ss=new N,mh=new N,bo=new N,Eo=new N,To=new N,wo=new nt,Ao=new nt,Co=new nt;class xn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),$n.subVectors(n,t),yo.subVectors(e,t);const a=mn.dot(mn),o=mn.dot($n),l=mn.dot(yo),h=$n.dot($n),c=$n.dot(yo),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(h*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wo.setScalar(0),Ao.setScalar(0),Co.setScalar(0),wo.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Co.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wo,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Co,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),$n.subVectors(e,t),mn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),mn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;xs.subVectors(s,n),Ss.subVectors(r,n),bo.subVectors(e,n);const l=xs.dot(bo),h=Ss.dot(bo);if(l<=0&&h<=0)return t.copy(n);Eo.subVectors(e,s);const c=xs.dot(Eo),d=Ss.dot(Eo);if(c>=0&&d<=c)return t.copy(s);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(xs,a);To.subVectors(e,r);const p=xs.dot(To),g=Ss.dot(To);if(g>=0&&p<=g)return t.copy(r);const _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(Ss,o);const m=c*g-p*d;if(m<=0&&d-c>=0&&p-g>=0)return mh.subVectors(r,s),o=(d-c)/(d-c+(p-g)),t.copy(s).addScaledVector(mh,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(xs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=hc(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Ye.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Ot(Pt.r*255,0,255))*65536+Math.round(Ot(Pt.g*255,0,255))*256+Math.round(Ot(Pt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Pt.copy(this),t);const n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=gt){Ye.fromWorkingColorSpace(Pt.copy(this),e);const t=Pt.r,n=Pt.g,s=Pt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Zr);const n=yr(vi.h,Zr.h,t),s=yr(vi.s,Zr.s,t),r=yr(vi.l,Zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new Ge;Ge.NAMES=Qd;let Rp=0;class tr extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Js(),this.name="",this.blending=Is,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ri extends tr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new N,jr=new Ve;class En{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=As(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=As(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=As(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=As(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=As(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class Jd extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class eu extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Pp=0;const an=new et,Po=new vt,Ms=new N,Qt=new cs,hr=new cs,bt=new N;class hn extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?eu:Jd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Qt.min,hr.min),Qt.expandByPoint(bt),bt.addVectors(Qt.max,hr.max),Qt.expandByPoint(bt)):(Qt.expandByPoint(hr.min),Qt.expandByPoint(hr.max))}Qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)bt.fromBufferAttribute(o,h),l&&(Ms.fromBufferAttribute(e,h),bt.add(Ms)),s=Math.max(s,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const h=new N,c=new N,d=new N,u=new Ve,p=new Ve,g=new Ve,_=new N,m=new N;function f(R,b,x){h.fromBufferAttribute(n,R),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),c.sub(h),d.sub(h),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(P),o[R].add(_),o[b].add(_),o[x].add(_),l[R].add(m),l[b].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){const x=M[R],P=x.start,B=x.count;for(let F=P,G=P+B;F<G;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new N,v=new N,C=new N,T=new N;function w(R){C.fromBufferAttribute(s,R),T.copy(C);const b=o[R];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(T,b);const P=v.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,P)}for(let R=0,b=M.length;R<b;++R){const x=M[R],P=x.start,B=x.count;for(let F=P,G=P+B;F<G;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,h=new N,c=new N,d=new N;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let f=0;f<c;f++)u[g++]=h[p++]}return new En(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,n);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){const u=h[c],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const p=h[d];c.push(p.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],d=r[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new et,ki=new dc,Kr=new er,_h=new N,Qr=new N,Jr=new N,ea=new N,Lo=new N,ta=new N,vh=new N,na=new N;class _t extends vt{constructor(e=new hn,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],d=r[l];c!==0&&(Lo.fromBufferAttribute(d,e),a?ta.addScaledVector(Lo,c):ta.addScaledVector(Lo.sub(t),c))}t.add(ta)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Kr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Kr,_h)===null||ki.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(gh.copy(r).invert(),ki.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,C=S;v<C;v+=3){const T=o.getX(v),w=o.getX(v+1),R=o.getX(v+2);s=ia(this,f,e,n,h,c,d,T,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=ia(this,a,e,n,h,c,d,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,C=S;v<C;v+=3){const T=v,w=v+1,R=v+2;s=ia(this,f,e,n,h,c,d,T,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,S=m+1,v=m+2;s=ia(this,a,e,n,h,c,d,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Lp(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(na);return h<t.near||h>t.far?null:{distance:h,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,Qr),i.getVertexPosition(l,Jr),i.getVertexPosition(h,ea);const c=Lp(i,e,t,n,Qr,Jr,ea,vh);if(c){const d=new N;xn.getBarycoord(vh,Qr,Jr,ea,d),s&&(c.uv=xn.getInterpolatedAttribute(s,o,l,h,d,new Ve)),r&&(c.uv1=xn.getInterpolatedAttribute(r,o,l,h,d,new Ve)),a&&(c.normal=xn.getInterpolatedAttribute(a,o,l,h,d,new N),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new N,materialIndex:0};xn.getNormal(Qr,Jr,ea,u.normal),c.face=u,c.barycoord=d}return c}class Fr extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(d,2));function g(_,m,f,M,S,v,C,T,w,R,b){const x=v/w,P=C/R,B=v/2,F=C/2,G=T/2,X=w+1,V=R+1;let Q=0,H=0;const ie=new N;for(let ae=0;ae<V;ae++){const _e=ae*P-F;for(let Fe=0;Fe<X;Fe++){const je=Fe*x-B;ie[_]=je*M,ie[m]=_e*S,ie[f]=G,h.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=T>0?1:-1,c.push(ie.x,ie.y,ie.z),d.push(Fe/w),d.push(1-ae/R),Q+=1}}for(let ae=0;ae<R;ae++)for(let _e=0;_e<w;_e++){const Fe=u+_e+X*ae,je=u+_e+X*(ae+1),q=u+(_e+1)+X*(ae+1),te=u+(_e+1)+X*ae;l.push(Fe,je,te),l.push(je,q,te),H+=6}o.addGroup(p,H,b),p+=H,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ft(i){const e={};for(let t=0;t<i.length;t++){const n=Hs(i[t]);for(const s in n)e[s]=n[s]}return e}function Ip(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Dp={clone:Hs,merge:Ft};var Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends tr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class nu extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new N,xh=new Ve,Sh=new Ve;class Wt extends nu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,xh,Sh),t.subVectors(Sh,xh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,bs=1;class Fp extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wt(ys,bs,e,t);s.layers=this.layers,this.add(s);const r=new Wt(ys,bs,e,t);r.layers=this.layers,this.add(r);const a=new Wt(ys,bs,e,t);a.layers=this.layers,this.add(a);const o=new Wt(ys,bs,e,t);o.layers=this.layers,this.add(o);const l=new Wt(ys,bs,e,t);l.layers=this.layers,this.add(l);const h=new Wt(ys,bs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class iu extends wt{constructor(e,t,n,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bp extends ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new iu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Pi});r.uniforms.tEquirect.value=t;const a=new _t(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Un),new Fp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Io=new N,Op=new N,kp=new Ne;class Mi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Io.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||kp.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new er,sa=new N;class fc{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],M=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,u-h,m-p,v-f).normalize(),n[1].setComponents(l+r,u+h,m+p,v+f).normalize(),n[2].setComponents(l+a,u+c,m+g,v+M).normalize(),n[3].setComponents(l-a,u-c,m-g,v-M).normalize(),n[4].setComponents(l-o,u-d,m-_,v-S).normalize(),t===si)n[5].setComponents(l+o,u+d,m+_,v+S).normalize();else if(t===Ua)n[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class $t extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<c;f++){const M=f*u-a;for(let S=0;S<h;S++){const v=S*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const S=M+h*f,v=M+h*(f+1),C=M+1+h*(f+1),T=M+1+h*f;p.push(S,v,T),p.push(v,C,T)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Gp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:$p,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:jp,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:Jp,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:vm,envmap_fragment:xm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Mm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Im,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Bm,lights_physical_fragment:Om,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Gm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Qm,morphinstance_vertex:Jm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:_g,dithering_fragment:vg,dithering_pars_fragment:xg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:bg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:wg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Dg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:Bg,uv_vertex:Og,worldpos_vertex:kg,background_vert:zg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:jg,equirect_frag:Kg,linedashed_vert:Qg,linedashed_frag:Jg,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:d0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:v0,sprite_frag:x0},se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Ln={basic:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ft([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ft([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ft([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ft([se.points,se.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ft([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ft([se.common,se.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ft([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ft([se.sprite,se.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ft([se.common,se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ft([se.lights,se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Ln.physical={uniforms:Ft([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const ra={r:0,b:0,g:0},Gi=new kn,S0=new et;function M0(i,e,t,n,s,r,a){const o=new Ge(0);let l=r===!0?0:1,h,c,d=null,u=0,p=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function _(M){let S=!1;const v=g(M);v===null?f(o,l):v&&v.isColor&&(f(v,1),S=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===Qa)?(c===void 0&&(c=new _t(new Fr(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Hs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Gi.copy(S.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Gi)),c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==tt,(d!==v||u!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new _t(new $t(2,2),new zn({name:"BackgroundMaterial",uniforms:Hs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(v.colorSpace)!==tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function f(M,S){M.getRGB(ra,tu(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:_,addToRenderList:m}}function y0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(x,P,B,F,G){let X=!1;const V=d(F,B,P);r!==V&&(r=V,h(r.object)),X=p(x,F,B,G),X&&g(x,F,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(x,P,B,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function c(x){return i.deleteVertexArray(x)}function d(x,P,B){const F=B.wireframe===!0;let G=n[x.id];G===void 0&&(G={},n[x.id]=G);let X=G[P.id];X===void 0&&(X={},G[P.id]=X);let V=X[F];return V===void 0&&(V=u(l()),X[F]=V),V}function u(x){const P=[],B=[],F=[];for(let G=0;G<t;G++)P[G]=0,B[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:F,object:x,attributes:{},index:null}}function p(x,P,B,F){const G=r.attributes,X=P.attributes;let V=0;const Q=B.getAttributes();for(const H in Q)if(Q[H].location>=0){const ae=G[H];let _e=X[H];if(_e===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor)),ae===void 0||ae.attribute!==_e||_e&&ae.data!==_e.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(x,P,B,F){const G={},X=P.attributes;let V=0;const Q=B.getAttributes();for(const H in Q)if(Q[H].location>=0){let ae=X[H];ae===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor));const _e={};_e.attribute=ae,ae&&ae.data&&(_e.data=ae.data),G[H]=_e,V++}r.attributes=G,r.attributesNum=V,r.index=F}function _(){const x=r.newAttributes;for(let P=0,B=x.length;P<B;P++)x[P]=0}function m(x){f(x,0)}function f(x,P){const B=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;B[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),G[x]!==P&&(i.vertexAttribDivisor(x,P),G[x]=P)}function M(){const x=r.newAttributes,P=r.enabledAttributes;for(let B=0,F=P.length;B<F;B++)P[B]!==x[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function S(x,P,B,F,G,X,V){V===!0?i.vertexAttribIPointer(x,P,B,G,X):i.vertexAttribPointer(x,P,B,F,G,X)}function v(x,P,B,F){_();const G=F.attributes,X=B.getAttributes(),V=P.defaultAttributeValues;for(const Q in X){const H=X[Q];if(H.location>=0){let ie=G[Q];if(ie===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),ie!==void 0){const ae=ie.normalized,_e=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;const je=Fe.buffer,q=Fe.type,te=Fe.bytesPerElement,ge=q===i.INT||q===i.UNSIGNED_INT||ie.gpuType===ic;if(ie.isInterleavedBufferAttribute){const re=ie.data,be=re.stride,Ce=ie.offset;if(re.isInstancedInterleavedBuffer){for(let Le=0;Le<H.locationSize;Le++)f(H.location+Le,re.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Le=0;Le<H.locationSize;Le++)S(H.location+Le,_e/H.locationSize,q,ae,be*te,(Ce+_e/H.locationSize*Le)*te,ge)}else{if(ie.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)f(H.location+re,ie.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<H.locationSize;re++)m(H.location+re);i.bindBuffer(i.ARRAY_BUFFER,je);for(let re=0;re<H.locationSize;re++)S(H.location+re,_e/H.locationSize,q,ae,_e*te,_e/H.locationSize*re*te,ge)}}else if(V!==void 0){const ae=V[Q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}M()}function C(){R();for(const x in n){const P=n[x];for(const B in P){const F=P[B];for(const G in F)c(F[G].object),delete F[G];delete P[B]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const B in P){const F=P[B];for(const G in F)c(F[G].object),delete F[G];delete P[B]}delete n[x.id]}function w(x){for(const P in n){const B=n[P];if(B[x.id]===void 0)continue;const F=B[x.id];for(const G in F)c(F[G].object),delete F[G];delete B[x.id]}}function R(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function b0(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),t.update(c,n,d))}function o(h,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g];t.update(p,n,1)}function l(h,c,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*u[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===Ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==hi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:C,maxSamples:T}}function T0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Mi,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const M=r?0:n,S=M*4;let v=f.clippingState||null;l.value=v,v=c(g,u,S,p);for(let C=0;C!==S;++C)v[C]=t[C];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==_;++S,v+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function w0(i){let e=new WeakMap;function t(a,o){return o===dl?a.mapping=Bs:o===ul&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===dl||o===ul)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Bp(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ru extends nu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Cs=4,Mh=[.125,.215,.35,.446,.526,.582],Yi=20,Do=new ru,yh=new Ge;let Uo=null,No=0,Fo=0,Bo=!1;const Xi=(1+Math.sqrt(5))/2,Es=1/Xi,bh=[new N(-Xi,Es,0),new N(Xi,Es,0),new N(-Es,0,Xi),new N(Es,0,Xi),new N(0,Xi,-Es),new N(0,Xi,Es),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,Fo),this._renderer.xr.enabled=Bo,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ur,format:yn,colorSpace:Ks,depthBuffer:!1},s=Th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,e,t)}return s}_compileMaterial(e){const t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,s){const o=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(yh),c.toneMapping=Li,c.autoClear=!1;const p=new ri({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new _t(new Fr,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(yh),_=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));const S=this._cubeSize;aa(s,M*S,f>2?S:0,S,S),c.setRenderTarget(s),_&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Bs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Do)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bh[(s-r-1)%bh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new _t(this._lodPlanes[s],h),u=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const f=[];let M=0;for(let w=0;w<Yi;++w){const R=w/_,b=Math.exp(-R*R/2);f.push(b),w===0?M+=b:w<m&&(M+=2*b)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const v=this._sizeLods[s],C=3*v*(s>S-Cs?s-S+Cs:0),T=4*(this._cubeSize-v);aa(t,C,T,3*v,2*v),l.setRenderTarget(t),l.render(d,Do)}}function A0(i){const e=[],t=[],n=[];let s=i;const r=i-Cs+1+Mh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Cs?l=Mh[a-i+Cs-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let T=0;T<p;T++){const w=T%3*2/3-1,R=T>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];M.set(b,_*g*T),S.set(u,m*g*T);const x=[T,T,T,T,T,T];v.set(x,f*g*T)}const C=new hn;C.setAttribute("position",new En(M,_)),C.setAttribute("uv",new En(S,m)),C.setAttribute("faceIndex",new En(v,f)),e.push(C),s>Cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Th(i,e,t){const n=new ss(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function C0(i,e,t){const n=new Float32Array(Yi),s=new N(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wh(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ah(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function R0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===dl||l===ul,c=l===Bs||l===Os;if(h||c){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Eh(i)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return h&&p&&p.height>0||c&&p&&s(p)?(t===null&&(t=new Eh(i)),d=h?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function P0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,e,t,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function h(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let S=0,v=M.length;S<v;S+=3){const C=M[S+0],T=M[S+1],w=M[S+2];u.push(C,T,T,w,w,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const C=S+0,T=S+1,w=S+2;u.push(C,T,T,w,w,C)}}else return;const m=new(Zd(u)?eu:Jd)(u,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function c(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function I0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function h(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function c(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)h(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function D0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,e,t){const n=new WeakMap,s=new nt;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const T=new Float32Array(v*C*4*d),w=new Kd(T,v,C,d);w.type=Nn,w.needsUpdate=!0;const R=S*4;for(let x=0;x<d;x++){const P=m[x],B=f[x],F=M[x],G=v*C*4*x;for(let X=0;X<P.count;X++){const V=X*R;p===!0&&(s.fromBufferAttribute(P,X),T[G+V+0]=s.x,T[G+V+1]=s.y,T[G+V+2]=s.z,T[G+V+3]=0),g===!0&&(s.fromBufferAttribute(B,X),T[G+V+4]=s.x,T[G+V+5]=s.y,T[G+V+6]=s.z,T[G+V+7]=0),_===!0&&(s.fromBufferAttribute(F,X),T[G+V+8]=s.x,T[G+V+9]=s.y,T[G+V+10]=s.z,T[G+V+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Ve(v,C)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N0(i,e,t,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}class au extends wt{constructor(e,t,n,s,r,a,o,l,h,c=Ds){if(c!==Ds&&c!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ds&&(n=is),n===void 0&&c===zs&&(n=ks),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ou=new wt,Ch=new au(1,1),lu=new Kd,cu=new Mp,hu=new iu,Rh=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);function nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function z0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),yt(t,n)}}function G0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),yt(t,n)}}function H0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),yt(t,n)}}function V0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function $0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function j0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=$d,r=Ch):r=ou,t.setTexture2D(e||r,s)}function Q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cu,s)}function J0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hu,s)}function e_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lu,s)}function t_(i){switch(i){case 5126:return F0;case 35664:return B0;case 35665:return O0;case 35666:return k0;case 35674:return z0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return $0;case 36294:return Y0;case 36295:return Z0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(i,e){i.uniform1fv(this.addr,e)}function i_(i,e){const t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function s_(i,e){const t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function r_(i,e){const t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){const t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o_(i,e){const t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l_(i,e){const t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c_(i,e){i.uniform1iv(this.addr,e)}function h_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function u_(i,e){i.uniform4iv(this.addr,e)}function f_(i,e){i.uniform1uiv(this.addr,e)}function p_(i,e){i.uniform2uiv(this.addr,e)}function m_(i,e){i.uniform3uiv(this.addr,e)}function g_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ou,r[a])}function v_(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cu,r[a])}function x_(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||hu,r[a])}function S_(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lu,r[a])}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return S_}}class y_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}}class b_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}}class E_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){const n=i.name,s=n.length;for(Oo.lastIndex=0;;){const r=Oo.exec(n),a=Oo.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Uh(t,h===void 0?new y_(o,i,e):new b_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new E_(o),Uh(t,d)),t=d}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);T_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const w_=37297;let A_=0;function C_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Fh=new Ne;function R_(i){Ye._getMatrix(Fh,Ye.workingColorSpace,i);const e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Ja:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+C_(i.getShaderSource(e),a)}else return s}function P_(i,e){const t=R_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L_(i,e){let t;switch(e){case Uf:t="Linear";break;case Nf:t="Reinhard";break;case Ff:t="Cineon";break;case Nd:t="ACESFilmic";break;case Of:t="AgX";break;case kf:t="Neutral";break;case Bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new N;function I_(){Ye.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function U_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xr(i){return i!==""}function Oh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(F_,O_)}const B_=new Map;function O_(i,e){let t=Oe[e];if(t===void 0){const n=B_.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(k_,z_)}function z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function G_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function H_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case Os:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function W_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ud:e="ENVMAP_BLENDING_MULTIPLY";break;case If:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function X_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function q_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=G_(t),h=H_(t),c=V_(t),d=W_(t),u=X_(t),p=D_(t),g=U_(r),_=s.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xr).join(`
`),f.length>0&&(f+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),f=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Li?L_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,P_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),a=Gl(a),a=Oh(a,t),a=kh(a,t),o=Gl(o),o=Oh(o,t),o=kh(o,t),a=zh(a),o=zh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+m+a,v=M+f+o,C=Nh(s,s.VERTEX_SHADER,S),T=Nh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(P){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(T).trim();let X=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{const Q=Bh(s,C,"vertex"),H=Bh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+Q+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||G==="")&&(V=!1);V&&(P.diagnostics={runnable:X,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(C),s.deleteShader(T),R=new Ea(s,_),b=N_(s,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,w_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let $_=0;class Y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z_(e),t.set(e,n)),n}}class Z_{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}}function j_(i,e,t,n,s,r,a){const o=new uc,l=new Y_,h=new Set,c=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,x,P,B,F){const G=B.fog,X=F.geometry,V=b.isMeshStandardMaterial?B.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=Q&&Q.mapping===Qa?Q.image.height:null,ie=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=ae!==void 0?ae.length:0;let Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let je,q,te,ge;if(ie){const Je=Ln[ie];je=Je.vertexShader,q=Je.fragmentShader}else je=b.vertexShader,q=b.fragmentShader,l.update(b),te=l.getVertexShaderID(b),ge=l.getFragmentShaderID(b);const re=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,ot=!!b.map,ke=!!b.matcap,it=!!Q,I=!!b.aoMap,Ut=!!b.lightMap,We=!!b.bumpMap,Xe=!!b.normalMap,we=!!b.displacementMap,lt=!!b.emissiveMap,Ee=!!b.metalnessMap,A=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,Y=b.dispersion>0,j=b.iridescence>0,$=b.sheen>0,Me=b.transmission>0,ce=y&&!!b.anisotropyMap,fe=O&&!!b.clearcoatMap,$e=O&&!!b.clearcoatNormalMap,ee=O&&!!b.clearcoatRoughnessMap,pe=j&&!!b.iridescenceMap,Ae=j&&!!b.iridescenceThicknessMap,Re=$&&!!b.sheenColorMap,me=$&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Be=!!b.specularColorMap,st=!!b.specularIntensityMap,L=Me&&!!b.transmissionMap,le=Me&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,ue=b.alphaTest>0,he=!!b.alphaHash,De=!!b.extensions;let ft=Li;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ft=i.toneMapping);const Ct={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:q,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ks,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:ke,envMap:it,envMapMode:it&&Q.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:Ut,bumpMap:We,normalMap:Xe,displacementMap:u&&we,emissiveMap:lt,normalMapObjectSpace:Xe&&b.normalMapType===Vf,normalMapTangentSpace:Xe&&b.normalMapType===qd,metalnessMap:Ee,roughnessMap:A,anisotropy:y,anisotropyMap:ce,clearcoat:O,clearcoatMap:fe,clearcoatNormalMap:$e,clearcoatRoughnessMap:ee,dispersion:Y,iridescence:j,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:$,sheenColorMap:Re,sheenRoughnessMap:me,specularMap:qe,specularColorMap:Be,specularIntensityMap:st,transmission:Me,transmissionMap:L,thicknessMap:le,gradientMap:W,opaque:b.transparent===!1&&b.blending===Is&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:ue,alphaHash:he,combine:b.combine,mapUv:ot&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Ut&&_(b.lightMap.channel),bumpMapUv:We&&_(b.bumpMap.channel),normalMapUv:Xe&&_(b.normalMap.channel),displacementMapUv:we&&_(b.displacementMap.channel),emissiveMapUv:lt&&_(b.emissiveMap.channel),metalnessMapUv:Ee&&_(b.metalnessMap.channel),roughnessMapUv:A&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:fe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(b.sheenRoughnessMap.channel),specularMapUv:qe&&_(b.specularMap.channel),specularColorMapUv:Be&&_(b.specularColorMap.channel),specularIntensityMapUv:st&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:le&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Xe||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(ot||Z),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:be,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ii,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=h.has(1),Ct.vertexUv2s=h.has(2),Ct.vertexUv3s=h.has(3),h.clear(),Ct}function f(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)x.push(P),x.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(x,b),S(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function S(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const x=g[b.type];let P;if(x){const B=Ln[x];P=Dp.clone(B.uniforms)}else P=b.uniforms;return P}function C(b,x){let P;for(let B=0,F=c.length;B<F;B++){const G=c[B];if(G.cacheKey===x){P=G,++P.usedTimes;break}}return P===void 0&&(P=new q_(i,x,b,r),c.push(P)),P}function T(b){if(--b.usedTimes===0){const x=c.indexOf(b);c[x]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:R}}function K_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,p,g,_,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function h(d,u){t.length>1&&t.sort(d||Q_),n.length>1&&n.sort(u||Hh),s.length>1&&s.sort(u||Hh)}function c(){for(let d=e,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function J_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ev(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let nv=0;function iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){const e=new ev,t=tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new N);const s=new N,r=new et,a=new et;function o(h){let c=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,S=0,v=0,C=0,T=0,w=0;h.sort(iv);for(let b=0,x=h.length;b<x;b++){const P=h[b],B=P.color,F=P.intensity,G=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=B.r*F,d+=B.g*F,u+=B.b*F;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],F);w++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,H=t.get(P);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=V,p++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(F),V.distance=G,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const Q=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,Q.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=X,v++}_++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(B).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Q=P.shadow,H=t.get(P);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(F),V.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=w,n.version=nv++)}function l(h,c){let d=0,u=0,p=0,g=0,_=0;const m=c.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){const S=h[f];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Wh(i){const e=new sv(i),t=[],n=[];function s(c){h.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wh(i),e.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class av extends tr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ov extends tr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`;function hv(i,e,t){let n=new fc;const s=new Ve,r=new Ve,a=new nt,o=new av({depthPacking:Hf}),l=new ov,h={},c=t.maxTextureSize,d={[Di]:Zt,[Zt]:Di,[ii]:ii},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dd;let f=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=f!==Zn&&this.type===Zn,G=f===Zn&&this.type!==Zn;for(let X=0,V=T.length;X<V;X++){const Q=T[X],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ie=H.getFrameExtents();if(s.multiply(ie),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y)),H.map===null||F===!0||G===!0){const _e=this.type!==Zn?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new ss(s.x,s.y,_e),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const ae=H.getViewportCount();for(let _e=0;_e<ae;_e++){const Fe=H.getViewport(_e);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),B.viewport(a),H.updateMatrices(Q,_e),n=H.getFrustum(),v(w,R,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Zn&&M(H,R),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,x,P)};function M(T,w){const R=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ss(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,R,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,R,p,_,null)}function S(T,w,R,b){let x=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=R.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=x.uuid,F=w.uuid;let G=h[B];G===void 0&&(G={},h[B]=G);let X=G[F];X===void 0&&(X=x.clone(),G[F]=X,w.addEventListener("dispose",C)),x=X}if(x.visible=w.visible,x.wireframe=w.wireframe,b===Zn?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:d[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const B=i.properties.get(x);B.light=R}return x}function v(T,w,R,b,x){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const F=e.update(T),G=T.material;if(Array.isArray(G)){const X=F.groups;for(let V=0,Q=X.length;V<Q;V++){const H=X[V],ie=G[H.materialIndex];if(ie&&ie.visible){const ae=S(T,ie,b,x);T.onBeforeShadow(i,T,w,R,F,ae,H),i.renderBufferDirect(R,null,F,ae,T,H),T.onAfterShadow(i,T,w,R,F,ae,H)}}}else if(G.visible){const X=S(T,G,b,x);T.onBeforeShadow(i,T,w,R,F,X,null),i.renderBufferDirect(R,null,F,X,T,null),T.onAfterShadow(i,T,w,R,F,X,null)}}const B=T.children;for(let F=0,G=B.length;F<G;F++)v(B[F],w,R,b,x)}function C(T){T.target.removeEventListener("dispose",C);for(const R in h){const b=h[R],x=T.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const dv={[sl]:rl,[al]:cl,[ol]:hl,[Fs]:ll,[rl]:sl,[cl]:al,[hl]:ol,[ll]:Fs};function uv(i,e){function t(){let L=!1;const le=new nt;let W=null;const Z=new nt(0,0,0,0);return{setMask:function(ue){W!==ue&&!L&&(i.colorMask(ue,ue,ue,ue),W=ue)},setLocked:function(ue){L=ue},setClear:function(ue,he,De,ft,Ct){Ct===!0&&(ue*=ft,he*=ft,De*=ft),le.set(ue,he,De,ft),Z.equals(le)===!1&&(i.clearColor(ue,he,De,ft),Z.copy(le))},reset:function(){L=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,le=!1,W=null,Z=null,ue=null;return{setReversed:function(he){if(le!==he){const De=e.get("EXT_clip_control");le?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const ft=ue;ue=null,this.setClear(ft)}le=he},getReversed:function(){return le},setTest:function(he){he?re(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(he){W!==he&&!L&&(i.depthMask(he),W=he)},setFunc:function(he){if(le&&(he=dv[he]),Z!==he){switch(he){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=he}},setLocked:function(he){L=he},setClear:function(he){ue!==he&&(le&&(he=1-he),i.clearDepth(he),ue=he)},reset:function(){L=!1,W=null,Z=null,ue=null,le=!1}}}function s(){let L=!1,le=null,W=null,Z=null,ue=null,he=null,De=null,ft=null,Ct=null;return{setTest:function(Je){L||(Je?re(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Je){le!==Je&&!L&&(i.stencilMask(Je),le=Je)},setFunc:function(Je,dn,Hn){(W!==Je||Z!==dn||ue!==Hn)&&(i.stencilFunc(Je,dn,Hn),W=Je,Z=dn,ue=Hn)},setOp:function(Je,dn,Hn){(he!==Je||De!==dn||ft!==Hn)&&(i.stencilOp(Je,dn,Hn),he=Je,De=dn,ft=Hn)},setLocked:function(Je){L=Je},setClear:function(Je){Ct!==Je&&(i.clearStencil(Je),Ct=Je)},reset:function(){L=!1,le=null,W=null,Z=null,ue=null,he=null,De=null,ft=null,Ct=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,S=null,v=null,C=null,T=null,w=new Ge(0,0,0),R=0,b=!1,x=null,P=null,B=null,F=null,G=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Q=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Q>=2);let ie=null,ae={};const _e=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),je=new nt().fromArray(_e),q=new nt().fromArray(Fe);function te(L,le,W,Z){const ue=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<W;De++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return he}const ge={};ge[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Fs),We(!1),Xe(Yc),re(i.CULL_FACE),I(Pi);function re(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function be(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Ce(L,le){return d[L]!==le?(i.bindFramebuffer(L,le),d[L]=le,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Le(L,le){let W=p,Z=!1;if(L){W=u.get(le),W===void 0&&(W=[],u.set(le,W));const ue=L.textures;if(W.length!==ue.length||W[0]!==i.COLOR_ATTACHMENT0){for(let he=0,De=ue.length;he<De;he++)W[he]=i.COLOR_ATTACHMENT0+he;W.length=ue.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function ot(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const ke={[$i]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};ke[_f]=i.MIN,ke[vf]=i.MAX;const it={[xf]:i.ZERO,[Sf]:i.ONE,[Mf]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(L,le,W,Z,ue,he,De,ft,Ct,Je){if(L===Pi){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),L!==pf){if(L!==m||Je!==b){if((f!==$i||v!==$i)&&(i.blendEquation(i.FUNC_ADD),f=$i,v=$i),Je)switch(L){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,S=null,C=null,T=null,w.set(0,0,0),R=0,m=L,b=Je}return}ue=ue||le,he=he||W,De=De||Z,(le!==f||ue!==v)&&(i.blendEquationSeparate(ke[le],ke[ue]),f=le,v=ue),(W!==M||Z!==S||he!==C||De!==T)&&(i.blendFuncSeparate(it[W],it[Z],it[he],it[De]),M=W,S=Z,C=he,T=De),(ft.equals(w)===!1||Ct!==R)&&(i.blendColor(ft.r,ft.g,ft.b,Ct),w.copy(ft),R=Ct),m=L,b=!1}function Ut(L,le){L.side===ii?be(i.CULL_FACE):re(i.CULL_FACE);let W=L.side===Zt;le&&(W=!W),We(W),L.blending===Is&&L.transparent===!1?I(Pi):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function Xe(L){L!==df?(re(i.CULL_FACE),L!==P&&(L===Yc?i.cullFace(i.BACK):L===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),P=L}function we(L){L!==B&&(V&&i.lineWidth(L),B=L)}function lt(L,le,W){L?(re(i.POLYGON_OFFSET_FILL),(F!==le||G!==W)&&(i.polygonOffset(le,W),F=le,G=W)):be(i.POLYGON_OFFSET_FILL)}function Ee(L){L?re(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+X-1),ie!==L&&(i.activeTexture(L),ie=L)}function y(L,le,W){W===void 0&&(ie===null?W=i.TEXTURE0+X-1:W=ie);let Z=ae[W];Z===void 0&&(Z={type:void 0,texture:void 0},ae[W]=Z),(Z.type!==L||Z.texture!==le)&&(ie!==W&&(i.activeTexture(W),ie=W),i.bindTexture(L,le||ge[L]),Z.type=L,Z.texture=le)}function O(){const L=ae[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(L){je.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),je.copy(L))}function me(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function qe(L,le){let W=h.get(le);W===void 0&&(W=new WeakMap,h.set(le,W));let Z=W.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(le,L.name),W.set(L,Z))}function Be(L,le){const Z=h.get(le).get(L);l.get(le)!==Z&&(i.uniformBlockBinding(le,Z,L.__bindingPointIndex),l.set(le,Z))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ie=null,ae={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,S=null,v=null,C=null,T=null,w=new Ge(0,0,0),R=0,b=!1,x=null,P=null,B=null,F=null,G=null,je.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:be,bindFramebuffer:Ce,drawBuffers:Le,useProgram:ot,setBlending:I,setMaterial:Ut,setFlipSided:We,setCullFace:Xe,setLineWidth:we,setPolygonOffset:lt,setScissorTest:Ee,activeTexture:A,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:pe,texImage3D:Ae,updateUBOMapping:qe,uniformBlockBinding:Be,texStorage2D:$e,texStorage3D:ee,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:Re,viewport:me,reset:st}}function Xh(i,e,t,n){const s=fv(n);switch(t){case zd:return i*e;case Hd:return i*e;case Vd:return i*e*2;case ac:return i*e/s.components*s.byteLength;case oc:return i*e/s.components*s.byteLength;case Wd:return i*e*2/s.components*s.byteLength;case lc:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case cc:return i*e*4/s.components*s.byteLength;case xa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case ml:case _l:return Math.max(i,8)*Math.max(e,8)/2;case xl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Fl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xd:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fv(i){switch(i){case hi:case Bd:return{byteLength:1,components:1};case Cr:case Od:case Ur:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case is:case ic:case Nn:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function pv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ve,c=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):Rr("canvas")}function _(A,y,O){let Y=1;const j=Ee(A);if((j.width>O||j.height>O)&&(Y=O/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Y*j.width),Me=Math.floor(Y*j.height);d===void 0&&(d=g($,Me));const ce=y?g($,Me):d;return ce.width=$,ce.height=Me,ce.getContext("2d").drawImage(A,0,0,$,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Me+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,O,Y,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=y;if(y===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),y===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){const Me=j?Ja:Ye.getTransfer(Y);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Me===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(A,y){let O;return A?y===null||y===is||y===ks?O=i.DEPTH24_STENCIL8:y===Nn?O=i.DEPTH32F_STENCIL8:y===Cr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===is||y===ks?O=i.DEPTH_COMPONENT24:y===Nn?O=i.DEPTH_COMPONENT32F:y===Cr&&(O=i.DEPTH_COMPONENT16),O}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function T(A){const y=A.target;y.removeEventListener("dispose",T),R(y),y.isVideoTexture&&c.delete(y)}function w(A){const y=A.target;y.removeEventListener("dispose",w),x(y)}function R(A){const y=n.get(A);if(y.__webglInit===void 0)return;const O=A.source,Y=u.get(O);if(Y){const j=Y[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(A),Object.keys(Y).length===0&&u.delete(O)}n.remove(A)}function b(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const O=A.source,Y=u.get(O);delete Y[y.__cacheKey],a.memory.textures--}function x(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let j=0;j<y.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=A.textures;for(let Y=0,j=O.length;Y<j;Y++){const $=n.get(O[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[Y])}n.remove(A)}let P=0;function B(){P=0}function F(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function G(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function X(A,y){const O=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,A,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function V(A,y){const O=n.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Q(A,y){const O=n.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function H(A,y){const O=n.get(A);if(A.version>0&&O.__version!==A.version){te(O,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const ie={[fl]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},ae={[nn]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},_e={[Wf]:i.NEVER,[jf]:i.ALWAYS,[Xf]:i.LESS,[$d]:i.LEQUAL,[qf]:i.EQUAL,[Zf]:i.GEQUAL,[$f]:i.GREATER,[Yf]:i.NOTEQUAL};function Fe(A,y){if(y.type===Nn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Un||y.magFilter===uo||y.magFilter===Gr||y.magFilter===Ji||y.minFilter===Un||y.minFilter===uo||y.minFilter===Gr||y.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Gr&&y.minFilter!==Ji||y.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function je(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",T));const Y=y.source;let j=u.get(Y);j===void 0&&(j={},u.set(Y,j));const $=G(y);if($!==A.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[$].usedTimes++;const Me=j[A.__cacheKey];Me!==void 0&&(j[A.__cacheKey].usedTimes--,Me.usedTimes===0&&b(y)),A.__cacheKey=$,A.__webglTexture=j[$].texture}return O}function q(A,y,O){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const j=je(A,y),$=y.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+O);const Me=n.get($);if($.version!==Me.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const ce=Ye.getPrimaries(Ye.workingColorSpace),fe=y.colorSpace===bi?null:Ye.getPrimaries(y.colorSpace),$e=y.colorSpace===bi||ce===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ee=_(y.image,!1,s.maxTextureSize);ee=lt(y,ee);const pe=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type);let Re=S(y.internalFormat,pe,Ae,y.colorSpace,y.isVideoTexture);Fe(Y,y);let me;const qe=y.mipmaps,Be=y.isVideoTexture!==!0,st=Me.__version===void 0||j===!0,L=$.dataReady,le=C(y,ee);if(y.isDepthTexture)Re=v(y.format===zs,y.type),st&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,null));else if(y.isDataTexture)if(qe.length>0){Be&&st&&t.texStorage2D(i.TEXTURE_2D,le,Re,qe[0].width,qe[0].height);for(let W=0,Z=qe.length;W<Z;W++)me=qe[W],Be?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,pe,Ae,me.data);y.generateMipmaps=!1}else Be?(st&&t.texStorage2D(i.TEXTURE_2D,le,Re,ee.width,ee.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Be&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Re,qe[0].width,qe[0].height,ee.depth);for(let W=0,Z=qe.length;W<Z;W++)if(me=qe[W],y.format!==yn)if(pe!==null)if(Be){if(L)if(y.layerUpdates.size>0){const ue=Xh(me.width,me.height,y.format,y.type);for(const he of y.layerUpdates){const De=me.data.subarray(he*ue/me.data.BYTES_PER_ELEMENT,(he+1)*ue/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,he,me.width,me.height,1,pe,De)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Re,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Re,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{Be&&st&&t.texStorage2D(i.TEXTURE_2D,le,Re,qe[0].width,qe[0].height);for(let W=0,Z=qe.length;W<Z;W++)me=qe[W],y.format!==yn?pe!==null?Be?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,pe,Ae,me.data)}else if(y.isDataArrayTexture)if(Be){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Re,ee.width,ee.height,ee.depth),L)if(y.layerUpdates.size>0){const W=Xh(ee.width,ee.height,y.format,y.type);for(const Z of y.layerUpdates){const ue=ee.data.subarray(Z*W/ee.data.BYTES_PER_ELEMENT,(Z+1)*W/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,pe,Ae,ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(y.isData3DTexture)Be?(st&&t.texStorage3D(i.TEXTURE_3D,le,Re,ee.width,ee.height,ee.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(y.isFramebufferTexture){if(st)if(Be)t.texStorage2D(i.TEXTURE_2D,le,Re,ee.width,ee.height);else{let W=ee.width,Z=ee.height;for(let ue=0;ue<le;ue++)t.texImage2D(i.TEXTURE_2D,ue,Re,W,Z,0,pe,Ae,null),W>>=1,Z>>=1}}else if(qe.length>0){if(Be&&st){const W=Ee(qe[0]);t.texStorage2D(i.TEXTURE_2D,le,Re,W.width,W.height)}for(let W=0,Z=qe.length;W<Z;W++)me=qe[W],Be?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,pe,Ae,me):t.texImage2D(i.TEXTURE_2D,W,Re,pe,Ae,me);y.generateMipmaps=!1}else if(Be){if(st){const W=Ee(ee);t.texStorage2D(i.TEXTURE_2D,le,Re,W.width,W.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Re,pe,Ae,ee);m(y)&&f(Y),Me.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function te(A,y,O){if(y.image.length!==6)return;const Y=je(A,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const $=n.get(j);if(j.version!==$.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);const Me=Ye.getPrimaries(Ye.workingColorSpace),ce=y.colorSpace===bi?null:Ye.getPrimaries(y.colorSpace),fe=y.colorSpace===bi||Me===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const $e=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!$e&&!ee?pe[Z]=_(y.image[Z],!0,s.maxCubemapSize):pe[Z]=ee?y.image[Z].image:y.image[Z],pe[Z]=lt(y,pe[Z]);const Ae=pe[0],Re=r.convert(y.format,y.colorSpace),me=r.convert(y.type),qe=S(y.internalFormat,Re,me,y.colorSpace),Be=y.isVideoTexture!==!0,st=$.__version===void 0||Y===!0,L=j.dataReady;let le=C(y,Ae);Fe(i.TEXTURE_CUBE_MAP,y);let W;if($e){Be&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,qe,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){W=pe[Z].mipmaps;for(let ue=0;ue<W.length;ue++){const he=W[ue];y.format!==yn?Re!==null?Be?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,qe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,he.width,he.height,Re,me,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,qe,he.width,he.height,0,Re,me,he.data)}}}else{if(W=y.mipmaps,Be&&st){W.length>0&&le++;const Z=Ee(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,qe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Re,me,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qe,pe[Z].width,pe[Z].height,0,Re,me,pe[Z].data);for(let ue=0;ue<W.length;ue++){const De=W[ue].image[Z].image;Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,De.width,De.height,Re,me,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,qe,De.width,De.height,0,Re,me,De.data)}}else{Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,me,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qe,Re,me,pe[Z]);for(let ue=0;ue<W.length;ue++){const he=W[ue];Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,Re,me,he.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,qe,Re,me,he.image[Z])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),$.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ge(A,y,O,Y,j,$){const Me=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),fe=S(O.internalFormat,Me,ce,O.colorSpace),$e=n.get(y),ee=n.get(O);if(ee.__renderTarget=y,!$e.__hasExternalTextures){const pe=Math.max(1,y.width>>$),Ae=Math.max(1,y.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,$,fe,pe,Ae,y.depth,0,Me,ce,null):t.texImage2D(j,$,fe,pe,Ae,0,Me,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,ee.__webglTexture,0,We(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,ee.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(A,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const Y=y.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,$=v(y.stencilBuffer,j),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=We(y);Xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,$,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{const Y=y.textures;for(let j=0;j<Y.length;j++){const $=Y[j],Me=r.convert($.format,$.colorSpace),ce=r.convert($.type),fe=S($.internalFormat,Me,ce,$.colorSpace),$e=We(y);O&&Xe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,fe,y.width,y.height):Xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const j=Y.__webglTexture,$=We(y);if(y.depthTexture.format===Ds)Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===zs)Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ce(A){const y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Y}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");be(y.__webglFramebuffer,A)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),re(y.__webglDepthbuffer[Y],A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),re(y.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(A,y,O){const Y=n.get(A);y!==void 0&&ge(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ce(A)}function ot(A){const y=A.texture,O=n.get(A),Y=n.get(y);A.addEventListener("dispose",w);const j=A.textures,$=A.isWebGLCubeRenderTarget===!0,Me=j.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let fe=0;fe<y.mipmaps.length;fe++)O.__webglFramebuffer[ce][fe]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ce=0,fe=j.length;ce<fe;ce++){const $e=n.get(j[ce]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Xe(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){const fe=j[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const $e=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),pe=S(fe.internalFormat,$e,ee,fe.colorSpace,A.isXRRenderTarget===!0),Ae=We(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),re(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)ge(O.__webglFramebuffer[ce][fe],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else ge(O.__webglFramebuffer[ce],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,fe=j.length;ce<fe;ce++){const $e=j[ce],ee=n.get($e);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),Fe(i.TEXTURE_2D,$e),ge(O.__webglFramebuffer,A,$e,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),m($e)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Fe(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)ge(O.__webglFramebuffer[fe],A,y,i.COLOR_ATTACHMENT0,ce,fe);else ge(O.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ce,0);m(y)&&f(ce),t.unbindTexture()}A.depthBuffer&&Ce(A)}function ke(A){const y=A.textures;for(let O=0,Y=y.length;O<Y;O++){const j=y[O];if(m(j)){const $=M(A),Me=n.get(j).__webglTexture;t.bindTexture($,Me),f($),t.unbindTexture()}}}const it=[],I=[];function Ut(A){if(A.samples>0){if(Xe(A)===!1){const y=A.textures,O=A.width,Y=A.height;let j=i.COLOR_BUFFER_BIT;const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),ce=y.length>1;if(ce)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const $e=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,j,i.NEAREST),l===!0&&(it.length=0,I.length=0,it.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push($),I.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const $e=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function We(A){return Math.min(s.maxSamples,A.samples)}function Xe(A){const y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(A){const y=a.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function lt(A,y){const O=A.colorSpace,Y=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ks&&O!==bi&&(Ye.getTransfer(O)===tt?(Y!==yn||j!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Le,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Xe}function mv(i,e){function t(n,s=bi){let r;const a=Ye.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===Od)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===zd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===yn)return i.RGBA;if(n===Hd)return i.LUMINANCE;if(n===Vd)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===Wd)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===xa||n===Sa||n===Ma||n===ya)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===Sl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===Sl)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Ul||n===Nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Fl||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xd||n===Ol||n===kl||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class gv extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class la extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _v={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new la,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new la,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new la,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(h,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new la;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`;class Sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zn({vertexShader:vv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mv extends Qs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,p=null,g=null;const _=new Sv,m=t.getContextAttributes();let f=null,M=null;const S=[],v=[],C=new Ve;let T=null;const w=new Wt;w.viewport=new nt;const R=new Wt;R.viewport=new nt;const b=[w,R],x=new gv;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=S[q];return te===void 0&&(te=new ko,S[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=S[q];return te===void 0&&(te=new ko,S[q]=te),te.getGripSpace()},this.getHand=function(q){let te=S[q];return te===void 0&&(te=new ko,S[q]=te),te.getHandSpace()};function F(q){const te=v.indexOf(q.inputSource);if(te===-1)return;const ge=S[te];ge!==void 0&&(ge.update(q.inputSource,q.frame,h||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){const te=v[q];te!==null&&(v[q]=null,S[q].disconnect(te))}P=null,B=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,M=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ss(p.framebufferWidth,p.framebufferHeight,{format:yn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ge=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?zs:Ds,ge=m.stencil?ks:is);const be={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new ss(u.textureWidth,u.textureHeight,{format:yn,type:hi,depthTexture:new au(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(q){for(let te=0;te<q.removed.length;te++){const ge=q.removed[te],re=v.indexOf(ge);re>=0&&(v[re]=null,S[re].disconnect(ge))}for(let te=0;te<q.added.length;te++){const ge=q.added[te];let re=v.indexOf(ge);if(re===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=v.length){v.push(ge),re=Ce;break}else if(v[Ce]===null){v[Ce]=ge,re=Ce;break}if(re===-1)break}const be=S[re];be&&be.connect(ge)}}const V=new N,Q=new N;function H(q,te,ge){V.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(ge.matrixWorld);const re=V.distanceTo(Q),be=te.projectionMatrix.elements,Ce=ge.projectionMatrix.elements,Le=be[14]/(be[10]-1),ot=be[14]/(be[10]+1),ke=(be[9]+1)/be[5],it=(be[9]-1)/be[5],I=(be[8]-1)/be[0],Ut=(Ce[8]+1)/Ce[0],We=Le*I,Xe=Le*Ut,we=re/(-I+Ut),lt=we*-I;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ee=Le+we,A=ot+we,y=We-lt,O=Xe+(re-lt),Y=ke*ot/A*Ee,j=it*ot/A*Ee;q.projectionMatrix.makePerspective(y,O,Y,j,Ee,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let te=q.near,ge=q.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),x.near=R.near=w.near=te,x.far=R.far=w.far=ge,(P!==x.near||B!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,B=x.far),w.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,x.layers.mask=w.layers.mask|R.layers.mask;const re=q.parent,be=x.cameras;ie(x,re);for(let Ce=0;Ce<be.length;Ce++)ie(be[Ce],re);be.length===2?H(x,w,R):x.projectionMatrix.copy(w.projectionMatrix),ae(q,x,re)};function ae(q,te,ge){ge===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let _e=null;function Fe(q,te){if(c=te.getViewerPose(h||a),g=te,c!==null){const ge=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let re=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let Ce=0;Ce<ge.length;Ce++){const Le=ge[Ce];let ot=null;if(p!==null)ot=p.getViewport(Le);else{const it=d.getViewSubImage(u,Le);ot=it.viewport,Ce===0&&(e.setRenderTargetTextures(M,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(M))}let ke=b[Ce];ke===void 0&&(ke=new Wt,ke.layers.enable(Ce),ke.viewport=new nt,b[Ce]=ke),ke.matrix.fromArray(Le.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Le.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ot.x,ot.y,ot.width,ot.height),Ce===0&&(x.matrix.copy(ke.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),re===!0&&x.cameras.push(ke)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ce=d.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,s.renderState)}}for(let ge=0;ge<S.length;ge++){const re=v[ge],be=S[ge];re!==null&&be!==void 0&&be.update(re,te,h||a)}_e&&_e(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const je=new su;je.setAnimationLoop(Fe),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}}const Hi=new kn,yv=new et;function bv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,tu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Hi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;n.uniformBlockBinding(M,v)}function h(M,S){let v=s[M.id];v===void 0&&(g(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",m));const C=S.program;n.updateUBOMapping(M,C);const T=e.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function c(M){const S=d();M.__bindingPointIndex=S;const v=i.createBuffer(),C=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=s[M.id],v=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,w=v.length;T<w;T++){const R=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,x=R.length;b<x;b++){const P=R[b];if(p(P,T,b,C)===!0){const B=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let X=0;X<F.length;X++){const V=F[X],Q=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+G,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,v,C){const T=M.value,w=S+"_"+v;if(C[w]===void 0)return typeof T=="number"||typeof T=="boolean"?C[w]=T:C[w]=T.clone(),!0;{const R=C[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(M){const S=M.uniforms;let v=0;const C=16;for(let w=0,R=S.length;w<R;w++){const b=Array.isArray(S[w])?S[w]:[S[w]];for(let x=0,P=b.length;x<P;x++){const B=b[x],F=Array.isArray(B.value)?B.value:[B.value];for(let G=0,X=F.length;G<X;G++){const V=F[G],Q=_(V),H=v%C,ie=H%Q.boundary,ae=H+ie;v+=ie,ae!==0&&C-ae<Q.storage&&(v+=C-ae),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Q.storage}}}const T=v%C;return T>0&&(v+=C-T),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}class Tv{constructor(e={}){const{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=Li,this.toneMappingExposure=1;const v=this;let C=!1,T=0,w=0,R=null,b=-1,x=null;const P=new nt,B=new nt;let F=null;const G=new Ge(0);let X=0,V=t.width,Q=t.height,H=1,ie=null,ae=null;const _e=new nt(0,0,V,Q),Fe=new nt(0,0,V,Q);let je=!1;const q=new fc;let te=!1,ge=!1;const re=new et,be=new et,Ce=new N,Le=new nt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function it(){return R===null?H:1}let I=n;function Ut(E,D){return t.getContext(E,D)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nc}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),I===null){const D="webgl2";if(I=Ut(D,E),I===null)throw Ut(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Xe,we,lt,Ee,A,y,O,Y,j,$,Me,ce,fe,$e,ee,pe,Ae,Re,me,qe,Be,st,L;function le(){We=new P0(I),We.init(),Be=new mv(I,We),Xe=new E0(I,We,e,Be),we=new uv(I,We),Xe.reverseDepthBuffer&&u&&we.buffers.depth.setReversed(!0),lt=new D0(I),Ee=new K_,A=new pv(I,We,we,Ee,Xe,Be,lt),y=new w0(v),O=new R0(v),Y=new zp(I),st=new y0(I,Y),j=new L0(I,Y,lt,st),$=new N0(I,j,Y,lt),Re=new U0(I,Xe,A),ee=new T0(Ee),Me=new j_(v,y,O,We,Xe,st,ee),ce=new bv(v,Ee),fe=new J_,$e=new rv(We),Ae=new M0(v,y,O,we,$,p,l),pe=new hv(v,$,Xe),L=new Ev(I,lt,Xe,we),me=new b0(I,We,lt),qe=new I0(I,We,lt),lt.programs=Me.programs,v.capabilities=Xe,v.extensions=We,v.properties=Ee,v.renderLists=fe,v.shadowMap=pe,v.state=we,v.info=lt}le();const W=new Mv(v,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,Q,!1))},this.getSize=function(E){return E.set(V,Q)},this.setSize=function(E,D,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Q=D,t.width=Math.floor(E*H),t.height=Math.floor(D*H),k===!0&&(t.style.width=E+"px",t.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(V*H,Q*H).floor()},this.setDrawingBufferSize=function(E,D,k){V=E,Q=D,H=k,t.width=Math.floor(E*k),t.height=Math.floor(D*k),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,D,k,z){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,D,k,z),we.viewport(P.copy(_e).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,D,k,z){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,D,k,z),we.scissor(B.copy(Fe).multiplyScalar(H).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){we.setScissorTest(je=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(E=!0,D=!0,k=!0){let z=0;if(E){let U=!1;if(R!==null){const ne=R.texture.format;U=ne===cc||ne===lc||ne===oc}if(U){const ne=R.texture.type,de=ne===hi||ne===is||ne===Cr||ne===ks||ne===sc||ne===rc,ve=Ae.getClearColor(),xe=Ae.getClearAlpha(),Pe=ve.r,Ue=ve.g,Se=ve.b;de?(g[0]=Pe,g[1]=Ue,g[2]=Se,g[3]=xe,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Pe,_[1]=Ue,_[2]=Se,_[3]=xe,I.clearBufferiv(I.COLOR,0,_))}else z|=I.COLOR_BUFFER_BIT}D&&(z|=I.DEPTH_BUFFER_BIT),k&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),fe.dispose(),$e.dispose(),Ee.dispose(),y.dispose(),O.dispose(),$.dispose(),st.dispose(),L.dispose(),Me.dispose(),W.dispose(),W.removeEventListener("sessionstart",zc),W.removeEventListener("sessionend",Gc),Fi.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=lt.autoReset,D=pe.enabled,k=pe.autoUpdate,z=pe.needsUpdate,U=pe.type;le(),lt.autoReset=E,pe.enabled=D,pe.autoUpdate=k,pe.needsUpdate=z,pe.type=U}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const D=E.target;D.removeEventListener("dispose",De),ft(D)}function ft(E){Ct(E),Ee.remove(E)}function Ct(E){const D=Ee.get(E).programs;D!==void 0&&(D.forEach(function(k){Me.releaseProgram(k)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,k,z,U,ne){D===null&&(D=ot);const de=U.isMesh&&U.matrixWorld.determinant()<0,ve=lf(E,D,k,z,U);we.setMaterial(z,de);let xe=k.index,Pe=1;if(z.wireframe===!0){if(xe=j.getWireframeAttribute(k),xe===void 0)return;Pe=2}const Ue=k.drawRange,Se=k.attributes.position;let Ze=Ue.start*Pe,rt=(Ue.start+Ue.count)*Pe;ne!==null&&(Ze=Math.max(Ze,ne.start*Pe),rt=Math.min(rt,(ne.start+ne.count)*Pe)),xe!==null?(Ze=Math.max(Ze,0),rt=Math.min(rt,xe.count)):Se!=null&&(Ze=Math.max(Ze,0),rt=Math.min(rt,Se.count));const ct=rt-Ze;if(ct<0||ct===1/0)return;st.setup(U,z,ve,k,xe);let Vt,Ke=me;if(xe!==null&&(Vt=Y.get(xe),Ke=qe,Ke.setIndex(Vt)),U.isMesh)z.wireframe===!0?(we.setLineWidth(z.wireframeLinewidth*it()),Ke.setMode(I.LINES)):Ke.setMode(I.TRIANGLES);else if(U.isLine){let ye=z.linewidth;ye===void 0&&(ye=1),we.setLineWidth(ye*it()),U.isLineSegments?Ke.setMode(I.LINES):U.isLineLoop?Ke.setMode(I.LINE_LOOP):Ke.setMode(I.LINE_STRIP)}else U.isPoints?Ke.setMode(I.POINTS):U.isSprite&&Ke.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ke.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Ke.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const ye=U._multiDrawStarts,Vn=U._multiDrawCounts,Qe=U._multiDrawCount,un=xe?Y.get(xe).bytesPerElement:1,hs=Ee.get(z).currentProgram.getUniforms();for(let jt=0;jt<Qe;jt++)hs.setValue(I,"_gl_DrawID",jt),Ke.render(ye[jt]/un,Vn[jt])}else if(U.isInstancedMesh)Ke.renderInstances(Ze,ct,U.count);else if(k.isInstancedBufferGeometry){const ye=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Vn=Math.min(k.instanceCount,ye);Ke.renderInstances(Ze,ct,Vn)}else Ke.render(Ze,ct)};function Je(E,D,k){E.transparent===!0&&E.side===ii&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,zr(E,D,k),E.side=Di,E.needsUpdate=!0,zr(E,D,k),E.side=ii):zr(E,D,k)}this.compile=function(E,D,k=null){k===null&&(k=E),f=$e.get(k),f.init(D),S.push(f),k.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),E!==k&&E.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const z=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ne=U.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){const ve=ne[de];Je(ve,k,U),z.add(ve)}else Je(ne,k,U),z.add(ne)}),S.pop(),f=null,z},this.compileAsync=function(E,D,k=null){const z=this.compile(E,D,k);return new Promise(U=>{function ne(){if(z.forEach(function(de){Ee.get(de).currentProgram.isReady()&&z.delete(de)}),z.size===0){U(E);return}setTimeout(ne,10)}We.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let dn=null;function Hn(E){dn&&dn(E)}function zc(){Fi.stop()}function Gc(){Fi.start()}const Fi=new su;Fi.setAnimationLoop(Hn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){dn=E,W.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},W.addEventListener("sessionstart",zc),W.addEventListener("sessionend",Gc),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,D,R),f=$e.get(E,S.length),f.init(D),S.push(f),be.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(be),ge=this.localClippingEnabled,te=ee.init(this.clippingPlanes,ge),m=fe.get(E,M.length),m.init(),M.push(m),W.enabled===!0&&W.isPresenting===!0){const ne=v.xr.getDepthSensingMesh();ne!==null&&ho(ne,D,-1/0,v.sortObjects)}ho(E,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,ae),ke=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ke&&Ae.addToRenderList(m,E),this.info.render.frame++,te===!0&&ee.beginShadows();const k=f.state.shadowsArray;pe.render(k,E,D),te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,U=m.transmissive;if(f.setupLights(),D.isArrayCamera){const ne=D.cameras;if(U.length>0)for(let de=0,ve=ne.length;de<ve;de++){const xe=ne[de];Vc(z,U,E,xe)}ke&&Ae.render(E);for(let de=0,ve=ne.length;de<ve;de++){const xe=ne[de];Hc(m,E,xe,xe.viewport)}}else U.length>0&&Vc(z,U,E,D),ke&&Ae.render(E),Hc(m,E,D);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,D),st.resetDefaultState(),b=-1,x=null,S.pop(),S.length>0?(f=S[S.length-1],te===!0&&ee.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ho(E,D,k,z){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){z&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);const de=$.update(E),ve=E.material;ve.visible&&m.push(E,de,ve,k,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const de=$.update(E),ve=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Le.copy(de.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(ve)){const xe=de.groups;for(let Pe=0,Ue=xe.length;Pe<Ue;Pe++){const Se=xe[Pe],Ze=ve[Se.materialIndex];Ze&&Ze.visible&&m.push(E,de,Ze,k,Le.z,Se)}}else ve.visible&&m.push(E,de,ve,k,Le.z,null)}}const ne=E.children;for(let de=0,ve=ne.length;de<ve;de++)ho(ne[de],D,k,z)}function Hc(E,D,k,z){const U=E.opaque,ne=E.transmissive,de=E.transparent;f.setupLightsView(k),te===!0&&ee.setGlobalState(v.clippingPlanes,k),z&&we.viewport(P.copy(z)),U.length>0&&kr(U,D,k),ne.length>0&&kr(ne,D,k),de.length>0&&kr(de,D,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Vc(E,D,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new ss(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Ur:hi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ne=f.state.transmissionRenderTarget[z.id],de=z.viewport||P;ne.setSize(de.z,de.w);const ve=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(G),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Ae.render(k);const xe=v.toneMapping;v.toneMapping=Li;const Pe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),te===!0&&ee.setGlobalState(v.clippingPlanes,z),kr(E,k,z),A.updateMultisampleRenderTarget(ne),A.updateRenderTargetMipmap(ne),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Se=0,Ze=D.length;Se<Ze;Se++){const rt=D[Se],ct=rt.object,Vt=rt.geometry,Ke=rt.material,ye=rt.group;if(Ke.side===ii&&ct.layers.test(z.layers)){const Vn=Ke.side;Ke.side=Zt,Ke.needsUpdate=!0,Wc(ct,k,z,Vt,Ke,ye),Ke.side=Vn,Ke.needsUpdate=!0,Ue=!0}}Ue===!0&&(A.updateMultisampleRenderTarget(ne),A.updateRenderTargetMipmap(ne))}v.setRenderTarget(ve),v.setClearColor(G,X),Pe!==void 0&&(z.viewport=Pe),v.toneMapping=xe}function kr(E,D,k){const z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ne=E.length;U<ne;U++){const de=E[U],ve=de.object,xe=de.geometry,Pe=z===null?de.material:z,Ue=de.group;ve.layers.test(k.layers)&&Wc(ve,D,k,xe,Pe,Ue)}}function Wc(E,D,k,z,U,ne){E.onBeforeRender(v,D,k,z,U,ne),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(v,D,k,z,E,ne),U.transparent===!0&&U.side===ii&&U.forceSinglePass===!1?(U.side=Zt,U.needsUpdate=!0,v.renderBufferDirect(k,D,z,U,E,ne),U.side=Di,U.needsUpdate=!0,v.renderBufferDirect(k,D,z,U,E,ne),U.side=ii):v.renderBufferDirect(k,D,z,U,E,ne),E.onAfterRender(v,D,k,z,U,ne)}function zr(E,D,k){D.isScene!==!0&&(D=ot);const z=Ee.get(E),U=f.state.lights,ne=f.state.shadowsArray,de=U.state.version,ve=Me.getParameters(E,U.state,ne,D,k),xe=Me.getProgramCacheKey(ve);let Pe=z.programs;z.environment=E.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(E.isMeshStandardMaterial?O:y).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",De),Pe=new Map,z.programs=Pe);let Ue=Pe.get(xe);if(Ue!==void 0){if(z.currentProgram===Ue&&z.lightsStateVersion===de)return qc(E,ve),Ue}else ve.uniforms=Me.getUniforms(E),E.onBeforeCompile(ve,v),Ue=Me.acquireProgram(ve,xe),Pe.set(xe,Ue),z.uniforms=ve.uniforms;const Se=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=ee.uniform),qc(E,ve),z.needsLights=hf(E),z.lightsStateVersion=de,z.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.lightProbe.value=U.state.probe,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.directionalShadowMap.value=U.state.directionalShadowMap,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotShadowMap.value=U.state.spotShadowMap,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMap.value=U.state.pointShadowMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ue,z.uniformsList=null,Ue}function Xc(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Ea.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function qc(E,D){const k=Ee.get(E);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function lf(E,D,k,z,U){D.isScene!==!0&&(D=ot),A.resetTextureUnits();const ne=D.fog,de=z.isMeshStandardMaterial?D.environment:null,ve=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ks,xe=(z.isMeshStandardMaterial?O:y).get(z.envMap||de),Pe=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ue=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Se=!!k.morphAttributes.position,Ze=!!k.morphAttributes.normal,rt=!!k.morphAttributes.color;let ct=Li;z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ct=v.toneMapping);const Vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ke=Vt!==void 0?Vt.length:0,ye=Ee.get(z),Vn=f.state.lights;if(te===!0&&(ge===!0||E!==x)){const rn=E===x&&z.id===b;ee.setState(z,E,rn)}let Qe=!1;z.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==Vn.state.version||ye.outputColorSpace!==ve||U.isBatchedMesh&&ye.batching===!1||!U.isBatchedMesh&&ye.batching===!0||U.isBatchedMesh&&ye.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&ye.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&ye.instancing===!1||!U.isInstancedMesh&&ye.instancing===!0||U.isSkinnedMesh&&ye.skinning===!1||!U.isSkinnedMesh&&ye.skinning===!0||U.isInstancedMesh&&ye.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ye.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ye.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ye.instancingMorph===!1&&U.morphTexture!==null||ye.envMap!==xe||z.fog===!0&&ye.fog!==ne||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==ee.numPlanes||ye.numIntersection!==ee.numIntersection)||ye.vertexAlphas!==Pe||ye.vertexTangents!==Ue||ye.morphTargets!==Se||ye.morphNormals!==Ze||ye.morphColors!==rt||ye.toneMapping!==ct||ye.morphTargetsCount!==Ke)&&(Qe=!0):(Qe=!0,ye.__version=z.version);let un=ye.currentProgram;Qe===!0&&(un=zr(z,D,U));let hs=!1,jt=!1,rr=!1;const ht=un.getUniforms(),An=ye.uniforms;if(we.useProgram(un.program)&&(hs=!0,jt=!0,rr=!0),z.id!==b&&(b=z.id,jt=!0),hs||x!==E){we.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),mp(re),gp(re),ht.setValue(I,"projectionMatrix",re)):ht.setValue(I,"projectionMatrix",E.projectionMatrix),ht.setValue(I,"viewMatrix",E.matrixWorldInverse);const ui=ht.map.cameraPosition;ui!==void 0&&ui.setValue(I,Ce.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ht.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,jt=!0,rr=!0)}if(U.isSkinnedMesh){ht.setOptional(I,U,"bindMatrix"),ht.setOptional(I,U,"bindMatrixInverse");const rn=U.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ht.setValue(I,"boneTexture",rn.boneTexture,A))}U.isBatchedMesh&&(ht.setOptional(I,U,"batchingTexture"),ht.setValue(I,"batchingTexture",U._matricesTexture,A),ht.setOptional(I,U,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",U._indirectTexture,A),ht.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",U._colorsTexture,A));const ar=k.morphAttributes;if((ar.position!==void 0||ar.normal!==void 0||ar.color!==void 0)&&Re.update(U,k,un),(jt||ye.receiveShadow!==U.receiveShadow)&&(ye.receiveShadow=U.receiveShadow,ht.setValue(I,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(An.envMap.value=xe,An.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(An.envMapIntensity.value=D.environmentIntensity),jt&&(ht.setValue(I,"toneMappingExposure",v.toneMappingExposure),ye.needsLights&&cf(An,rr),ne&&z.fog===!0&&ce.refreshFogUniforms(An,ne),ce.refreshMaterialUniforms(An,z,H,Q,f.state.transmissionRenderTarget[E.id]),Ea.upload(I,Xc(ye),An,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ea.upload(I,Xc(ye),An,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ht.setValue(I,"center",U.center),ht.setValue(I,"modelViewMatrix",U.modelViewMatrix),ht.setValue(I,"normalMatrix",U.normalMatrix),ht.setValue(I,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const rn=z.uniformsGroups;for(let ui=0,fi=rn.length;ui<fi;ui++){const $c=rn[ui];L.update($c,un),L.bind($c,un)}}return un}function cf(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function hf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,D,k){Ee.get(E.texture).__webglTexture=D,Ee.get(E.depthTexture).__webglTexture=k;const z=Ee.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){const k=Ee.get(E);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,k=0){R=E,T=D,w=k;let z=!0,U=null,ne=!1,de=!1;if(E){const xe=Ee.get(E);if(xe.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(I.FRAMEBUFFER,null),z=!1;else if(xe.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(xe.__hasExternalTextures)A.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Se=E.depthTexture;if(xe.__boundDepthTexture!==Se){if(Se!==null&&Ee.has(Se)&&(E.width!==Se.image.width||E.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(de=!0);const Ue=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[D])?U=Ue[D][k]:U=Ue[D],ne=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?U=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?U=Ue[k]:U=Ue,P.copy(E.viewport),B.copy(E.scissor),F=E.scissorTest}else P.copy(_e).multiplyScalar(H).floor(),B.copy(Fe).multiplyScalar(H).floor(),F=je;if(we.bindFramebuffer(I.FRAMEBUFFER,U)&&z&&we.drawBuffers(E,U),we.viewport(P),we.scissor(B),we.setScissorTest(F),ne){const xe=Ee.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,k)}else if(de){const xe=Ee.get(E.texture),Pe=D||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.__webglTexture,k||0,Pe)}b=-1},this.readRenderTargetPixels=function(E,D,k,z,U,ne,de){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){we.bindFramebuffer(I.FRAMEBUFFER,ve);try{const xe=E.texture,Pe=xe.format,Ue=xe.type;if(!Xe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-z&&k>=0&&k<=E.height-U&&I.readPixels(D,k,z,U,Be.convert(Pe),Be.convert(Ue),ne)}finally{const xe=R!==null?Ee.get(R).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,D,k,z,U,ne,de){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){const xe=E.texture,Pe=xe.format,Ue=xe.type;if(!Xe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-z&&k>=0&&k<=E.height-U){we.bindFramebuffer(I.FRAMEBUFFER,ve);const Se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),I.readPixels(D,k,z,U,Be.convert(Pe),Be.convert(Ue),0);const Ze=R!==null?Ee.get(R).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,Ze);const rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pp(I,rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Se),I.deleteSync(rt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,k=0){E.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);const z=Math.pow(2,-k),U=Math.floor(E.image.width*z),ne=Math.floor(E.image.height*z),de=D!==null?D.x:0,ve=D!==null?D.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,de,ve,U,ne),we.unbindTexture()},this.copyTextureToTexture=function(E,D,k=null,z=null,U=0){E.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],D=arguments[2],U=arguments[3]||0,k=null);let ne,de,ve,xe,Pe,Ue,Se,Ze,rt;const ct=E.isCompressedTexture?E.mipmaps[U]:E.image;k!==null?(ne=k.max.x-k.min.x,de=k.max.y-k.min.y,ve=k.isBox3?k.max.z-k.min.z:1,xe=k.min.x,Pe=k.min.y,Ue=k.isBox3?k.min.z:0):(ne=ct.width,de=ct.height,ve=ct.depth||1,xe=0,Pe=0,Ue=0),z!==null?(Se=z.x,Ze=z.y,rt=z.z):(Se=0,Ze=0,rt=0);const Vt=Be.convert(D.format),Ke=Be.convert(D.type);let ye;D.isData3DTexture?(A.setTexture3D(D,0),ye=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),ye=I.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),ye=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);const Vn=I.getParameter(I.UNPACK_ROW_LENGTH),Qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),un=I.getParameter(I.UNPACK_SKIP_PIXELS),hs=I.getParameter(I.UNPACK_SKIP_ROWS),jt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue);const rr=E.isDataArrayTexture||E.isData3DTexture,ht=D.isDataArrayTexture||D.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const An=Ee.get(E),ar=Ee.get(D),rn=Ee.get(An.__renderTarget),ui=Ee.get(ar.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let fi=0;fi<ve;fi++)rr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,U,Ue+fi),E.isDepthTexture?(ht&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,U,rt+fi),I.blitFramebuffer(xe,Pe,ne,de,Se,Ze,ne,de,I.DEPTH_BUFFER_BIT,I.NEAREST)):ht?I.copyTexSubImage3D(ye,U,Se,Ze,rt+fi,xe,Pe,ne,de):I.copyTexSubImage2D(ye,U,Se,Ze,rt+fi,xe,Pe,ne,de);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(ye,U,Se,Ze,rt,ne,de,ve,Vt,Ke,ct.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(ye,U,Se,Ze,rt,ne,de,ve,Vt,ct.data):I.texSubImage3D(ye,U,Se,Ze,rt,ne,de,ve,Vt,Ke,ct):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,Se,Ze,ne,de,Vt,Ke,ct.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,Se,Ze,ct.width,ct.height,Vt,ct.data):I.texSubImage2D(I.TEXTURE_2D,U,Se,Ze,ne,de,Vt,Ke,ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,Vn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,un),I.pixelStorei(I.UNPACK_SKIP_ROWS,hs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jt),U===0&&D.generateMipmaps&&I.generateMipmap(ye),we.unbindTexture()},this.copyTextureToTexture3D=function(E,D,k=null,z=null,U=0){return E.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,E=arguments[2],D=arguments[3],U=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,D,k,z,U)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,we.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}class wv extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Av extends wt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=nn,c=nn,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pr extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new et,qh=new et,ca=[],$h=new cs,Cv=new et,dr=new _t,ur=new er;class mc extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),$h.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union($h)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ur.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),qh.multiplyMatrices(n,Ts),dr.matrixWorld=qh,dr.raycast(e,ca);for(let a=0,o=ca.length;a<o;a++){const l=ca[a];l.instanceId=r,l.object=this,t.push(l)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Av(new Float32Array(s*this.count),s,this.count,ac,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class du extends tr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Na=new N,Fa=new N,Yh=new et,fr=new dc,ha=new er,zo=new N,Zh=new N;class Rv extends vt{constructor(e=new hn,t=new du){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Na.fromBufferAttribute(t,s-1),Fa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Na.distanceTo(Fa);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Yh.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const f=c.getX(_),M=c.getX(_+1),S=da(this,e,fr,l,f,M);S&&t.push(S)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(p),f=da(this,e,fr,l,_,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const f=da(this,e,fr,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=da(this,e,fr,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function da(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Na.fromBufferAttribute(a,s),Fa.fromBufferAttribute(a,r),t.distanceSqToSegment(Na,Fa,zo,Zh)>n)return;zo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zo);if(!(l<e.near||l>e.far))return{distance:l,point:Zh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class di extends wt{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class to extends hn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],h=new N,c=new Ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=n+d/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/e+1)/2,c.y=(a[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gc extends hn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],h=[],c=[];let d=e;const u=(t-e)/s,p=new N,g=new Ve;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,c.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,S=M,v=M+n+1,C=M+n+2,T=M+1;o.push(S,v,T),o.push(v,C,T)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Br extends tr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const jh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Pv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){const p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null}}}const Lv=new Pv;class _c{constructor(e){this.manager=e!==void 0?e:Lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}_c.DEFAULT_MATERIAL_NAME="__DEFAULT";class Iv extends _c{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=jh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Rr("img");function l(){c(),jh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(d){c(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class uu extends _c{constructor(e){super(e)}load(e,t,n,s){const r=new wt,a=new Iv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class no extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Go=new et,Kh=new N,Qh=new N;class vc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dv extends vc{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Uv extends no{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Jh=new et,pr=new N,Ho=new N;class Nv extends vc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh)}}class Fv extends no{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bv extends vc{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fu extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Bv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ov extends no{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ed=new et;class kv{constructor(e,t,n=0,s=1/0){this.ray=new dc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return Hl(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hl(e[s],this,n,t);return n.sort(td),n}}function td(i,e){return i.distance-e.distance}function Hl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Hl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);function zv(){const t=document.createElement("canvas");t.width=512,t.height=896;const n=t.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=896;const r=s.getContext("2d"),a=n.createLinearGradient(0,0,512,896);a.addColorStop(0,"#161129"),a.addColorStop(.5,"#1e1638"),a.addColorStop(1,"#130e24"),n.fillStyle=a,n.fillRect(0,0,512,896),r.fillStyle="#141414",r.fillRect(0,0,512,896),n.save();for(let _=0;_<3600;_++){const m=Math.random()*512,f=Math.random()*896,M=Math.random()*.035;n.fillStyle=_%2===0?`rgba(255,240,200,${M})`:`rgba(0,0,0,${M*1.4})`,n.fillRect(m,f,2,2)}n.restore();const o=n.createLinearGradient(0,0,512,896);o.addColorStop(0,"#f3d796"),o.addColorStop(.3,"#cfa052"),o.addColorStop(.5,"#fae4ad"),o.addColorStop(.75,"#b8863b"),o.addColorStop(1,"#eccb82");const l=_=>{n.save(),n.strokeStyle=o,n.fillStyle=o,_(n),n.restore(),r.save(),r.strokeStyle="#ffffff",r.fillStyle="#ffffff",_(r),r.restore()};n.fillStyle="#d4a656",n.fillRect(0,0,12,12),r.fillStyle="#ffffff",r.fillRect(0,0,12,12),l(_=>{_.lineWidth=8,Fn(_,22,22,468,852,24),_.stroke(),_.lineWidth=2.5,Fn(_,36,36,440,824,16),_.stroke(),_.lineWidth=1.5,Fn(_,48,48,416,800,10),_.stroke()});const h=[[66,66],[446,66],[66,830],[446,830]];l(_=>{_.lineWidth=2;for(const[m,f]of h)_.beginPath(),_.arc(m,f,12,0,Math.PI*2),_.stroke(),Vo(_,m,f,4,9,3)}),n.save(),n.beginPath(),Fn(n,52,52,408,792,8),n.clip(),n.strokeStyle="rgba(218, 176, 98, 0.11)",n.lineWidth=1;const c=44;for(let _=-512;_<1408;_+=c)n.beginPath(),n.moveTo(0,_),n.lineTo(512,_+512),n.stroke(),n.beginPath(),n.moveTo(512,_),n.lineTo(0,_+512),n.stroke();n.restore();const d=512/2,u=896/2;l(_=>{_.lineWidth=3,_.beginPath(),_.arc(d,u,146,0,Math.PI*2),_.stroke(),_.lineWidth=1.5,_.beginPath(),_.arc(d,u,132,0,Math.PI*2),_.stroke();for(let m=0;m<24;m++){const f=m*Math.PI*2/24,M=m%2===0?114:122,S=132;_.beginPath(),_.moveTo(d+Math.cos(f)*M,u+Math.sin(f)*M),_.lineTo(d+Math.cos(f)*S,u+Math.sin(f)*S),_.stroke()}Vo(_,d,u,8,108,42),_.beginPath(),_.arc(d,u,22,0,Math.PI*2),_.fill()});for(const _ of[-1,1]){const m=u+_*245;l(f=>{f.save(),f.translate(d,m),_===1&&f.scale(1,-1),f.beginPath(),f.arc(0,0,44,0,Math.PI*2),f.arc(0,-14,38,0,Math.PI*2,!0),f.fill(),Vo(f,0,-22,4,14,4),f.lineWidth=2,f.beginPath(),f.moveTo(0,56),f.lineTo(0,92),f.stroke(),f.restore()})}const p=new di(t);p.colorSpace=gt,p.anisotropy=4;const g=new di(s);return g.anisotropy=2,{colorTex:p,metalTex:g}}function Gv(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),n=1024/2,s=1024/2,r=t.createRadialGradient(n,s,40,n,s,1024*.65);r.addColorStop(0,"#261938"),r.addColorStop(.55,"#191026"),r.addColorStop(1,"#0d0814"),t.fillStyle=r,t.fillRect(0,0,1024,1024);for(let o=0;o<16e3;o++){const l=Math.random()*1024,h=Math.random()*1024,c=Math.random()*.04;t.fillStyle=o%2===0?`rgba(255,230,255,${c})`:`rgba(0,0,0,${c*1.6})`,t.fillRect(l,h,2,2)}t.strokeStyle="rgba(218, 178, 106, 0.14)",t.lineWidth=2,t.beginPath(),t.arc(n,s,290,0,Math.PI*2),t.stroke(),t.lineWidth=1,t.beginPath(),t.arc(n,s,272,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,165,0,Math.PI*2),t.stroke();for(let o=0;o<12;o++){const l=o*Math.PI*2/12;t.beginPath(),t.moveTo(n+Math.cos(l)*165,s+Math.sin(l)*165),t.lineTo(n+Math.cos(l)*290,s+Math.sin(l)*290),t.stroke()}const a=new di(e);return a.colorSpace=gt,a}function Hv(){const t=document.createElement("canvas");t.width=128,t.height=200;const n=t.getContext("2d");return n.clearRect(0,0,128,200),n.filter="blur(10px)",n.fillStyle="rgba(0, 0, 0, 0.65)",Fn(n,18,18,92,164,14),n.fill(),new di(t)}function Vv(){const t=document.createElement("canvas");t.width=280,t.height=460;const n=t.getContext("2d");n.clearRect(0,0,280,460);const s=25.5,r=30,a=280-s*2,o=460-r*2,l=19;n.save(),n.filter="blur(12px)",n.strokeStyle="rgba(255, 210, 112, 0.95)",n.lineWidth=16,Fn(n,s,r,a,o,l),n.stroke(),n.restore(),n.save(),n.filter="blur(4px)",n.strokeStyle="rgba(255, 232, 162, 0.96)",n.lineWidth=7,Fn(n,s,r,a,o,l),n.stroke(),n.restore(),n.strokeStyle="#fff6d4",n.lineWidth=4.2,Fn(n,s,r,a,o,l),n.stroke();const h=new di(t);return h.colorSpace=gt,h}function Wv(i,e,t,n=.065){const s=i/2,r=e/2,a=Math.min(n,s*.4,r*.4),o=5,l=[],h=[{cx:s-a,cz:r-a,start:0},{cx:-s+a,cz:r-a,start:Math.PI*.5},{cx:-s+a,cz:-r+a,start:Math.PI},{cx:s-a,cz:-r+a,start:Math.PI*1.5}];for(const v of h)for(let C=0;C<=o;C++){const T=v.start+C/o*(Math.PI*.5);l.push({x:v.cx+Math.cos(T)*a,z:v.cz+Math.sin(T)*a})}const c=l.length,d=[],u=[],p=[],g=[],_=t/2,m=-t/2;d.push(0,_,0),u.push(0,1,0),p.push(.5,.5);for(let v=0;v<c;v++){const C=l[v];d.push(C.x,_,C.z),u.push(0,1,0),p.push(C.x/i+.5,.5-C.z/e)}for(let v=0;v<c;v++){const C=1+v,T=1+(v+1)%c;g.push(0,T,C)}const f=d.length/3;d.push(0,m,0),u.push(0,-1,0),p.push(.5,.5);for(let v=0;v<c;v++){const C=l[v];d.push(C.x,m,C.z),u.push(0,-1,0),p.push(.5-C.x/i,.5-C.z/e)}for(let v=0;v<c;v++){const C=f+1+v,T=f+1+(v+1)%c;g.push(f,C,T)}const M=d.length/3;for(let v=0;v<c;v++){const C=l[v],T=l[(v+1)%c],w=T.x-C.x,R=T.z-C.z,b=Math.hypot(w,R)||1,x=R/b,P=-w/b,B=M+v*4;d.push(C.x,_,C.z,T.x,_,T.z,T.x,m,T.z,C.x,m,C.z),u.push(x,0,P,x,0,P,x,0,P,x,0,P),p.push(.495,.986,.505,.986,.505,.982,.495,.982),g.push(B,B+1,B+2),g.push(B,B+2,B+3)}const S=new hn;return S.setAttribute("position",new At(d,3)),S.setAttribute("normal",new At(u,3)),S.setAttribute("uv",new At(p,2)),S.setIndex(g),S.addGroup(0,c*3,0),S.addGroup(c*3,c*3,1),S.addGroup(c*6,c*6,2),S}function Xv(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=512/2,s=t.createRadialGradient(n,n,12,n,n,n);s.addColorStop(0,"rgba(255, 232, 175, 0.34)"),s.addColorStop(.45,"rgba(218, 172, 92, 0.14)"),s.addColorStop(.78,"rgba(120, 82, 42, 0.04)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,512,512);const r=new di(e);return r.colorSpace=gt,r}function qv(i=78){const r=document.createElement("canvas");r.width=1280,r.height=1792;const a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);for(let l=0;l<i;l++){const h=l%10,c=Math.floor(l/10),d=h*128,u=c*224,p=String(l+1).padStart(2,"0");a.save(),a.translate(d+6,u+8),a.fillStyle="rgba(10, 7, 18, 0.88)",a.strokeStyle="#f5cf7b",a.lineWidth=2,Fn(a,0,0,54,28,7),a.fill(),a.stroke(),a.fillStyle="#ffe5a3",a.font="bold 17px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(`${p}↑`,27,15),a.restore(),a.save(),a.translate(d+128-6,u+224-8),a.rotate(Math.PI),a.fillStyle="rgba(8, 16, 26, 0.90)",a.strokeStyle="#6ad7ff",a.lineWidth=2,Fn(a,0,0,54,28,7),a.fill(),a.stroke(),a.fillStyle="#9be6ff",a.font="bold 17px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(`${p}↓`,27,15),a.restore();const g=d+128*.5,_=u+224*.5;a.save(),a.fillStyle="rgba(12, 8, 22, 0.84)",a.strokeStyle="rgba(245, 207, 123, 0.85)",a.lineWidth=2.5,a.beginPath(),a.arc(g,_,34,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#ffd984",a.beginPath(),a.moveTo(g,_-26),a.lineTo(g-7,_-15),a.lineTo(g+7,_-15),a.closePath(),a.fill(),a.fillStyle="#fff5dc",a.font="bold 26px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(p,g,_+5),a.restore()}const o=new di(r);return o.anisotropy=4,{tex:o,cols:10,rows:8}}function Fn(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function Vo(i,e,t,n,s,r){i.beginPath();const a=n*2;for(let o=0;o<a;o++){const l=o%2===0?s:r,h=o*Math.PI/n-Math.PI/2,c=e+Math.cos(h)*l,d=t+Math.sin(h)*l;o===0?i.moveTo(c,d):i.lineTo(c,d)}i.closePath(),i.fill()}const Gn=.78,sn=1.36,gn=.008,Ta=.065,Zi=Gn*.5,Kn=sn*.5,wa=Math.hypot(Zi,Kn),nd=.0026,id=.006,sd=(Gn*Gn+sn*sn)/12;class $v{constructor(e=78){this.maxCards=e,this.activeCount=e,this.params={colliderRadius:.4,friction:15,pushForce:.3,dragStiffness:11,cardToCard:.1,fanPullDist:.24,fanWaveSpeed:9.6},this.tierSlots=[],this.bounds={halfX:3.2,halfZ:4.2},this.visibleHalfX=3.8,this.visibleHalfZ=4.9,this.fannedTopEdgeZ=null,this.fannedBotEdgeZ=null,this.mode="STACKED",this.onModeChange=null,this.onCardDraw=null,this.onPreselectChange=null,this.onCarouselChange=null,this.canDrawCards=!0,this.gatherProgress=0,this.afterGatherFan=!1,this.stackPauseTimer=0,this.fanElapsed=0,this.scatterFlatten=0,this.fanCurve=null,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,this.fanSweepActivity=0,this.carouselIndex=0,this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.userMovedSinceDraw=!1,this.isScrubberDragging=!1,this.scrubberTargetIndex=null,this.fanZoomProgress=0,this.zoomScreenHalfX=null,this.zoomTopEdgeZ=null,this.zoomBotEdgeZ=null,this.activeCamY=13.5,this.activeCamZ=1.66,this._lastReportedSlot=-1,this._lastReportedTotal=-1;const t=Array.from({length:e},(n,s)=>s);for(let n=t.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}this.cards=[];for(let n=0;n<e;n++)this.cards.push({index:n,deckId:t[n],isDrawn:!1,slotWeight:1,gapCloseDelay:0,gapCloseProgress:0,carouselSlotPos:n,undrawnIdx:n,x:0,y:(n+.5)*gn,z:0,angle:0,tiltX:0,tiltZ:0,hoverLift:0,fanPull:0,fanPullVel:0,fanShiftU:0,pullProgress:0,pullOffsetX:0,isDrawArmed:!1,borderGlow:0,renderScale:1,cardAlpha:1,worldBankZ:0,worldPitchX:0,depthShade:1,returningToSlot:!1,isReversed:!1,vx:0,vz:0,omega:0,rank:n,pinnedBy:null,anchorLocalX:0,anchorLocalZ:0,scatterDelay:0,scatterImpulseDone:!0,gatherStartX:0,gatherStartY:0,gatherStartZ:0,gatherStartAngle:0,targetStackX:0,targetStackZ:0,targetStackAngle:0,fanStartX:0,fanStartY:0,fanStartZ:0,fanStartAngle:0,fanRevOffset:0});this.pointers=new Map,this.topRankCounter=e,this.initNeatStack()}setMode(e){this.mode!==e&&(this.mode=e,e!=="FANNED"&&(this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1),typeof this.onModeChange=="function"&&this.onModeChange(e))}setBounds(e,t){this.visibleHalfX=e,this.visibleHalfZ=t;const n=Math.max(.52,Zi*.95),s=Math.max(.68,Kn*.72);this.bounds.halfX=Math.max(1.2,e-n),this.bounds.halfZ=Math.max(1.6,t-s),(this.mode==="FANNING"||this.mode==="FANNED")&&this.buildTiersLayout()}setFannedVerticalLimits(e,t){const n=Number.isFinite(e)?e:null,s=Number.isFinite(t)?t:null;(n===null!=(this.fannedTopEdgeZ===null)||s===null!=(this.fannedBotEdgeZ===null)||n!==null&&Math.abs(n-this.fannedTopEdgeZ)>.015||s!==null&&Math.abs(s-this.fannedBotEdgeZ)>.015)&&(this.fannedTopEdgeZ=n,this.fannedBotEdgeZ=s,(this.mode==="FANNING"||this.mode==="FANNED")&&this.buildTiersLayout())}setZoomedDrawViewport({screenHalfX:e,topEdgeZ:t,botEdgeZ:n}={}){this.zoomScreenHalfX=Number.isFinite(e)?e:null,this.zoomTopEdgeZ=Number.isFinite(t)?t:null,this.zoomBotEdgeZ=Number.isFinite(n)?n:null,(this.mode==="FANNING"||this.mode==="FANNED")&&this.buildTiersLayout()}setCameraPose(e,t){Number.isFinite(e)&&(this.activeCamY=e),Number.isFinite(t)&&(this.activeCamZ=t)}setActiveCardCount(e){const t=Math.max(10,Math.min(this.maxCards,Math.round(e)));if(t!==this.activeCount){this.activeCount=t;for(let n=t;n<this.maxCards;n++)this.cards[n].pinnedBy=null;this.normalizeRanks(),this.mode==="STACKED"?this.initNeatStack():this.mode==="FANNED"&&this.buildTiersLayout()}}initNeatStack({preShuffle:e=!0}={}){this.setMode("STACKED"),this.scatterFlatten=0,this.afterGatherFan=!1,this.fanZoomProgress=0,this.pointers.clear();let t=null;if(e){t=Array.from({length:this.activeCount},(n,s)=>s);for(let n=t.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1)),r=t[n];t[n]=t[s],t[s]=r}}for(let n=0;n<this.activeCount;n++){const s=this.cards[n],r=t?t[n]:n,a=e?Math.random()<.5:!1;s.isDrawn=!1,s.pinnedBy=null,s.vx=0,s.vz=0,s.omega=0,s.tiltX=0,s.tiltZ=0,s.hoverLift=0,s.fanPull=0,s.fanPullVel=0,s.fanShiftU=0,s.pullProgress=0,s.pullOffsetX=0,s.isDrawArmed=!1,s.borderGlow=0,s.renderScale=1,s.cardAlpha=1,s.worldBankZ=0,s.worldPitchX=0,s.depthShade=1,s.returningToSlot=!1,s.isReversed=a,s.rank=r,s.scatterImpulseDone=!0,s.x=(Math.random()-.5)*.022,s.z=(Math.random()-.5)*.022,s.y=(r+.5)*gn;const o=a?Math.random()<.5?Math.PI:-Math.PI:0;s.angle=o+(Math.random()-.5)*.032}this.topRankCounter=this.activeCount}restoreAllDrawnCards(){for(let e=0;e<this.maxCards;e++){const t=this.cards[e];t.isDrawn=!1,t.renderScale=1,t.cardAlpha=1,t.worldBankZ=0,t.worldPitchX=0,t.depthShade=1,t.slotWeight=1,t.gapCloseDelay=0,t.gapCloseProgress=0}this.selectedFanRank=-1,this.highlightedCard=null,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.userMovedSinceDraw=!1}lockCardInteraction(){this.canDrawCards=!1;for(const e of this.pointers.values())e.pinnedCard&&e.pinnedCard.pinnedBy===e.id&&(e.pinnedCard.pinnedBy=null);this.pointers.clear(),this.hoverPoint=null,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,this.fanSweepActivity=0;for(let e=0;e<this.activeCount;e++){const t=this.cards[e];t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,t.fanPullVel>0&&(t.fanPullVel=0)}this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null}gatherToStack(e=!1){const t=this.mode==="SHUFFLING";this.afterGatherFan=e,this.setMode("GATHERING"),this.gatherProgress=0,this.gatherStartZoom=this.fanZoomProgress||0,this.carouselVel=0,this.carouselSnapTarget=null;for(const n of this.pointers.values())n.pinnedCard=null;this.pointers.clear(),t?this.computeSpatialTopologicalRanks():this.normalizeRanks();for(let n=0;n<this.activeCount;n++){const s=this.cards[n];s.pinnedBy=null,s.vx=0,s.vz=0,s.omega=0,s.fanPull=0,s.hoverLift=0,s.borderGlow=0,s.scatterImpulseDone=!0,t&&(s.y=gn*.5+id+s.rank*nd,s.cardAlpha=1);const r=s.cardAlpha??1;if(!t&&r<.03?(s.gatherStartX=(Math.random()-.5)*.02,s.gatherStartY=(s.rank+.5)*gn,s.gatherStartZ=(Math.random()-.5)*.02,s.gatherStartScale=1,s.gatherStartBankZ=0,s.gatherStartPitchX=0,s.gatherStartShade=1):(s.gatherStartX=s.x,s.gatherStartY=s.y,s.gatherStartZ=s.z,s.gatherStartScale=s.renderScale||1,s.gatherStartBankZ=s.worldBankZ||0,s.gatherStartPitchX=s.worldPitchX||0,s.gatherStartShade=s.depthShade??1),s.gatherStartAlpha=r,s.angle=Xo(s.angle),s.gatherStartAngle=s.angle,Math.abs(s.angle)>Math.PI*.5){s.isReversed=!0;const a=s.angle>=0?Math.PI:-Math.PI;s.targetStackAngle=a+(Math.random()-.5)*.026}else s.isReversed=!1,s.targetStackAngle=(Math.random()-.5)*.026;s.targetStackX=(Math.random()-.5)*.02,s.targetStackZ=(Math.random()-.5)*.02}}computeSpatialTopologicalRanks(){this.normalizeRanks();const e=this.activeCount,t=this.cards.slice(0,e),n=Array.from({length:e},()=>[]),s=new Int32Array(e);t.sort((l,h)=>l.rank-h.rank);for(let l=0;l<e;l++){const h=t[l];for(let c=l+1;c<e;c++){const d=t[c];Wo(h,d,.015)&&(n[l].push(c),s[c]++)}}const r=new Float64Array(e);for(let l=0;l<e;l++){const h=t[l];r[l]=h.x+h.z*.36}const a=[];for(let l=0;l<e;l++)s[l]===0&&a.push(l);let o=0;for(;a.length>0;){let l=0,h=r[a[0]];for(let u=1;u<a.length;u++){const p=r[a[u]];p<h&&(h=p,l=u)}const c=a[l];a[l]=a[a.length-1],a.pop(),t[c].rank=o++;const d=n[c];for(let u=0;u<d.length;u++){const p=d[u];s[p]--,s[p]===0&&a.push(p)}}this.topRankCounter=e}gatherAndFan(){this.mode==="STACKED"?this.startFanning():this.gatherToStack(!0)}getActiveCardsOrdered(){const e=[];for(let t=0;t<this.activeCount;t++)e.push(this.cards[t]);return e.sort((t,n)=>t.rank-n.rank),e}getUndrawnCardsOrdered(){const e=[];for(let t=0;t<this.activeCount;t++){const n=this.cards[t];n.isDrawn||e.push(n)}return e.sort((t,n)=>t.rank-n.rank),e}syncCarouselSlotPositions(e=0){const t=this.getActiveCardsOrdered();let n=0;for(let o=0;o<t.length;o++){const l=t[o],h=l.isDrawn?l.slotWeight??0:1;l.carouselSlotPos=n+.5*h-.5,n+=h}if(this.canDrawCards&&e>0){let o=0,l=!1;for(let h=0;h<t.length;h++){const c=t[h];if(!c.isDrawn||(c.slotWeight??0)<=0)continue;if(c.gapCloseDelay>0){c.gapCloseDelay=Math.max(0,c.gapCloseDelay-e);continue}const d=c.slotWeight??0;c.gapCloseProgress=Math.min(1,(c.gapCloseProgress||0)+e/.88);const u=c.gapCloseProgress,p=u*u*u*(u*(u*6-15)+10),g=u>=1?0:1-p,_=g-d;c.slotWeight=g,l=!0,c.carouselSlotPos<this.carouselIndex-.55&&(o+=_)}if(o!==0&&(this.carouselIndex+=o,this.carouselSnapTarget!==null&&(this.carouselSnapTarget=Math.max(0,this.carouselSnapTarget+o))),l){n=0;for(let h=0;h<t.length;h++){const c=t[h],d=c.isDrawn?c.slotWeight??0:1;c.carouselSlotPos=n+.5*d-.5,n+=d}}}const s=[];let r=!1;for(let o=0;o<t.length;o++){const l=t[o];l.isDrawn?(l.undrawnIdx=-1,(l.slotWeight??0)>.015&&Math.abs(l.carouselSlotPos-this.carouselIndex)<.78&&(r=!0)):(l.undrawnIdx=s.length,s.push(l))}const a=Math.max(0,n-1);return{ordered:t,undrawn:s,maxSpan:a,hasOpenGapNearCenter:r}}findNearestUndrawnToPos(e,t=null){const n=t||this.getUndrawnCardsOrdered();if(!n.length)return null;let s=n[0],r=Math.abs(s.carouselSlotPos-e);for(let a=1;a<n.length;a++){const o=n[a],l=Math.abs(o.carouselSlotPos-e);l<r&&(r=l,s=o)}return s}getCarouselMetrics(){const t=this.visibleHalfX/Math.max(.5,this.visibleHalfZ)<.92,n=this.zoomScreenHalfX!==null?Math.max(1.5,this.zoomScreenHalfX):Math.max(2.1,this.visibleHalfX/.94),s=this.zoomTopEdgeZ??this.fannedTopEdgeZ,r=this.zoomBotEdgeZ??this.fannedBotEdgeZ,a=s!==null?s+.12:-this.visibleHalfZ*.62+(t?1.3:1),o=r!==null?r-.12:this.visibleHalfZ*.62-(t?1:.85),l=Math.max(1.75,o-a),h=t?.98:1.1,c=1.25,d=t?.24:.28,u=(l-d-.08)/2.2,p=n*.56,g=at(Math.min(h,u,p),.66,1.24),_=g*c,m=1.68*g,f=1.78*g,M=a+d+Kn*_*1.08+.04,S=o-1.18*g,v=M<=S?pt(M,S,t?.3:.34):a+d+Kn*_*1.05,C=.385,T=2.05,w=1.6,R=Math.max(.42,m*.44);return{isPortrait:t,screenHalfX:n,baseScale:g,focusScale:_,focusLiftZ:d,centerZ:v,arcRx:m,arcRz:f,stepTheta:C,fadeStartD:T,fadeSpanD:w,dragUnitWorldX:R}}getCarouselPoseForOffset(e,t=null,{scrollParting:n=!0}={}){const s=t||this.getCarouselMetrics(),r=Math.abs(e),a=n&&r<1?Math.pow(Math.sin(Math.PI*r),2):0,o=n&&r<1?.43*Math.sin(Math.PI*e)*Math.pow(1-e*e,2):0,l=Math.exp(-e*e*2.05)*(1-.5*a),h=e+o+Math.tanh(e*1.75)*.28,c=at(h*s.stepTheta,-1.52,1.52),d=Math.sin(c),u=Math.cos(c),p=s.arcRx*d,g=s.arcRz*(1-u),_=s.centerZ+g-s.focusLiftZ*l,m=-c*.94*(1-.42*a);let f=1;if(r>s.fadeStartD){const x=at((r-s.fadeStartD)/s.fadeSpanD,0,1);f=1-x*x*(3-2*x)}const M=(.94/(1+.095*e*e)+.31*l)*(1-.13*a),S=s.baseScale*M,v=Math.exp(-r*.58),T=.025+(Math.max(0,4.2-r)*.26+.16*l)*(s.baseScale/.95),w=-d*.3*(1-.78*a),R=(1-u)*.15,b=at(.38+.5*v+.17*l,.36,1.06);return{x:p,y:T,z:_,theta:c,angle:m,scale:S,alpha:f,worldBankZ:w,worldPitchX:R,depthShade:b,focusWeight:l,visible:f>.006}}buildTiersLayout(){const e=this.activeCount,t=this.getCarouselMetrics();this.tierSlots=new Array(e);const{undrawn:n}=this.syncCarouselSlotPositions(0),s=new Map;n.forEach((r,a)=>s.set(r.rank,a));for(let r=0;r<e;r++)this.tierSlots[r]={row:0,col:s.get(r)??r,count:Math.max(1,n.length),numRows:1,rowHalfSpanX:this.visibleHalfX,rowCenterZ:t.centerZ,archHeight:.4}}getTierPose(e,t=0){const{ordered:n}=this.syncCarouselSlotPositions(0),s=n.find(o=>o.rank===e),r=s?s.carouselSlotPos:e,a=this.getCarouselPoseForOffset(r+t-this.carouselIndex);return{x:a.x,y:a.y,z:a.z,nx:-Math.sin(a.angle),nz:-Math.cos(a.angle),angle:a.angle,scale:a.scale,row:0}}notifyCarouselChange(e=!1){if(typeof this.onCarouselChange!="function")return;const{undrawn:t}=this.syncCarouselSlotPositions(0),n=t.length;if(n===0)return;const s=this.findNearestUndrawnToPos(this.carouselIndex,t)||t[0],r=at(s.undrawnIdx,0,n-1);let a=r;if(n>1)if(this.carouselIndex<=t[0].carouselSlotPos)a=0;else if(this.carouselIndex>=t[n-1].carouselSlotPos)a=n-1;else for(let o=0;o<n-1;o++){const l=t[o].carouselSlotPos,h=t[o+1].carouselSlotPos;if(this.carouselIndex>=l&&this.carouselIndex<=h){const c=Math.max(.001,h-l);a=o+(this.carouselIndex-l)/c;break}}(e||r!==this._lastReportedSlot||n!==this._lastReportedTotal||!this.isScrubberDragging)&&(this._lastReportedSlot=r,this._lastReportedTotal=n,this.onCarouselChange({continuousIndex:at(a,0,n-1),focusedSlot:r,totalUndrawn:n,card:s}))}setCarouselIndex(e,{dragging:t=!1}={}){const{undrawn:n}=this.syncCarouselSlotPositions(0);if(!n.length)return;this.isScrubberDragging=t,this.userMovedSinceDraw=!0,this.carouselVel=0;const s=at(e,0,n.length-1);if(t){const r=Math.floor(s),a=Math.min(n.length-1,r+1),o=s-r;this.scrubberTargetIndex=pt(n[r].carouselSlotPos,n[a].carouselSlotPos,o),this.carouselSnapTarget=null,this.carouselSnapCard=null}else{this.scrubberTargetIndex=null;const r=n[Math.round(s)]||n[0];this.carouselSnapCard=r,this.carouselSnapTarget=null}this.notifyCarouselChange(!0)}stepCarouselBy(e){if(this.mode!=="FANNED"||!this.canDrawCards)return;const{undrawn:t}=this.syncCarouselSlotPositions(0);if(!t.length)return;this.userMovedSinceDraw=!0;const n=this.carouselSnapCard&&!this.carouselSnapCard.isDrawn?this.carouselSnapCard:this.findNearestUndrawnToPos(this.carouselIndex,t)||t[0],s=at(n.undrawnIdx+e,0,t.length-1);this.carouselVel=0,this.carouselSnapCard=t[s],this.carouselSnapTarget=null,this.notifyCarouselChange(!0)}nudgeCarouselWheel(e){if(this.mode!=="FANNED"||!this.canDrawCards)return;const{undrawn:t,maxSpan:n}=this.syncCarouselSlotPositions(0);t.length&&(this.userMovedSinceDraw=!0,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.carouselIndex=at(this.carouselIndex+e,-.35,n+.35),this.carouselVel=at(this.carouselVel*.4+e*6,-32,32))}confirmCarouselSelection(){if(this.mode!=="FANNED"||!this.canDrawCards)return!1;const{undrawn:e}=this.syncCarouselSlotPositions(0);if(!e.length)return!1;const t=this.findNearestUndrawnToPos(this.carouselIndex,e);if(!t)return!1;if(Math.abs(t.carouselSlotPos-this.carouselIndex)>.38)return this.userMovedSinceDraw=!0,this.carouselVel=0,this.carouselSnapCard=t,this.carouselSnapTarget=null,this.notifyCarouselChange(!0),!1;const s=this.confirmDrawCardByRank(t.rank);return s&&(this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.userMovedSinceDraw=!1,this.buildTiersLayout(),this.notifyCarouselChange(!0)),s}startFanning(){this.pointers.clear(),this.normalizeRanks(),this.selectedFanRank=-1,this.highlightedCard=null,this.fanElapsed=0,this.fanZoomProgress=0,this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.userMovedSinceDraw=!1,this.isScrubberDragging=!1,this.scrubberTargetIndex=null;for(let s=0;s<this.activeCount;s++){const r=this.cards[s];r.slotWeight=r.isDrawn?0:1,r.gapCloseDelay=0,r.gapCloseProgress=r.isDrawn?1:0}const{undrawn:e}=this.syncCarouselSlotPositions(0),t=e.length>0?Math.floor((e.length-1)*.5):0;this.carouselIndex=e[t]?e[t].carouselSlotPos:0,this.setMode("FANNING"),this.buildTiersLayout();const n=this.getCarouselMetrics();e.forEach(s=>{s.pinnedBy=null,s.vx=0,s.vz=0,s.omega=0,s.hoverLift=0,s.fanPull=0,s.fanPullVel=0,s.fanShiftU=0,s.pullProgress=0,s.pullOffsetX=0,s.isDrawArmed=!1,s.borderGlow=0,s.returningToSlot=!1,s.angle=Xo(s.angle),s.fanStartX=s.x,s.fanStartY=s.y,s.fanStartZ=s.z,s.fanStartScale=s.renderScale||1,s.fanStartBankZ=s.worldBankZ||0,s.fanStartPitchX=s.worldPitchX||0,s.fanStartShade=s.depthShade??1,s.fanStartAngle=s.angle;const r=this.getCarouselPoseForOffset(s.carouselSlotPos-this.carouselIndex,n);if(s.isReversed){const a=r.angle+Math.PI,o=r.angle-Math.PI;s.fanRevOffset=Math.abs(a-s.fanStartAngle)<=Math.abs(o-s.fanStartAngle)?Math.PI:-Math.PI}else s.fanRevOffset=0}),this.notifyCarouselChange(!0)}scatterDeck(){this.setMode("SHUFFLING"),this.afterGatherFan=!1,this.scatterFlatten=0,this.normalizeRanks();const e=this.bounds.halfX*.82,t=this.bounds.halfZ*.78,n=Math.sqrt(this.params.friction/6.5);for(let s=0;s<this.activeCount;s++){const r=this.cards[s];r.pinnedBy=null,r.hoverLift=0;const a=r.rank/Math.max(1,this.activeCount-1);r.scatterDelay=(1-a)*.22,r.scatterImpulseDone=!1;const o=r.rank*2.3999632+(Math.random()-.5)*.55,l=.12+.86*Math.sqrt((r.rank+.5)/this.activeCount)*(.78+Math.random()*.36),h=Math.cos(o),c=Math.sin(o),d=-c*.24,u=h*.24,p=4.3*n;r.pendingVx=(h*e+d*e)*l*p*.52,r.pendingVz=(c*t+u*t)*l*p*.52,r.pendingOmega=(Math.random()-.5)*10.5*(this.params.friction/6.5)}}onPointerDown(e,t,n,s="touch"){if(this.mode==="GATHERING"||this.mode==="STACK_PAUSE"||this.mode==="FANNING"||this.mode==="REVEAL")return{hitCard:null};if(this.mode==="FANNED"){if(!this.canDrawCards)return{hitCard:null};const o=performance.now(),{undrawn:l}=this.syncCarouselSlotPositions(0),h=this.carouselSnapCard&&!this.carouselSnapCard.isDrawn?this.carouselSnapCard.carouselSlotPos:this.carouselSnapTarget,c=Math.abs(this.carouselVel)>.85||h!==null&&Math.abs(this.carouselIndex-h)>.25,d=this.findCarouselCardAt(t,n,l),u=!!(d&&!c&&Math.abs(d.carouselSlotPos-this.carouselIndex)<.22);return this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null,this.pointers.set(e,{id:e,pointerType:s,x:t,z:n,startX:t,startZ:n,prevX:t,prevZ:n,vx:0,vz:0,downCarouselIndex:this.carouselIndex,wasSettledOnHitCard:u,hitCardAtDown:d,maxDragDist:0,samples:[{x:t,t:o}],pinnedCard:null,downTime:o}),{hitCard:d}}this.mode==="STACKED"&&this.scatterDeck();const r=this.findTopCardAt(t,n),a={id:e,x:t,z:n,prevX:t,prevZ:n,vx:0,vz:0,pinnedCard:r,downTime:performance.now()};if(r&&r.pinnedBy===null){r.pinnedBy=e;const o=t-r.x,l=n-r.z,h=Math.cos(r.angle),c=Math.sin(r.angle);r.anchorLocalX=o*h-l*c,r.anchorLocalZ=o*c+l*h,this.bubbleUpPinnedCards(),this.syncCardHeights(0)}return this.pointers.set(e,a),{hitCard:r}}onPointerMove(e,t,n){const s=this.pointers.get(e);if(!s)return;if(this.mode==="FANNED"){if(!this.canDrawCards)return;const o=performance.now();s.x=t,s.z=n;const l=t-s.startX,h=n-s.startZ,c=Math.hypot(l,h);for(c>s.maxDragDist&&(s.maxDragDist=c),s.samples.push({x:t,t:o});s.samples.length>6&&o-s.samples[0].t>90;)s.samples.shift();if(s.maxDragDist>=.04){this.userMovedSinceDraw=!0;const{maxSpan:d}=this.syncCarouselSlotPositions(0),{dragUnitWorldX:u}=this.getCarouselMetrics(),p=s.downCarouselIndex-l/Math.max(.25,u);p<0?this.carouselIndex=p*.28:p>d?this.carouselIndex=d+(p-d)*.28:this.carouselIndex=p,this.carouselVel=0,this.carouselSnapTarget=null,this.carouselSnapCard=null}return}const r=this.bounds.halfX+.15,a=this.bounds.halfZ+.15;s.x=at(t,-r,r),s.z=at(n,-a,a)}confirmDrawCardByRank(e){if(!this.canDrawCards)return!1;const t=this.cards.find(n=>!n.isDrawn&&n.rank===e);return t?(t.isDrawn=!0,t.slotWeight=1,t.gapCloseDelay=.72,t.gapCloseProgress=0,t.fanPull=0,t.fanPullVel=0,t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,typeof this.onPreselectChange=="function"&&this.onPreselectChange(null),typeof this.onCardDraw=="function"&&this.onCardDraw(t),!0):!1}onPointerUp(e){const t=this.pointers.get(e);if(t){if(this.mode==="FANNED"){if(this.pointers.delete(e),!this.canDrawCards){this.selectedFanRank=-1;return}const{undrawn:n}=this.syncCarouselSlotPositions(0);if(!n.length)return;const s=performance.now(),r=s-t.downTime;if(t.maxDragDist<.16&&r<360){const c=t.hitCardAtDown&&!t.hitCardAtDown.isDrawn?t.hitCardAtDown:null;if(c){if(t.wasSettledOnHitCard){this.confirmCarouselSelection();return}this.userMovedSinceDraw=!0,this.carouselVel=0,this.carouselSnapCard=c,this.carouselSnapTarget=null,this.notifyCarouselChange(!0);return}if(this.userMovedSinceDraw){const d=this.findNearestUndrawnToPos(this.carouselIndex,n);this.carouselVel=0,this.carouselSnapCard=d,this.carouselSnapTarget=null,this.notifyCarouselChange(!0)}return}this.userMovedSinceDraw=!0;let o=0;if(t.samples&&t.samples.length>=2){const c=t.samples[0],d=t.samples[t.samples.length-1],u=(d.t-c.t)/1e3;u>.006&&s-d.t<110&&(o=(d.x-c.x)/u)}const{dragUnitWorldX:l}=this.getCarouselMetrics(),h=-o/Math.max(.25,l);if(Math.abs(h)>.85)this.carouselVel=at(h,-42,42),this.carouselSnapTarget=null,this.carouselSnapCard=null;else{const c=this.findNearestUndrawnToPos(this.carouselIndex,n);this.carouselVel=0,this.carouselSnapCard=c,this.carouselSnapTarget=null}return}t.pinnedCard&&t.pinnedCard.pinnedBy===e&&(t.pinnedCard.pinnedBy=null),this.pointers.delete(e)}}findTopCardAt(e,t){let n=null,s=-1;const r=Zi+.04,a=Kn+.04;for(let o=0;o<this.activeCount;o++){const l=this.cards[o];if(!l.scatterImpulseDone)continue;const h=e-l.x,c=t-l.z;if(h*h+c*c>wa*wa*1.15)continue;const d=Math.cos(l.angle),u=Math.sin(l.angle),p=h*d-c*u,g=h*u+c*d;Math.abs(p)<=r&&Math.abs(g)<=a&&l.rank>s&&(s=l.rank,n=l)}return n}bubbleUpPinnedCards(){const e=this.cards.slice(0,this.activeCount);e.sort((t,n)=>t.rank-n.rank);for(let t=0;t<e.length;t++)e[t].rank=t;for(let t=e.length-2;t>=0;t--){const n=e[t];if(!n.scatterImpulseDone||n.pinnedBy!==null)continue;const s=n.vx*n.vx+n.vz*n.vz;if(s<.3)continue;let r=n.rank,a=0;for(;r<e.length-1&&a<4;){const o=e[r+1];if(o.pinnedBy!==null||o.vx*o.vx+o.vz*o.vz>=s||Wo(n,o,.025))break;e[r]=o,e[r+1]=n,o.rank=r,n.rank=r+1,r++,a++}}for(const t of this.pointers.values()){const n=t.pinnedCard;if(!n||n.pinnedBy!==t.id||!n.scatterImpulseDone)continue;let s=n.rank;for(;s<e.length-1;){const r=e[s+1];if(r.pinnedBy!==null||Wo(n,r,.025))break;e[s]=r,e[s+1]=n,r.rank=s,n.rank=s+1,s++}}this.topRankCounter=e.length}normalizeRanks(){const e=this.cards.slice(0,this.activeCount);e.sort((t,n)=>t.rank-n.rank);for(let t=0;t<e.length;t++)e[t].rank=t;this.topRankCounter=e.length}syncCardHeights(e){const t=this.activeCount-1;for(let n=0;n<this.activeCount;n++){const s=this.cards[n],r=(s.rank+.5)*gn,a=gn*.5+id+s.rank*nd,o=pt(r,a,this.scatterFlatten);if(s.rank===t){const l=s.pinnedBy!==null?.012:0;e<=0?s.hoverLift=l:s.hoverLift+=(l-s.hoverLift)*Math.min(1,e*22)}else s.hoverLift=0;s.y=o+s.hoverLift,s.tiltX=0,s.tiltZ=0}}step(e){const t=Math.min(e,.05);if(t<=0||this.mode==="STACKED"||this.mode==="REVEAL")return;if(this.mode==="GATHERING"){this.stepGatherAnimation(t);return}if(this.mode==="STACK_PAUSE"){this.stackPauseTimer-=t,this.stackPauseTimer<=0&&this.startFanning();return}if(this.mode==="FANNING"){this.stepFanningAnimation(t);return}if(this.mode==="FANNED"){this.stepFannedInteraction(t);return}this.scatterFlatten=Math.min(1,this.scatterFlatten+t*2.6);for(const r of this.pointers.values()){const a=(r.x-r.prevX)/t,o=(r.z-r.prevZ)/t,l=20,h=Math.hypot(a,o),c=h>l?l/h:1;r.vx=r.vx*.35+a*c*.65,r.vz=r.vz*.35+o*c*.65,r.prevX=r.x,r.prevZ=r.z}const n=3,s=t/n;for(let r=0;r<n;r++)this.stepPhysicsSub(s);this.bubbleUpPinnedCards(),this.syncCardHeights(t)}stepGatherAnimation(e){this.gatherProgress=Math.min(1,this.gatherProgress+e*2.1);const t=1-Math.pow(1-this.gatherProgress,3);this.fanZoomProgress=pt(this.gatherStartZoom||0,0,t);for(let n=0;n<this.activeCount;n++){const s=this.cards[n],r=(s.rank+.5)*gn,a=Math.sin(this.gatherProgress*Math.PI)*(.12+s.rank/this.activeCount*.32);s.x=pt(s.gatherStartX,s.targetStackX,t),s.z=pt(s.gatherStartZ,s.targetStackZ,t),s.y=pt(s.gatherStartY,r,t)+a,s.angle=pt(s.gatherStartAngle,s.targetStackAngle,t),s.renderScale=pt(s.gatherStartScale||1,1,t),s.cardAlpha=pt(s.gatherStartAlpha??1,1,t),s.worldBankZ=pt(s.gatherStartBankZ||0,0,t),s.worldPitchX=pt(s.gatherStartPitchX||0,0,t),s.depthShade=pt(s.gatherStartShade??1,1,t),s.tiltX=0,s.tiltZ=0,s.hoverLift=0}if(this.gatherProgress>=1){this.scatterFlatten=0;for(let n=0;n<this.activeCount;n++){const s=this.cards[n];s.y=(s.rank+.5)*gn,s.cardAlpha=1,s.worldBankZ=0,s.worldPitchX=0,s.depthShade=1,s.tiltX=0,s.tiltZ=0}this.afterGatherFan?(this.afterGatherFan=!1,this.stackPauseTimer=.24,this.setMode("STACK_PAUSE")):this.setMode("STACKED")}}setHoverPoint(e,t){if(!this.canDrawCards){this.hoverPoint=null,this.lastHoverRank=-1;return}this.hoverPoint={x:e,z:t}}clearHoverPoint(){this.hoverPoint=null,this.lastHoverRank=-1}stepFanningAnimation(e){this.fanElapsed+=e;const t=1.06,n=this.fanElapsed,s=at(n/.88,0,1);this.fanZoomProgress=s*s*s*(s*(s*6-15)+10);const{undrawn:r}=this.syncCarouselSlotPositions(0),a=r.length,o=this.getCarouselMetrics(),l=-3,h=at(n/.24,0,1),c=1-Math.pow(1-h,3),d=at((n-.52)/.48,0,1),u=d*d*(3-2*d),p=at((n-.16)/.72,0,1),g=p*p*(3-2*p);for(let _=0;_<a;_++){const m=r[_],f=m.carouselSlotPos-this.carouselIndex,M=Math.abs(f),S=this.getCarouselPoseForOffset(f,o);if(S.alpha<=.006){m.cardAlpha=0,m.borderGlow=0,m.tiltX=0,m.tiltZ=0;continue}const v=Math.max(0,f-l),C=.2+v/6*.46,T=v<=.001?1:at((n-.22)/C,0,1),w=1-Math.pow(1-T,3),R=pt(l,f,w),b=this.getCarouselPoseForOffset(R,o,{scrollParting:!1});m.x=pt(m.fanStartX,b.x,c),m.z=pt(m.fanStartZ,b.z,c);const x=.58-M*.025;m.y=pt(x,S.y,g)+f*.0025*(1-w);const P=m.isReversed?Math.abs(m.fanStartAngle-Math.PI)<=Math.abs(m.fanStartAngle+Math.PI)?Math.PI:-Math.PI:0;m.fanRevOffset=P,m.angle=pt(m.fanStartAngle,b.angle+P,c),m.renderScale=pt(m.fanStartScale||1,b.scale,this.fanZoomProgress),m.worldBankZ=b.worldBankZ*c,m.worldPitchX=b.worldPitchX*c,m.depthShade=pt(1,S.depthShade,u),m.cardAlpha=pt(1,S.alpha,u);const B=at((n-.56)/.42,0,1),F=B*B*(3-2*B);m.borderGlow=S.focusWeight>.72?S.focusWeight*F:0,m.tiltX=0,m.tiltZ=0}n>=t&&this.finishFanningToRest()}finishFanningToRest(){this.fanZoomProgress=1;const{undrawn:e}=this.syncCarouselSlotPositions(0),t=this.getCarouselMetrics();let n=null,s=0;for(let r=0;r<e.length;r++){const a=e[r],o=a.carouselSlotPos-this.carouselIndex,l=this.getCarouselPoseForOffset(o,t);a.x=l.x,a.y=l.y,a.z=l.z,a.angle=l.angle+a.fanRevOffset,a.renderScale=l.scale,a.cardAlpha=l.alpha,a.worldBankZ=l.worldBankZ,a.worldPitchX=l.worldPitchX,a.depthShade=l.depthShade,a.fanPull=0,a.fanPullVel=0,a.fanShiftU=0,a.pullProgress=0,a.pullOffsetX=0,a.isDrawArmed=!1,a.returningToSlot=!1,a.borderGlow=Math.abs(o)<.38?l.focusWeight:0,a.borderGlow>s&&(s=a.borderGlow,n=a)}this.highlightedCard=n,this.lastHoverRank=-1,this.fanSweepActivity=0,this.setMode("FANNED"),this.notifyCarouselChange(!0)}findCarouselCardAt(e,t,n=null){const s=n||this.getUndrawnCardsOrdered();if(!s.length)return null;let r=null,a=-1/0;const o=this.activeCamY||13.5,l=this.activeCamZ??1.66;for(let h=0;h<s.length;h++){const c=s[h],d=c.renderScale||0,u=c.cardAlpha??1;if(d<.15||u<.1)continue;const p=o/Math.max(2.5,o-(c.y||0)),g=c.x*p,_=l+(c.z-l)*p,m=d*p,f=e-g,M=t-_,S=Zi*m*Math.cos(c.worldBankZ||0)+.045,v=Kn*m+.055;if(f*f+M*M>(S*S+v*v)*1.18)continue;const C=Math.cos(c.angle),T=Math.sin(c.angle),w=f*C-M*T,R=f*T+M*C;Math.abs(w)<=S&&Math.abs(R)<=v&&c.y>a&&(a=c.y,r=c)}return r}findCarouselSlotAt(e,t){const n=this.findCarouselCardAt(e,t);return n?n.undrawnIdx:-1}stepFannedInteraction(e){const{undrawn:t,maxSpan:n,hasOpenGapNearCenter:s}=this.syncCarouselSlotPositions(e),r=t.length;if(r===0){this.highlightedCard=null;return}const a=this.canDrawCards&&this.pointers.size>0;if(this.isScrubberDragging&&this.scrubberTargetIndex!==null)this.carouselIndex+=(this.scrubberTargetIndex-this.carouselIndex)*Math.min(1,e*28);else if(!a&&!this.isScrubberDragging){if(this.carouselSnapCard&&!this.carouselSnapCard.isDrawn){const c=at(this.carouselSnapCard.carouselSlotPos,0,n),d=c-this.carouselIndex;this.carouselIndex+=d*Math.min(1,e*12.5),Math.abs(d)<.003&&(this.carouselIndex=c,this.carouselSnapCard=null)}else if(this.carouselSnapTarget!==null){const c=at(this.carouselSnapTarget,0,n),d=c-this.carouselIndex;this.carouselIndex+=d*Math.min(1,e*12.5),Math.abs(d)<.003&&(this.carouselIndex=c,this.carouselSnapTarget=null)}else if(!this.userMovedSinceDraw&&(s||!this.canDrawCards))this.carouselVel=0,this.carouselIndex>n?this.carouselIndex=n:this.carouselIndex<0&&(this.carouselIndex=0);else if(this.carouselIndex+=this.carouselVel*e,this.carouselVel*=Math.exp(-5.4*e),this.carouselIndex<0)this.carouselIndex+=(0-this.carouselIndex)*Math.min(1,e*14),this.carouselVel*=Math.exp(-14*e);else if(this.carouselIndex>n)this.carouselIndex+=(n-this.carouselIndex)*Math.min(1,e*14),this.carouselVel*=Math.exp(-14*e);else if(Math.abs(this.carouselVel)<2.2){const c=this.findNearestUndrawnToPos(this.carouselIndex,t),d=c?at(c.carouselSlotPos,0,n):0,u=(d-this.carouselIndex)*11.5;this.carouselIndex+=u*e,Math.abs(this.carouselVel)<.18&&Math.abs(d-this.carouselIndex)<.003&&(this.carouselIndex=d,this.carouselVel=0)}}const o=this.getCarouselMetrics(),l=this.findNearestUndrawnToPos(this.carouselIndex,t);let h=null;for(let c=0;c<r;c++){const d=t[c],u=d.carouselSlotPos-this.carouselIndex,p=this.getCarouselPoseForOffset(u,o);d.x=p.x,d.y=p.y,d.z=p.z,d.renderScale=p.scale,d.cardAlpha=p.alpha,d.worldBankZ=p.worldBankZ,d.worldPitchX=p.worldPitchX,d.depthShade=p.depthShade,d.angle=Xo(p.angle+d.fanRevOffset),d.tiltX=0,d.tiltZ=0;const g=this.canDrawCards&&d===l&&Math.abs(u)<.38,_=g?at(1-Math.abs(u)*1.7,.25,1):0;d.borderGlow+=(_-d.borderGlow)*Math.min(1,e*12),d.borderGlow<.005&&_===0&&(d.borderGlow=0),g&&(h=d)}this.highlightedCard=this.canDrawCards?h:null,this.notifyCarouselChange(!1)}stepPhysicsSub(e){const{colliderRadius:t,friction:n,pushForce:s,dragStiffness:r,cardToCard:a}=this.params;for(let d=0;d<this.activeCount;d++){const u=this.cards[d];u.scatterImpulseDone||(u.scatterDelay-=e,u.scatterDelay<=0&&(u.scatterImpulseDone=!0,u.vx=u.pendingVx,u.vz=u.pendingVz,u.omega=u.pendingOmega))}for(const d of this.pointers.values()){const u=d.pinnedCard;if(u&&u.pinnedBy===d.id&&u.scatterImpulseDone){const M=Math.cos(u.angle),S=Math.sin(u.angle),v=u.anchorLocalX*M+u.anchorLocalZ*S,C=-u.anchorLocalX*S+u.anchorLocalZ*M,T=u.x+v,w=u.z+C,R=d.x-T,b=d.z-w,x=u.vx+u.omega*C,P=u.vz-u.omega*v,B=r*14,F=r*.95,G=R*B+(d.vx-x)*F,X=b*B+(d.vz-P)*F;u.vx+=G*e,u.vz+=X*e;const V=C*G-v*X;u.omega+=V/(sd*1.35)*e,u.omega*=Math.exp(-8.5*e)}const p=Zi-Ta,g=Kn-Ta,_=t+Ta,m=t+wa,f=m*m;for(let M=0;M<this.activeCount;M++){const S=this.cards[M];if(!S.scatterImpulseDone||S.pinnedBy!==null)continue;const v=d.x-S.x,C=d.z-S.z;if(v*v+C*C>f)continue;const T=Math.cos(S.angle),w=Math.sin(S.angle),R=v*T-C*w,b=v*w+C*T,x=at(R,-p,p),P=at(b,-g,g),B=R-x,F=b-P,G=B*B+F*F;if(G<_*_){const X=Math.sqrt(G);let V,Q,H;if(X>1e-5)V=-B/X,Q=-F/X,H=_-X;else{if(Math.hypot(d.vx,d.vz)>.25){const it=d.vx*T-d.vz*w,I=d.vx*w+d.vz*T,Ut=Math.hypot(it,I)||1;V=it/Ut,Q=I/Ut}else V=R>=0?-1:1,Q=0;H=_*.65}const ie=V*T+Q*w,ae=-V*w+Q*T,_e=x*T+P*w,Fe=-x*w+P*T,je=H*.48*s;S.x+=ie*je,S.z+=ae*je;const q=S.vx+S.omega*Fe,te=S.vz-S.omega*_e,ge=d.vx-q,re=d.vz-te,be=ge*ie+re*ae;let Ce=ie*(H*16*s),Le=ae*(H*16*s);if(be>0){const ke=be*.85*s;Ce+=ie*ke,Le+=ae*ke;const it=ge-be*ie,I=re-be*ae;Ce+=it*.32*s,Le+=I*.32*s}S.vx+=Ce*e*14,S.vz+=Le*e*14;const ot=Fe*Ce-_e*Le;S.omega+=ot/sd*e*7.5}}}if(a>.01){const d=(Zi+Kn)*.82,u=d*d;for(let p=0;p<this.activeCount;p++){const g=this.cards[p];if(g.scatterImpulseDone)for(let _=p+1;_<this.activeCount;_++){const m=this.cards[_];if(!m.scatterImpulseDone)continue;const f=m.x-g.x,M=m.z-g.z,S=f*f+M*M;if(S>=u||S<1e-7)continue;const v=g.vx*g.vx+g.vz*g.vz,C=m.vx*m.vx+m.vz*m.vz,T=g.pinnedBy!==null,w=m.pinnedBy!==null;if(!T&&!w&&v<.04&&C<.04)continue;const R=Math.sqrt(S),b=f/R,x=M/R,P=(d-R)/d,B=g.vx-m.vx,F=g.vz-m.vz,G=B*b+F*x,X=T?.15:w?.85:.5,V=1-X,Q=P*P*9.5*a;let H=b*Q,ie=x*Q;if(G>0){const _e=G*.42*a*P;H+=b*_e+B*.14*a*P,ie+=x*_e+F*.14*a*P}g.vx-=H*X*e*10,g.vz-=ie*X*e*10,m.vx+=H*V*e*10,m.vz+=ie*V*e*10;const ae=(b*F-x*B)*.38*a*P;T||(g.omega-=ae*e*5),w||(m.omega+=ae*e*5)}}}const o=14.5,l=16,h=this.bounds.halfX,c=this.bounds.halfZ;for(let d=0;d<this.activeCount;d++){const u=this.cards[d];if(!u.scatterImpulseDone)continue;const p=u.pinnedBy!==null,g=Math.hypot(u.vx,u.vz);if(g>o){const _=o/g;u.vx*=_,u.vz*=_}if(u.omega=at(u.omega,-l,l),u.x+=u.vx*e,u.z+=u.vz*e,u.angle+=u.omega*e,p)u.vx*=Math.exp(-10*e),u.vz*=Math.exp(-10*e);else{const _=Math.exp(-n*.52*e);u.vx*=_,u.vz*=_;const m=Math.hypot(u.vx,u.vz),f=n*.55*e;if(m<=f)u.vx=0,u.vz=0;else{const M=(m-f)/m;u.vx*=M,u.vz*=M}u.omega*=Math.exp(-n*.78*e),Math.abs(u.omega)<.03&&(u.omega=0)}if(u.x>h){const _=u.x-h;u.x=h-_*.05,u.vx>0&&(u.vx*=-.25),u.omega*=.85}else if(u.x<-h){const _=-h-u.x;u.x=-h+_*.05,u.vx<0&&(u.vx*=-.25),u.omega*=.85}if(u.z>c){const _=u.z-c;u.z=c-_*.05,u.vz>0&&(u.vz*=-.25),u.omega*=.85}else if(u.z<-c){const _=-c-u.z;u.z=-c+_*.05,u.vz<0&&(u.vz*=-.25),u.omega*=.85}}}}function Wo(i,e,t=.025){const n=e.x-i.x,s=e.z-i.z,r=(wa+t)*2;if(n*n+s*s>r*r)return!1;const a=Zi+t,o=Kn+t,l=Math.cos(i.angle),h=Math.sin(i.angle),c=l,d=-h,u=h,p=l,g=Math.cos(e.angle),_=Math.sin(e.angle),m=g,f=-_,M=_,S=g,v=Math.abs(c*m+d*f),C=Math.abs(c*M+d*S),T=Math.abs(u*m+p*f),w=Math.abs(u*M+p*S);return!(Math.abs(n*c+s*d)>a+a*v+o*C||Math.abs(n*u+s*p)>o+a*T+o*w||Math.abs(n*m+s*f)>a+a*v+o*T||Math.abs(n*M+s*S)>o+a*C+o*w)}function at(i,e,t){return i<e?e:i>t?t:i}function pt(i,e,t){return i+(e-i)*t}function Xo(i){let e=i%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}const Yv=[["major_00_fool","愚者","The Fool"],["major_01_magician","魔術師","The Magician"],["major_02_high_priestess","女祭司","The High Priestess"],["major_03_empress","皇后","The Empress"],["major_04_emperor","皇帝","The Emperor"],["major_05_hierophant","教皇","The Hierophant"],["major_06_lovers","戀人","The Lovers"],["major_07_chariot","戰車","The Chariot"],["major_08_strength","力量","Strength"],["major_09_hermit","隱者","The Hermit"],["major_10_wheel_of_fortune","命運之輪","Wheel of Fortune"],["major_11_justice","正義","Justice"],["major_12_hanged_man","倒吊人","The Hanged Man"],["major_13_death","死神","Death"],["major_14_temperance","節制","Temperance"],["major_15_devil","惡魔","The Devil"],["major_16_tower","高塔","The Tower"],["major_17_star","星星","The Star"],["major_18_moon","月亮","The Moon"],["major_19_sun","太陽","The Sun"],["major_20_judgement","審判","Judgement"],["major_21_world","世界","The World"]],Zv=[{key:"wands",zh:"權杖",en:"Wands"},{key:"cups",zh:"聖杯",en:"Cups"},{key:"swords",zh:"寶劍",en:"Swords"},{key:"pentacles",zh:"錢幣",en:"Pentacles"}],jv=[["ace","王牌","Ace"],["02","二","Two"],["03","三","Three"],["04","四","Four"],["05","五","Five"],["06","六","Six"],["07","七","Seven"],["08","八","Eight"],["09","九","Nine"],["10","十","Ten"],["page","侍者","Page"],["knight","騎士","Knight"],["queen","皇后","Queen"],["king","國王","King"]],Ba=[];for(const[i,e,t]of Yv)Ba.push({id:i,zhName:e,enName:t,imageUrl:`./assets/cards/${i}.jpg`});for(const i of Zv)for(const[e,t,n]of jv){const s=`${i.key}_${e}`;Ba.push({id:s,zhName:`${i.zh}${t}`,enName:`${n} of ${i.en}`,imageUrl:`./assets/cards/${s}.jpg`})}const ln=[{id:"single_guidance_1",name:"單張指引牌陣",desc:"聚焦當下最核心的一句行動提醒與心態校準",slots:[{label:"核心指引",hint:"針對問題當下最有幫助的視角、方向與態度",portrait:{x:0,z:-.06},landscape:{x:0,z:-.04}}]},{id:"time_flow_3",name:"時間之流三牌陣",desc:"梳理事件的來龍去脈與未來走向",slots:[{label:"過去",hint:"影響現況的根源與過往成因",portrait:{x:-1.56,z:-.04},landscape:{x:-1.62,z:-.04}},{label:"現在",hint:"當下正在經歷的處境與核心能量",portrait:{x:0,z:-.04},landscape:{x:0,z:-.04}},{label:"未來",hint:"順著目前能量延伸的發展方向",portrait:{x:1.56,z:-.04},landscape:{x:1.62,z:-.04}}]},{id:"mind_body_spirit_3",name:"身心靈三角牌陣",desc:"檢視內在思緒、情感渴望與高我指引",slots:[{label:"心智",hint:"目前的理性思考、觀念與盲點",portrait:{x:-1.12,z:1.22},landscape:{x:-1.28,z:.98}},{label:"情感",hint:"潛意識裡真實的感受與內心渴望",portrait:{x:1.12,z:1.22},landscape:{x:1.28,z:.98}},{label:"靈性指引",hint:"整合身心後的高維度核心建議",portrait:{x:0,z:-1.34},landscape:{x:0,z:-1.02}}]},{id:"four_elements_4",name:"四元素平衡牌陣",desc:"從行動、情感、思維、現實四個面向全面剖析",slots:[{label:"火・行動",hint:"外在推進力、熱情與直覺動機",portrait:{x:0,z:-1.78},landscape:{x:0,z:-1.16}},{label:"水・情感",hint:"情緒流動、直覺感受與人際連結",portrait:{x:-1.36,z:.04},landscape:{x:-1.58,z:.02}},{label:"風・思維",hint:"邏輯判斷、溝通方式與思緒盲區",portrait:{x:1.36,z:.04},landscape:{x:1.58,z:.02}},{label:"土・現實",hint:"實際資源、財務與具體落地結果",portrait:{x:0,z:1.84},landscape:{x:0,z:1.2}}]},{id:"relationship_mirror_4",name:"關係對鏡四牌陣",desc:"映照雙方立場、關係課題與未來互動",slots:[{label:"你的狀態",hint:"你在這段關係或合作中的真實心態",portrait:{x:-1.1,z:-1.32},landscape:{x:-1.24,z:-1.06}},{label:"對方狀態",hint:"對方目前的想法、感受與立場",portrait:{x:1.1,z:-1.32},landscape:{x:1.24,z:-1.06}},{label:"關係課題",hint:"雙方之間需要跨越的阻礙或功課",portrait:{x:-1.1,z:1.36},landscape:{x:-1.24,z:1.1}},{label:"未來走向",hint:"關係接下來的整體演變趨勢",portrait:{x:1.1,z:1.36},landscape:{x:1.24,z:1.1}}]},{id:"two_paths_5",name:"二擇一抉擇牌陣",desc:"比較兩條道路各自的發展過程與最終結果",slots:[{label:"抉擇核心",hint:"面對這個選擇時你最核心的內在動機",portrait:{x:0,z:2.12},landscape:{x:0,z:1.18}},{label:"選項 A 過程",hint:"踏上道路 A 近期會經歷的變化",portrait:{x:-.88,z:.05},landscape:{x:-1.24,z:.06}},{label:"選項 B 過程",hint:"踏上道路 B 近期會經歷的變化",portrait:{x:.88,z:.05},landscape:{x:1.24,z:.06}},{label:"選項 A 結果",hint:"選擇道路 A 最終帶來的收穫與局勢",portrait:{x:-1.48,z:-2.02},landscape:{x:-2.36,z:-1.06}},{label:"選項 B 結果",hint:"選擇道路 B 最終帶來的收穫與局勢",portrait:{x:1.48,z:-2.02},landscape:{x:2.36,z:-1.06}}]},{id:"shadow_work_5",name:"陰影探索五牌陣",desc:"照見外在面具與內在陰影，打破重複的生命迴圈",slots:[{label:"當下自我",hint:"目前身心與現實所處的真實位置",portrait:{x:0,z:-2.22},landscape:{x:0,z:-1.26}},{label:"外在面具",hint:"習慣向外界展示或勉強扮演的形象",portrait:{x:-1.52,z:-.36},landscape:{x:-2.06,z:-.22}},{label:"內在陰影",hint:"潛意識裡逃避、壓抑或不願承認的恐懼與渴望",portrait:{x:1.52,z:-.36},landscape:{x:2.06,z:-.22}},{label:"核心課題",hint:"這段經歷與迴圈正試圖教會你的功課",portrait:{x:-.98,z:1.76},landscape:{x:-1.18,z:1.16}},{label:"成長路徑",hint:"帶來療癒與自我整合的下一步心態",portrait:{x:.98,z:1.76},landscape:{x:1.18,z:1.16}}]},{id:"horseshoe_7",name:"馬蹄鐵七牌陣",desc:"針對卡關困局與過渡期，挖掘隱藏變數與破局行動",slots:[{label:"過去影響",hint:"事件的起點與累積至今的遠因",portrait:{x:-1.7,z:-2.38},landscape:{x:-2.92,z:-1.06}},{label:"現在狀態",hint:"你當下所處的立場與真實局勢",portrait:{x:-1.48,z:-.68},landscape:{x:-1.96,z:-.26}},{label:"隱藏因素",hint:"尚未察覺的幕後推力或潛在變數",portrait:{x:-1.02,z:.98},landscape:{x:-1,z:.52}},{label:"主要阻礙",hint:"目前最核心的難關與卡點",portrait:{x:0,z:2.22},landscape:{x:0,z:1.12}},{label:"外在環境",hint:"周遭人事物或客觀局勢帶來的牽動",portrait:{x:1.02,z:.98},landscape:{x:1,z:.52}},{label:"建議行動",hint:"突破目前僵局最務實的行動與心態樞紐",portrait:{x:1.48,z:-.68},landscape:{x:1.96,z:-.26}},{label:"可能結果",hint:"落實建議行動後最可能延伸的發展結局",portrait:{x:1.7,z:-2.38},landscape:{x:2.92,z:-1.06}}]},{id:"venus_love_8",name:"維納斯之愛牌陣",desc:"深度剖析雙方真心、互動張力、潛意識不安與感情未來",slots:[{label:"你的真心",hint:"你內心深處對這段感情的真實期待與愛意",portrait:{x:-1.68,z:-1.24},landscape:{x:-2.14,z:-.74}},{label:"對方真心",hint:"對方內心深處對你的真實感受與想法",portrait:{x:1.68,z:-1.24},landscape:{x:2.14,z:-.74}},{label:"你的影響",hint:"你在實際相處中帶給這段關係的推進或壓力",portrait:{x:-1.68,z:.46},landscape:{x:-2.14,z:.74}},{label:"對方影響",hint:"對方在實際互動中表現出的態度與行動影響",portrait:{x:1.68,z:.46},landscape:{x:2.14,z:.74}},{label:"外在阻礙",hint:"兩人表面爭執或現實層面卡住的阻礙",portrait:{x:0,z:.54},landscape:{x:0,z:.7}},{label:"潛意識課題",hint:"關係背後沒說出口的不安與深層依附課題",portrait:{x:0,z:2.1},landscape:{x:0,z:2.04}},{label:"未來趨勢",hint:"這段感情接下來的整體演變方向",portrait:{x:0,z:-2.58},landscape:{x:0,z:-1.98}},{label:"感情指引",hint:"給你在這段關係中最溫柔務實的行動建議",portrait:{x:0,z:-1.02},landscape:{x:0,z:-.64}}]},{id:"celtic_cross_10",name:"塞爾特十字牌陣",desc:"全方位剖析重大人生轉折、潛意識根源、外在環境與最終結果",slots:[{label:"現況核心",hint:"你目前身處的核心局勢與主要能量",crossBase:!0,portrait:{x:-.74,z:-.36},landscape:{x:-1.1,z:-.18}},{label:"交錯挑戰",hint:"橫疊於現況之上，眼前正面交鋒的關鍵阻礙或助力",crossed:!0,portrait:{x:-.74,z:-.36},landscape:{x:-1.1,z:-.18}},{label:"潛意識根源",hint:"事件底層尚未察覺的深層心理根基與成因",portrait:{x:-.74,z:1.84},landscape:{x:-1.1,z:1.54}},{label:"近期過去",hint:"剛發生並形塑出目前局面的背景脈絡",portrait:{x:-1.96,z:-.36},landscape:{x:-2.52,z:-.18}},{label:"意識目標",hint:"你頭腦中期盼達成的理想方向與最高可能",portrait:{x:-.74,z:-2.22},landscape:{x:-1.1,z:-1.8}},{label:"近期未來",hint:"接下來幾週至數月即將浮現的新局勢",portrait:{x:.48,z:-.36},landscape:{x:.32,z:-.18}},{label:"自我態度",hint:"你面對這件事的主觀心態與所站的位置",portrait:{x:1.82,z:1.94},landscape:{x:2.1,z:1.82}},{label:"外在環境",hint:"周遭他人眼光、家庭職場與客觀環境的影響",portrait:{x:1.82,z:.46},landscape:{x:2.1,z:.58}},{label:"希望與恐懼",hint:"內心深處最盼望卻又最害怕發生的投射",portrait:{x:1.82,z:-1.02},landscape:{x:2.1,z:-.66}},{label:"最終結果",hint:"匯聚所有內在與外在力量後延伸出的長遠走向",portrait:{x:1.82,z:-2.5},landscape:{x:2.1,z:-1.9}}]}];function Kv(i=null){const e=i&&ln.length>1?ln.filter(t=>t.id!==i):ln;return e[Math.floor(Math.random()*e.length)]}const Qv={upright:"用溫柔而堅定的力量面對挑戰，內心的勇氣勝過蠻力。",reversed:"對自己的能力有些沒信心，情緒也容易一下子就被牽動。"},Jv={upright:"凡事終將回到公平的天秤上，誠實面對，因果自有答案。",reversed:"覺得有點不公平，或是逃避該負的責任，真相仍待釐清。"},ex={upright:"一個階段正在結束，為的是讓更好的新篇章能夠展開。",reversed:"明知該放下卻還捨不得，改變的腳步暫時被自己拖住了。"},tx={upright:"用耐心調和不同的力量，在生活中找到剛剛好的平衡點。",reversed:"步調有點失衡，太過或不及，需要重新找回生活的節奏。"},nx={upright:"內心有個聲音在召喚你覺醒，是時候正視真正想做的事了。",reversed:"對自己太過苛責，或是選擇忽略內心那個重要的召喚。"},ix={"The Fool":{upright:"帶著初生之犢的勇氣，放心踏出這一步，未知的旅程正等著你。",reversed:"有點猶豫不決，害怕踏出舒適圈，也可能行動前思慮太少。"},"The Magician":{upright:"你擁有實現目標所需的一切資源，只要專注意念，就能心想事成。",reversed:"才華還沒被好好運用，或是心力太分散，讓計畫遲遲無法落地。"},"The High Priestess":{upright:"答案其實在你心裡，靜下心傾聽直覺，會比向外尋求更準確。",reversed:"與內在直覺有些疏離，或是有些事還不到能說出口的時候。"},"The Empress":{upright:"豐盛與滋養正在你身邊蔓延，也是創造力與愛湧現的時刻。",reversed:"照顧別人之餘也別忘了自己，創造力暫時卡住，需要重新滋養身心。"},"The Emperor":{upright:"用穩健的架構與決心掌握局面，展現出可靠的領導力量。",reversed:"掌控欲望過了頭，或是規則鬆散、缺乏該有的秩序與紀律。"},"The Hierophant":{upright:"傳統智慧與既有制度能給你穩定的指引，值得參考前人經驗。",reversed:"不想再照舊有規矩走，開始想走出屬於自己的一條路。"},"The Lovers":{upright:"一段建立在真心與共同價值上的關係，讓彼此更加契合。",reversed:"價值觀出現落差，關係需要多一點溝通，或面臨不易的抉擇。"},"The Chariot":{upright:"憑著堅定的意志力克服阻礙，朝目標穩穩前進、贏得勝利。",reversed:"方向有點失焦，或是內心兩股力量在拉扯，需要重新聚焦。"},Strength:Qv,"The Hermit":{upright:"適合暫時退一步，獨處沉澱，向內尋找屬於自己的答案。",reversed:"把自己關得太久，感覺有點孤立，該找人說說話、走出來了。"},"Wheel of Fortune":{upright:"命運的齒輪正在轉動，變化即將帶來新的機會與轉折。",reversed:"感覺運勢卡住或事與願違，其實只是循環走到另一個階段。"},Justice:Jv,"The Hanged Man":{upright:"換個角度看事情，暫時放手等待，反而能看見新的可能。",reversed:"遲遲不肯放下，原地打轉，拖延反而讓自己更綁手綁腳。"},Death:ex,Temperance:tx,"The Devil":{upright:"看看是什麼樣的執念或習慣把自己綁住，覺察就是鬆綁的開始。",reversed:"開始有意識要掙脫舊有的束縛，慢慢找回屬於自己的主導權。"},"The Tower":{upright:"舊有的框架突然瓦解，看似震盪，卻是騰出空間迎接真實的開始。",reversed:"還在抗拒必要的改變，或是把即將到來的震盪一再往後拖延。"},"The Star":{upright:"低潮之後重新燃起希望，相信美好的事情正在慢慢靠近。",reversed:"對未來有點失去信心，需要重新找回對自己與世界的信任。"},"The Moon":{upright:"有些事還籠罩在迷霧與不安中，但直覺會帶你找到方向。",reversed:"困惑與恐懼漸漸散去，事情的真相開始變得清晰起來。"},"The Sun":{upright:"喜悅、活力與成功正在向你靠近，盡情享受這份明亮的能量。",reversed:"快樂暫時打了折扣，成果來得慢一些，也該多關心內在小孩。"},Judgement:nx,"The World":{upright:"一段旅程圓滿完成，所有努力都到位，值得好好慶祝這份完整。",reversed:"還差臨門一腳才算完成，或是走了捷徑讓結果不夠踏實。"},"Ace of Wands":{upright:"一股新的靈感與熱情正在燃起，是展開行動的絕佳起點。",reversed:"動力還沒真正點燃，靈感卡住，或是遲遲踏不出第一步。"},"Two of Wands":{upright:"站在更高的地方規劃未來，準備踏出舒適圈迎接新版圖。",reversed:"對未知有些猶豫，寧可待在安全範圍，計畫也還沒想清楚。"},"Three of Wands":{upright:"眼光放遠，先前的努力開始拓展，機會正緩緩從遠方而來。",reversed:"進度比預期慢，視野暫時受限，計畫需要重新調整方向。"},"Four of Wands":{upright:"值得慶祝的時刻到了，家人朋友團聚，氣氛溫暖又和樂。",reversed:"慶祝的心情延後了些，或是家庭、住所正經歷一些調整。"},"Five of Wands":{upright:"意見紛雜、彼此較勁，透過良性的競爭激盪出更好的火花。",reversed:"衝突暫時平息，或是紛爭轉往內心，變成自己與自己的拉扯。"},"Six of Wands":{upright:"努力終於獲得肯定，帶著勝利的光采，值得抬頭挺胸。",reversed:"肯定來得慢一些，或是成就感只有自己知道也無妨。"},"Seven of Wands":{upright:"堅守自己的立場，即使面對挑戰也要穩穩守住這份信念。",reversed:"壓力排山倒海而來，有點想放棄，感覺自己孤軍奮戰。"},"Eight of Wands":{upright:"事情進展迅速，訊息與行動快速到位，順勢而為就對了。",reversed:"步調突然慢了下來，事情延誤，讓人有點焦急想加快腳步。"},"Nine of Wands":{upright:"雖然已經有點疲憊，仍憑著韌性守住陣地，撐過最後一哩路。",reversed:"身心俱疲、防備心變重，快到終點卻幾乎想放棄，需要喘口氣。"},"Ten of Wands":{upright:"肩上扛著不少責任，雖然辛苦，但終點已經在不遠處。",reversed:"負擔重得喘不過氣，是時候放下一些、學著分擔或授權了。"},"Page of Wands":{upright:"帶著滿滿好奇心探索新點子，充滿冒險與熱情的起步。",reversed:"計畫還不夠踏實，三分鐘熱度，方向感也有點模糊。"},"Knight of Wands":{upright:"滿懷熱情勇往直前，帶著冒險精神迎向新的挑戰與旅程。",reversed:"行動有點衝動躁進，能量四散，容易半途改變主意。"},"Queen of Wands":{upright:"自信、獨立又溫暖，用充沛的熱情感染身邊的每一個人。",reversed:"對自己有點沒安全感，情緒容易被牽動，或顯得強勢固執。"},"King of Wands":{upright:"以遠見與魄力領導全局，具備開創新局的企業家精神。",reversed:"行事有些急躁專斷，期望值過高，讓人感覺不容易親近。"},"Ace of Cups":{upright:"一份新的情感正在萌芽，內心洋溢著愛與溫柔的能量。",reversed:"情感表達有點壓抑，內心感覺空虛，需要重新打開心房。"},"Two of Cups":{upright:"彼此心意相通、互相吸引，建立一段對等而真誠的連結。",reversed:"關係中出現一點失衡，溝通有落差，需要多一些理解。"},"Three of Cups":{upright:"與朋友歡聚同樂，一起分享喜悅，友誼帶來滿滿的能量。",reversed:"玩得有點過頭，或人際間出現閒言閒語，讓關係有些疏離。"},"Four of Cups":{upright:"對眼前的一切提不起勁，需要停下來想想真正想要的是什麼。",reversed:"沉悶的心情逐漸鬆動，重新對生活與機會燃起興趣。"},"Five of Cups":{upright:"為失去的事物感到失落，但別忘了回頭看看還留著的部分。",reversed:"漸漸走出低潮，開始接受已經發生的事，重新找回平靜。"},"Six of Cups":{upright:"懷念起單純美好的過去，那份純真的溫暖依然溫暖人心。",reversed:"有點沉溺在回憶裡，該把眼光放回當下，往前繼續走。"},"Seven of Cups":{upright:"眼前有許多選項與幻想，需要看清楚哪個才是真正實在的。",reversed:"思緒漸漸清晰，終於能從一堆選擇中做出踏實的決定。"},"Eight of Cups":{upright:"即使已擁有不少，仍決定轉身離開，去追尋更深的意義。",reversed:"明知該離開卻遲遲不肯走，在原地徘徊、拿不定主意。"},"Nine of Cups":{upright:"心願得到滿足，滿滿的知足與幸福感讓人由衷微笑。",reversed:"表面滿足內心卻空虛，或是享樂過了頭反而不太踏實。"},"Ten of Cups":{upright:"家庭和樂、情感圓滿，這份幸福是內心最深的富足。",reversed:"關係中有些小摩擦，期待與現實有落差，需要多些包容。"},"Page of Cups":{upright:"帶著純真的好奇心接收靈感或訊息，情感細膩又富創意。",reversed:"情緒容易反覆，創作靈感暫時卡住，心思也有些不成熟。"},"Knight of Cups":{upright:"浪漫又體貼，跟隨內心的感受，用真誠去追求所愛。",reversed:"容易活在浪漫想像裡，情緒陰晴不定，讓人有點捉摸不定。"},"Queen of Cups":{upright:"溫柔體貼、情感豐沛，用細膩的直覺照顧身邊的人。",reversed:"情緒界線變得模糊，容易被他人的情緒淹沒或過度依賴。"},"King of Cups":{upright:"情緒穩定又成熟，能以圓融的智慧同理並包容他人。",reversed:"表面平靜內心暗潮洶湧，情緒被壓抑或用來操控局面。"},"Ace of Swords":{upright:"思路瞬間清晰，一個重要的想法或真相破繭而出。",reversed:"思緒有些混亂，溝通容易產生誤會，判斷也不夠清楚。"},"Two of Swords":{upright:"面對兩難的選擇暫時按兵不動，內心處於觀望的僵局。",reversed:"遲遲無法決定，資訊太多反而更亂，緊繃的情緒也該鬆一鬆。"},"Three of Swords":{upright:"心裡有些傷痛與失落，允許自己感受，才能真正療癒。",reversed:"傷口正在慢慢癒合，學著原諒，把心裡的痛慢慢放下。"},"Four of Swords":{upright:"是時候停下來好好休息，讓身心沉澱，養足接下來的力氣。",reversed:"休息不夠徹底，內心仍不安穩，或是被迫暫停感到煩躁。"},"Five of Swords":{upright:"這場爭執贏了面子卻可能傷了關係，值得想想是否值得。",reversed:"衝突後開始尋求和解，也可能還有些心結尚未真正放下。"},"Six of Swords":{upright:"帶著過去的經驗緩緩駛向平靜水域，正朝更好的方向前進。",reversed:"還捨不得離開熟悉的困境，有些課題仍在原地打轉。"},"Seven of Swords":{upright:"需要一點策略與低調行事，但也別忘了對自己誠實。",reversed:"隱瞞的事情逐漸浮出檯面，是時候坦誠面對而不是迴避。"},"Eight of Swords":{upright:"感覺被困住動彈不得，但那道枷鎖其實多半來自自己的想法。",reversed:"開始看清限制自己的其實是舊有的想法，慢慢鬆綁重獲自由。"},"Nine of Swords":{upright:"夜裡輾轉難眠、憂慮纏身，其實多數擔心並不如想像中真實。",reversed:"壓在心頭的焦慮漸漸鬆開，願意求助，黑暗過後終見曙光。"},"Ten of Swords":{upright:"一個階段辛苦地走到了盡頭，但谷底之後就是全新的起點。",reversed:"情況正在緩慢好轉，或是還在抗拒接受一段已經結束的事。"},"Page of Swords":{upright:"充滿好奇心與警覺性，樂於學習新知，觀察力也很敏銳。",reversed:"話說得多做得少，思緒容易分散，也容易道聽塗說。"},"Knight of Swords":{upright:"目標明確、行動迅速，帶著銳氣勇敢直衝向前。",reversed:"衝得太快太急，容易魯莽行事，也可能因此耗盡心力。"},"Queen of Swords":{upright:"思路清晰、獨立自主，用坦率直接的態度看清事實。",reversed:"言語變得尖銳冷漠，或是用嚴厲的標準評斷自己與他人。"},"King of Swords":{upright:"憑藉理性與公正的智慧下判斷，展現清晰的權威思維。",reversed:"理智被拿來當作操控的工具，或顯得過於冷酷不近人情。"},"Ace of Pentacles":{upright:"一個實實在在的新機會出現，適合踏實播種、迎接豐收。",reversed:"機會暫時還沒到位，計畫不夠周全，進展也比較緩慢。"},"Two of Pentacles":{upright:"同時兼顧好幾件事，靠著靈活調度在忙碌中找到平衡。",reversed:"事情多到有點應接不暇，步調失衡，該重新安排優先順序。"},"Three of Pentacles":{upright:"與夥伴齊心協力、發揮各自專長，一起把事情做得更好。",reversed:"團隊之間步調不一致，合作出現落差，需要重新溝通協調。"},"Four of Pentacles":{upright:"努力守住已經擁有的資源，重視安全感與穩定的基礎。",reversed:"抓得太緊反而失去彈性，也可能面臨一些財務上的不安。"},"Five of Pentacles":{upright:"眼下經歷一段拮据或孤單的時期，但援手可能就在附近。",reversed:"情況正慢慢好轉，需要的支持與資源也逐漸出現。"},"Six of Pentacles":{upright:"在給予與接受之間找到平衡，善意的分享讓彼此都受惠。",reversed:"這份給予帶著附加條件，或是資源分配得不太對等。"},"Seven of Pentacles":{upright:"先前的耕耘還在成長，此刻適合耐心等待成果慢慢成熟。",reversed:"投入的心力還沒看到回報，讓人有點心急，該重新評估方向。"},"Eight of Pentacles":{upright:"專注鑽研、精益求精，靠著扎實的努力累積真本事。",reversed:"容易分心或想抄捷徑，該重新找回對品質的堅持。"},"Nine of Pentacles":{upright:"憑自己的努力享有富足與自在，這份獨立值得好好品味。",reversed:"忙於工作忘了照顧自己，或是這份自在還帶著一絲不安。"},"Ten of Pentacles":{upright:"家族的努力累積成長遠的富足，這份根基能傳承下去。",reversed:"家族或財務上出現一些紛擾，長遠的穩定暫時受到考驗。"},"Page of Pentacles":{upright:"帶著踏實的態度學習新技能，一步步為未來打下基礎。",reversed:"計畫還停在紙上談兵，缺乏實際行動，目標也不夠踏實。"},"Knight of Pentacles":{upright:"腳踏實地、按部就班，用穩定的耐心一步步達成目標。",reversed:"步調變得有些懶散停滯，或是過於謹慎而錯失機會。"},"Queen of Pentacles":{upright:"務實又溫暖，善於把資源照顧成生活中實際的幸福。",reversed:"在照顧他人與工作間失去平衡，容易忽略自己的需求。"},"King of Pentacles":{upright:"憑著穩健的商業頭腦累積豐盛，也懂得照顧身邊的人與資源。",reversed:"容易變得貪心或過度物質導向，也可能顯得固執難以變通。"}},Vl={"The Fool":{element:"懸崖邊手捻白玫瑰的旅人",scene:"畫面中的年輕人抬頭望向晴朗天空、腳步輕快地走到崖邊，腳邊的小白狗興奮躍起像在提醒他注意腳下"},"The Magician":{element:"高舉魔杖與一手指地的手勢",scene:"魔術師一手指天、一手指地，面前桌上同時擺齊了權杖、聖杯、寶劍與錢幣四種元素器物"},"The High Priestess":{element:"黑白雙柱間的石榴帷幕與卷軸",scene:"女祭司靜坐於黑白雙柱之間，腿上捧著半掩的智慧卷軸，身後帷幕遮住了深邃的潛意識水域"},"The Empress":{element:"金黃麥田與軟墊上的豐饒身影",scene:"皇后斜倚在柔軟抱枕上，身邊環繞著成熟飽滿的金黃麥穗與潺潺溪流，頭戴十二星冠"},"The Emperor":{element:"羊頭石座與盔甲長袍",scene:"皇帝端坐在刻有公羊頭的方正石製寶座上，紅袍下穿著堅實盔甲，手握象徵秩序的權杖"},"The Hierophant":{element:"石柱殿堂前交叉的雙把鑰匙",scene:"教皇端坐於高聳石柱間舉手祝福，台階下放著兩把交叉的鑰匙，兩名隨侍正仰頭傾聽指引"},"The Lovers":{element:"雲端天使祝福下的對望雙人",scene:"一對男女赤誠相對，上方雲層中的大天使張開雙臂降下祝福，身後分別立著果樹與火焰樹"},"The Chariot":{element:"一黑一白兩隻人面獅身獸",scene:"身披星辰戰甲的馭者站在戰車上，面前一黑一白兩隻獅身獸方向不同，他卻不靠韁繩而是以意志統合前行"},Strength:{element:"輕撫獅顎的溫柔雙手",scene:"白衣女子沒有拿任何武器，只是帶著平靜微笑輕輕撫著雄獅的下顎，頭頂浮現無限符號"},"The Hermit":{element:"雪山孤峰上舉起的六芒星提燈",scene:"披著灰袍的老者獨自站在寂靜山頂，手裡的提燈只照亮腳前幾步，卻足以在夜色中引路"},"Wheel of Fortune":{element:"雲端轉動的巨輪與四角生靈",scene:"巨大的命運之輪懸在半空緩緩轉動，輪緣有起有落，四角雲端上的生靈卻依然安穩地捧書閱讀"},Justice:{element:"端平的金秤與筆直向上的雙刃劍",scene:"正義女神正對前方不偏不倚，一手高舉雙刃長劍看清真相，一手穩穩提著衡量得失的天秤"},"The Hanged Man":{element:"倒懸樹幹卻泛著寧靜光暈的臉龐",scene:"男子單腳倒掛在發芽的樹幹上，雙手背在身後，臉上卻沒有痛苦，反而散發平靜透徹的金色光暈"},Death:{element:"黑旗白馬與遠方升起的朝陽",scene:"披甲騎士騎著白馬緩步走過大地，而在遠方兩座高塔之間，一輪金黃太陽正緩緩升起"},Temperance:{element:"雙杯之間斜向流動的水流",scene:"長翅天使一腳踏在岸邊石上、一腳浸入水中，雙手間兩個金杯的水流平穩交融卻一滴未灑"},"The Devil":{element:"頸上寬鬆未鎖死的鐵鍊",scene:"一對男女站在惡魔底座前看似受困，但仔細看他們脖子上的鎖鍊其實非常寬鬆，隨時都能自己取下"},"The Tower":{element:"閃電劈開的高塔與墜落的皇冠",scene:"一道突如其來的閃電震落了高塔頂端的金冠，黑夜裡火星四散，原本封閉的舊高牆瞬間裂開"},"The Star":{element:"夜空八芒大星與注入池水的雙壺",scene:"星空下的女子單膝跪在岸邊，將一壺水倒入池中、另一壺澆灌大地，頭頂閃耀著溫暖明亮的八芒星"},"The Moon":{element:"雙塔小徑與水邊浮出的螯蝦",scene:"朦朧月光下蜿蜒小徑通往遠方雙塔，池邊的螯蝦剛爬上岸，狼與狗正對著月亮低鳴"},"The Sun":{element:"向日葵花牆前騎白馬的孩童",scene:"燦爛巨大的太陽照耀全場，圍牆上盛開著金黃向日葵，騎在白馬上的孩童張開雙臂毫無防備地歡笑"},Judgement:{element:"雲端號角聲中張開雙臂的人群",scene:"天使自雲端吹響號角，下方的人們紛紛抬頭張開雙臂，像聽見內心深處久違的召喚而甦醒"},"The World":{element:"翠綠桂冠花環中輕盈起舞的身影",scene:"女子手持雙杖在橢圓形綠葉花環中央自在起舞，四周雲端守護著象徵圓滿整合的四象生靈"},"Ace of Wands":{element:"雲中伸出握著新芽木杖的手",scene:"一隻手從雲端穩穩握住粗壯木杖，杖身正冒出鮮綠嫩葉，遠方山巒與城堡清晰可見"},"Two of Wands":{element:"城垛上捧著地球儀遠眺的身影",scene:"紅袍男子站在高處城牆邊，一手握著權杖、一手托著小小的地球儀望向遼闊海面，另一支杖還固定在牆上"},"Three of Wands":{element:"金色海灣上緩緩航行的船隻",scene:"男子背對畫面站在崖上望向金黃色的大海，海面上已有船隻揚帆遠航，三根權杖穩穩立在身旁"},"Four of Wands":{element:"鮮花果實編織的四柱慶典花棚",scene:"四根立起的權杖掛滿繁茂花環，花棚後方人們高舉花束歡呼迎接，遠處是安穩溫暖的城鎮"},"Five of Wands":{element:"五名青年交錯揮舞的長杖",scene:"五個穿著不同色衣物的年輕人各自舉起長杖交錯碰撞，場面熱鬧紛亂卻更像切磋較勁而非死鬥"},"Six of Wands":{element:"戴著桂冠騎白馬凱旋的騎士",scene:"頭戴勝利桂冠的男子騎在披著綠毯的白馬上，高舉掛著花環的權杖，身旁隨行眾人紛紛仰望祝賀"},"Seven of Wands":{element:"站在高處迎擊下方六根長杖的身影",scene:"男子站在較高的土坡上雙手握杖防守，下方伸出六根權杖逼近，他腳上一雙鞋甚至還不同樣式卻寸步不讓"},"Eight of Wands":{element:"晴空中齊刷刷斜飛落地的八根長杖",scene:"畫面沒有任何人物阻擋，八根長出新芽的權杖在開闊天空中朝同一方向高速飛馳、即將落地"},"Nine of Wands":{element:"頭纏繃帶仍緊握長杖回望的守衛",scene:"頭上纏著白色繃帶的男子雙手扶杖站立，身後整齊排開八根權杖築成防線，眼神帶著疲憊與戒備"},"Ten of Wands":{element:"彎腰抱緊十根沉重木杖前行的背影",scene:"男子雙手死死抱住整整十根長杖低頭前行，木杖幾乎遮住了他的視線，而前方不遠處就是城鎮屋舍"},"Page of Wands":{element:"荒漠中雙手扶杖仰望嫩芽的少年",scene:"身穿火蜥蜴圖騰外衣的年輕侍者站在開闊沙地上，雙手握著比自己還高的權杖，專注凝視杖頭新芽"},"Knight of Wands":{element:"紅鬃駿馬騰空躍起的火紅騎士",scene:"披著火焰羽毛戰袍的騎士策馬高高躍起，手舉發芽權杖蓄勢狂奔，充滿按捺不住的行動熱力"},"Queen of Wands":{element:"向日葵與寶座前靜坐的黑貓",scene:"皇后一持向日葵、一握權杖端坐獅紋寶座，神情明朗自信，腳邊端坐著一隻沉穩靈敏的黑貓"},"King of Wands":{element:"火蜥蜴披風與側身前傾的君王",scene:"身穿火紅長袍的國王握著開葉權杖，身體微向前傾、目光果決地望向遠方，隨時準備親自號令出發"},"Ace of Cups":{element:"五道清泉湧出蓮花池的滿溢金杯",scene:"雲端伸出的手托起純金聖杯，五道清澈水柱自杯口湧入滿開睡蓮的池塘，白鴿正銜著祝福落下"},"Two of Cups":{element:"舉杯相對與上方雙蛇雙翼徽記",scene:"一對男女平等地伸手交換金杯，兩人上方浮現象徵交融與治癒的雙蛇獅子雙翼標誌"},"Three of Cups":{element:"豐收瓜果間高舉酒杯共舞的三人",scene:"三名女子圍成一圈把金杯高高舉向空中，腳邊鋪滿南瓜與葡萄果實，洋溢著自在分享的暖意"},"Four of Cups":{element:"樹下雙臂交叉低頭與雲中遞出的第四杯",scene:"青年抱胸坐在樹下盯著地上三個杯子發呆，身旁雲端明明伸出一隻手遞來第四只金杯，他卻還沒抬頭看見"},"Five of Cups":{element:"倒下的三只酒杯與身後仍立著的兩只杯",scene:"披著黑斗篷的身影低頭凝視面前翻倒流散的三只杯子，卻暫時背對了身後依然完好立著的兩只杯與通往對岸的石橋"},"Six of Cups":{element:"老庭園裡遞出插滿白花聖杯的孩童",scene:"溫暖寧靜的古老庭院裡，較年長的孩子彎腰把裝著白色花朵的金杯輕輕遞給年幼的夥伴"},"Seven of Cups":{element:"雲霧中浮現裝著各色幻象的七只杯",scene:"黑影背對鏡頭仰望半空濃雲，七只聖杯裡分別浮出城堡、珠寶、桂冠、巨龍與蒙紗人影，令人眼花撩亂"},"Eight of Cups":{element:"月夜裡轉身走向山嶺的紅衣背影",scene:"紅衣人拄著木杖在夜色中獨自往高處山路走去，身後整齊疊放著八只金杯，中間卻留有一道明顯缺口"},"Nine of Cups":{element:"弧形長桌上整齊排開的九只金杯",scene:"衣著體面的男子雙臂抱胸安坐長凳，臉上帶著滿意微笑，身後高桌弧形陳列著九只閃亮金杯"},"Ten of Cups":{element:"橫跨天際的十杯彩虹與相擁的家人",scene:"十只金杯排列在七彩長虹之上，下方綠地上的伴侶張開雙臂仰望天空，兩個孩子在一旁牽手歡跳"},"Page of Cups":{element:"聖杯口探出頭對望的小藍魚",scene:"身穿荷葉花紋藍衣的年輕侍者站在海浪邊，手裡捧著的金杯竟探出一條小魚，他正帶著驚奇溫柔地看著牠"},"Knight of Cups":{element:"白馬上平穩托舉金杯緩步前行的騎士",scene:"頭盔與靴跟帶有羽翼的騎士騎著優雅白馬，沒有疾馳衝刺，而是平穩溫柔地將手中的聖杯向前遞出"},"Queen of Cups":{element:"水岸貝殼寶座上雙手珍視的華麗有蓋聖杯",scene:"皇后坐在浪花輕拍的岸邊石座上，雙手捧著唯一一只蓋上精緻頂蓋的聖杯靜靜端詳，神情深邃柔和"},"King of Cups":{element:"翻湧海浪中央卻穩如磐石的寶座",scene:"國王的石座立在波濤起伏的大海中央，遠處船隻與游魚翻騰，他卻神態自若地握著金杯與權杖"},"Ace of Swords":{element:"刺穿皇冠並懸著橄欖枝的筆直銀劍",scene:"雲中伸出的手緊握雙刃長劍直指蒼穹，劍尖穿過金色皇冠，兩側垂掛著象徵和平與勝利的枝葉"},"Two of Swords":{element:"蒙著雙眼於胸前交叉雙劍的女子",scene:"白衣女子蒙著雙眼坐在暗夜海岸的石椅上，雙手各持一柄長劍在胸前交叉護住心口，身後是暗礁與海面"},"Three of Swords":{element:"烏雲暴雨下穿過紅心的三把長劍",scene:"灰暗雲層降下密集雨絲，三把長劍交錯穿過鮮紅的心，將原本藏在心底的情緒傷口直接攤在眼前"},"Four of Swords":{element:"彩繪玻璃窗下雙手合十靜臥的石雕騎士",scene:"教堂彩窗柔和的光線下，騎士雙手合十平躺在石台休憩，牆上掛著三把劍，身側留有一把備用之劍"},"Five of Swords":{element:"抱著三把劍回頭冷笑的身影與遠處離去的兩人",scene:"前景男子獨自收攏了五把劍、嘴角帶著一絲複雜神情，而後方兩人正低頭落寞地走向水邊，天際雲層翻亂"},"Six of Swords":{element:"插著六把劍緩緩駛向平靜水面的渡船",scene:"船夫撐篙載著披斗篷的母子渡河，船右側水花湍急，而船頭朝向的遠方水域卻格外平靜開闊"},"Seven of Swords":{element:"抱走五把劍卻頻頻回頭張望的腳步",scene:"男子躡手躡腳從營帳旁抱走五把劍，地上還留著兩把沒帶走，他邊走邊回頭看向身後的營地"},"Eight of Swords":{element:"泥濘水窪旁被白布纏繞與八劍圍繞的身影",scene:"紅衣女子蒙著眼站在八把插地的長劍旁看似受困，但她雙腳並沒有被綁住，前方其實仍留有走出去的空隙"},"Nine of Swords":{element:"暗夜床頭雙手掩面與牆上橫列的九把劍",scene:"深沉黑夜裡一人從床上驚坐而起、雙手掩面，身後黑牆上水平懸著九把沉甸甸的長劍，像揮之不去的思緒"},"Ten of Swords":{element:"暗夜盡頭海平線上泛起的金黃曙光",scene:"雖然地上身影背負十把長劍象徵一段煎熬走到終點，但遠方漆黑天幕下已清楚亮起一道平靜溫暖的金色晨光"},"Page of Swords":{element:"疾風雲朵間雙手舉劍警覺回望的少年",scene:"年輕侍者站在起伏高地上雙手握劍斜舉，髮絲與樹梢被風吹動，眼神機敏地回望觀察四周動靜"},"Knight of Swords":{element:"逆風策馬高舉長劍疾馳而出的騎士",scene:"騎士伏身策馬全速向前衝刺，高舉的長劍劃破狂風與飛雲，連一旁的樹冠都被強勁氣勢吹彎"},"Queen of Swords":{element:"雲海高座上筆直立劍並伸出左手的皇后",scene:"皇后側坐於高空石座之上，右手長劍筆直朝天毫不偏斜，左手卻溫和向前微張，兼具清晰界線與傾聽空間"},"King of Swords":{element:"蝴蝶寶座上正面凝視並微斜長劍的君王",scene:"身穿藍紫長袍的國王正對前方端坐，眼神冷靜銳利，身後高聳石椅刻有蛻變蝴蝶與新月紋飾"},"Ace of Pentacles":{element:"雲端捧出的金幣與通往遠山的拱門花園",scene:"一隻手自雲中托出閃耀五芒星的大金幣，下方是開滿白百合的翠綠花園與一道通往遠方山脈的綠意拱門"},"Two of Pentacles":{element:"無限符號緞帶間上下拋接的兩枚金幣",scene:"青年在起伏波浪與船隻背景前輕巧踏步，雙手間兩枚金幣被無限符號形狀的紅絲帶串聯流轉"},"Three of Pentacles":{element:"石拱廊下抬頭討論藍圖的工匠與修道人",scene:"年輕石匠站在長凳上專注雕琢教堂拱門，兩位手捧建築圖紙的人正站在下方認真與他核對細節"},"Four of Pentacles":{element:"城鎮外緊抱胸前金幣並踩住腳下金幣的身影",scene:"頭頂一枚金幣的男子坐在石墩上，雙臂緊緊環抱胸前金幣，連兩隻腳也牢牢踩住地上的另外兩枚金幣"},"Five of Pentacles":{element:"風雪街頭走過明亮彩繪玻璃窗的兩人",scene:"大雪紛飛的夜裡兩個衣衫單薄的人艱難前行，他們身旁牆上明明亮著五枚金幣圖樣的溫暖彩窗，兩人卻低著頭沒抬眼看"},"Six of Pentacles":{element:"一手持天秤、一手分享金幣的商人",scene:"衣著寬裕的商人左手提著公正天秤衡量輕重，右手將金幣分給跪在面前的求助者"},"Seven of Pentacles":{element:"下巴輕靠鋤頭凝視藤蔓上七枚金幣的農人",scene:"農夫停下耕作把雙手疊在長鋤柄上，低頭靜靜打量面前茂密藤葉間已經結出的金幣果實"},"Eight of Pentacles":{element:"木工桌前埋頭細細敲刻金幣的工匠",scene:"遠離後方城鎮喧囂的工作台前，年輕匠人手握槌鑿專注雕刻手中的金幣，一旁木柱已整齊掛滿成品"},"Nine of Pentacles":{element:"豐盛葡萄莊園中手停獵鷹的優雅女子",scene:"身穿金黃錦袍的女子悠然漫步在結滿葡萄與金幣的私人花園裡，戴著手套的左手輕巧停著一隻溫馴獵鷹"},"Ten of Pentacles":{element:"家族拱門下白髮長者、伴侶孩童與雙犬",scene:"十枚金幣如生命之樹般點綴畫面，拱門旁白髮長者慈祥坐看年輕伴侶交談，孩童正伸手輕撫獵犬"},"Page of Pentacles":{element:"綠茵田野上雙手輕托金幣專注端詳的少年",scene:"年輕侍者站在開闊草地與耕田前，雙手只輕輕托著金幣底部，目光像捧著珍貴種子般全神貫注"},"Knight of Pentacles":{element:"耕地高處靜立不動的黑馬與手捧金幣的騎士",scene:"她是四位騎士中唯一沒有讓馬奔跑的一位——健壯黑馬四蹄穩穩站定在犁好的田地旁，騎士正冷靜審視遠方道路"},"Queen of Pentacles":{element:"玫瑰花拱下雙手懷抱金幣與草叢間的野兔",scene:"皇后坐在盛開紅玫瑰與果實雕刻的石座上溫柔低頭捧著金幣，右下角草叢裡還蹦出一隻充滿生機的棕色小兔"},"King of Pentacles":{element:"爬滿葡萄藤與公牛雕飾的富饒寶座",scene:"國王身披繡滿葡萄果串的華服安坐於公牛石座，一手握權杖、一手輕鬆扶著腿上的金幣，神態篤定踏實"}};function io(i,e){const t=ix[i];return t?e?t.reversed:t.upright:""}function so(i){return ln.find(e=>e.id===i)||ln[0]}function sx(i){return/(塞爾特|凱爾特|十字牌陣|十張)/.test(i)?"celtic_cross_10":/(維納斯|八張)/.test(i)?"venus_love_8":/(馬蹄鐵|七張)/.test(i)?"horseshoe_7":/(陰影|五芒星|面具)/.test(i)&&/(牌陣|探索)/.test(i)?"shadow_work_5":/(二擇一|二選一|抉擇牌陣)/.test(i)?"two_paths_5":/(關係對鏡|對鏡牌陣)/.test(i)?"relationship_mirror_4":/(四元素)/.test(i)?"four_elements_4":/(身心靈|三角牌陣)/.test(i)?"mind_body_spirit_3":/(時間之流|聖三角|過去現在未來)/.test(i)?"time_flow_3":/(單張|一張牌|每日一抽|今日指引)/.test(i)?"single_guidance_1":null}function pu(i){const e=i.join(" ").trim(),t=(i[i.length-1]||"").trim(),n=sx(e),s=/(還是|或者|或是|猶豫|二選一|二擇一|兩難|選哪|哪一個|該不該|要不要|去留|離職|跳槽|轉職|換工作|留任|告白|搬家|兩條路|兩個選擇|offer)/i.test(e),r=/(感情|愛情|戀愛|曖昧|喜歡|暗戀|前任|前男友|前女友|複合|復合|分手|斷聯|冷戰|男友|女友|另一半|伴侶|老公|老婆|婚姻|結婚|桃花|單身|脫單|暈船|冷淡|已讀|對象|交往|約會)/.test(e),a=/(合夥|同事|主管|老闆|朋友|家人|父母|客戶|關係|相處|對方|他|她)/.test(e),o=/(工作|職場|事業|升遷|面試|求職|找工作|創業|開店|專案|業績|公司|上班|薪水|副業)/.test(e),l=/(迷茫|迷惘|焦慮|壓力|心情|內耗|低潮|方向|不知道自己|很累|疲憊|卡住|身心|意義|沒動力|不安)/.test(e),h=/(整體|全面|全方位|財務|金錢|財運|資源|規劃|計畫|平衡|檢視|盤點)/.test(e),c=!s&&(/(今日|今天|當下|此刻|明天|等一下|待會).*(指引|提醒|注意什麼|心態|態度|能量|建議)/.test(e)||/(抽一張|單張|一句提醒|一個提醒|快速指引)/.test(e)),d=/(單身|脫單|新對象|新桃花|新男友|新女友|新戀情|正緣|何時遇到|能不能遇到|會不會遇到)/.test(e),u=r&&!d&&(/(復合|複合|分手|斷聯|冷戰|僵局|忽冷忽熱|反覆|拉扯|口是心非|真心|潛意識|婚姻|外遇|劈腿|第三者|小三|出軌|暈船|已讀不回|不讀不回|愛不愛|有沒有喜歡|放不下|糾纏|深層|徹底)/.test(e)||e.length>=28&&/(曖昧|前任|伴侶|男友|女友|老公|老婆)/.test(e)),p=/(重複|總是|每次都|一樣的模式|迴圈|輪迴|陰影|面具|討好|逞強|自我懷疑|自我價值|原生家庭|恐懼|逃避|不敢面對|內在小孩|突破自我)/.test(e),g=/(孽緣|斬斷|走出困境|脫困|擺脫|怎麼斷|卡關|卡住|停滯|僵局|瓶頸|過渡期|一直沒進展|找不到原因|不知道問題出在哪|怎麼突破|破局|轉機|隱藏|外在環境|阻礙)/.test(e)||d&&/(為什麼|一直|總是|阻礙|建議|怎麼做)/.test(e),_=!d&&!g&&!p&&!o&&(r&&!u||a&&/(合夥|主管|老闆|同事|朋友|家人)/.test(e)),m=/(人生轉折|重大決定|重大轉折|跨領域|人生方向|長遠規劃|年度規劃|整年|全方位深度|家庭與事業|多方壓力|徹底剖析|全局|連環|何去何從)/.test(e)||e.length>=52&&o&&l&&h,f=/^(我想問|想問|問|算|看)?(最近|今年|本月|下個月|近期)?(的)?(整體)?(運勢|感情|愛情|工作|事業|財運|學業|人際|桃花)(好不好|如何|怎樣|怎麼樣)?[？?！!。～~]*$/.test(e),M=c||/(曖昧|前任|前男|前女|男友|女友|伴侶|老公|老婆|單身|同事|主管|合夥|面試|開會|提案|考試|專案|創業|離職|轉職|跳槽|搬家|新公司|現職|兩個月|三個月|半年|最近變|突然|一直|目前在|考慮|拿到|總是)/.test(e)||e.length>=22,S=c||!!n||/(想法|心態|怎麼想|走向|發展|結果|未來|建議|怎麼做|該怎麼|注意什麼|態度|好不好|適不適合|機會|可能|原因|盲點|阻礙|課題|選哪|比較|突破|破局|行動|方案|因素|知道|指引|盤點|檢視|評估|全貌|剖析|探索|看清|了解|方向|狀態)/.test(e)||s,v=e.length<=12&&/(會不會|是不是|能不能|有沒有|嗎|呢)[？?]*$/.test(t);return{joined:e,latest:t,totalLen:e.length,turnCount:i.length,explicitSpreadId:n,hasChoice:s,hasLove:r,hasInterpersonal:a,hasCareer:o,hasInner:l,hasHolistic:h,isQuickSingleGuidance:c,isDeepRomance:u,isTwoPersonInteraction:_,isShadowLoop:p,isStuckComplexProblem:g,isMajorCrossroads:m,hasVagueFortune:f,hasSpecificContext:M,hasFocusAngle:S,isPureYesNoShort:v}}function mu(i){const e={single_guidance_1:"這個問題很聚焦在當下的心態提醒，我們用「單張指引牌陣」，抽出最純粹關鍵的一張牌為你定錨。",time_flow_3:"我們用經典的「時間之流三牌陣」，順著過去的脈絡與當下的處境，看看接下來自然延伸的方向。",mind_body_spirit_3:"想先陪你理清內心的聲音，我們用「身心靈三角牌陣」，看看你現在的思緒、心底真實的感受，以及高維度的指引。",four_elements_4:"這件事適合從行動、人際感受、思考策略與現實資源四個面向一起盤點，用「四元素平衡牌陣」最能幫你看清全貌。",relationship_mirror_4:"這件事牽動著兩個人的互動，我們用「關係對鏡四牌陣」，映照你與對方的真實狀態、中間的課題，以及接下來的走向。",two_paths_5:"你正站在兩難的路口，我們用「二擇一抉擇牌陣」，同時攤開兩條路各自的過程與結果，陪你安心做決定。",shadow_work_5:"這份困惑觸及了內在深處的慣性與自我課題，我們用「陰影探索五牌陣」，溫柔照見外在面具與內心恐懼，陪你找到突破迴圈的成長路徑。",horseshoe_7:"這件事已經卡關了一陣子，牽涉潛在變數與外在局勢，我們用「馬蹄鐵七牌陣」，深入找出隱藏因素、核心阻礙與最關鍵的破局行動。",venus_love_8:"這段感情裡藏著比較深的情緒拉扯與未說出口的心事，我們用「維納斯之愛牌陣」，細膩對照雙方的真心、互動影響、潛意識課題與感情指引。",celtic_cross_10:"這是一道牽動長遠方向的重要課題，我們用最完整的「塞爾特十字牌陣」，從眼前的交錯挑戰、潛意識根源到外在環境與最終結果，為你做一次透徹的全景剖析。"};return i.explicitSpreadId&&e[i.explicitSpreadId]?{spreadId:i.explicitSpreadId,reason:e[i.explicitSpreadId]}:i.hasChoice?{spreadId:"two_paths_5",reason:e.two_paths_5}:i.isQuickSingleGuidance?{spreadId:"single_guidance_1",reason:e.single_guidance_1}:i.isMajorCrossroads?{spreadId:"celtic_cross_10",reason:e.celtic_cross_10}:i.isDeepRomance?{spreadId:"venus_love_8",reason:e.venus_love_8}:i.isShadowLoop?{spreadId:"shadow_work_5",reason:e.shadow_work_5}:i.isStuckComplexProblem?{spreadId:"horseshoe_7",reason:e.horseshoe_7}:i.hasHolistic||i.hasCareer&&/(創業|開店|專案|規劃|資源|全面|財務)/.test(i.joined)?{spreadId:"four_elements_4",reason:e.four_elements_4}:i.hasInner&&!i.hasCareer&&!i.hasHolistic&&!i.isTwoPersonInteraction?{spreadId:"mind_body_spirit_3",reason:e.mind_body_spirit_3}:i.isTwoPersonInteraction?{spreadId:"relationship_mirror_4",reason:e.relationship_mirror_4}:{spreadId:"time_flow_3",reason:e.time_flow_3}}function gu(i,e,t){const n=i.map(r=>r.replace(/[？?！!。]+$/g,"").trim()).filter(Boolean);if(n.length===1&&n[0].length>=16)return`${n[0]}？`;const s=n.join("，");switch(t){case"single_guidance_1":return`面對「${s}」，當下最核心的心態提醒與行動指引為何？`;case"two_paths_5":return`面對「${s}」，兩個選擇各自會經歷什麼樣的過程與結果？`;case"venus_love_8":return`關於「${s}」，雙方內心真實心意、互動影響、潛意識課題與接下來的感情指引為何？`;case"relationship_mirror_4":return`關於「${s}」，雙方目前的真實狀態、彼此之間的課題與未來走向為何？`;case"shadow_work_5":return`面對「${s}」，外在面具與內在陰影如何影響當下的我，又該如何走向自我整合與突破？`;case"horseshoe_7":return`針對「${s}」，背後的隱藏因素、核心阻礙、外在環境影響與突破僵局的具體行動為何？`;case"celtic_cross_10":return`面對「${s}」，從當下交錯挑戰、潛意識根源到外在環境與長遠最終結果的完整脈絡為何？`;case"mind_body_spirit_3":return`面對「${s}」，目前的思緒盲點、內心真實渴望與接下來的調適方向為何？`;case"four_elements_4":return`關於「${s}」，在行動、人際情感、思考策略與現實條件上的指引為何？`;default:return`關於「${s}」，過去的脈絡、當下的處境與接下來的發展方向為何？`}}function _u(i,e){const n={single_guidance_1:"daily",time_flow_3:"timeline",mind_body_spirit_3:"inner",four_elements_4:"holistic",relationship_mirror_4:"relationship",two_paths_5:"choice",shadow_work_5:"shadow",horseshoe_7:"breakthrough",venus_love_8:"deep_love",celtic_cross_10:"life_crossroads"}[e]||"timeline",s=[];let r="帶著期待與謹慎，希望透過牌面釐清方向";return e==="two_paths_5"||i.hasChoice?(s.push("擔心選錯方向會帶來後悔或承擔預期外的代價"),s.push("不清楚兩條路在實際執行過程中的真實阻力與長遠收穫"),r="站在兩難路口反覆權衡，渴望看清利弊後安心下決定"):e==="venus_love_8"||i.isDeepRomance?(s.push("不確定對方表面態度背後真正的想法與在乎程度"),s.push("害怕繼續投入會再次受傷，卻又放不下彼此之間的羈絆"),r="情感牽掛深切，在期待靠近與自我保護之間拉扯"):e==="relationship_mirror_4"||i.isTwoPersonInteraction?(s.push("不確定雙方認知與期待是否對等，擔心溝通產生誤解"),s.push("想找出橫在兩人之間的關鍵卡點與合適的互動距離"),r="在意彼此關係動態，希望能找到舒服對頻的相處方式"):e==="shadow_work_5"||i.isShadowLoop?(s.push("困擾於自己為何總在相似的情境或關係模式裡重複打轉"),s.push("習慣以堅強或討好的外在面具應對，卻忽略了心底真實的不安"),r="渴望誠實面對內在脆弱，尋求深層療癒與自我突破"):e==="horseshoe_7"||i.isStuckComplexProblem?(s.push("事情停滯卡關已久，擔心背後有自己沒察覺的盲點或外在變數"),s.push("迫切需要具體可執行的突破行動，而非空泛的安慰"),r="面對長期瓶頸感到焦灼悶滯，期盼找到破局轉機"):e==="celtic_cross_10"||i.isMajorCrossroads?(s.push("外在環境壓力與內心長遠理想交織，不確定全局最終會走向何處"),s.push("希望同時看清潛意識深層顧慮與眼前最關鍵的交錯挑戰"),r="身處重要人生轉折點，慎重尋求全方位的深度指引"):e==="mind_body_spirit_3"||i.hasInner?(s.push("頭腦的理性判斷與內心真實情緒互相拉扯，造成持續內耗"),s.push("一時找不到讓自己重新安定下來、恢復動力的重心"),r="略帶疲憊與迷惘，需要溫柔梳理內在思緒與感受"):e==="four_elements_4"||i.hasHolistic?(s.push("擔心計畫或現況在行動力、人際、策略或現實資源上有顧此失彼的短板"),s.push("希望確認落地執行時最需要補強的環節"),r="務實審慎，希望能全面盤點各維度條件並穩健推進"):e==="single_guidance_1"?(s.push("想把握當下最順流的心態與行動節奏"),s.push("留意眼前容易忽略的細節或需要避開的盲點"),r="平靜專注，尋求當下最精準的一句核心提醒"):(s.push("不確定目前的局勢接下來會如何自然演變"),s.push("想釐清過去累積的成因如何影響當下，以便提前做好準備"),r="希望順著時間脈絡看清事情全貌，踏實掌握下一步"),{questionCategory:n,userConcerns:s,emotionalTone:r}}function xc({coreQuestion:i,questionCategory:e="timeline",userConcerns:t=[],emotionalTone:n="",spreadId:s,spreadReason:r=""}){const a=so(s),o=(i||"").trim()||`關於「${a.name}」的核心指引為何？`,l=Array.isArray(t)&&t.length>0?t:["釐清目前處境的核心盲點","確認接下來最合適的心態與行動方向"];return{coreQuestion:o,questionCategory:e,userConcerns:l,emotionalTone:n||"靜心專注，期待透過牌面獲得清晰方向",spreadId:a.id,spreadName:a.name,spreadReason:r||a.desc,slotFocusMap:a.slots.map((h,c)=>({slotIndex:c,slotLabel:h.label,readingFocus:`${h.hint}（回應核心提問：${o.replace(/[？?]+$/,"")}）`}))}}function vu(){return xc({coreQuestion:"今日整體運勢與當下最需要注意的事為何？",questionCategory:"daily",userConcerns:["今日整體能量走向與適合把握的順流機會","今天在人際、工作或情緒上最需要留意的細節與提醒"],emotionalTone:"平靜開放，準備迎接今日的運勢提醒與心態定錨",spreadId:"single_guidance_1",spreadReason:"以單張指引聚焦今日整體能量流動，點出今天最值得留意的關鍵提醒。"})}function ir(i,e=""){const t=(e||"").trim();if(!t&&i==="single_guidance_1")return vu();const n=so(i),s={single_guidance_1:"今日整體運勢與當下最需要注意的事為何？",time_flow_3:"目前心中掛念的這件事，過去成因、當下處境與接下來發展走向為何？",mind_body_spirit_3:"面對近期的狀態，我目前的理性盲點、內心真實感受與靈性調適指引為何？",four_elements_4:"針對近期關注的計畫與生活，在行動、情感、思維與現實四個面向的平衡指引為何？",relationship_mirror_4:"在這段關係與互動中，我與對方目前的狀態、彼此課題與未來走向為何？",two_paths_5:"面對眼前的選項 A 與選項 B，兩條路各自會經歷什麼樣的過程與結果？",shadow_work_5:"面對反覆出現的內在卡點，我的外在面具、內在陰影、核心課題與成長路徑為何？",horseshoe_7:"針對目前卡關的處境，背後的隱藏因素、主要阻礙、外在環境與具體破局行動為何？",venus_love_8:"在這段深層感情裡，雙方的真心、互動影響、潛意識課題與接下來的感情指引為何？",celtic_cross_10:"面對現階段的重要人生課題，從當下交錯挑戰、潛意識根源到外在環境與最終結果的全局脈絡為何？"},r=pu(t?[t]:[]),a=t?gu([t],r,n.id):s[n.id]||`透過「${n.name}」探索當下的核心指引為何？`,{questionCategory:o,userConcerns:l,emotionalTone:h}=_u(r,n.id),{reason:c}=mu({...r,explicitSpreadId:n.id});return xc({coreQuestion:a,questionCategory:o,userConcerns:l,emotionalTone:h,spreadId:n.id,spreadReason:c})}function xu({drawBrief:i,spread:e,drawnItems:t,chatHistory:n=[]}){const s=e||so(i==null?void 0:i.spreadId),r=i||ir(s.id,""),o=Array.isArray(n)&&n.some(l=>(l==null?void 0:l.role)==="user")?n.filter(l=>l&&(l.role==="user"||l.role==="assistant")&&String(l.text||"").trim()).map(l=>({role:l.role,text:String(l.text).trim()})):[];return{drawBrief:r,consultationMessages:o,drawnCards:t.map((l,h)=>{var c,d;return{slotIndex:h,slotLabel:l.slot.label,slotHint:l.slot.hint,readingFocus:((d=(c=r.slotFocusMap)==null?void 0:c[h])==null?void 0:d.readingFocus)||l.slot.hint,cardId:l.deckCard.id,cardEnName:l.deckCard.enName,cardZhName:l.deckCard.zhName,orientation:l.isCrossed?"crossed":l.isReversed?"reversed":"upright"}})}}function rx(i,e){const t=i.deckCard.enName,n=i.deckCard.zhName,s=i.isCrossed?"橫置交錯":i.isReversed?"逆位":"正位",r=io(t,i.isReversed),a=Vl[t]||{scene:`牌面中呈現出《${n}》鮮明的日常處境比喻`};return{slotBadge:`第 ${e+1} 張 · ${i.slot.label}`,cardTitle:`${n}（${s}）`,slotRole:i.slot.hint,meaningText:`這張牌對應「${i.slot.label}」：${r}就像畫面裡「${a.scene}」，正映照出你目前在這個環節的真實感受。`}}const ax="https://tarot-soraya-api.sengallery.workers.dev";function Su(){if(typeof window>"u")return!1;try{const i=new URLSearchParams(window.location.search);if(i.has("debug")){const t=(i.get("debug")||"").trim().toLowerCase();if(t!=="0"&&t!=="false")return!0}const e=(i.get("mode")||"").trim().toLowerCase();return e==="debug"||e==="offline"}catch{return!1}}function Sc(i){var n,s,r;if(Su())return null;let e="";if(typeof window<"u")try{const o=new URLSearchParams(window.location.search).get("api");o?(e=o.trim(),(n=window.sessionStorage)==null||n.setItem("TAROT_API_BASE",e)):e=(((s=window.sessionStorage)==null?void 0:s.getItem("TAROT_API_BASE"))||"").trim()}catch{}if(e)return`${e.replace(/\/+$/,"")}${i}`;if(typeof import.meta<"u"&&!1)return i;if(typeof window<"u"&&((r=window.location)!=null&&r.hostname)){const a=window.location.hostname;return a==="localhost"||a==="127.0.0.1"||a==="0.0.0.0"||/^192\.168\.\d+\.\d+$/.test(a)||/^10\.\d+\.\d+\.\d+$/.test(a)||/^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(a)?i:`${ax}${i}`}return null}async function ox(i,e={}){var r;const t=!!e.forceReady,n=!!e.isRevising,s=Sc("/api/consult");if(s&&typeof fetch=="function")for(let a=1;a<=2;a++){try{const o=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:i,forceReady:t,isRevising:n})});if(o.ok){const l=await o.json();if(l&&(l.status==="clarifying"||l.status==="ready")&&l.reply)return{...l,source:"gemini",modelUsed:((r=l.meta)==null?void 0:r.modelUsed)||"gemini-3.5-flash-lite"}}else{const l=await o.json().catch(()=>({}));console.info(`[Soraya] /api/consult 第 ${a} 次回傳非 200：`,l.error||o.status)}}catch(o){console.info(`[Soraya] /api/consult 第 ${a} 次連線異常：`,(o==null?void 0:o.message)||o)}a<2&&await Vs(900)}return lx(i,{forceReady:t,isRevising:n})}async function lx(i,e={}){await Vs(850);const t=!!e.forceReady,n=!!e.isRevising,s=i.filter(f=>f.role==="user").map(f=>f.text.trim()).filter(Boolean),r=s[s.length-1]||"";if(n&&!t&&(r.length<=12||/不對|不太對|不是這樣|不同意|重來|換個/.test(r))&&r.length<20)return{status:"clarifying",reply:"沒問題，我們重新對焦一下！剛剛歸納的方向哪裡跟你想的不太一樣，或是你心裡真正最想問的核心是什麼呢？",missingAspects:["revised_focus"],drawBrief:null,crystallizedQuestion:null,recommendedSpreadId:null,spreadReason:null};const a=pu(s);if(!(t||!n&&a.turnCount>=4||n&&r.length>=13||!a.hasVagueFortune&&!a.isPureYesNoShort&&a.hasSpecificContext&&a.hasFocusAngle&&a.totalLen>=15||!n&&a.turnCount>=2&&a.totalLen>=18&&(a.hasSpecificContext||a.hasFocusAngle)||!n&&a.turnCount>=3&&a.totalLen>=10)){let f="";return a.turnCount===1?a.hasLove?/(前任|曖昧|男友|女友|伴侶|喜歡的人|他|她)/.test(a.joined)?f="聽得出來這個人最近很牽動你的心緒呢。想先聽你多說一點，你們目前大概處在什麼樣的互動狀態？你最想看清他的想法，還是你們接下來的走向？":f="好呀，感情的事往往最貼近我們心裡柔軟的地方。你心裡現在有一個特定想問的人嗎？還是想看看接下來遇見新對象的機會呢？":a.hasCareer?f="每天面對工作上的壓力確實很消耗心力。這份困擾主要是因為目前手邊的工作與人際讓你卡住了，還是你心裡其實正在猶豫要不要換個環境呢？":a.hasChoice?f="站在選擇題前面反覆權衡的時候最讓人內耗了。可以跟我說說你目前正在猶豫的是哪兩條路，心裡最放不下的顧慮又是什麼嗎？":a.hasVagueFortune||a.totalLen<=8?f="當然可以，不過如果把問題範圍拉得太廣，牌面給出的指引反而容易失焦。最近在你的生活裡——像是某段關係、工作去留，或心裡某個卡關——哪一件事是你此刻最掛心的呢？":a.hasInner?f="先抱抱這陣子辛苦撐著的你。這份迷惘或疲憊，最近主要是被哪一件具體的事情或哪段關係觸發的呢？":f="我在聽呢。為了讓等一下抽出的牌能更準確回應你的處境，可以再多告訴我一點這件事目前的狀況，還有你心裡最想釐清的那個點嗎？":a.turnCount===2?a.hasLove&&!a.hasFocusAngle?f="明白你的處境了，卡在這種不上不下的感覺裡真的很讓人揪心。那這次透過牌，你最想先看清對方的真實心態，還是想知道自己下一步該主動或退後一步呢？":a.hasCareer&&!a.hasChoice?f="原來背後有這樣的脈絡。那在這件事上，你最希望牌幫你看清接下來的發展趨勢，還是想找出目前可以調整突破的關鍵做法呢？":f="謝謝你願意跟我分享這些細節，輪廓已經清楚很多了。最後想確認一下，面對這個狀況，你心裡最希望今天這副牌幫你照亮哪一個問題呢？":f="我感受到你心裡那份說不清的糾結了。再跟我說一句就好——如果今天離開這張牌桌前只能帶走一個答案，你最想知道的是什麼？",{status:"clarifying",reply:f,missingAspects:["context_or_focus"],drawBrief:null,crystallizedQuestion:null,recommendedSpreadId:null,spreadReason:null}}const{spreadId:l,reason:h}=mu(a),c=so(l),d=gu(s,a,l),{questionCategory:u,userConcerns:p,emotionalTone:g}=_u(a,c.id),_=xc({coreQuestion:d,questionCategory:u,userConcerns:p,emotionalTone:g,spreadId:c.id,spreadReason:h});return{status:"ready",reply:n?`我照著你剛剛補充的方向重新調整好了。${h}你看看下方重新歸納出的問題是不是更貼近你心裡想問的？如果同意我們就開始洗牌，想再微調也可以繼續跟我說喔。`:a.turnCount===1?`我聽懂你在意的核心了。${h}我先把問題歸納在下方，你看看同不同意這樣的提問方向？沒問題的話就點同意開始洗牌，覺得哪裡不太對也可以繼續跟我討論喔。`:`謝謝你把心裡的脈絡慢慢說開。${h}我把歸納好的問題整理在下方，你看看同不同意這個提問方向？同意的話我們就開始洗牌，還想調整也隨時跟我說。`,missingAspects:[],drawBrief:_,crystallizedQuestion:_.coreQuestion,recommendedSpreadId:_.spreadId,spreadName:_.spreadName,spreadReason:_.spreadReason}}function cx({drawBrief:i,crystallizedQuestion:e,spread:t,drawnItems:n}){const s=i||ir(t.id,e||""),a=(s.coreQuestion||e||"").replace(/[？?]+$/g,"").trim(),o=s.userConcerns||[],l=n[0],h=n[n.length-1],c=C=>io(C.deckCard.enName,C.isReversed),d=C=>(C||"").replace(/[。！!]+$/g,"").trim(),u=C=>C.isCrossed?"crossed":C.isReversed?"reversed":"upright",p=s.questionCategory==="daily"&&n.length===1;let g="";if(p)g=`今天抽到《${l.deckCard.zhName}》，核心訊息很單純：${c(l)}照著平穩的步調處理手邊的事就好。`;else if(t.id==="relationship_mirror_4"&&n.length>=4){const[,,C,T]=n;g=`${a?`針對「${a}」，`:""}牌陣指出的關鍵在於「${C.slot.label}」的《${C.deckCard.zhName}》：${c(C)}只要先處理好這個卡點，關係就會往《${T.deckCard.zhName}》的方向推進。`}else if(t.id==="two_paths_5"&&n.length>=5){const[C]=n;g=`${a?`面對「${a}」，`:""}「${C.slot.label}」抽到《${C.deckCard.zhName}》，直接點出你做選擇的關鍵標準是：${c(C)}`}else{const C=n[Math.min(1,n.length-1)];g=`${a?`關於「${a}」，`:""}整組牌的核心重點落在「${C.slot.label}」的《${C.deckCard.zhName}》：${c(C)}`}const _=[];if(n.length===1){const C=Vl[l.deckCard.enName];_.push(`「${l.slot.label}」位置是《${l.deckCard.zhName}》。${C?`牌面要素「${C.element}」`:"這張牌"}代表：${c(l)}`),_.push("對應到你今天的狀態，這代表事情的脈絡很清楚，只要專注做好眼前最重要的事，就能保持順暢。")}else if(t.id==="relationship_mirror_4"&&n.length>=4){const[C,T,w]=n;_.push(`「${C.slot.label}」是《${C.deckCard.zhName}》，代表你目前的狀態是：${c(C)}而「${T.slot.label}」是《${T.deckCard.zhName}》，顯示對方目前的狀態是：${c(T)}`),_.push(`兩張牌對照下來，「${w.slot.label}」的《${w.deckCard.zhName}》清楚指出雙方目前的課題在於：${c(w)}`)}else if(t.id==="two_paths_5"&&n.length>=5){const[,C,T,w,R]=n;_.push(`選項 A 的「過程」是《${C.deckCard.zhName}》（${d(c(C))}），「結果」則是《${w.deckCard.zhName}》（${d(c(w))}）。`),_.push(`選項 B 的「過程」是《${T.deckCard.zhName}》（${d(c(T))}），「結果」則是《${R.deckCard.zhName}》（${d(c(R))}）。`)}else{const C=n[Math.min(1,n.length-1)];_.push(`起始位置「${l.slot.label}」抽到《${l.deckCard.zhName}》，顯示這件事的基礎狀態是：${c(l)}`),_.push(`接著在「${C.slot.label}」出現《${C.deckCard.zhName}》，直接點出目前最關鍵的狀況是：${c(C)}`)}const m=_.join(`

`),f=p?`順著《${h.deckCard.zhName}》的牌義來看，今天接下來的發展平穩清楚。只要避免心急分心，就能順利完成預定的事。`:`代表後續發展的「${h.slot.label}」抽到《${h.deckCard.zhName}》，牌面揭示接下來的走向是：${c(h)}

只要順著牌面提醒調整步調，原本卡住的地方就會逐步明朗起來。`,M=p?[{title:"優先完成今天最重要的一件事",detail:"先把主要精力放在最關鍵的事情上，完成後整天的步調就會很輕鬆。"},{title:"遇到急事時先放慢一下再回應",detail:"保持溫和平穩的語氣，就能避開不必要的誤會或消耗。"}]:[{title:"先穩定步調，不急著當下硬推",detail:"面對卡住的環節先給彼此一點緩衝時間，等心平氣和再溝通處理會更順利。"},{title:"聚焦牌面指出的核心重點",detail:`參考「${h.slot.label}」《${h.deckCard.zhName}》的訊息（${d(c(h))}），一步一步踏實調整即可。`}],S=o.map((C,T)=>{const w=n[Math.min(T,n.length-1)];return{concern:C,answer:`對應「${w.slot.label}」的《${w.deckCard.zhName}》，牌面顯示：${c(w)}`}}),v=n.map((C,T)=>{const w=C.deckCard.enName,R=C.deckCard.zhName,b=c(C),x=Vl[w]||{element:`${R}的畫面要素`,scene:`牌面呈現《${R}》的核心象徵`};return{slotIndex:T,slotLabel:C.slot.label,cardId:C.deckCard.id,cardEnName:w,cardZhName:R,orientation:u(C),keyPoint:d(b),plainExplanation:`牌面上的「${x.element}」（${x.scene}），落在「${C.slot.label}」這個位置，直接說明了：${b}`}});return{directAnswer:g,spreadMessage:m,futureDirection:f,actionSteps:M,concernAnswers:S,cardReadings:v}}function rd(i,e=!1){const t=(i.actionSteps||[]).map((n,s)=>`${s+1}. ${n.title}：${n.detail}`).join(`

`);return[{title:e?"✦ 今日核心解答":"✦ 核心解答",body:i.directAnswer||""},{title:e?"✦ 牌面揭露的今日狀態":"✦ 牌陣揭露的現況脈絡",body:i.spreadMessage||""},{title:e?"✦ 接下來的走向":"✦ 接下來的發展走向",body:i.futureDirection||""},{title:"✦ 給你的具體建議",body:t}].filter(n=>n.body)}async function Mu({drawBrief:i,crystallizedQuestion:e,spread:t,drawnItems:n,chatHistory:s=[]}){var c;const r=xu({drawBrief:i,spread:t,drawnItems:n,chatHistory:s}),a=r.drawBrief.questionCategory==="daily"&&n.length===1,o=Sc("/api/read");if(o&&typeof fetch=="function"){let d=null;for(let u=0;u<2;u++){u>0&&await Vs(1500);try{const p=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});if(p.ok){const g=await p.json();if(g!=null&&g.readingResult&&typeof g.readingResult.directAnswer=="string"&&Array.isArray(g.readingResult.cardReadings)){const _=rd(g.readingResult,a),m=((c=g.meta)==null?void 0:c.modelUsed)||"gemini-4-neon";return console.info("[Soraya] 解牌完成，使用模型：",m),{readingResult:g.readingResult,sections:_,requestPayload:r,source:"gemini",modelUsed:m}}}else{const g=await p.json().catch(()=>({})),_=String(g.error||"");if(/Free Tier|upgrade your tier|limit:\s*0/i.test(_))return{readingResult:null,sections:[{title:"✦ 尚未開通 Gemini 4 Neon 付費層級",body:`目前已依你的設定嚴格鎖定只使用旗艦模型 gemini-4-neon 解牌（不再降級至其他模型）。

系統偵測到目前這把 API 金鑰所屬的 Google AI Studio 專案仍處於免費方案（Free Tier），請前往 Google AI Studio（aistudio.google.com/apikey）為該專案綁定帳單升級至 Paid Tier 1；開通後無須重貼金鑰，直接重新占卜即可立即啟用 Gemini 4 Neon！`}],requestPayload:r,source:"tier-upgrade-required",modelUsed:"none"};if(d=new Error(_||`HTTP ${p.status}`),console.warn(`[Soraya] /api/read 第 ${u+1} 次回傳非 200：`,d.message),p.status===400||p.status===401)break}}catch(p){d=p,console.warn(`[Soraya] /api/read 第 ${u+1} 次連線異常：`,(p==null?void 0:p.message)||p)}}throw d||new Error("NEON_READ_UNAVAILABLE")}await Vs(350);const l=cx({drawBrief:r.drawBrief,crystallizedQuestion:r.drawBrief.coreQuestion||e,spread:t,drawnItems:n}),h=rd(l,a);return{readingResult:l,sections:h,requestPayload:r,source:"offline-fallback",modelUsed:"offline-rws-engine"}}async function hx({question:i,drawBrief:e,spread:t,drawnItems:n,chatHistory:s=[],readingResult:r=null,followUpHistory:a=[]}){var p;const l={...xu({drawBrief:e,spread:t,drawnItems:n,chatHistory:s}),question:i,readingResult:r,followUpHistory:a},h=Sc("/api/followup");if(h&&typeof fetch=="function"){let g=null;for(let _=0;_<2;_++){_>0&&await Vs(1400);try{const m=await fetch(h,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)});if(m.ok){const f=await m.json();if(f!=null&&f.reply&&typeof f.reply=="string"){const M=((p=f.meta)==null?void 0:p.modelUsed)||"gemini-4-neon";return console.info("[Soraya] 延伸追問完成，使用模型：",M),{reply:f.reply.trim(),mood:f.mood||null,source:"gemini",modelUsed:M}}}else{const f=await m.json().catch(()=>({}));if(g=new Error(f.error||`HTTP ${m.status}`),console.warn(`[Soraya] /api/followup 第 ${_+1} 次嘗試回傳非 200：`,g.message),m.status===400||m.status===401)break}}catch(m){g=m,console.warn(`[Soraya] /api/followup 第 ${_+1} 次連線異常：`,(m==null?void 0:m.message)||m)}}throw g||new Error("NEON_FOLLOWUP_UNAVAILABLE")}await Vs(600);const c=n[n.length-1]||n[0],d=c?io(c.deckCard.enName,c.isReversed):"";return{reply:c?`【DEBUG 離線測試回覆】針對「${i}」，對照「${c.slot.label}」的《${c.deckCard.zhName}》：${d}`:`【DEBUG 離線測試回覆】針對「${i}」的模擬追問回應。`,mood:"look_cards_solemn",source:"debug-offline",modelUsed:"debug-offline"}}function Vs(i){return new Promise(e=>setTimeout(e,i))}const Aa=Gn+.14,Sr=sn+.14,dx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ux=`
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uCrossed;
  varying vec2 vUv;

  void main() {
    if (uReveal <= 0.001 || uOpacity <= 0.001) discard;
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a <= 0.004) discard;

    // 確保無論直放或塞爾特十字橫置框 (RY=+90°)，皆嚴格由螢幕上方(-Z)往下方(+Z)柔和浮現
    float topDist = uCrossed > 0.5 ? (1.0 - vUv.x) : (1.0 - vUv.y);
    float feather = 0.16;
    float edge = uReveal * (1.0 + feather);
    float wipe = 1.0 - smoothstep(edge - feather, edge, topDist);

    // 由上而下描繪時，前緣帶一抹溫潤暖金微光
    float activeSweep = step(0.005, uReveal) * step(uReveal, 0.995);
    float sweepGlow = exp(-pow((topDist - (edge - feather * 0.5)) / 0.075, 2.0)) * activeSweep;
    vec3 col = tex.rgb + vec3(0.22, 0.16, 0.06) * sweepGlow;

    float alpha = tex.a * wipe * uOpacity;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class fx{constructor({scene:e,camera:t,cardGeo:n,backMat:s,shadowGeo:r,shadowMat:a,spotlightPoolTex:o,lights:l,closeupBannerEl:h,onStateChange:c,onSoundEvent:d}){this.scene=e,this.camera=t,this.cardGeo=n,this.backMat=s,this.shadowGeo=r,this.shadowMat=a,this.lights=l,this.closeupBannerEl=h,this.onStateChange=c,this.onSoundEvent=d,this.textureLoader=new uu,this.faceTextureCache=new Map,this.slotFrameGeo=new $t(Aa,Sr),this.slotFrameGeo.rotateX(-Math.PI/2),this.slotFrameTex=px(),this.slotLabelGeo=new $t(1.56,.44),this.slotLabelGeo.rotateX(-Math.PI/2),this.goldRimMat=new Br({color:"#d9ac59",metalness:.78,roughness:.28}),this.theaterSpot=new Uv("#ffefd1",0,28,.72,.76,1.12),this.theaterSpot.position.set(0,12.2,.6),this.theaterSpot.target.position.set(0,0,0),this.scene.add(this.theaterSpot),this.scene.add(this.theaterSpot.target),this.closeupLight=new Fv("#fff6e6",0,7.5,1.4),this.scene.add(this.closeupLight);const u=new $t(42,30);this.closeupBackdropMat=new ri({color:"#05030b",transparent:!0,opacity:0,depthTest:!0,depthWrite:!1}),this.closeupBackdropMesh=new _t(u,this.closeupBackdropMat),this.closeupBackdropMesh.renderOrder=24,this.closeupBackdropMesh.visible=!1,this.scene.add(this.closeupBackdropMesh);const p=new $t(8.4,8.8);p.rotateX(-Math.PI/2),this.poolMat=new ri({map:o,transparent:!0,opacity:0,depthWrite:!1}),this.poolMesh=new _t(p,this.poolMat),this.poolMesh.position.y=.002,this.poolMesh.renderOrder=0,this.poolMesh.visible=!1,this.scene.add(this.poolMesh),this.spread=null,this.drawnItems=[],this.stage="IDLE",this.stageTimer=0,this.dimFactor=0,this.currentRevealIdx=0,this.cardPhaseTimer=0,this.inspectingIdx=-1,this.inspectBlend=0,this.lastCrossCenterToggle=0,this.visibleHalfX=2.6,this.visibleHalfZ=4.8,this.fullTopZ=6}setViewportBounds(e,t,n=6){this.visibleHalfX=e,this.visibleHalfZ=t,this.fullTopZ=Math.max(t+1,n),this.drawnItems.length>0&&this.recomputeSpreadTargets()}resetWithSpread(e){this.clearMeshes(),this.spread=e,this.drawnItems=[],this.stage="COLLECTING",this.stageTimer=0,this.dimFactor=0,this.currentRevealIdx=0,this.cardPhaseTimer=0,this.inspectingIdx=-1,this.inspectBlend=0,this.lastCrossCenterToggle=0,this._lastBannerKey="",this.setCloseupFocusUI(!1),this.applyLighting(0,0),this.updateCloseupBackdrop(0),this.hideCloseupBanner()}setCloseupFocusUI(e){document.body.classList.toggle("closeup-active",!!e)}clearMeshes(){for(const e of this.drawnItems)this.scene.remove(e.mesh),this.scene.remove(e.shadow),this.scene.remove(e.frameMesh),this.scene.remove(e.labelMesh),e.frontMat.dispose(),e.frameMat.dispose(),e.labelMat.dispose(),e.labelTex.dispose();this.drawnItems=[]}getFaceTexture(e){if(this.faceTextureCache.has(e.id))return this.faceTextureCache.get(e.id);const t=this.textureLoader.load(e.imageUrl);return t.colorSpace=gt,t.anisotropy=4,this.faceTextureCache.set(e.id,t),t}addDrawnCard(e){if(!this.spread)return;const t=this.drawnItems.length;if(t>=this.spread.slots.length)return;const n=this.spread.slots[t],s=Ba[e.deckId%Ba.length],r=this.getFaceTexture(s),a=new ri({map:r,color:new Ge(.86,.83,.78),toneMapped:!1}),o=new _t(this.cardGeo,[this.backMat,a,this.goldRimMat]),l=e.renderScale||1;o.renderOrder=6,o.position.set(e.x,e.y+.012,e.z),o.scale.setScalar(l);const h=_x(e.angle);o.rotation.set(0,h,0,"XYZ"),this.scene.add(o);const c=new _t(this.shadowGeo,this.shadowMat);c.renderOrder=4,c.position.set(e.x,.007,e.z),c.scale.setScalar(l),c.rotation.y=h,this.scene.add(c);const d=new zn({uniforms:{uMap:{value:this.slotFrameTex},uReveal:{value:0},uOpacity:{value:1},uCrossed:{value:n.crossed?1:0}},vertexShader:dx,fragmentShader:ux,transparent:!0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),u=new _t(this.slotFrameGeo,d);u.renderOrder=2,u.visible=!1,this.scene.add(u);const p=document.createElement("canvas");p.width=624,p.height=176,mx(p,n.label);const g=new di(p);g.colorSpace=gt,g.anisotropy=4;const _=new ri({map:g,transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new _t(this.slotLabelGeo,_);m.renderOrder=3,m.visible=!1,this.scene.add(m);const f=this.spread.slots.length,M=!!n.crossed,S=M?!1:e.isReversed,v=e.x*.32,C=-(this.fullTopZ+sn+.75),T={slotIdx:t,slot:n,isCrossed:M,deckCard:s,isReversed:S,mesh:o,shadow:c,frontMat:a,frameMat:d,frameMesh:u,labelCanvas:p,labelTex:g,labelMat:_,labelMesh:m,awayAnim:0,fromX:e.x,fromY:e.y+.012,fromZ:e.z,fromScale:l,fromYaw:h,awayX:v,awayY:.06,awayZ:C,awayYaw:M?Math.PI*.5:S?Math.PI:0,introFromX:0,introFromY:.05,introFromZ:C,introFromScale:.96,spreadX:0,spreadZ:0,spreadScale:1,labelScale:1,tableY:M?.032:.018,tableYaw:M?Math.PI*.5:S?Math.PI:0,inspectAnim:0,revealed:!1};this.drawnItems.push(T),this.recomputeSpreadTargets();const w=this.drawnItems.length>=f;typeof this.onStateChange=="function"&&this.onStateChange({stage:this.stage,drawnCount:this.drawnItems.length,totalSlots:f,isAllDrawn:w})}areAllDrawnCardsCollected(){return this.drawnItems.length>0&&this.drawnItems.every(e=>e.awayAnim>=1)}recomputeSpreadTargets(){if(!this.spread)return;const t=this.visibleHalfX/Math.max(.5,this.visibleHalfZ)<.95,n=this.spread.slots.length;let s=.98;t?n===1?s=1.28:n>=10?s=.58:n>=8?s=.66:n>=7?s=.74:n>=5?s=this.spread.id==="shadow_work_5"?.94:1:this.spread.id==="mind_body_spirit_3"||this.spread.id==="relationship_mirror_4"?s=1.18:s=1.12:n===1?s=1.16:n>=10?s=.6:n>=8?s=.64:n>=7?s=.74:n>=5&&(s=this.spread.id==="shadow_work_5"?.86:.92);const r=n>=8?Math.max(.76,s):Math.max(.84,s),a=t?-.22:-.1,o=Math.max(.95,this.visibleHalfX-Aa*s*.54),l=Math.max(1.5,this.visibleHalfZ-Sr*s*.44);for(const h of this.drawnItems){const c=t?h.slot.portrait:h.slot.landscape;h.spreadX=Si(c.x,-o,o),h.spreadZ=Si(c.z+a,-l,l),h.spreadScale=s,h.labelScale=r}}emitSound(e,t={}){typeof this.onSoundEvent=="function"&&this.onSoundEvent(e,t)}beginSpotlightIntro(){this.stage="INTRO_DIM",this.stageTimer=0,this.setCloseupFocusUI(!1),this.recomputeSpreadTargets(),this.emitSound("spotlight_intro");const e=-(this.fullTopZ+sn+.65);for(const t of this.drawnItems)t.mesh.visible=!0,t.shadow.visible=!0,t.introFromX=t.spreadX*.35,t.introFromY=.06,t.introFromZ=e,t.introFromScale=t.spreadScale,t.introFromYaw=t.tableYaw,t._flipSoundPlayed=!1;typeof this.onStateChange=="function"&&this.onStateChange({stage:"INTRO_DIM",drawnCount:this.drawnItems.length,totalSlots:this.spread.slots.length,isAllDrawn:!0})}getCloseupPose(){const e=this.camera.position,t=new N(0,0,0).sub(e).normalize(),n=new N(0,1,0).applyQuaternion(this.camera.quaternion),s=window.innerHeight||780,r=s<560?5.15:s<680?4.85:4.65,a=s<560?.28:.24,o=e.clone().addScaledVector(t,r).addScaledVector(n,a),l=Math.atan2(e.z,e.y);return{pos:o,camPitch:l}}updateCloseupBackdrop(e){const t=Si((e-.6)/.4,0,1)*.6;if(t<=.005){this.closeupBackdropMesh.visible=!1,this.closeupBackdropMat.opacity=0;return}const n=this.camera.position,s=new N(0,0,0).sub(n).normalize();this.closeupBackdropMesh.position.copy(n).addScaledVector(s,7.6),this.closeupBackdropMesh.quaternion.copy(this.camera.quaternion),this.closeupBackdropMat.opacity=t,this.closeupBackdropMesh.visible=!0}handleTap(e,t){var n;if(this.stage==="SEQUENTIAL_FLIP")return this.cardPhaseTimer>.9&&this.cardPhaseTimer<2.25&&(this.cardPhaseTimer=2.25),!0;if(this.stage==="COMPLETE"){if(this.inspectingIdx>=0)return this.closeInspect(),!0;const s=[];for(let r=0;r<this.drawnItems.length;r++){const a=this.drawnItems[r],o=Aa*a.spreadScale*.56,l=Sr*a.spreadScale*.56,h=a.isCrossed?l:o,c=a.isCrossed?o:l;Math.abs(e-a.spreadX)<=h&&Math.abs(t-a.spreadZ)<=c&&s.push(r)}if(s.length>0){let r=s[s.length-1];return s.length===2&&((n=this.drawnItems[s[1]])!=null&&n.isCrossed)&&(r=s[this.lastCrossCenterToggle%2],this.lastCrossCenterToggle+=1),this.inspectingIdx=r,this.setCloseupFocusUI(!0),this.showCloseupBanner(this.drawnItems[r]),this.emitSound("card_pickup",{index:r,inspect:!0}),!0}}return!1}closeInspect(){const e=this.inspectingIdx>=0;this.inspectingIdx=-1,this.setCloseupFocusUI(!1),this.hideCloseupBanner(),e&&this.emitSound("card_putdown")}showCloseupBanner(e){var n;if(!this.closeupBannerEl||!e)return;const t=`${e.slotIdx}:${((n=e.deckCard)==null?void 0:n.id)||""}:${e.isReversed?1:0}:${e.isCrossed?1:0}`;if(this._lastBannerKey!==t){this._lastBannerKey=t;const s=e.isCrossed?"橫置交錯":e.isReversed?"逆位":"正位",r=e.isCrossed?"up-tag":e.isReversed?"rev-tag":"up-tag",a=io(e.deckCard.enName,e.isReversed)||e.slot.hint;this.closeupBannerEl.innerHTML=`
        <div class="cb-slot">第 ${e.slotIdx+1} 張 · ${e.slot.label}</div>
        <div class="cb-name">${e.deckCard.zhName}</div>
        <div class="cb-orient ${r}">${s}</div>
        <div class="cb-desc">${a}</div>
      `}this.closeupBannerEl.classList.contains("hidden")&&this.closeupBannerEl.classList.remove("hidden")}hideCloseupBanner(){this.closeupBannerEl&&(this.closeupBannerEl.classList.contains("hidden")||this.closeupBannerEl.classList.add("hidden"))}applyLighting(e,t){const{ambientLight:n,mainSpot:s,rimLight:r}=this.lights;n.intensity=dt(1.15,.2,e),s.intensity=dt(2.35,.14,e),r.intensity=dt(.9,.24,e),this.theaterSpot.intensity=e*15.5,this.poolMesh.visible=e>.01,this.poolMat.opacity=e*.72;const{pos:a}=this.getCloseupPose();this.closeupLight.position.set(a.x,a.y+.9,a.z+.8),this.closeupLight.intensity=t*.85}stepAwayCollectItems(e){for(const t of this.drawnItems){if(t.awayAnim>=1){t.mesh.visible=!1,t.shadow.visible=!1;continue}t.awayAnim=Math.min(1,t.awayAnim+e*1.45);const n=t.awayAnim,s=n*(.38+.62*n),r=Math.sin(n*Math.PI)*.16,a=dt(t.fromX,t.awayX,s),o=dt(t.fromZ,t.awayZ,s),l=dt(t.fromY,t.awayY,s)+r;let h=t.awayYaw;h-t.fromYaw>Math.PI&&(h-=Math.PI*2),h-t.fromYaw<-Math.PI&&(h+=Math.PI*2);const c=dt(t.fromYaw,h,s),d=dt(t.fromScale||1,1,s);t.mesh.position.set(a,l,o),t.mesh.scale.setScalar(d),t.mesh.rotation.set(0,c,0,"XYZ"),t.shadow.position.set(a+.02,.002,o+.04),t.shadow.scale.setScalar(d),t.shadow.rotation.y=c,t.labelMesh.visible=!1,t.awayAnim>=1&&(t.mesh.visible=!1,t.shadow.visible=!1)}}update(e,t){const n=Math.min(e,.05);if(this.stage==="COLLECTING"){this.stepAwayCollectItems(n);return}if(this.stage==="INTRO_DIM"){this.stageTimer+=n;const s=this.stageTimer,r=this.drawnItems.length,a=r>=7?.2:.28,o=.68,l=.72,h=.62,d=.08+Math.max(0,r-1)*a+o+l+h+.38,u=mr(Si(s/.85,0,1));this.dimFactor=u,this.applyLighting(this.dimFactor,0),this.updateCloseupBackdrop(0);for(let p=0;p<r;p++){const g=this.drawnItems[p],_=.08+p*a,m=_+o,f=Si((s-_)/o,0,1),M=gx(f),S=Math.sin(f*Math.PI)*.16,v=dt(g.introFromX,g.spreadX,M),C=dt(g.introFromZ,g.spreadZ,M),T=dt(g.introFromY,g.tableY,M)+S;g.mesh.renderOrder=g.isCrossed?8:6,g.mesh.position.set(v,T,C),g.mesh.scale.setScalar(g.spreadScale),g.mesh.rotation.set(0,g.introFromYaw,0,"XYZ"),g.shadow.visible=!0,g.shadow.position.set(v+.025,.008,C+.04),g.shadow.scale.setScalar(g.spreadScale),g.shadow.rotation.y=g.introFromYaw;const w=Si((s-m)/l,0,1),R=.5-.5*Math.cos(w*Math.PI),b=Si((s-(m+l))/h,0,1),x=.5-.5*Math.cos(b*Math.PI);this.applySingleSlotFrameAndLabel(g,R,1,x,1-x)}if(s>=d){this.stage="SEQUENTIAL_FLIP",this.currentRevealIdx=0,this.cardPhaseTimer=0,this.setCloseupFocusUI(!0);const p=this.drawnItems[0];p&&(p._flipSoundPlayed=!1,this.emitSound("card_pickup",{index:0,isReversed:p.isReversed})),typeof this.onStateChange=="function"&&this.onStateChange({stage:"SEQUENTIAL_FLIP",revealIndex:0,totalSlots:this.drawnItems.length})}return}if(this.stage==="SEQUENTIAL_FLIP"){this.cardPhaseTimer+=n;const s=this.cardPhaseTimer,r=this.drawnItems[this.currentRevealIdx],{pos:a,camPitch:o}=this.getCloseupPose();let l=0,h=0,c=!1;if(s<=.92)l=mr(s/.92),h=mr(Si((s-.1)/.78,0,1)),!r._flipSoundPlayed&&h>=.38&&(r._flipSoundPlayed=!0,this.emitSound("card_flip",{index:this.currentRevealIdx,isReversed:r.isReversed,isCrossed:r.isCrossed})),s>.65&&(c=!0);else if(s<=2.28)l=1,h=1,c=!0;else if(s<=3.02){const M=mr((s-2.28)/.7400000000000002);l=1-M,h=1,!r.revealed&&M>.55&&this.markItemRevealedLabel(r)}else l=0,h=1,r.revealed||this.markItemRevealedLabel(r);c?this.showCloseupBanner(r):this.hideCloseupBanner(),this.applyLighting(1,l),this.updateCloseupBackdrop(l);const d=l>.95?Math.sin(t*.004)*.015:0,u=r.isReversed?Math.PI:0,p=dt(r.tableYaw,u,l),g=o*l,_=Math.PI*h;for(let M=0;M<this.drawnItems.length;M++){const S=this.drawnItems[M];S.mesh.renderOrder=M===this.currentRevealIdx&&l>.02?30:S.isCrossed?8:6}r.mesh.position.set(dt(r.spreadX,a.x,l),dt(r.tableY,a.y+d,l),dt(r.spreadZ,a.z,l)),r.mesh.scale.setScalar(dt(r.spreadScale,1.02,l)),r.mesh.rotation.set(g,p,_,"XYZ");const m=dt(.84,.96,l);r.frontMat.color.setRGB(m,m*.98,m*.94),r.shadow.visible=l<.85,r.shadow.position.set(r.spreadX+.025,.008,r.spreadZ+.04),r.shadow.scale.setScalar(r.spreadScale*(1-l*.6)),r.shadow.rotation.y=p;const f=dt(1,.36,l);if(this.updateSlotFramesAndLabels3D(f),s>=3.24)if(r.mesh.renderOrder=r.isCrossed?8:6,this.currentRevealIdx++,this.cardPhaseTimer=0,this.currentRevealIdx>=this.drawnItems.length)this.stage="COMPLETE",this.inspectingIdx=-1,this.inspectBlend=0,this.setCloseupFocusUI(!1),this.hideCloseupBanner(),this.applyLighting(1,0),this.updateCloseupBackdrop(0),this.updateSlotFramesAndLabels3D(1),typeof this.onStateChange=="function"&&this.onStateChange({stage:"COMPLETE",totalSlots:this.drawnItems.length});else{const M=this.drawnItems[this.currentRevealIdx];M&&(M._flipSoundPlayed=!1,this.emitSound("card_pickup",{index:this.currentRevealIdx,isReversed:M.isReversed})),typeof this.onStateChange=="function"&&this.onStateChange({stage:"SEQUENTIAL_FLIP",revealIndex:this.currentRevealIdx,totalSlots:this.drawnItems.length})}return}if(this.stage==="COMPLETE"){const{pos:s,camPitch:r}=this.getCloseupPose(),a=Math.sin(t*.0035)*.014;let o=0;for(let h=0;h<this.drawnItems.length;h++){const c=this.drawnItems[h];h===this.inspectingIdx?c.inspectAnim=Math.min(1,c.inspectAnim+n*2.2):c.inspectAnim=Math.max(0,c.inspectAnim-n*2.4);const u=mr(c.inspectAnim);u>o&&(o=u);const p=c.isReversed?Math.PI:0,g=dt(c.tableYaw,p,u);c.mesh.renderOrder=u>.02?30:c.isCrossed?8:6,c.mesh.position.set(dt(c.spreadX,s.x,u),dt(c.tableY,s.y+a*u,u),dt(c.spreadZ,s.z,u)),c.mesh.scale.setScalar(dt(c.spreadScale,1.03,u)),c.mesh.rotation.set(r*u,g,Math.PI,"XYZ");const _=dt(.84,.96,u);c.frontMat.color.setRGB(_,_*.98,_*.94),c.shadow.visible=u<.85,c.shadow.position.set(c.spreadX+.025,.008,c.spreadZ+.04),c.shadow.scale.setScalar(c.spreadScale*(1-u*.6)),c.shadow.rotation.y=g}this.inspectBlend=o,this.applyLighting(1,o),this.updateCloseupBackdrop(o);const l=dt(1,.34,o);this.updateSlotFramesAndLabels3D(l)}}markItemRevealedLabel(e){e.revealed=!0}applySingleSlotFrameAndLabel(e,t,n,s,r=0){if(t<=.003||n<=.003?(e.frameMesh.visible=!1,e.frameMat.uniforms.uReveal.value=0,e.frameMat.uniforms.uOpacity.value=0):(e.frameMesh.visible=!0,e.frameMesh.position.set(e.spreadX,e.isCrossed?.0052:.0045,e.spreadZ),e.frameMesh.rotation.y=e.isCrossed?Math.PI*.5:0,e.frameMesh.scale.setScalar(e.spreadScale),e.frameMat.uniforms.uReveal.value=t,e.frameMat.uniforms.uOpacity.value=n),s<=.005)e.labelMesh.visible=!1,e.labelMat.opacity=0;else{const a=Sr*.5*e.spreadScale,o=e.labelScale||e.spreadScale,l=e.isCrossed?.3*o:0,h=a+(.18+r*.04)*o+l;e.labelMesh.visible=!0,e.labelMesh.position.set(e.spreadX,.0062,e.spreadZ+h),e.labelMesh.scale.setScalar(o),e.labelMat.opacity=s}}updateSlotFramesAndLabels3D(e=1){for(let t=0;t<this.drawnItems.length;t++)this.applySingleSlotFrameAndLabel(this.drawnItems[t],1,e,e,0)}}function px(){const i=document.createElement("canvas"),e=512,t=Math.round(e*Sr/Aa);i.width=e,i.height=t;const n=i.getContext("2d");n.clearRect(0,0,e,t);const s=20,r=s,a=s,o=e-s*2,l=t-s*2,h=14;n.save(),n.beginPath(),qo(n,r,a,o,l,h),n.fillStyle="rgba(9, 7, 18, 0.42)",n.fill(),n.restore();const c=n.createLinearGradient(0,a,e,a+l);c.addColorStop(0,"#f3d488"),c.addColorStop(.28,"#fff1be"),c.addColorStop(.55,"#d5a149"),c.addColorStop(.82,"#fbe3a0"),c.addColorStop(1,"#c6913a"),n.save(),n.shadowColor="rgba(238, 192, 102, 0.48)",n.shadowBlur=12,n.beginPath(),qo(n,r,a,o,l,h),n.lineWidth=7.5,n.strokeStyle=c,n.stroke(),n.restore();const d=13;n.save(),n.beginPath(),qo(n,r+d,a+d,o-d*2,l-d*2,Math.max(4,h-6)),n.lineWidth=2,n.strokeStyle="rgba(255, 232, 176, 0.34)",n.stroke();const u=22,p=6;n.strokeStyle="#ffe9af",n.lineWidth=3;const g=[[r+p,a+p,1,1],[r+o-p,a+p,-1,1],[r+p,a+l-p,1,-1],[r+o-p,a+l-p,-1,-1]];for(const[m,f,M,S]of g)n.beginPath(),n.moveTo(m,f+S*u),n.lineTo(m,f),n.lineTo(m+M*u,f),n.stroke();n.restore();const _=new di(i);return _.colorSpace=gt,_.anisotropy=4,_}function mx(i,e){const t=i.getContext("2d"),n=i.width,s=i.height;t.clearRect(0,0,n,s);const r='"Noto Serif TC", "Songti TC", "PingFang TC", serif',o=Array.from(e).length>=5?72:86;t.font=`700 ${o}px ${r}`,t.textAlign="center",t.textBaseline="middle",t.save(),t.shadowColor="rgba(0, 0, 0, 0.96)",t.shadowBlur=12,t.shadowOffsetY=3,t.fillStyle="#ffebb8",t.fillText(e,n*.5,s*.5+2),t.restore()}function qo(i,e,t,n,s,r){const a=Math.min(r,n*.5,s*.5);i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Si(i,e,t){return i<e?e:i>t?t:i}function dt(i,e,t){return i+(e-i)*t}function gx(i){return 1-Math.pow(1-i,3)}function mr(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function _x(i){let e=i%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}const $o=848/1264,vx=`
  attribute vec2 aUv;
  varying vec2 vUv;

  uniform vec2 uStageScale;
  uniform vec2 uStageOffset;
  uniform float uParallaxX;

  void main() {
    vUv = aUv;
    vec2 stagePos = vec2(aUv.x + uParallaxX, aUv.y);
    vec2 ndc = (stagePos - vec2(0.5, 0.5) + uStageOffset) * 2.0 * uStageScale;
    ndc.y = -ndc.y;
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`,xx=`
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTex;
  uniform float uIsTable;
  uniform float uSpotPulse;
  uniform float uCharLit;
  uniform float uBgLit;

  void main() {
    if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) {
      discard;
    }
    vec4 col = texture2D(uTex, vUv);
    if (col.a <= 0.002) {
      discard;
    }

    if (uIsTable > 0.5) {
      // 桌面中央緊鄰索拉雅雙手處隨人物燭光 (uCharLit) 先行柔和亮起，四周桌緣隨背景亮度 (uBgLit) 保持微暗或回亮
      vec2 dSpot = (vUv - vec2(0.50, 0.615)) / vec2(0.24, 0.125);
      float spot = exp(-dot(dSpot, dSpot));
      col.rgb *= (0.94 + spot * (0.16 + 0.10 * uSpotPulse));
      col.rgb += vec3(0.055, 0.036, 0.008) * spot * uSpotPulse;
      float tableLit = mix(uBgLit, max(uBgLit, uCharLit * 0.80), spot * 0.85);
      col.rgb *= tableLit;
    } else {
      // 背景帳篷獨立由 uBgLit 控制：從全黑浮現時僅停在微暗 (約 0.30)，待解牌結果完成才平滑升至 1.0 全亮
      vec2 dLantern = (vUv - vec2(0.50, 0.075)) / vec2(0.14, 0.09);
      float lGlow = exp(-dot(dLantern, dLantern));
      col.rgb += vec3(0.05, 0.032, 0.01) * lGlow * uSpotPulse * uBgLit;
      col.rgb *= uBgLit;
    }

    // 超寬螢幕左右邊緣平滑融入深黑底色
    float edgeFade = smoothstep(0.0, 0.065, vUv.x) * smoothstep(1.0, 0.935, vUv.x);
    col.rgb *= edgeFade;

    gl_FragColor = col;
  }
`,Sx=`
  attribute vec2 aUv;
  varying vec2 vUv;

  uniform vec4 uCharRect; // (x0, y0, w, h) 於 Stage [0..1] 座標
  uniform vec2 uStageScale;
  uniform vec2 uStageOffset;
  uniform float uTableParallaxX;

  uniform float uTime;
  uniform float uBreath;
  uniform float uSway;
  uniform float uHeadTilt;
  uniform float uNod;
  uniform float uSpeakBob;
  uniform float uLeanScale;

  float sstep(float edge0, float edge1, float x) {
    float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vUv = aUv;
    vec2 p = aUv; // 角色局部 UV (0..1, 1024x1024)

    // v=0.876 對應手肘落於前景桌面的基準線：手肘處完全鎖定跟隨前景桌面，往上平滑釋放呼吸與微晃！
    float tableFree = 1.0 - sstep(0.76, 0.885, p.y);

    // 1. 上身以雙肘桌面支點 (0.5, 0.88) 柔和左右微晃
    float heightFromTable = max(0.0, 0.88 - p.y);
    p.x += uSway * heightFromTable * 1.15 * tableFree;

    // 2. 頭部與頸肩溫暖歪頭傾聽（以交握雙手托腮處 (0.5, 0.43) 為柔和旋轉支點）
    float headMask = (1.0 - sstep(0.35, 0.58, p.y)) * tableFree;
    if (headMask > 0.001) {
      vec2 pivot = vec2(0.5, 0.43);
      vec2 rel = p - pivot;
      float ang = uHeadTilt * headMask;
      float c = cos(ang);
      float s = sin(ang);
      p = pivot + vec2(rel.x * c - rel.y * s, rel.x * s + rel.y * c);
    }

    // 3. 胸肩自然呼吸起伏
    float torsoMask = sstep(0.08, 0.28, p.y) * (1.0 - sstep(0.72, 0.88, p.y));
    p.y -= uBreath * 0.0076 * tableFree;
    p.x += (p.x - 0.5) * uBreath * 0.0095 * torsoMask;

    // 4. 說話與傾聽細微頷首（與眨眼完全解耦，零眨眼跳動）
    float upperMask = (1.0 - sstep(0.30, 0.65, p.y)) * tableFree;
    p.y += (uNod + uSpeakBob) * upperMask;

    // 5. 兩側長捲髮、金幣頭紗與披肩的相位延遲柔波擺動
    float sideDist = abs(aUv.x - 0.5);
    float hairMask = sstep(0.16, 0.36, sideDist) * sstep(0.16, 0.46, aUv.y) * tableFree;
    float hairWave = sin(uTime * 1.10 - aUv.y * 5.0) * 0.0034 + sin(uTime * 0.62 - 0.95) * 0.0040;
    p.x += hairWave * hairMask;
    p.y += cos(uTime * 1.00 - sideDist * 4.0) * 0.0015 * hairMask;

    // 6. 說話時以桌沿雙肘支點微幅前傾靠近玩家
    vec2 basePivot = vec2(0.5, 0.88);
    p = basePivot + (p - basePivot) * mix(1.0, uLeanScale, tableFree);

    // 轉換至 Stage [0..1] 座標並同步桌面微視差，保證手肘永遠釘在桌面同一個點！
    vec2 stagePos = vec2(
      uCharRect.x + p.x * uCharRect.z + uTableParallaxX,
      uCharRect.y + p.y * uCharRect.w
    );

    vec2 ndc = (stagePos - vec2(0.5, 0.5) + uStageOffset) * 2.0 * uStageScale;
    ndc.y = -ndc.y;
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`,Mx=`
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTexPrimary;
  uniform sampler2D uTexClose;
  uniform float uIsArmsPass;
  uniform float uBlink;
  uniform float uTableGlow;
  uniform float uCharLit;
  uniform float uBgLit;

  float evalCubic(vec4 c, float t) {
    return c.x + t * (c.y + t * (c.z + t * c.w));
  }

  vec4 sampleAnatomicalEye(
    vec2 px,
    float xc,
    float hw,
    vec4 cTop,
    vec4 cOpen,
    vec4 cClose,
    vec4 cBot,
    float b,
    out float outMask
  ) {
    outMask = 0.0;
    float t = (px.x - xc) / hw;
    if (abs(t) >= 1.20) {
      return vec4(0.0);
    }

    float horizMask = 1.0 - smoothstep(0.88, 1.18, abs(t));
    float tc = clamp(t, -1.06, 1.06);

    float yTop = evalCubic(cTop, tc);
    float yOpen = evalCubic(cOpen, tc);
    float yClose = max(yOpen, evalCubic(cClose, tc));
    float yBot = evalCubic(cBot, tc);

    if (px.y <= yTop - 2.0 || px.y >= yBot + 2.0) {
      return vec4(0.0);
    }

    float vertMask =
      smoothstep(yTop - 1.5, yTop + 2.5, px.y) *
      (1.0 - smoothstep(yBot - 2.5, yBot + 1.5, px.y));
    float mask = horizMask * vertMask;
    if (mask <= 0.001) {
      return vec4(0.0);
    }
    outMask = mask;

    // 內外眼角錨定不動，上眼瞼弧線隨眨眼進度由上拱平滑過渡為半闔直線再轉為下彎新月線
    float be = b * horizMask;
    float yLid = mix(yOpen, yClose, be);
    float dy = px.y - yLid;

    // 1. 眼瞼線上方：眉下固定不動，上眼皮與上睫毛根部同步向下延展（睜閉眼睫毛根部 100% 重合無斷裂）
    float denomTop = max(1.5, yLid - yTop);
    float sTop = clamp((px.y - yTop) / denomTop, 0.0, 1.15);
    float sClamped = min(1.0, sTop);
    float sExtra = max(0.0, sTop - 1.0) * denomTop;
    float yoUp = yTop + sClamped * (yOpen - yTop) + sExtra;
    float ycUp = yTop + sClamped * (yClose - yTop) + sExtra;

    vec4 colOpenUp = texture2D(uTexPrimary, vec2(px.x, yoUp) / 1024.0);
    vec4 colCloseUp = texture2D(uTexClose, vec2(px.x, ycUp) / 1024.0);
    vec4 colUp = mix(colOpenUp, colCloseUp, smoothstep(0.05, 0.85, b));

    if (dy <= -1.2) {
      return colUp;
    }

    // 2. 眼瞼線下方：金色瞳孔留駐眼窩，下眼瞼微幅自然上提，閉眼長睫毛隨眼皮下翻透視展開
    float denomBot = max(1.5, yBot - yLid);
    float uBot = clamp(max(0.0, dy) / denomBot, 0.0, 1.0);
    float lowerLift = 1.5 * be * (1.0 - uBot);
    float yoLo = px.y + lowerLift;

    float lashProj = 0.36 + 0.64 * b;
    float ycLo = yClose + max(0.0, dy) / lashProj;

    vec4 colOpenLo = texture2D(uTexPrimary, vec2(px.x, yoLo) / 1024.0);
    vec4 colCloseLo = texture2D(uTexClose, vec2(px.x, ycLo) / 1024.0);

    float lumaC = dot(colCloseLo.rgb, vec3(0.299, 0.587, 0.114));
    float lashDarkness = 1.0 - smoothstep(0.18, 0.48, lumaC);
    float lashReach = 2.0 + 6.5 * b;
    float lashBand = 1.0 - smoothstep(0.0, lashReach, max(0.0, dy));

    float wLashes = lashBand * (0.30 + 0.70 * lashDarkness) * smoothstep(0.08, 0.72, b);
    float wSettle = smoothstep(0.62, 0.98, b);
    vec4 colLo = mix(colOpenLo, colCloseLo, max(wLashes, wSettle));

    if (dy >= 1.2) {
      return colLo;
    }

    float seam = smoothstep(-1.2, 1.2, dy);
    return mix(colUp, colLo, seam);
  }

  void main() {
    if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) {
      discard;
    }

    vec4 col;
    if (uIsArmsPass > 0.5) {
      col = texture2D(uTexPrimary, vUv);
      if (col.a <= 0.003) discard;
    } else {
      float b = clamp(uBlink, 0.0, 1.0);
      vec4 colBase = texture2D(uTexPrimary, vUv);

      if (b <= 0.001 || vUv.y < 0.26 || vUv.y > 0.36 || vUv.x < 0.38 || vUv.x > 0.58) {
        col = colBase;
      } else {
        vec2 px = vUv * 1024.0;
        float eyeMask = 0.0;
        vec4 eyeCol = vec4(0.0);

        if (px.x < 492.0) {
          // 畫面左眼 (1024x1024 像素座標三次解剖曲線擬合)
          eyeCol = sampleAnatomicalEye(
            px,
            442.5,
            26.5,
            vec4(293.0503, 12.1498, 5.9595, 1.3497),
            vec4(303.5427, 10.0153, 7.8199, 2.3390),
            vec4(321.8789, 2.4083, -9.9046, 8.4706),
            vec4(333.4345, 2.0950, -8.8596, 7.4101),
            b,
            eyeMask
          );
        } else {
          // 畫面右眼 (1024x1024 像素座標三次解剖曲線擬合)
          eyeCol = sampleAnatomicalEye(
            px,
            542.5,
            28.5,
            vec4(315.0080, 0.0873, 5.7434, -0.3373),
            vec4(324.7838, 1.0556, 7.0856, -2.1505),
            vec4(341.3328, 1.4592, -10.0228, -3.1888),
            vec4(352.9995, 0.8215, -8.9974, -1.8214),
            b,
            eyeMask
          );
        }

        col = eyeMask > 0.001 ? mix(colBase, eyeCol, eyeMask) : colBase;
      }
      if (col.a <= 0.003) discard;
    }

    // 來自桌面中央聚光的神秘暖金底光映照（手肘、前臂與下顎受桌面燭光柔和提亮）
    float uplightMask = smoothstep(0.18, 0.85, vUv.y) * (1.0 - abs(vUv.x - 0.5) * 1.1);
    col.rgb += col.rgb * vec3(0.09, 0.06, 0.018) * max(0.0, uplightMask) * uTableGlow;

    // 由臉龐與交握雙手燭光核心 (0.50, 0.44) 向外柔和暈開點亮索拉雅，呈現「人從全黑中慢慢被燭光點亮」的層次感
    vec2 focusDelta = (vUv - vec2(0.50, 0.44)) / vec2(0.36, 0.42);
    float centerWeight = exp(-dot(focusDelta, focusDelta));
    float radialReveal = clamp(uCharLit * (0.76 + 0.36 * centerWeight), 0.0, 1.0);
    float smoothCharLit = radialReveal * radialReveal * (3.0 - 2.0 * radialReveal);

    // 當背景處於微暗沉思狀態 (uBgLit < 1) 時，外圍披肩微幅收斂，聚焦於寧靜閉眼的臉龐與雙手
    float outerAmbient = mix(0.76 + 0.24 * centerWeight, 1.0, uBgLit);
    vec3 candleWarmth = mix(vec3(1.12, 0.91, 0.68), vec3(1.0, 1.0, 1.0), smoothCharLit);
    col.rgb *= smoothCharLit * outerAmbient * candleWarmth;

    gl_FragColor = col;
  }
`;class yx{constructor({stageEl:e,stageCanvas:t,fxCanvas:n,characterAssets:s=null}){this.stageEl=e,this.stageCanvas=t,this.fxCanvas=n,this.fxCtx=n?n.getContext("2d"):null,this.characterAssets=s||{bgAlcove:"./assets/character/bg_alcove.webp",bodyOpen:"./assets/character/soraya_body_open.webp",bodyClose:"./assets/character/soraya_body_close.webp",tableForeground:"./assets/character/table_foreground.webp",armsFront:"./assets/character/soraya_arms_front.webp"},this.state="IDLE",this.active=!0,this.loadedCount=0,this.totalTextures=5,this.readyResolvers=[],this.progressListeners=[],this.pointerTargetX=0,this.pointerSmoothX=0,this.blinkValue=0,this.blinkTimer=2.6,this.blinkQueue=[],this.gestureTimer=7,this.gesturePhase=0,this.gestureDir=1,this.leanCurrent=1,this.breathPhase=0,this.speakBlend=0,this.thinkCloseBlend=0,this.charLit=1,this.targetCharLit=1,this.bgLit=1,this.targetBgLit=1,this.bgRevealDelay=0,this.readingViewOffset=0,this.particles=Array.from({length:26},()=>this.makeParticle(!0)),this.gl=null,this.quadProg=null,this.charProg=null,this.quadBuf=null,this.gridBuf=null,this.gridVertexCount=0,this.texBgAlcove=null,this.texBodyOpen=null,this.texBodyClose=null,this.texTableFg=null,this.texArmsFront=null,this.initWebGL(),this.loadTextures(),this.bindEvents(),this.resize()}makeParticle(e=!1){return{x:.24+Math.random()*.52,y:e?.28+Math.random()*.44:.66+Math.random()*.08,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*.012,vy:-(.01+Math.random()*.018),phase:Math.random()*Math.PI*2,alpha:.22+Math.random()*.52}}initWebGL(){if(!this.stageCanvas)return;const e=this.stageCanvas.getContext("webgl",{alpha:!1,antialias:!0})||this.stageCanvas.getContext("experimental-webgl",{alpha:!1});if(!e||(this.gl=e,this.quadProg=ad(e,vx,xx),this.charProg=ad(e,Sx,Mx),!this.quadProg||!this.charProg))return;this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);const t=36,n=36,s=[];for(let r=0;r<n;r++){const a=r/n,o=(r+1)/n;for(let l=0;l<t;l++){const h=l/t,c=(l+1)/t;s.push(h,a,c,a,h,o),s.push(c,a,c,o,h,o)}}this.gridVertexCount=s.length/2,this.gridBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.gridBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),this.quadLocs={aUv:e.getAttribLocation(this.quadProg,"aUv"),uStageScale:e.getUniformLocation(this.quadProg,"uStageScale"),uStageOffset:e.getUniformLocation(this.quadProg,"uStageOffset"),uParallaxX:e.getUniformLocation(this.quadProg,"uParallaxX"),uTex:e.getUniformLocation(this.quadProg,"uTex"),uIsTable:e.getUniformLocation(this.quadProg,"uIsTable"),uSpotPulse:e.getUniformLocation(this.quadProg,"uSpotPulse"),uCharLit:e.getUniformLocation(this.quadProg,"uCharLit"),uBgLit:e.getUniformLocation(this.quadProg,"uBgLit")},this.charLocs={aUv:e.getAttribLocation(this.charProg,"aUv"),uCharRect:e.getUniformLocation(this.charProg,"uCharRect"),uStageScale:e.getUniformLocation(this.charProg,"uStageScale"),uStageOffset:e.getUniformLocation(this.charProg,"uStageOffset"),uTableParallaxX:e.getUniformLocation(this.charProg,"uTableParallaxX"),uTime:e.getUniformLocation(this.charProg,"uTime"),uBreath:e.getUniformLocation(this.charProg,"uBreath"),uSway:e.getUniformLocation(this.charProg,"uSway"),uHeadTilt:e.getUniformLocation(this.charProg,"uHeadTilt"),uNod:e.getUniformLocation(this.charProg,"uNod"),uSpeakBob:e.getUniformLocation(this.charProg,"uSpeakBob"),uLeanScale:e.getUniformLocation(this.charProg,"uLeanScale"),uTexPrimary:e.getUniformLocation(this.charProg,"uTexPrimary"),uTexClose:e.getUniformLocation(this.charProg,"uTexClose"),uIsArmsPass:e.getUniformLocation(this.charProg,"uIsArmsPass"),uBlink:e.getUniformLocation(this.charProg,"uBlink"),uTableGlow:e.getUniformLocation(this.charProg,"uTableGlow"),uCharLit:e.getUniformLocation(this.charProg,"uCharLit"),uBgLit:e.getUniformLocation(this.charProg,"uBgLit")},this.totalTextures=5,e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}loadTextures(e=this.characterAssets){this.gl&&(this.characterAssets=e||this.characterAssets,this.texBgAlcove=this.createTextureFromUrl(this.characterAssets.bgAlcove),this.texBodyOpen=this.createTextureFromUrl(this.characterAssets.bodyOpen),this.texBodyClose=this.createTextureFromUrl(this.characterAssets.bodyClose),this.texTableFg=this.createTextureFromUrl(this.characterAssets.tableForeground),this.texArmsFront=this.createTextureFromUrl(this.characterAssets.armsFront))}setThemeAssets(e){if(!e||!this.gl)return;const t=this.gl;for(const n of[this.texBgAlcove,this.texBodyOpen,this.texBodyClose,this.texTableFg,this.texArmsFront])n&&t.deleteTexture(n);this.loadedCount=0,this.loadTextures(e)}markTextureLoaded(){this.loadedCount++;for(const e of this.progressListeners)e(this.loadedCount,this.totalTextures);if(this.loadedCount>=this.totalTextures){for(const e of this.readyResolvers)e();this.readyResolvers=[]}}onProgress(e){typeof e=="function"&&(this.progressListeners.push(e),this.loadedCount>0&&e(this.loadedCount,this.totalTextures))}createTextureFromUrl(e){const t=this.gl,n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([5,3,10,0]));const s=new Image;return s.decoding="async",s.onload=()=>{t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),this.markTextureLoaded()},s.onerror=()=>this.markTextureLoaded(),s.src=e,n}whenReady(){return!this.gl||this.loadedCount>=this.totalTextures?Promise.resolve():new Promise(e=>{this.readyResolvers.push(e)})}bindEvents(){window.addEventListener("pointermove",e=>{if(!this.active)return;const t=e.clientX/Math.max(1,window.innerWidth)*2-1;this.pointerTargetX=Math.max(-1,Math.min(1,t))}),window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&this.stageEl&&(this._stageRo=new ResizeObserver(()=>this.resize()),this._stageRo.observe(this.stageEl))}resize(){const e=Math.min(window.devicePixelRatio||1,2),t=this.stageEl?this.stageEl.clientWidth:0,n=this.stageEl?this.stageEl.clientHeight:0,s=t||window.innerWidth,r=n||(window.visualViewport?window.visualViewport.height:window.innerHeight),a=Math.max(300,Math.round(s*e)),o=Math.max(320,Math.round(r*e));this.stageCanvas&&(this.stageCanvas.width!==a||this.stageCanvas.height!==o)&&(this.stageCanvas.width=a,this.stageCanvas.height=o),this.fxCanvas&&(this.fxCanvas.width!==a||this.fxCanvas.height!==o)&&(this.fxCanvas.width=a,this.fxCanvas.height=o)}setState(e){if(this.state===e)return;const t=this.state;this.state=e,t==="THINKING"&&e==="SPEAKING"&&this.triggerWarmGesture()}setStageLighting({charLit:e=1,bgLit:t=1,immediate:n=!1}={}){this.targetCharLit=e,this.targetBgLit=t,this.bgRevealDelay=0,this.openingCharRate=null,this.openingBgRate=null,n&&(this.charLit=e,this.bgLit=t)}prepareDarkClosedEyes(){this.state="THINKING",this.thinkCloseBlend=1,this.blinkValue=1,this.blinkQueue=[],this.charLit=0,this.bgLit=0,this.targetCharLit=0,this.targetBgLit=0,this.bgRevealDelay=0,this.openingCharRate=null,this.openingBgRate=null}beginSlowOpeningBrighten({charRate:e=.56,bgRate:t=.46,bgDelay:n=.14}={}){this.state="THINKING",this.thinkCloseBlend=1,this.blinkValue=1,this.blinkQueue=[],this.targetCharLit=1,this.targetBgLit=1,this.bgRevealDelay=n,this.openingCharRate=e,this.openingBgRate=t}beginSpotlightFromBlackContemplation(){this.state="THINKING",this.thinkCloseBlend=1,this.blinkValue=1,this.blinkQueue=[],this.charLit=0,this.bgLit=0,this.targetCharLit=.94,this.targetBgLit=.3,this.bgRevealDelay=.36,this.openingCharRate=null,this.openingBgRate=null}awakenToFullBrightness(e="SPEAKING"){this.setState(e),this.bgRevealDelay=0,this.targetCharLit=1,this.targetBgLit=1}triggerWarmGesture(){this.gesturePhase<=.01&&(this.gesturePhase=.001,this.gestureDir=Math.random()>.5?1:-1)}setActive(e){this.active=e,e&&this.resize()}computeStageTransform(){const e=this.stageCanvas?this.stageCanvas.width:window.innerWidth,t=this.stageCanvas?this.stageCanvas.height:window.innerHeight,n=e/Math.max(1,t);let s,r,a=-.016;return n<=$o?(r=1.04,s=$o/n*r):(r=1.06,s=$o/n*r,a=-.024),{scaleX:s,scaleY:r,offsetX:0,offsetY:a}}update(e,t){if(!this.active)return;const n=Math.min(e,.05),s=t*.001,a=document.body.classList.contains("reading-view")?.012:0;this.readingViewOffset+=(a-this.readingViewOffset)*Math.min(1,n*4.5),this.pointerSmoothX+=(this.pointerTargetX-this.pointerSmoothX)*Math.min(1,n*2.4);const o=this.state==="THINKING"?1:0,l=(this.state==="THINKING"?2.4:1.95)*n;this.thinkCloseBlend<o?this.thinkCloseBlend=Math.min(1,this.thinkCloseBlend+l):this.thinkCloseBlend>o&&(this.thinkCloseBlend=Math.max(0,this.thinkCloseBlend-l));const h=this.thinkCloseBlend,c=h*h*(3-2*h),d=this.openingCharRate||.86,u=(this.targetCharLit>this.charLit?d:1.5)*n;if(this.charLit<this.targetCharLit?(this.charLit=Math.min(this.targetCharLit,this.charLit+u),this.charLit>=this.targetCharLit-.001&&(this.openingCharRate=null)):this.charLit>this.targetCharLit&&(this.charLit=Math.max(this.targetCharLit,this.charLit-u)),this.bgRevealDelay>0)this.bgRevealDelay=Math.max(0,this.bgRevealDelay-n);else{const G=(this.openingBgRate||(this.bgLit<.32&&this.targetBgLit<=.35?.34:1.25))*n;this.bgLit<this.targetBgLit?(this.bgLit=Math.min(this.targetBgLit,this.bgLit+G),this.bgLit>=this.targetBgLit-.001&&(this.openingBgRate=null)):this.bgLit>this.targetBgLit&&(this.bgLit=Math.max(this.targetBgLit,this.bgLit-G))}const p=this.charLit,g=p*p*(3-2*p),_=this.bgLit,m=_*_*(3-2*_);this.blinkTimer-=n,this.blinkTimer<=0&&this.blinkQueue.length===0&&this.state!=="THINKING"&&(this.blinkQueue.push({elapsed:0,dur:.36+Math.random()*.05}),Math.random()<.15&&this.blinkQueue.push({elapsed:-.12,dur:.31}),this.blinkTimer=3.6+Math.random()*3.5);let f=0;if(this.blinkQueue.length>0){const F=this.blinkQueue[0];if(F.elapsed+=n,F.elapsed>=0){const G=F.elapsed/F.dur;if(G>=1)this.blinkQueue.shift();else if(G<.38){const X=G/.38;f=.5-.5*Math.cos(Math.PI*X)}else if(G<.45)f=1;else{const X=(G-.45)/.55,V=X*(1.45-.45*X);f=1-V*V*(3-2*V)}}}this.blinkValue=Math.max(c,f),this.gesturePhase>0?(this.gesturePhase+=n*.28,this.gesturePhase>=1&&(this.gesturePhase=0,this.gestureTimer=8.5+Math.random()*5.5)):(this.gestureTimer-=n,this.gestureTimer<=0&&this.triggerWarmGesture());const M=this.gesturePhase>0?Math.sin(this.gesturePhase*Math.PI):0,S=M*M,v=this.state==="THINKING"?1.1:1.42;this.breathPhase+=n*v;const C=Math.sin(this.breathPhase)*.5+.5,T=Math.sin(s*.58)*.0088+Math.sin(s*1.07+1.4)*.0034+this.pointerSmoothX*.0068,w=Math.sin(s*.48+.6)*.015+S*.024*this.gestureDir+this.thinkCloseBlend*.016+this.pointerSmoothX*.011,R=S*.0026+Math.sin(s*.82)*.0013,b=this.state==="SPEAKING"?1:0;this.speakBlend+=(b-this.speakBlend)*Math.min(1,n*5);const x=this.speakBlend>.001?((Math.sin(s*5.6)*.5+.5)*.0021+Math.sin(s*2.4)*.0011)*this.speakBlend:0,P=this.state==="SPEAKING"?1.012:this.state==="THINKING"?.997:1;this.leanCurrent+=(P-this.leanCurrent)*Math.min(1,n*3);const B=.55+Math.sin(s*2.6)*.22+Math.sin(s*6.1)*.1+.15*this.speakBlend;this.renderFourLayerStage({t:s,breath:C,sway:T,headTilt:w,nod:R,speakBob:x,leanScale:this.leanCurrent,blink:this.blinkValue,spotPulse:B,charLit:g,bgLit:m}),this.renderAmbientFx(n,s,B,g,m)}renderFourLayerStage(e){const t=this.gl;if(!t||!this.quadProg||!this.charProg||this.loadedCount<this.totalTextures)return;t.viewport(0,0,this.stageCanvas.width,this.stageCanvas.height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);const{scaleX:n,scaleY:s,offsetX:r,offsetY:a}=this.computeStageTransform(),o=-this.pointerSmoothX*.0042,l=this.pointerSmoothX*.0022,h=126/848,c=148/1264,d=596/848,u=596/1264;t.useProgram(this.quadProg),t.bindBuffer(t.ARRAY_BUFFER,this.quadBuf),t.enableVertexAttribArray(this.quadLocs.aUv),t.vertexAttribPointer(this.quadLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform2f(this.quadLocs.uStageScale,n,s),t.uniform2f(this.quadLocs.uStageOffset,r,a),t.uniform1f(this.quadLocs.uParallaxX,o),t.uniform1f(this.quadLocs.uIsTable,0),t.uniform1f(this.quadLocs.uSpotPulse,e.spotPulse),t.uniform1f(this.quadLocs.uCharLit,e.charLit),t.uniform1f(this.quadLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texBgAlcove),t.uniform1i(this.quadLocs.uTex,0),t.drawArrays(t.TRIANGLES,0,6),t.useProgram(this.charProg),t.bindBuffer(t.ARRAY_BUFFER,this.gridBuf),t.enableVertexAttribArray(this.charLocs.aUv),t.vertexAttribPointer(this.charLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform4f(this.charLocs.uCharRect,h,c,d,u),t.uniform2f(this.charLocs.uStageScale,n,s),t.uniform2f(this.charLocs.uStageOffset,r,a),t.uniform1f(this.charLocs.uTableParallaxX,l),t.uniform1f(this.charLocs.uTime,e.t),t.uniform1f(this.charLocs.uBreath,e.breath),t.uniform1f(this.charLocs.uSway,e.sway),t.uniform1f(this.charLocs.uHeadTilt,e.headTilt),t.uniform1f(this.charLocs.uNod,e.nod),t.uniform1f(this.charLocs.uSpeakBob,e.speakBob),t.uniform1f(this.charLocs.uLeanScale,e.leanScale),t.uniform1f(this.charLocs.uIsArmsPass,0),t.uniform1f(this.charLocs.uBlink,e.blink),t.uniform1f(this.charLocs.uTableGlow,e.spotPulse*e.charLit),t.uniform1f(this.charLocs.uCharLit,e.charLit),t.uniform1f(this.charLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texBodyOpen),t.uniform1i(this.charLocs.uTexPrimary,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texBodyClose),t.uniform1i(this.charLocs.uTexClose,1),t.drawArrays(t.TRIANGLES,0,this.gridVertexCount),t.useProgram(this.quadProg),t.bindBuffer(t.ARRAY_BUFFER,this.quadBuf),t.enableVertexAttribArray(this.quadLocs.aUv),t.vertexAttribPointer(this.quadLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform2f(this.quadLocs.uStageScale,n,s),t.uniform2f(this.quadLocs.uStageOffset,r,a),t.uniform1f(this.quadLocs.uParallaxX,l),t.uniform1f(this.quadLocs.uIsTable,1),t.uniform1f(this.quadLocs.uSpotPulse,e.spotPulse),t.uniform1f(this.quadLocs.uCharLit,e.charLit),t.uniform1f(this.quadLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texTableFg),t.uniform1i(this.quadLocs.uTex,0),t.drawArrays(t.TRIANGLES,0,6),t.useProgram(this.charProg),t.bindBuffer(t.ARRAY_BUFFER,this.gridBuf),t.enableVertexAttribArray(this.charLocs.aUv),t.vertexAttribPointer(this.charLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform1f(this.charLocs.uIsArmsPass,1),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texArmsFront),t.uniform1i(this.charLocs.uTexPrimary,0),t.drawArrays(t.TRIANGLES,0,this.gridVertexCount)}renderAmbientFx(e,t,n,s=1,r=1){if(!this.fxCtx||!this.fxCanvas)return;const a=this.fxCtx,o=this.fxCanvas.width,l=this.fxCanvas.height;if(a.clearRect(0,0,o,l),s<=.01)return;const h=s*(.62+.38*r),c=l*(.58-this.readingViewOffset*.7),d=a.createRadialGradient(o*.5,c,8,o*.5,c-l*.06,Math.min(o,l)*.42);d.addColorStop(0,`rgba(255, 206, 118, ${(.14*n*h).toFixed(3)})`),d.addColorStop(.55,`rgba(232, 168, 76, ${(.05*n*h).toFixed(3)})`),d.addColorStop(1,"rgba(255, 180, 80, 0)"),a.fillStyle=d,a.fillRect(0,l*.15,o,l*.75);const u=.55+.45*r;for(let p=0;p<this.particles.length;p++){const g=this.particles[p];if(g.x+=(g.vx*e+Math.sin(t*.8+g.phase)*22e-5)*u,g.y+=g.vy*e*u,g.y<.22||g.x<.16||g.x>.84){this.particles[p]=this.makeParticle(!1);continue}const _=Math.abs(g.x-.5)/.28,m=Math.max(0,1-_*_),f=(.4+.6*Math.sin(t*2.2+g.phase))*m*h,M=g.x*o,S=g.y*l,v=g.r*(window.devicePixelRatio||1);a.beginPath(),a.arc(M,S,v,0,Math.PI*2),a.fillStyle=`rgba(255, 224, 152, ${(g.alpha*f).toFixed(3)})`,a.fill()}}}function ad(i,e,t){const n=od(i,i.VERTEX_SHADER,e),s=od(i,i.FRAGMENT_SHADER,t);if(!n||!s)return null;const r=i.createProgram();return i.attachShader(r,n),i.attachShader(r,s),i.linkProgram(r),i.getProgramParameter(r,i.LINK_STATUS)?r:(console.warn("Program link error:",i.getProgramInfoLog(r)),null)}function od(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),i.getShaderParameter(n,i.COMPILE_STATUS)?n:(console.warn("Shader compile error:",i.getShaderInfoLog(n)),i.deleteShader(n),null)}const bx=""+new URL("loading_bookplate-sKqUt-Bm.webp",import.meta.url).href,Ex=""+new URL("loading_bookplate_christmas-DFjwiKN2.webp",import.meta.url).href,ld="christmas",Oa=Object.freeze({default:Object.freeze({id:"default",label:"星夜秘境（原版）",audio:Object.freeze({bgmUrl:"./assets/audio/bgm_default.mp3"}),ui:Object.freeze({loadingBookplateUrl:bx}),character:Object.freeze({bgAlcove:"./assets/character/bg_alcove.webp",bodyOpen:"./assets/character/soraya_body_open.webp",bodyClose:"./assets/character/soraya_body_close.webp",tableForeground:"./assets/character/table_foreground.webp",armsFront:"./assets/character/soraya_arms_front.webp"}),table3d:Object.freeze({desktopCloth:"./assets/cards/desktop_web.jpg",cardBack:"./assets/cards/card_back_web.jpg",sceneBgColor:"#070913",floorColor:"#080c18",rimLightColor:"#8ca6ff"}),webtoon:Object.freeze({firm_closeup:"./assets/webtoon/p03_firm_closeup.jpg",look_cards_solemn:"./assets/webtoon/p04_look_cards_solemn.jpg",silent_pause:"./assets/webtoon/p05_silent_pause.jpg",hesitant_side:"./assets/webtoon/p06_hesitant_side.jpg",reserved_over_shoulder:"./assets/webtoon/p07_reserved_over_shoulder.jpg",solemn_medium:"./assets/webtoon/p08_solemn_medium.jpg",empathetic_sigh:"./assets/webtoon/p09_empathetic_sigh.jpg",hand_touch_card:"./assets/webtoon/p10_hand_touch_card.jpg",insight_spark:"./assets/webtoon/p11_insight_spark.jpg",gentle_warm:"./assets/webtoon/p12_gentle_warm.jpg",lean_whisper:"./assets/webtoon/p13_lean_whisper.jpg",closing_peace:"./assets/webtoon/p14_closing_peace.jpg"})}),christmas:Object.freeze({id:"christmas",label:"冬至聖誕星光（Yuletide Mystique）",audio:Object.freeze({bgmUrl:"./assets/themes/christmas/audio/bgm_christmas.mp3"}),ui:Object.freeze({loadingBookplateUrl:Ex}),character:Object.freeze({bgAlcove:"./assets/themes/christmas/character/bg_alcove.webp",bodyOpen:"./assets/themes/christmas/character/soraya_body_open.webp",bodyClose:"./assets/themes/christmas/character/soraya_body_close.webp",tableForeground:"./assets/themes/christmas/character/table_foreground.webp",armsFront:"./assets/themes/christmas/character/soraya_arms_front.webp"}),table3d:Object.freeze({desktopCloth:"./assets/themes/christmas/cards/desktop_web.jpg",cardBack:"./assets/themes/christmas/cards/card_back_web.jpg",sceneBgColor:"#050907",floorColor:"#060d0a",rimLightColor:"#86bfa5"}),webtoon:Object.freeze({firm_closeup:"./assets/themes/christmas/webtoon/p03_firm_closeup.jpg",look_cards_solemn:"./assets/themes/christmas/webtoon/p04_look_cards_solemn.jpg",silent_pause:"./assets/themes/christmas/webtoon/p05_silent_pause.jpg",hesitant_side:"./assets/themes/christmas/webtoon/p06_hesitant_side.jpg",reserved_over_shoulder:"./assets/themes/christmas/webtoon/p07_reserved_over_shoulder.jpg",solemn_medium:"./assets/themes/christmas/webtoon/p08_solemn_medium.jpg",empathetic_sigh:"./assets/themes/christmas/webtoon/p09_empathetic_sigh.jpg",hand_touch_card:"./assets/themes/christmas/webtoon/p10_hand_touch_card.jpg",insight_spark:"./assets/themes/christmas/webtoon/p11_insight_spark.jpg",gentle_warm:"./assets/themes/christmas/webtoon/p12_gentle_warm.jpg",lean_whisper:"./assets/themes/christmas/webtoon/p13_lean_whisper.jpg",closing_peace:"./assets/themes/christmas/webtoon/p14_closing_peace.jpg"})})});function Tx(){var i;try{if(typeof window<"u"&&((i=window.location)!=null&&i.search)){const e=new URLSearchParams(window.location.search).get("theme");if(e&&Oa[e])return e}}catch{}return Oa[ld]?ld:"default"}let wx=Tx();function Ax(i){return Oa[i]||Oa.default}function Mc(){return Ax(wx)}function Cx(i=Mc()){if(typeof document>"u")return i;document.documentElement&&(document.documentElement.dataset.theme=i.id),document.body&&(document.body.dataset.theme=i.id);const e=document.querySelector("#webtoon-awakening-stage .unified-soraya-scene");if(e){const t=e.querySelector(".scene-bg-alcove"),n=e.querySelector(".soraya-eyes-closed"),s=e.querySelector(".soraya-eyes-open"),r=e.querySelector(".scene-table-fg"),a=e.querySelector(".scene-arms-front img");t&&(t.src=i.character.bgAlcove),n&&(n.src=i.character.bodyClose),s&&(s.src=i.character.bodyOpen),r&&(r.src=i.character.tableForeground),a&&(a.src=i.character.armsFront)}return i}function on(i,e){var n;const t=Mc();return((n=t==null?void 0:t.webtoon)==null?void 0:n[i])||e}const Et=Object.freeze({firm_closeup:{id:"firm_closeup",get img(){return on("firm_closeup","./assets/webtoon/p03_firm_closeup.jpg")},frameClass:"frame-cinematic",imgPos:"center 28%",primaryAlign:"align-right",bubbleVariant:"style-firm"},look_cards_solemn:{id:"look_cards_solemn",get img(){return on("look_cards_solemn","./assets/webtoon/p04_look_cards_solemn.jpg")},frameClass:"frame-standard",imgPos:"center center",primaryAlign:"align-left",bubbleVariant:""},silent_pause:{id:"silent_pause",get img(){return on("silent_pause","./assets/webtoon/p05_silent_pause.jpg")},frameClass:"frame-whisper-strip",imgPos:"center 32%",primaryAlign:"align-left",bubbleVariant:"style-whisper"},hesitant_side:{id:"hesitant_side",get img(){return on("hesitant_side","./assets/webtoon/p06_hesitant_side.jpg")},frameClass:"frame-standard",imgPos:"center 24%",primaryAlign:"align-left",bubbleVariant:""},reserved_over_shoulder:{id:"reserved_over_shoulder",get img(){return on("reserved_over_shoulder","./assets/webtoon/p07_reserved_over_shoulder.jpg")},frameClass:"frame-standard",imgPos:"center 22%",primaryAlign:"align-right",bubbleVariant:""},solemn_medium:{id:"solemn_medium",get img(){return on("solemn_medium","./assets/webtoon/p08_solemn_medium.jpg")},frameClass:"frame-standard",imgPos:"center 22%",primaryAlign:"align-left",bubbleVariant:""},empathetic_sigh:{id:"empathetic_sigh",get img(){return on("empathetic_sigh","./assets/webtoon/p09_empathetic_sigh.jpg")},frameClass:"frame-standard",imgPos:"center 22%",primaryAlign:"align-left",bubbleVariant:""},hand_touch_card:{id:"hand_touch_card",get img(){return on("hand_touch_card","./assets/webtoon/p10_hand_touch_card.jpg")},frameClass:"frame-cinematic",imgPos:"center center",primaryAlign:"align-right",bubbleVariant:""},insight_spark:{id:"insight_spark",get img(){return on("insight_spark","./assets/webtoon/p11_insight_spark.jpg")},frameClass:"frame-standard",imgPos:"center 20%",primaryAlign:"align-right",bubbleVariant:""},gentle_warm:{id:"gentle_warm",get img(){return on("gentle_warm","./assets/webtoon/p12_gentle_warm.jpg")},frameClass:"frame-standard",imgPos:"center 22%",primaryAlign:"align-left",bubbleVariant:""},lean_whisper:{id:"lean_whisper",get img(){return on("lean_whisper","./assets/webtoon/p13_lean_whisper.jpg")},frameClass:"frame-standard",imgPos:"center 24%",primaryAlign:"align-left",bubbleVariant:""},closing_peace:{id:"closing_peace",get img(){return on("closing_peace","./assets/webtoon/p14_closing_peace.jpg")},frameClass:"frame-wide-closing",imgPos:"center 28%",primaryAlign:"align-left",bubbleVariant:""}});function yu(){return Object.values(Et).map(i=>i.img)}Object.freeze(yu());function Rx(i){return i==="align-right"?"align-left":"align-right"}function br(i){return String(i||"").replace(/\\r\\n|\\n|\\r/g,`
`).replace(/\r\n?/g,`
`)}function Rs(i,e="gentle_warm"){const t=String(i||"");return t?/踩煞車|守住界線|紅線|不能忽略|風險|盲點|停止|不要再|警訊/.test(t)?"solemn_medium":/疲憊|內耗|委屈|壓力|辛苦|緊繃|心累|焦慮|硬撐/.test(t)?"empathetic_sigh":/逆位|受阻|暫緩|時機未|勉強|遲疑|急著|卡住/.test(t)?"hesitant_side":/保留|觀望|未明|顧慮|還沒準備好|距離|冷靜/.test(t)?"reserved_over_shoulder":/轉機|突破|好轉|明朗|機會|順流|打開|迎來/.test(t)?"insight_spark":/溫和|平靜|放鬆|安心|慢慢|照顧自己|踏實/.test(t)?"gentle_warm":e:e}function Rn(i,e,t,n=[]){const s=Et[i]?i:null;if(s&&s!==t&&!e.has(s))return e.add(s),s;for(const a of n)if(Et[a]&&a!==t&&!e.has(a))return e.add(a),a;if(s&&s!==t)return e.add(s),s;for(const a of n)if(Et[a]&&a!==t)return e.add(a),a;const r=Object.keys(Et).find(a=>a!==t)||"gentle_warm";return e.add(r),r}function ei(i,e="align-left",t=""){const n=br(i).replace(/\s*\n+\s*/g," ").trim();if(!n)return[];const s=Array.from(n);if(s.length<=62)return[{align:e,style:t,text:n}];const r=Math.floor(s.length*.5);let a=-1,o=1/0;for(let c=16;c<s.length-14;c++){const d=s[c];if(d==="。"||d==="！"||d==="？"||d==="；"){const u=Math.abs(c-r);u<o&&(o=u,a=c+1)}}if(a===-1){for(let c=20;c<s.length-16;c++)if(s[c]==="，"||s[c]==="、"){const d=Math.abs(c-r);d<o&&(o=d,a=c+1)}}if(a===-1)return[{align:e,style:t,text:n}];const l=s.slice(0,a).join("").trim(),h=s.slice(a).join("").trim();return h?[{align:e,style:t,text:l},{align:Rx(e),style:"second-beat",text:h}]:[{align:e,style:t,text:l}]}function bu(i,e,t=null){var o,l,h,c,d;if(!i)return null;const n=i.isCrossed?"橫置":i.isReversed?"逆位":"正位",s=(t==null?void 0:t.cardZhName)||((o=i.deckCard)==null?void 0:o.zhName)||"",r=(t==null?void 0:t.slotLabel)||((l=i.slot)==null?void 0:l.label)||`第 ${e+1} 張`,a=(t==null?void 0:t.keyPoint)||((h=i.slot)==null?void 0:h.hint)||"";return{slotIndex:e,slotLabel:r,cardName:`${s}（${n}）`,imageUrl:((c=i.deckCard)==null?void 0:c.imageUrl)||`./assets/cards/${((d=i.deckCard)==null?void 0:d.id)||"major_00_fool"}.jpg`,isReversed:!!i.isReversed,isCrossed:!!i.isCrossed,keyPoint:a}}function Px({readingResult:i=null,sections:e=[],drawnItems:t=[],isDailyDraw:n=!1}={}){const s=new Set;let r="";const a=[],o=({mood:T,fallbackPool:w,sectionTag:R,bubbles:b=[],cards:x=[],concerns:P=[],actions:B=[],isClosing:F=!1})=>{const G=Rn(T,s,r,w);r=G;const X=Et[G]||Et.gentle_warm;return a.push({mood:G,sectionTag:R,frameClass:X.frameClass,img:X.img,imgPos:X.imgPos,primaryAlign:X.primaryAlign,bubbleVariant:X.bubbleVariant,bubbles:b,cards:x,concerns:P,actions:B,isClosing:F}),G};if(!i||typeof i.directAnswer!="string"){const T="牌面訊息已經整理好了，往上滑動看看目前的提醒吧。",w=["solemn_medium","look_cards_solemn","gentle_warm","lean_whisper"];return(e||[]).forEach((R,b)=>{const x=w[b%w.length],P=Et[x];o({mood:x,fallbackPool:w,sectionTag:String(R.title||"索拉雅的提醒").replace(/^✦\s*/,""),bubbles:ei(R.body,P.primaryAlign)})}),{openingLine:T,panels:a}}const l=i.panelMoods||{},h=Array.isArray(i.cardReadings)?i.cardReadings:[],c=t.map((T,w)=>bu(T,w,h[w])).filter(Boolean),d=br(i.openingLine||"").trim()||(n?"今天這張牌的提醒很清楚，先放輕鬆，讓我來慢慢說給你聽。":"牌陣已經把脈絡攤開了。先深呼吸，讓我來慢慢說給你聽。"),u=l.directAnswerMood||(n?Rs(i.directAnswer,"firm_closeup"):"firm_closeup"),p=Rn(u,s,r,["firm_closeup","solemn_medium","gentle_warm"]);r=p;const g=Et[p];a.push({mood:p,sectionTag:n?"今日核心解答":"核心解答",frameClass:g.frameClass,img:g.img,imgPos:g.imgPos,bubbles:ei(i.directAnswer,g.primaryAlign,p==="firm_closeup"?"style-firm":""),cards:[],concerns:[],actions:[]});const _=br(i.spreadMessage||"").split(/\n{2,}/).map(T=>T.trim()).filter(Boolean);let m=[],f=[],M=[],S=[];if(c.length===1)m=[c[0]];else if(c.length<=4){const T=Math.ceil((c.length-1)/2);m=c.slice(0,T),f=c.slice(T,c.length-1),S=[c[c.length-1]]}else{const T=Math.ceil(c.length*.34),w=Math.ceil(c.length*.68);m=c.slice(0,T),f=c.slice(T,w),M=c.slice(w,c.length-1),S=[c[c.length-1]]}if(_.length>0){const T=Rn(l.situationMood||"look_cards_solemn",s,r,["look_cards_solemn","hand_touch_card","empathetic_sigh"]);r=T;const w=Et[T];a.push({mood:T,sectionTag:n?"牌面要素訊息":"牌陣揭露的現況",frameClass:w.frameClass,img:w.img,imgPos:w.imgPos,bubbles:ei(_[0],w.primaryAlign),cards:m,concerns:[],actions:[]})}if(_.length>1){const T=br(i.transitionWhisper||"").trim()||(!n&&c.length>=3?"……接著往下看，牌陣在這裡點出了整件事最關鍵的卡點。":"");T&&o({mood:"silent_pause",fallbackPool:["silent_pause","hand_touch_card"],sectionTag:"牌面轉折",bubbles:[{align:"",style:"style-whisper",text:T}]});const w=_.slice(1).join(" "),R=Rs(w,"hesitant_side"),b=Rn(l.tensionMood||R,s,r,["hesitant_side","reserved_over_shoulder","solemn_medium","empathetic_sigh"]);r=b;const x=Et[b];a.push({mood:b,sectionTag:"關鍵課題與卡點",frameClass:x.frameClass,img:x.img,imgPos:x.imgPos,bubbles:ei(w,x.primaryAlign),cards:f,concerns:[],actions:[]})}else f.length>0&&a.length>0&&(a[a.length-1].cards=[...a[a.length-1].cards,...f]);if(M.length>0){const T=M.slice(0,2).map(b=>`「${b.slotLabel}」的${b.cardName.replace(/（.*）/,"")}提醒著：${b.keyPoint}`).join("；"),w=Rn("hand_touch_card",s,r,["hand_touch_card","look_cards_solemn"]);r=w;const R=Et[w];a.push({mood:w,sectionTag:"深層牌位對照",frameClass:R.frameClass,img:R.img,imgPos:R.imgPos,bubbles:T?ei(T,R.primaryAlign):[],cards:M,concerns:[],actions:[]})}const v=Array.isArray(i.concernAnswers)?i.concernAnswers.filter(T=>T&&T.concern&&T.answer):[];if(!n&&v.length>0){const T=v.map(b=>b.answer).join(" "),w=Rn(Rs(T,"reserved_over_shoulder"),s,r,["reserved_over_shoulder","solemn_medium","empathetic_sigh","hand_touch_card"]);r=w;const R=Et[w];a.push({mood:w,sectionTag:"重點疑問直答",frameClass:R.frameClass,img:R.img,imgPos:R.imgPos,bubbles:[],cards:[],concerns:v,actions:[]})}if(i.futureDirection){const T=Rs(i.futureDirection,"insight_spark"),w=Rn(l.futureMood||T,s,r,["insight_spark","gentle_warm","reserved_over_shoulder"]);r=w;const R=Et[w];a.push({mood:w,sectionTag:n?"接下來的走向":"接下來的發展走向",frameClass:R.frameClass,img:R.img,imgPos:R.imgPos,bubbles:ei(i.futureDirection,R.primaryAlign),cards:S,concerns:[],actions:[]})}const C=Array.isArray(i.actionSteps)?i.actionSteps.filter(T=>T&&T.title&&T.detail):[];if(C.length>0){const T=Rn(l.adviceMood||"lean_whisper",s,r,["lean_whisper","gentle_warm"]);r=T;const w=Et[T];a.push({mood:T,sectionTag:n?"今日溫和提醒":"給你的具體建議",frameClass:w.frameClass,img:w.img,imgPos:w.imgPos,bubbles:[{align:w.primaryAlign,style:"",text:n?"最後把這份提醒收進心裡，今天照著這個步調走就會很踏實：":"最後，順著整組牌指出的方向，這幾步做法現在最能幫到你："}],cards:[],concerns:[],actions:C})}return o({mood:"closing_peace",fallbackPool:["closing_peace","gentle_warm"],sectionTag:"星光牌陣總結",bubbles:[{align:"align-left",style:"",text:"牌面的核心訊息都為你攤開了。如果心裡還有想確認的細節，可以直接在下方追問我，或點開「詳細結果」保存完整解說。"}],isClosing:!0}),{openingLine:d,panels:a}}function Lx({question:i,answer:e,mood:t=null,followUpIndex:n=1,lastUsedMood:s="closing_peace",drawnItems:r=[]}={}){const a=new Set([s]),o=br(e),l=o.split(/\n{2,}/).map(f=>f.trim()).filter(Boolean),h=[],c=o;r.forEach((f,M)=>{var v;const S=(v=f==null?void 0:f.deckCard)==null?void 0:v.zhName;S&&c.includes(S)&&h.length<2&&h.push(bu(f,M))});const d=(t&&Et[t]&&t!=="closing_peace"?t:null)||Rs(c,n%2===1?"look_cards_solemn":"gentle_warm"),u=Rn(d,a,s,["look_cards_solemn","firm_closeup","gentle_warm","reserved_over_shoulder","lean_whisper","insight_spark"]),p=Et[u];if(l.length<=1)return[{isFollowUp:!0,followUpQuestion:i,followUpIndex:n,mood:u,sectionTag:`延伸追問 ${n}`,frameClass:p.frameClass,img:p.img,imgPos:p.imgPos,bubbles:ei(c,p.primaryAlign),cards:h,concerns:[],actions:[]}];const g=Rs(l.slice(1).join(" "),"lean_whisper"),_=Rn(g,a,u,["lean_whisper","gentle_warm","insight_spark","solemn_medium"]),m=Et[_];return[{isFollowUp:!0,followUpQuestion:i,followUpIndex:n,mood:u,sectionTag:`延伸追問 ${n}`,frameClass:p.frameClass,img:p.img,imgPos:p.imgPos,bubbles:ei(l[0],p.primaryAlign),cards:h,concerns:[],actions:[]},{isFollowUp:!0,followUpQuestion:null,followUpIndex:n,mood:_,sectionTag:"追問指引",frameClass:m.frameClass,img:m.img,imgPos:m.imgPos,bubbles:ei(l.slice(1).join(" "),m.primaryAlign),cards:[],concerns:[],actions:[]}]}const oe=Object.freeze({LOADING:"1_LOADING",CLARIFY:"2_CLARIFY",MEDITATE:"3_MEDITATE",SHUFFLE:"4_SHUFFLE",DRAW:"5_DRAW",SINGLE_REVEAL:"6_SINGLE_REVEAL",FULL_READING:"7_FULL_READING"}),Yo=Object.freeze({[oe.LOADING]:{step:1,nameZh:"Loading",sceneMode:"SANCTUARY"},[oe.CLARIFY]:{step:2,nameZh:"釐清問題",sceneMode:"SANCTUARY"},[oe.MEDITATE]:{step:3,nameZh:"注入意念",sceneMode:"TABLE"},[oe.SHUFFLE]:{step:4,nameZh:"洗牌",sceneMode:"TABLE"},[oe.DRAW]:{step:5,nameZh:"抽牌",sceneMode:"TABLE"},[oe.SINGLE_REVEAL]:{step:6,nameZh:"抽牌單張展示",sceneMode:"TABLE"},[oe.FULL_READING]:{step:7,nameZh:"完整結果解析",sceneMode:"SANCTUARY"}});class Ix{constructor(e=null){this.stage=oe.LOADING,this.runId=1,this.onStageChange=e,this.timeouts=new Set,this.intervals=new Set}nextRun(){return this.clearTimers(),this.runId+=1,this.runId}isActiveRun(e){return e===this.runId}transitionTo(e){if(!Yo[e])throw new Error(`Unknown tarot flow stage: ${e}`);const t=this.stage;this.stage=e,document.body.dataset.stage=e;const n=e===oe.LOADING,s=e===oe.LOADING||e===oe.CLARIFY||e===oe.FULL_READING,r=e===oe.MEDITATE,a=e===oe.FULL_READING;document.body.classList.toggle("is-loading",n),document.body.classList.toggle("sanctuary-mode",s),document.body.classList.toggle("meditation-mode",r),document.body.classList.toggle("reading-view",a),e!==oe.SINGLE_REVEAL&&document.body.classList.remove("closeup-active"),e!==oe.CLARIFY&&e!==oe.FULL_READING&&document.body.classList.remove("soraya-contemplating"),typeof this.onStageChange=="function"&&t!==e&&this.onStageChange(e,t)}isSanctuaryScene(){var e;return((e=Yo[this.stage])==null?void 0:e.sceneMode)==="SANCTUARY"}isTableScene(){var e;return((e=Yo[this.stage])==null?void 0:e.sceneMode)==="TABLE"}setTimeout(e,t){const n=this.runId,s=window.setTimeout(()=>{this.timeouts.delete(s),this.runId===n&&e()},t);return this.timeouts.add(s),s}setInterval(e,t){const n=this.runId,s=window.setInterval(()=>{if(this.runId!==n){this.clearInterval(s);return}e()},t);return this.intervals.add(s),s}clearTimeout(e){e!=null&&(window.clearTimeout(e),this.timeouts.delete(e))}clearInterval(e){e!=null&&(window.clearInterval(e),this.intervals.delete(e))}clearTimers(){for(const e of this.timeouts)window.clearTimeout(e);this.timeouts.clear();for(const e of this.intervals)window.clearInterval(e);this.intervals.clear()}}const cd="SORAYA_AUDIO_MUTED_V1",Dx=3.4,hd={default:{droneRoot:146.83,droneFifth:220,droneOct:293.66,chimeNotes:[293.66,329.63,349.23,440,523.25,587.33,659.25],uprightChord:[293.66,440,587.33,659.25],reversedChord:[293.66,349.23,440,523.25],celestaTint:!1},christmas:{droneRoot:164.81,droneFifth:246.94,droneOct:329.63,chimeNotes:[329.63,369.99,392,493.88,587.33,659.25,739.99],uprightChord:[329.63,493.88,659.25,739.99],reversedChord:[329.63,392,493.88,587.33],celestaTint:!0}};function Ux(i=128){const e=new Float32Array(i),t=new Float32Array(i);for(let n=0;n<i;n++){const s=n/(i-1);e[n]=Math.sin(s*Math.PI*.5),t[n]=Math.cos(s*Math.PI*.5)}return{fadeIn:e,fadeOut:t}}const{fadeIn:Nx,fadeOut:Fx}=Ux(128);class Bx{constructor({theme:e=null}={}){var t;this.ctx=null,this.masterGain=null,this.bgmBusGain=null,this.bgmFilter=null,this.sfxBusGain=null,this.noiseBuffer=null,this.themeId=(e==null?void 0:e.id)||"default",this.bgmUrl=((t=e==null?void 0:e.audio)==null?void 0:t.bgmUrl)||"",this.muted=this._readInitialMuted(),this.unlocked=!1,this.hiddenMuted=!1,this.onMuteChange=null,this.bgmBufferCache=new Map,this.bgmLoadingUrl=null,this.activeBgmUrl="",this.activeBgmNodes=new Set,this.bgmLoopTimer=null,this.isBgmPlaying=!1,this.currentStage="1_LOADING",this.isSorayaThinking=!1,this.targetBgmGain=.3,this.targetBgmCutoff=12e3,this.shuffleNoiseNode=null,this.shuffleFilter=null,this.shuffleGain=null,this.lastRustleGrainAt=0,this.meditationNodes=null,this.isMeditationHolding=!1,this.lastCarouselTickAt=0,this.lastTypewriterAt=0,this.lastPanelRevealAt=0,this._bindUnlockAndVisibility()}_readInitialMuted(){var e;try{return((e=window.localStorage)==null?void 0:e.getItem(cd))==="1"}catch{return!1}}_saveMuted(e){var t;try{(t=window.localStorage)==null||t.setItem(cd,e?"1":"0")}catch{}}getScale(){return hd[this.themeId]||hd.default}isMuted(){return this.muted}setMuted(e){return this.muted=!!e,this._saveMuted(this.muted),this.muted||this.ensureUnlocked(),this._syncMasterVolume(),!this.muted&&this.unlocked&&this.bgmUrl&&!this.isBgmPlaying&&this._loadAndStartBgm(this.bgmUrl),typeof this.onMuteChange=="function"&&this.onMuteChange(this.muted),this.muted}toggleMute(){return this.setMuted(!this.muted)}_syncMasterVolume(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.muted||this.hiddenMuted?1e-5:1;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(n,e,.065)}_initContext(){if(this.ctx)return this.ctx;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;const t=new e;this.ctx=t;const n=t.createDynamicsCompressor();return n.threshold.value=-14,n.knee.value=18,n.ratio.value=3.5,n.attack.value=.006,n.release.value=.22,n.connect(t.destination),this.masterGain=t.createGain(),this.masterGain.gain.value=this.muted?1e-5:1,this.masterGain.connect(n),this.bgmFilter=t.createBiquadFilter(),this.bgmFilter.type="lowpass",this.bgmFilter.frequency.value=this.targetBgmCutoff,this.bgmFilter.Q.value=.55,this.bgmBusGain=t.createGain(),this.bgmBusGain.gain.value=this.targetBgmGain,this.bgmFilter.connect(this.bgmBusGain),this.bgmBusGain.connect(this.masterGain),this.sfxBusGain=t.createGain(),this.sfxBusGain.gain.value=.88,this.sfxBusGain.connect(this.masterGain),this.noiseBuffer=this._createVelvetNoiseBuffer(t,2.4),this._initContinuousShuffleBus(t),t}_createVelvetNoiseBuffer(e,t=2.4){const n=Math.floor(e.sampleRate*t),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let o=0,l=0,h=0;for(let c=0;c<n;c++){const d=Math.random()*2-1;o=.997*o+d*.029,l=.985*l+d*.032,h=.95*h+d*.048;const u=(o+l+h+d*.14)*1.85;a[c]=Math.max(-.98,Math.min(.98,u))}}return s}_initContinuousShuffleBus(e){if(!this.noiseBuffer)return;const t=e.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=540,n.Q.value=1.25;const s=e.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=-6;const r=e.createGain();r.gain.value=0,t.connect(n),n.connect(s),s.connect(r),r.connect(this.sfxBusGain),t.start(0),this.shuffleNoiseNode=t,this.shuffleFilter=n,this.shuffleGain=r}_bindUnlockAndVisibility(){if(typeof window>"u")return;const e=()=>{this.ensureUnlocked()},t=["pointerdown","touchstart","touchend","click","keydown"],n=()=>{for(const s of t)window.removeEventListener(s,e,!0)};this._removeUnlockListeners=n;for(const s of t)window.addEventListener(s,e,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.hiddenMuted=document.hidden,!document.hidden&&this.ctx&&this.ctx.state==="suspended"&&!this.muted&&this.ctx.resume().catch(()=>{}),this._syncMasterVolume()})}ensureUnlocked(){const e=this._initContext();if(!e)return!1;if(e.state==="suspended"){e.resume().catch(()=>{});try{const t=e.createBuffer(1,1,22050),n=e.createBufferSource();n.buffer=t,n.connect(e.destination),n.start(0)}catch{}}return!this.unlocked&&(e.state==="running"||!this.muted)&&(this.unlocked=!0,e.state==="running"&&this._removeUnlockListeners&&this._removeUnlockListeners()),!this.muted&&this.bgmUrl&&!this.isBgmPlaying&&this._loadAndStartBgm(this.bgmUrl),!0}setTheme(e){var n;if(!e)return;const t=this.bgmUrl;this.themeId=e.id||"default",this.bgmUrl=((n=e==null?void 0:e.audio)==null?void 0:n.bgmUrl)||"",this.unlocked&&!this.muted&&this.bgmUrl&&this.bgmUrl!==t&&this._loadAndStartBgm(this.bgmUrl)}setStageMix(e,{thinking:t=this.isSorayaThinking}={}){e&&(this.currentStage=e),this.isSorayaThinking=!!t;let n=.31,s=13500;switch(this.currentStage){case"1_LOADING":n=.26,s=6200;break;case"2_CLARIFY":n=this.isSorayaThinking?.27:.34,s=this.isSorayaThinking?3300:15e3;break;case"3_MEDITATE":n=.22,s=3100;break;case"4_SHUFFLE":n=.28,s=11500;break;case"5_DRAW":n=.3,s=13500;break;case"6_SINGLE_REVEAL":n=.24,s=4800;break;case"7_FULL_READING":n=this.isSorayaThinking?.26:.35,s=this.isSorayaThinking?3500:16500;break}if(this.targetBgmGain=n,this.targetBgmCutoff=s,this.ctx&&this.bgmBusGain&&this.bgmFilter){const r=this.ctx.currentTime;this.bgmBusGain.gain.cancelScheduledValues(r),this.bgmBusGain.gain.setTargetAtTime(n,r,.42),this.bgmFilter.frequency.cancelScheduledValues(r),this.bgmFilter.frequency.setTargetAtTime(s,r,.48)}this.currentStage!=="4_SHUFFLE"&&this.updateShuffleFriction(0,0),this.currentStage!=="3_MEDITATE"&&this.isMeditationHolding&&this.setMeditationHold(!1)}async _fetchAudioArrayBuffer(e){if(typeof window<"u"&&typeof window.__SORAYA_LOAD_MCP_ASSET__=="function")try{const n=String(e).replace(/^\.\//,"").replace(/^\/+/,""),s=await window.__SORAYA_LOAD_MCP_ASSET__(n);if(s&&s.startsWith("data:")){const r=s.indexOf(","),a=s.slice(r+1),o=atob(a),l=new Uint8Array(o.length);for(let h=0;h<o.length;h++)l[h]=o.charCodeAt(h);return l.buffer}}catch{}const t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status} loading BGM ${e}`);return await t.arrayBuffer()}async _loadAndStartBgm(e){const t=this._initContext();if(!(!t||!e)&&!(this.isBgmPlaying&&this.activeBgmUrl===e)&&this.bgmLoadingUrl!==e){this.bgmLoadingUrl=e;try{let n=this.bgmBufferCache.get(e);if(!n){const s=await this._fetchAudioArrayBuffer(e);n=await t.decodeAudioData(s.slice(0)),this.bgmBufferCache.set(e,n)}if(this.bgmUrl!==e)return;this._stopAllBgmNodes(1.4),this.activeBgmUrl=e,this.isBgmPlaying=!0,this._scheduleSeamlessBgmSegment(n,t.currentTime+.05,!0)}catch(n){console.warn("[SorayaSound] BGM load skipped:",(n==null?void 0:n.message)||n)}finally{this.bgmLoadingUrl===e&&(this.bgmLoadingUrl=null)}}}_stopAllBgmNodes(e=1.2){if(this.bgmLoopTimer&&(clearTimeout(this.bgmLoopTimer),this.bgmLoopTimer=null),this.isBgmPlaying=!1,!this.ctx)return;const t=this.ctx.currentTime;for(const n of this.activeBgmNodes)try{n.gainNode.gain.cancelScheduledValues(t),n.gainNode.gain.setTargetAtTime(1e-4,t,Math.max(.08,e*.28)),n.srcNode.stop(t+e+.1)}catch{}this.activeBgmNodes.clear()}_scheduleSeamlessBgmSegment(e,t,n=!1){if(!this.ctx||!this.isBgmPlaying||this.activeBgmUrl!==this.bgmUrl)return;const s=this.ctx,r=e.duration,a=Math.min(Dx,r*.25),o=s.createBufferSource();o.buffer=e;const l=s.createGain(),h=Math.max(s.currentTime,t);n?(l.gain.setValueAtTime(1e-4,h),l.gain.linearRampToValueAtTime(1,h+2.2)):(l.gain.setValueAtTime(0,h),l.gain.setValueCurveAtTime(Nx,h,a));const c=h+Math.max(.5,r-a);l.gain.setValueAtTime(1,c-.01),l.gain.setValueCurveAtTime(Fx,c,a),o.connect(l),l.connect(this.bgmFilter);const d={srcNode:o,gainNode:l};this.activeBgmNodes.add(d),o.onended=()=>{this.activeBgmNodes.delete(d)},o.start(h),o.stop(h+r+.05);const u=Math.max(250,(c-s.currentTime-.9)*1e3);this.bgmLoopTimer&&clearTimeout(this.bgmLoopTimer),this.bgmLoopTimer=setTimeout(()=>{this._scheduleSeamlessBgmSegment(e,c,!1)},u)}_canPlaySfx(){return this.muted||this.hiddenMuted||(this.ctx||this._initContext(),!this.ctx)?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0)}_triggerNoiseBurst({delay:e=0,duration:t=.09,attack:n=.008,freqStart:s=900,freqEnd:r=650,q:a=1.4,filterType:o="bandpass",gain:l=.12,pan:h=0}){if(!this._canPlaySfx()||!this.noiseBuffer)return;const c=this.ctx,d=c.currentTime+e,u=c.createBufferSource();u.buffer=this.noiseBuffer;const p=Math.max(.05,this.noiseBuffer.duration-t-.05),g=Math.random()*p,_=c.createBiquadFilter();_.type=o,_.Q.value=a,_.frequency.setValueAtTime(Math.max(40,s),d),Math.abs(r-s)>5&&_.frequency.exponentialRampToValueAtTime(Math.max(40,r),d+t);const m=c.createGain();if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(l,d+Math.min(n,t*.45)),m.gain.exponentialRampToValueAtTime(1e-4,d+t),u.connect(_),typeof c.createStereoPanner=="function"&&Math.abs(h)>.01){const f=c.createStereoPanner();f.pan.setValueAtTime(Math.max(-1,Math.min(1,h)),d),_.connect(f),f.connect(m)}else _.connect(m);m.connect(this.sfxBusGain),u.start(d,g,t+.02)}_triggerHarmonicTone({freq:e=440,delay:t=0,duration:n=1.4,attack:s=.014,gain:r=.08,pan:a=0,celesta:o=this.getScale().celestaTint}){if(!this._canPlaySfx())return;const l=this.ctx,h=l.currentTime+t,c=l.createGain();if(c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(r,h+s),c.gain.exponentialRampToValueAtTime(1e-4,h+n),typeof l.createStereoPanner=="function"&&Math.abs(a)>.01){const u=l.createStereoPanner();u.pan.setValueAtTime(Math.max(-1,Math.min(1,a)),h),c.connect(u),u.connect(this.sfxBusGain)}else c.connect(this.sfxBusGain);const d=o?[{mult:1,amp:.72,decay:1,type:"sine"},{mult:2,amp:.24,decay:.62,type:"sine"},{mult:3.004,amp:.09,decay:.34,type:"sine"}]:[{mult:1,amp:.76,decay:1,type:"triangle"},{mult:2.002,amp:.2,decay:.58,type:"sine"}];for(const u of d){const p=l.createOscillator(),g=l.createGain();p.type=u.type,p.frequency.setValueAtTime(e*u.mult,h),g.gain.setValueAtTime(u.amp,h),g.gain.exponentialRampToValueAtTime(.001,h+n*u.decay),p.connect(g),g.connect(c),p.start(h),p.stop(h+n+.03)}}playScatterDeck(){if(this._canPlaySfx())for(let e=0;e<7;e++){const t=e/6,n=(t*2-1)*.62;this._triggerNoiseBurst({delay:e*.032,duration:.14+Math.random()*.05,attack:.018,freqStart:1250-e*65,freqEnd:520,q:1.15,gain:.115*(1-t*.28),pan:n})}}updateShuffleFriction(e=0,t=0){if(!this.ctx||!this.shuffleGain||!this.shuffleFilter)return;const n=this.ctx.currentTime;if(this.muted||this.hiddenMuted||this.currentStage!=="4_SHUFFLE"||t<=0){this.shuffleGain.gain.setTargetAtTime(0,n,.045);return}const s=Math.min(1,e/4.2*Math.min(1,t/8)),r=s>.015?Math.min(.16,s*.165):0,a=380+s*820;this.shuffleGain.gain.setTargetAtTime(r,n,.035),this.shuffleFilter.frequency.setTargetAtTime(a,n,.04);const o=performance.now();s>.26&&o-this.lastRustleGrainAt>68+Math.random()*55&&(this.lastRustleGrainAt=o,this._triggerNoiseBurst({delay:0,duration:.036,attack:.004,freqStart:1400+Math.random()*650,freqEnd:820,q:2.2,gain:.035+s*.045,pan:(Math.random()-.5)*.7}))}playGatherDeck(){this._canPlaySfx()&&(this.updateShuffleFriction(0,0),this._triggerNoiseBurst({delay:0,duration:.36,attack:.1,freqStart:420,freqEnd:1080,q:1.1,gain:.11,pan:0}),this._triggerNoiseBurst({delay:.43,duration:.055,attack:.004,freqStart:320,freqEnd:140,q:.9,filterType:"lowpass",gain:.16,pan:0}))}playRibbonFanSweep(){if(!this._canPlaySfx())return;this._triggerNoiseBurst({delay:.02,duration:.18,attack:.03,freqStart:680,freqEnd:520,q:1.3,gain:.075,pan:-.42});for(let t=0;t<7;t++){const n=t/6;this._triggerNoiseBurst({delay:.21+n*.34,duration:.075,attack:.008,freqStart:1050+t*85,freqEnd:680+t*40,q:1.85,gain:.078+(t===3?.028:0),pan:-.58+n*1.16})}const e=this.getScale().chimeNotes;this._triggerHarmonicTone({freq:e[3],delay:.56,duration:1.25,attack:.04,gain:.042,pan:0})}playCarouselTick(e=1){if(!this._canPlaySfx())return;const t=performance.now();if(t-this.lastCarouselTickAt<38)return;this.lastCarouselTickAt=t;const n=Math.max(.5,Math.min(2.2,e));this._triggerNoiseBurst({delay:0,duration:.032,attack:.003,freqStart:(1320+Math.random()*160)*(.88+n*.14),freqEnd:740,q:2.6,gain:Math.min(.115,.058+n*.024),pan:(Math.random()-.5)*.16})}playCardDraw(){if(!this._canPlaySfx())return;const e=this.getScale().chimeNotes;this._triggerNoiseBurst({delay:0,duration:.14,attack:.012,freqStart:880,freqEnd:1560,q:1.5,gain:.11,pan:0}),this._triggerHarmonicTone({freq:e[0],delay:.02,duration:1.15,attack:.012,gain:.058,pan:-.12}),this._triggerHarmonicTone({freq:e[3],delay:.09,duration:1.45,attack:.015,gain:.064,pan:.12})}playDeckDismiss(){if(this._canPlaySfx())for(let e=0;e<4;e++)this._triggerNoiseBurst({delay:e*.055,duration:.24,attack:.04,freqStart:920-e*110,freqEnd:340,q:1.15,gain:.068,pan:(e%2===0?-1:1)*(.18+e*.1)})}setMeditationHold(e){const t=!!e;if(this.isMeditationHolding!==t)if(this.isMeditationHolding=t,t){if(!this._canPlaySfx())return;const n=this.ctx,s=n.currentTime,r=this.getScale();this._cleanupMeditationNodes(.15);const a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.setTargetAtTime(.095,s,.55),a.connect(this.sfxBusGain);const o=[r.droneRoot*2,r.droneRoot*2+1.4,r.droneFifth*2],l=[.48,.34,.24],h=o.map((c,d)=>{const u=n.createOscillator(),p=n.createGain();return u.type="sine",u.frequency.setValueAtTime(c,s),p.gain.value=l[d],u.connect(p),p.connect(a),u.start(s),u});this.meditationNodes={master:a,oscs:h}}else this._cleanupMeditationNodes(.85)}_cleanupMeditationNodes(e=.7){if(!this.meditationNodes||!this.ctx)return;const{master:t,oscs:n}=this.meditationNodes;this.meditationNodes=null;const s=this.ctx.currentTime;try{t.gain.cancelScheduledValues(s),t.gain.setTargetAtTime(1e-4,s,Math.max(.05,e*.28));for(const r of n)r.stop(s+e+.15)}catch{}}playMeditationBloom(){if(this.setMeditationHold(!1),!this._canPlaySfx())return;const e=this.getScale().chimeNotes;[e[0],e[2],e[3],e[5]].forEach((n,s)=>{this._triggerHarmonicTone({freq:n,delay:s*.085,duration:1.9,attack:.02,gain:.055,pan:-.3+s*.2})})}playSpotlightIntro(){if(!this._canPlaySfx())return;const e=this.getScale();this._triggerHarmonicTone({freq:e.droneRoot,delay:.02,duration:2.1,attack:.18,gain:.085,celesta:!1}),this._triggerHarmonicTone({freq:e.droneFifth*2,delay:.16,duration:1.8,attack:.12,gain:.042})}playCardPickup(){this._canPlaySfx()&&this._triggerNoiseBurst({delay:0,duration:.15,attack:.025,freqStart:560,freqEnd:1120,q:1.35,gain:.082})}playCardFlip(e=!1){if(!this._canPlaySfx())return;const t=this.getScale(),n=e?t.reversedChord:t.uprightChord;this._triggerNoiseBurst({delay:0,duration:.095,attack:.006,freqStart:1480,freqEnd:620,q:1.7,gain:.115}),n.forEach((s,r)=>{this._triggerHarmonicTone({freq:s,delay:.03+r*.055,duration:1.75-r*.12,attack:.016,gain:.048-r*.005,pan:(r-1.5)*.16})})}playTypewriterTick(){if(!this._canPlaySfx())return;const e=performance.now();e-this.lastTypewriterAt<84||(this.lastTypewriterAt=e,this._triggerNoiseBurst({delay:0,duration:.02,attack:.003,freqStart:820+Math.random()*130,freqEnd:510,q:2.4,gain:.018}))}playUiClick(e="gold"){if(!this._canPlaySfx())return;const t=this.getScale().chimeNotes;this._triggerNoiseBurst({delay:0,duration:.026,attack:.003,freqStart:1200,freqEnd:680,q:2,gain:.045}),e==="gold"&&this._triggerHarmonicTone({freq:t[3],delay:.005,duration:.52,attack:.006,gain:.034})}playBookToggle(e=!0){this._canPlaySfx()&&this._triggerNoiseBurst({delay:0,duration:.19,attack:.028,freqStart:e?640:980,freqEnd:e?1180:540,q:1.25,gain:.088,pan:e?.15:-.15})}playWebtoonPanelReveal(){if(!this._canPlaySfx())return;const e=performance.now();if(e-this.lastPanelRevealAt<340)return;this.lastPanelRevealAt=e;const n=this.getScale().chimeNotes[Math.floor(Math.random()*4)+1];this._triggerHarmonicTone({freq:n,delay:0,duration:.95,attack:.045,gain:.022,pan:(Math.random()-.5)*.25})}}const Ox=""+new URL("dialogue_oil_frame-BhYahPwx.webp",import.meta.url).href,kx=""+new URL("plaque_gold-BIgL_Tco.webp",import.meta.url).href,zx=""+new URL("plaque_dark-CQfGjkbr.webp",import.meta.url).href,Gx=""+new URL("oil_canvas_patch-BOMQKQbj.webp",import.meta.url).href,Gt=78,yc=Su(),Ni=Cx(Mc()),Ie=new Bx({theme:Ni}),ji=document.getElementById("btn-audio-toggle");function Eu(i){if(!ji)return;ji.classList.toggle("is-muted",!!i),ji.setAttribute("aria-pressed",i?"false":"true");const e=i?"開啟配樂與音效":"關閉配樂與音效";ji.setAttribute("aria-label",e),ji.setAttribute("title",e)}Eu(Ie.isMuted());Ie.onMuteChange=i=>Eu(i);ji&&ji.addEventListener("click",i=>{i.stopPropagation(),Ie.toggleMute()||Ie.playUiClick("gold")});if(yc){document.body.classList.add("debug-mode");const i=document.getElementById("debug-mode-badge");i&&i.classList.remove("hidden")}const Ws=document.getElementById("canvas-container"),Hx=document.getElementById("spread-title"),Zo=document.getElementById("question-sub"),Cn=document.getElementById("status-hint"),Ps=document.getElementById("slot-pills"),ro=document.getElementById("spotlight-vignette"),Vx=document.getElementById("closeup-card-banner"),Ht=new wv;Ht.background=new Ge(Ni.table3d.sceneBgColor);const Tn=new Wt(40,window.innerWidth/window.innerHeight,1.2,38),wn=new Tv({antialias:!0,powerPreference:"high-performance"});wn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));wn.setSize(window.innerWidth,window.innerHeight);wn.toneMapping=Nd;wn.toneMappingExposure=1.12;Ws.appendChild(wn.domElement);const Tu=new Ov("#cbd0f0",1.15);Ht.add(Tu);const bc=new fu("#ffe5b8",2.35);bc.position.set(2.2,11.5,3.8);Ht.add(bc);const Ec=new fu(Ni.table3d.rimLightColor,.9);Ec.position.set(-4.5,8,-5);Ht.add(Ec);const wu=new $t(56,56);wu.rotateX(-Math.PI/2);const Wx=new Br({color:Ni.table3d.floorColor,roughness:.95,metalness:.05}),Au=new _t(wu,Wx);Au.position.y=-.002;Ht.add(Au);const Xx=Gv(),Cu=new $t(1,1);Cu.rotateX(-Math.PI/2);const Ru={value:0},ka=new Br({map:Xx,roughness:.88,metalness:.08,transparent:!0});ka.onBeforeCompile=i=>{i.uniforms.uEdgeFeather=Ru,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uEdgeFeather;`).replace("#include <map_fragment>",`#include <map_fragment>
      if (uEdgeFeather > 0.001) {
        float fx = smoothstep(0.0, uEdgeFeather, vMapUv.x) * smoothstep(1.0, 1.0 - uEdgeFeather, vMapUv.x);
        diffuseColor.a *= fx;
      }`)};const Tc=new _t(Cu,ka);Tc.position.y=0;Ht.add(Tc);const Pu=new uu;let Wl=0,Xl=[];function za(){if(Wl++,Wl>=2){for(const i of Xl)i();Xl=[]}}function qx(){return Wl>=2?Promise.resolve():new Promise(i=>Xl.push(i))}Pu.load(Ni.table3d.desktopCloth,i=>{i.colorSpace=gt,i.anisotropy=4,ka.map=i,ka.needsUpdate=!0,za()},void 0,()=>za());const ti=new du({color:"#d8ab58",transparent:!0,opacity:.22}),$x=[new N(-1,.003,-1),new N(1,.003,-1),new N(1,.003,1),new N(-1,.003,1),new N(-1,.003,-1)],Yx=new hn().setFromPoints($x),Lu=new Rv(Yx,ti);Ht.add(Lu);const{colorTex:Iu}=zv(),Du=Wv(Gn,sn,gn,Ta),ql=new Br({map:Iu,metalness:.24,roughness:.38}),Uu=Du.clone(),$l=new Float32Array(Gt).fill(1),wc=new Pr($l,1);wc.setUsage(Nr);Uu.setAttribute("aCardAlpha",wc);const Ga=new Br({map:Iu,metalness:.24,roughness:.38,transparent:!0,depthWrite:!0});Ga.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aCardAlpha;
varying float vCardAlpha;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCardAlpha = aCardAlpha;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vCardAlpha;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCardAlpha;
if (diffuseColor.a < 0.006) discard;`)};Pu.load(Ni.table3d.cardBack,i=>{i.colorSpace=gt,i.anisotropy=4,ql.map=i,ql.needsUpdate=!0,Ga.map=i,Ga.needsUpdate=!0,za()},void 0,()=>za());const Lt=new mc(Uu,Ga,Gt);Lt.instanceMatrix.setUsage(Nr);Lt.frustumCulled=!1;Lt.renderOrder=2;Ht.add(Lt);const Zx=Hv(),Ac=new $t(Gn*1.24,sn*1.18);Ac.rotateX(-Math.PI/2);const Nu=new ri({map:Zx,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Fu=Ac.clone(),Yl=new Float32Array(Gt).fill(1),Cc=new Pr(Yl,1);Cc.setUsage(Nr);Fu.setAttribute("aShadowAlpha",Cc);const Bu=Nu.clone();Bu.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aShadowAlpha;
varying float vShadowAlpha;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShadowAlpha = aShadowAlpha;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vShadowAlpha;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vShadowAlpha;
if (diffuseColor.a < 0.004) discard;`)};const ai=new mc(Fu,Bu,Gt);ai.instanceMatrix.setUsage(Nr);ai.frustumCulled=!1;ai.renderOrder=1;Ht.add(ai);const K=new $v(Gt),ts=qv(Gt),ao=new $t(Gn*.92,sn*.94);ao.rotateX(-Math.PI/2);ao.translate(0,gn*.5+25e-5,0);const Lr=new Float32Array(Gt*2);function jx(){for(let i=0;i<Gt;i++){const e=K.cards[i].deckId;Lr[i*2]=e%ts.cols,Lr[i*2+1]=Math.floor(e/ts.cols)}}jx();const Ou=new Pr(Lr,2);ao.setAttribute("aCell",Ou);const Kx=new zn({uniforms:{uAtlas:{value:ts.tex},uGrid:{value:new Ve(ts.cols,ts.rows)}},vertexShader:`
    attribute vec2 aCell;
    uniform vec2 uGrid;
    varying vec2 vUv;
    void main() {
      vUv = vec2(
        (uv.x + aCell.x) / uGrid.x,
        1.0 - ((1.0 - uv.y) + aCell.y) / uGrid.y
      );
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D uAtlas;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(uAtlas, vUv);
      if (c.a < 0.06) discard;
      gl_FragColor = c;
    }
  `,transparent:!0,depthTest:!0,depthWrite:!1}),en=new mc(ao,Kx,Gt);en.instanceMatrix.setUsage(Nr);en.frustumCulled=!1;en.renderOrder=3;en.visible=!1;Ht.add(en);const Qx=Vv(),ku=new $t(Gn*1.24,sn*1.16);ku.rotateX(-Math.PI/2);const zu=new ri({map:Qx,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),Sn=new _t(ku,zu);Sn.renderOrder=12;Sn.visible=!1;Ht.add(Sn);const Gu=Xv(),Hu=new $t(3.5,3.8);Hu.rotateX(-Math.PI/2);const es=new ri({map:Gu,color:new Ge("#d8ccf2"),transparent:!0,opacity:0,blending:tl,depthTest:!0,depthWrite:!1}),Mn=new _t(Hu,es);Mn.position.set(0,.0026,0);Mn.renderOrder=1;Mn.visible=!1;Ht.add(Mn);const He=new fx({scene:Ht,camera:Tn,cardGeo:Du,backMat:ql,shadowGeo:Ac,shadowMat:Nu,spotlightPoolTex:Gu,lights:{ambientLight:Tu,mainSpot:bc,rimLight:Ec},closeupBannerEl:Vx,onStateChange:i=>{i.stage==="INTRO_DIM"&&(K.setMode("REVEAL"),ro.classList.add("active")),cn()},onSoundEvent:(i,e)=>{i==="spotlight_intro"?Ie.playSpotlightIntro():i==="card_pickup"?Ie.playCardPickup():i==="card_flip"?Ie.playCardFlip(!!(e!=null&&e.isReversed)):i==="card_putdown"&&Ie.playUiClick("soft")}}),dd=[],Jx=new gc(.93,1,48);Jx.rotateX(-Math.PI/2);const eS=new to(1,48);eS.rotateX(-Math.PI/2);const tS=new to(.075,24);tS.rotateX(-Math.PI/2);const Ha=new kv,Vu=new Mi(new N(0,1,0),0),Er=new Ve,jo=new N;function qi(i,e){return Er.set(i,e),Ha.setFromCamera(Er,Tn),Ha.ray.intersectPlane(Vu,new N)}function Ls(i,e){const t=wn.domElement.getBoundingClientRect();return Er.x=(i-t.left)/t.width*2-1,Er.y=-((e-t.top)/t.height)*2+1,Ha.setFromCamera(Er,Tn),Ha.ray.intersectPlane(Vu,jo)?{x:jo.x,z:jo.z}:null}let ud=6,Wu=5.5,Xu=13.5,Zl=1,Xs=0;function Ii(i){const e=Math.max(0,Math.min(1,i));Xs=e;const t=Zl<.85?.65:Zl<1.25?.59:.54,n=Xu*(1+(t-1)*e),s=7+(13.5-7)*e,r=Yd.degToRad(s),a=.2*e,o=-.14*e,l=a+Math.cos(r)*n,h=o+Math.sin(r)*n;Tn.position.set(0,l,h),Tn.lookAt(0,a,o),Tn.updateMatrixWorld(),K.setCameraPose(l,h)}function Rc(){const i=Math.max(1,Ws.clientWidth||window.innerWidth),e=Math.max(1,Ws.clientHeight||window.innerHeight),t=document.querySelector("#hud-top .title-badge"),n=Xs;let s=null;if(t){const g=t.getBoundingClientRect(),_=Math.max(10,g.top),f=(Ps?Ps.classList.contains("hidden"):!1)?28:0,M=K.mode!=="FANNED"&&i<520?18:0;s=Math.min(e*.38,_+Math.max(74,g.height+f+M)+18)}const r=Math.max(e*.6,e-138);Ii(0);let a=null;if(s!==null){const g=Ls(i*.5,s);g&&(a=g.z)}const o=Ls(i*.5,r),l=o?o.z:null;K.setFannedVerticalLimits(a,l),Ii(1);const h=qi(1,0),c=h?Math.abs(h.x):null;let d=null;if(s!==null){const g=Ls(i*.5,s);g&&(d=g.z)}const u=Ls(i*.5,r),p=u?u.z:null;K.setZoomedDrawViewport({screenHalfX:c,topEdgeZ:d,botEdgeZ:p}),Ii(n)}function Ir(){const i=Math.max(1,Ws.clientWidth||window.innerWidth),e=Math.max(1,Ws.clientHeight||window.innerHeight),t=i/e,n=Xs;Tn.aspect=t,Tn.updateProjectionMatrix();const s=Yd.degToRad(Tn.fov),r=t<.82?5.6:t<1.18?6.8:8.4,o=(t<.82?10.3:t<1.18?9.6:9)/(2*Math.tan(s/2)),l=r/(2*Math.tan(s/2)*t);Xu=Math.max(9.2,o,l),Zl=t,Ii(0);const c=qi(1,0),d=qi(0,1),u=qi(0,-1),p=c?Math.abs(c.x)*2.06:12,g=d&&u?(Math.abs(d.z)+Math.abs(u.z))*1.04:14,_=g*1.06,m=t>.88?Math.min(p,Math.max(10.6,_)):p;Ru.value=p>m+.25?.055:0,Tc.scale.set(m,1,g);const f=qi(.94,0),M=qi(0,.76),S=qi(0,-.78),v=f?Math.abs(f.x):2.8,C=Math.max(2.6,m*.455),T=Math.min(v,C,4.95),w=M&&S?Math.min(Math.abs(M.z),Math.abs(S.z)):3.6;ud=d?Math.abs(d.z):6,Wu=u?Math.abs(u.z):5.5,K.setBounds(T,w),Rc(),He.setViewportBounds(T,w,ud);const R=K.bounds.halfX+Gn*.52,b=K.bounds.halfZ+sn*.52;Lu.scale.set(R,1,b),Ii(n),wn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),wn.setSize(i,e)}window.addEventListener("resize",Ir);typeof ResizeObserver<"u"&&new ResizeObserver(()=>Ir()).observe(Ws);Ir();const Xt=wn.domElement,jn=document.getElementById("btn-secondary"),Jt=document.getElementById("btn-primary"),nS=document.getElementById("sanctuary-screen"),iS=document.getElementById("soraya-stage-canvas"),sS=document.getElementById("soraya-fx-canvas"),jl=document.getElementById("soraya-status-dot"),ns=document.getElementById("consult-panel"),kt=document.getElementById("consult-messages"),Va=document.getElementById("consult-form"),Tt=document.getElementById("consult-input"),Wa=document.getElementById("consult-send-btn"),Pc=document.getElementById("consult-ready-bar"),Xa=document.getElementById("btn-open-history"),rS=document.getElementById("btn-skip-consult"),fd=document.getElementById("btn-supplement-consult"),aS=document.getElementById("btn-enter-table"),li=document.getElementById("meditation-layer"),Dt=document.getElementById("meditation-aura-canvas"),qs=Dt?Dt.getContext("2d"):null,pd=document.getElementById("meditation-main-text"),md=document.getElementById("meditation-sub-text"),gd=document.getElementById("meditation-bottom-hint");function Lc(){if(!Dt)return;const i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),t=340/Math.min(i,e),n=Math.max(240,Math.round(i*t)),s=Math.max(240,Math.round(e*t));(Dt.width!==n||Dt.height!==s)&&(Dt.width=n,Dt.height=s)}Lc();window.addEventListener("resize",Lc);const mt=document.getElementById("webtoon-reading-theater"),Qn=document.getElementById("webtoon-awakening-stage"),_d=document.getElementById("reading-spread-name"),vd=document.getElementById("webtoon-question-text"),Ki=document.getElementById("webtoon-opening-bubble"),xd=document.getElementById("webtoon-thinking-whisper"),wi=document.getElementById("webtoon-swipe-cue"),_n=document.getElementById("webtoon-strip"),Pn=document.getElementById("webtoon-followup-stream"),qa=document.getElementById("webtoon-bottom-dock"),Tr=document.getElementById("reading-followup-wrap"),wr=document.getElementById("reading-followup-form"),Ei=document.getElementById("reading-followup-input"),Sd=document.getElementById("reading-followup-send"),Ko=document.getElementById("reading-followup-done");document.getElementById("reading-footer");const Md=document.getElementById("btn-detail-result"),oS=document.getElementById("btn-new-consultation"),qt=document.getElementById("detail-book-modal"),Vi=document.getElementById("detail-book-scroll"),Ai=document.getElementById("detail-book-body"),$a=document.getElementById("detail-book-footer"),tn=document.getElementById("btn-copy-detail-book"),$s=document.getElementById("btn-close-detail-book"),Jn=document.getElementById("stage-black-curtain"),St=new yx({stageEl:nS,stageCanvas:iS,fxCanvas:sS,characterAssets:Ni.character});window.visualViewport&&window.visualViewport.addEventListener("resize",()=>St.resize());const J=new Ix(i=>{Ie.setStageMix(i,{thinking:document.body.classList.contains("soraya-contemplating")})}),qu=2,$u="SORAYA_READING_HISTORY_V1",Yu=20;let ze=null,zt="",Yt=null,On=[],Ci=!1,Ya=!1,Ys=!1,Zs=!1,ci=[],bn=null,In=[],Ri=!1,Za=null,sr=null,Or="live-detail",Bn=null,Ti=null,ja=-1;function js(){var i;try{const e=(i=window.localStorage)==null?void 0:i.getItem($u);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function Ic(i){var e;try{const t=Array.isArray(i)?i.slice(0,Yu):[];(e=window.localStorage)==null||e.setItem($u,JSON.stringify(t))}catch{}}function Dc(){if(!Xa)return;const i=js().length;Xa.textContent=i>0?`過往紀錄 (${i})`:"過往紀錄"}function Zu(i){try{const e=new Date(i);if(Number.isNaN(e.getTime()))return"";const t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}/${n} ${s}:${r}`}catch{return""}}function lS(){if(!He.drawnItems||He.drawnItems.length===0||!bn&&(!ci||ci.length===0))return null;const i=`hist_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,e={id:i,createdAt:new Date().toISOString(),spreadId:(ze==null?void 0:ze.id)||"",spreadName:(ze==null?void 0:ze.name)||"牌陣解讀",question:zt||"",drawnCards:He.drawnItems.map((n,s)=>({slotIndex:s,slotLabel:n.slot.label,slotHint:n.slot.hint,cardId:n.deckCard.id,cardEnName:n.deckCard.enName,cardZhName:n.deckCard.zhName,imageUrl:n.deckCard.imageUrl,isReversed:!!n.isReversed,isCrossed:!!n.isCrossed})),readingResult:bn||null,sections:ci||[],followUps:[]},t=js();return t.unshift(e),Ic(t),Dc(),i}function cS(i,e){if(!i)return;const t=js(),n=t.findIndex(s=>s.id===i);n!==-1&&(t[n].followUps=e.map(s=>({question:s.question,answer:s.answer})),Ic(t))}function hS(i){const e=js().filter(t=>t.id!==i);Ic(e),Dc()}function oo(){Ti=null,ja=-1}let yd=!1;function ju(){if(!yd){yd=!0;for(const i of yu()){const e=new Image;e.decoding="async",e.src=i}}}function Uc(){if(ju(),!ze||!He.drawnItems||He.drawnItems.length===0)return null;if(Ti&&ja===J.runId)return Ti;ja=J.runId;const e=Mu({drawBrief:Yt,crystallizedQuestion:zt,spread:ze,drawnItems:He.drawnItems.slice(),chatHistory:On.slice()});return e.catch(()=>{Ti===e&&(Ti=null)}),Ti=e,e}mt&&mt.addEventListener("scroll",()=>{wi&&wi.classList.toggle("scrolled-away",mt.scrollTop>36)},{passive:!0});function Ca(i,e){return new Promise(t=>{J.setTimeout(()=>{t(J.isActiveRun(i))},e)})}function Nc(){document.body.classList.remove("stage7-black-seed"),Jn&&Jn.classList.remove("active","instant-release")}let yi=0,Ra=0,Ku=1.6,ut="NONE",ni=0,Kl=new Array(Gt).fill(null);function dS(){Ie.playDeckDismiss();const i=K.activeCount,e=Math.max(1.5,K.visibleHalfX||K.bounds.halfX||3),t=Wu+sn*2.15+1.35;let n=.72;for(let s=0;s<Gt;s++){const r=K.cards[s],a=r.renderScale??1,o=r.cardAlpha??1;if(s>=i||r.isDrawn||a<=.015||o<=.01){Kl[s]=null;continue}const h=Math.min(1,Math.abs(r.x)/e)*.22+Math.random()*.035,c=Math.max(3.8,t-r.z)+Math.random()*.55,d=.72+Math.max(0,c-3.8)*.045+Math.random()*.04,u=r.x*.14+(Math.random()-.5)*.34,p=(Math.random()-.5)*.12,g=r.x*.035+(Math.random()-.5)*.2;Kl[s]={delay:h,duration:d,dx:u,dz:c,swayAmp:p,spinYaw:g},h+d>n&&(n=h+d)}Ra=0,Ku=n}let It="INACTIVE",rs=null,Bt=0,as=0,Ar=0,Pa=!1,Ka=0,os={x:.5,y:.52};const uS=Array.from({length:14},(i,e)=>({angle:e/14*Math.PI*2,dist:.08+e%5*.055,speed:.16+e%4*.045,size:7+e%3*5,hueIdx:e%4,phase:e*1.17})),Qo=[[255,182,214],[255,204,178],[252,232,176],[164,236,222],[174,214,255],[216,182,255]];function bd(i){const e=Qo.length,t=(i%1+1)%1*e,n=Math.floor(t)%e,s=(n+1)%e,r=t-Math.floor(t),a=r*r*(3-2*r),o=Qo[n],l=Qo[s],h=Math.round(o[0]+(l[0]-o[0])*a),c=Math.round(o[1]+(l[1]-o[1])*a),d=Math.round(o[2]+(l[2]-o[2])*a);return`${h}, ${c}, ${d}`}function fS(i){Lc(),It="WAITING_HOLD",rs=null,Bt=0,as=0,Ar=0,Pa=!1,Ka=0,os={x:.5,y:.5},document.body.classList.add("meditation-mode"),li&&li.classList.remove("hidden","dissipating","is-holding","prompt-faded"),pd&&(pd.textContent="輕按牌組，在心中默念三次你想問的事"),md&&(md.textContent=i?`「${i}」`:"靜下心來，想著此刻最想尋求指引的事"),gd&&(gd.textContent="長按牌背注入心念，默念完鬆開手指即可"),qs&&Dt&&qs.clearRect(0,0,Dt.width,Dt.height),Mn.visible=!0,es.opacity=.05}function lo(){Ie.setMeditationHold(!1),It="INACTIVE",rs=null,Bt=0,as=0,Ar=0,document.body.classList.remove("meditation-mode"),li&&(li.classList.add("hidden"),li.classList.remove("dissipating","is-holding","prompt-faded")),qs&&Dt&&qs.clearRect(0,0,Dt.width,Dt.height),Mn.visible=!1,es.opacity=0}function ua(i){if(!qs||!Dt)return;const e=qs,t=Dt.width,n=Dt.height;e.clearRect(0,0,t,n),Ka+=i;const s=Ka,r=.75+.25*(.5-.5*Math.cos(s*1.48)),a=.78+.22*(.5-.5*Math.cos(s*1.48-.9));if(Bt<=.003){It==="WAITING_HOLD"?(Mn.visible=!0,es.color.setRGB(.95,.84,.76),es.opacity=.045+.035*r,Mn.scale.setScalar(.86+.04*r)):Mn.visible=!1;return}const o=Bt,l=t*(.5+(os.x-.5)*.08),h=n*(.5+(os.y-.5)*.08),c=Math.hypot(t*.5,n*.5)*1.16;e.globalCompositeOperation="lighter";const d=[{x:l+Math.cos(s*.34)*t*.12,y:h+Math.sin(s*.29)*n*.09,r:c*(.46+.04*r),rgb:"255, 184, 214",peak:.115*o*r},{x:l+Math.cos(s*.3+2.09)*t*.13,y:h+Math.sin(s*.27+2.09)*n*.1,r:c*(.45+.04*a),rgb:"212, 182, 255",peak:.11*o*a},{x:l+Math.cos(-s*.26+4.18)*t*.12,y:h+Math.sin(-s*.31+4.18)*n*.09,r:c*(.44+.04*r),rgb:"166, 234, 224",peak:.1*o*r},{x:l,y:h,r:c*(.26+.035*a),rgb:"255, 214, 186",peak:.125*o*a}];for(const M of d){const S=e.createRadialGradient(M.x,M.y,0,M.x,M.y,M.r);S.addColorStop(0,`rgba(${M.rgb}, ${M.peak.toFixed(4)})`),S.addColorStop(.48,`rgba(${M.rgb}, ${(M.peak*.48).toFixed(4)})`),S.addColorStop(.82,`rgba(${M.rgb}, ${(M.peak*.14).toFixed(4)})`),S.addColorStop(1,`rgba(${M.rgb}, 0)`),e.fillStyle=S,e.fillRect(0,0,t,n)}const u=5,p=3.8;for(let M=0;M<u;M++){const S=(s/p+M/u)%1,v=Math.pow(S,.86),C=c*(.03+.94*v),T=c*(.068+.062*S),w=Math.max(0,C-T),R=C+T,b=Math.sin(S*Math.PI)*Math.pow(1-S,.36),x=.155*o*b*(.86+.14*r);if(x<=.002)continue;const P=bd(s*.09+M*.21),B=bd(s*.09+M*.21+.15),F=e.createRadialGradient(l,h,w,l,h,R);F.addColorStop(0,`rgba(${P}, 0)`),F.addColorStop(.34,`rgba(${P}, ${(x*.54).toFixed(4)})`),F.addColorStop(.55,`rgba(${B}, ${x.toFixed(4)})`),F.addColorStop(.78,`rgba(${B}, ${(x*.38).toFixed(4)})`),F.addColorStop(1,`rgba(${B}, 0)`),e.fillStyle=F,e.fillRect(0,0,t,n)}const g=["255, 192, 220","218, 190, 255","174, 236, 226","255, 216, 186"];for(const M of uS){const S=(s*.18+M.phase*.23)%1,v=M.angle+s*M.speed*.45,C=c*(.06+.56*S),T=l+Math.cos(v)*C,w=h+Math.sin(v)*C,R=Math.sin(S*Math.PI),b=.1*o*r*R,x=e.createRadialGradient(T,w,0,T,w,M.size);x.addColorStop(0,`rgba(${g[M.hueIdx]}, ${b.toFixed(4)})`),x.addColorStop(1,`rgba(${g[M.hueIdx]}, 0)`),e.fillStyle=x,e.beginPath(),e.arc(T,w,M.size,0,Math.PI*2),e.fill()}Mn.visible=!0;const _=.5+.5*Math.sin(s*.82),m=.5+.5*Math.sin(s*.82+2.1);es.color.setRGB(.88+.1*_,.76+.14*m,.92-.06*_);const f=.5+.5*Math.sin(s/p*Math.PI*2*u);es.opacity=(.07+.19*o)*r*(.9+.1*f),Mn.scale.setScalar(.96+.18*o*r)}function Te(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ls(){kt.scrollTop=kt.scrollHeight}function Dr(i,e=!1){St.setState(i);const t=!!(i==="THINKING"&&e);document.body.classList.toggle("soraya-contemplating",t),Ie.setStageMix(J.stage,{thinking:t}),J.stage!==oe.FULL_READING&&(t?St.setStageLighting({charLit:.95,bgLit:.44}):St.setStageLighting({charLit:1,bgLit:1})),i==="THINKING"?jl.classList.add("thinking"):jl.classList.remove("thinking")}function pS(i){const e=document.createElement("div");e.className="chat-bubble user",e.textContent=i,kt.appendChild(e),ls()}function mS(i,e){if(!i)return null;const t=document.createElement("div");return t.className="soraya-thinking-hint",t.textContent="思考中…",i.appendChild(t),typeof e=="function"&&e(),t}async function gS(i,e){if(!i||!i.parentNode)return!0;i.classList.add("fade-out");const t=await Ca(e,340);return i.parentNode&&i.parentNode.removeChild(i),t}function _S(i,e,{lockBubbleWidth:t=!1}={}){const n=String(e||"").replace(/\\r\\n|\\n|\\r/g,`
`).replace(/\r\n?/g,`
`).split(/\n{2,}/).map(a=>a.trim()).filter(Boolean);if(n.length===0)return[];const s=document.createElement("div");if(s.style.cssText="visibility:hidden;pointer-events:none;white-space:pre-wrap;word-break:break-word;padding-right:6px;",i.appendChild(s),t){s.textContent=n.join(`
`);const a=Math.ceil(i.getBoundingClientRect().width);a>24&&(i.style.width=`${a}px`)}const r=[];for(const a of n){const o=a.split(`
`),l=[];for(const h of o){if(!h)continue;s.textContent=h;const c=s.firstChild;if(!c)continue;const d=Array.from(h);if(s.getBoundingClientRect().width<=4){for(let f=0;f<d.length;f+=20)l.push(d.slice(f,f+20).join(""));continue}const p=document.createRange();let g=0,_="",m=null;for(let f=0;f<d.length;f++){const M=d[f],S=g+M.length;p.setStart(c,g),p.setEnd(c,S);const v=p.getClientRects(),C=v.length>0?v[v.length-1]:null;g=S,C&&C.height>0?m===null?(m=C.top,_=M):C.top-m>5?(_&&l.push(_),m=C.top,_=M):_+=M:_+=M}_&&l.push(_)}l.length>0&&r.push(l)}return s.parentNode&&s.parentNode.removeChild(s),r}function vS(i,e,{lockBubbleWidth:t=!1,baseLineMs:n=220,msPerChar:s=20,minLineMs:r=420,maxLineMs:a=780,overlapRatio:o=.84,paraPauseMs:l=500,shouldContinue:h=()=>!0,onLineReveal:c=null}={}){return new Promise(d=>{const u=_S(i,e,{lockBubbleWidth:t});if(u.length===0){d(!0);return}const p=[];let g=0;for(let f=0;f<u.length;f++){f>0&&p.push({isGap:!0,startMs:g,durMs:0,spawned:!1,done:!1});const M=u[f];for(let S=0;S<M.length;S++){const v=M[S],C=Array.from(v).length,T=Math.max(r,Math.min(a,n+C*s));p.push({isGap:!1,text:v,startMs:g,durMs:T,el:null,spawned:!1,done:!1}),S<M.length-1?g+=T*o:g+=T+(f<u.length-1?l:0)}}const _=performance.now();function m(f){if(!h()){d(!1);return}const M=f-_;let S=!0,v=!1,C=!1;for(let T=0;T<p.length;T++){const w=p[T];if(w.done)continue;if(M<w.startMs){S=!1;continue}if(!w.spawned){if(w.spawned=!0,w.isGap){const F=document.createElement("div");F.className="soraya-para-gap",i.appendChild(F),w.done=!0,v=!0;continue}const B=document.createElement("span");B.className="soraya-reveal-line",B.textContent=w.text,i.appendChild(B),w.el=B,v=!0}const R=Math.min(1,(M-w.startMs)/Math.max(1,w.durMs));!w.isGap&&R>.02&&R<.96&&(C=!0);const x=`${((1-(.35*Math.sin(R*Math.PI*.5)+.65*(.5-.5*Math.cos(R*Math.PI))))*100).toFixed(2)}% 0%`,P=R<.14?(R/.14).toFixed(3):"1";w.el&&(w.el.style.opacity=P,w.el.style.webkitMaskPosition=x,w.el.style.maskPosition=x),R>=1?(w.done=!0,w.el&&(w.el.classList.add("done"),w.el.style.webkitMaskPosition="",w.el.style.maskPosition="")):S=!1}C&&Ie.playTypewriterTick(),v&&typeof c=="function"&&c(),S?(typeof c=="function"&&c(),d(!0)):requestAnimationFrame(m)}requestAnimationFrame(m)})}let Ed=0;function Ql(i,e){const t=++Ed,n=J.runId,s=document.createElement("div");s.className="chat-bubble assistant",kt.appendChild(s),ls(),Dr("SPEAKING",!1),vS(s,i,{lockBubbleWidth:!0,baseLineMs:230,msPerChar:20,minLineMs:430,maxLineMs:800,overlapRatio:.84,paraPauseMs:500,shouldContinue:()=>t===Ed&&J.isActiveRun(n),onLineReveal:ls}).then(r=>{r&&(Dr("IDLE",!1),typeof e=="function"&&e())})}function Fc({playGreeting:i=!0,keepLoadingStage:e=!1}={}){J.nextRun(),Nc(),lo(),co(),zt="",Yt=null,Ys=!1,Zs=!1,oo(),ci=[],bn=null,In=[],Ri=!1,Za=null,sr=null,On=[],Ci=!1,Ya=!1,ro.classList.remove("active"),ns.classList.remove("hidden"),Oc(),Tr&&Tr.classList.add("hidden"),Va.classList.remove("hidden"),Pc.classList.add("hidden"),Tt.value="",Tt.placeholder="說說你心裡想問的事…",Tt.disabled=!1,Wa.disabled=!1,kt.innerHTML="",Dc(),e?(ns.classList.add("intro-hidden"),Dr("THINKING",!1),St.prepareDarkClosedEyes()):(ns.classList.remove("intro-hidden"),Dr("IDLE",!1),St.setStageLighting({charLit:1,bgLit:1,immediate:!0})),St.setActive(!0),e?J.transitionTo(oe.LOADING):J.transitionTo(oe.CLARIFY),J.setTimeout(()=>St.resize(),30),i&&!e&&Qu()}function xS(i,e){if(!kt||!i)return;const t=kt.querySelector(".consult-chosen-spread");t&&t.remove();const n=document.createElement("div");n.className="consult-chosen-spread";const s=((e==null?void 0:e.coreQuestion)||zt||"").trim(),r=((e==null?void 0:e.spreadReason)||i.desc||"").trim();n.innerHTML=`
    <div class="ccs-eyebrow">✦ 索拉雅歸納的占卜問題（請確認）</div>
    ${s?`<div class="ccs-question">「${Te(s)}」</div>`:""}
    <div class="ccs-top">
      <span class="ccs-name">選用牌陣：${Te(i.name)}</span>
      <span class="ccs-count">共 ${i.slots.length} 張</span>
    </div>
    ${r?`<div class="ccs-reason">${Te(r)}</div>`:""}
  `,kt.appendChild(n),ls()}function SS(){if(!yc||!kt||J.stage!==oe.CLARIFY)return;const i=kt.querySelector(".spread-quick-picker");i&&i.remove();const e=document.createElement("div");e.className="spread-quick-picker";const t=document.createElement("div");t.className="spread-quick-header",t.textContent="✦ DEBUG 離線測試：可直接點選任一牌陣測流程（亦可輸入文字測離線問診）",e.appendChild(t);const n=document.createElement("div");n.className="spread-quick-list";for(const s of ln){const r=document.createElement("button");r.type="button",r.className="spread-quick-item";const a=s.id==="single_guidance_1"?"抽取今日整體運勢與當下最需要注意的事":s.desc;r.innerHTML=`
      <span class="sq-top">
        <span class="sq-name">${Te(s.name)}</span>
        <span class="sq-count">${s.slots.length} 張</span>
      </span>
      <span class="sq-desc">${Te(a)}</span>
    `,r.addEventListener("click",()=>{if(J.stage!==oe.CLARIFY||Ci)return;Ie.playUiClick("gold"),Tt.blur();const o=Tt.value.trim()||On.filter(h=>h.role==="user").map(h=>h.text).join("，"),l=ir(s.id,o);kc(s,l)}),n.appendChild(r)}e.appendChild(n),kt.appendChild(e),kt.scrollTop=0}function Qu(){if(On.length>0||J.stage!==oe.CLARIFY)return;const i="歡迎來到星光帳篷，我是索拉雅。先坐下來深呼吸一下吧——今天是什麼事牽動著你，想來聽聽牌怎麼說呢？";On.push({role:"assistant",text:i}),Ql(i,()=>{yc?SS():J.stage===oe.CLARIFY&&!Ci&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: fine)").matches&&Tt.focus()})}Va.addEventListener("submit",async i=>{if(i.preventDefault(),J.stage!==oe.CLARIFY||Ci)return;const e=Tt.value.trim();if(!e)return;Ie.playUiClick("gold");const t=J.runId,n=Ya;if(Ya=!1,Ci=!0,Tt.value="",Tt.placeholder="說說你心裡想問的事…",Tt.disabled=!0,Wa.disabled=!0,n&&kt){const o=kt.querySelector(".consult-chosen-spread");o&&o.remove()}On.push({role:"user",text:e}),pS(e),Dr("THINKING",!0);const s=mS(kt,ls),r=await ox(On,{isRevising:n});if(!J.isActiveRun(t)||J.stage!==oe.CLARIFY){s!=null&&s.parentNode&&s.parentNode.removeChild(s);return}if(!(!await gS(s,t)||!J.isActiveRun(t)||J.stage!==oe.CLARIFY))if(On.push({role:"assistant",text:r.reply}),r.status==="ready"){const o=ln.find(l=>l.id===r.recommendedSpreadId)||ln[0];ze=o,Yt=r.drawBrief||ir(o.id,r.crystallizedQuestion||e),zt=Yt.coreQuestion||r.crystallizedQuestion||e,Ql(r.reply,()=>{J.isActiveRun(t)&&(Ci=!1,xS(o,Yt),Va.classList.add("hidden"),Pc.classList.remove("hidden"),ls())})}else Ql(r.reply,()=>{J.isActiveRun(t)&&(Ci=!1,Tt.disabled=!1,Wa.disabled=!1,Tt.focus())})});fd&&fd.addEventListener("click",()=>{J.stage!==oe.CLARIFY||Ci||(Ie.playUiClick("soft"),Ya=!0,Pc.classList.add("hidden"),Va.classList.remove("hidden"),Tt.disabled=!1,Wa.disabled=!1,Tt.placeholder="哪裡不太對，或想怎麼調整問題方向？跟我說說…",Tt.focus(),ls())});aS.addEventListener("click",()=>{if(J.stage!==oe.CLARIFY)return;Ie.playUiClick("gold"),Tt.blur();const i=ze||ln[0],e=Yt||ir(i.id,zt);kc(i,e)});rS.addEventListener("click",()=>{if(J.stage!==oe.CLARIFY)return;Ie.playUiClick("gold"),Tt.blur();const i=vu(),e=ln.find(t=>t.id==="single_guidance_1")||ln[0];kc(e,i,{skipToDraw:!0})});function co(){sr=null,Or="live-detail",Bn&&(clearTimeout(Bn),Bn=null),qt&&(qt.classList.remove("active"),qt.classList.add("hidden"))}function Td(){if(Vi){if(Vi.scrollTop=0,typeof Vi.scrollTo=="function")try{Vi.scrollTo({top:0,left:0,behavior:"instant"})}catch{Vi.scrollTop=0}requestAnimationFrame(()=>{Vi&&(Vi.scrollTop=0)})}}function Ju(){if(!qt)return;Bn&&(clearTimeout(Bn),Bn=null);const i=qt.classList.contains("hidden");Ie.playBookToggle(!0),qt.classList.remove("hidden"),qt.offsetHeight,Td(),i?requestAnimationFrame(()=>{qt.classList.add("active"),Td()}):qt.classList.add("active")}function ef(){if(!Ai)return;const i=js();let e="";i.length===0?e=`
      <div class="history-empty-state">
        目前還沒有保存的占卜紀錄。<br />
        每次完成牌陣解讀後，系統會自動幫你留存在這本紀錄簿裡（最多保留最近 ${Yu} 筆）。
      </div>
    `:e=`
      <div class="history-list">
        ${i.map(t=>{var l,h,c;const n=Zu(t.createdAt),s=Array.isArray(t.drawnCards)?t.drawnCards.length:0,r=(t.drawnCards||[]).map(d=>{const u=d.isCrossed?"橫置":d.isReversed?"逆":"正";return`${d.cardZhName}(${u})`}).join(" · "),a=((l=t.readingResult)==null?void 0:l.directAnswer)||((c=(h=t.sections)==null?void 0:h[0])==null?void 0:c.body)||"點擊查看完整牌陣解說",o=Array.isArray(t.followUps)&&t.followUps.length>0?` · 含 ${t.followUps.length} 則追問`:"";return`
              <article class="history-item-card" data-history-id="${Te(t.id)}">
                <div class="history-item-top">
                  <div class="history-item-badges">
                    <span class="history-date-label">${Te(n)}</span>
                    <span class="history-spread-pill">${Te(t.spreadName||"牌陣解讀")} · ${s} 張${Te(o)}</span>
                  </div>
                  <button type="button" class="history-delete-btn" data-delete-history-id="${Te(t.id)}">刪除</button>
                </div>
                ${t.question?`<div class="history-item-question">「${Te(t.question)}」</div>`:""}
                ${r?`<div class="history-item-cards">${Te(r)}</div>`:""}
                <div class="history-item-answer">${Te(a)}</div>
                <div class="history-item-cta">查看完整解牌與複製文字 ➔</div>
              </article>
            `}).join("")}
      </div>
    `,Ai.innerHTML=`
    <header class="book-header">
      <div class="book-eyebrow">✦ 星光占卜日記</div>
      <h2 class="book-title">過往占卜紀錄</h2>
    </header>
    ${e}
    <div class="book-end-ornament">— ✦ —</div>
  `,Ai.querySelectorAll("[data-delete-history-id]").forEach(t=>{t.addEventListener("click",n=>{n.stopPropagation();const s=t.getAttribute("data-delete-history-id");s&&(hS(s),ef())})}),Ai.querySelectorAll("[data-history-id]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-history-id"),s=js().find(r=>r.id===n);s&&Bc(s)})})}function tf(){!qt||!Ai||(sr=null,Or="history-list",ef(),tn&&(tn.classList.add("hidden"),tn.classList.remove("copied")),$a&&$a.classList.add("single-footer"),$s&&($s.textContent="關閉"),Ju())}Xa&&Xa.addEventListener("click",()=>{tf()});function Bc(i=null){if(!qt||!Ai)return;sr=i||null,Or=i?"history-detail":"live-detail";const e=i?i.spreadName||"牌陣解讀":ze?ze.name:"牌陣解讀",t=i?i.question||"":zt||"",n=i?i.readingResult:bn,s=i?i.sections||[]:ci||[],r=i?i.followUps||[]:In||[],a=i?(i.drawnCards||[]).map(g=>({isReversed:!!g.isReversed,isCrossed:!!g.isCrossed,slot:{label:g.slotLabel||"",hint:g.slotHint||""},deckCard:{id:g.cardId||"",enName:g.cardEnName||"",zhName:g.cardZhName||"",imageUrl:g.imageUrl||`./assets/cards/${g.cardId}.jpg`}})):He.drawnItems||[],o=i&&i.createdAt?`<div class="book-eyebrow">✦ 占卜時間 · ${Te(Zu(i.createdAt))}</div>`:"",l=t?`<div class="book-question">「${Te(t)}」</div>`:"",h=r.length>0?`
        <section class="book-reading-block">
          <h3>✦ 牌陣延伸追問</h3>
          ${r.map((g,_)=>`
                <div class="book-concern-qa">
                  <div class="book-concern-q">追問 ${_+1}：${Te(g.question)}</div>
                  <p>${Te(g.answer)}</p>
                </div>
              `).join("")}
        </section>
      `:"";let c="";if(n&&typeof n.directAnswer=="string"){const g=(n.actionSteps||[]).map((m,f)=>`
          <div class="book-action-item">
            <div class="book-action-title">${f+1}. ${Te(m.title)}</div>
            <p class="book-action-detail">${Te(m.detail)}</p>
          </div>
        `).join(""),_=n.concernAnswers&&n.concernAnswers.length>0?`
          <section class="book-reading-block">
            <h3>✦ 重點疑問解答</h3>
            ${n.concernAnswers.map(m=>`
                  <div class="book-concern-qa">
                    <div class="book-concern-q">・${Te(m.concern)}</div>
                    <p>${Te(m.answer)}</p>
                  </div>
                `).join("")}
          </section>
        `:"";c=`
      <section class="book-reading-block">
        <h3>✦ 核心解答與牌陣脈絡</h3>
        <div class="book-core-issue">${Te(n.directAnswer)}</div>
        <p>${Te(n.spreadMessage)}</p>
      </section>

      <div class="book-chapter-heading">發展走向與具體建議</div>
      <div class="book-reading-list">
        <section class="book-reading-block">
          <h3>✦ 接下來的發展走向</h3>
          <p>${Te(n.futureDirection)}</p>
        </section>
        <section class="book-reading-block">
          <h3>✦ 給你的具體建議</h3>
          <div class="book-action-steps">${g}</div>
        </section>
        ${_}
        ${h}
      </div>
    `}else c=`
      <div class="book-reading-list">
        ${s.map(g=>`
              <section class="book-reading-block">
                <h3>${Te(g.title)}</h3>
                <p>${Te(g.body)}</p>
              </section>
            `).join("")}
        ${h}
      </div>
    `;const d=a.map((g,_)=>{var S;const m=(S=n==null?void 0:n.cardReadings)==null?void 0:S[_],f=rx(g,_),M=g.isReversed?"rev":"";if(m&&m.plainExplanation){const v=m.orientation==="crossed"?"橫置交錯":m.orientation==="reversed"?"逆位":"正位";return`
          <article class="book-card-entry">
            <div class="book-card-head">
              <div class="book-card-thumb">
                <img class="${M}" src="${g.deckCard.imageUrl}" alt="${Te(m.cardZhName)}" />
              </div>
              <div class="book-card-meta">
                <span class="book-slot-pill">第 ${_+1} 張 · ${Te(m.slotLabel)}</span>
                <h4 class="book-card-name">${Te(m.cardZhName)}（${v}）</h4>
                <div class="book-card-role">${Te(g.slot.hint)}</div>
              </div>
            </div>
            ${m.keyPoint?`<div class="book-card-headline">「${Te(m.keyPoint)}」</div>`:""}
            <p class="book-card-meaning">${Te(m.plainExplanation)}</p>
          </article>
        `}return`
        <article class="book-card-entry">
          <div class="book-card-head">
            <div class="book-card-thumb">
              <img class="${M}" src="${g.deckCard.imageUrl}" alt="${Te(g.deckCard.zhName)}" />
            </div>
            <div class="book-card-meta">
              <span class="book-slot-pill">${Te(f.slotBadge)}</span>
              <h4 class="book-card-name">${Te(f.cardTitle)}</h4>
              <div class="book-card-role">${Te(f.slotRole)}</div>
            </div>
          </div>
          <p class="book-card-meaning">${Te(f.meaningText)}</p>
        </article>
      `}).join(""),u=!i&&!n&&J.stage===oe.FULL_READING&&a.length>0?`<div class="webtoon-followup-pending webtoon-followup-retry-notice" style="margin: 0 0 18px;">
          <div class="webtoon-retry-note-msg">✦ 剛才網路連線稍微中斷，點此直接跳回條漫頁重新為這組牌解說：</div>
          <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn" data-action="detail-retry-main">
            ↻ 再試一次（進入條漫解牌）
          </button>
        </div>`:"";Ai.innerHTML=`
    <header class="book-header">
      ${o}
      <h2 class="book-title">${Te(e)}</h2>
      ${l}
    </header>

    ${u}
    ${c}

    <div class="book-chapter-heading">逐張牌要素與牌位解說</div>
    <div class="book-cards-list">${d}</div>

    <div class="book-end-ornament">— ✦ —</div>
  `;const p=Ai.querySelector('[data-action="detail-retry-main"]');p&&p.addEventListener("click",()=>{ec()}),tn&&(tn.classList.remove("hidden","copied"),tn.textContent="複製文字"),$a&&$a.classList.remove("single-footer"),$s&&($s.textContent=i?"← 返回紀錄":"關閉"),Ju()}function MS(){const i=sr,e=i?i.spreadName||"牌陣解讀":ze?ze.name:"牌陣解讀",t=i?i.question||"":zt||"",n=i?i.readingResult:bn,s=i?i.sections||[]:ci||[],r=i?i.followUps||[]:In||[],a=i?(i.drawnCards||[]).map(l=>({isReversed:!!l.isReversed,isCrossed:!!l.isCrossed,slot:{label:l.slotLabel||""},deckCard:{zhName:l.cardZhName||""}})):He.drawnItems||[],o=[];return o.push(`【占卜牌陣】${e}`),t&&o.push(`【占卜問題】${t}`),a.length>0&&(o.push(""),o.push("【抽到的牌】"),a.forEach((l,h)=>{const c=l.isCrossed?"橫置交錯":l.isReversed?"逆位":"正位";o.push(`${h+1}. ${l.slot.label}：${l.deckCard.zhName}（${c}）`)})),n&&typeof n.directAnswer=="string"?(o.push(""),o.push("【核心解答】"),o.push(n.directAnswer),n.spreadMessage&&(o.push(""),o.push("【牌陣揭露的現況脈絡】"),o.push(n.spreadMessage)),n.futureDirection&&(o.push(""),o.push("【接下來的發展走向】"),o.push(n.futureDirection)),Array.isArray(n.actionSteps)&&n.actionSteps.length>0&&(o.push(""),o.push("【給你的具體建議】"),n.actionSteps.forEach((l,h)=>{o.push(`${h+1}. ${l.title}：${l.detail}`)})),Array.isArray(n.concernAnswers)&&n.concernAnswers.length>0&&(o.push(""),o.push("【重點疑問解答】"),n.concernAnswers.forEach(l=>{o.push(`・${l.concern}`),o.push(`  ${l.answer}`)})),r.length>0&&(o.push(""),o.push("【牌陣延伸追問】"),r.forEach((l,h)=>{o.push(`Q${h+1}：${l.question}`),o.push(`A${h+1}：${l.answer}`)})),Array.isArray(n.cardReadings)&&n.cardReadings.length>0&&(o.push(""),o.push("【逐張牌要素與牌位解說】"),n.cardReadings.forEach((l,h)=>{const c=l.orientation==="crossed"?"橫置交錯":l.orientation==="reversed"?"逆位":"正位";o.push(`${h+1}. ${l.slotLabel}｜${l.cardZhName}（${c}）`),l.keyPoint&&o.push(`「${l.keyPoint}」`),l.plainExplanation&&o.push(l.plainExplanation),h<n.cardReadings.length-1&&o.push("")}))):(s.forEach(l=>{o.push(""),o.push(`【${l.title.replace(/^✦\s*/,"")}】`),o.push(l.body)}),r.length>0&&(o.push(""),o.push("【牌陣延伸追問】"),r.forEach((l,h)=>{o.push(`Q${h+1}：${l.question}`),o.push(`A${h+1}：${l.answer}`)}))),o.join(`
`).trim()}async function yS(i){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(i),!0}catch{}const e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.style.position="fixed",e.style.top="-9999px",e.style.opacity="0",document.body.appendChild(e),e.focus(),e.select(),e.setSelectionRange(0,i.length);let t=!1;try{t=document.execCommand("copy")}catch{t=!1}return document.body.removeChild(e),t}let fa=null;function bS(){qt&&(Ie.playBookToggle(!1),sr=null,Or="live-detail",qt.classList.remove("active"),Bn&&clearTimeout(Bn),Bn=setTimeout(()=>{qt.classList.add("hidden"),Bn=null},320))}Md&&Md.addEventListener("click",()=>{Bc()});tn&&tn.addEventListener("click",async()=>{const i=MS();if(!i)return;Ie.playUiClick("soft"),await yS(i)&&(tn.textContent="✓ 已複製",tn.classList.add("copied"),fa&&clearTimeout(fa),fa=setTimeout(()=>{tn&&(tn.textContent="複製文字",tn.classList.remove("copied")),fa=null},1800))});$s&&$s.addEventListener("click",()=>{if(Or==="history-detail"){tf();return}bS()});let Dn=null,Ns="closing_peace";function nf(){Dn&&(Dn.disconnect(),Dn=null)}function ES(){if(nf(),typeof IntersectionObserver>"u"||!mt){document.querySelectorAll(".toon-panel").forEach(i=>i.classList.add("revealed"));return}Dn=new IntersectionObserver(i=>{for(const e of i)e.isIntersecting&&(e.target.classList.add("revealed"),Dn==null||Dn.unobserve(e.target),mt&&mt.scrollTop>18&&Ie.playWebtoonPanelReveal())},{root:mt,threshold:.14,rootMargin:"0px 0px -6% 0px"}),mt.querySelectorAll(".toon-panel:not(.revealed)").forEach(i=>{Dn.observe(i)})}function Oc(){nf(),Ns="closing_peace",mt&&(mt.classList.add("hidden","scroll-locked"),mt.scrollTop=0),Qn&&Qn.classList.remove("phase-thinking","phase-awake","phase-ready"),Ki&&(Ki.innerHTML=""),wi&&wi.classList.remove("scrolled-away","hidden"),_n&&(_n.classList.remove("strip-ready"),_n.innerHTML=""),Pn&&(Pn.innerHTML=""),qa&&qa.classList.add("hidden")}function sf(i){const e=document.createElement("article");e.className="toon-panel";const t=i.followUpQuestion?`<div class="followup-user-plaque">
        <div class="followup-user-eyebrow">✦ 你的延伸追問 ${i.followUpIndex||""}</div>
        <div>「${Te(i.followUpQuestion)}」</div>
      </div>`:"",n=Array.isArray(i.bubbles)&&i.bubbles.length>0?`<div class="speech-group">
          ${i.bubbles.map(o=>`<div class="speech-bubble ${o.align||""} ${o.style||""}">${Te(o.text)}</div>`).join("")}
        </div>`:"",s=Array.isArray(i.cards)&&i.cards.length>0?`<div class="embedded-cards-row">
          ${i.cards.map(o=>`
                <div class="mini-card-chip" title="點擊查看詳細結果">
                  <img class="mini-card-thumb ${o.isCrossed?"crossed":o.isReversed?"reversed":""}" src="${o.imageUrl}" alt="${Te(o.cardName)}" />
                  <div class="mini-card-meta">
                    <span class="mini-card-slot">【${Te(o.slotLabel)}】</span>
                    <span class="mini-card-name">${Te(o.cardName)}</span>
                    ${o.keyPoint?`<span class="mini-card-key">${Te(o.keyPoint)}</span>`:""}
                  </div>
                </div>
              `).join("")}
        </div>`:"",r=Array.isArray(i.concerns)&&i.concerns.length>0?`<div class="webtoon-concern-box">
          <div class="action-scroll-title">✦ 重點疑問解答</div>
          ${i.concerns.map(o=>`
                <div class="concern-qa-item">
                  <div class="concern-qa-q">・${Te(o.concern)}</div>
                  <div>${Te(o.answer)}</div>
                </div>
              `).join("")}
        </div>`:"",a=Array.isArray(i.actions)&&i.actions.length>0?`<div class="action-scroll-box">
          <div class="action-scroll-title">✦ 給你的具體建議</div>
          ${i.actions.map((o,l)=>`
                <div class="action-item">
                  <div class="action-item-head">${l+1}. ${Te(o.title)}</div>
                  <div>${Te(o.detail)}</div>
                </div>
              `).join("")}
        </div>`:"";return e.innerHTML=`
    ${t}
    <div class="panel-art-frame ${i.frameClass||"frame-standard"}">
      <span class="panel-section-tag">${Te(i.sectionTag||"索拉雅解牌")}</span>
      <img
        class="panel-art-img"
        src="${i.img}"
        style="object-position: ${i.imgPos||"center"};"
        alt="${Te(i.sectionTag||"索拉雅")}"
        loading="eager"
      />
    </div>
    ${n}
    ${r}
    ${s}
    ${a}
  `,e.querySelectorAll(".mini-card-chip").forEach(o=>{o.addEventListener("click",()=>{Bc()})}),e}function La(){if(!Tr||!wr||!Ei||!Ko)return;if(!Ys||!bn){Tr.classList.add("hidden");return}Tr.classList.remove("hidden");const i=qu-In.length;i>0?(wr.classList.remove("hidden"),Ko.classList.add("hidden"),Ei.placeholder=`追問細節（剩 ${i} 次）…`,Ei.disabled=Ri,Sd&&(Sd.disabled=Ri)):(wr.classList.add("hidden"),Ko.classList.remove("hidden"))}async function rf(i=""){if(J.stage!==oe.FULL_READING||!Ys||Ri||In.length>=qu||!Ei)return;const e=(i||Ei.value||"").trim();if(!e)return;Ie.playUiClick("gold");const t=J.runId,n=In.length+1;Ri=!0,Ei.value="",Ei.blur(),La(),Pn&&Pn.querySelectorAll(".webtoon-followup-retry-notice").forEach(h=>h.remove());const s=document.createElement("div");s.className="webtoon-followup-pending",s.textContent="✦ 索拉雅正對照牌陣思索你的追問……",Pn&&Pn.appendChild(s),requestAnimationFrame(()=>{s.scrollIntoView({behavior:"smooth",block:"center"})});let r="",a=null;try{const h=await hx({question:e,drawBrief:Yt,spread:ze,drawnItems:He.drawnItems,chatHistory:On.slice(),readingResult:bn,followUpHistory:In.map(c=>({question:c.question,answer:c.answer}))});r=(h==null?void 0:h.reply)||"",a=(h==null?void 0:h.mood)||null}catch(h){if(console.error("Follow-up API failed:",h),s.parentNode&&s.parentNode.removeChild(s),!J.isActiveRun(t)||J.stage!==oe.FULL_READING)return;if(Ri=!1,Ei.value=e,La(),Pn){const c=document.createElement("div");c.className="webtoon-followup-pending webtoon-followup-retry-notice",c.innerHTML=`
        <div class="webtoon-retry-note-msg">✦ 剛才網路連線稍微中斷（未扣除追問次數，問題已保留）</div>
        <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">↻ 再試一次</button>
      `;const d=c.querySelector(".webtoon-inline-retry-btn");d&&d.addEventListener("click",()=>{rf(e)}),Pn.appendChild(c),requestAnimationFrame(()=>{c.scrollIntoView({behavior:"smooth",block:"center"})})}return}if(s.parentNode&&s.parentNode.removeChild(s),!J.isActiveRun(t)||J.stage!==oe.FULL_READING)return;const o=Lx({question:e,answer:r,mood:a,followUpIndex:n,lastUsedMood:Ns,drawnItems:He.drawnItems});let l=null;for(const h of o){Ns=h.mood||Ns;const c=sf(h);l||(l=c),Pn&&Pn.appendChild(c),Dn?Dn.observe(c):c.classList.add("revealed")}In.push({question:e,answer:r,mood:a}),cS(Za,In),Ri=!1,La(),l&&(Ie.playWebtoonPanelReveal(),requestAnimationFrame(()=>{l.scrollIntoView({behavior:"smooth",block:"start"}),setTimeout(()=>{l.classList.add("revealed")},140)}))}wr&&wr.addEventListener("submit",i=>{i.preventDefault(),rf()});let Jo=0,Jl=!1;function ec(){J.stage!==oe.FULL_READING||Jl||(Jl=!0,co(),oo(),tc({isRetry:!0}))}async function tc(i={}){const e=!!i.isRetry,t=J.runId,n=++Jo,s=()=>n===Jo&&J.isActiveRun(t)&&J.stage===oe.FULL_READING;try{co(),ju(),ci=[],bn=null,In=[],Ri=!1,Za=null,Ys=!1,Oc(),document.body.classList.add("soraya-contemplating","stage7-black-seed"),J.transitionTo(oe.FULL_READING),Ie.setStageMix(oe.FULL_READING,{thinking:!0}),ns.classList.add("hidden"),St.setActive(!1),_d&&(_d.textContent=ze?`✦ ${ze.name}`:"✦ 牌陣解讀"),vd&&(vd.textContent=zt||"靜心聆聽牌陣此刻想告訴你的訊息"),xd&&(xd.textContent=e?"✦ 索拉雅正重新連線感應這組牌陣訊息……":He.drawnItems.length===1?"✦ 索拉雅正低眉感應這張牌的訊息……":"✦ 索拉雅正低眉感應整組牌陣訊息……"),mt&&(mt.classList.remove("hidden"),mt.scrollTop=0,requestAnimationFrame(()=>{mt&&(mt.scrollTop=0)}));const r=Ti&&ja===t?Ti:Uc()||Mu({drawBrief:Yt,crystallizedQuestion:zt,spread:ze,drawnItems:He.drawnItems,chatHistory:On.slice()});if(!await Ca(t,160)||!s())return;document.body.classList.remove("stage7-black-seed"),Qn&&Qn.classList.add("phase-thinking");let o=null,l=!1;try{const[c,d]=await Promise.all([r,Ca(t,e?900:1750)]);if(!d||!s())return;o=c}catch(c){if(!s())return;console.error("Reading API failed:",c),l=!0,oo(),o={sections:[{title:"✦ 連線稍有中斷",body:"剛才網路連線稍微不穩，桌上抽出的牌已經為你完整保留，點擊「再試一次」即可重新請索拉雅解讀這組牌。"}]}}if(bn=o.readingResult||null,ci=o.sections||[],o.source!=="tier-upgrade-required"&&bn&&(Za=lS()),l){if(Ki){Ki.innerHTML=`
          <div class="webtoon-retry-hero">
            <div class="webtoon-retry-text">✦ 剛才網路連線稍微中斷，桌上抽出的牌已為你完整保留，無須重新抽牌。</div>
            <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">
              ↻ 再試一次（重新解讀這組牌）
            </button>
          </div>
        `;const c=Ki.querySelector(".webtoon-inline-retry-btn");c&&c.addEventListener("click",ec)}if(wi&&wi.classList.add("hidden"),_n){_n.innerHTML=`
          <div class="webtoon-followup-pending webtoon-followup-retry-notice">
            <div class="webtoon-retry-note-msg">✦ 尚未取得解牌結果，你可點擊下方按鈕重新連線解牌，或先點「詳細結果」查看抽出的牌面：</div>
            <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">
              ↻ 再試一次（重新解讀這組牌）
            </button>
          </div>
        `;const c=_n.querySelector(".webtoon-inline-retry-btn");c&&c.addEventListener("click",ec)}}else{const c=(Yt==null?void 0:Yt.questionCategory)==="daily"&&He.drawnItems.length===1,d=Px({readingResult:bn,sections:ci,drawnItems:He.drawnItems,isDailyDraw:c});if(Ki&&(Ki.textContent=d.openingLine),wi&&wi.classList.remove("hidden","scrolled-away"),_n){_n.innerHTML="";for(const u of d.panels)Ns=u.mood||Ns,_n.appendChild(sf(u))}}if(document.body.classList.remove("soraya-contemplating"),Ie.setStageMix(oe.FULL_READING,{thinking:!1}),Qn&&(Qn.classList.remove("phase-thinking"),Qn.classList.add("phase-awake")),!await Ca(t,720)||!s())return;Ys=!0,La(),qa&&qa.classList.remove("hidden"),Qn&&Qn.classList.add("phase-ready"),_n&&_n.classList.add("strip-ready"),mt&&(mt.classList.remove("scroll-locked"),l||(mt.scrollTop=0,requestAnimationFrame(()=>{mt&&(mt.scrollTop=0)}))),ES()}finally{n===Jo&&(Jl=!1)}}function TS(){const i=J.runId;if(Nc(),!Jn){tc();return}Jn.classList.add("active"),J.setTimeout(()=>{J.isActiveRun(i)&&(tc(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{!J.isActiveRun(i)||!Jn||(Jn.classList.add("instant-release"),Jn.classList.remove("active"),J.setTimeout(()=>{Jn&&Jn.classList.remove("instant-release")},60))})}))},740)}oS.addEventListener("click",()=>{Ie.playUiClick("gold"),Fc({playGreeting:!0})});function wS(){if(!ze)return;const i=ze.slots.length,e=He.drawnItems.length,t=K.mode,n=t==="FANNED"||t==="FANNING";if(Ps.classList.toggle("hidden",!n),!!n){if(i>=6){if(e>=i){Ps.innerHTML=`<span class="slot-pill done">✓ 全 ${i} 張牌位已選齊</span>`;return}Ps.innerHTML=ze.slots.map((s,r)=>r<e?`<span class="slot-pill done">✓${r+1}</span>`:r===e&&t==="FANNED"?`<span class="slot-pill current">${r+1}. ${s.label}</span>`:`<span class="slot-pill">${r+1}</span>`).join("");return}Ps.innerHTML=ze.slots.map((s,r)=>{let a="slot-pill",o=`${r+1}.`;return r<e?(a+=" done",o="✓ "):r===e&&t==="FANNED"&&(a+=" current"),`<span class="${a}">${o}${s.label}</span>`}).join("")}}function cn(){const i=K.mode,e=ze?ze.slots.length:3,t=He.drawnItems.length;ze&&(Hx.textContent=`${ze.name} · 共 ${e} 張`),zt?(Zo.textContent=`「${zt}」`,Zo.classList.remove("hidden")):Zo.classList.add("hidden"),wS(),jn.style.display="",Jt.style.display="";const n=document.getElementById("carousel-scrubber-bar");if(n){const s=i==="FANNED"&&t<e&&ut==="NONE";n.classList.toggle("hidden",!s)}if(i==="STACKED")Cn.textContent=`${ze?ze.desc:""} · 輕觸牌堆開始洗牌`,jn.textContent="重新提問",Jt.textContent="✦ 開始洗牌",ti.opacity=J.stage===oe.MEDITATE?0:.2;else if(i==="SHUFFLING")Cn.textContent="一面默想問題，一面隨心撥洗牌組",jn.textContent="重新提問",Jt.textContent="✦ 收牌展開",ti.opacity=.24;else if(i==="GATHERING"||i==="STACK_PAUSE")Cn.textContent="正在收攏牌組…",jn.style.display="none",Jt.style.display="none",ti.opacity=.14;else if(i==="FANNING")Cn.textContent="正在展開命運弧形牌扇…",jn.style.display="none",Jt.style.display="none",ti.opacity=.12*(1-Xs),Rc();else if(i==="FANNED")if(ti.opacity=0,t>=e)jn.style.display="none",Jt.style.display="none",Cn.textContent="牌陣已選齊";else{jn.textContent="重新洗牌",Jt.style.display="",Jt.textContent="✦ 抽取此牌";const s=ze.slots[t];Cn.textContent=`第 ${t+1} 張「${s.label}」— 左右撥動大牌扇，點中央亮框牌或按下方抽取`}else if(i==="REVEAL")if(ti.opacity=0,jn.style.display="none",He.stage==="COMPLETE"&&!Zs?(Jt.style.display="",Jt.textContent="✦ 開始解讀"):Jt.style.display="none",He.stage==="INTRO_DIM")Cn.textContent="牌陣已就位，即將揭曉牌面…";else if(He.stage==="SEQUENTIAL_FLIP"){const s=He.currentRevealIdx,r=ze.slots[Math.min(s,e-1)];Cn.textContent=`第 ${s+1} 張「${r.label}」`}else He.stage==="COMPLETE"&&(Cn.textContent="牌面已全數揭曉")}function kc(i,e="",{skipToDraw:t=!1}={}){if(J.nextRun(),Nc(),lo(),co(),ns.classList.add("hidden"),Oc(),St.setActive(!1),ze=i||Kv(),e&&typeof e=="object")Yt=e,zt=e.coreQuestion||"";else{const n=typeof e=="string"?e:"";Yt=ir(ze.id,n),zt=Yt.coreQuestion||n}if(Ys=!1,Zs=!1,oo(),ro.classList.remove("active"),yi=0,ut="NONE",ni=0,Lt.visible=!0,ai.visible=!0,en.visible=!1,Sn.visible=!1,K.restoreAllDrawnCards(),K.canDrawCards=!0,Ii(0),He.resetWithSpread(ze),Ir(),t){K.initNeatStack({preShuffle:!0}),J.transitionTo(oe.DRAW),cn(),Ir(),Rc(),K.gatherAndFan(),cn();return}K.initNeatStack(),J.transitionTo(oe.MEDITATE),ti.opacity=0,fS(zt),cn()}function AS(){J.transitionTo(oe.SHUFFLE),K.mode==="STACKED"&&K.scatterDeck(),cn()}function CS(){It!=="INACTIVE"&&lo(),J.transitionTo(oe.DRAW),K.gatherAndFan(),cn()}function RS(){Ii(0),J.transitionTo(oe.SINGLE_REVEAL),Uc(),He.beginSpotlightIntro()}let Ia=null;K.onModeChange=i=>{i==="SHUFFLING"?(Ie.playScatterDeck(),J.stage===oe.MEDITATE&&J.transitionTo(oe.SHUFFLE)):i==="GATHERING"?Ie.playGatherDeck():i==="FANNING"?(Ia=null,Ie.playRibbonFanSweep(),J.stage===oe.SHUFFLE&&J.transitionTo(oe.DRAW)):i==="FANNED"&&J.stage===oe.SHUFFLE&&J.transitionTo(oe.DRAW),cn()};const vn=document.getElementById("carousel-range"),wd=document.getElementById("carousel-pos-label"),Ad=document.getElementById("carousel-prev-btn"),Cd=document.getElementById("carousel-next-btn");K.onPreselectChange=null;K.onCarouselChange=({continuousIndex:i,focusedSlot:e,totalUndrawn:t})=>{if(K.mode==="FANNED"&&ut==="NONE"){if(Ia!==null&&e!==Ia){const n=.85+Math.min(1.15,Math.abs(K.carouselVel||0)*.08);Ie.playCarouselTick(n)}Ia=e}if(wd&&(wd.textContent=`第 ${e+1} / ${t} 張`),vn){const n=Math.max(0,t-1);Number(vn.max)!==n&&(vn.max=String(n)),K.isScrubberDragging||(vn.value=String(i))}};if(vn){vn.addEventListener("input",()=>{J.stage!==oe.DRAW||K.mode!=="FANNED"||!K.canDrawCards||K.setCarouselIndex(Number(vn.value),{dragging:!0})});const i=()=>{K.isScrubberDragging&&K.setCarouselIndex(Number(vn.value),{dragging:!1})};vn.addEventListener("change",i),vn.addEventListener("pointerup",i),vn.addEventListener("pointercancel",i)}Ad&&Ad.addEventListener("click",()=>{J.stage===oe.DRAW&&K.mode==="FANNED"&&ut==="NONE"&&K.stepCarouselBy(-1)});Cd&&Cd.addEventListener("click",()=>{J.stage===oe.DRAW&&K.mode==="FANNED"&&ut==="NONE"&&K.stepCarouselBy(1)});Xt.addEventListener("wheel",i=>{if(J.stage!==oe.DRAW||K.mode!=="FANNED"||!K.canDrawCards||ut!=="NONE")return;i.preventDefault();const e=Math.abs(i.deltaX)>Math.abs(i.deltaY)?i.deltaX:i.deltaY;K.nudgeCarouselWheel(e*.012)},{passive:!1});window.addEventListener("keydown",i=>{J.stage!==oe.DRAW||K.mode!=="FANNED"||!K.canDrawCards||ut!=="NONE"||(i.key==="ArrowLeft"?(i.preventDefault(),K.stepCarouselBy(-1)):i.key==="ArrowRight"?(i.preventDefault(),K.stepCarouselBy(1)):i.key==="Enter"&&(i.preventDefault(),K.confirmCarouselSelection()))});K.onCardDraw=i=>{Ie.playCardDraw(),He.addDrawnCard(i),He.drawnItems.length>=ze.slots.length&&(K.lockCardInteraction(),Sn.visible=!1,Uc(),ut="WAIT_CARD_EXIT",ni=0),cn()};const ws=document.getElementById("loading-curtain"),pa=document.getElementById("loading-bar-fill"),ma=document.getElementById("loading-status-label");ze=ln[0];He.resetWithSpread(ze);K.initNeatStack();wn.render(Ht,Tn);Fc({playGreeting:!1,keepLoadingStage:!0});(async function(){const e=performance.now();let t=0,n=5,s=!1;function r(){const p=t+(s?1:0),g=n+1,_=Math.min(100,Math.round(p/g*100));pa&&(pa.style.width=`${_}%`),ma&&(ma.textContent=`✦ 點亮燭火中 · ${_}%`)}St.onProgress((p,g)=>{t=p,n=g,r()});const a=St.whenReady(),o=qx().then(()=>{s=!0,r()}),l=Promise.all([Ox,kx,zx,Gx,Ni.ui.loadingBookplateUrl].map(p=>new Promise(g=>{const _=new Image;_.onload=g,_.onerror=g,_.src=p}))),h=new Promise(p=>setTimeout(p,2300)),c=new Promise(p=>setTimeout(p,7e3));await Promise.race([Promise.all([a,o,l,h]),c]),St.resize(),St.update(.016,performance.now()),pa&&(pa.style.width="100%"),ma&&(ma.textContent="✦ 燭火已暖，請入座");const d=performance.now()-e;d<2300&&await new Promise(p=>setTimeout(p,2300-d));const u=J.runId;ws&&(ws.classList.add("fade-to-black"),await new Promise(p=>setTimeout(p,880))),J.isActiveRun(u)&&(ns.classList.add("intro-hidden"),St.prepareDarkClosedEyes(),St.resize(),St.update(.016,performance.now()),J.transitionTo(oe.CLARIFY),ws&&ws.parentNode&&ws.parentNode.removeChild(ws),await new Promise(p=>setTimeout(p,260)),!(!J.isActiveRun(u)||J.stage!==oe.CLARIFY)&&(St.beginSlowOpeningBrighten({charRate:.56,bgRate:.46,bgDelay:.14}),await new Promise(p=>setTimeout(p,1350)),!(!J.isActiveRun(u)||J.stage!==oe.CLARIFY)&&(document.body.classList.remove("soraya-contemplating"),jl.classList.remove("thinking"),St.awakenToFullBrightness("IDLE"),await new Promise(p=>setTimeout(p,680)),!(!J.isActiveRun(u)||J.stage!==oe.CLARIFY)&&(ns.classList.remove("intro-hidden"),await new Promise(p=>setTimeout(p,780)),!(!J.isActiveRun(u)||J.stage!==oe.CLARIFY)&&Qu()))))})();Xt.addEventListener("pointerdown",i=>{if(!J.isTableScene()||i.pointerType==="mouse"&&i.button!==0)return;i.preventDefault();const e=Ls(i.clientX,i.clientY);if(e){if(J.stage===oe.MEDITATE){if(It==="DISSIPATING")return;Math.abs(e.x)<=Gn*1.85&&Math.abs(e.z)<=sn*1.45&&(rs=i.pointerId,Xt.setPointerCapture(i.pointerId),It="HOLDING",as=0,Ie.setMeditationHold(!0),os.x=i.clientX/Math.max(1,window.innerWidth),os.y=i.clientY/Math.max(1,window.innerHeight),li&&li.classList.add("is-holding","prompt-faded"));return}if(J.stage===oe.SINGLE_REVEAL||K.mode==="REVEAL"){!Zs&&(He.stage==="SEQUENTIAL_FLIP"||He.stage==="COMPLETE")&&He.handleTap(e.x,e.z);return}K.mode==="FANNED"&&(!K.canDrawCards||ut!=="NONE")||(Xt.setPointerCapture(i.pointerId),K.onPointerDown(i.pointerId,e.x,e.z,i.pointerType),K.mode!=="FANNED"&&cn())}});Xt.addEventListener("pointermove",i=>{if(!J.isTableScene())return;if(J.stage===oe.MEDITATE){i.pointerId===rs&&(i.preventDefault(),os.x=i.clientX/Math.max(1,window.innerWidth),os.y=i.clientY/Math.max(1,window.innerHeight));return}const e=Ls(i.clientX,i.clientY);i.pointerType==="mouse"&&K.mode==="FANNED"&&K.canDrawCards&&ut==="NONE"&&e&&K.setHoverPoint(e.x,e.z),K.pointers.has(i.pointerId)&&(i.preventDefault(),e&&K.onPointerMove(i.pointerId,e.x,e.z))});Xt.addEventListener("pointerleave",()=>{K.clearHoverPoint()});function af(i){if(J.stage===oe.MEDITATE){i.pointerId===rs&&(rs=null,Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId),It==="HOLDING"&&(It="RELEASE_COUNTDOWN",as=0,Ie.setMeditationHold(!1)));return}if(!K.pointers.has(i.pointerId)){Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId);return}K.onPointerUp(i.pointerId),Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId),K.mode!=="FANNED"&&cn()}window.addEventListener("blur",()=>{J.stage===oe.MEDITATE&&It==="HOLDING"&&(rs=null,It="RELEASE_COUNTDOWN",as=0,Ie.setMeditationHold(!1))});Xt.addEventListener("pointerup",af);Xt.addEventListener("pointercancel",af);window.addEventListener("contextmenu",i=>{J.isTableScene()&&i.preventDefault()});document.addEventListener("gesturestart",i=>i.preventDefault());jn.addEventListener("click",()=>{if(J.stage===oe.SHUFFLE)Ie.playUiClick("soft"),Fc({playGreeting:!0});else if(J.stage===oe.DRAW&&K.mode==="FANNED"){if(!K.canDrawCards||ut!=="NONE")return;ro.classList.remove("active"),yi=0,ut="NONE",ni=0,Sn.visible=!1,K.restoreAllDrawnCards(),K.canDrawCards=!0,He.resetWithSpread(ze),J.transitionTo(oe.SHUFFLE),K.gatherToStack(!1),Cn.textContent="重新收牌並打散…",J.setTimeout(()=>{J.stage===oe.SHUFFLE&&K.scatterDeck()},520)}});Jt.addEventListener("click",()=>{J.stage===oe.SHUFFLE?K.mode==="STACKED"?K.scatterDeck():K.mode==="SHUFFLING"&&CS():J.stage===oe.DRAW&&K.mode==="FANNED"&&K.canDrawCards&&ut==="NONE"?K.confirmCarouselSelection():(J.stage===oe.SINGLE_REVEAL||K.mode==="REVEAL")&&He.stage==="COMPLETE"&&!Zs&&(Ie.playUiClick("gold"),Zs=!0,He.closeInspect(),Jt.style.display="none",TS())});const Wi=new vt,gr=new vt,el=new et().makeScale(0,0,0),Rd=new N(1,0,0),Pd=new N(0,1,0),Ld=new N(0,0,1),ga=new Ui,_a=new Ui,va=new Ui,Da=new Ge(1,1,1);for(let i=0;i<Gt;i++)Lt.setColorAt(i,Da);Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0);const PS=Array.from({length:Gt},()=>({cardIdx:0,rx:0,ry:0,rz:0,rAngle:0,rTiltX:0,rTiltZ:0,wBankZ:0,wPitchX:0,cScale:1,scaleY:1,shade:1,alpha:1})),_r=[];let Id=performance.now();function of(i){requestAnimationFrame(of);const e=(i-Id)/1e3;if(Id=i,J.isSanctuaryScene()){St.update(e,i);return}K.step(e);let t=0;if(K.mode==="FANNING"||K.mode==="GATHERING")t=K.fanZoomProgress||0;else if(K.mode==="FANNED")if(ut==="NONE"||ut==="WAIT_CARD_EXIT")t=1;else if(ut==="DISMISS_DECK"){const o=Math.max(0,Math.min(1,(yi-.18)/.82));t=1-o*o*(3-2*o)}else t=0;Math.abs(t-Xs)>1e-4&&(Ii(t),K.mode==="FANNING"&&(ti.opacity=.12*(1-Xs))),He.update(e,i);const n=K.activeCount,s=Math.min(e,.05);if(K.mode==="SHUFFLING"){let o=0,l=0;for(let h=0;h<n;h++){const c=K.cards[h];if(c.isDrawn)continue;const d=Math.hypot(c.vx,c.vz);d>.08&&(o++,l+=d)}Ie.updateShuffleFriction(o>0?l/o:0,o)}else Ie.shuffleGain&&Ie.shuffleGain.gain.value>5e-4&&Ie.updateShuffleFriction(0,0);if(It!=="INACTIVE"&&(It==="WAITING_HOLD"?(Bt=Math.max(0,Bt-s*2),ua(s)):It==="HOLDING"?(Bt+=(1-Bt)*Math.min(1,s*2.2),ua(s)):It==="RELEASE_COUNTDOWN"?(as+=s,Bt+=(.84-Bt)*Math.min(1,s*1.4),ua(s),as>=1&&(It="DISSIPATING",Ar=0,li&&li.classList.add("dissipating"))):It==="DISSIPATING"&&(Ar+=s,Bt=Math.max(0,Bt-s*1.9),ua(s),!Pa&&Ar>=.36&&(Pa=!0,Ie.playMeditationBloom(),AS()),Pa&&Bt<=.005&&lo())),ut==="WAIT_CARD_EXIT"?He.areAllDrawnCardsCollected()&&(ni+=s,ni>=.08&&(dS(),ut="DISMISS_DECK",ni=0,yi=.001,cn())):ut==="DISMISS_DECK"?(Ra+=s,yi=Math.min(1,Ra/Math.max(.2,Ku)),yi>=1&&(Lt.visible=!1,ai.visible=!1,en.visible=!1,ut="PRE_REVEAL_PAUSE",ni=0)):ut==="PRE_REVEAL_PAUSE"&&(ni+=s,ni>=.18&&(ut="NONE",RS())),Lt.visible){const o=yi>0,l=K.mode==="FANNED"||K.mode==="FANNING"||K.mode==="GATHERING";_r.length=0;for(let c=0;c<Gt;c++){const d=K.cards[c],u=d.renderScale??1;let p=l||o?d.cardAlpha??1:1;if(c>=n||d.isDrawn||u<=.015||p<=.006)continue;let g=d.x,_=d.y,m=d.z,f=d.angle,M=d.tiltX,S=d.tiltZ,v=d.worldBankZ||0,C=d.worldPitchX||0,T=1,w=1;if(o){const b=Kl[c];if(!b)continue;_=d.y,M=0,S=0,T=d.depthShade??1,w=.28;const x=Math.max(0,Math.min(1,(Ra-b.delay)/Math.max(.1,b.duration))),P=.58*(1-Math.cos(x*Math.PI*.5))+.42*(x*x),B=x*x*(3-2*x),F=b.swayAmp*Math.sin(x*Math.PI*1.15);if(g=d.x+b.dx*B+F,m=d.z+b.dz*P,f=d.angle+b.spinYaw*B,v*=1-.35*B,p*=Math.max(0,1-P*.92),p<=.006)continue}else Bt>.002&&K.mode==="STACKED"?_+=Bt*(.006+.008*(.5-.5*Math.cos(Ka*1.48)))*(c/Math.max(1,n)):(K.mode==="FANNED"||K.mode==="FANNING"||K.mode==="SHUFFLING")&&(w=.28);l&&!o&&(T=d.depthShade??1);const R=PS[c];R.cardIdx=c,R.rx=g,R.ry=_,R.rz=m,R.rAngle=f,R.rTiltX=M,R.rTiltZ=S,R.wBankZ=v,R.wPitchX=C,R.cScale=u,R.scaleY=w,R.shade=T,R.alpha=p,_r.push(R)}_r.sort((c,d)=>c.ry-d.ry||c.cardIdx-d.cardIdx);const h=_r.length;for(let c=0;c<h;c++){const d=_r[c];if(Wi.position.set(d.rx,d.ry,d.rz),Math.abs(d.wBankZ)>5e-4||Math.abs(d.wPitchX)>5e-4?(ga.setFromAxisAngle(Pd,d.rAngle),_a.setFromAxisAngle(Ld,d.wBankZ),va.setFromAxisAngle(Rd,d.wPitchX),Wi.quaternion.copy(va).multiply(_a).multiply(ga)):Wi.rotation.set(d.rTiltX,d.rAngle,d.rTiltZ,"YXZ"),Wi.scale.set(d.cScale,d.scaleY,d.cScale),Wi.updateMatrix(),Lt.setMatrixAt(c,Wi.matrix),$l[c]=d.alpha,Math.abs(d.shade-1)>.002){const g=Math.min(1,Math.max(0,(d.shade-.4)/.65)),_=d.shade*(.91+.1*g),m=d.shade*(.9+.095*g),f=d.shade*(1.07-.09*g);Da.setRGB(_,m,f)}else Da.setRGB(1,1,1);if(Lt.setColorAt(c,Da),en.visible){const g=K.cards[d.cardIdx].deckId;Lr[c*2]=g%ts.cols,Lr[c*2+1]=Math.floor(g/ts.cols),en.setMatrixAt(c,Wi.matrix)}const u=Math.min(.24,d.ry*.28);gr.position.set(d.rx+u*.62,.0032,d.rz+u),gr.rotation.set(0,d.rAngle,0);const p=(1+Math.min(.085,d.ry*.11))*d.cScale;gr.scale.set(p,1,p),gr.updateMatrix(),ai.setMatrixAt(c,gr.matrix),Yl[c]=d.alpha}for(let c=h;c<Gt;c++)Lt.setMatrixAt(c,el),ai.setMatrixAt(c,el),$l[c]=0,Yl[c]=0,en.visible&&en.setMatrixAt(c,el);Lt.instanceMatrix.needsUpdate=!0,wc.needsUpdate=!0,Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0),ai.instanceMatrix.needsUpdate=!0,Cc.needsUpdate=!0,en.visible&&(Ou.needsUpdate=!0,en.instanceMatrix.needsUpdate=!0)}const r=K.highlightedCard;if((K.mode==="FANNED"||K.mode==="FANNING")&&K.canDrawCards&&ut==="NONE"&&yi<=0&&r&&!r.isDrawn&&r.borderGlow>.006&&(r.renderScale??1)>.05){Sn.visible=!0,Sn.position.set(r.x,r.y+gn*.28+.0015,r.z),ga.setFromAxisAngle(Pd,r.angle),_a.setFromAxisAngle(Ld,r.worldBankZ||0),va.setFromAxisAngle(Rd,r.worldPitchX||0),Sn.quaternion.copy(va).multiply(_a).multiply(ga);const o=Math.min(1,r.borderGlow),l=.96+.04*Math.sin(i*.0065),h=(.992+o*.016)*(r.renderScale??1);Sn.scale.set(h,1,h),zu.opacity=Math.min(1,o*.98*l)}else Sn.visible=!1;let a=0;for(let o=a;o<dd.length;o++)dd[o].group.visible=!1;wn.render(Ht,Tn)}requestAnimationFrame(of);
