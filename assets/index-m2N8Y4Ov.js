(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="170",zd=0,$l=1,kd=2,Sh=1,Hd=2,kn=3,pi=0,zt=1,Xn=2,ui=0,as=1,oo=2,ql=3,Yl=4,Gd=5,Ei=100,Vd=101,Wd=102,Xd=103,$d=104,qd=200,Yd=201,Zd=202,Kd=203,lo=204,co=205,jd=206,Qd=207,Jd=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,ho=0,uo=1,fo=2,hs=3,po=4,mo=5,go=6,_o=7,yh=0,au=1,ou=2,fi=0,lu=1,cu=2,hu=3,Eh=4,du=5,uu=6,fu=7,Th=300,ds=301,us=302,vo=303,xo=304,la=306,Mo=1e3,bi=1001,So=1002,qt=1003,pu=1004,hr=1005,yn=1006,xa=1007,wi=1008,jn=1009,bh=1010,wh=1011,tr=1012,al=1013,Pi=1014,En=1015,rr=1016,ol=1017,ll=1018,fs=1020,Ah=35902,Ch=1021,Rh=1022,mn=1023,Ph=1024,Lh=1025,os=1026,ps=1027,cl=1028,hl=1029,Ih=1030,dl=1031,ul=1033,zr=33776,kr=33777,Hr=33778,Gr=33779,yo=35840,Eo=35841,To=35842,bo=35843,wo=36196,Ao=37492,Co=37496,Ro=37808,Po=37809,Lo=37810,Io=37811,Do=37812,Uo=37813,No=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Ho=37820,Go=37821,Vr=36492,Vo=36494,Wo=36495,Dh=36283,Xo=36284,$o=36285,qo=36286,mu=3200,gu=3201,Uh=0,_u=1,di="",ut="srgb",Ss="srgb-linear",ca="linear",et="srgb",Oi=7680,Zl=519,vu=512,xu=513,Mu=514,Nh=515,Su=516,yu=517,Eu=518,Tu=519,Kl=35044,fl=35048,jl="300 es",$n=2e3,Yr=2001;class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ql=1234567;const qs=Math.PI/180,ms=180/Math.PI;function Es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function pl(i,e){return(i%e+e)%e}function bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ys(i,e,t){return(1-t)*i+t*e}function Au(i,e,t,n){return Ys(i,e,1-Math.exp(-t*n))}function Cu(i,e=1){return e-Math.abs(pl(i,e*2)-e)}function Ru(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Iu(i,e){return i+Math.random()*(e-i)}function Du(i){return i*(.5-Math.random())}function Uu(i){i!==void 0&&(Ql=i);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nu(i){return i*qs}function Fu(i){return i*ms}function Ou(i){return(i&i-1)===0&&i!==0}function Bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ku(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jl={DEG2RAD:qs,RAD2DEG:ms,generateUUID:Es,clamp:Dt,euclideanModulo:pl,mapLinear:bu,inverseLerp:wu,lerp:Ys,damp:Au,pingpong:Cu,smoothstep:Ru,smootherstep:Pu,randInt:Lu,randFloat:Iu,randFloatSpread:Du,seededRandom:Uu,degToRad:Nu,radToDeg:Fu,isPowerOfTwo:Ou,ceilPowerOfTwo:Bu,floorPowerOfTwo:zu,setQuaternionFromProperEuler:ku,normalize:Rt,denormalize:ts};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,s,r,a,o,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],y=s[1],S=s[4],v=s[7],R=s[2],b=s[5],A=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*m+o*S+l*b,r[6]=a*f+o*v+l*A,r[1]=c*_+d*y+u*R,r[4]=c*m+d*S+u*b,r[7]=c*f+d*v+u*A,r[2]=h*_+p*y+g*R,r[5]=h*m+p*S+g*b,r[8]=h*f+p*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,g=t*u+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Ue;function Fh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){const i=nr("canvas");return i.style.display="block",i}const ec={};function Gs(i){i in ec||(ec[i]=!0,console.warn(i))}function Gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xe={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tc=[.64,.33,.3,.6,.15,.06],nc=[.2126,.7152,.0722],ic=[.3127,.329],sc=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[Ss]:{primaries:tc,whitePoint:ic,transfer:ca,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:nc,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:tc,whitePoint:ic,transfer:et,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:nc,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});let Bi;class Xu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=nr("canvas")),Bi.width=e.width,Bi.height=e.height;const n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $u=0;class Oh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qu=0;class St extends ys{constructor(e=St.DEFAULT_IMAGE,t=St.DEFAULT_MAPPING,n=bi,s=bi,r=yn,a=wi,o=mn,l=jn,c=St.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Es(),this.name="",this.source=new Oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Th;St.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,s=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(p+1)/2,R=(f+1)/2,b=(d+h)/4,A=(u+_)/4,L=(g+m)/4;return S>v&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(h-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yu extends ys{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new St(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Yu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bh extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zu extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ar{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const h=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==h||c!==p||d!==g){let m=1-o;const f=l*h+c*p+d*g+u*_,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const R=Math.sqrt(S),b=Math.atan2(R,f*y);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R}const v=o*y;if(l=l*m+h*v,c=c*m+p*v,d=d*m+g*v,u=u*m+_*v,m===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=R,c*=R,d*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new z,ac=new ar;class Ni{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),ur.subVectors(this.max,Ps),zi.subVectors(e.a,Ps),ki.subVectors(e.b,Ps),Hi.subVectors(e.c,Ps),ti.subVectors(ki,zi),ni.subVectors(Hi,ki),gi.subVectors(zi,Hi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-gi.y,gi.x,0];return!Ea(t,zi,ki,Hi,ur)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,zi,ki,Hi,ur))?!1:(fr.crossVectors(ti,ni),t=[fr.x,fr.y,fr.z],Ea(t,zi,ki,Hi,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Nn=[new z,new z,new z,new z,new z,new z,new z,new z],an=new z,dr=new Ni,zi=new z,ki=new z,Hi=new z,ti=new z,ni=new z,gi=new z,Ps=new z,ur=new z,fr=new z,_i=new z;function Ea(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),d=n.dot(_i);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ku=new Ni,Ls=new z,Ta=new z;class Ts{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(Ta)),this.expandByPoint(Ls.copy(e.center).sub(Ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new z,ba=new z,pr=new z,ii=new z,wa=new z,mr=new z,Aa=new z;class ml{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ba.copy(e).add(t).multiplyScalar(.5),pr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(ba);const r=e.distanceTo(t)*.5,a=-this.direction.dot(pr),o=ii.dot(this.direction),l=-ii.dot(pr),c=ii.lengthSq(),d=Math.abs(1-a*a);let u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){const _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ba).addScaledVector(pr,h),p}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){wa.subVectors(t,e),mr.subVectors(n,e),Aa.crossVectors(wa,mr);let a=this.direction.dot(Aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);const l=o*this.direction.dot(mr.crossVectors(ii,mr));if(l<0)return null;const c=o*this.direction.dot(wa.cross(ii));if(c<0||l+c>a)return null;const d=-o*ii.dot(Aa);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,g=c*d,_=c*u;t[0]=h+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,g=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-_*u}else if(e.order==="XZY"){const h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Qu)}lookAt(e,t,n){const s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),si.crossVectors(n,Ht),si.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),si.crossVectors(n,Ht)),si.normalize(),gr.crossVectors(Ht,si),s[0]=si.x,s[4]=gr.x,s[8]=Ht.x,s[1]=si.y,s[5]=gr.y,s[9]=Ht.y,s[2]=si.z,s[6]=gr.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],y=n[3],S=n[7],v=n[11],R=n[15],b=s[0],A=s[4],L=s[8],T=s[12],M=s[1],C=s[5],G=s[9],k=s[13],F=s[2],D=s[6],P=s[10],H=s[14],I=s[3],Y=s[7],ee=s[11],ie=s[15];return r[0]=a*b+o*M+l*F+c*I,r[4]=a*A+o*C+l*D+c*Y,r[8]=a*L+o*G+l*P+c*ee,r[12]=a*T+o*k+l*H+c*ie,r[1]=d*b+u*M+h*F+p*I,r[5]=d*A+u*C+h*D+p*Y,r[9]=d*L+u*G+h*P+p*ee,r[13]=d*T+u*k+h*H+p*ie,r[2]=g*b+_*M+m*F+f*I,r[6]=g*A+_*C+m*D+f*Y,r[10]=g*L+_*G+m*P+f*ee,r[14]=g*T+_*k+m*H+f*ie,r[3]=y*b+S*M+v*F+R*I,r[7]=y*A+S*C+v*D+R*Y,r[11]=y*L+S*G+v*P+R*ee,r[15]=y*T+S*k+v*H+R*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*h+n*c*h+s*o*p-n*l*p)+_*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*d-r*l*d)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*d-n*c*d)+f*(-s*o*d-t*l*u+t*o*h+s*a*u-n*a*h+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],y=u*m*c-_*h*c+_*l*p-o*m*p-u*l*f+o*h*f,S=g*h*c-d*m*c-g*l*p+a*m*p+d*l*f-a*h*f,v=d*_*c-g*u*c+g*o*p-a*_*p-d*o*f+a*u*f,R=g*u*l-d*_*l-g*o*h+a*_*h+d*o*m-a*u*m,b=t*y+n*S+s*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=y*A,e[1]=(_*h*r-u*m*r-_*s*p+n*m*p+u*s*f-n*h*f)*A,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*A,e[3]=(u*l*r-o*h*r-u*s*c+n*h*c+o*s*p-n*l*p)*A,e[4]=S*A,e[5]=(d*m*r-g*h*r+g*s*p-t*m*p-d*s*f+t*h*f)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*h*r-d*l*r+d*s*c-t*h*c-a*s*p+t*l*p)*A,e[8]=v*A,e[9]=(g*u*r-d*_*r-g*n*p+t*_*p+d*n*f-t*u*f)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*A,e[11]=(d*o*r-a*u*r-d*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=R*A,e[13]=(d*_*s-g*u*s+g*n*h-t*_*h-d*n*m+t*u*m)*A,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-d*o*s+d*n*l-t*u*l-a*n*h+t*o*h)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,g=r*u,_=a*d,m=a*u,f=o*u,y=l*c,S=l*d,v=l*u,R=n.x,b=n.y,A=n.z;return s[0]=(1-(_+f))*R,s[1]=(p+v)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(p-v)*b,s[5]=(1-(h+f))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+S)*A,s[9]=(m-y)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],on.copy(this);const c=1/r,d=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=d,on.elements[5]*=d,on.elements[6]*=d,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n){const l=this.elements,c=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s);let p,g;if(o===$n)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n){const l=this.elements,c=1/(t-e),d=1/(n-s),u=1/(a-r),h=(t+e)*c,p=(n+s)*d;let g,_;if(o===$n)g=(a+r)*u,_=-2*u;else if(o===Yr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new z,on=new je,ju=new z(0,0,0),Qu=new z(1,1,1),si=new z,gr=new z,Ht=new z,oc=new je,lc=new ar;class Cn{constructor(e=0,t=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ju=0;const cc=new z,Vi=new ar,On=new je,_r=new z,Is=new z,ef=new z,tf=new ar,hc=new z(1,0,0),dc=new z(0,1,0),uc=new z(0,0,1),fc={type:"added"},nf={type:"removed"},Wi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class ft extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new z,t=new Cn,n=new ar,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ue}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(dc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(dc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Is,_r,this.up):On.lookAt(_r,Is,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(On),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ft.DEFAULT_UP=new z(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new z,Bn=new z,Ra=new z,zn=new z,Xi=new z,$i=new z,pc=new z,Pa=new z,La=new z,Ia=new z,Da=new nt,Ua=new nt,Na=new nt;class dn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ln.subVectors(e,t),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ln.subVectors(s,t),Bn.subVectors(n,t),Ra.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(Bn),l=ln.dot(Ra),c=Bn.dot(Bn),d=Bn.dot(Ra),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Da.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(e,t,n,s){return ln.subVectors(n,t),Bn.subVectors(e,t),ln.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),ln.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),$i.subVectors(r,n),Pa.subVectors(e,n);const l=Xi.dot(Pa),c=$i.dot(Pa);if(l<=0&&c<=0)return t.copy(n);La.subVectors(e,s);const d=Xi.dot(La),u=$i.dot(La);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Xi,a);Ia.subVectors(e,r);const p=Xi.dot(Ia),g=$i.dot(Ia);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($i,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return pc.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(pc,o);const f=1/(m+_+h);return a=_*f,o=h*f,t.copy(n).addScaledVector(Xi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=pl(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fa(a,r,e+1/3),this.g=Fa(a,r,e),this.b=Fa(a,r,e-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){const n=zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Xe.fromWorkingColorSpace(bt.copy(this),e),Math.round(Dt(bt.r*255,0,255))*65536+Math.round(Dt(bt.g*255,0,255))*256+Math.round(Dt(bt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(bt.copy(this),t);const n=bt.r,s=bt.g,r=bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=ut){Xe.fromWorkingColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,s=bt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(vr);const n=Ys(ri.h,vr.h,t),s=Ys(ri.s,vr.s,t),r=Ys(ri.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new He;He.NAMES=zh;let sf=0;class bs extends ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Es(),this.name="",this.blending=as,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jt extends bs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new z,xr=new Ge;class gn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}}class kh extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hh extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let rf=0;const Kt=new je,Oa=new ft,qi=new z,Gt=new Ni,Ds=new Ni,vt=new z;class nn extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Hh:kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Gt.min,Ds.min),Gt.expandByPoint(vt),vt.addVectors(Gt.max,Ds.max),Gt.expandByPoint(vt)):(Gt.expandByPoint(Ds.min),Gt.expandByPoint(Ds.max))}Gt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)vt.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),vt.add(qi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new z,l[L]=new z;const c=new z,d=new z,u=new z,h=new Ge,p=new Ge,g=new Ge,_=new z,m=new z;function f(L,T,M){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),d.sub(c),u.sub(c),p.sub(h),g.sub(h);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(C),o[L].add(_),o[T].add(_),o[M].add(_),l[L].add(m),l[T].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,T=y.length;L<T;++L){const M=y[L],C=M.start,G=M.count;for(let k=C,F=C+G;k<F;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const S=new z,v=new z,R=new z,b=new z;function A(L){R.fromBufferAttribute(s,L),b.copy(R);const T=o[L];S.copy(T),S.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(b,T);const C=v.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,C)}for(let L=0,T=y.length;L<T;++L){const M=y[L],C=M.start,G=M.count;for(let k=C,F=C+G;k<F;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,d=new z,u=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new gn(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mc=new je,vi=new ml,Mr=new Ts,gc=new z,Sr=new z,yr=new z,Er=new z,Ba=new z,Tr=new z,_c=new z,br=new z;class ht extends ft{constructor(e=new nn,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(Ba.fromBufferAttribute(u,e),a?Tr.addScaledVector(Ba,d):Tr.addScaledVector(Ba.sub(t),d))}t.add(Tr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(Mr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Mr,gc)===null||vi.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),vi.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,R=S;v<R;v+=3){const b=o.getX(v),A=o.getX(v+1),L=o.getX(v+2);s=wr(this,f,e,n,c,d,u,b,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=wr(this,a,e,n,c,d,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,R=S;v<R;v+=3){const b=v,A=v+1,L=v+2;s=wr(this,f,e,n,c,d,u,b,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,S=m+1,v=m+2;s=wr(this,a,e,n,c,d,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function af(i,e,t,n,s,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(br);return c<t.near||c>t.far?null:{distance:c,point:br.clone(),object:i}}function wr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sr),i.getVertexPosition(l,yr),i.getVertexPosition(c,Er);const d=af(i,e,t,n,Sr,yr,Er,_c);if(d){const u=new z;dn.getBarycoord(_c,Sr,yr,Er,u),s&&(d.uv=dn.getInterpolatedAttribute(s,o,l,c,u,new Ge)),r&&(d.uv1=dn.getInterpolatedAttribute(r,o,l,c,u,new Ge)),a&&(d.normal=dn.getInterpolatedAttribute(a,o,l,c,u,new z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};dn.getNormal(Sr,yr,Er,h.normal),d.face=h,d.barycoord=u}return d}class or extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(u,2));function g(_,m,f,y,S,v,R,b,A,L,T){const M=v/A,C=R/L,G=v/2,k=R/2,F=b/2,D=A+1,P=L+1;let H=0,I=0;const Y=new z;for(let ee=0;ee<P;ee++){const ie=ee*C-k;for(let ve=0;ve<D;ve++){const Ne=ve*M-G;Y[_]=Ne*y,Y[m]=ie*S,Y[f]=F,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[f]=b>0?1:-1,d.push(Y.x,Y.y,Y.z),u.push(ve/A),u.push(1-ee/L),H+=1}}for(let ee=0;ee<L;ee++)for(let ie=0;ie<A;ie++){const ve=h+ie+D*ee,Ne=h+ie+D*(ee+1),$=h+(ie+1)+D*(ee+1),Q=h+(ie+1)+D*ee;l.push(ve,Ne,Q),l.push(Ne,$,Q),I+=6}o.addGroup(p,I,T),p+=I,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pt(i){const e={};for(let t=0;t<i.length;t++){const n=gs(i[t]);for(const s in n)e[s]=n[s]}return e}function of(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const lf={clone:gs,merge:Pt};var cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends bs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Vh extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new z,vc=new Ge,xc=new Ge;class Ot extends Vh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,vc,xc),t.subVectors(xc,vc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,Zi=1;class df extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ot(Yi,Zi,e,t);s.layers=this.layers,this.add(s);const r=new Ot(Yi,Zi,e,t);r.layers=this.layers,this.add(r);const a=new Ot(Yi,Zi,e,t);a.layers=this.layers,this.add(a);const o=new Ot(Yi,Zi,e,t);o.layers=this.layers,this.add(o);const l=new Ot(Yi,Zi,e,t);l.layers=this.layers,this.add(l);const c=new Ot(Yi,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wh extends St{constructor(e,t,n,s,r,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uf extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:ui});r.uniforms.tEquirect.value=t;const a=new ht(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=yn),new df(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const za=new z,ff=new z,pf=new Ue;class li{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=za.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ts,Ar=new z;class _l{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],u=s[6],h=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,m-p,v-f).normalize(),n[1].setComponents(l+r,h+c,m+p,v+f).normalize(),n[2].setComponents(l+a,h+d,m+g,v+y).normalize(),n[3].setComponents(l-a,h-d,m-g,v-y).normalize(),n[4].setComponents(l-o,h-u,m-_,v-S).normalize(),t===$n)n[5].setComponents(l+o,h+u,m+_,v+S).normalize();else if(t===Yr)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){const g=u[h],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Bt extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const y=f*h-a;for(let S=0;S<c;S++){const v=S*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const S=y+c*f,v=y+c*(f+1),R=y+1+c*(f+1),b=y+1+c*f;p.push(S,v,b),p.push(v,R,b)}this.setIndex(p),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.widthSegments,e.heightSegments)}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:xf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:yf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:bf,begin_vertex:wf,beginnormal_vertex:Af,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:Ff,color_pars_vertex:Of,color_vertex:Bf,common:zf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:$f,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Kf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:lp,envmap_vertex:Qf,fog_vertex:Jf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:dp,lights_phong_pars_fragment:up,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:yp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Cp,morphcolor_vertex:Rp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Ip,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Np,normal_pars_vertex:Fp,normal_vertex:Op,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Gp,opaque_fragment:Vp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:$p,dithering_fragment:qp,dithering_pars_fragment:Yp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:Jp,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:dm,uv_pars_vertex:um,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:xm,cube_frag:Mm,depth_vert:Sm,depth_frag:ym,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Am,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Im,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:Fm,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Hm,meshtoon_frag:Gm,points_vert:Vm,points_frag:Wm,shadow_vert:Xm,shadow_frag:$m,sprite_vert:qm,sprite_frag:Ym},re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Mn={basic:{uniforms:Pt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Pt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new He(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Pt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Pt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Pt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new He(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Pt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Pt([re.points,re.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Pt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Pt([re.common,re.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Pt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Pt([re.sprite,re.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Pt([re.common,re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Pt([re.lights,re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Mn.physical={uniforms:Pt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Cr={r:0,b:0,g:0},Mi=new Cn,Zm=new je;function Km(i,e,t,n,s,r,a){const o=new He(0);let l=r===!0?0:1,c,d,u=null,h=0,p=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function _(y){let S=!1;const v=g(y);v===null?f(o,l):v&&v.isColor&&(f(v,1),S=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===la)?(d===void 0&&(d=new ht(new or(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:gs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Mi.copy(S.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(Mi)),d.material.toneMapped=Xe.getTransfer(v.colorSpace)!==et,(u!==v||h!==v.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=v,h=v.version,p=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ht(new Bt(2,2),new Rn({name:"BackgroundMaterial",uniforms:gs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,S){y.getRGB(Cr,Gh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m}}function jm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(M,C,G,k,F){let D=!1;const P=u(k,G,C);r!==P&&(r=P,c(r.object)),D=p(M,k,G,F),D&&g(M,k,G,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(M,C,G,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,C,G){const k=G.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let D=F[C.id];D===void 0&&(D={},F[C.id]=D);let P=D[k];return P===void 0&&(P=h(l()),D[k]=P),P}function h(M){const C=[],G=[],k=[];for(let F=0;F<t;F++)C[F]=0,G[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,C,G,k){const F=r.attributes,D=C.attributes;let P=0;const H=G.getAttributes();for(const I in H)if(H[I].location>=0){const ee=F[I];let ie=D[I];if(ie===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;P++}return r.attributesNum!==P||r.index!==k}function g(M,C,G,k){const F={},D=C.attributes;let P=0;const H=G.getAttributes();for(const I in H)if(H[I].location>=0){let ee=D[I];ee===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));const ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),F[I]=ie,P++}r.attributes=F,r.attributesNum=P,r.index=k}function _(){const M=r.newAttributes;for(let C=0,G=M.length;C<G;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const G=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;G[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),F[M]!==C&&(i.vertexAttribDivisor(M,C),F[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let G=0,k=C.length;G<k;G++)C[G]!==M[G]&&(i.disableVertexAttribArray(G),C[G]=0)}function S(M,C,G,k,F,D,P){P===!0?i.vertexAttribIPointer(M,C,G,F,D):i.vertexAttribPointer(M,C,G,k,F,D)}function v(M,C,G,k){_();const F=k.attributes,D=G.getAttributes(),P=C.defaultAttributeValues;for(const H in D){const I=D[H];if(I.location>=0){let Y=F[H];if(Y===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const ee=Y.normalized,ie=Y.itemSize,ve=e.get(Y);if(ve===void 0)continue;const Ne=ve.buffer,$=ve.type,Q=ve.bytesPerElement,me=$===i.INT||$===i.UNSIGNED_INT||Y.gpuType===al;if(Y.isInterleavedBufferAttribute){const se=Y.data,Ee=se.stride,Ae=Y.offset;if(se.isInstancedInterleavedBuffer){for(let Pe=0;Pe<I.locationSize;Pe++)f(I.location+Pe,se.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<I.locationSize;Pe++)m(I.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Pe=0;Pe<I.locationSize;Pe++)S(I.location+Pe,ie/I.locationSize,$,ee,Ee*Q,(Ae+ie/I.locationSize*Pe)*Q,me)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<I.locationSize;se++)f(I.location+se,Y.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<I.locationSize;se++)m(I.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let se=0;se<I.locationSize;se++)S(I.location+se,ie/I.locationSize,$,ee,ie*Q,ie/I.locationSize*se*Q,me)}}else if(P!==void 0){const ee=P[H];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(I.location,ee);break;case 3:i.vertexAttrib3fv(I.location,ee);break;case 4:i.vertexAttrib4fv(I.location,ee);break;default:i.vertexAttrib1fv(I.location,ee)}}}}y()}function R(){L();for(const M in n){const C=n[M];for(const G in C){const k=C[G];for(const F in k)d(k[F].object),delete k[F];delete C[G]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const G in C){const k=C[G];for(const F in k)d(k[F].object),delete k[F];delete C[G]}delete n[M.id]}function A(M){for(const C in n){const G=n[C];if(G[M.id]===void 0)continue;const k=G[M.id];for(const F in k)d(k[F].object),delete k[F];delete G[M.id]}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Qm(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,n,1)}function l(c,d,u,h){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*h[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function eg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new li,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const y=r?0:n,S=y*4;let v=f.clippingState||null;l.value=v,v=d(g,h,S,p);for(let R=0;R!==S;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function tg(i){let e=new WeakMap;function t(a,o){return o===vo?a.mapping=ds:o===xo&&(a.mapping=us),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===vo||o===xo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new uf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class $h extends Vh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const is=4,Mc=[.125,.215,.35,.446,.526,.582],Ti=20,ka=new $h,Sc=new He;let Ha=null,Ga=0,Va=0,Wa=!1;const yi=(1+Math.sqrt(5))/2,Ki=1/yi,yc=[new z(-yi,Ki,0),new z(yi,Ki,0),new z(-Ki,0,yi),new z(Ki,0,yi),new z(0,yi,-Ki),new z(0,yi,Ki),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ha,Ga,Va),this._renderer.xr.enabled=Wa,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:rr,format:mn,colorSpace:Ss,depthBuffer:!1},s=Tc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,e,t)}return s}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,ka)}_sceneToCubeUV(e,t,n,s){const o=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Sc),d.toneMapping=fi,d.autoClear=!1;const p=new Jt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new ht(new or,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Sc),_=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const S=this._cubeSize;Rr(s,y*S,f>2?S:0,S,S),d.setRenderTarget(s),_&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ds||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ka)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yc[(s-r-1)%yc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ht(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const f=[];let y=0;for(let A=0;A<Ti;++A){const L=A/_,T=Math.exp(-L*L/2);f.push(T),A===0?y+=T:A<m&&(y+=2*T)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-n;const v=this._sizeLods[s],R=3*v*(s>S-is?s-S+is:0),b=4*(this._cubeSize-v);Rr(t,R,b,3*v,2*v),l.setRenderTarget(t),l.render(u,ka)}}function ng(i){const e=[],t=[],n=[];let s=i;const r=i-is+1+Mc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-is?l=Mc[a-i+is-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let b=0;b<p;b++){const A=b%3*2/3-1,L=b>2?0:-1,T=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(T,_*g*b),S.set(h,m*g*b);const M=[b,b,b,b,b,b];v.set(M,f*g*b)}const R=new nn;R.setAttribute("position",new gn(y,_)),R.setAttribute("uv",new gn(S,m)),R.setAttribute("faceIndex",new gn(v,f)),e.push(R),s>is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tc(i,e,t){const n=new Li(i,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ig(i,e,t){const n=new Float32Array(Ti),s=new z(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function bc(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function wc(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function sg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vo||l===xo,d=l===ds||l===us;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ec(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new Ec(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const g in h)e.update(h[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){const h=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let S=0,v=y.length;S<v;S+=3){const R=y[S+0],b=y[S+1],A=y[S+2];h.push(R,b,b,A,A,R)}}else if(g!==void 0){const y=g.array;_=g.version;for(let S=0,v=y.length/3-1;S<v;S+=3){const R=S+0,b=S+1,A=S+2;h.push(R,b,b,A,A,R)}}else return;const m=new(Fh(h)?Hh:kh)(h,1);m.version=_;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function d(u){const h=r.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function og(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*a,g),t.update(p,n,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(h,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*_[y];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function lg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){const n=new WeakMap,s=new nt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const b=new Float32Array(v*R*4*u),A=new Bh(b,v,R,u);A.type=En,A.needsUpdate=!0;const L=S*4;for(let M=0;M<u;M++){const C=m[M],G=f[M],k=y[M],F=v*R*4*M;for(let D=0;D<C.count;D++){const P=D*L;p===!0&&(s.fromBufferAttribute(C,D),b[F+P+0]=s.x,b[F+P+1]=s.y,b[F+P+2]=s.z,b[F+P+3]=0),g===!0&&(s.fromBufferAttribute(G,D),b[F+P+4]=s.x,b[F+P+5]=s.y,b[F+P+6]=s.z,b[F+P+7]=0),_===!0&&(s.fromBufferAttribute(k,D),b[F+P+8]=s.x,b[F+P+9]=s.y,b[F+P+10]=s.z,b[F+P+11]=k.itemSize===4?s.w:1)}}h={count:u,texture:A,size:new Ge(v,R)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function hg(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class qh extends St{constructor(e,t,n,s,r,a,o,l,c,d=os){if(d!==os&&d!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===os&&(n=Pi),n===void 0&&d===ps&&(n=fs),super(null,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yh=new St,Ac=new qh(1,1),Zh=new Bh,Kh=new Zu,jh=new Wh,Cc=[],Rc=[],Pc=new Float32Array(16),Lc=new Float32Array(9),Ic=new Float32Array(4);function ws(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ha(i,e){let t=Rc[e];t===void 0&&(t=new Int32Array(e),Rc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function mg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),_t(t,n)}}function gg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),_t(t,n)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Pc.set(n),i.uniformMatrix4fv(this.addr,!1,Pc),_t(t,n)}}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function yg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ac.compareFunction=Nh,r=Ac):r=Yh,t.setTexture2D(e||r,s)}function Ag(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kh,s)}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function Rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function Pg(i){switch(i){case 5126:return dg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return yg;case 36294:return Eg;case 36295:return Tg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(i,e){i.uniform1fv(this.addr,e)}function Ig(i,e){const t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Dg(i,e){const t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){const t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Ng(i,e){const t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){const t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Og(i,e){const t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bg(i,e){i.uniform1iv(this.addr,e)}function zg(i,e){i.uniform2iv(this.addr,e)}function kg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function Gg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function $g(i,e,t){const n=this.cache,s=e.length,r=ha(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yh,r[a])}function qg(i,e,t){const n=this.cache,s=e.length,r=ha(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kh,r[a])}function Yg(i,e,t){const n=this.cache,s=e.length,r=ha(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jh,r[a])}function Zg(i,e,t){const n=this.cache,s=e.length,r=ha(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zh,r[a])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}class jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}}class Qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Dc(i,e){i.seq.push(e),i.map[e.id]=e}function e0(i,e,t){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),a=Xa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dc(t,c===void 0?new jg(o,i,e):new Qg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jg(o),Dc(t,u)),t=u}}}class Wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);e0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Uc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const t0=37297;let n0=0;function i0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Nc=new Ue;function s0(i){Xe._getMatrix(Nc,Xe.workingColorSpace,i);const e=`mat3( ${Nc.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+i0(i.getShaderSource(e),a)}else return s}function r0(i,e){const t=s0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a0(i,e){let t;switch(e){case lu:t="Linear";break;case cu:t="Reinhard";break;case hu:t="Cineon";break;case Eh:t="ACESFilmic";break;case uu:t="AgX";break;case fu:t="Neutral";break;case du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new z;function o0(){Xe.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function c0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vs(i){return i!==""}function Oc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(d0,f0)}const u0=new Map;function f0(i,e){let t=Oe[e];if(t===void 0){const n=u0.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yo(t)}const p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(p0,m0)}function m0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function g0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function _0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case us:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function x0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case ou:e="ENVMAP_BLENDING_ADD";break}return e}function M0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function S0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=g0(t),c=_0(t),d=v0(t),u=x0(t),h=M0(t),p=l0(t),g=c0(r),_=s.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Oe.tonemapping_pars_fragment:"",t.toneMapping!==fi?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,r0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=Yo(a),a=Oc(a,t),a=Bc(a,t),o=Yo(o),o=Oc(o,t),o=Bc(o,t),a=zc(a),o=zc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=y+m+a,v=y+f+o,R=Uc(s,s.VERTEX_SHADER,S),b=Uc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(b).trim();let D=!0,P=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,b);else{const H=Fc(s,R,"vertex"),I=Fc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+H+`
`+I)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||F==="")&&(P=!1);P&&(C.diagnostics={runnable:D,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(R),s.deleteShader(b),L=new Wr(s,_),T=h0(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,t0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let y0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}}class T0{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}}function b0(i,e,t,n,s,r,a){const o=new gl,l=new E0,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,M,C,G,k){const F=G.fog,D=k.geometry,P=T.isMeshStandardMaterial?G.environment:null,H=(T.isMeshStandardMaterial?t:e).get(T.envMap||P),I=H&&H.mapping===la?H.image.height:null,Y=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=ee!==void 0?ee.length:0;let ve=0;D.morphAttributes.position!==void 0&&(ve=1),D.morphAttributes.normal!==void 0&&(ve=2),D.morphAttributes.color!==void 0&&(ve=3);let Ne,$,Q,me;if(Y){const Ke=Mn[Y];Ne=Ke.vertexShader,$=Ke.fragmentShader}else Ne=T.vertexShader,$=T.fragmentShader,l.update(T),Q=l.getVertexShaderID(T),me=l.getFragmentShaderID(T);const se=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ae=k.isInstancedMesh===!0,Pe=k.isBatchedMesh===!0,it=!!T.map,Be=!!T.matcap,Qe=!!H,N=!!T.aoMap,mt=!!T.lightMap,ze=!!T.bumpMap,ke=!!T.normalMap,ye=!!T.displacementMap,Je=!!T.emissiveMap,we=!!T.metalnessMap,w=!!T.roughnessMap,x=T.anisotropy>0,V=T.clearcoat>0,K=T.dispersion>0,J=T.iridescence>0,Z=T.sheen>0,Te=T.transmission>0,le=x&&!!T.anisotropyMap,ue=V&&!!T.clearcoatMap,We=V&&!!T.clearcoatNormalMap,te=V&&!!T.clearcoatRoughnessMap,fe=J&&!!T.iridescenceMap,Ce=J&&!!T.iridescenceThicknessMap,Re=Z&&!!T.sheenColorMap,pe=Z&&!!T.sheenRoughnessMap,Ve=!!T.specularMap,Fe=!!T.specularColorMap,rt=!!T.specularIntensityMap,U=Te&&!!T.transmissionMap,oe=Te&&!!T.thicknessMap,q=!!T.gradientMap,j=!!T.alphaMap,de=T.alphaTest>0,ce=!!T.alphaHash,Ie=!!T.extensions;let dt=fi;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Et={shaderID:Y,shaderType:T.type,shaderName:T.name,vertexShader:Ne,fragmentShader:$,defines:T.defines,customVertexShaderID:Q,customFragmentShaderID:me,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&k._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&k.instanceColor!==null,instancingMorph:Ae&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ss,alphaToCoverage:!!T.alphaToCoverage,map:it,matcap:Be,envMap:Qe,envMapMode:Qe&&H.mapping,envMapCubeUVHeight:I,aoMap:N,lightMap:mt,bumpMap:ze,normalMap:ke,displacementMap:h&&ye,emissiveMap:Je,normalMapObjectSpace:ke&&T.normalMapType===_u,normalMapTangentSpace:ke&&T.normalMapType===Uh,metalnessMap:we,roughnessMap:w,anisotropy:x,anisotropyMap:le,clearcoat:V,clearcoatMap:ue,clearcoatNormalMap:We,clearcoatRoughnessMap:te,dispersion:K,iridescence:J,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:Z,sheenColorMap:Re,sheenRoughnessMap:pe,specularMap:Ve,specularColorMap:Fe,specularIntensityMap:rt,transmission:Te,transmissionMap:U,thicknessMap:oe,gradientMap:q,opaque:T.transparent===!1&&T.blending===as&&T.alphaToCoverage===!1,alphaMap:j,alphaTest:de,alphaHash:ce,combine:T.combine,mapUv:it&&_(T.map.channel),aoMapUv:N&&_(T.aoMap.channel),lightMapUv:mt&&_(T.lightMap.channel),bumpMapUv:ze&&_(T.bumpMap.channel),normalMapUv:ke&&_(T.normalMap.channel),displacementMapUv:ye&&_(T.displacementMap.channel),emissiveMapUv:Je&&_(T.emissiveMap.channel),metalnessMapUv:we&&_(T.metalnessMap.channel),roughnessMapUv:w&&_(T.roughnessMap.channel),anisotropyMapUv:le&&_(T.anisotropyMap.channel),clearcoatMapUv:ue&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(T.sheenRoughnessMap.channel),specularMapUv:Ve&&_(T.specularMap.channel),specularColorMapUv:Fe&&_(T.specularColorMap.channel),specularIntensityMapUv:rt&&_(T.specularIntensityMap.channel),transmissionMapUv:U&&_(T.transmissionMap.channel),thicknessMapUv:oe&&_(T.thicknessMap.channel),alphaMapUv:j&&_(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ke||x),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!D.attributes.uv&&(it||j),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:k.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:it&&T.map.isVideoTexture===!0&&Xe.getTransfer(T.map.colorSpace)===et,decodeVideoTextureEmissive:Je&&T.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(T.emissiveMap.colorSpace)===et,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Xn,flipSided:T.side===zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ie&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&T.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)M.push(C),M.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(y(M,T),S(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function y(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function S(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){const M=g[T.type];let C;if(M){const G=Mn[M];C=lf.clone(G.uniforms)}else C=T.uniforms;return C}function R(T,M){let C;for(let G=0,k=d.length;G<k;G++){const F=d[G];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new S0(i,M,T,r),d.push(C)),C}function b(T){if(--T.usedTimes===0){const M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function A(T){l.remove(T)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:d,dispose:L}}function w0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,h,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,h,p,g,_,m){const f=a(u,h,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,h,p,g,_,m){const f=a(u,h,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||A0),n.length>1&&n.sort(h||Hc),s.length>1&&s.sort(h||Hc)}function d(){for(let u=e,h=i.length;u<h;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function C0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Gc,i.set(n,[a])):s>=r.length?(a=new Gc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function P0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let L0=0;function I0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D0(i){const e=new R0,t=P0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new je,a=new je;function o(c){let d=0,u=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,S=0,v=0,R=0,b=0,A=0;c.sort(I0);for(let T=0,M=c.length;T<M;T++){const C=c[T],G=C.color,k=C.intensity,F=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=G.r*k,u+=G.g*k,h+=G.b*k;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],k);A++}else if(C.isDirectionalLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,I=t.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=P,p++}else if(C.isSpotLight){const P=e.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(G).multiplyScalar(k),P.distance=F,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[_]=P;const H=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,H.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[_]=H.matrix,C.castShadow){const I=t.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=D,v++}_++}else if(C.isRectAreaLight){const P=e.get(C);P.color.copy(G).multiplyScalar(k),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=P,m++}else if(C.isPointLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const H=C.shadow,I=t.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=P,g++}else if(C.isHemisphereLight){const P=e.get(C);P.skyColor.copy(C.color).multiplyScalar(k),P.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[f]=P,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=A,n.version=L0++)}function l(c,d){let u=0,h=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const S=c[f];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Vc(i){const e=new D0(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function U0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Vc(i),e.set(s,[o])):r>=a.length?(o=new Vc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class N0 extends bs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class F0 extends bs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`;function z0(i,e,t){let n=new _l;const s=new Ge,r=new Ge,a=new nt,o=new N0({depthPacking:gu}),l=new F0,c={},d=t.maxTextureSize,u={[pi]:zt,[zt]:pi,[Xn]:Xn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:O0,fragmentShader:B0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ht(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let f=this.type;this.render=function(b,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const T=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ui),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=f!==kn&&this.type===kn,F=f===kn&&this.type!==kn;for(let D=0,P=b.length;D<P;D++){const H=b[D],I=H.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const Y=I.getFrameExtents();if(s.multiply(Y),r.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,I.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,I.mapSize.y=r.y)),I.map===null||k===!0||F===!0){const ie=this.type!==kn?{minFilter:qt,magFilter:qt}:{};I.map!==null&&I.map.dispose(),I.map=new Li(s.x,s.y,ie),I.map.texture.name=H.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const ee=I.getViewportCount();for(let ie=0;ie<ee;ie++){const ve=I.getViewport(ie);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),G.viewport(a),I.updateMatrices(H,ie),n=I.getFrustum(),v(A,L,I.camera,H,this.type)}I.isPointLightShadow!==!0&&this.type===kn&&y(I,L),I.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,M,C)};function y(b,A){const L=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Li(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,L,h,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,L,p,_,null)}function S(b,A,L,T){let M=null;const C=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=M.uuid,k=A.uuid;let F=c[G];F===void 0&&(F={},c[G]=F);let D=F[k];D===void 0&&(D=M.clone(),F[k]=D,A.addEventListener("dispose",R)),M=D}if(M.visible=A.visible,M.wireframe=A.wireframe,T===kn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=i.properties.get(M);G.light=L}return M}function v(b,A,L,T,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const k=e.update(b),F=b.material;if(Array.isArray(F)){const D=k.groups;for(let P=0,H=D.length;P<H;P++){const I=D[P],Y=F[I.materialIndex];if(Y&&Y.visible){const ee=S(b,Y,T,M);b.onBeforeShadow(i,b,A,L,k,ee,I),i.renderBufferDirect(L,null,k,ee,b,I),b.onAfterShadow(i,b,A,L,k,ee,I)}}}else if(F.visible){const D=S(b,F,T,M);b.onBeforeShadow(i,b,A,L,k,D,null),i.renderBufferDirect(L,null,k,D,b,null),b.onAfterShadow(i,b,A,L,k,D,null)}}const G=b.children;for(let k=0,F=G.length;k<F;k++)v(G[k],A,L,T,M)}function R(b){b.target.removeEventListener("dispose",R);for(const L in c){const T=c[L],M=b.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const k0={[ho]:uo,[fo]:go,[po]:_o,[hs]:mo,[uo]:ho,[go]:fo,[_o]:po,[mo]:hs};function H0(i,e){function t(){let U=!1;const oe=new nt;let q=null;const j=new nt(0,0,0,0);return{setMask:function(de){q!==de&&!U&&(i.colorMask(de,de,de,de),q=de)},setLocked:function(de){U=de},setClear:function(de,ce,Ie,dt,Et){Et===!0&&(de*=dt,ce*=dt,Ie*=dt),oe.set(de,ce,Ie,dt),j.equals(oe)===!1&&(i.clearColor(de,ce,Ie,dt),j.copy(oe))},reset:function(){U=!1,q=null,j.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,q=null,j=null,de=null;return{setReversed:function(ce){if(oe!==ce){const Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);const dt=de;de=null,this.setClear(dt)}oe=ce},getReversed:function(){return oe},setTest:function(ce){ce?se(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ce){q!==ce&&!U&&(i.depthMask(ce),q=ce)},setFunc:function(ce){if(oe&&(ce=k0[ce]),j!==ce){switch(ce){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ce}},setLocked:function(ce){U=ce},setClear:function(ce){de!==ce&&(oe&&(ce=1-ce),i.clearDepth(ce),de=ce)},reset:function(){U=!1,q=null,j=null,de=null,oe=!1}}}function s(){let U=!1,oe=null,q=null,j=null,de=null,ce=null,Ie=null,dt=null,Et=null;return{setTest:function(Ke){U||(Ke?se(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Ke){oe!==Ke&&!U&&(i.stencilMask(Ke),oe=Ke)},setFunc:function(Ke,sn,Dn){(q!==Ke||j!==sn||de!==Dn)&&(i.stencilFunc(Ke,sn,Dn),q=Ke,j=sn,de=Dn)},setOp:function(Ke,sn,Dn){(ce!==Ke||Ie!==sn||dt!==Dn)&&(i.stencilOp(Ke,sn,Dn),ce=Ke,Ie=sn,dt=Dn)},setLocked:function(Ke){U=Ke},setClear:function(Ke){Et!==Ke&&(i.clearStencil(Ke),Et=Ke)},reset:function(){U=!1,oe=null,q=null,j=null,de=null,ce=null,Ie=null,dt=null,Et=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,S=null,v=null,R=null,b=null,A=new He(0,0,0),L=0,T=!1,M=null,C=null,G=null,k=null,F=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,H=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=H>=1):I.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=H>=2);let Y=null,ee={};const ie=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ne=new nt().fromArray(ie),$=new nt().fromArray(ve);function Q(U,oe,q,j){const de=new Uint8Array(4),ce=i.createTexture();i.bindTexture(U,ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<q;Ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(oe+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ce}const me={};me[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(hs),ze(!1),ke($l),se(i.CULL_FACE),N(ui);function se(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Ee(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Ae(U,oe){return u[U]!==oe?(i.bindFramebuffer(U,oe),u[U]=oe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(U,oe){let q=p,j=!1;if(U){q=h.get(oe),q===void 0&&(q=[],h.set(oe,q));const de=U.textures;if(q.length!==de.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ie=de.length;ce<Ie;ce++)q[ce]=i.COLOR_ATTACHMENT0+ce;q.length=de.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function it(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Be={[Ei]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};Be[Xd]=i.MIN,Be[$d]=i.MAX;const Qe={[qd]:i.ZERO,[Yd]:i.ONE,[Zd]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function N(U,oe,q,j,de,ce,Ie,dt,Et,Ke){if(U===ui){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),U!==Gd){if(U!==m||Ke!==T){if((f!==Ei||v!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,v=Ei),Ke)switch(U){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oo:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,b=null,A.set(0,0,0),L=0,m=U,T=Ke}return}de=de||oe,ce=ce||q,Ie=Ie||j,(oe!==f||de!==v)&&(i.blendEquationSeparate(Be[oe],Be[de]),f=oe,v=de),(q!==y||j!==S||ce!==R||Ie!==b)&&(i.blendFuncSeparate(Qe[q],Qe[j],Qe[ce],Qe[Ie]),y=q,S=j,R=ce,b=Ie),(dt.equals(A)===!1||Et!==L)&&(i.blendColor(dt.r,dt.g,dt.b,Et),A.copy(dt),L=Et),m=U,T=!1}function mt(U,oe){U.side===Xn?Ee(i.CULL_FACE):se(i.CULL_FACE);let q=U.side===zt;oe&&(q=!q),ze(q),U.blending===as&&U.transparent===!1?N(ui):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Je(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function ke(U){U!==zd?(se(i.CULL_FACE),U!==C&&(U===$l?i.cullFace(i.BACK):U===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),C=U}function ye(U){U!==G&&(P&&i.lineWidth(U),G=U)}function Je(U,oe,q){U?(se(i.POLYGON_OFFSET_FILL),(k!==oe||F!==q)&&(i.polygonOffset(oe,q),k=oe,F=q)):Ee(i.POLYGON_OFFSET_FILL)}function we(U){U?se(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+D-1),Y!==U&&(i.activeTexture(U),Y=U)}function x(U,oe,q){q===void 0&&(Y===null?q=i.TEXTURE0+D-1:q=Y);let j=ee[q];j===void 0&&(j={type:void 0,texture:void 0},ee[q]=j),(j.type!==U||j.texture!==oe)&&(Y!==q&&(i.activeTexture(q),Y=q),i.bindTexture(U,oe||me[U]),j.type=U,j.texture=oe)}function V(){const U=ee[Y];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(U){Ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ne.copy(U))}function pe(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Ve(U,oe){let q=c.get(oe);q===void 0&&(q=new WeakMap,c.set(oe,q));let j=q.get(U);j===void 0&&(j=i.getUniformBlockIndex(oe,U.name),q.set(U,j))}function Fe(U,oe){const j=c.get(oe).get(U);l.get(oe)!==j&&(i.uniformBlockBinding(oe,j,U.__bindingPointIndex),l.set(oe,j))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Y=null,ee={},u={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,S=null,v=null,R=null,b=null,A=new He(0,0,0),L=0,T=!1,M=null,C=null,G=null,k=null,F=null,Ne.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ee,bindFramebuffer:Ae,drawBuffers:Pe,useProgram:it,setBlending:N,setMaterial:mt,setFlipSided:ze,setCullFace:ke,setLineWidth:ye,setPolygonOffset:Je,setScissorTest:we,activeTexture:w,bindTexture:x,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:fe,texImage3D:Ce,updateUBOMapping:Ve,uniformBlockBinding:Fe,texStorage2D:We,texStorage3D:te,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:le,compressedTexSubImage3D:ue,scissor:Re,viewport:pe,reset:rt}}function Wc(i,e,t,n){const s=G0(n);switch(t){case Ch:return i*e;case Ph:return i*e;case Lh:return i*e*2;case cl:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case Ih:return i*e*2/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case Rh:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case bo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case To:return Math.max(i,8)*Math.max(e,8)/2;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vr:case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case jn:case bh:return{byteLength:1,components:1};case tr:case wh:case rr:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Pi:case al:case En:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function V0(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,d=new WeakMap;let u;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):nr("canvas")}function _(w,x,V){let K=1;const J=we(w);if((J.width>V||J.height>V)&&(K=V/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(K*J.width),Te=Math.floor(K*J.height);u===void 0&&(u=g(Z,Te));const le=x?g(Z,Te):u;return le.width=Z,le.height=Te,le.getContext("2d").drawImage(w,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+Te+")."),le}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,x,V,K,J=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=x;if(x===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),x===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){const Te=J?ca:Xe.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Te===et?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(w,x){let V;return w?x===null||x===Pi||x===fs?V=i.DEPTH24_STENCIL8:x===En?V=i.DEPTH32F_STENCIL8:x===tr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Pi||x===fs?V=i.DEPTH_COMPONENT24:x===En?V=i.DEPTH_COMPONENT32F:x===tr&&(V=i.DEPTH_COMPONENT16),V}function R(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==qt&&w.minFilter!==yn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function b(w){const x=w.target;x.removeEventListener("dispose",b),L(x),x.isVideoTexture&&d.delete(x)}function A(w){const x=w.target;x.removeEventListener("dispose",A),M(x)}function L(w){const x=n.get(w);if(x.__webglInit===void 0)return;const V=w.source,K=h.get(V);if(K){const J=K[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(w),Object.keys(K).length===0&&h.delete(V)}n.remove(w)}function T(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const V=w.source,K=h.get(V);delete K[x.__cacheKey],a.memory.textures--}function M(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let J=0;J<x.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[K][J]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=w.textures;for(let K=0,J=V.length;K<J;K++){const Z=n.get(V[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(w)}let C=0;function G(){C=0}function k(){const w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function F(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function D(w,x){const V=n.get(w);if(w.isVideoTexture&&ye(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){const K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,w,x);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function P(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){$(V,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function H(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){$(V,w,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function I(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}const Y={[Mo]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},ee={[qt]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},ie={[vu]:i.NEVER,[Tu]:i.ALWAYS,[xu]:i.LESS,[Nh]:i.LEQUAL,[Mu]:i.EQUAL,[Eu]:i.GEQUAL,[Su]:i.GREATER,[yu]:i.NOTEQUAL};function ve(w,x){if(x.type===En&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===yn||x.magFilter===xa||x.magFilter===hr||x.magFilter===wi||x.minFilter===yn||x.minFilter===xa||x.minFilter===hr||x.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Y[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Y[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Y[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ee[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ee[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qt||x.minFilter!==hr&&x.minFilter!==wi||x.type===En&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ne(w,x){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",b));const K=x.source;let J=h.get(K);J===void 0&&(J={},h.set(K,J));const Z=F(x);if(Z!==w.__cacheKey){J[Z]===void 0&&(J[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),J[Z].usedTimes++;const Te=J[w.__cacheKey];Te!==void 0&&(J[w.__cacheKey].usedTimes--,Te.usedTimes===0&&T(x)),w.__cacheKey=Z,w.__webglTexture=J[Z].texture}return V}function $(w,x,V){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);const J=Ne(w,x),Z=x.source;t.bindTexture(K,w.__webglTexture,i.TEXTURE0+V);const Te=n.get(Z);if(Z.version!==Te.__version||J===!0){t.activeTexture(i.TEXTURE0+V);const le=Xe.getPrimaries(Xe.workingColorSpace),ue=x.colorSpace===di?null:Xe.getPrimaries(x.colorSpace),We=x.colorSpace===di||le===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let te=_(x.image,!1,s.maxTextureSize);te=Je(x,te);const fe=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type);let Re=S(x.internalFormat,fe,Ce,x.colorSpace,x.isVideoTexture);ve(K,x);let pe;const Ve=x.mipmaps,Fe=x.isVideoTexture!==!0,rt=Te.__version===void 0||J===!0,U=Z.dataReady,oe=R(x,te);if(x.isDepthTexture)Re=v(x.format===ps,x.type),rt&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,fe,Ce,null));else if(x.isDataTexture)if(Ve.length>0){Fe&&rt&&t.texStorage2D(i.TEXTURE_2D,oe,Re,Ve[0].width,Ve[0].height);for(let q=0,j=Ve.length;q<j;q++)pe=Ve[q],Fe?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(i.TEXTURE_2D,q,Re,pe.width,pe.height,0,fe,Ce,pe.data);x.generateMipmaps=!1}else Fe?(rt&&t.texStorage2D(i.TEXTURE_2D,oe,Re,te.width,te.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,fe,Ce,te.data)):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,fe,Ce,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Fe&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Re,Ve[0].width,Ve[0].height,te.depth);for(let q=0,j=Ve.length;q<j;q++)if(pe=Ve[q],x.format!==mn)if(fe!==null)if(Fe){if(U)if(x.layerUpdates.size>0){const de=Wc(pe.width,pe.height,x.format,x.type);for(const ce of x.layerUpdates){const Ie=pe.data.subarray(ce*de/pe.data.BYTES_PER_ELEMENT,(ce+1)*de/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ce,pe.width,pe.height,1,fe,Ie)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pe.width,pe.height,te.depth,fe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Re,pe.width,pe.height,te.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pe.width,pe.height,te.depth,fe,Ce,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Re,pe.width,pe.height,te.depth,0,fe,Ce,pe.data)}else{Fe&&rt&&t.texStorage2D(i.TEXTURE_2D,oe,Re,Ve[0].width,Ve[0].height);for(let q=0,j=Ve.length;q<j;q++)pe=Ve[q],x.format!==mn?fe!==null?Fe?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Re,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(i.TEXTURE_2D,q,Re,pe.width,pe.height,0,fe,Ce,pe.data)}else if(x.isDataArrayTexture)if(Fe){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Re,te.width,te.height,te.depth),U)if(x.layerUpdates.size>0){const q=Wc(te.width,te.height,x.format,x.type);for(const j of x.layerUpdates){const de=te.data.subarray(j*q/te.data.BYTES_PER_ELEMENT,(j+1)*q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,fe,Ce,de)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ce,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,fe,Ce,te.data);else if(x.isData3DTexture)Fe?(rt&&t.texStorage3D(i.TEXTURE_3D,oe,Re,te.width,te.height,te.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ce,te.data)):t.texImage3D(i.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,fe,Ce,te.data);else if(x.isFramebufferTexture){if(rt)if(Fe)t.texStorage2D(i.TEXTURE_2D,oe,Re,te.width,te.height);else{let q=te.width,j=te.height;for(let de=0;de<oe;de++)t.texImage2D(i.TEXTURE_2D,de,Re,q,j,0,fe,Ce,null),q>>=1,j>>=1}}else if(Ve.length>0){if(Fe&&rt){const q=we(Ve[0]);t.texStorage2D(i.TEXTURE_2D,oe,Re,q.width,q.height)}for(let q=0,j=Ve.length;q<j;q++)pe=Ve[q],Fe?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,fe,Ce,pe):t.texImage2D(i.TEXTURE_2D,q,Re,fe,Ce,pe);x.generateMipmaps=!1}else if(Fe){if(rt){const q=we(te);t.texStorage2D(i.TEXTURE_2D,oe,Re,q.width,q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ce,te)}else t.texImage2D(i.TEXTURE_2D,0,Re,fe,Ce,te);m(x)&&f(K),Te.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Q(w,x,V){if(x.image.length!==6)return;const K=Ne(w,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);const Z=n.get(J);if(J.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+V);const Te=Xe.getPrimaries(Xe.workingColorSpace),le=x.colorSpace===di?null:Xe.getPrimaries(x.colorSpace),ue=x.colorSpace===di||Te===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const We=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!We&&!te?fe[j]=_(x.image[j],!0,s.maxCubemapSize):fe[j]=te?x.image[j].image:x.image[j],fe[j]=Je(x,fe[j]);const Ce=fe[0],Re=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),Ve=S(x.internalFormat,Re,pe,x.colorSpace),Fe=x.isVideoTexture!==!0,rt=Z.__version===void 0||K===!0,U=J.dataReady;let oe=R(x,Ce);ve(i.TEXTURE_CUBE_MAP,x);let q;if(We){Fe&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ve,Ce.width,Ce.height);for(let j=0;j<6;j++){q=fe[j].mipmaps;for(let de=0;de<q.length;de++){const ce=q[de];x.format!==mn?Re!==null?Fe?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,0,0,ce.width,ce.height,Re,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,Ve,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,0,0,ce.width,ce.height,Re,pe,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,Ve,ce.width,ce.height,0,Re,pe,ce.data)}}}else{if(q=x.mipmaps,Fe&&rt){q.length>0&&oe++;const j=we(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ve,j.width,j.height)}for(let j=0;j<6;j++)if(te){Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,Re,pe,fe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,fe[j].width,fe[j].height,0,Re,pe,fe[j].data);for(let de=0;de<q.length;de++){const Ie=q[de].image[j].image;Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,0,0,Ie.width,Ie.height,Re,pe,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,Ve,Ie.width,Ie.height,0,Re,pe,Ie.data)}}else{Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Re,pe,fe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,Re,pe,fe[j]);for(let de=0;de<q.length;de++){const ce=q[de];Fe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,0,0,Re,pe,ce.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,Ve,Re,pe,ce.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Z.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function me(w,x,V,K,J,Z){const Te=r.convert(V.format,V.colorSpace),le=r.convert(V.type),ue=S(V.internalFormat,Te,le,V.colorSpace),We=n.get(x),te=n.get(V);if(te.__renderTarget=x,!We.__hasExternalTextures){const fe=Math.max(1,x.width>>Z),Ce=Math.max(1,x.height>>Z);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Z,ue,fe,Ce,x.depth,0,Te,le,null):t.texImage2D(J,Z,ue,fe,Ce,0,Te,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ke(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,te.__webglTexture,0,ze(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,te.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(w,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const K=x.depthTexture,J=K&&K.isDepthTexture?K.type:null,Z=v(x.stencilBuffer,J),Te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ze(x);ke(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Z,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,w)}else{const K=x.textures;for(let J=0;J<K.length;J++){const Z=K[J],Te=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),ue=S(Z.internalFormat,Te,le,Z.colorSpace),We=ze(x);V&&ke(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ue,x.width,x.height):ke(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),D(x.depthTexture,0);const J=K.__webglTexture,Z=ze(x);if(x.depthTexture.format===os)ke(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===ps)ke(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ae(w){const x=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const K=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=K}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ee(x.__webglFramebuffer,w)}else if(V){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),se(x.__webglDepthbuffer[K],w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),se(x.__webglDepthbuffer,w,!1);else{const K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(w,x,V){const K=n.get(w);x!==void 0&&me(K.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ae(w)}function it(w){const x=w.texture,V=n.get(w),K=n.get(x);w.addEventListener("dispose",A);const J=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Te=J.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let ue=0;ue<x.mipmaps.length;ue++)V.__webglFramebuffer[le][ue]=i.createFramebuffer()}else V.__webglFramebuffer[le]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)V.__webglFramebuffer[le]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Te)for(let le=0,ue=J.length;le<ue;le++){const We=n.get(J[le]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ke(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){const ue=J[le];V.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[le]);const We=r.convert(ue.format,ue.colorSpace),te=r.convert(ue.type),fe=S(ue.internalFormat,We,te,ue.colorSpace,w.isXRRenderTarget===!0),Ce=ze(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,V.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ve(i.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)me(V.__webglFramebuffer[le][ue],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else me(V.__webglFramebuffer[le],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let le=0,ue=J.length;le<ue;le++){const We=J[le],te=n.get(We);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),ve(i.TEXTURE_2D,We),me(V.__webglFramebuffer,w,We,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(We)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(le=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),ve(le,x),x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)me(V.__webglFramebuffer[ue],w,x,i.COLOR_ATTACHMENT0,le,ue);else me(V.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,le,0);m(x)&&f(le),t.unbindTexture()}w.depthBuffer&&Ae(w)}function Be(w){const x=w.textures;for(let V=0,K=x.length;V<K;V++){const J=x[V];if(m(J)){const Z=y(w),Te=n.get(J).__webglTexture;t.bindTexture(Z,Te),f(Z),t.unbindTexture()}}}const Qe=[],N=[];function mt(w){if(w.samples>0){if(ke(w)===!1){const x=w.textures,V=w.width,K=w.height;let J=i.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(w),le=x.length>1;if(le)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ue]);const We=n.get(x[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,J,i.NEAREST),l===!0&&(Qe.length=0,N.length=0,Qe.push(i.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Qe.push(Z),N.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ue]);const We=n.get(x[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ze(w){return Math.min(s.maxSamples,w.samples)}function ke(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ye(w){const x=a.render.frame;d.get(w)!==x&&(d.set(w,x),w.update())}function Je(w,x){const V=w.colorSpace,K=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Ss&&V!==di&&(Xe.getTransfer(V)===et?(K!==mn||J!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function we(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=D,this.setTexture2DArray=P,this.setTexture3D=H,this.setTextureCube=I,this.rebindTextures=Pe,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ke}function W0(i,e){function t(n,s=di){let r;const a=Xe.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===mn)return i.RGBA;if(n===Ph)return i.LUMINANCE;if(n===Lh)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Hr||n===Gr)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Eo||n===To||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Ao||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Ao)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Po||n===Lo||n===Io||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===Vo||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vr)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Xo||n===$o||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class X0 extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ws extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ws;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`;class Z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new St,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:q0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K0 extends ys{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null;const _=new Z0,m=t.getContextAttributes();let f=null,y=null;const S=[],v=[],R=new Ge;let b=null;const A=new Ot;A.viewport=new nt;const L=new Ot;L.viewport=new nt;const T=[A,L],M=new X0;let C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=S[$];return Q===void 0&&(Q=new $a,S[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=S[$];return Q===void 0&&(Q=new $a,S[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=S[$];return Q===void 0&&(Q=new $a,S[$]=Q),Q.getHandSpace()};function k($){const Q=v.indexOf($.inputSource);if(Q===-1)return;const me=S[Q];me!==void 0&&(me.update($.inputSource,$.frame,c||a),me.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",D);for(let $=0;$<S.length;$++){const Q=v[$];Q!==null&&(v[$]=null,S[$].disconnect(Q))}C=null,G=null,_.reset(),e.setRenderTarget(f),p=null,h=null,u=null,s=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Li(p.framebufferWidth,p.framebufferHeight,{format:mn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,me=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?ps:os,me=m.stencil?fs:Pi);const Ee={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),h=u.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Li(h.textureWidth,h.textureHeight,{format:mn,type:jn,depthTexture:new qh(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D($){for(let Q=0;Q<$.removed.length;Q++){const me=$.removed[Q],se=v.indexOf(me);se>=0&&(v[se]=null,S[se].disconnect(me))}for(let Q=0;Q<$.added.length;Q++){const me=$.added[Q];let se=v.indexOf(me);if(se===-1){for(let Ae=0;Ae<S.length;Ae++)if(Ae>=v.length){v.push(me),se=Ae;break}else if(v[Ae]===null){v[Ae]=me,se=Ae;break}if(se===-1)break}const Ee=S[se];Ee&&Ee.connect(me)}}const P=new z,H=new z;function I($,Q,me){P.setFromMatrixPosition(Q.matrixWorld),H.setFromMatrixPosition(me.matrixWorld);const se=P.distanceTo(H),Ee=Q.projectionMatrix.elements,Ae=me.projectionMatrix.elements,Pe=Ee[14]/(Ee[10]-1),it=Ee[14]/(Ee[10]+1),Be=(Ee[9]+1)/Ee[5],Qe=(Ee[9]-1)/Ee[5],N=(Ee[8]-1)/Ee[0],mt=(Ae[8]+1)/Ae[0],ze=Pe*N,ke=Pe*mt,ye=se/(-N+mt),Je=ye*-N;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Je),$.translateZ(ye),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const we=Pe+ye,w=it+ye,x=ze-Je,V=ke+(se-Je),K=Be*it/w*we,J=Qe*it/w*we;$.projectionMatrix.makePerspective(x,V,K,J,we,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Y($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,me=$.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(me=_.depthFar)),M.near=L.near=A.near=Q,M.far=L.far=A.far=me,(C!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,G=M.far),A.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const se=$.parent,Ee=M.cameras;Y(M,se);for(let Ae=0;Ae<Ee.length;Ae++)Y(Ee[Ae],se);Ee.length===2?I(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),ee($,M,se)};function ee($,Q,me){me===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ms*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ie=null;function ve($,Q){if(d=Q.getViewerPose(c||a),g=Q,d!==null){const me=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let se=!1;me.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let Ae=0;Ae<me.length;Ae++){const Pe=me[Ae];let it=null;if(p!==null)it=p.getViewport(Pe);else{const Qe=u.getViewSubImage(h,Pe);it=Qe.viewport,Ae===0&&(e.setRenderTargetTextures(y,Qe.colorTexture,h.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(y))}let Be=T[Ae];Be===void 0&&(Be=new Ot,Be.layers.enable(Ae),Be.viewport=new nt,T[Ae]=Be),Be.matrix.fromArray(Pe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Pe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(it.x,it.y,it.width,it.height),Ae===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(Be)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Ae=u.getDepthInformation(me[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,s.renderState)}}for(let me=0;me<S.length;me++){const se=v[me],Ee=S[me];se!==null&&Ee!==void 0&&Ee.update(se,Q,c||a)}ie&&ie($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ne=new Xh;Ne.setAnimationLoop(ve),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}}const Si=new Cn,j0=new je;function Q0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Gh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,Si.copy(v),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Si)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J0(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const v=S.program;n.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(g(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(y,R);const b=e.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function d(y){const S=u();y.__bindingPointIndex=S;const v=i.createBuffer(),R=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,A=v.length;b<A;b++){const L=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,M=L.length;T<M;T++){const C=L[T];if(p(C,b,T,R)===!0){const G=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let D=0;D<k.length;D++){const P=k[D],H=_(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,G+F,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,F),F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,S,v,R){const b=y.value,A=S+"_"+v;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const L=R[A];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return R[A]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(y){const S=y.uniforms;let v=0;const R=16;for(let A=0,L=S.length;A<L;A++){const T=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,C=T.length;M<C;M++){const G=T[M],k=Array.isArray(G.value)?G.value:[G.value];for(let F=0,D=k.length;F<D;F++){const P=k[F],H=_(P),I=v%R,Y=I%H.boundary,ee=I+Y;v+=Y,ee!==0&&R-ee<H.storage&&(v+=R-ee),G.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=H.storage}}}const b=v%R;return b>0&&(v+=R-b),y.__size=v,y.__cache={},this}function _(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class e_{constructor(e={}){const{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=fi,this.toneMappingExposure=1;const v=this;let R=!1,b=0,A=0,L=null,T=-1,M=null;const C=new nt,G=new nt;let k=null;const F=new He(0);let D=0,P=t.width,H=t.height,I=1,Y=null,ee=null;const ie=new nt(0,0,P,H),ve=new nt(0,0,P,H);let Ne=!1;const $=new _l;let Q=!1,me=!1;const se=new je,Ee=new je,Ae=new z,Pe=new nt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Qe(){return L===null?I:1}let N=n;function mt(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ce,!1),N===null){const O="webgl2";if(N=mt(O,E),N===null)throw mt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,ke,ye,Je,we,w,x,V,K,J,Z,Te,le,ue,We,te,fe,Ce,Re,pe,Ve,Fe,rt,U;function oe(){ze=new rg(N),ze.init(),Fe=new W0(N,ze),ke=new Jm(N,ze,e,Fe),ye=new H0(N,ze),ke.reverseDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Je=new lg(N),we=new w0,w=new V0(N,ze,ye,we,ke,Fe,Je),x=new tg(v),V=new sg(v),K=new mf(N),rt=new jm(N,K),J=new ag(N,K,Je,rt),Z=new hg(N,J,K,Je),Re=new cg(N,ke,w),te=new eg(we),Te=new b0(v,x,V,ze,ke,rt,te),le=new Q0(v,we),ue=new C0,We=new U0(ze),Ce=new Km(v,x,V,ye,Z,p,l),fe=new z0(v,Z,ke),U=new J0(N,Je,ke,ye),pe=new Qm(N,ze,Je),Ve=new og(N,ze,Je),Je.programs=Te.programs,v.capabilities=ke,v.extensions=ze,v.properties=we,v.renderLists=ue,v.shadowMap=fe,v.state=ye,v.info=Je}oe();const q=new K0(v,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(E){E!==void 0&&(I=E,this.setSize(P,H,!1))},this.getSize=function(E){return E.set(P,H)},this.setSize=function(E,O,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,H=O,t.width=Math.floor(E*I),t.height=Math.floor(O*I),W===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(P*I,H*I).floor()},this.setDrawingBufferSize=function(E,O,W){P=E,H=O,I=W,t.width=Math.floor(E*W),t.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,O,W,X){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,O,W,X),ye.viewport(C.copy(ie).multiplyScalar(I).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,O,W,X){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,O,W,X),ye.scissor(G.copy(ve).multiplyScalar(I).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){ye.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(E=!0,O=!0,W=!0){let X=0;if(E){let B=!1;if(L!==null){const ne=L.texture.format;B=ne===ul||ne===dl||ne===hl}if(B){const ne=L.texture.type,he=ne===jn||ne===Pi||ne===tr||ne===fs||ne===ol||ne===ll,xe=Ce.getClearColor(),Me=Ce.getClearAlpha(),Le=xe.r,De=xe.g,Se=xe.b;he?(g[0]=Le,g[1]=De,g[2]=Se,g[3]=Me,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Le,_[1]=De,_[2]=Se,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else X|=N.COLOR_BUFFER_BIT}O&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ue.dispose(),We.dispose(),we.dispose(),x.dispose(),V.dispose(),Z.dispose(),rt.dispose(),U.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Bl),q.removeEventListener("sessionend",zl),mi.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Je.autoReset,O=fe.enabled,W=fe.autoUpdate,X=fe.needsUpdate,B=fe.type;oe(),Je.autoReset=E,fe.enabled=O,fe.autoUpdate=W,fe.needsUpdate=X,fe.type=B}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ie(E){const O=E.target;O.removeEventListener("dispose",Ie),dt(O)}function dt(E){Et(E),we.remove(E)}function Et(E){const O=we.get(E).programs;O!==void 0&&(O.forEach(function(W){Te.releaseProgram(W)}),E.isShaderMaterial&&Te.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,X,B,ne){O===null&&(O=it);const he=B.isMesh&&B.matrixWorld.determinant()<0,xe=Fd(E,O,W,X,B);ye.setMaterial(X,he);let Me=W.index,Le=1;if(X.wireframe===!0){if(Me=J.getWireframeAttribute(W),Me===void 0)return;Le=2}const De=W.drawRange,Se=W.attributes.position;let $e=De.start*Le,at=(De.start+De.count)*Le;ne!==null&&($e=Math.max($e,ne.start*Le),at=Math.min(at,(ne.start+ne.count)*Le)),Me!==null?($e=Math.max($e,0),at=Math.min(at,Me.count)):Se!=null&&($e=Math.max($e,0),at=Math.min(at,Se.count));const ot=at-$e;if(ot<0||ot===1/0)return;rt.setup(B,X,xe,W,Me);let Nt,Ye=pe;if(Me!==null&&(Nt=K.get(Me),Ye=Ve,Ye.setIndex(Nt)),B.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*Qe()),Ye.setMode(N.LINES)):Ye.setMode(N.TRIANGLES);else if(B.isLine){let be=X.linewidth;be===void 0&&(be=1),ye.setLineWidth(be*Qe()),B.isLineSegments?Ye.setMode(N.LINES):B.isLineLoop?Ye.setMode(N.LINE_LOOP):Ye.setMode(N.LINE_STRIP)}else B.isPoints?Ye.setMode(N.POINTS):B.isSprite&&Ye.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ye.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))Ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const be=B._multiDrawStarts,Un=B._multiDrawCounts,Ze=B._multiDrawCount,rn=Me?K.get(Me).bytesPerElement:1,Fi=we.get(X).currentProgram.getUniforms();for(let kt=0;kt<Ze;kt++)Fi.setValue(N,"_gl_DrawID",kt),Ye.render(be[kt]/rn,Un[kt])}else if(B.isInstancedMesh)Ye.renderInstances($e,ot,B.count);else if(W.isInstancedBufferGeometry){const be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Un=Math.min(W.instanceCount,be);Ye.renderInstances($e,ot,Un)}else Ye.render($e,ot)};function Ke(E,O,W){E.transparent===!0&&E.side===Xn&&E.forceSinglePass===!1?(E.side=zt,E.needsUpdate=!0,cr(E,O,W),E.side=pi,E.needsUpdate=!0,cr(E,O,W),E.side=Xn):cr(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),f=We.get(W),f.init(O),S.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ne=B.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){const xe=ne[he];Ke(xe,W,B),X.add(xe)}else Ke(ne,W,B),X.add(ne)}),S.pop(),f=null,X},this.compileAsync=function(E,O,W=null){const X=this.compile(E,O,W);return new Promise(B=>{function ne(){if(X.forEach(function(he){we.get(he).currentProgram.isReady()&&X.delete(he)}),X.size===0){B(E);return}setTimeout(ne,10)}ze.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let sn=null;function Dn(E){sn&&sn(E)}function Bl(){mi.stop()}function zl(){mi.start()}const mi=new Xh;mi.setAnimationLoop(Dn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(E){sn=E,q.setAnimationLoop(E),E===null?mi.stop():mi.start()},q.addEventListener("sessionstart",Bl),q.addEventListener("sessionend",zl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,L),f=We.get(E,S.length),f.init(O),S.push(f),Ee.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Ee),me=this.localClippingEnabled,Q=te.init(this.clippingPlanes,me),m=ue.get(E,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ne=v.xr.getDepthSensingMesh();ne!==null&&va(ne,O,-1/0,v.sortObjects)}va(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Y,ee),Be=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Be&&Ce.addToRenderList(m,E),this.info.render.frame++,Q===!0&&te.beginShadows();const W=f.state.shadowsArray;fe.render(W,E,O),Q===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ne=O.cameras;if(B.length>0)for(let he=0,xe=ne.length;he<xe;he++){const Me=ne[he];Hl(X,B,E,Me)}Be&&Ce.render(E);for(let he=0,xe=ne.length;he<xe;he++){const Me=ne[he];kl(m,E,Me,Me.viewport)}}else B.length>0&&Hl(X,B,E,O),Be&&Ce.render(E),kl(m,E,O);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,O),rt.resetDefaultState(),T=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],Q===!0&&te.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function va(E,O,W,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){X&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);const he=Z.update(E),xe=E.material;xe.visible&&m.push(E,he,xe,W,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const he=Z.update(E),xe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Pe.copy(he.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(xe)){const Me=he.groups;for(let Le=0,De=Me.length;Le<De;Le++){const Se=Me[Le],$e=xe[Se.materialIndex];$e&&$e.visible&&m.push(E,he,$e,W,Pe.z,Se)}}else xe.visible&&m.push(E,he,xe,W,Pe.z,null)}}const ne=E.children;for(let he=0,xe=ne.length;he<xe;he++)va(ne[he],O,W,X)}function kl(E,O,W,X){const B=E.opaque,ne=E.transmissive,he=E.transparent;f.setupLightsView(W),Q===!0&&te.setGlobalState(v.clippingPlanes,W),X&&ye.viewport(C.copy(X)),B.length>0&&lr(B,O,W),ne.length>0&&lr(ne,O,W),he.length>0&&lr(he,O,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Hl(E,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Li(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?rr:jn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const ne=f.state.transmissionRenderTarget[X.id],he=X.viewport||C;ne.setSize(he.z,he.w);const xe=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Be&&Ce.render(W);const Me=v.toneMapping;v.toneMapping=fi;const Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Q===!0&&te.setGlobalState(v.clippingPlanes,X),lr(E,W,X),w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne),ze.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Se=0,$e=O.length;Se<$e;Se++){const at=O[Se],ot=at.object,Nt=at.geometry,Ye=at.material,be=at.group;if(Ye.side===Xn&&ot.layers.test(X.layers)){const Un=Ye.side;Ye.side=zt,Ye.needsUpdate=!0,Gl(ot,W,X,Nt,Ye,be),Ye.side=Un,Ye.needsUpdate=!0,De=!0}}De===!0&&(w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne))}v.setRenderTarget(xe),v.setClearColor(F,D),Le!==void 0&&(X.viewport=Le),v.toneMapping=Me}function lr(E,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ne=E.length;B<ne;B++){const he=E[B],xe=he.object,Me=he.geometry,Le=X===null?he.material:X,De=he.group;xe.layers.test(W.layers)&&Gl(xe,O,W,Me,Le,De)}}function Gl(E,O,W,X,B,ne){E.onBeforeRender(v,O,W,X,B,ne),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,W,X,E,ne),B.transparent===!0&&B.side===Xn&&B.forceSinglePass===!1?(B.side=zt,B.needsUpdate=!0,v.renderBufferDirect(W,O,X,B,E,ne),B.side=pi,B.needsUpdate=!0,v.renderBufferDirect(W,O,X,B,E,ne),B.side=Xn):v.renderBufferDirect(W,O,X,B,E,ne),E.onAfterRender(v,O,W,X,B,ne)}function cr(E,O,W){O.isScene!==!0&&(O=it);const X=we.get(E),B=f.state.lights,ne=f.state.shadowsArray,he=B.state.version,xe=Te.getParameters(E,B.state,ne,O,W),Me=Te.getProgramCacheKey(xe);let Le=X.programs;X.environment=E.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(E.isMeshStandardMaterial?V:x).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Ie),Le=new Map,X.programs=Le);let De=Le.get(Me);if(De!==void 0){if(X.currentProgram===De&&X.lightsStateVersion===he)return Wl(E,xe),De}else xe.uniforms=Te.getUniforms(E),E.onBeforeCompile(xe,v),De=Te.acquireProgram(xe,Me),Le.set(Me,De),X.uniforms=xe.uniforms;const Se=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=te.uniform),Wl(E,xe),X.needsLights=Bd(E),X.lightsStateVersion=he,X.needsLights&&(Se.ambientLightColor.value=B.state.ambient,Se.lightProbe.value=B.state.probe,Se.directionalLights.value=B.state.directional,Se.directionalLightShadows.value=B.state.directionalShadow,Se.spotLights.value=B.state.spot,Se.spotLightShadows.value=B.state.spotShadow,Se.rectAreaLights.value=B.state.rectArea,Se.ltc_1.value=B.state.rectAreaLTC1,Se.ltc_2.value=B.state.rectAreaLTC2,Se.pointLights.value=B.state.point,Se.pointLightShadows.value=B.state.pointShadow,Se.hemisphereLights.value=B.state.hemi,Se.directionalShadowMap.value=B.state.directionalShadowMap,Se.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Se.spotShadowMap.value=B.state.spotShadowMap,Se.spotLightMatrix.value=B.state.spotLightMatrix,Se.spotLightMap.value=B.state.spotLightMap,Se.pointShadowMap.value=B.state.pointShadowMap,Se.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=De,X.uniformsList=null,De}function Vl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Wr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Wl(E,O){const W=we.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Fd(E,O,W,X,B){O.isScene!==!0&&(O=it),w.resetTextureUnits();const ne=O.fog,he=X.isMeshStandardMaterial?O.environment:null,xe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ss,Me=(X.isMeshStandardMaterial?V:x).get(X.envMap||he),Le=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,De=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Se=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,at=!!W.morphAttributes.color;let ot=fi;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ot=v.toneMapping);const Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=Nt!==void 0?Nt.length:0,be=we.get(X),Un=f.state.lights;if(Q===!0&&(me===!0||E!==M)){const Zt=E===M&&X.id===T;te.setState(X,E,Zt)}let Ze=!1;X.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Un.state.version||be.outputColorSpace!==xe||B.isBatchedMesh&&be.batching===!1||!B.isBatchedMesh&&be.batching===!0||B.isBatchedMesh&&be.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&be.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&be.instancing===!1||!B.isInstancedMesh&&be.instancing===!0||B.isSkinnedMesh&&be.skinning===!1||!B.isSkinnedMesh&&be.skinning===!0||B.isInstancedMesh&&be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&be.instancingMorph===!1&&B.morphTexture!==null||be.envMap!==Me||X.fog===!0&&be.fog!==ne||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==te.numPlanes||be.numIntersection!==te.numIntersection)||be.vertexAlphas!==Le||be.vertexTangents!==De||be.morphTargets!==Se||be.morphNormals!==$e||be.morphColors!==at||be.toneMapping!==ot||be.morphTargetsCount!==Ye)&&(Ze=!0):(Ze=!0,be.__version=X.version);let rn=be.currentProgram;Ze===!0&&(rn=cr(X,O,B));let Fi=!1,kt=!1,Cs=!1;const lt=rn.getUniforms(),vn=be.uniforms;if(ye.useProgram(rn.program)&&(Fi=!0,kt=!0,Cs=!0),X.id!==T&&(T=X.id,kt=!0),Fi||M!==E){ye.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),Vu(se),Wu(se),lt.setValue(N,"projectionMatrix",se)):lt.setValue(N,"projectionMatrix",E.projectionMatrix),lt.setValue(N,"viewMatrix",E.matrixWorldInverse);const Jn=lt.map.cameraPosition;Jn!==void 0&&Jn.setValue(N,Ae.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,kt=!0,Cs=!0)}if(B.isSkinnedMesh){lt.setOptional(N,B,"bindMatrix"),lt.setOptional(N,B,"bindMatrixInverse");const Zt=B.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),lt.setValue(N,"boneTexture",Zt.boneTexture,w))}B.isBatchedMesh&&(lt.setOptional(N,B,"batchingTexture"),lt.setValue(N,"batchingTexture",B._matricesTexture,w),lt.setOptional(N,B,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",B._indirectTexture,w),lt.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",B._colorsTexture,w));const Rs=W.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Re.update(B,W,rn),(kt||be.receiveShadow!==B.receiveShadow)&&(be.receiveShadow=B.receiveShadow,lt.setValue(N,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=Me,vn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),kt&&(lt.setValue(N,"toneMappingExposure",v.toneMappingExposure),be.needsLights&&Od(vn,Cs),ne&&X.fog===!0&&le.refreshFogUniforms(vn,ne),le.refreshMaterialUniforms(vn,X,I,H,f.state.transmissionRenderTarget[E.id]),Wr.upload(N,Vl(be),vn,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Wr.upload(N,Vl(be),vn,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(N,"center",B.center),lt.setValue(N,"modelViewMatrix",B.modelViewMatrix),lt.setValue(N,"normalMatrix",B.normalMatrix),lt.setValue(N,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Zt=X.uniformsGroups;for(let Jn=0,ei=Zt.length;Jn<ei;Jn++){const Xl=Zt[Jn];U.update(Xl,rn),U.bind(Xl,rn)}}return rn}function Od(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Bd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,W){we.get(E.texture).__webglTexture=O,we.get(E.depthTexture).__webglTexture=W;const X=we.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const W=we.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,W=0){L=E,b=O,A=W;let X=!0,B=null,ne=!1,he=!1;if(E){const Me=we.get(E);if(Me.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Me.__hasExternalTextures)w.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Se=E.depthTexture;if(Me.__boundDepthTexture!==Se){if(Se!==null&&we.has(Se)&&(E.width!==Se.image.width||E.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(he=!0);const De=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[O])?B=De[O][W]:B=De[O],ne=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?B=we.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[W]:B=De,C.copy(E.viewport),G.copy(E.scissor),k=E.scissorTest}else C.copy(ie).multiplyScalar(I).floor(),G.copy(ve).multiplyScalar(I).floor(),k=Ne;if(ye.bindFramebuffer(N.FRAMEBUFFER,B)&&X&&ye.drawBuffers(E,B),ye.viewport(C),ye.scissor(G),ye.setScissorTest(k),ne){const Me=we.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,W)}else if(he){const Me=we.get(E.texture),Le=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,W||0,Le)}T=-1},this.readRenderTargetPixels=function(E,O,W,X,B,ne,he){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){ye.bindFramebuffer(N.FRAMEBUFFER,xe);try{const Me=E.texture,Le=Me.format,De=Me.type;if(!ke.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B&&N.readPixels(O,W,X,B,Fe.convert(Le),Fe.convert(De),ne)}finally{const Me=L!==null?we.get(L).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,X,B,ne,he){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){const Me=E.texture,Le=Me.format,De=Me.type;if(!ke.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B){ye.bindFramebuffer(N.FRAMEBUFFER,xe);const Se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),N.readPixels(O,W,X,B,Fe.convert(Le),Fe.convert(De),0);const $e=L!==null?we.get(L).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,$e);const at=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gu(N,at,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(Se),N.deleteSync(at),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,W=0){E.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),B=Math.floor(E.image.width*X),ne=Math.floor(E.image.height*X),he=O!==null?O.x:0,xe=O!==null?O.y:0;w.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,he,xe,B,ne),ye.unbindTexture()},this.copyTextureToTexture=function(E,O,W=null,X=null,B=0){E.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let ne,he,xe,Me,Le,De,Se,$e,at;const ot=E.isCompressedTexture?E.mipmaps[B]:E.image;W!==null?(ne=W.max.x-W.min.x,he=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Me=W.min.x,Le=W.min.y,De=W.isBox3?W.min.z:0):(ne=ot.width,he=ot.height,xe=ot.depth||1,Me=0,Le=0,De=0),X!==null?(Se=X.x,$e=X.y,at=X.z):(Se=0,$e=0,at=0);const Nt=Fe.convert(O.format),Ye=Fe.convert(O.type);let be;O.isData3DTexture?(w.setTexture3D(O,0),be=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),be=N.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const Un=N.getParameter(N.UNPACK_ROW_LENGTH),Ze=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Fi=N.getParameter(N.UNPACK_SKIP_ROWS),kt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Me),N.pixelStorei(N.UNPACK_SKIP_ROWS,Le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De);const Cs=E.isDataArrayTexture||E.isData3DTexture,lt=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const vn=we.get(E),Rs=we.get(O),Zt=we.get(vn.__renderTarget),Jn=we.get(Rs.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let ei=0;ei<xe;ei++)Cs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(E).__webglTexture,B,De+ei),E.isDepthTexture?(lt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(O).__webglTexture,B,at+ei),N.blitFramebuffer(Me,Le,ne,he,Se,$e,ne,he,N.DEPTH_BUFFER_BIT,N.NEAREST)):lt?N.copyTexSubImage3D(be,B,Se,$e,at+ei,Me,Le,ne,he):N.copyTexSubImage2D(be,B,Se,$e,at+ei,Me,Le,ne,he);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else lt?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(be,B,Se,$e,at,ne,he,xe,Nt,Ye,ot.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(be,B,Se,$e,at,ne,he,xe,Nt,ot.data):N.texSubImage3D(be,B,Se,$e,at,ne,he,xe,Nt,Ye,ot):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,Se,$e,ne,he,Nt,Ye,ot.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,Se,$e,ot.width,ot.height,Nt,ot.data):N.texSubImage2D(N.TEXTURE_2D,B,Se,$e,ne,he,Nt,Ye,ot);N.pixelStorei(N.UNPACK_ROW_LENGTH,Un),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ze),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt),B===0&&O.generateMipmaps&&N.generateMipmap(be),ye.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W=null,X=null,B=0){return E.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],O=arguments[3],B=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,W,X,B)},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){b=0,A=0,L=null,ye.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}class t_ extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class n_ extends St{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,d=qt,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new je,Xc=new je,Lr=[],$c=new Ni,i_=new je,Us=new ht,Ns=new Ts;class xl extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),$c.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union($c)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ns.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),Xc.multiplyMatrices(n,ji),Us.matrixWorld=Xc,Us.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,t.push(l)}Lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new n_(new Float32Array(s*this.count),s,this.count,cl,En));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qh extends bs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zr=new z,Kr=new z,qc=new je,Fs=new ml,Ir=new Ts,qa=new z,Yc=new z;class s_ extends ft{constructor(e=new nn,t=new Qh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Zr.fromBufferAttribute(t,s-1),Kr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Zr.distanceTo(Kr);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;qc.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(qc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=d.getX(_),y=d.getX(_+1),S=Dr(this,e,Fs,l,f,y);S&&t.push(S)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),f=Dr(this,e,Fs,l,_,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=Dr(this,e,Fs,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=Dr(this,e,Fs,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dr(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Zr.fromBufferAttribute(a,s),Kr.fromBufferAttribute(a,r),t.distanceSqToSegment(Zr,Kr,qa,Yc)>n)return;qa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qa);if(!(l<e.near||l>e.far))return{distance:l,point:Yc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Qn extends St{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new z,d=new Ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ml extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,p=new z,g=new Ge;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}u+=h}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const y=f+m,S=y,v=y+n+1,R=y+n+2,b=y+1;o.push(S,v,b),o.push(v,R,b)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ua extends bs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Zc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class r_{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const a_=new r_;class Sl{constructor(e){this.manager=e!==void 0?e:a_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";class o_ extends Sl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Zc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=nr("img");function l(){d(),Zc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Jh extends Sl{constructor(e){super(e)}load(e,t,n,s){const r=new St,a=new o_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class fa extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ya=new je,Kc=new z,jc=new z;class yl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class l_ extends yl{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class c_ extends fa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new l_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Qc=new je,Os=new z,Za=new z;class h_ extends yl{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),Za.copy(n.position),Za.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),Qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}}class d_ extends fa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new h_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class u_ extends yl{constructor(){super(new $h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ed extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new u_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class f_ extends fa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Jc=new je;class p_{constructor(e,t,n=0,s=1/0){this.ray=new ml(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jc),this}intersectObject(e,t=!0,n=[]){return Ko(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ko(e[s],this,n,t);return n.sort(eh),n}}function eh(i,e){return i.distance-e.distance}function Ko(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ko(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function m_(){const t=document.createElement("canvas");t.width=512,t.height=896;const n=t.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=896;const r=s.getContext("2d"),a=n.createLinearGradient(0,0,512,896);a.addColorStop(0,"#161129"),a.addColorStop(.5,"#1e1638"),a.addColorStop(1,"#130e24"),n.fillStyle=a,n.fillRect(0,0,512,896),r.fillStyle="#141414",r.fillRect(0,0,512,896),n.save();for(let _=0;_<3600;_++){const m=Math.random()*512,f=Math.random()*896,y=Math.random()*.035;n.fillStyle=_%2===0?`rgba(255,240,200,${y})`:`rgba(0,0,0,${y*1.4})`,n.fillRect(m,f,2,2)}n.restore();const o=n.createLinearGradient(0,0,512,896);o.addColorStop(0,"#f3d796"),o.addColorStop(.3,"#cfa052"),o.addColorStop(.5,"#fae4ad"),o.addColorStop(.75,"#b8863b"),o.addColorStop(1,"#eccb82");const l=_=>{n.save(),n.strokeStyle=o,n.fillStyle=o,_(n),n.restore(),r.save(),r.strokeStyle="#ffffff",r.fillStyle="#ffffff",_(r),r.restore()};n.fillStyle="#d4a656",n.fillRect(0,0,12,12),r.fillStyle="#ffffff",r.fillRect(0,0,12,12),l(_=>{_.lineWidth=8,Tn(_,22,22,468,852,24),_.stroke(),_.lineWidth=2.5,Tn(_,36,36,440,824,16),_.stroke(),_.lineWidth=1.5,Tn(_,48,48,416,800,10),_.stroke()});const c=[[66,66],[446,66],[66,830],[446,830]];l(_=>{_.lineWidth=2;for(const[m,f]of c)_.beginPath(),_.arc(m,f,12,0,Math.PI*2),_.stroke(),Ka(_,m,f,4,9,3)}),n.save(),n.beginPath(),Tn(n,52,52,408,792,8),n.clip(),n.strokeStyle="rgba(218, 176, 98, 0.11)",n.lineWidth=1;const d=44;for(let _=-512;_<1408;_+=d)n.beginPath(),n.moveTo(0,_),n.lineTo(512,_+512),n.stroke(),n.beginPath(),n.moveTo(512,_),n.lineTo(0,_+512),n.stroke();n.restore();const u=512/2,h=896/2;l(_=>{_.lineWidth=3,_.beginPath(),_.arc(u,h,146,0,Math.PI*2),_.stroke(),_.lineWidth=1.5,_.beginPath(),_.arc(u,h,132,0,Math.PI*2),_.stroke();for(let m=0;m<24;m++){const f=m*Math.PI*2/24,y=m%2===0?114:122,S=132;_.beginPath(),_.moveTo(u+Math.cos(f)*y,h+Math.sin(f)*y),_.lineTo(u+Math.cos(f)*S,h+Math.sin(f)*S),_.stroke()}Ka(_,u,h,8,108,42),_.beginPath(),_.arc(u,h,22,0,Math.PI*2),_.fill()});for(const _ of[-1,1]){const m=h+_*245;l(f=>{f.save(),f.translate(u,m),_===1&&f.scale(1,-1),f.beginPath(),f.arc(0,0,44,0,Math.PI*2),f.arc(0,-14,38,0,Math.PI*2,!0),f.fill(),Ka(f,0,-22,4,14,4),f.lineWidth=2,f.beginPath(),f.moveTo(0,56),f.lineTo(0,92),f.stroke(),f.restore()})}const p=new Qn(t);p.colorSpace=ut,p.anisotropy=4;const g=new Qn(s);return g.anisotropy=2,{colorTex:p,metalTex:g}}function g_(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),n=1024/2,s=1024/2,r=t.createRadialGradient(n,s,40,n,s,1024*.65);r.addColorStop(0,"#261938"),r.addColorStop(.55,"#191026"),r.addColorStop(1,"#0d0814"),t.fillStyle=r,t.fillRect(0,0,1024,1024);for(let o=0;o<16e3;o++){const l=Math.random()*1024,c=Math.random()*1024,d=Math.random()*.04;t.fillStyle=o%2===0?`rgba(255,230,255,${d})`:`rgba(0,0,0,${d*1.6})`,t.fillRect(l,c,2,2)}t.strokeStyle="rgba(218, 178, 106, 0.14)",t.lineWidth=2,t.beginPath(),t.arc(n,s,290,0,Math.PI*2),t.stroke(),t.lineWidth=1,t.beginPath(),t.arc(n,s,272,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,165,0,Math.PI*2),t.stroke();for(let o=0;o<12;o++){const l=o*Math.PI*2/12;t.beginPath(),t.moveTo(n+Math.cos(l)*165,s+Math.sin(l)*165),t.lineTo(n+Math.cos(l)*290,s+Math.sin(l)*290),t.stroke()}const a=new Qn(e);return a.colorSpace=ut,a}function __(){const t=document.createElement("canvas");t.width=128,t.height=200;const n=t.getContext("2d");return n.clearRect(0,0,128,200),n.filter="blur(10px)",n.fillStyle="rgba(0, 0, 0, 0.65)",Tn(n,18,18,92,164,14),n.fill(),new Qn(t)}function v_(){const t=document.createElement("canvas");t.width=280,t.height=460;const n=t.getContext("2d");n.clearRect(0,0,280,460);const s=25.5,r=30,a=280-s*2,o=460-r*2,l=19;n.save(),n.filter="blur(12px)",n.strokeStyle="rgba(255, 210, 112, 0.95)",n.lineWidth=16,Tn(n,s,r,a,o,l),n.stroke(),n.restore(),n.save(),n.filter="blur(4px)",n.strokeStyle="rgba(255, 232, 162, 0.96)",n.lineWidth=7,Tn(n,s,r,a,o,l),n.stroke(),n.restore(),n.strokeStyle="#fff6d4",n.lineWidth=4.2,Tn(n,s,r,a,o,l),n.stroke();const c=new Qn(t);return c.colorSpace=ut,c}function x_(i,e,t,n=.065){const s=i/2,r=e/2,a=Math.min(n,s*.4,r*.4),o=5,l=[],c=[{cx:s-a,cz:r-a,start:0},{cx:-s+a,cz:r-a,start:Math.PI*.5},{cx:-s+a,cz:-r+a,start:Math.PI},{cx:s-a,cz:-r+a,start:Math.PI*1.5}];for(const v of c)for(let R=0;R<=o;R++){const b=v.start+R/o*(Math.PI*.5);l.push({x:v.cx+Math.cos(b)*a,z:v.cz+Math.sin(b)*a})}const d=l.length,u=[],h=[],p=[],g=[],_=t/2,m=-t/2;u.push(0,_,0),h.push(0,1,0),p.push(.5,.5);for(let v=0;v<d;v++){const R=l[v];u.push(R.x,_,R.z),h.push(0,1,0),p.push(R.x/i+.5,.5-R.z/e)}for(let v=0;v<d;v++){const R=1+v,b=1+(v+1)%d;g.push(0,b,R)}const f=u.length/3;u.push(0,m,0),h.push(0,-1,0),p.push(.5,.5);for(let v=0;v<d;v++){const R=l[v];u.push(R.x,m,R.z),h.push(0,-1,0),p.push(.5-R.x/i,.5-R.z/e)}for(let v=0;v<d;v++){const R=f+1+v,b=f+1+(v+1)%d;g.push(f,R,b)}const y=u.length/3;for(let v=0;v<d;v++){const R=l[v],b=l[(v+1)%d],A=b.x-R.x,L=b.z-R.z,T=Math.hypot(A,L)||1,M=L/T,C=-A/T,G=y+v*4;u.push(R.x,_,R.z,b.x,_,b.z,b.x,m,b.z,R.x,m,R.z),h.push(M,0,C,M,0,C,M,0,C,M,0,C),p.push(.495,.986,.505,.986,.505,.982,.495,.982),g.push(G,G+1,G+2),g.push(G,G+2,G+3)}const S=new nn;return S.setAttribute("position",new yt(u,3)),S.setAttribute("normal",new yt(h,3)),S.setAttribute("uv",new yt(p,2)),S.setIndex(g),S.addGroup(0,d*3,0),S.addGroup(d*3,d*3,1),S.addGroup(d*6,d*6,2),S}function M_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=512/2,s=t.createRadialGradient(n,n,12,n,n,n);s.addColorStop(0,"rgba(255, 232, 175, 0.34)"),s.addColorStop(.45,"rgba(218, 172, 92, 0.14)"),s.addColorStop(.78,"rgba(120, 82, 42, 0.04)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,512,512);const r=new Qn(e);return r.colorSpace=ut,r}function S_(i=78){const r=document.createElement("canvas");r.width=1280,r.height=1792;const a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);for(let l=0;l<i;l++){const c=l%10,d=Math.floor(l/10),u=c*128,h=d*224,p=String(l+1).padStart(2,"0");a.save(),a.translate(u+6,h+8),a.fillStyle="rgba(10, 7, 18, 0.88)",a.strokeStyle="#f5cf7b",a.lineWidth=2,Tn(a,0,0,54,28,7),a.fill(),a.stroke(),a.fillStyle="#ffe5a3",a.font="bold 17px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(`${p}↑`,27,15),a.restore(),a.save(),a.translate(u+128-6,h+224-8),a.rotate(Math.PI),a.fillStyle="rgba(8, 16, 26, 0.90)",a.strokeStyle="#6ad7ff",a.lineWidth=2,Tn(a,0,0,54,28,7),a.fill(),a.stroke(),a.fillStyle="#9be6ff",a.font="bold 17px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(`${p}↓`,27,15),a.restore();const g=u+128*.5,_=h+224*.5;a.save(),a.fillStyle="rgba(12, 8, 22, 0.84)",a.strokeStyle="rgba(245, 207, 123, 0.85)",a.lineWidth=2.5,a.beginPath(),a.arc(g,_,34,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#ffd984",a.beginPath(),a.moveTo(g,_-26),a.lineTo(g-7,_-15),a.lineTo(g+7,_-15),a.closePath(),a.fill(),a.fillStyle="#fff5dc",a.font="bold 26px -apple-system, BlinkMacSystemFont, monospace",a.textAlign="center",a.textBaseline="middle",a.fillText(p,g,_+5),a.restore()}const o=new Qn(r);return o.anisotropy=4,{tex:o,cols:10,rows:8}}function Tn(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function Ka(i,e,t,n,s,r){i.beginPath();const a=n*2;for(let o=0;o<a;o++){const l=o%2===0?s:r,c=o*Math.PI/n-Math.PI/2,d=e+Math.cos(c)*l,u=t+Math.sin(c)*l;o===0?i.moveTo(d,u):i.lineTo(d,u)}i.closePath(),i.fill()}const Pn=.78,Ut=1.36,Lt=.008,Xr=.065,ja=Ut*.75,Gn=Pn*.5,jt=Ut*.5,ns=Math.hypot(Gn,jt),Qi=.0026,Bs=.006,th=(Pn*Pn+Ut*Ut)/12;class y_{constructor(e=78){this.maxCards=e,this.activeCount=e,this.params={colliderRadius:.4,friction:15,pushForce:.3,dragStiffness:11,cardToCard:.1,fanPullDist:.24,fanWaveSpeed:9.6},this.tierSlots=[],this.bounds={halfX:3.2,halfZ:4.2},this.visibleHalfX=3.8,this.visibleHalfZ=4.9,this.fannedTopEdgeZ=null,this.fannedBotEdgeZ=null,this.mode="STACKED",this.onModeChange=null,this.onCardDraw=null,this.onPreselectChange=null,this.canDrawCards=!0,this.gatherProgress=0,this.afterGatherFan=!1,this.stackPauseTimer=0,this.fanElapsed=0,this.scatterFlatten=0,this.fanCurve=null,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,this.fanSweepActivity=0;const t=Array.from({length:e},(n,s)=>s);for(let n=t.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}this.cards=[];for(let n=0;n<e;n++)this.cards.push({index:n,deckId:t[n],isDrawn:!1,x:0,y:(n+.5)*Lt,z:0,angle:0,tiltX:0,tiltZ:0,hoverLift:0,fanPull:0,fanPullVel:0,fanShiftU:0,pullProgress:0,pullOffsetX:0,isDrawArmed:!1,borderGlow:0,returningToSlot:!1,isReversed:!1,vx:0,vz:0,omega:0,rank:n,pinnedBy:null,anchorLocalX:0,anchorLocalZ:0,scatterDelay:0,scatterImpulseDone:!0,gatherStartX:0,gatherStartY:0,gatherStartZ:0,gatherStartAngle:0,targetStackX:0,targetStackZ:0,targetStackAngle:0,fanStartX:0,fanStartY:0,fanStartZ:0,fanStartAngle:0,fanRevOffset:0});this.pointers=new Map,this.topRankCounter=e,this.initNeatStack()}setMode(e){this.mode!==e&&(this.mode=e,e!=="FANNED"&&(this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1),typeof this.onModeChange=="function"&&this.onModeChange(e))}setBounds(e,t){this.visibleHalfX=e,this.visibleHalfZ=t;const n=Math.max(.52,Gn*.95),s=Math.max(.68,jt*.72);this.bounds.halfX=Math.max(1.2,e-n),this.bounds.halfZ=Math.max(1.6,t-s),(this.mode==="FANNING"||this.mode==="FANNED")&&this.buildTiersLayout()}setFannedVerticalLimits(e,t){const n=Number.isFinite(e)?e:null,s=Number.isFinite(t)?t:null;(n===null!=(this.fannedTopEdgeZ===null)||s===null!=(this.fannedBotEdgeZ===null)||n!==null&&Math.abs(n-this.fannedTopEdgeZ)>.015||s!==null&&Math.abs(s-this.fannedBotEdgeZ)>.015)&&(this.fannedTopEdgeZ=n,this.fannedBotEdgeZ=s,(this.mode==="FANNING"||this.mode==="FANNED")&&this.buildTiersLayout())}setActiveCardCount(e){const t=Math.max(10,Math.min(this.maxCards,Math.round(e)));if(t!==this.activeCount){this.activeCount=t;for(let n=t;n<this.maxCards;n++)this.cards[n].pinnedBy=null;this.normalizeRanks(),this.mode==="STACKED"?this.initNeatStack():this.mode==="FANNED"&&this.buildTiersLayout()}}initNeatStack(){this.setMode("STACKED"),this.scatterFlatten=0,this.afterGatherFan=!1,this.pointers.clear();for(let e=0;e<this.activeCount;e++){const t=this.cards[e];t.isDrawn=!1,t.pinnedBy=null,t.vx=0,t.vz=0,t.omega=0,t.tiltX=0,t.tiltZ=0,t.hoverLift=0,t.fanPull=0,t.fanPullVel=0,t.fanShiftU=0,t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,t.isReversed=!1,t.rank=e,t.scatterImpulseDone=!0,t.x=(Math.random()-.5)*.022,t.z=(Math.random()-.5)*.022,t.y=(e+.5)*Lt,t.angle=(Math.random()-.5)*.032}this.topRankCounter=this.activeCount}restoreAllDrawnCards(){for(let e=0;e<this.maxCards;e++)this.cards[e].isDrawn=!1;this.selectedFanRank=-1,this.highlightedCard=null}lockCardInteraction(){this.canDrawCards=!1;for(const e of this.pointers.values())e.pinnedCard&&e.pinnedCard.pinnedBy===e.id&&(e.pinnedCard.pinnedBy=null);this.pointers.clear(),this.hoverPoint=null,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,this.fanSweepActivity=0;for(let e=0;e<this.activeCount;e++){const t=this.cards[e];t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,t.fanPullVel>0&&(t.fanPullVel=0)}}gatherToStack(e=!1){const t=this.mode==="SHUFFLING";this.afterGatherFan=e,this.setMode("GATHERING"),this.gatherProgress=0;for(const n of this.pointers.values())n.pinnedCard=null;this.pointers.clear(),t?this.computeSpatialTopologicalRanks():this.normalizeRanks();for(let n=0;n<this.activeCount;n++){const s=this.cards[n];if(s.pinnedBy=null,s.vx=0,s.vz=0,s.omega=0,s.fanPull=0,s.hoverLift=0,s.scatterImpulseDone=!0,t&&(s.y=Lt*.5+Bs+s.rank*Qi),s.gatherStartX=s.x,s.gatherStartY=s.y,s.gatherStartZ=s.z,s.angle=nh(s.angle),s.gatherStartAngle=s.angle,Math.abs(s.angle)>Math.PI*.5){s.isReversed=!0;const r=s.angle>=0?Math.PI:-Math.PI;s.targetStackAngle=r+(Math.random()-.5)*.026}else s.isReversed=!1,s.targetStackAngle=(Math.random()-.5)*.026;s.targetStackX=(Math.random()-.5)*.02,s.targetStackZ=(Math.random()-.5)*.02}}computeSpatialTopologicalRanks(){this.normalizeRanks();const e=this.activeCount,t=this.cards.slice(0,e),n=Array.from({length:e},()=>[]),s=new Int32Array(e);t.sort((l,c)=>l.rank-c.rank);for(let l=0;l<e;l++){const c=t[l];for(let d=l+1;d<e;d++){const u=t[d];Qa(c,u,.015)&&(n[l].push(d),s[d]++)}}const r=new Float64Array(e);for(let l=0;l<e;l++){const c=t[l];r[l]=c.x+c.z*.36}const a=[];for(let l=0;l<e;l++)s[l]===0&&a.push(l);let o=0;for(;a.length>0;){let l=0,c=r[a[0]];for(let h=1;h<a.length;h++){const p=r[a[h]];p<c&&(c=p,l=h)}const d=a[l];a[l]=a[a.length-1],a.pop(),t[d].rank=o++;const u=n[d];for(let h=0;h<u.length;h++){const p=u[h];s[p]--,s[p]===0&&a.push(p)}}this.topRankCounter=e}gatherAndFan(){this.mode==="STACKED"?this.startFanning():this.gatherToStack(!0)}buildTiersLayout(){const e=this.visibleHalfX/Math.max(.5,this.visibleHalfZ),t=e<.95?4:3,n=this.activeCount,s=Math.floor(n/t),r=n%t,a=new Array(t).fill(s),o=Math.floor((t-r)/2);for(let v=0;v<r;v++)a[(o+v)%t]++;const l=Math.max(1,Math.min(this.visibleHalfX-Gn-.18,e<.95?4.2:4.45)),c=e<.95?.1:.14,d=-this.visibleHalfZ+jt+(e<.95?1.28:1.12),u=this.fannedTopEdgeZ!==null?Math.max(d,this.fannedTopEdgeZ+jt+c+(e<.95?.2:.28)):d,h=this.visibleHalfZ-jt+.18,p=this.fannedBotEdgeZ!==null?Math.min(h,this.fannedBotEdgeZ-jt-.08):h,g=Math.max(.9,p-u),_=e<.95?1.78:1.72,m=t>1?Math.min(_,g/(t-1)):0,f=(t-1)*m,y=Math.max(u,(u+p-f)*.5+.02);this.tierSlots=new Array(n);let S=0;for(let v=0;v<t;v++){const R=a[v],b=y+v*m,A=R/Math.max(...a),L=l*(.92+.08*A);for(let T=0;T<R;T++)this.tierSlots[S]={row:v,col:T,count:R,numRows:t,rowHalfSpanX:L,rowCenterZ:b,archHeight:c},S++}}getTierPose(e,t=0){this.tierSlots.length!==this.activeCount&&this.buildTiersLayout();const n=this.tierSlots[Mt(Math.round(e),0,this.activeCount-1)];if(!n)return{x:0,z:0,nx:0,nz:-1,angle:0,row:0};const s=Math.max(1,n.count-1),r=Mt(n.col+t,-.35,n.count-1+.35),a=n.count>1?r/s*2-1:0,o=a*n.rowHalfSpanX,l=n.rowCenterZ-n.archHeight*(1-a*a),c=n.rowHalfSpanX,d=2*n.archHeight*a,u=Math.hypot(c,d)||1,h=d/u,p=-c/u,g=Math.atan2(-h,-p);return{x:o,z:l,nx:h,nz:p,angle:g,row:n.row}}startFanning(){this.pointers.clear(),this.normalizeRanks(),this.selectedFanRank=-1,this.highlightedCard=null,this.fanElapsed=0,this.setMode("FANNING"),this.buildTiersLayout();for(let e=0;e<this.activeCount;e++){const t=this.cards[e];t.pinnedBy=null,t.vx=0,t.vz=0,t.omega=0,t.hoverLift=0,t.fanPull=0,t.fanPullVel=0,t.fanShiftU=0,t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,t.angle=nh(t.angle),t.fanStartX=t.x,t.fanStartY=t.y,t.fanStartZ=t.z,t.fanStartAngle=t.angle;const n=this.getTierPose(t.rank,0);if(t.isReversed){const s=n.angle+Math.PI,r=n.angle-Math.PI;t.fanRevOffset=Math.abs(s-t.fanStartAngle)<=Math.abs(r-t.fanStartAngle)?Math.PI:-Math.PI}else t.fanRevOffset=0}}scatterDeck(){this.setMode("SHUFFLING"),this.afterGatherFan=!1,this.scatterFlatten=0,this.normalizeRanks();const e=this.bounds.halfX*.82,t=this.bounds.halfZ*.78,n=Math.sqrt(this.params.friction/6.5);for(let s=0;s<this.activeCount;s++){const r=this.cards[s];r.pinnedBy=null,r.hoverLift=0;const a=r.rank/Math.max(1,this.activeCount-1);r.scatterDelay=(1-a)*.22,r.scatterImpulseDone=!1;const o=r.rank*2.3999632+(Math.random()-.5)*.55,l=.12+.86*Math.sqrt((r.rank+.5)/this.activeCount)*(.78+Math.random()*.36),c=Math.cos(o),d=Math.sin(o),u=-d*.24,h=c*.24,p=4.3*n;r.pendingVx=(c*e+u*e)*l*p*.52,r.pendingVz=(d*t+h*t)*l*p*.52,r.pendingOmega=(Math.random()-.5)*9.5}}onPointerDown(e,t,n,s="touch"){if(this.mode==="GATHERING"||this.mode==="STACK_PAUSE"||this.mode==="FANNING"||this.mode==="REVEAL")return{hitCard:null};if(this.mode==="FANNED"){if(!this.canDrawCards)return{hitCard:null};const o=this.findFanCardRankAt(t,n),l=o>=0?this.cards.find(c=>!c.isDrawn&&c.rank===o):null;return l&&(l.returningToSlot=!1),o>=0?(this.selectedFanRank=o,typeof this.onPreselectChange=="function"&&this.onPreselectChange(l)):this.selectedFanRank=-1,this.pointers.set(e,{id:e,pointerType:s,x:t,z:n,startX:t,startZ:n,prevX:t,prevZ:n,vx:0,vz:0,anchorRank:o,anchorX:t,anchorZ:n,pullingRank:-1,pullTargetDist:0,initialLift:l?Math.max(0,l.fanPull):0,maxRawUp:0,pinnedCard:null,lastFanRank:o,downTime:performance.now()}),{hitCard:l}}this.mode==="STACKED"&&this.scatterDeck();const r=this.findTopCardAt(t,n),a={id:e,x:t,z:n,prevX:t,prevZ:n,vx:0,vz:0,pinnedCard:r,downTime:performance.now()};if(r&&r.pinnedBy===null){r.pinnedBy=e;const o=t-r.x,l=n-r.z,c=Math.cos(r.angle),d=Math.sin(r.angle);r.anchorLocalX=o*c-l*d,r.anchorLocalZ=o*d+l*c,this.bubbleUpPinnedCards(),this.syncCardHeights(0)}return this.pointers.set(e,a),{hitCard:r}}onPointerMove(e,t,n){const s=this.pointers.get(e);if(!s)return;if(this.mode==="FANNED"){if(!this.canDrawCards)return;s.x=t,s.z=n;return}const r=this.bounds.halfX+.15,a=this.bounds.halfZ+.15;s.x=Mt(t,-r,r),s.z=Mt(n,-a,a)}confirmDrawCardByRank(e){if(!this.canDrawCards)return!1;const t=this.cards.find(n=>!n.isDrawn&&n.rank===e);return t?(t.isDrawn=!0,t.fanPull=0,t.fanPullVel=0,t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1,this.selectedFanRank=-1,this.highlightedCard=null,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.lastHoverRank=-1,typeof this.onPreselectChange=="function"&&this.onPreselectChange(null),typeof this.onCardDraw=="function"&&this.onCardDraw(t),!0):!1}onPointerUp(e){const t=this.pointers.get(e);if(t){if(this.mode==="FANNED"){if(!this.canDrawCards){this.selectedFanRank=-1,this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.pointers.delete(e);return}const n=t.pullingRank;if(this.isPullingCard=!1,this.isPullReadyToRelease=!1,this.pointers.delete(e),n>=0){const s=this.cards.find(r=>!r.isDrawn&&r.rank===n);if(s&&s.isDrawArmed){this.confirmDrawCardByRank(n);return}s&&(s.isDrawArmed=!1,s.returningToSlot=!0)}this.selectedFanRank=-1,typeof this.onPreselectChange=="function"&&this.onPreselectChange(null);return}t.pinnedCard&&t.pinnedCard.pinnedBy===e&&(t.pinnedCard.pinnedBy=null),this.pointers.delete(e)}}findTopCardAt(e,t){let n=null,s=-1;const r=Gn+.04,a=jt+.04;for(let o=0;o<this.activeCount;o++){const l=this.cards[o];if(!l.scatterImpulseDone)continue;const c=e-l.x,d=t-l.z;if(c*c+d*d>ns*ns*1.15)continue;const u=Math.cos(l.angle),h=Math.sin(l.angle),p=c*u-d*h,g=c*h+d*u;Math.abs(p)<=r&&Math.abs(g)<=a&&l.rank>s&&(s=l.rank,n=l)}return n}bubbleUpPinnedCards(){const e=this.cards.slice(0,this.activeCount);e.sort((t,n)=>t.rank-n.rank);for(let t=0;t<e.length;t++)e[t].rank=t;for(let t=e.length-2;t>=0;t--){const n=e[t];if(!n.scatterImpulseDone||n.pinnedBy!==null)continue;const s=n.vx*n.vx+n.vz*n.vz;if(s<.3)continue;let r=n.rank,a=0;for(;r<e.length-1&&a<4;){const o=e[r+1];if(o.pinnedBy!==null||o.vx*o.vx+o.vz*o.vz>=s||Qa(n,o,.025))break;e[r]=o,e[r+1]=n,o.rank=r,n.rank=r+1,r++,a++}}for(const t of this.pointers.values()){const n=t.pinnedCard;if(!n||n.pinnedBy!==t.id||!n.scatterImpulseDone)continue;let s=n.rank;for(;s<e.length-1;){const r=e[s+1];if(r.pinnedBy!==null||Qa(n,r,.025))break;e[s]=r,e[s+1]=n,r.rank=s,n.rank=s+1,s++}}this.topRankCounter=e.length}normalizeRanks(){const e=this.cards.slice(0,this.activeCount);e.sort((t,n)=>t.rank-n.rank);for(let t=0;t<e.length;t++)e[t].rank=t;this.topRankCounter=e.length}syncCardHeights(e){const t=this.activeCount-1;for(let n=0;n<this.activeCount;n++){const s=this.cards[n],r=(s.rank+.5)*Lt,a=Lt*.5+Bs+s.rank*Qi,o=Ft(r,a,this.scatterFlatten);if(s.rank===t){const l=s.pinnedBy!==null?.012:0;e<=0?s.hoverLift=l:s.hoverLift+=(l-s.hoverLift)*Math.min(1,e*22)}else s.hoverLift=0;s.y=o+s.hoverLift,s.tiltX=0,s.tiltZ=0}}step(e){const t=Math.min(e,.05);if(t<=0||this.mode==="STACKED"||this.mode==="REVEAL")return;if(this.mode==="GATHERING"){this.stepGatherAnimation(t);return}if(this.mode==="STACK_PAUSE"){this.stackPauseTimer-=t,this.stackPauseTimer<=0&&this.startFanning();return}if(this.mode==="FANNING"){this.stepFanningAnimation(t);return}if(this.mode==="FANNED"){this.stepFannedInteraction(t);return}this.scatterFlatten=Math.min(1,this.scatterFlatten+t*2.6);for(const r of this.pointers.values()){const a=(r.x-r.prevX)/t,o=(r.z-r.prevZ)/t,l=20,c=Math.hypot(a,o),d=c>l?l/c:1;r.vx=r.vx*.35+a*d*.65,r.vz=r.vz*.35+o*d*.65,r.prevX=r.x,r.prevZ=r.z}const n=3,s=t/n;for(let r=0;r<n;r++)this.stepPhysicsSub(s);this.bubbleUpPinnedCards(),this.syncCardHeights(t)}stepGatherAnimation(e){this.gatherProgress=Math.min(1,this.gatherProgress+e*2.1);const t=1-Math.pow(1-this.gatherProgress,3);for(let n=0;n<this.activeCount;n++){const s=this.cards[n],r=(s.rank+.5)*Lt,a=Math.sin(this.gatherProgress*Math.PI)*(.12+s.rank/this.activeCount*.32);s.x=Ft(s.gatherStartX,s.targetStackX,t),s.z=Ft(s.gatherStartZ,s.targetStackZ,t),s.y=Ft(s.gatherStartY,r,t)+a,s.angle=Ft(s.gatherStartAngle,s.targetStackAngle,t),s.tiltX=0,s.tiltZ=0,s.hoverLift=0}if(this.gatherProgress>=1){this.scatterFlatten=0;for(let n=0;n<this.activeCount;n++){const s=this.cards[n];s.y=(s.rank+.5)*Lt,s.tiltX=0,s.tiltZ=0}this.afterGatherFan?(this.afterGatherFan=!1,this.stackPauseTimer=.24,this.setMode("STACK_PAUSE")):this.setMode("STACKED")}}setHoverPoint(e,t){if(!this.canDrawCards){this.hoverPoint=null,this.lastHoverRank=-1;return}this.hoverPoint={x:e,z:t}}clearHoverPoint(){this.hoverPoint=null,this.lastHoverRank=-1}stepFanningAnimation(e){this.fanElapsed+=e;const t=.32,n=.32,s=.86,r=Ur(Mt(this.fanElapsed/t,0,1)),a=Mt((this.fanElapsed-n)/s,0,1),o=1-Math.pow(1-a,3);for(let l=0;l<this.activeCount;l++){const c=this.cards[l],d=(c.rank+.5)*Lt,u=Lt*.5+Bs+c.rank*Qi,h=this.tierSlots[c.rank],p=h?h.row*.07:0,g=1-Math.pow(1-Mt((this.fanElapsed-n-p)/(s-.12),0,1),3),_=c.rank-(h?h.col:0),m=this.getTierPose(_,0),f=h?h.col:0,y=h?Math.max(1,h.count-1):1,S=Math.min(g*y,f),v=this.getTierPose(_,S);if(this.fanElapsed<=n){const R=Math.sin(r*Math.PI)*.08;c.x=Ft(c.fanStartX,m.x,r),c.z=Ft(c.fanStartZ,m.z,r),c.y=Ft(c.fanStartY,d,r)+R,c.angle=Ft(c.fanStartAngle,m.angle+c.fanRevOffset,r)}else c.x=v.x,c.z=v.z,c.angle=v.angle+c.fanRevOffset,c.y=Ft(d,u,o);c.tiltX=0,c.tiltZ=0}this.fanElapsed>=n+s+.08&&this.finishFanningToRest()}finishFanningToRest(){for(let e=0;e<this.activeCount;e++){const t=this.cards[e],n=this.getTierPose(t.rank,0);t.x=n.x,t.z=n.z,t.y=Lt*.5+t.rank*Qi,t.angle=n.angle+t.fanRevOffset,t.fanPull=0,t.fanPullVel=0,t.fanShiftU=0,t.pullProgress=0,t.pullOffsetX=0,t.isDrawArmed=!1,t.borderGlow=0,t.returningToSlot=!1}this.lastHoverRank=-1,this.fanSweepActivity=0,this.setMode("FANNED")}findFanCardRankAt(e,t){let n=-1;if(this.selectedFanRank>=0)for(let s=0;s<this.activeCount;s++){const r=this.cards[s];if(r.isDrawn||r.rank!==this.selectedFanRank)continue;const a=e-r.x,o=t-r.z,l=Math.cos(r.angle),c=Math.sin(r.angle),d=a*l-o*c,u=a*c+o*l;Math.abs(d)<=Gn+.04&&Math.abs(u)<=jt+.04&&(n=r.rank);break}for(let s=0;s<this.activeCount;s++){const r=this.cards[s];if(r.isDrawn)continue;const a=this.getTierPose(r.rank,0),o=e-a.x,l=t-a.z;if(o*o+l*l>(ns+.45)*(ns+.45))continue;const c=Math.cos(a.angle),d=Math.sin(a.angle),u=o*c-l*d,h=o*d+l*c;Math.abs(u)<=Gn+.03&&h>=-.92&&h<=jt+.1&&r.rank>n&&(n=r.rank)}return n}injectFanSweepWave(e,t,n=1){var u,h;if(e<0||t<0)return;((u=this.tierSlots[e])==null?void 0:u.row)!==((h=this.tierSlots[t])==null?void 0:h.row)&&(e=t);const s=Math.abs(t-e);if(s>26)return;const r=Math.min(e,t),a=Math.max(e,t),o=this.params.fanPullDist,l=this.params.fanWaveSpeed,c=1/(1+s*.055),d=o*l*.68*c*n;for(let p=0;p<this.activeCount;p++){const g=this.cards[p];g.isDrawn||g.rank>=r&&g.rank<=a&&g.fanPullVel<d&&(g.fanPullVel=d)}this.fanSweepActivity=Math.min(1,this.fanSweepActivity+Math.max(1,s)*.18*n)}stepFannedInteraction(e){var G,k;this.canDrawCards||(this.pointers.size>0&&this.pointers.clear(),this.hoverPoint=null,this.selectedFanRank=-1,this.lastHoverRank=-1,this.isPullingCard=!1,this.isPullReadyToRelease=!1);let t=null;for(const F of this.pointers.values()){const D=(F.x-F.prevX)/e,P=(F.z-F.prevZ)/e;F.vx=F.vx*.35+D*.65,F.vz=F.vz*.35+P*.65,F.prevX=F.x,F.prevZ=F.z,this.canDrawCards&&(t=F)}let n=-1;if(t){if(t.pullingRank<0){const F=this.findFanCardRankAt(t.x,t.z);t.anchorRank>=0&&F===t.anchorRank&&t.z>t.anchorZ&&(t.anchorZ=t.z);const D=t.anchorZ-t.z,P=Math.abs(t.x-t.anchorX);if(this.canDrawCards&&t.anchorRank>=0&&D>=.12&&D>P*.9){t.pullingRank=t.anchorRank;const H=this.cards.find(I=>!I.isDrawn&&I.rank===t.pullingRank);t.initialLift=H?Math.max(0,H.fanPull):0,t.maxRawUp=D,H&&(H.returningToSlot=!1)}else if(F>=0){if(t.lastFanRank>=0&&t.lastFanRank!==F?this.injectFanSweepWave(t.lastFanRank,F,1):t.lastFanRank<0&&this.injectFanSweepWave(F,F,.7),t.anchorRank!==F){t.anchorRank=F,t.anchorX=t.x,t.anchorZ=t.z;const H=this.cards.find(I=>!I.isDrawn&&I.rank===F);t.initialLift=H?Math.max(0,H.fanPull):0,t.maxRawUp=0}if(t.lastFanRank=F,this.selectedFanRank!==F){this.selectedFanRank=F;const H=this.cards.find(I=>!I.isDrawn&&I.rank===F)||null;typeof this.onPreselectChange=="function"&&this.onPreselectChange(H)}n=F}}if(t.pullingRank>=0){const F=t.anchorZ-t.z;F>t.maxRawUp&&(t.maxRawUp=F),t.maxRawUp>=.3&&(t.initialLift=0);const D=this.findFanCardRankAt(t.x,t.z);if(F<=.04&&t.maxRawUp<.36&&D>=0&&D!==t.pullingRank&&Math.abs(t.vx)>Math.abs(t.vz)*1.15){const P=this.cards.find(H=>!H.isDrawn&&H.rank===t.pullingRank);P&&(P.isDrawArmed=!1,P.returningToSlot=!0),t.pullingRank=-1,t.pullTargetDist=0,t.anchorRank=D,t.anchorX=t.x,t.anchorZ=t.z,t.lastFanRank=D,t.maxRawUp=0,n=D,this.selectedFanRank=D}else{if(F>=0){const P=Math.max(0,t.initialLift-F)*Mt(1-F/.55,0,1)*Mt(F/.08,0,1);t.pullTargetDist=F+P}else t.pullTargetDist=Math.max(-.3,F*.58);if(n=t.pullingRank,this.selectedFanRank!==n){this.selectedFanRank=n;const P=this.cards.find(H=>!H.isDrawn&&H.rank===n)||null;typeof this.onPreselectChange=="function"&&this.onPreselectChange(P)}}}}else if(this.selectedFanRank=-1,this.hoverPoint){const F=this.findFanCardRankAt(this.hoverPoint.x,this.hoverPoint.z);F>=0?(this.lastHoverRank>=0&&this.lastHoverRank!==F&&this.injectFanSweepWave(this.lastHoverRank,F,.75),this.lastHoverRank=F,n=F):this.lastHoverRank=-1}else this.lastHoverRank=-1;this.fanSweepActivity=Math.max(0,this.fanSweepActivity-e*2.8);const s=this.params.fanPullDist,r=this.params.fanWaveSpeed,a=r,o=2*.94*a,l=a*a,c=r*.72,d=2*.96*c,u=c*c,h=14.5,p=2*.93*h,g=h*h,_=28,m=2*.96*_,f=_*_,y=Math.min(1,e*(r*1.25));let S=null,v=0,R=!1;const b=t?t.pullingRank:-1,A=b>=0?this.cards.find(F=>!F.isDrawn&&F.rank===b):null,L=A?A.pullProgress:0,T=n>=0?(G=this.tierSlots[n])==null?void 0:G.row:-1,M=Lt*.5+Bs+this.activeCount*Qi;for(let F=0;F<this.activeCount;F++){const D=this.cards[F];if(D.isDrawn)continue;const P=D.rank===b&&t!==null,H=n>=0&&((k=this.tierSlots[D.rank])==null?void 0:k.row)===T,I=H?D.rank-n:999,Y=Math.abs(I),ee=this.getTierPose(D.rank,0);let ie=0,ve=0;if(P){const ye=Math.max(ja*2.25,ee.z+this.visibleHalfZ+1.4);ie=Mt(t.pullTargetDist,-.32,ye)}else if(H&&!D.returningToSlot)if(Y===0)ie=s;else{const ye=Math.exp(-Y*Y*.38)*s*.55*this.fanSweepActivity;ie=Math.max(Y===1?.03:0,ye);const we=I>0?1:-1,w=.52*(1-this.fanSweepActivity*.45)*(1-L*.65);ve=we*w*Math.exp(-(Y-1)*.45)}const Ne=ie>D.fanPull;let $,Q;P?($=f,Q=m):D.returningToSlot?($=g,Q=p):Ne?($=l,Q=o):($=u,Q=d);const me=$*(ie-D.fanPull)-Q*D.fanPullVel;D.fanPullVel+=me*e,D.fanPull+=D.fanPullVel*e,!P&&!D.returningToSlot&&(D.fanPull<0?(D.fanPull=0,D.fanPullVel<0&&(D.fanPullVel=0)):D.fanPull>s*1.18&&(D.fanPull=s*1.18,D.fanPullVel>0&&(D.fanPullVel=0))),D.fanShiftU+=(ve-D.fanShiftU)*y;const se=this.getTierPose(D.rank,D.fanShiftU);if(D.pullProgress=Mt(Math.max(0,D.fanPull)/ja,0,1),P){const ye=Ur(Mt(D.pullProgress*1.35,0,1)),Je=Mt(t.x-t.anchorX,-1.6,1.6)*.82*ye;D.pullOffsetX+=(Je-D.pullOffsetX)*Math.min(1,e*20)}else{const ye=D.returningToSlot?Math.min(1,e*15):Math.min(1,e*12);D.pullOffsetX+=(0-D.pullOffsetX)*ye,D.returningToSlot&&Math.abs(D.fanPull)<.008&&Math.abs(D.fanPullVel)<.04&&Math.abs(D.pullOffsetX)<.008&&(D.fanPull=0,D.fanPullVel=0,D.pullOffsetX=0,D.returningToSlot=!1)}const Ee=Ur(D.pullProgress),Ae=Ft(se.nx,0,Ee),Pe=Ft(se.nz,-1,Ee),it=Lt*.5+Bs+D.rank*Qi,Be=P||D.returningToSlot?Ur(Mt(Math.abs(D.fanPull)/.3,0,1)):0;D.x=se.x+Ae*D.fanPull+D.pullOffsetX,D.z=se.z+Pe*D.fanPull,D.y=Ft(it,M+.08,Be);const Qe=D.isReversed?D.fanRevOffset>=0?Math.PI:-Math.PI:0;D.angle=Ft(se.angle+D.fanRevOffset,Qe,Ee),D.tiltX=0,D.tiltZ=0;const N=ee.z-D.z,mt=P&&N>=ja-.006;D.isDrawArmed=mt;const ze=mt?1:0,ke=ze>D.borderGlow?11.5:8.5;D.borderGlow+=(ze-D.borderGlow)*Math.min(1,e*ke),D.borderGlow<.004&&ze===0&&(D.borderGlow=0),mt&&(R=!0),P?(S=D,v=Math.max(v,D.borderGlow)):!A&&D.borderGlow>v&&(v=D.borderGlow,S=D)}this.highlightedCard=S;const C=b>=0;(C!==this.isPullingCard||R!==this.isPullReadyToRelease)&&(this.isPullingCard=C,this.isPullReadyToRelease=R,typeof this.onPreselectChange=="function"&&this.onPreselectChange(S))}stepPhysicsSub(e){const{colliderRadius:t,friction:n,pushForce:s,dragStiffness:r,cardToCard:a}=this.params;for(let u=0;u<this.activeCount;u++){const h=this.cards[u];h.scatterImpulseDone||(h.scatterDelay-=e,h.scatterDelay<=0&&(h.scatterImpulseDone=!0,h.vx=h.pendingVx,h.vz=h.pendingVz,h.omega=h.pendingOmega))}for(const u of this.pointers.values()){const h=u.pinnedCard;if(h&&h.pinnedBy===u.id&&h.scatterImpulseDone){const y=Math.cos(h.angle),S=Math.sin(h.angle),v=h.anchorLocalX*y+h.anchorLocalZ*S,R=-h.anchorLocalX*S+h.anchorLocalZ*y,b=h.x+v,A=h.z+R,L=u.x-b,T=u.z-A,M=h.vx+h.omega*R,C=h.vz-h.omega*v,G=r*14,k=r*.95,F=L*G+(u.vx-M)*k,D=T*G+(u.vz-C)*k;h.vx+=F*e,h.vz+=D*e;const P=R*F-v*D;h.omega+=P/(th*1.35)*e,h.omega*=Math.exp(-8.5*e)}const p=Gn-Xr,g=jt-Xr,_=t+Xr,m=t+ns,f=m*m;for(let y=0;y<this.activeCount;y++){const S=this.cards[y];if(!S.scatterImpulseDone||S.pinnedBy!==null)continue;const v=u.x-S.x,R=u.z-S.z;if(v*v+R*R>f)continue;const b=Math.cos(S.angle),A=Math.sin(S.angle),L=v*b-R*A,T=v*A+R*b,M=Mt(L,-p,p),C=Mt(T,-g,g),G=L-M,k=T-C,F=G*G+k*k;if(F<_*_){const D=Math.sqrt(F);let P,H,I;if(D>1e-5)P=-G/D,H=-k/D,I=_-D;else{if(Math.hypot(u.vx,u.vz)>.25){const Qe=u.vx*b-u.vz*A,N=u.vx*A+u.vz*b,mt=Math.hypot(Qe,N)||1;P=Qe/mt,H=N/mt}else P=L>=0?-1:1,H=0;I=_*.65}const Y=P*b+H*A,ee=-P*A+H*b,ie=M*b+C*A,ve=-M*A+C*b,Ne=I*.48*s;S.x+=Y*Ne,S.z+=ee*Ne;const $=S.vx+S.omega*ve,Q=S.vz-S.omega*ie,me=u.vx-$,se=u.vz-Q,Ee=me*Y+se*ee;let Ae=Y*(I*16*s),Pe=ee*(I*16*s);if(Ee>0){const Be=Ee*.85*s;Ae+=Y*Be,Pe+=ee*Be;const Qe=me-Ee*Y,N=se-Ee*ee;Ae+=Qe*.32*s,Pe+=N*.32*s}S.vx+=Ae*e*14,S.vz+=Pe*e*14;const it=ve*Ae-ie*Pe;S.omega+=it/th*e*7.5}}}if(a>.01){const u=(Gn+jt)*.82,h=u*u;for(let p=0;p<this.activeCount;p++){const g=this.cards[p];if(g.scatterImpulseDone)for(let _=p+1;_<this.activeCount;_++){const m=this.cards[_];if(!m.scatterImpulseDone)continue;const f=m.x-g.x,y=m.z-g.z,S=f*f+y*y;if(S>=h||S<1e-7)continue;const v=g.vx*g.vx+g.vz*g.vz,R=m.vx*m.vx+m.vz*m.vz,b=g.pinnedBy!==null,A=m.pinnedBy!==null;if(!b&&!A&&v<.04&&R<.04)continue;const L=Math.sqrt(S),T=f/L,M=y/L,C=(u-L)/u,G=g.vx-m.vx,k=g.vz-m.vz,F=G*T+k*M,D=b?.15:A?.85:.5,P=1-D,H=C*C*9.5*a;let I=T*H,Y=M*H;if(F>0){const ie=F*.42*a*C;I+=T*ie+G*.14*a*C,Y+=M*ie+k*.14*a*C}g.vx-=I*D*e*10,g.vz-=Y*D*e*10,m.vx+=I*P*e*10,m.vz+=Y*P*e*10;const ee=(T*k-M*G)*.38*a*C;b||(g.omega-=ee*e*5),A||(m.omega+=ee*e*5)}}}const o=14.5,l=16,c=this.bounds.halfX,d=this.bounds.halfZ;for(let u=0;u<this.activeCount;u++){const h=this.cards[u];if(!h.scatterImpulseDone)continue;const p=h.pinnedBy!==null,g=Math.hypot(h.vx,h.vz);if(g>o){const _=o/g;h.vx*=_,h.vz*=_}if(h.omega=Mt(h.omega,-l,l),h.x+=h.vx*e,h.z+=h.vz*e,h.angle+=h.omega*e,p)h.vx*=Math.exp(-10*e),h.vz*=Math.exp(-10*e);else{const _=Math.exp(-n*.52*e);h.vx*=_,h.vz*=_;const m=Math.hypot(h.vx,h.vz),f=n*.55*e;if(m<=f)h.vx=0,h.vz=0;else{const y=(m-f)/m;h.vx*=y,h.vz*=y}h.omega*=Math.exp(-n*.78*e),Math.abs(h.omega)<.03&&(h.omega=0)}if(h.x>c){const _=h.x-c;h.x=c-_*.05,h.vx>0&&(h.vx*=-.25),h.omega*=.85}else if(h.x<-c){const _=-c-h.x;h.x=-c+_*.05,h.vx<0&&(h.vx*=-.25),h.omega*=.85}if(h.z>d){const _=h.z-d;h.z=d-_*.05,h.vz>0&&(h.vz*=-.25),h.omega*=.85}else if(h.z<-d){const _=-d-h.z;h.z=-d+_*.05,h.vz<0&&(h.vz*=-.25),h.omega*=.85}}}}function Qa(i,e,t=.025){const n=e.x-i.x,s=e.z-i.z,r=(ns+t)*2;if(n*n+s*s>r*r)return!1;const a=Gn+t,o=jt+t,l=Math.cos(i.angle),c=Math.sin(i.angle),d=l,u=-c,h=c,p=l,g=Math.cos(e.angle),_=Math.sin(e.angle),m=g,f=-_,y=_,S=g,v=Math.abs(d*m+u*f),R=Math.abs(d*y+u*S),b=Math.abs(h*m+p*f),A=Math.abs(h*y+p*S);return!(Math.abs(n*d+s*u)>a+a*v+o*R||Math.abs(n*h+s*p)>o+a*b+o*A||Math.abs(n*m+s*f)>a+a*v+o*b||Math.abs(n*y+s*S)>o+a*R+o*A)}function Mt(i,e,t){return i<e?e:i>t?t:i}function Ft(i,e,t){return i+(e-i)*t}function Ur(i){return i*i*(3-2*i)}function nh(i){let e=i%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}const E_=[["major_00_fool","愚者","The Fool"],["major_01_magician","魔術師","The Magician"],["major_02_high_priestess","女祭司","The High Priestess"],["major_03_empress","皇后","The Empress"],["major_04_emperor","皇帝","The Emperor"],["major_05_hierophant","教皇","The Hierophant"],["major_06_lovers","戀人","The Lovers"],["major_07_chariot","戰車","The Chariot"],["major_08_strength","力量","Strength"],["major_09_hermit","隱者","The Hermit"],["major_10_wheel_of_fortune","命運之輪","Wheel of Fortune"],["major_11_justice","正義","Justice"],["major_12_hanged_man","倒吊人","The Hanged Man"],["major_13_death","死神","Death"],["major_14_temperance","節制","Temperance"],["major_15_devil","惡魔","The Devil"],["major_16_tower","高塔","The Tower"],["major_17_star","星星","The Star"],["major_18_moon","月亮","The Moon"],["major_19_sun","太陽","The Sun"],["major_20_judgement","審判","Judgement"],["major_21_world","世界","The World"]],T_=[{key:"wands",zh:"權杖",en:"Wands"},{key:"cups",zh:"聖杯",en:"Cups"},{key:"swords",zh:"寶劍",en:"Swords"},{key:"pentacles",zh:"錢幣",en:"Pentacles"}],b_=[["ace","王牌","Ace"],["02","二","Two"],["03","三","Three"],["04","四","Four"],["05","五","Five"],["06","六","Six"],["07","七","Seven"],["08","八","Eight"],["09","九","Nine"],["10","十","Ten"],["page","侍者","Page"],["knight","騎士","Knight"],["queen","皇后","Queen"],["king","國王","King"]],jr=[];for(const[i,e,t]of E_)jr.push({id:i,zhName:e,enName:t,imageUrl:`./assets/cards/${i}.jpg`});for(const i of T_)for(const[e,t,n]of b_){const s=`${i.key}_${e}`;jr.push({id:s,zhName:`${i.zh}${t}`,enName:`${n} of ${i.en}`,imageUrl:`./assets/cards/${s}.jpg`})}const tn=[{id:"single_guidance_1",name:"單張指引牌陣",desc:"聚焦當下最核心的一句行動提醒與心態校準",slots:[{label:"核心指引",hint:"針對問題當下最有幫助的視角、方向與態度",portrait:{x:0,z:-.06},landscape:{x:0,z:-.04}}]},{id:"time_flow_3",name:"時間之流三牌陣",desc:"梳理事件的來龍去脈與未來走向",slots:[{label:"過去",hint:"影響現況的根源與過往成因",portrait:{x:-1.56,z:-.04},landscape:{x:-1.62,z:-.04}},{label:"現在",hint:"當下正在經歷的處境與核心能量",portrait:{x:0,z:-.04},landscape:{x:0,z:-.04}},{label:"未來",hint:"順著目前能量延伸的發展方向",portrait:{x:1.56,z:-.04},landscape:{x:1.62,z:-.04}}]},{id:"mind_body_spirit_3",name:"身心靈三角牌陣",desc:"檢視內在思緒、情感渴望與高我指引",slots:[{label:"心智",hint:"目前的理性思考、觀念與盲點",portrait:{x:-1.12,z:1.22},landscape:{x:-1.28,z:.98}},{label:"情感",hint:"潛意識裡真實的感受與內心渴望",portrait:{x:1.12,z:1.22},landscape:{x:1.28,z:.98}},{label:"靈性指引",hint:"整合身心後的高維度核心建議",portrait:{x:0,z:-1.34},landscape:{x:0,z:-1.02}}]},{id:"four_elements_4",name:"四元素平衡牌陣",desc:"從行動、情感、思維、現實四個面向全面剖析",slots:[{label:"火・行動",hint:"外在推進力、熱情與直覺動機",portrait:{x:0,z:-1.78},landscape:{x:0,z:-1.16}},{label:"水・情感",hint:"情緒流動、直覺感受與人際連結",portrait:{x:-1.36,z:.04},landscape:{x:-1.58,z:.02}},{label:"風・思維",hint:"邏輯判斷、溝通方式與思緒盲區",portrait:{x:1.36,z:.04},landscape:{x:1.58,z:.02}},{label:"土・現實",hint:"實際資源、財務與具體落地結果",portrait:{x:0,z:1.84},landscape:{x:0,z:1.2}}]},{id:"relationship_mirror_4",name:"關係對鏡四牌陣",desc:"映照雙方立場、關係課題與未來互動",slots:[{label:"你的狀態",hint:"你在這段關係或合作中的真實心態",portrait:{x:-1.1,z:-1.32},landscape:{x:-1.24,z:-1.06}},{label:"對方狀態",hint:"對方目前的想法、感受與立場",portrait:{x:1.1,z:-1.32},landscape:{x:1.24,z:-1.06}},{label:"關係課題",hint:"雙方之間需要跨越的阻礙或功課",portrait:{x:-1.1,z:1.36},landscape:{x:-1.24,z:1.1}},{label:"未來走向",hint:"關係接下來的整體演變趨勢",portrait:{x:1.1,z:1.36},landscape:{x:1.24,z:1.1}}]},{id:"two_paths_5",name:"二擇一抉擇牌陣",desc:"比較兩條道路各自的發展過程與最終結果",slots:[{label:"抉擇核心",hint:"面對這個選擇時你最核心的內在動機",portrait:{x:0,z:2.12},landscape:{x:0,z:1.18}},{label:"選項 A 過程",hint:"踏上道路 A 近期會經歷的變化",portrait:{x:-.88,z:.05},landscape:{x:-1.24,z:.06}},{label:"選項 B 過程",hint:"踏上道路 B 近期會經歷的變化",portrait:{x:.88,z:.05},landscape:{x:1.24,z:.06}},{label:"選項 A 結果",hint:"選擇道路 A 最終帶來的收穫與局勢",portrait:{x:-1.48,z:-2.02},landscape:{x:-2.36,z:-1.06}},{label:"選項 B 結果",hint:"選擇道路 B 最終帶來的收穫與局勢",portrait:{x:1.48,z:-2.02},landscape:{x:2.36,z:-1.06}}]},{id:"shadow_work_5",name:"陰影探索五牌陣",desc:"照見外在面具與內在陰影，打破重複的生命迴圈",slots:[{label:"當下自我",hint:"目前身心與現實所處的真實位置",portrait:{x:0,z:-2.22},landscape:{x:0,z:-1.26}},{label:"外在面具",hint:"習慣向外界展示或勉強扮演的形象",portrait:{x:-1.52,z:-.36},landscape:{x:-2.06,z:-.22}},{label:"內在陰影",hint:"潛意識裡逃避、壓抑或不願承認的恐懼與渴望",portrait:{x:1.52,z:-.36},landscape:{x:2.06,z:-.22}},{label:"核心課題",hint:"這段經歷與迴圈正試圖教會你的功課",portrait:{x:-.98,z:1.76},landscape:{x:-1.18,z:1.16}},{label:"成長路徑",hint:"帶來療癒與自我整合的下一步心態",portrait:{x:.98,z:1.76},landscape:{x:1.18,z:1.16}}]},{id:"horseshoe_7",name:"馬蹄鐵七牌陣",desc:"針對卡關困局與過渡期，挖掘隱藏變數與破局行動",slots:[{label:"過去影響",hint:"事件的起點與累積至今的遠因",portrait:{x:-1.7,z:-2.38},landscape:{x:-2.92,z:-1.06}},{label:"現在狀態",hint:"你當下所處的立場與真實局勢",portrait:{x:-1.48,z:-.68},landscape:{x:-1.96,z:-.26}},{label:"隱藏因素",hint:"尚未察覺的幕後推力或潛在變數",portrait:{x:-1.02,z:.98},landscape:{x:-1,z:.52}},{label:"主要阻礙",hint:"目前最核心的難關與卡點",portrait:{x:0,z:2.22},landscape:{x:0,z:1.12}},{label:"外在環境",hint:"周遭人事物或客觀局勢帶來的牽動",portrait:{x:1.02,z:.98},landscape:{x:1,z:.52}},{label:"建議行動",hint:"突破目前僵局最務實的行動與心態樞紐",portrait:{x:1.48,z:-.68},landscape:{x:1.96,z:-.26}},{label:"可能結果",hint:"落實建議行動後最可能延伸的發展結局",portrait:{x:1.7,z:-2.38},landscape:{x:2.92,z:-1.06}}]},{id:"venus_love_8",name:"維納斯之愛牌陣",desc:"深度剖析雙方真心、互動張力、潛意識不安與感情未來",slots:[{label:"你的真心",hint:"你內心深處對這段感情的真實期待與愛意",portrait:{x:-1.68,z:-1.24},landscape:{x:-2.14,z:-.74}},{label:"對方真心",hint:"對方內心深處對你的真實感受與想法",portrait:{x:1.68,z:-1.24},landscape:{x:2.14,z:-.74}},{label:"你的影響",hint:"你在實際相處中帶給這段關係的推進或壓力",portrait:{x:-1.68,z:.46},landscape:{x:-2.14,z:.74}},{label:"對方影響",hint:"對方在實際互動中表現出的態度與行動影響",portrait:{x:1.68,z:.46},landscape:{x:2.14,z:.74}},{label:"外在阻礙",hint:"兩人表面爭執或現實層面卡住的阻礙",portrait:{x:0,z:.54},landscape:{x:0,z:.7}},{label:"潛意識課題",hint:"關係背後沒說出口的不安與深層依附課題",portrait:{x:0,z:2.1},landscape:{x:0,z:2.04}},{label:"未來趨勢",hint:"這段感情接下來的整體演變方向",portrait:{x:0,z:-2.58},landscape:{x:0,z:-1.98}},{label:"感情指引",hint:"給你在這段關係中最溫柔務實的行動建議",portrait:{x:0,z:-1.02},landscape:{x:0,z:-.64}}]},{id:"celtic_cross_10",name:"塞爾特十字牌陣",desc:"全方位剖析重大人生轉折、潛意識根源、外在環境與最終結果",slots:[{label:"現況核心",hint:"你目前身處的核心局勢與主要能量",crossBase:!0,portrait:{x:-.74,z:-.36},landscape:{x:-1.1,z:-.18}},{label:"交錯挑戰",hint:"橫疊於現況之上，眼前正面交鋒的關鍵阻礙或助力",crossed:!0,portrait:{x:-.74,z:-.36},landscape:{x:-1.1,z:-.18}},{label:"潛意識根源",hint:"事件底層尚未察覺的深層心理根基與成因",portrait:{x:-.74,z:1.84},landscape:{x:-1.1,z:1.54}},{label:"近期過去",hint:"剛發生並形塑出目前局面的背景脈絡",portrait:{x:-1.96,z:-.36},landscape:{x:-2.52,z:-.18}},{label:"意識目標",hint:"你頭腦中期盼達成的理想方向與最高可能",portrait:{x:-.74,z:-2.22},landscape:{x:-1.1,z:-1.8}},{label:"近期未來",hint:"接下來幾週至數月即將浮現的新局勢",portrait:{x:.48,z:-.36},landscape:{x:.32,z:-.18}},{label:"自我態度",hint:"你面對這件事的主觀心態與所站的位置",portrait:{x:1.82,z:1.94},landscape:{x:2.1,z:1.82}},{label:"外在環境",hint:"周遭他人眼光、家庭職場與客觀環境的影響",portrait:{x:1.82,z:.46},landscape:{x:2.1,z:.58}},{label:"希望與恐懼",hint:"內心深處最盼望卻又最害怕發生的投射",portrait:{x:1.82,z:-1.02},landscape:{x:2.1,z:-.66}},{label:"最終結果",hint:"匯聚所有內在與外在力量後延伸出的長遠走向",portrait:{x:1.82,z:-2.5},landscape:{x:2.1,z:-1.9}}]}];function w_(i=null){const e=i&&tn.length>1?tn.filter(t=>t.id!==i):tn;return e[Math.floor(Math.random()*e.length)]}const A_={upright:"用溫柔而堅定的力量面對挑戰，內心的勇氣勝過蠻力。",reversed:"對自己的能力有些沒信心，情緒也容易一下子就被牽動。"},C_={upright:"凡事終將回到公平的天秤上，誠實面對，因果自有答案。",reversed:"覺得有點不公平，或是逃避該負的責任，真相仍待釐清。"},R_={upright:"一個階段正在結束，為的是讓更好的新篇章能夠展開。",reversed:"明知該放下卻還捨不得，改變的腳步暫時被自己拖住了。"},P_={upright:"用耐心調和不同的力量，在生活中找到剛剛好的平衡點。",reversed:"步調有點失衡，太過或不及，需要重新找回生活的節奏。"},L_={upright:"內心有個聲音在召喚你覺醒，是時候正視真正想做的事了。",reversed:"對自己太過苛責，或是選擇忽略內心那個重要的召喚。"},I_={"The Fool":{upright:"帶著初生之犢的勇氣，放心踏出這一步，未知的旅程正等著你。",reversed:"有點猶豫不決，害怕踏出舒適圈，也可能行動前思慮太少。"},"The Magician":{upright:"你擁有實現目標所需的一切資源，只要專注意念，就能心想事成。",reversed:"才華還沒被好好運用，或是心力太分散，讓計畫遲遲無法落地。"},"The High Priestess":{upright:"答案其實在你心裡，靜下心傾聽直覺，會比向外尋求更準確。",reversed:"與內在直覺有些疏離，或是有些事還不到能說出口的時候。"},"The Empress":{upright:"豐盛與滋養正在你身邊蔓延，也是創造力與愛湧現的時刻。",reversed:"照顧別人之餘也別忘了自己，創造力暫時卡住，需要重新滋養身心。"},"The Emperor":{upright:"用穩健的架構與決心掌握局面，展現出可靠的領導力量。",reversed:"掌控欲望過了頭，或是規則鬆散、缺乏該有的秩序與紀律。"},"The Hierophant":{upright:"傳統智慧與既有制度能給你穩定的指引，值得參考前人經驗。",reversed:"不想再照舊有規矩走，開始想走出屬於自己的一條路。"},"The Lovers":{upright:"一段建立在真心與共同價值上的關係，讓彼此更加契合。",reversed:"價值觀出現落差，關係需要多一點溝通，或面臨不易的抉擇。"},"The Chariot":{upright:"憑著堅定的意志力克服阻礙，朝目標穩穩前進、贏得勝利。",reversed:"方向有點失焦，或是內心兩股力量在拉扯，需要重新聚焦。"},Strength:A_,"The Hermit":{upright:"適合暫時退一步，獨處沉澱，向內尋找屬於自己的答案。",reversed:"把自己關得太久，感覺有點孤立，該找人說說話、走出來了。"},"Wheel of Fortune":{upright:"命運的齒輪正在轉動，變化即將帶來新的機會與轉折。",reversed:"感覺運勢卡住或事與願違，其實只是循環走到另一個階段。"},Justice:C_,"The Hanged Man":{upright:"換個角度看事情，暫時放手等待，反而能看見新的可能。",reversed:"遲遲不肯放下，原地打轉，拖延反而讓自己更綁手綁腳。"},Death:R_,Temperance:P_,"The Devil":{upright:"看看是什麼樣的執念或習慣把自己綁住，覺察就是鬆綁的開始。",reversed:"開始有意識要掙脫舊有的束縛，慢慢找回屬於自己的主導權。"},"The Tower":{upright:"舊有的框架突然瓦解，看似震盪，卻是騰出空間迎接真實的開始。",reversed:"還在抗拒必要的改變，或是把即將到來的震盪一再往後拖延。"},"The Star":{upright:"低潮之後重新燃起希望，相信美好的事情正在慢慢靠近。",reversed:"對未來有點失去信心，需要重新找回對自己與世界的信任。"},"The Moon":{upright:"有些事還籠罩在迷霧與不安中，但直覺會帶你找到方向。",reversed:"困惑與恐懼漸漸散去，事情的真相開始變得清晰起來。"},"The Sun":{upright:"喜悅、活力與成功正在向你靠近，盡情享受這份明亮的能量。",reversed:"快樂暫時打了折扣，成果來得慢一些，也該多關心內在小孩。"},Judgement:L_,"The World":{upright:"一段旅程圓滿完成，所有努力都到位，值得好好慶祝這份完整。",reversed:"還差臨門一腳才算完成，或是走了捷徑讓結果不夠踏實。"},"Ace of Wands":{upright:"一股新的靈感與熱情正在燃起，是展開行動的絕佳起點。",reversed:"動力還沒真正點燃，靈感卡住，或是遲遲踏不出第一步。"},"Two of Wands":{upright:"站在更高的地方規劃未來，準備踏出舒適圈迎接新版圖。",reversed:"對未知有些猶豫，寧可待在安全範圍，計畫也還沒想清楚。"},"Three of Wands":{upright:"眼光放遠，先前的努力開始拓展，機會正緩緩從遠方而來。",reversed:"進度比預期慢，視野暫時受限，計畫需要重新調整方向。"},"Four of Wands":{upright:"值得慶祝的時刻到了，家人朋友團聚，氣氛溫暖又和樂。",reversed:"慶祝的心情延後了些，或是家庭、住所正經歷一些調整。"},"Five of Wands":{upright:"意見紛雜、彼此較勁，透過良性的競爭激盪出更好的火花。",reversed:"衝突暫時平息，或是紛爭轉往內心，變成自己與自己的拉扯。"},"Six of Wands":{upright:"努力終於獲得肯定，帶著勝利的光采，值得抬頭挺胸。",reversed:"肯定來得慢一些，或是成就感只有自己知道也無妨。"},"Seven of Wands":{upright:"堅守自己的立場，即使面對挑戰也要穩穩守住這份信念。",reversed:"壓力排山倒海而來，有點想放棄，感覺自己孤軍奮戰。"},"Eight of Wands":{upright:"事情進展迅速，訊息與行動快速到位，順勢而為就對了。",reversed:"步調突然慢了下來，事情延誤，讓人有點焦急想加快腳步。"},"Nine of Wands":{upright:"雖然已經有點疲憊，仍憑著韌性守住陣地，撐過最後一哩路。",reversed:"身心俱疲、防備心變重，快到終點卻幾乎想放棄，需要喘口氣。"},"Ten of Wands":{upright:"肩上扛著不少責任，雖然辛苦，但終點已經在不遠處。",reversed:"負擔重得喘不過氣，是時候放下一些、學著分擔或授權了。"},"Page of Wands":{upright:"帶著滿滿好奇心探索新點子，充滿冒險與熱情的起步。",reversed:"計畫還不夠踏實，三分鐘熱度，方向感也有點模糊。"},"Knight of Wands":{upright:"滿懷熱情勇往直前，帶著冒險精神迎向新的挑戰與旅程。",reversed:"行動有點衝動躁進，能量四散，容易半途改變主意。"},"Queen of Wands":{upright:"自信、獨立又溫暖，用充沛的熱情感染身邊的每一個人。",reversed:"對自己有點沒安全感，情緒容易被牽動，或顯得強勢固執。"},"King of Wands":{upright:"以遠見與魄力領導全局，具備開創新局的企業家精神。",reversed:"行事有些急躁專斷，期望值過高，讓人感覺不容易親近。"},"Ace of Cups":{upright:"一份新的情感正在萌芽，內心洋溢著愛與溫柔的能量。",reversed:"情感表達有點壓抑，內心感覺空虛，需要重新打開心房。"},"Two of Cups":{upright:"彼此心意相通、互相吸引，建立一段對等而真誠的連結。",reversed:"關係中出現一點失衡，溝通有落差，需要多一些理解。"},"Three of Cups":{upright:"與朋友歡聚同樂，一起分享喜悅，友誼帶來滿滿的能量。",reversed:"玩得有點過頭，或人際間出現閒言閒語，讓關係有些疏離。"},"Four of Cups":{upright:"對眼前的一切提不起勁，需要停下來想想真正想要的是什麼。",reversed:"沉悶的心情逐漸鬆動，重新對生活與機會燃起興趣。"},"Five of Cups":{upright:"為失去的事物感到失落，但別忘了回頭看看還留著的部分。",reversed:"漸漸走出低潮，開始接受已經發生的事，重新找回平靜。"},"Six of Cups":{upright:"懷念起單純美好的過去，那份純真的溫暖依然溫暖人心。",reversed:"有點沉溺在回憶裡，該把眼光放回當下，往前繼續走。"},"Seven of Cups":{upright:"眼前有許多選項與幻想，需要看清楚哪個才是真正實在的。",reversed:"思緒漸漸清晰，終於能從一堆選擇中做出踏實的決定。"},"Eight of Cups":{upright:"即使已擁有不少，仍決定轉身離開，去追尋更深的意義。",reversed:"明知該離開卻遲遲不肯走，在原地徘徊、拿不定主意。"},"Nine of Cups":{upright:"心願得到滿足，滿滿的知足與幸福感讓人由衷微笑。",reversed:"表面滿足內心卻空虛，或是享樂過了頭反而不太踏實。"},"Ten of Cups":{upright:"家庭和樂、情感圓滿，這份幸福是內心最深的富足。",reversed:"關係中有些小摩擦，期待與現實有落差，需要多些包容。"},"Page of Cups":{upright:"帶著純真的好奇心接收靈感或訊息，情感細膩又富創意。",reversed:"情緒容易反覆，創作靈感暫時卡住，心思也有些不成熟。"},"Knight of Cups":{upright:"浪漫又體貼，跟隨內心的感受，用真誠去追求所愛。",reversed:"容易活在浪漫想像裡，情緒陰晴不定，讓人有點捉摸不定。"},"Queen of Cups":{upright:"溫柔體貼、情感豐沛，用細膩的直覺照顧身邊的人。",reversed:"情緒界線變得模糊，容易被他人的情緒淹沒或過度依賴。"},"King of Cups":{upright:"情緒穩定又成熟，能以圓融的智慧同理並包容他人。",reversed:"表面平靜內心暗潮洶湧，情緒被壓抑或用來操控局面。"},"Ace of Swords":{upright:"思路瞬間清晰，一個重要的想法或真相破繭而出。",reversed:"思緒有些混亂，溝通容易產生誤會，判斷也不夠清楚。"},"Two of Swords":{upright:"面對兩難的選擇暫時按兵不動，內心處於觀望的僵局。",reversed:"遲遲無法決定，資訊太多反而更亂，緊繃的情緒也該鬆一鬆。"},"Three of Swords":{upright:"心裡有些傷痛與失落，允許自己感受，才能真正療癒。",reversed:"傷口正在慢慢癒合，學著原諒，把心裡的痛慢慢放下。"},"Four of Swords":{upright:"是時候停下來好好休息，讓身心沉澱，養足接下來的力氣。",reversed:"休息不夠徹底，內心仍不安穩，或是被迫暫停感到煩躁。"},"Five of Swords":{upright:"這場爭執贏了面子卻可能傷了關係，值得想想是否值得。",reversed:"衝突後開始尋求和解，也可能還有些心結尚未真正放下。"},"Six of Swords":{upright:"帶著過去的經驗緩緩駛向平靜水域，正朝更好的方向前進。",reversed:"還捨不得離開熟悉的困境，有些課題仍在原地打轉。"},"Seven of Swords":{upright:"需要一點策略與低調行事，但也別忘了對自己誠實。",reversed:"隱瞞的事情逐漸浮出檯面，是時候坦誠面對而不是迴避。"},"Eight of Swords":{upright:"感覺被困住動彈不得，但那道枷鎖其實多半來自自己的想法。",reversed:"開始看清限制自己的其實是舊有的想法，慢慢鬆綁重獲自由。"},"Nine of Swords":{upright:"夜裡輾轉難眠、憂慮纏身，其實多數擔心並不如想像中真實。",reversed:"壓在心頭的焦慮漸漸鬆開，願意求助，黑暗過後終見曙光。"},"Ten of Swords":{upright:"一個階段辛苦地走到了盡頭，但谷底之後就是全新的起點。",reversed:"情況正在緩慢好轉，或是還在抗拒接受一段已經結束的事。"},"Page of Swords":{upright:"充滿好奇心與警覺性，樂於學習新知，觀察力也很敏銳。",reversed:"話說得多做得少，思緒容易分散，也容易道聽塗說。"},"Knight of Swords":{upright:"目標明確、行動迅速，帶著銳氣勇敢直衝向前。",reversed:"衝得太快太急，容易魯莽行事，也可能因此耗盡心力。"},"Queen of Swords":{upright:"思路清晰、獨立自主，用坦率直接的態度看清事實。",reversed:"言語變得尖銳冷漠，或是用嚴厲的標準評斷自己與他人。"},"King of Swords":{upright:"憑藉理性與公正的智慧下判斷，展現清晰的權威思維。",reversed:"理智被拿來當作操控的工具，或顯得過於冷酷不近人情。"},"Ace of Pentacles":{upright:"一個實實在在的新機會出現，適合踏實播種、迎接豐收。",reversed:"機會暫時還沒到位，計畫不夠周全，進展也比較緩慢。"},"Two of Pentacles":{upright:"同時兼顧好幾件事，靠著靈活調度在忙碌中找到平衡。",reversed:"事情多到有點應接不暇，步調失衡，該重新安排優先順序。"},"Three of Pentacles":{upright:"與夥伴齊心協力、發揮各自專長，一起把事情做得更好。",reversed:"團隊之間步調不一致，合作出現落差，需要重新溝通協調。"},"Four of Pentacles":{upright:"努力守住已經擁有的資源，重視安全感與穩定的基礎。",reversed:"抓得太緊反而失去彈性，也可能面臨一些財務上的不安。"},"Five of Pentacles":{upright:"眼下經歷一段拮据或孤單的時期，但援手可能就在附近。",reversed:"情況正慢慢好轉，需要的支持與資源也逐漸出現。"},"Six of Pentacles":{upright:"在給予與接受之間找到平衡，善意的分享讓彼此都受惠。",reversed:"這份給予帶著附加條件，或是資源分配得不太對等。"},"Seven of Pentacles":{upright:"先前的耕耘還在成長，此刻適合耐心等待成果慢慢成熟。",reversed:"投入的心力還沒看到回報，讓人有點心急，該重新評估方向。"},"Eight of Pentacles":{upright:"專注鑽研、精益求精，靠著扎實的努力累積真本事。",reversed:"容易分心或想抄捷徑，該重新找回對品質的堅持。"},"Nine of Pentacles":{upright:"憑自己的努力享有富足與自在，這份獨立值得好好品味。",reversed:"忙於工作忘了照顧自己，或是這份自在還帶著一絲不安。"},"Ten of Pentacles":{upright:"家族的努力累積成長遠的富足，這份根基能傳承下去。",reversed:"家族或財務上出現一些紛擾，長遠的穩定暫時受到考驗。"},"Page of Pentacles":{upright:"帶著踏實的態度學習新技能，一步步為未來打下基礎。",reversed:"計畫還停在紙上談兵，缺乏實際行動，目標也不夠踏實。"},"Knight of Pentacles":{upright:"腳踏實地、按部就班，用穩定的耐心一步步達成目標。",reversed:"步調變得有些懶散停滯，或是過於謹慎而錯失機會。"},"Queen of Pentacles":{upright:"務實又溫暖，善於把資源照顧成生活中實際的幸福。",reversed:"在照顧他人與工作間失去平衡，容易忽略自己的需求。"},"King of Pentacles":{upright:"憑著穩健的商業頭腦累積豐盛，也懂得照顧身邊的人與資源。",reversed:"容易變得貪心或過度物質導向，也可能顯得固執難以變通。"}},td={"The Fool":{element:"懸崖邊手捻白玫瑰的旅人",scene:"畫面中的年輕人抬頭望向晴朗天空、腳步輕快地走到崖邊，腳邊的小白狗興奮躍起像在提醒他注意腳下"},"The Magician":{element:"高舉魔杖與一手指地的手勢",scene:"魔術師一手指天、一手指地，面前桌上同時擺齊了權杖、聖杯、寶劍與錢幣四種元素器物"},"The High Priestess":{element:"黑白雙柱間的石榴帷幕與卷軸",scene:"女祭司靜坐於黑白雙柱之間，腿上捧著半掩的智慧卷軸，身後帷幕遮住了深邃的潛意識水域"},"The Empress":{element:"金黃麥田與軟墊上的豐饒身影",scene:"皇后斜倚在柔軟抱枕上，身邊環繞著成熟飽滿的金黃麥穗與潺潺溪流，頭戴十二星冠"},"The Emperor":{element:"羊頭石座與盔甲長袍",scene:"皇帝端坐在刻有公羊頭的方正石製寶座上，紅袍下穿著堅實盔甲，手握象徵秩序的權杖"},"The Hierophant":{element:"石柱殿堂前交叉的雙把鑰匙",scene:"教皇端坐於高聳石柱間舉手祝福，台階下放著兩把交叉的鑰匙，兩名隨侍正仰頭傾聽指引"},"The Lovers":{element:"雲端天使祝福下的對望雙人",scene:"一對男女赤誠相對，上方雲層中的大天使張開雙臂降下祝福，身後分別立著果樹與火焰樹"},"The Chariot":{element:"一黑一白兩隻人面獅身獸",scene:"身披星辰戰甲的馭者站在戰車上，面前一黑一白兩隻獅身獸方向不同，他卻不靠韁繩而是以意志統合前行"},Strength:{element:"輕撫獅顎的溫柔雙手",scene:"白衣女子沒有拿任何武器，只是帶著平靜微笑輕輕撫著雄獅的下顎，頭頂浮現無限符號"},"The Hermit":{element:"雪山孤峰上舉起的六芒星提燈",scene:"披著灰袍的老者獨自站在寂靜山頂，手裡的提燈只照亮腳前幾步，卻足以在夜色中引路"},"Wheel of Fortune":{element:"雲端轉動的巨輪與四角生靈",scene:"巨大的命運之輪懸在半空緩緩轉動，輪緣有起有落，四角雲端上的生靈卻依然安穩地捧書閱讀"},Justice:{element:"端平的金秤與筆直向上的雙刃劍",scene:"正義女神正對前方不偏不倚，一手高舉雙刃長劍看清真相，一手穩穩提著衡量得失的天秤"},"The Hanged Man":{element:"倒懸樹幹卻泛著寧靜光暈的臉龐",scene:"男子單腳倒掛在發芽的樹幹上，雙手背在身後，臉上卻沒有痛苦，反而散發平靜透徹的金色光暈"},Death:{element:"黑旗白馬與遠方升起的朝陽",scene:"披甲騎士騎著白馬緩步走過大地，而在遠方兩座高塔之間，一輪金黃太陽正緩緩升起"},Temperance:{element:"雙杯之間斜向流動的水流",scene:"長翅天使一腳踏在岸邊石上、一腳浸入水中，雙手間兩個金杯的水流平穩交融卻一滴未灑"},"The Devil":{element:"頸上寬鬆未鎖死的鐵鍊",scene:"一對男女站在惡魔底座前看似受困，但仔細看他們脖子上的鎖鍊其實非常寬鬆，隨時都能自己取下"},"The Tower":{element:"閃電劈開的高塔與墜落的皇冠",scene:"一道突如其來的閃電震落了高塔頂端的金冠，黑夜裡火星四散，原本封閉的舊高牆瞬間裂開"},"The Star":{element:"夜空八芒大星與注入池水的雙壺",scene:"星空下的女子單膝跪在岸邊，將一壺水倒入池中、另一壺澆灌大地，頭頂閃耀著溫暖明亮的八芒星"},"The Moon":{element:"雙塔小徑與水邊浮出的螯蝦",scene:"朦朧月光下蜿蜒小徑通往遠方雙塔，池邊的螯蝦剛爬上岸，狼與狗正對著月亮低鳴"},"The Sun":{element:"向日葵花牆前騎白馬的孩童",scene:"燦爛巨大的太陽照耀全場，圍牆上盛開著金黃向日葵，騎在白馬上的孩童張開雙臂毫無防備地歡笑"},Judgement:{element:"雲端號角聲中張開雙臂的人群",scene:"天使自雲端吹響號角，下方的人們紛紛抬頭張開雙臂，像聽見內心深處久違的召喚而甦醒"},"The World":{element:"翠綠桂冠花環中輕盈起舞的身影",scene:"女子手持雙杖在橢圓形綠葉花環中央自在起舞，四周雲端守護著象徵圓滿整合的四象生靈"},"Ace of Wands":{element:"雲中伸出握著新芽木杖的手",scene:"一隻手從雲端穩穩握住粗壯木杖，杖身正冒出鮮綠嫩葉，遠方山巒與城堡清晰可見"},"Two of Wands":{element:"城垛上捧著地球儀遠眺的身影",scene:"紅袍男子站在高處城牆邊，一手握著權杖、一手托著小小的地球儀望向遼闊海面，另一支杖還固定在牆上"},"Three of Wands":{element:"金色海灣上緩緩航行的船隻",scene:"男子背對畫面站在崖上望向金黃色的大海，海面上已有船隻揚帆遠航，三根權杖穩穩立在身旁"},"Four of Wands":{element:"鮮花果實編織的四柱慶典花棚",scene:"四根立起的權杖掛滿繁茂花環，花棚後方人們高舉花束歡呼迎接，遠處是安穩溫暖的城鎮"},"Five of Wands":{element:"五名青年交錯揮舞的長杖",scene:"五個穿著不同色衣物的年輕人各自舉起長杖交錯碰撞，場面熱鬧紛亂卻更像切磋較勁而非死鬥"},"Six of Wands":{element:"戴著桂冠騎白馬凱旋的騎士",scene:"頭戴勝利桂冠的男子騎在披著綠毯的白馬上，高舉掛著花環的權杖，身旁隨行眾人紛紛仰望祝賀"},"Seven of Wands":{element:"站在高處迎擊下方六根長杖的身影",scene:"男子站在較高的土坡上雙手握杖防守，下方伸出六根權杖逼近，他腳上一雙鞋甚至還不同樣式卻寸步不讓"},"Eight of Wands":{element:"晴空中齊刷刷斜飛落地的八根長杖",scene:"畫面沒有任何人物阻擋，八根長出新芽的權杖在開闊天空中朝同一方向高速飛馳、即將落地"},"Nine of Wands":{element:"頭纏繃帶仍緊握長杖回望的守衛",scene:"頭上纏著白色繃帶的男子雙手扶杖站立，身後整齊排開八根權杖築成防線，眼神帶著疲憊與戒備"},"Ten of Wands":{element:"彎腰抱緊十根沉重木杖前行的背影",scene:"男子雙手死死抱住整整十根長杖低頭前行，木杖幾乎遮住了他的視線，而前方不遠處就是城鎮屋舍"},"Page of Wands":{element:"荒漠中雙手扶杖仰望嫩芽的少年",scene:"身穿火蜥蜴圖騰外衣的年輕侍者站在開闊沙地上，雙手握著比自己還高的權杖，專注凝視杖頭新芽"},"Knight of Wands":{element:"紅鬃駿馬騰空躍起的火紅騎士",scene:"披著火焰羽毛戰袍的騎士策馬高高躍起，手舉發芽權杖蓄勢狂奔，充滿按捺不住的行動熱力"},"Queen of Wands":{element:"向日葵與寶座前靜坐的黑貓",scene:"皇后一持向日葵、一握權杖端坐獅紋寶座，神情明朗自信，腳邊端坐著一隻沉穩靈敏的黑貓"},"King of Wands":{element:"火蜥蜴披風與側身前傾的君王",scene:"身穿火紅長袍的國王握著開葉權杖，身體微向前傾、目光果決地望向遠方，隨時準備親自號令出發"},"Ace of Cups":{element:"五道清泉湧出蓮花池的滿溢金杯",scene:"雲端伸出的手托起純金聖杯，五道清澈水柱自杯口湧入滿開睡蓮的池塘，白鴿正銜著祝福落下"},"Two of Cups":{element:"舉杯相對與上方雙蛇雙翼徽記",scene:"一對男女平等地伸手交換金杯，兩人上方浮現象徵交融與治癒的雙蛇獅子雙翼標誌"},"Three of Cups":{element:"豐收瓜果間高舉酒杯共舞的三人",scene:"三名女子圍成一圈把金杯高高舉向空中，腳邊鋪滿南瓜與葡萄果實，洋溢著自在分享的暖意"},"Four of Cups":{element:"樹下雙臂交叉低頭與雲中遞出的第四杯",scene:"青年抱胸坐在樹下盯著地上三個杯子發呆，身旁雲端明明伸出一隻手遞來第四只金杯，他卻還沒抬頭看見"},"Five of Cups":{element:"倒下的三只酒杯與身後仍立著的兩只杯",scene:"披著黑斗篷的身影低頭凝視面前翻倒流散的三只杯子，卻暫時背對了身後依然完好立著的兩只杯與通往對岸的石橋"},"Six of Cups":{element:"老庭園裡遞出插滿白花聖杯的孩童",scene:"溫暖寧靜的古老庭院裡，較年長的孩子彎腰把裝著白色花朵的金杯輕輕遞給年幼的夥伴"},"Seven of Cups":{element:"雲霧中浮現裝著各色幻象的七只杯",scene:"黑影背對鏡頭仰望半空濃雲，七只聖杯裡分別浮出城堡、珠寶、桂冠、巨龍與蒙紗人影，令人眼花撩亂"},"Eight of Cups":{element:"月夜裡轉身走向山嶺的紅衣背影",scene:"紅衣人拄著木杖在夜色中獨自往高處山路走去，身後整齊疊放著八只金杯，中間卻留有一道明顯缺口"},"Nine of Cups":{element:"弧形長桌上整齊排開的九只金杯",scene:"衣著體面的男子雙臂抱胸安坐長凳，臉上帶著滿意微笑，身後高桌弧形陳列著九只閃亮金杯"},"Ten of Cups":{element:"橫跨天際的十杯彩虹與相擁的家人",scene:"十只金杯排列在七彩長虹之上，下方綠地上的伴侶張開雙臂仰望天空，兩個孩子在一旁牽手歡跳"},"Page of Cups":{element:"聖杯口探出頭對望的小藍魚",scene:"身穿荷葉花紋藍衣的年輕侍者站在海浪邊，手裡捧著的金杯竟探出一條小魚，他正帶著驚奇溫柔地看著牠"},"Knight of Cups":{element:"白馬上平穩托舉金杯緩步前行的騎士",scene:"頭盔與靴跟帶有羽翼的騎士騎著優雅白馬，沒有疾馳衝刺，而是平穩溫柔地將手中的聖杯向前遞出"},"Queen of Cups":{element:"水岸貝殼寶座上雙手珍視的華麗有蓋聖杯",scene:"皇后坐在浪花輕拍的岸邊石座上，雙手捧著唯一一只蓋上精緻頂蓋的聖杯靜靜端詳，神情深邃柔和"},"King of Cups":{element:"翻湧海浪中央卻穩如磐石的寶座",scene:"國王的石座立在波濤起伏的大海中央，遠處船隻與游魚翻騰，他卻神態自若地握著金杯與權杖"},"Ace of Swords":{element:"刺穿皇冠並懸著橄欖枝的筆直銀劍",scene:"雲中伸出的手緊握雙刃長劍直指蒼穹，劍尖穿過金色皇冠，兩側垂掛著象徵和平與勝利的枝葉"},"Two of Swords":{element:"蒙著雙眼於胸前交叉雙劍的女子",scene:"白衣女子蒙著雙眼坐在暗夜海岸的石椅上，雙手各持一柄長劍在胸前交叉護住心口，身後是暗礁與海面"},"Three of Swords":{element:"烏雲暴雨下穿過紅心的三把長劍",scene:"灰暗雲層降下密集雨絲，三把長劍交錯穿過鮮紅的心，將原本藏在心底的情緒傷口直接攤在眼前"},"Four of Swords":{element:"彩繪玻璃窗下雙手合十靜臥的石雕騎士",scene:"教堂彩窗柔和的光線下，騎士雙手合十平躺在石台休憩，牆上掛著三把劍，身側留有一把備用之劍"},"Five of Swords":{element:"抱著三把劍回頭冷笑的身影與遠處離去的兩人",scene:"前景男子獨自收攏了五把劍、嘴角帶著一絲複雜神情，而後方兩人正低頭落寞地走向水邊，天際雲層翻亂"},"Six of Swords":{element:"插著六把劍緩緩駛向平靜水面的渡船",scene:"船夫撐篙載著披斗篷的母子渡河，船右側水花湍急，而船頭朝向的遠方水域卻格外平靜開闊"},"Seven of Swords":{element:"抱走五把劍卻頻頻回頭張望的腳步",scene:"男子躡手躡腳從營帳旁抱走五把劍，地上還留著兩把沒帶走，他邊走邊回頭看向身後的營地"},"Eight of Swords":{element:"泥濘水窪旁被白布纏繞與八劍圍繞的身影",scene:"紅衣女子蒙著眼站在八把插地的長劍旁看似受困，但她雙腳並沒有被綁住，前方其實仍留有走出去的空隙"},"Nine of Swords":{element:"暗夜床頭雙手掩面與牆上橫列的九把劍",scene:"深沉黑夜裡一人從床上驚坐而起、雙手掩面，身後黑牆上水平懸著九把沉甸甸的長劍，像揮之不去的思緒"},"Ten of Swords":{element:"暗夜盡頭海平線上泛起的金黃曙光",scene:"雖然地上身影背負十把長劍象徵一段煎熬走到終點，但遠方漆黑天幕下已清楚亮起一道平靜溫暖的金色晨光"},"Page of Swords":{element:"疾風雲朵間雙手舉劍警覺回望的少年",scene:"年輕侍者站在起伏高地上雙手握劍斜舉，髮絲與樹梢被風吹動，眼神機敏地回望觀察四周動靜"},"Knight of Swords":{element:"逆風策馬高舉長劍疾馳而出的騎士",scene:"騎士伏身策馬全速向前衝刺，高舉的長劍劃破狂風與飛雲，連一旁的樹冠都被強勁氣勢吹彎"},"Queen of Swords":{element:"雲海高座上筆直立劍並伸出左手的皇后",scene:"皇后側坐於高空石座之上，右手長劍筆直朝天毫不偏斜，左手卻溫和向前微張，兼具清晰界線與傾聽空間"},"King of Swords":{element:"蝴蝶寶座上正面凝視並微斜長劍的君王",scene:"身穿藍紫長袍的國王正對前方端坐，眼神冷靜銳利，身後高聳石椅刻有蛻變蝴蝶與新月紋飾"},"Ace of Pentacles":{element:"雲端捧出的金幣與通往遠山的拱門花園",scene:"一隻手自雲中托出閃耀五芒星的大金幣，下方是開滿白百合的翠綠花園與一道通往遠方山脈的綠意拱門"},"Two of Pentacles":{element:"無限符號緞帶間上下拋接的兩枚金幣",scene:"青年在起伏波浪與船隻背景前輕巧踏步，雙手間兩枚金幣被無限符號形狀的紅絲帶串聯流轉"},"Three of Pentacles":{element:"石拱廊下抬頭討論藍圖的工匠與修道人",scene:"年輕石匠站在長凳上專注雕琢教堂拱門，兩位手捧建築圖紙的人正站在下方認真與他核對細節"},"Four of Pentacles":{element:"城鎮外緊抱胸前金幣並踩住腳下金幣的身影",scene:"頭頂一枚金幣的男子坐在石墩上，雙臂緊緊環抱胸前金幣，連兩隻腳也牢牢踩住地上的另外兩枚金幣"},"Five of Pentacles":{element:"風雪街頭走過明亮彩繪玻璃窗的兩人",scene:"大雪紛飛的夜裡兩個衣衫單薄的人艱難前行，他們身旁牆上明明亮著五枚金幣圖樣的溫暖彩窗，兩人卻低著頭沒抬眼看"},"Six of Pentacles":{element:"一手持天秤、一手分享金幣的商人",scene:"衣著寬裕的商人左手提著公正天秤衡量輕重，右手將金幣分給跪在面前的求助者"},"Seven of Pentacles":{element:"下巴輕靠鋤頭凝視藤蔓上七枚金幣的農人",scene:"農夫停下耕作把雙手疊在長鋤柄上，低頭靜靜打量面前茂密藤葉間已經結出的金幣果實"},"Eight of Pentacles":{element:"木工桌前埋頭細細敲刻金幣的工匠",scene:"遠離後方城鎮喧囂的工作台前，年輕匠人手握槌鑿專注雕刻手中的金幣，一旁木柱已整齊掛滿成品"},"Nine of Pentacles":{element:"豐盛葡萄莊園中手停獵鷹的優雅女子",scene:"身穿金黃錦袍的女子悠然漫步在結滿葡萄與金幣的私人花園裡，戴著手套的左手輕巧停著一隻溫馴獵鷹"},"Ten of Pentacles":{element:"家族拱門下白髮長者、伴侶孩童與雙犬",scene:"十枚金幣如生命之樹般點綴畫面，拱門旁白髮長者慈祥坐看年輕伴侶交談，孩童正伸手輕撫獵犬"},"Page of Pentacles":{element:"綠茵田野上雙手輕托金幣專注端詳的少年",scene:"年輕侍者站在開闊草地與耕田前，雙手只輕輕托著金幣底部，目光像捧著珍貴種子般全神貫注"},"Knight of Pentacles":{element:"耕地高處靜立不動的黑馬與手捧金幣的騎士",scene:"她是四位騎士中唯一沒有讓馬奔跑的一位——健壯黑馬四蹄穩穩站定在犁好的田地旁，騎士正冷靜審視遠方道路"},"Queen of Pentacles":{element:"玫瑰花拱下雙手懷抱金幣與草叢間的野兔",scene:"皇后坐在盛開紅玫瑰與果實雕刻的石座上溫柔低頭捧著金幣，右下角草叢裡還蹦出一隻充滿生機的棕色小兔"},"King of Pentacles":{element:"爬滿葡萄藤與公牛雕飾的富饒寶座",scene:"國王身披繡滿葡萄果串的華服安坐於公牛石座，一手握權杖、一手輕鬆扶著腿上的金幣，神態篤定踏實"}};function Qr(i,e){const t=I_[i];return t?e?t.reversed:t.upright:""}function pa(i){return tn.find(e=>e.id===i)||tn[0]}function D_(i){return/(塞爾特|凱爾特|十字牌陣|十張)/.test(i)?"celtic_cross_10":/(維納斯|八張)/.test(i)?"venus_love_8":/(馬蹄鐵|七張)/.test(i)?"horseshoe_7":/(陰影|五芒星|面具)/.test(i)&&/(牌陣|探索)/.test(i)?"shadow_work_5":/(二擇一|二選一|抉擇牌陣)/.test(i)?"two_paths_5":/(關係對鏡|對鏡牌陣)/.test(i)?"relationship_mirror_4":/(四元素)/.test(i)?"four_elements_4":/(身心靈|三角牌陣)/.test(i)?"mind_body_spirit_3":/(時間之流|聖三角|過去現在未來)/.test(i)?"time_flow_3":/(單張|一張牌|每日一抽|今日指引)/.test(i)?"single_guidance_1":null}function nd(i){const e=i.join(" ").trim(),t=(i[i.length-1]||"").trim(),n=D_(e),s=/(還是|或者|或是|猶豫|二選一|二擇一|兩難|選哪|哪一個|該不該|要不要|去留|離職|跳槽|轉職|換工作|留任|告白|搬家|兩條路|兩個選擇|offer)/i.test(e),r=/(感情|愛情|戀愛|曖昧|喜歡|暗戀|前任|前男友|前女友|複合|復合|分手|斷聯|冷戰|男友|女友|另一半|伴侶|老公|老婆|婚姻|結婚|桃花|單身|脫單|暈船|冷淡|已讀|對象|交往|約會)/.test(e),a=/(合夥|同事|主管|老闆|朋友|家人|父母|客戶|關係|相處|對方|他|她)/.test(e),o=/(工作|職場|事業|升遷|面試|求職|找工作|創業|開店|專案|業績|公司|上班|薪水|副業)/.test(e),l=/(迷茫|迷惘|焦慮|壓力|心情|內耗|低潮|方向|不知道自己|很累|疲憊|卡住|身心|意義|沒動力|不安)/.test(e),c=/(整體|全面|全方位|財務|金錢|財運|資源|規劃|計畫|平衡|檢視|盤點)/.test(e),d=!s&&(/(今日|今天|當下|此刻|明天|等一下|待會).*(指引|提醒|注意什麼|心態|態度|能量|建議)/.test(e)||/(抽一張|單張|一句提醒|一個提醒|快速指引)/.test(e)),u=r&&!/(單身|脫單|新對象|新桃花)/.test(e)&&(/(復合|複合|分手|斷聯|冷戰|僵局|忽冷忽熱|反覆|拉扯|口是心非|真心|潛意識|婚姻危機|第三者|放不下|糾纏|深層|徹底)/.test(e)||e.length>=36&&/(曖昧|前任|伴侶|男友|女友|老公|老婆)/.test(e)),h=r&&!/(單身|脫單|新對象|新桃花)/.test(e)||a&&/(對方|他|她|合夥|主管|老闆|同事|朋友|家人|伴侶)/.test(e),p=/(重複|總是|每次都|一樣的模式|迴圈|輪迴|陰影|面具|討好|逞強|自我懷疑|自我價值|原生家庭|恐懼|逃避|不敢面對|內在小孩|突破自我)/.test(e),g=/(卡關|卡住很久|停滯|僵局|瓶頸|過渡期|一直沒進展|找不到原因|不知道問題出在哪|怎麼突破|破局|轉機|隱藏|外在環境|阻礙)/.test(e),_=/(人生轉折|重大決定|重大轉折|跨領域|人生方向|長遠規劃|年度規劃|整年|全方位深度|家庭與事業|多方壓力|徹底剖析|全局|連環|何去何從)/.test(e)||e.length>=52&&o&&l&&c,m=/^(我想問|想問|問|算|看)?(最近|今年|本月|下個月|近期)?(的)?(整體)?(運勢|感情|愛情|工作|事業|財運|學業|人際|桃花)(好不好|如何|怎樣|怎麼樣)?[？?！!。～~]*$/.test(e),f=d||/(曖昧|前任|前男|前女|男友|女友|伴侶|老公|老婆|單身|同事|主管|合夥|面試|開會|提案|考試|專案|創業|離職|轉職|跳槽|搬家|新公司|現職|兩個月|三個月|半年|最近變|突然|一直|目前在|考慮|拿到|總是)/.test(e)||e.length>=22,y=d||!!n||/(想法|心態|怎麼想|走向|發展|結果|未來|建議|怎麼做|該怎麼|注意什麼|態度|好不好|適不適合|機會|可能|原因|盲點|阻礙|課題|選哪|比較|突破|破局|行動|方案|因素|知道|指引|盤點|檢視|評估|全貌|剖析|探索|看清|了解|方向|狀態)/.test(e)||s,S=e.length<=12&&/(會不會|是不是|能不能|有沒有|嗎|呢)[？?]*$/.test(t);return{joined:e,latest:t,totalLen:e.length,turnCount:i.length,explicitSpreadId:n,hasChoice:s,hasLove:r,hasInterpersonal:a,hasCareer:o,hasInner:l,hasHolistic:c,isQuickSingleGuidance:d,isDeepRomance:u,isTwoPersonInteraction:h,isShadowLoop:p,isStuckComplexProblem:g,isMajorCrossroads:_,hasVagueFortune:m,hasSpecificContext:f,hasFocusAngle:y,isPureYesNoShort:S}}function id(i){const e={single_guidance_1:"這個問題很聚焦在當下的心態提醒，我們用「單張指引牌陣」，抽出最純粹關鍵的一張牌為你定錨。",time_flow_3:"我們用經典的「時間之流三牌陣」，順著過去的脈絡與當下的處境，看看接下來自然延伸的方向。",mind_body_spirit_3:"想先陪你理清內心的聲音，我們用「身心靈三角牌陣」，看看你現在的思緒、心底真實的感受，以及高維度的指引。",four_elements_4:"這件事適合從行動、人際感受、思考策略與現實資源四個面向一起盤點，用「四元素平衡牌陣」最能幫你看清全貌。",relationship_mirror_4:"這件事牽動著兩個人的互動，我們用「關係對鏡四牌陣」，映照你與對方的真實狀態、中間的課題，以及接下來的走向。",two_paths_5:"你正站在兩難的路口，我們用「二擇一抉擇牌陣」，同時攤開兩條路各自的過程與結果，陪你安心做決定。",shadow_work_5:"這份困惑觸及了內在深處的慣性與自我課題，我們用「陰影探索五牌陣」，溫柔照見外在面具與內心恐懼，陪你找到突破迴圈的成長路徑。",horseshoe_7:"這件事已經卡關了一陣子，牽涉潛在變數與外在局勢，我們用「馬蹄鐵七牌陣」，深入找出隱藏因素、核心阻礙與最關鍵的破局行動。",venus_love_8:"這段感情裡藏著比較深的情緒拉扯與未說出口的心事，我們用「維納斯之愛牌陣」，細膩對照雙方的真心、互動影響、潛意識課題與感情指引。",celtic_cross_10:"這是一道牽動長遠方向的重要課題，我們用最完整的「塞爾特十字牌陣」，從眼前的交錯挑戰、潛意識根源到外在環境與最終結果，為你做一次透徹的全景剖析。"};return i.explicitSpreadId&&e[i.explicitSpreadId]?{spreadId:i.explicitSpreadId,reason:e[i.explicitSpreadId]}:i.hasChoice?{spreadId:"two_paths_5",reason:e.two_paths_5}:i.isQuickSingleGuidance?{spreadId:"single_guidance_1",reason:e.single_guidance_1}:i.isMajorCrossroads?{spreadId:"celtic_cross_10",reason:e.celtic_cross_10}:i.isDeepRomance?{spreadId:"venus_love_8",reason:e.venus_love_8}:i.isTwoPersonInteraction?{spreadId:"relationship_mirror_4",reason:e.relationship_mirror_4}:i.isShadowLoop?{spreadId:"shadow_work_5",reason:e.shadow_work_5}:i.isStuckComplexProblem?{spreadId:"horseshoe_7",reason:e.horseshoe_7}:i.hasInner&&!i.hasCareer&&!i.hasHolistic?{spreadId:"mind_body_spirit_3",reason:e.mind_body_spirit_3}:i.hasHolistic||i.hasCareer&&/(創業|開店|專案|規劃|資源|全面|財務)/.test(i.joined)?{spreadId:"four_elements_4",reason:e.four_elements_4}:{spreadId:"time_flow_3",reason:e.time_flow_3}}function sd(i,e,t){const n=i.map(r=>r.replace(/[？?！!。]+$/g,"").trim()).filter(Boolean);if(n.length===1&&n[0].length>=16)return`${n[0]}？`;const s=n.join("，");switch(t){case"single_guidance_1":return`面對「${s}」，當下最核心的心態提醒與行動指引為何？`;case"two_paths_5":return`面對「${s}」，兩個選擇各自會經歷什麼樣的過程與結果？`;case"venus_love_8":return`關於「${s}」，雙方內心真實心意、互動影響、潛意識課題與接下來的感情指引為何？`;case"relationship_mirror_4":return`關於「${s}」，雙方目前的真實狀態、彼此之間的課題與未來走向為何？`;case"shadow_work_5":return`面對「${s}」，外在面具與內在陰影如何影響當下的我，又該如何走向自我整合與突破？`;case"horseshoe_7":return`針對「${s}」，背後的隱藏因素、核心阻礙、外在環境影響與突破僵局的具體行動為何？`;case"celtic_cross_10":return`面對「${s}」，從當下交錯挑戰、潛意識根源到外在環境與長遠最終結果的完整脈絡為何？`;case"mind_body_spirit_3":return`面對「${s}」，目前的思緒盲點、內心真實渴望與接下來的調適方向為何？`;case"four_elements_4":return`關於「${s}」，在行動、人際情感、思考策略與現實條件上的指引為何？`;default:return`關於「${s}」，過去的脈絡、當下的處境與接下來的發展方向為何？`}}function rd(i,e){const n={single_guidance_1:"daily",time_flow_3:"timeline",mind_body_spirit_3:"inner",four_elements_4:"holistic",relationship_mirror_4:"relationship",two_paths_5:"choice",shadow_work_5:"shadow",horseshoe_7:"breakthrough",venus_love_8:"deep_love",celtic_cross_10:"life_crossroads"}[e]||"timeline",s=[];let r="帶著期待與謹慎，希望透過牌面釐清方向";return e==="two_paths_5"||i.hasChoice?(s.push("擔心選錯方向會帶來後悔或承擔預期外的代價"),s.push("不清楚兩條路在實際執行過程中的真實阻力與長遠收穫"),r="站在兩難路口反覆權衡，渴望看清利弊後安心下決定"):e==="venus_love_8"||i.isDeepRomance?(s.push("不確定對方表面態度背後真正的想法與在乎程度"),s.push("害怕繼續投入會再次受傷，卻又放不下彼此之間的羈絆"),r="情感牽掛深切，在期待靠近與自我保護之間拉扯"):e==="relationship_mirror_4"||i.isTwoPersonInteraction?(s.push("不確定雙方認知與期待是否對等，擔心溝通產生誤解"),s.push("想找出橫在兩人之間的關鍵卡點與合適的互動距離"),r="在意彼此關係動態，希望能找到舒服對頻的相處方式"):e==="shadow_work_5"||i.isShadowLoop?(s.push("困擾於自己為何總在相似的情境或關係模式裡重複打轉"),s.push("習慣以堅強或討好的外在面具應對，卻忽略了心底真實的不安"),r="渴望誠實面對內在脆弱，尋求深層療癒與自我突破"):e==="horseshoe_7"||i.isStuckComplexProblem?(s.push("事情停滯卡關已久，擔心背後有自己沒察覺的盲點或外在變數"),s.push("迫切需要具體可執行的突破行動，而非空泛的安慰"),r="面對長期瓶頸感到焦灼悶滯，期盼找到破局轉機"):e==="celtic_cross_10"||i.isMajorCrossroads?(s.push("外在環境壓力與內心長遠理想交織，不確定全局最終會走向何處"),s.push("希望同時看清潛意識深層顧慮與眼前最關鍵的交錯挑戰"),r="身處重要人生轉折點，慎重尋求全方位的深度指引"):e==="mind_body_spirit_3"||i.hasInner?(s.push("頭腦的理性判斷與內心真實情緒互相拉扯，造成持續內耗"),s.push("一時找不到讓自己重新安定下來、恢復動力的重心"),r="略帶疲憊與迷惘，需要溫柔梳理內在思緒與感受"):e==="four_elements_4"||i.hasHolistic?(s.push("擔心計畫或現況在行動力、人際、策略或現實資源上有顧此失彼的短板"),s.push("希望確認落地執行時最需要補強的環節"),r="務實審慎，希望能全面盤點各維度條件並穩健推進"):e==="single_guidance_1"?(s.push("想把握當下最順流的心態與行動節奏"),s.push("留意眼前容易忽略的細節或需要避開的盲點"),r="平靜專注，尋求當下最精準的一句核心提醒"):(s.push("不確定目前的局勢接下來會如何自然演變"),s.push("想釐清過去累積的成因如何影響當下，以便提前做好準備"),r="希望順著時間脈絡看清事情全貌，踏實掌握下一步"),{questionCategory:n,userConcerns:s,emotionalTone:r}}function El({coreQuestion:i,questionCategory:e="timeline",userConcerns:t=[],emotionalTone:n="",spreadId:s,spreadReason:r=""}){const a=pa(s),o=(i||"").trim()||`關於「${a.name}」的核心指引為何？`,l=Array.isArray(t)&&t.length>0?t:["釐清目前處境的核心盲點","確認接下來最合適的心態與行動方向"];return{coreQuestion:o,questionCategory:e,userConcerns:l,emotionalTone:n||"靜心專注，期待透過牌面獲得清晰方向",spreadId:a.id,spreadName:a.name,spreadReason:r||a.desc,slotFocusMap:a.slots.map((c,d)=>({slotIndex:d,slotLabel:c.label,readingFocus:`${c.hint}（回應核心提問：${o.replace(/[？?]+$/,"")}）`}))}}function ad(){return El({coreQuestion:"今日整體運勢與當下最需要注意的事為何？",questionCategory:"daily",userConcerns:["今日整體能量走向與適合把握的順流機會","今天在人際、工作或情緒上最需要留意的細節與提醒"],emotionalTone:"平靜開放，準備迎接今日的運勢提醒與心態定錨",spreadId:"single_guidance_1",spreadReason:"以單張指引聚焦今日整體能量流動，點出今天最值得留意的關鍵提醒。"})}function As(i,e=""){const t=(e||"").trim();if(!t&&i==="single_guidance_1")return ad();const n=pa(i),s={single_guidance_1:"今日整體運勢與當下最需要注意的事為何？",time_flow_3:"目前心中掛念的這件事，過去成因、當下處境與接下來發展走向為何？",mind_body_spirit_3:"面對近期的狀態，我目前的理性盲點、內心真實感受與靈性調適指引為何？",four_elements_4:"針對近期關注的計畫與生活，在行動、情感、思維與現實四個面向的平衡指引為何？",relationship_mirror_4:"在這段關係與互動中，我與對方目前的狀態、彼此課題與未來走向為何？",two_paths_5:"面對眼前的選項 A 與選項 B，兩條路各自會經歷什麼樣的過程與結果？",shadow_work_5:"面對反覆出現的內在卡點，我的外在面具、內在陰影、核心課題與成長路徑為何？",horseshoe_7:"針對目前卡關的處境，背後的隱藏因素、主要阻礙、外在環境與具體破局行動為何？",venus_love_8:"在這段深層感情裡，雙方的真心、互動影響、潛意識課題與接下來的感情指引為何？",celtic_cross_10:"面對現階段的重要人生課題，從當下交錯挑戰、潛意識根源到外在環境與最終結果的全局脈絡為何？"},r=nd(t?[t]:[]),a=t?sd([t],r,n.id):s[n.id]||`透過「${n.name}」探索當下的核心指引為何？`,{questionCategory:o,userConcerns:l,emotionalTone:c}=rd(r,n.id),{reason:d}=id({...r,explicitSpreadId:n.id});return El({coreQuestion:a,questionCategory:o,userConcerns:l,emotionalTone:c,spreadId:n.id,spreadReason:d})}function U_({drawBrief:i,spread:e,drawnItems:t}){const n=e||pa(i==null?void 0:i.spreadId),s=i||As(n.id,"");return{drawBrief:s,drawnCards:t.map((r,a)=>{var o,l;return{slotIndex:a,slotLabel:r.slot.label,slotHint:r.slot.hint,readingFocus:((l=(o=s.slotFocusMap)==null?void 0:o[a])==null?void 0:l.readingFocus)||r.slot.hint,cardId:r.deckCard.id,cardEnName:r.deckCard.enName,cardZhName:r.deckCard.zhName,orientation:r.isCrossed?"crossed":r.isReversed?"reversed":"upright"}})}}function N_(i,e){const t=i.deckCard.enName,n=i.deckCard.zhName,s=i.isCrossed?"橫置交錯":i.isReversed?"逆位":"正位",r=Qr(t,i.isReversed),a=td[t]||{element:`${n}的核心構圖`},o=i.isCrossed?"以橫置交錯落在核心牌之上，代表這股能量正是你眼前正面交鋒的張力與關鍵課題。":i.isReversed?"因為是逆位，代表這份能量目前還在心裡拉扯或尚未完全舒展開來，也提醒你留意是否哪裡用力過頭了。":"以正位落在這裡，代表這股力量正直接而清楚地影響著這個環節。";return{slotBadge:`第 ${e+1} 張 · ${i.slot.label}`,cardTitle:`${n}（${s}）`,slotRole:i.slot.hint,meaningText:`落在代表「${i.slot.label}」的位置，核心牌義是：${r}${o}牌面裡的「${a.element}」也正好映照出你此刻的狀態。`}}const F_="https://tarot-soraya-api.sengallery.workers.dev";function od(){if(typeof window>"u")return!1;try{const i=new URLSearchParams(window.location.search);if(i.has("debug")){const t=(i.get("debug")||"").trim().toLowerCase();if(t!=="0"&&t!=="false")return!0}const e=(i.get("mode")||"").trim().toLowerCase();return e==="debug"||e==="offline"}catch{return!1}}function ld(i){var n,s,r;if(od())return null;let e="";if(typeof window<"u")try{const o=new URLSearchParams(window.location.search).get("api");o?(e=o.trim(),(n=window.sessionStorage)==null||n.setItem("TAROT_API_BASE",e)):e=(((s=window.sessionStorage)==null?void 0:s.getItem("TAROT_API_BASE"))||"").trim()}catch{}if(e)return`${e.replace(/\/+$/,"")}${i}`;if(typeof import.meta<"u"&&!1)return i;if(typeof window<"u"&&((r=window.location)!=null&&r.hostname)){const a=window.location.hostname;return a==="localhost"||a==="127.0.0.1"||a==="0.0.0.0"||/^192\.168\.\d+\.\d+$/.test(a)||/^10\.\d+\.\d+\.\d+$/.test(a)||/^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(a)?i:`${F_}${i}`}return null}async function O_(i){var t;const e=ld("/api/consult");if(e&&typeof fetch=="function")try{const n=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:i})});if(n.ok){const s=await n.json();if(s&&(s.status==="clarifying"||s.status==="ready")&&s.reply)return{...s,source:"gemini",modelUsed:((t=s.meta)==null?void 0:t.modelUsed)||"gemini-4-hydrogen"}}else{const s=await n.json().catch(()=>({}));console.info("[Soraya] /api/consult 未啟用或回傳非 200，自動切換離線問診保底：",s.error||n.status)}}catch(n){console.info("[Soraya] /api/consult 連線失敗，自動切換離線問診保底：",(n==null?void 0:n.message)||n)}return B_(i)}async function B_(i){await hd(850);const e=i.filter(p=>p.role==="user").map(p=>p.text.trim()).filter(Boolean),t=nd(e);if(!(t.turnCount>=4||!t.hasVagueFortune&&!t.isPureYesNoShort&&t.hasSpecificContext&&t.hasFocusAngle&&t.totalLen>=15||t.turnCount>=2&&t.totalLen>=18&&(t.hasSpecificContext||t.hasFocusAngle)||t.turnCount>=3&&t.totalLen>=10)){let p="";return t.turnCount===1?t.hasLove?/(前任|曖昧|男友|女友|伴侶|喜歡的人|他|她)/.test(t.joined)?p="聽得出來這個人最近很牽動你的心緒呢。想先聽你多說一點，你們目前大概處在什麼樣的互動狀態？你最想看清他的想法，還是你們接下來的走向？":p="好呀，感情的事往往最貼近我們心裡柔軟的地方。你心裡現在有一個特定想問的人嗎？還是想看看接下來遇見新對象的機會呢？":t.hasCareer?p="每天面對工作上的壓力確實很消耗心力。這份困擾主要是因為目前手邊的工作與人際讓你卡住了，還是你心裡其實正在猶豫要不要換個環境呢？":t.hasChoice?p="站在選擇題前面反覆權衡的時候最讓人內耗了。可以跟我說說你目前正在猶豫的是哪兩條路，心裡最放不下的顧慮又是什麼嗎？":t.hasVagueFortune||t.totalLen<=8?p="當然可以，不過如果把問題範圍拉得太廣，牌面給出的指引反而容易失焦。最近在你的生活裡——像是某段關係、工作去留，或心裡某個卡關——哪一件事是你此刻最掛心的呢？":t.hasInner?p="先抱抱這陣子辛苦撐著的你。這份迷惘或疲憊，最近主要是被哪一件具體的事情或哪段關係觸發的呢？":p="我在聽呢。為了讓等一下抽出的牌能更準確回應你的處境，可以再多告訴我一點這件事目前的狀況，還有你心裡最想釐清的那個點嗎？":t.turnCount===2?t.hasLove&&!t.hasFocusAngle?p="明白你的處境了，卡在這種不上不下的感覺裡真的很讓人揪心。那這次透過牌，你最想先看清對方的真實心態，還是想知道自己下一步該主動或退後一步呢？":t.hasCareer&&!t.hasChoice?p="原來背後有這樣的脈絡。那在這件事上，你最希望牌幫你看清接下來的發展趨勢，還是想找出目前可以調整突破的關鍵做法呢？":p="謝謝你願意跟我分享這些細節，輪廓已經清楚很多了。最後想確認一下，面對這個狀況，你心裡最希望今天這副牌幫你照亮哪一個問題呢？":p="我感受到你心裡那份說不清的糾結了。再跟我說一句就好——如果今天離開這張牌桌前只能帶走一個答案，你最想知道的是什麼？",{status:"clarifying",reply:p,missingAspects:["context_or_focus"],drawBrief:null,crystallizedQuestion:null,recommendedSpreadId:null,spreadReason:null}}const{spreadId:s,reason:r}=id(t),a=pa(s),o=sd(e,t,s),{questionCategory:l,userConcerns:c,emotionalTone:d}=rd(t,a.id),u=El({coreQuestion:o,questionCategory:l,userConcerns:c,emotionalTone:d,spreadId:a.id,spreadReason:r});return{status:"ready",reply:t.turnCount===1?`你的問題很清楚，我已經感受到這件事對你的份量了。${r}準備好的話，我們就開始洗牌吧。`:`謝謝你把心裡的話慢慢說開，現在方向已經很明確了。${r}接下來就交給你的直覺，我們開始洗牌吧。`,missingAspects:[],drawBrief:u,crystallizedQuestion:u.coreQuestion,recommendedSpreadId:u.spreadId,spreadName:u.spreadName,spreadReason:u.spreadReason}}function z_(i,e){const t=i.length,n={wands:0,cups:0,swords:0,pentacles:0};let s=0;for(const l of i){const c=l.deckCard.id;c.startsWith("major_")?s++:c.startsWith("wands_")?n.wands++:c.startsWith("cups_")?n.cups++:c.startsWith("swords_")?n.swords++:c.startsWith("pentacles_")&&n.pentacles++}const r={wands:{name:"權杖（火・行動與熱情）",missingHint:"外在行動推進與主動出擊的火苗"},cups:{name:"聖杯（水・情感與直覺連結）",missingHint:"柔軟的情感交流與自我接納"},swords:{name:"寶劍（風・理性邏輯與界線）",missingHint:"抽離情緒後的客觀釐清與溝通界線"},pentacles:{name:"錢幣（土・現實資源與穩定落地）",missingHint:"具體可執行的現實步驟與資源配置"}};let a="";if(t===1){const l=i[0];if(l.deckCard.id.startsWith("major_"))a=`單張抽出大阿爾克那《${l.deckCard.zhName}》，顯示當下提醒觸及較深層的心態校準與生命課題。`;else{const c=Object.keys(n).find(d=>n[d]>0)||"pentacles";a=`單張落在${r[c].name}牌組，聚焦於日常具體可感的能量流動。`}}else{const l=[];s>=Math.max(2,Math.ceil(t*.35))?l.push(`牌陣中有 ${s} 張大阿爾克那，代表此事正牽動重要的生命轉折與深層心理功課`):s===0?l.push("全數為小阿爾克那日常牌組，代表事情的主導權高度握在你日常的互動與選擇中"):l.push(`包含 ${s} 張大阿爾克那作為核心轉折錨點，搭配小阿爾克那呈現日常細節`);const c=Object.entries(n).sort((h,p)=>p[1]-h[1]),[d,u]=c[0];if(u>=2&&l.push(`花色上以${r[d].name}最為明顯（${u} 張）`),t>=4){const h=Object.entries(n).filter(([,p])=>p===0).map(([p])=>r[p].missingHint);h.length===1&&l.push(`而牌面未出現對應花色的「${h[0]}」，正好提醒你別忽略了這個維度`)}a=`${l.join("；")}。`}let o="";return t===1?o=i[0].isReversed?"牌面以逆位呈現，代表能量偏向內在沉澱或微調步調，宜放慢呼吸避免急躁用力。":"牌面以正位呈現，能量流動順暢直接，適合順勢穩定推進。":e===0?o="全陣皆為正位能量，整體脈絡外顯而明朗，局勢推進幾乎沒有隱晦迂迴的阻滯。":e>t/2?o=`共有 ${e} 張逆位牌，顯示多數想法與情緒仍在內心醞釀調適，屬於「先安頓內在、再向外推進」的節奏。`:o=`正逆位交錯平衡（逆位 ${e} 張），顯示外在推進中夾雜著幾處需要細心轉化與放慢調整的環節。`,{arcanaAndSuitPattern:a,energyDynamics:o,majorCount:s}}function k_({drawBrief:i,crystallizedQuestion:e,spread:t,drawnItems:n}){const s=i||As(t.id,e||""),a=(s.coreQuestion||e||"").replace(/[？?]+$/g,"").trim(),o=s.userConcerns||[],l=n.filter(P=>P.isReversed).length,c=n[0],d=n[n.length-1],u=Qr(d.deckCard.enName,d.isReversed),h=P=>Qr(P.deckCard.enName,P.isReversed),p=P=>P.isCrossed?"crossed":P.isReversed?"reversed":"upright",g=P=>P.isCrossed?"橫置交錯":P.isReversed?"逆位":"正位",{arcanaAndSuitPattern:_,energyDynamics:m,majorCount:f}=z_(n,l),y=s.questionCategory==="daily"&&n.length===1,S=y?"先來看看你今天的整體運勢與最需要注意的事。":a?`回到你想問的核心——${a}。`:`從這組「${t.name}」來看，`;let v="";n.length===1?v=c.deckCard.id.startsWith("major_")?"這張大阿爾克那直接點出了今天最核心的能量主題。":"這張牌細膩映照出今天日常節奏裡最值得留意的關鍵細節。":f>=Math.max(2,Math.ceil(n.length*.35))?v=`牌陣中出現了 ${f} 張大阿爾克那，代表這件事正觸動你生命裡相當關鍵的轉折。`:l>n.length/2?v="牌陣裡逆位牌偏多，代表不少情緒與想法還在心底醞釀，先不用急著逼自己馬上得出定論。":v="整組牌的流動相當清晰，事情的脈絡其實比你原本擔心的更有跡可循。";const R=n.length===1?`${S}${v}落在「${c.slot.label}」的《${c.deckCard.zhName}》（${g(c)}）正輕聲提醒著：${u}`:`${S}${v}順著「${c.slot.label}」的《${c.deckCard.zhName}》一路走到「${d.slot.label}」的《${d.deckCard.zhName}》，牌面正輕聲提醒著：${u}`,b=n.map((P,H)=>{var $,Q;const I=P.deckCard.enName,Y=P.deckCard.zhName,ee=h(P),ie=((Q=($=s.slotFocusMap)==null?void 0:$[H])==null?void 0:Q.readingFocus)||P.slot.hint,ve=td[I]||{element:`${Y}的核心構圖`,scene:`牌面中呈現出《${Y}》鮮明的象徵姿態`},Ne=P.isCrossed?`《${Y}》以橫置交錯疊在核心牌之上，在「${P.slot.label}」位置不以單純正逆二分，而是直接點出你眼前正面交鋒的核心張力與突破口。`:P.isReversed?`《${Y}》以逆位落在「${P.slot.label}」（${P.slot.hint}），代表這股能量目前偏向內縮醞釀、稍有遲滯或用力過猛，提醒你先在這個環節放慢調適。`:`《${Y}》以正位落在「${P.slot.label}」（${P.slot.hint}），代表這份能量正清晰而直接地推動著此處的局勢。`;return{slotIndex:H,slotLabel:P.slot.label,cardId:P.deckCard.id,cardEnName:I,cardZhName:Y,orientation:p(P),orientationMeaning:Ne,salientObservations:[{element:ve.element,visualRelation:`${ve.scene}。畫面中主體與周遭環境形成的空間互動與視覺焦點格外鮮明。`,contextualAssociation:`對應到「${ie.replace(/（.*）$/,"")}」，這個畫面細節映照出：${ee}`}],slotSynthesis:ee}});let A="";const L=[];if(t.id==="single_guidance_1"&&n.length===1)if(A=y?`單張《${c.deckCard.zhName}》將今日能量收束於單一明確焦點，畫面中的「${b[0].salientObservations[0].element}」正是今天順流與否的觀察指標。`:`單張《${c.deckCard.zhName}》純粹聚焦當下心態，畫面裡的「${b[0].salientObservations[0].element}」直接回應了你此刻最需要的定錨。`,y){const P=c.isReversed?"今天特別要注意別因為一時心急或過度勉強自己而打亂步調，遇到卡頓的地方先停下來深呼吸，留一點彈性給自己。":"今天只要順著這份穩定的能量推進即可，特別留意別讓瑣碎雜音分散了你原本清晰的專注力。";L.push(`就今日整體運勢而言，《${c.deckCard.zhName}》（${g(c)}）帶來的主軸是：${h(c)}${P}`)}else L.push(`單張牌的力量在於純粹聚焦。《${c.deckCard.zhName}》以${g(c)}出現，並不是要你立刻做出劇烈改變，而是邀請你在面對眼前的事時，先校準好自己的呼吸與視角——${h(c)}`);else if(t.id==="mind_body_spirit_3"&&n.length>=3){const[P,H,I]=n;A=`下排「${P.slot.label}」《${P.deckCard.zhName}》與「${H.slot.label}」《${H.deckCard.zhName}》形成頭腦與內心的雙向對照，再由頂端「${I.slot.label}」《${I.deckCard.zhName}》收束整合。`,L.push(`先對照下排的心智與情感：頭腦層面的「${P.slot.label}」是《${P.deckCard.zhName}》（${g(P)}），${h(P)}而心底真實感受的「${H.slot.label}」則是《${H.deckCard.zhName}》（${g(H)}），${h(H)}`),L.push(`當理智與情感之間出現微妙張力時，頂端的「${I.slot.label}」《${I.deckCard.zhName}》為你指出了整合兩者的出口：${h(I)}`)}else if(t.id==="four_elements_4"&&n.length>=4){const[P,H,I,Y]=n;A=`上下軸「${P.slot.label}」《${P.deckCard.zhName}》與「${Y.slot.label}」《${Y.deckCard.zhName}》對照出行動動機與現實落地的落差；左右軸「${H.slot.label}」與「${I.slot.label}」則平衡著感受與策略。`,L.push(`從行動與感受來看，「${P.slot.label}」的《${P.deckCard.zhName}》顯示你的推進力目前${h(P)}而「${H.slot.label}」的《${H.deckCard.zhName}》則映照出人際與情緒面上${h(H)}`),L.push(`再對照思維與現實落地：「${I.slot.label}」的《${I.deckCard.zhName}》提醒策略上${h(I)}最終匯聚到「${Y.slot.label}」的《${Y.deckCard.zhName}》，說明只要穩住節奏，現實層面將走向：${h(Y)}`)}else if(t.id==="relationship_mirror_4"&&n.length>=4){const[P,H,I,Y]=n;A=`上排你的《${P.deckCard.zhName}》與對方的《${H.deckCard.zhName}》形成鏡像映照，顯示雙方在姿態與節奏上的異同；而下排《${I.deckCard.zhName}》正是通往《${Y.deckCard.zhName}》的關鍵門檻。`,L.push(`先對照你們雙方的狀態：代表你的「${P.slot.label}」是《${P.deckCard.zhName}》（${g(P)}），${h(P)}而在「${H.slot.label}」出現的《${H.deckCard.zhName}》（${g(H)}），則反映出對方目前${h(H)}`),L.push(`夾在中間的「${I.slot.label}」是《${I.deckCard.zhName}》（${g(I)}），點出真正需要跨過去的地方在於：${h(I)}順著這條線索走到「${Y.slot.label}」的《${Y.deckCard.zhName}》，只要願意先鬆開緊繃的預設，互動空間就會慢慢打開。`)}else if(t.id==="two_paths_5"&&n.length>=5){const[P,H,I,Y,ee]=n;A=`以底部「${P.slot.label}」《${P.deckCard.zhName}》為價值判準，左翼 A 路線（《${H.deckCard.zhName}》➔《${Y.deckCard.zhName}》）與右翼 B 路線（《${I.deckCard.zhName}》➔《${ee.deckCard.zhName}》）呈現出截然不同的節奏與代價。`,L.push(`位在「${P.slot.label}」的《${P.deckCard.zhName}》（${g(P)}），先照見了你面對抉擇時最在意的內在重心：${h(P)}`),L.push(`如果往選項 A 走，從《${H.deckCard.zhName}》到《${Y.deckCard.zhName}》會先經歷「${h(H)}」，最後走向「${h(Y)}」；而若選擇選項 B，從《${I.deckCard.zhName}》延伸到《${ee.deckCard.zhName}》，過程則是「${h(I)}」，並帶來「${h(ee)}」。兩條路沒有絕對的對錯，端看哪一種節奏更貼近你現階段真正想要的。`)}else if(t.id==="shadow_work_5"&&n.length>=5){const[P,H,I,Y,ee]=n;A=`左翼「${H.slot.label}」《${H.deckCard.zhName}》與右翼「${I.slot.label}」《${I.deckCard.zhName}》之間的張力，清楚揭示了外在逞強與內在脆弱如何拉扯著頂端的「${P.slot.label}」《${P.deckCard.zhName}》。`,L.push(`站在「${P.slot.label}」的《${P.deckCard.zhName}》，呈現出你此刻真實的狀態；然而在「${H.slot.label}」的《${H.deckCard.zhName}》與「${I.slot.label}」的《${I.deckCard.zhName}》之間，能看見你習慣在外人面前維持的姿態，其實正悄悄壓抑著心底那份不安：${h(I)}`),L.push(`這段反覆出現的功課，透過「${Y.slot.label}」的《${Y.deckCard.zhName}》溫柔點破：${h(Y)}當你願意接納這份真實，「${ee.slot.label}」的《${ee.deckCard.zhName}》便會帶你走出舊迴圈。`)}else if(t.id==="horseshoe_7"&&n.length>=7){const[P,H,I,Y,ee,ie,ve]=n;A=`馬蹄鐵底部的「${Y.slot.label}」《${Y.deckCard.zhName}》與「${I.slot.label}」《${I.deckCard.zhName}》點出卡關根源，而「${ie.slot.label}」《${ie.deckCard.zhName}》正是扭轉「${ve.slot.label}」《${ve.deckCard.zhName}》的關鍵槓桿。`,L.push(`順著馬蹄鐵的脈絡來看，從「${P.slot.label}」的《${P.deckCard.zhName}》一路累積到「${H.slot.label}」的《${H.deckCard.zhName}》，背後其實還藏著一張你未必留意的「${I.slot.label}」《${I.deckCard.zhName}》——${h(I)}`),L.push(`目前卡在正中央的「${Y.slot.label}」是《${Y.deckCard.zhName}》（${g(Y)}），加上「${ee.slot.label}」《${ee.deckCard.zhName}》的外在牽動，讓事情看似停滯；但破局樞紐就握在「${ie.slot.label}」的《${ie.deckCard.zhName}》手裡：${h(ie)}只要踏出這一步，局勢便會順勢導向「${ve.slot.label}」的《${ve.deckCard.zhName}》。`)}else if(t.id==="venus_love_8"&&n.length>=8){const[P,H,I,Y,ee,ie,ve,Ne]=n;A=`左右雙鏡像中，真心層（《${P.deckCard.zhName}》對照《${H.deckCard.zhName}》）與表現層（《${I.deckCard.zhName}》對照《${Y.deckCard.zhName}》）顯現出心意與行動的落差；中央《${ee.deckCard.zhName}》與《${ie.deckCard.zhName}》更揭開了表面摩擦下的深層依附課題。`,L.push(`先做雙層鏡像對照：在真心層面，你的《${P.deckCard.zhName}》與對方的《${H.deckCard.zhName}》映照出彼此心底的期待；而在實際互動上，你的《${I.deckCard.zhName}》對照對方的《${Y.deckCard.zhName}》，則顯現出相處節奏上的推拉——${h(Y)}`),L.push(`再看表裡反差：表面看似卡在「${ee.slot.label}」的《${ee.deckCard.zhName}》，但真正沒說出口的其實是「${ie.slot.label}」裡的《${ie.deckCard.zhName}》：${h(ie)}順著「${Ne.slot.label}」《${Ne.deckCard.zhName}》的調整，關係將逐步走向「${ve.slot.label}」的《${ve.deckCard.zhName}》。`)}else if(t.id==="celtic_cross_10"&&n.length>=10){const[P,H,I,Y,ee,ie,ve,Ne,$,Q]=n;A=`左側十字中心《${P.deckCard.zhName}》與橫置《${H.deckCard.zhName}》定調當下核心張力，心理縱軸（底層《${I.deckCard.zhName}》對照頂層《${ee.deckCard.zhName}》）與右側權杖四牌（《${ve.deckCard.zhName}》一路匯流至《${Q.deckCard.zhName}》）共同交織出完整全局。`,L.push(`先看十字核心：「${P.slot.label}」的《${P.deckCard.zhName}》被「${H.slot.label}」的《${H.deckCard.zhName}》橫置交錯，直接點出你眼前的核心張力在於——${h(H)}往深處對照心理縱軸，底層「${I.slot.label}」的《${I.deckCard.zhName}》與頭腦期盼的「${ee.slot.label}」《${ee.deckCard.zhName}》互為表裡，說明過去《${Y.deckCard.zhName}》累積的能量，將在近期先迎來「${ie.slot.label}」的《${ie.deckCard.zhName}》。`),L.push(`再看右側權杖四牌的匯流：你抱持的「${ve.slot.label}」《${ve.deckCard.zhName}》與周遭「${Ne.slot.label}」《${Ne.deckCard.zhName}》相互牽動，加上心底「${$.slot.label}」的《${$.deckCard.zhName}》（${h($)}），最終將整條長遠軌跡推向「${Q.slot.label}」的《${Q.deckCard.zhName}》。`)}else A=`從起始位「${c.slot.label}」《${c.deckCard.zhName}》延伸至「${d.slot.label}」《${d.deckCard.zhName}》，前後牌面的能量轉折清楚串起了事件的因果脈絡。`,L.push(`把這幾張牌連起來看，從《${c.deckCard.zhName}》走到《${d.deckCard.zhName}》並不是突然的轉折，而是你慢慢沉澱心緒、重新拿回主導權的過程。眼前的停頓或猶豫，其實都在替下一步累積更踏實的底氣。`);const T=L.join(`

`),M=t.id==="horseshoe_7"&&n[5]?n[5]:t.id==="venus_love_8"&&n[7]?n[7]:d,C=h(M),G=o.map((P,H)=>{const I=n[Math.min(H,n.length-1)];return{concern:P,response:`從「${I.slot.label}」的《${I.deckCard.zhName}》（${g(I)}）來看，${h(I)}只要看清這一點，就不必被原先的擔憂綁住手腳。`}}),k=y?`今天出門或展開手邊的事情前，把《${M.deckCard.zhName}》的提醒放在心上——${C}順著自己的步調穩穩前進，今天會是踏實而有收穫的一天。`:`接下來這段時間，不妨把重心放回「${M.slot.label}」《${M.deckCard.zhName}》給你的提醒——${C}不用急著在一天之內想通所有答案，先從能讓自己呼吸平穩下來的一小步開始，當心定下來了，方向自然會越來越清楚。`,F=l>n.length/2||t.id==="two_paths_5"?"moderate":"low",D=n.length===1?"牌面呈現的是今日最順流的能量提醒，當你保持覺察調整呼吸與步調，就能自在轉化當下的小插曲。":"牌陣描繪的是順著當下心態與外在條件自然延伸的能量軌跡，而非固定不變的宿命；只要你從關鍵牌位開始微調做法，後續走向也會隨之打開新的可能。";return{questionAnswer:R,spreadOverview:{arcanaAndSuitPattern:_,energyDynamics:m},cardReadings:b,crossCardComparison:A,narrativeSynthesis:T,concernResponses:G,actionableAdvice:k,uncertainty:{level:F,note:D}}}function ih(i,e=!1){var r;const t=i.cardReadings.map((a,o)=>{const l=a.orientation==="crossed"?"橫置交錯":a.orientation==="reversed"?"逆位":"正位",c=a.salientObservations[0];return`${o+1}. ${a.slotLabel}｜${a.cardZhName}（${l}）
畫面焦點落在「${c.element}」——${c.contextualAssociation}`}).join(`

`),n=e?i.narrativeSynthesis:`${i.crossCardComparison}

${i.narrativeSynthesis}`,s=!e&&((r=i.concernResponses)==null?void 0:r.length)>0?`關於你心裡掛念的「${i.concernResponses[0].concern}」，${i.concernResponses[0].response}

`:"";return[{title:"✦ 整體脈絡",body:`${i.questionAnswer}

${i.spreadOverview.arcanaAndSuitPattern}`},{title:"✦ 牌面細節觀察",body:t},{title:e?"✦ 今日運勢與留意事項":"✦ 跨牌呼應與脈絡串聯",body:n},{title:"✦ 給你的建議",body:`${s}${i.actionableAdvice}

${i.uncertainty.note}`}]}const H_=["好，這幾張牌的連結很有意思……先給我一點時間靜下來仔細想一下，馬上整理給你聽。","嗯……我看見這幾張牌彼此呼應的方向了。先讓我稍微沉澱、理一下思緒，再慢慢跟你說。","牌都到齊了呢，這組牌透露的訊息滿細膩的……先讓我靜靜思考一下，等我一下喔。"],G_=["好，這張牌帶來的訊息很純粹……先讓我靜下心感受一下它想提醒你的事，馬上跟你說。","嗯……我看見這張牌畫面裡的重點了。先讓我稍微沉澱一下思緒，再慢慢說給你聽喔。"];let sh=0;function V_(i=3){const e=i===1?G_:H_,t=e[sh%e.length];return sh+=1,t}async function cd({drawBrief:i,crystallizedQuestion:e,spread:t,drawnItems:n}){var c;const s=U_({drawBrief:i,spread:t,drawnItems:n}),r=s.drawBrief.questionCategory==="daily"&&n.length===1,a=ld("/api/read");if(a&&typeof fetch=="function")try{const d=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(d.ok){const u=await d.json();if(u!=null&&u.readingResult&&Array.isArray(u.readingResult.cardReadings)){const h=ih(u.readingResult,r);return{readingResult:u.readingResult,sections:h,requestPayload:s,source:"gemini",modelUsed:((c=u.meta)==null?void 0:c.modelUsed)||"gemini-4-neon"}}}else{const u=await d.json().catch(()=>({}));console.info("[Soraya] /api/read 未啟用或回傳非 200，自動切換離線解牌保底：",u.error||d.status)}}catch(d){console.info("[Soraya] /api/read 連線失敗，自動切換離線解牌保底：",(d==null?void 0:d.message)||d)}await hd(350);const o=k_({drawBrief:s.drawBrief,crystallizedQuestion:s.drawBrief.coreQuestion||e,spread:t,drawnItems:n}),l=ih(o,r);return{readingResult:o,sections:l,requestPayload:s,source:"offline-fallback",modelUsed:"offline-rws-engine"}}function hd(i){return new Promise(e=>setTimeout(e,i))}const $r=Pn+.14,Xs=Ut+.14,W_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,X_=`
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
`;class $_{constructor({scene:e,camera:t,cardGeo:n,backMat:s,shadowGeo:r,shadowMat:a,spotlightPoolTex:o,lights:l,closeupBannerEl:c,onStateChange:d}){this.scene=e,this.camera=t,this.cardGeo=n,this.backMat=s,this.shadowGeo=r,this.shadowMat=a,this.lights=l,this.closeupBannerEl=c,this.onStateChange=d,this.textureLoader=new Jh,this.faceTextureCache=new Map,this.slotFrameGeo=new Bt($r,Xs),this.slotFrameGeo.rotateX(-Math.PI/2),this.slotFrameTex=q_(),this.slotLabelGeo=new Bt(1.56,.44),this.slotLabelGeo.rotateX(-Math.PI/2),this.goldRimMat=new ua({color:"#d9ac59",metalness:.78,roughness:.28}),this.theaterSpot=new c_("#ffefd1",0,28,.72,.76,1.12),this.theaterSpot.position.set(0,12.2,.6),this.theaterSpot.target.position.set(0,0,0),this.scene.add(this.theaterSpot),this.scene.add(this.theaterSpot.target),this.closeupLight=new d_("#fff6e6",0,7.5,1.4),this.scene.add(this.closeupLight);const u=new Bt(42,30);this.closeupBackdropMat=new Jt({color:"#05030b",transparent:!0,opacity:0,depthTest:!0,depthWrite:!1}),this.closeupBackdropMesh=new ht(u,this.closeupBackdropMat),this.closeupBackdropMesh.renderOrder=24,this.closeupBackdropMesh.visible=!1,this.scene.add(this.closeupBackdropMesh);const h=new Bt(8.4,8.8);h.rotateX(-Math.PI/2),this.poolMat=new Jt({map:o,transparent:!0,opacity:0,depthWrite:!1}),this.poolMesh=new ht(h,this.poolMat),this.poolMesh.position.y=.002,this.poolMesh.renderOrder=0,this.poolMesh.visible=!1,this.scene.add(this.poolMesh),this.spread=null,this.drawnItems=[],this.stage="IDLE",this.stageTimer=0,this.dimFactor=0,this.currentRevealIdx=0,this.cardPhaseTimer=0,this.inspectingIdx=-1,this.inspectBlend=0,this.lastCrossCenterToggle=0,this.visibleHalfX=2.6,this.visibleHalfZ=4.8,this.fullTopZ=6}setViewportBounds(e,t,n=6){this.visibleHalfX=e,this.visibleHalfZ=t,this.fullTopZ=Math.max(t+1,n),this.drawnItems.length>0&&this.recomputeSpreadTargets()}resetWithSpread(e){this.clearMeshes(),this.spread=e,this.drawnItems=[],this.stage="COLLECTING",this.stageTimer=0,this.dimFactor=0,this.currentRevealIdx=0,this.cardPhaseTimer=0,this.inspectingIdx=-1,this.inspectBlend=0,this.lastCrossCenterToggle=0,this.setCloseupFocusUI(!1),this.applyLighting(0,0),this.updateCloseupBackdrop(0),this.hideCloseupBanner()}setCloseupFocusUI(e){document.body.classList.toggle("closeup-active",!!e)}clearMeshes(){for(const e of this.drawnItems)this.scene.remove(e.mesh),this.scene.remove(e.shadow),this.scene.remove(e.frameMesh),this.scene.remove(e.labelMesh),e.frontMat.dispose(),e.frameMat.dispose(),e.labelMat.dispose(),e.labelTex.dispose();this.drawnItems=[]}getFaceTexture(e){if(this.faceTextureCache.has(e.id))return this.faceTextureCache.get(e.id);const t=this.textureLoader.load(e.imageUrl);return t.colorSpace=ut,t.anisotropy=4,this.faceTextureCache.set(e.id,t),t}addDrawnCard(e){if(!this.spread)return;const t=this.drawnItems.length;if(t>=this.spread.slots.length)return;const n=this.spread.slots[t],s=jr[e.deckId%jr.length],r=this.getFaceTexture(s),a=new Jt({map:r,color:new He(.86,.83,.78),toneMapped:!1}),o=new ht(this.cardGeo,[this.backMat,a,this.goldRimMat]);o.renderOrder=6,o.position.set(e.x,e.y+.012,e.z);const l=K_(e.angle);o.rotation.set(0,l,0,"XYZ"),this.scene.add(o);const c=new ht(this.shadowGeo,this.shadowMat);c.renderOrder=4,c.position.set(e.x,.007,e.z),c.rotation.y=l,this.scene.add(c);const d=new Rn({uniforms:{uMap:{value:this.slotFrameTex},uReveal:{value:0},uOpacity:{value:1},uCrossed:{value:n.crossed?1:0}},vertexShader:W_,fragmentShader:X_,transparent:!0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),u=new ht(this.slotFrameGeo,d);u.renderOrder=2,u.visible=!1,this.scene.add(u);const h=document.createElement("canvas");h.width=624,h.height=176,Y_(h,n.label);const p=new Qn(h);p.colorSpace=ut,p.anisotropy=4;const g=new Jt({map:p,transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=new ht(this.slotLabelGeo,g);_.renderOrder=3,_.visible=!1,this.scene.add(_);const m=this.spread.slots.length,f=!!n.crossed,y=f?!1:e.isReversed,S=e.x*.32,v=-(this.fullTopZ+Ut+.75),R={slotIdx:t,slot:n,isCrossed:f,deckCard:s,isReversed:y,mesh:o,shadow:c,frontMat:a,frameMat:d,frameMesh:u,labelCanvas:h,labelTex:p,labelMat:g,labelMesh:_,awayAnim:0,fromX:e.x,fromY:e.y+.012,fromZ:e.z,fromYaw:l,awayX:S,awayY:.06,awayZ:v,awayYaw:f?Math.PI*.5:y?Math.PI:0,introFromX:0,introFromY:.05,introFromZ:v,introFromScale:.96,spreadX:0,spreadZ:0,spreadScale:1,labelScale:1,tableY:f?.032:.018,tableYaw:f?Math.PI*.5:y?Math.PI:0,inspectAnim:0,revealed:!1};this.drawnItems.push(R),this.recomputeSpreadTargets();const b=this.drawnItems.length>=m;typeof this.onStateChange=="function"&&this.onStateChange({stage:this.stage,drawnCount:this.drawnItems.length,totalSlots:m,isAllDrawn:b})}areAllDrawnCardsCollected(){return this.drawnItems.length>0&&this.drawnItems.every(e=>e.awayAnim>=1)}recomputeSpreadTargets(){if(!this.spread)return;const t=this.visibleHalfX/Math.max(.5,this.visibleHalfZ)<.95,n=this.spread.slots.length;let s=.98;t?n===1?s=1.28:n>=10?s=.58:n>=8?s=.66:n>=7?s=.74:n>=5?s=this.spread.id==="shadow_work_5"?.94:1:this.spread.id==="mind_body_spirit_3"||this.spread.id==="relationship_mirror_4"?s=1.18:s=1.12:n===1?s=1.16:n>=10?s=.6:n>=8?s=.64:n>=7?s=.74:n>=5&&(s=this.spread.id==="shadow_work_5"?.86:.92);const r=n>=8?Math.max(.76,s):Math.max(.84,s),a=t?-.22:-.1,o=Math.max(.95,this.visibleHalfX-$r*s*.54),l=Math.max(1.5,this.visibleHalfZ-Xs*s*.44);for(const c of this.drawnItems){const d=t?c.slot.portrait:c.slot.landscape;c.spreadX=oi(d.x,-o,o),c.spreadZ=oi(d.z+a,-l,l),c.spreadScale=s,c.labelScale=r}}beginSpotlightIntro(){this.stage="INTRO_DIM",this.stageTimer=0,this.setCloseupFocusUI(!1),this.recomputeSpreadTargets();const e=-(this.fullTopZ+Ut+.65);for(const t of this.drawnItems)t.mesh.visible=!0,t.shadow.visible=!0,t.introFromX=t.spreadX*.35,t.introFromY=.06,t.introFromZ=e,t.introFromScale=t.spreadScale,t.introFromYaw=t.tableYaw;typeof this.onStateChange=="function"&&this.onStateChange({stage:"INTRO_DIM",drawnCount:this.drawnItems.length,totalSlots:this.spread.slots.length,isAllDrawn:!0})}getCloseupPose(){const e=this.camera.position,t=new z(0,0,0).sub(e).normalize(),n=new z(0,1,0).applyQuaternion(this.camera.quaternion),s=window.innerHeight||780,r=s<560?5.15:s<680?4.85:4.65,a=s<560?.28:.24,o=e.clone().addScaledVector(t,r).addScaledVector(n,a),l=Math.atan2(e.z,e.y);return{pos:o,camPitch:l}}updateCloseupBackdrop(e){const t=oi((e-.6)/.4,0,1)*.6;if(t<=.005){this.closeupBackdropMesh.visible=!1,this.closeupBackdropMat.opacity=0;return}const n=this.camera.position,s=new z(0,0,0).sub(n).normalize();this.closeupBackdropMesh.position.copy(n).addScaledVector(s,7.6),this.closeupBackdropMesh.quaternion.copy(this.camera.quaternion),this.closeupBackdropMat.opacity=t,this.closeupBackdropMesh.visible=!0}handleTap(e,t){var n;if(this.stage==="SEQUENTIAL_FLIP")return this.cardPhaseTimer>.9&&this.cardPhaseTimer<2.25&&(this.cardPhaseTimer=2.25),!0;if(this.stage==="COMPLETE"){if(this.inspectingIdx>=0)return this.closeInspect(),!0;const s=[];for(let r=0;r<this.drawnItems.length;r++){const a=this.drawnItems[r],o=$r*a.spreadScale*.56,l=Xs*a.spreadScale*.56,c=a.isCrossed?l:o,d=a.isCrossed?o:l;Math.abs(e-a.spreadX)<=c&&Math.abs(t-a.spreadZ)<=d&&s.push(r)}if(s.length>0){let r=s[s.length-1];return s.length===2&&((n=this.drawnItems[s[1]])!=null&&n.isCrossed)&&(r=s[this.lastCrossCenterToggle%2],this.lastCrossCenterToggle+=1),this.inspectingIdx=r,this.setCloseupFocusUI(!0),this.showCloseupBanner(this.drawnItems[r]),!0}}return!1}closeInspect(){this.inspectingIdx=-1,this.setCloseupFocusUI(!1),this.hideCloseupBanner()}showCloseupBanner(e){if(!this.closeupBannerEl)return;const t=e.isCrossed?"橫置交錯":e.isReversed?"逆位":"正位",n=e.isCrossed?"up-tag":e.isReversed?"rev-tag":"up-tag",s=Qr(e.deckCard.enName,e.isReversed)||e.slot.hint;this.closeupBannerEl.innerHTML=`
      <div class="cb-slot">第 ${e.slotIdx+1} 張 · ${e.slot.label}</div>
      <div class="cb-name">${e.deckCard.zhName}</div>
      <div class="cb-orient ${n}">${t}</div>
      <div class="cb-desc">${s}</div>
    `,this.closeupBannerEl.classList.remove("hidden")}hideCloseupBanner(){this.closeupBannerEl&&this.closeupBannerEl.classList.add("hidden")}applyLighting(e,t){const{ambientLight:n,mainSpot:s,rimLight:r}=this.lights;n.intensity=ct(1.15,.2,e),s.intensity=ct(2.35,.14,e),r.intensity=ct(.9,.24,e),this.theaterSpot.intensity=e*15.5,this.poolMesh.visible=e>.01,this.poolMat.opacity=e*.72;const{pos:a}=this.getCloseupPose();this.closeupLight.position.set(a.x,a.y+.9,a.z+.8),this.closeupLight.intensity=t*.85}stepAwayCollectItems(e){for(const t of this.drawnItems){if(t.awayAnim>=1){t.mesh.visible=!1,t.shadow.visible=!1;continue}t.awayAnim=Math.min(1,t.awayAnim+e*1.45);const n=t.awayAnim,s=n*(.38+.62*n),r=Math.sin(n*Math.PI)*.16,a=ct(t.fromX,t.awayX,s),o=ct(t.fromZ,t.awayZ,s),l=ct(t.fromY,t.awayY,s)+r;let c=t.awayYaw;c-t.fromYaw>Math.PI&&(c-=Math.PI*2),c-t.fromYaw<-Math.PI&&(c+=Math.PI*2);const d=ct(t.fromYaw,c,s);t.mesh.position.set(a,l,o),t.mesh.scale.setScalar(1),t.mesh.rotation.set(0,d,0,"XYZ"),t.shadow.position.set(a+.02,.002,o+.04),t.shadow.scale.setScalar(1),t.shadow.rotation.y=d,t.labelMesh.visible=!1,t.awayAnim>=1&&(t.mesh.visible=!1,t.shadow.visible=!1)}}update(e,t){const n=Math.min(e,.05);if(this.stage==="COLLECTING"){this.stepAwayCollectItems(n);return}if(this.stage==="INTRO_DIM"){this.stageTimer+=n;const s=this.stageTimer,r=this.drawnItems.length,a=r>=7?.2:.28,o=.68,l=.72,c=.62,u=.08+Math.max(0,r-1)*a+o+l+c+.38,h=zs(oi(s/.85,0,1));this.dimFactor=h,this.applyLighting(this.dimFactor,0),this.updateCloseupBackdrop(0);for(let p=0;p<r;p++){const g=this.drawnItems[p],_=.08+p*a,m=_+o,f=oi((s-_)/o,0,1),y=Z_(f),S=Math.sin(f*Math.PI)*.16,v=ct(g.introFromX,g.spreadX,y),R=ct(g.introFromZ,g.spreadZ,y),b=ct(g.introFromY,g.tableY,y)+S;g.mesh.renderOrder=g.isCrossed?8:6,g.mesh.position.set(v,b,R),g.mesh.scale.setScalar(g.spreadScale),g.mesh.rotation.set(0,g.introFromYaw,0,"XYZ"),g.shadow.visible=!0,g.shadow.position.set(v+.025,.008,R+.04),g.shadow.scale.setScalar(g.spreadScale),g.shadow.rotation.y=g.introFromYaw;const A=oi((s-m)/l,0,1),L=.5-.5*Math.cos(A*Math.PI),T=oi((s-(m+l))/c,0,1),M=.5-.5*Math.cos(T*Math.PI);this.applySingleSlotFrameAndLabel(g,L,1,M,1-M)}s>=u&&(this.stage="SEQUENTIAL_FLIP",this.currentRevealIdx=0,this.cardPhaseTimer=0,this.setCloseupFocusUI(!0),typeof this.onStateChange=="function"&&this.onStateChange({stage:"SEQUENTIAL_FLIP",revealIndex:0,totalSlots:this.drawnItems.length}));return}if(this.stage==="SEQUENTIAL_FLIP"){this.cardPhaseTimer+=n;const s=this.cardPhaseTimer,r=this.drawnItems[this.currentRevealIdx],{pos:a,camPitch:o}=this.getCloseupPose();let l=0,c=0,d=!1;if(s<=.92)l=zs(s/.92),c=zs(oi((s-.1)/.78,0,1)),s>.65&&(d=!0);else if(s<=2.28)l=1,c=1,d=!0;else if(s<=3.02){const y=zs((s-2.28)/.7400000000000002);l=1-y,c=1,!r.revealed&&y>.55&&this.markItemRevealedLabel(r)}else l=0,c=1,r.revealed||this.markItemRevealedLabel(r);d?this.showCloseupBanner(r):this.hideCloseupBanner(),this.applyLighting(1,l),this.updateCloseupBackdrop(l);const u=l>.95?Math.sin(t*.004)*.015:0,h=r.isReversed?Math.PI:0,p=ct(r.tableYaw,h,l),g=o*l,_=Math.PI*c;for(let y=0;y<this.drawnItems.length;y++){const S=this.drawnItems[y];S.mesh.renderOrder=y===this.currentRevealIdx&&l>.02?30:S.isCrossed?8:6}r.mesh.position.set(ct(r.spreadX,a.x,l),ct(r.tableY,a.y+u,l),ct(r.spreadZ,a.z,l)),r.mesh.scale.setScalar(ct(r.spreadScale,1.02,l)),r.mesh.rotation.set(g,p,_,"XYZ");const m=ct(.84,.96,l);r.frontMat.color.setRGB(m,m*.98,m*.94),r.shadow.visible=l<.85,r.shadow.position.set(r.spreadX+.025,.008,r.spreadZ+.04),r.shadow.scale.setScalar(r.spreadScale*(1-l*.6)),r.shadow.rotation.y=p;const f=ct(1,.36,l);this.updateSlotFramesAndLabels3D(f),s>=3.24&&(r.mesh.renderOrder=r.isCrossed?8:6,this.currentRevealIdx++,this.cardPhaseTimer=0,this.currentRevealIdx>=this.drawnItems.length?(this.stage="COMPLETE",this.inspectingIdx=-1,this.inspectBlend=0,this.setCloseupFocusUI(!1),this.hideCloseupBanner(),this.applyLighting(1,0),this.updateCloseupBackdrop(0),this.updateSlotFramesAndLabels3D(1),typeof this.onStateChange=="function"&&this.onStateChange({stage:"COMPLETE",totalSlots:this.drawnItems.length})):typeof this.onStateChange=="function"&&this.onStateChange({stage:"SEQUENTIAL_FLIP",revealIndex:this.currentRevealIdx,totalSlots:this.drawnItems.length}));return}if(this.stage==="COMPLETE"){const{pos:s,camPitch:r}=this.getCloseupPose(),a=Math.sin(t*.0035)*.014;let o=0;for(let c=0;c<this.drawnItems.length;c++){const d=this.drawnItems[c];c===this.inspectingIdx?d.inspectAnim=Math.min(1,d.inspectAnim+n*2.2):d.inspectAnim=Math.max(0,d.inspectAnim-n*2.4);const h=zs(d.inspectAnim);h>o&&(o=h);const p=d.isReversed?Math.PI:0,g=ct(d.tableYaw,p,h);d.mesh.renderOrder=h>.02?30:d.isCrossed?8:6,d.mesh.position.set(ct(d.spreadX,s.x,h),ct(d.tableY,s.y+a*h,h),ct(d.spreadZ,s.z,h)),d.mesh.scale.setScalar(ct(d.spreadScale,1.03,h)),d.mesh.rotation.set(r*h,g,Math.PI,"XYZ");const _=ct(.84,.96,h);d.frontMat.color.setRGB(_,_*.98,_*.94),d.shadow.visible=h<.85,d.shadow.position.set(d.spreadX+.025,.008,d.spreadZ+.04),d.shadow.scale.setScalar(d.spreadScale*(1-h*.6)),d.shadow.rotation.y=g}this.inspectBlend=o,this.applyLighting(1,o),this.updateCloseupBackdrop(o);const l=ct(1,.34,o);this.updateSlotFramesAndLabels3D(l)}}markItemRevealedLabel(e){e.revealed=!0}applySingleSlotFrameAndLabel(e,t,n,s,r=0){if(t<=.003||n<=.003?(e.frameMesh.visible=!1,e.frameMat.uniforms.uReveal.value=0,e.frameMat.uniforms.uOpacity.value=0):(e.frameMesh.visible=!0,e.frameMesh.position.set(e.spreadX,e.isCrossed?.0052:.0045,e.spreadZ),e.frameMesh.rotation.y=e.isCrossed?Math.PI*.5:0,e.frameMesh.scale.setScalar(e.spreadScale),e.frameMat.uniforms.uReveal.value=t,e.frameMat.uniforms.uOpacity.value=n),s<=.005)e.labelMesh.visible=!1,e.labelMat.opacity=0;else{const a=Xs*.5*e.spreadScale,o=e.labelScale||e.spreadScale,l=e.isCrossed?.3*o:0,c=a+(.18+r*.04)*o+l;e.labelMesh.visible=!0,e.labelMesh.position.set(e.spreadX,.0062,e.spreadZ+c),e.labelMesh.scale.setScalar(o),e.labelMat.opacity=s}}updateSlotFramesAndLabels3D(e=1){for(let t=0;t<this.drawnItems.length;t++)this.applySingleSlotFrameAndLabel(this.drawnItems[t],1,e,e,0)}}function q_(){const i=document.createElement("canvas"),e=512,t=Math.round(e*Xs/$r);i.width=e,i.height=t;const n=i.getContext("2d");n.clearRect(0,0,e,t);const s=20,r=s,a=s,o=e-s*2,l=t-s*2,c=14;n.save(),n.beginPath(),Ja(n,r,a,o,l,c),n.fillStyle="rgba(9, 7, 18, 0.42)",n.fill(),n.restore();const d=n.createLinearGradient(0,a,e,a+l);d.addColorStop(0,"#f3d488"),d.addColorStop(.28,"#fff1be"),d.addColorStop(.55,"#d5a149"),d.addColorStop(.82,"#fbe3a0"),d.addColorStop(1,"#c6913a"),n.save(),n.shadowColor="rgba(238, 192, 102, 0.48)",n.shadowBlur=12,n.beginPath(),Ja(n,r,a,o,l,c),n.lineWidth=7.5,n.strokeStyle=d,n.stroke(),n.restore();const u=13;n.save(),n.beginPath(),Ja(n,r+u,a+u,o-u*2,l-u*2,Math.max(4,c-6)),n.lineWidth=2,n.strokeStyle="rgba(255, 232, 176, 0.34)",n.stroke();const h=22,p=6;n.strokeStyle="#ffe9af",n.lineWidth=3;const g=[[r+p,a+p,1,1],[r+o-p,a+p,-1,1],[r+p,a+l-p,1,-1],[r+o-p,a+l-p,-1,-1]];for(const[m,f,y,S]of g)n.beginPath(),n.moveTo(m,f+S*h),n.lineTo(m,f),n.lineTo(m+y*h,f),n.stroke();n.restore();const _=new Qn(i);return _.colorSpace=ut,_.anisotropy=4,_}function Y_(i,e){const t=i.getContext("2d"),n=i.width,s=i.height;t.clearRect(0,0,n,s);const r='"Noto Serif TC", "Songti TC", "PingFang TC", serif',o=Array.from(e).length>=5?72:86;t.font=`700 ${o}px ${r}`,t.textAlign="center",t.textBaseline="middle",t.save(),t.shadowColor="rgba(0, 0, 0, 0.96)",t.shadowBlur=12,t.shadowOffsetY=3,t.fillStyle="#ffebb8",t.fillText(e,n*.5,s*.5+2),t.restore()}function Ja(i,e,t,n,s,r){const a=Math.min(r,n*.5,s*.5);i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function oi(i,e,t){return i<e?e:i>t?t:i}function ct(i,e,t){return i+(e-i)*t}function Z_(i){return 1-Math.pow(1-i,3)}function zs(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function K_(i){let e=i%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}const eo=848/1264,j_=`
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
`,Q_=`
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
`,J_=`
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
`,ev=`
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
`;class tv{constructor({stageEl:e,stageCanvas:t,fxCanvas:n}){this.stageEl=e,this.stageCanvas=t,this.fxCanvas=n,this.fxCtx=n?n.getContext("2d"):null,this.state="IDLE",this.active=!0,this.loadedCount=0,this.totalTextures=5,this.readyResolvers=[],this.progressListeners=[],this.pointerTargetX=0,this.pointerSmoothX=0,this.blinkValue=0,this.blinkTimer=2.6,this.blinkQueue=[],this.gestureTimer=7,this.gesturePhase=0,this.gestureDir=1,this.leanCurrent=1,this.thinkCloseBlend=0,this.charLit=1,this.targetCharLit=1,this.bgLit=1,this.targetBgLit=1,this.bgRevealDelay=0,this.readingViewOffset=0,this.particles=Array.from({length:26},()=>this.makeParticle(!0)),this.gl=null,this.quadProg=null,this.charProg=null,this.quadBuf=null,this.gridBuf=null,this.gridVertexCount=0,this.texBgAlcove=null,this.texBodyOpen=null,this.texBodyClose=null,this.texTableFg=null,this.texArmsFront=null,this.initWebGL(),this.loadTextures(),this.bindEvents(),this.resize()}makeParticle(e=!1){return{x:.24+Math.random()*.52,y:e?.28+Math.random()*.44:.66+Math.random()*.08,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*.012,vy:-(.01+Math.random()*.018),phase:Math.random()*Math.PI*2,alpha:.22+Math.random()*.52}}initWebGL(){if(!this.stageCanvas)return;const e=this.stageCanvas.getContext("webgl",{alpha:!1,antialias:!0})||this.stageCanvas.getContext("experimental-webgl",{alpha:!1});if(!e||(this.gl=e,this.quadProg=rh(e,j_,Q_),this.charProg=rh(e,J_,ev),!this.quadProg||!this.charProg))return;this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);const t=36,n=36,s=[];for(let r=0;r<n;r++){const a=r/n,o=(r+1)/n;for(let l=0;l<t;l++){const c=l/t,d=(l+1)/t;s.push(c,a,d,a,c,o),s.push(d,a,d,o,c,o)}}this.gridVertexCount=s.length/2,this.gridBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.gridBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),this.quadLocs={aUv:e.getAttribLocation(this.quadProg,"aUv"),uStageScale:e.getUniformLocation(this.quadProg,"uStageScale"),uStageOffset:e.getUniformLocation(this.quadProg,"uStageOffset"),uParallaxX:e.getUniformLocation(this.quadProg,"uParallaxX"),uTex:e.getUniformLocation(this.quadProg,"uTex"),uIsTable:e.getUniformLocation(this.quadProg,"uIsTable"),uSpotPulse:e.getUniformLocation(this.quadProg,"uSpotPulse"),uCharLit:e.getUniformLocation(this.quadProg,"uCharLit"),uBgLit:e.getUniformLocation(this.quadProg,"uBgLit")},this.charLocs={aUv:e.getAttribLocation(this.charProg,"aUv"),uCharRect:e.getUniformLocation(this.charProg,"uCharRect"),uStageScale:e.getUniformLocation(this.charProg,"uStageScale"),uStageOffset:e.getUniformLocation(this.charProg,"uStageOffset"),uTableParallaxX:e.getUniformLocation(this.charProg,"uTableParallaxX"),uTime:e.getUniformLocation(this.charProg,"uTime"),uBreath:e.getUniformLocation(this.charProg,"uBreath"),uSway:e.getUniformLocation(this.charProg,"uSway"),uHeadTilt:e.getUniformLocation(this.charProg,"uHeadTilt"),uNod:e.getUniformLocation(this.charProg,"uNod"),uSpeakBob:e.getUniformLocation(this.charProg,"uSpeakBob"),uLeanScale:e.getUniformLocation(this.charProg,"uLeanScale"),uTexPrimary:e.getUniformLocation(this.charProg,"uTexPrimary"),uTexClose:e.getUniformLocation(this.charProg,"uTexClose"),uIsArmsPass:e.getUniformLocation(this.charProg,"uIsArmsPass"),uBlink:e.getUniformLocation(this.charProg,"uBlink"),uTableGlow:e.getUniformLocation(this.charProg,"uTableGlow"),uCharLit:e.getUniformLocation(this.charProg,"uCharLit"),uBgLit:e.getUniformLocation(this.charProg,"uBgLit")},this.totalTextures=5,e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}loadTextures(){this.gl&&(this.texBgAlcove=this.createTextureFromUrl("./assets/character/bg_alcove.webp"),this.texBodyOpen=this.createTextureFromUrl("./assets/character/soraya_body_open.webp"),this.texBodyClose=this.createTextureFromUrl("./assets/character/soraya_body_close.webp"),this.texTableFg=this.createTextureFromUrl("./assets/character/table_foreground.webp"),this.texArmsFront=this.createTextureFromUrl("./assets/character/soraya_arms_front.webp"))}markTextureLoaded(){this.loadedCount++;for(const e of this.progressListeners)e(this.loadedCount,this.totalTextures);if(this.loadedCount>=this.totalTextures){for(const e of this.readyResolvers)e();this.readyResolvers=[]}}onProgress(e){typeof e=="function"&&(this.progressListeners.push(e),this.loadedCount>0&&e(this.loadedCount,this.totalTextures))}createTextureFromUrl(e){const t=this.gl,n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([5,3,10,0]));const s=new Image;return s.decoding="async",s.onload=()=>{t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),this.markTextureLoaded()},s.onerror=()=>this.markTextureLoaded(),s.src=e,n}whenReady(){return!this.gl||this.loadedCount>=this.totalTextures?Promise.resolve():new Promise(e=>{this.readyResolvers.push(e)})}bindEvents(){window.addEventListener("pointermove",e=>{if(!this.active)return;const t=e.clientX/Math.max(1,window.innerWidth)*2-1;this.pointerTargetX=Math.max(-1,Math.min(1,t))}),window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&this.stageEl&&(this._stageRo=new ResizeObserver(()=>this.resize()),this._stageRo.observe(this.stageEl))}resize(){const e=Math.min(window.devicePixelRatio||1,2),t=this.stageEl?this.stageEl.clientWidth:0,n=this.stageEl?this.stageEl.clientHeight:0,s=t||window.innerWidth,r=n||(window.visualViewport?window.visualViewport.height:window.innerHeight),a=Math.max(300,Math.round(s*e)),o=Math.max(320,Math.round(r*e));this.stageCanvas&&(this.stageCanvas.width!==a||this.stageCanvas.height!==o)&&(this.stageCanvas.width=a,this.stageCanvas.height=o),this.fxCanvas&&(this.fxCanvas.width!==a||this.fxCanvas.height!==o)&&(this.fxCanvas.width=a,this.fxCanvas.height=o)}setState(e){if(this.state===e)return;const t=this.state;this.state=e,t==="THINKING"&&e==="SPEAKING"&&this.triggerWarmGesture()}setStageLighting({charLit:e=1,bgLit:t=1,immediate:n=!1}={}){this.targetCharLit=e,this.targetBgLit=t,this.bgRevealDelay=0,n&&(this.charLit=e,this.bgLit=t)}beginSpotlightFromBlackContemplation(){this.state="THINKING",this.thinkCloseBlend=1,this.blinkValue=1,this.blinkQueue=[],this.charLit=0,this.bgLit=0,this.targetCharLit=.94,this.targetBgLit=.3,this.bgRevealDelay=.36}awakenToFullBrightness(e="SPEAKING"){this.setState(e),this.bgRevealDelay=0,this.targetCharLit=1,this.targetBgLit=1}triggerWarmGesture(){this.gesturePhase<=.01&&(this.gesturePhase=.001,this.gestureDir=Math.random()>.5?1:-1)}setActive(e){this.active=e,e&&this.resize()}computeStageTransform(){const e=this.stageCanvas?this.stageCanvas.width:window.innerWidth,t=this.stageCanvas?this.stageCanvas.height:window.innerHeight,n=e/Math.max(1,t);let s,r,a=-.016;return n<=eo?(r=1.04,s=eo/n*r):(r=1.06,s=eo/n*r,a=-.024),{scaleX:s,scaleY:r,offsetX:0,offsetY:a}}update(e,t){if(!this.active)return;const n=Math.min(e,.05),s=t*.001,a=document.body.classList.contains("reading-view")?.012:0;this.readingViewOffset+=(a-this.readingViewOffset)*Math.min(1,n*4.5),this.pointerSmoothX+=(this.pointerTargetX-this.pointerSmoothX)*Math.min(1,n*2.4);const o=this.state==="THINKING"?1:0,l=(this.state==="THINKING"?2.4:1.95)*n;this.thinkCloseBlend<o?this.thinkCloseBlend=Math.min(1,this.thinkCloseBlend+l):this.thinkCloseBlend>o&&(this.thinkCloseBlend=Math.max(0,this.thinkCloseBlend-l));const c=this.thinkCloseBlend,d=c*c*(3-2*c),u=(this.targetCharLit>this.charLit?.86:1.5)*n;if(this.charLit<this.targetCharLit?this.charLit=Math.min(this.targetCharLit,this.charLit+u):this.charLit>this.targetCharLit&&(this.charLit=Math.max(this.targetCharLit,this.charLit-u)),this.bgRevealDelay>0)this.bgRevealDelay=Math.max(0,this.bgRevealDelay-n);else{const G=(this.bgLit<.32&&this.targetBgLit<=.35?.34:1.25)*n;this.bgLit<this.targetBgLit?this.bgLit=Math.min(this.targetBgLit,this.bgLit+G):this.bgLit>this.targetBgLit&&(this.bgLit=Math.max(this.targetBgLit,this.bgLit-G))}const h=this.charLit,p=h*h*(3-2*h),g=this.bgLit,_=g*g*(3-2*g);this.blinkTimer-=n,this.blinkTimer<=0&&this.blinkQueue.length===0&&this.state!=="THINKING"&&(this.blinkQueue.push({elapsed:0,dur:.36+Math.random()*.05}),Math.random()<.15&&this.blinkQueue.push({elapsed:-.12,dur:.31}),this.blinkTimer=3.6+Math.random()*3.5);let m=0;if(this.blinkQueue.length>0){const C=this.blinkQueue[0];if(C.elapsed+=n,C.elapsed>=0){const G=C.elapsed/C.dur;if(G>=1)this.blinkQueue.shift();else if(G<.38){const k=G/.38;m=.5-.5*Math.cos(Math.PI*k)}else if(G<.45)m=1;else{const k=(G-.45)/.55,F=k*(1.45-.45*k);m=1-F*F*(3-2*F)}}}this.blinkValue=Math.max(d,m),this.gesturePhase>0?(this.gesturePhase+=n*.28,this.gesturePhase>=1&&(this.gesturePhase=0,this.gestureTimer=8.5+Math.random()*5.5)):(this.gestureTimer-=n,this.gestureTimer<=0&&this.triggerWarmGesture());const f=this.gesturePhase>0?Math.sin(this.gesturePhase*Math.PI):0,y=f*f,S=this.state==="THINKING"?1.1:1.42,v=Math.sin(s*S)*.5+.5,R=Math.sin(s*.58)*.0088+Math.sin(s*1.07+1.4)*.0034+this.pointerSmoothX*.0068,b=Math.sin(s*.48+.6)*.015+y*.024*this.gestureDir+this.thinkCloseBlend*.016+this.pointerSmoothX*.011,A=y*.0026+Math.sin(s*.82)*.0013,L=this.state==="SPEAKING"?(Math.sin(s*5.6)*.5+.5)*.0021+Math.sin(s*2.4)*.0011:0,T=this.state==="SPEAKING"?1.012:this.state==="THINKING"?.997:1;this.leanCurrent+=(T-this.leanCurrent)*Math.min(1,n*3);const M=.55+Math.sin(s*2.6)*.22+Math.sin(s*6.1)*.1+(this.state==="SPEAKING"?.15:0);this.renderFourLayerStage({t:s,breath:v,sway:R,headTilt:b,nod:A,speakBob:L,leanScale:this.leanCurrent,blink:this.blinkValue,spotPulse:M,charLit:p,bgLit:_}),this.renderAmbientFx(n,s,M,p,_)}renderFourLayerStage(e){const t=this.gl;if(!t||!this.quadProg||!this.charProg||this.loadedCount<this.totalTextures)return;t.viewport(0,0,this.stageCanvas.width,this.stageCanvas.height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);const{scaleX:n,scaleY:s,offsetX:r,offsetY:a}=this.computeStageTransform(),o=-this.pointerSmoothX*.0042,l=this.pointerSmoothX*.0022,c=126/848,d=148/1264,u=596/848,h=596/1264;t.useProgram(this.quadProg),t.bindBuffer(t.ARRAY_BUFFER,this.quadBuf),t.enableVertexAttribArray(this.quadLocs.aUv),t.vertexAttribPointer(this.quadLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform2f(this.quadLocs.uStageScale,n,s),t.uniform2f(this.quadLocs.uStageOffset,r,a),t.uniform1f(this.quadLocs.uParallaxX,o),t.uniform1f(this.quadLocs.uIsTable,0),t.uniform1f(this.quadLocs.uSpotPulse,e.spotPulse),t.uniform1f(this.quadLocs.uCharLit,e.charLit),t.uniform1f(this.quadLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texBgAlcove),t.uniform1i(this.quadLocs.uTex,0),t.drawArrays(t.TRIANGLES,0,6),t.useProgram(this.charProg),t.bindBuffer(t.ARRAY_BUFFER,this.gridBuf),t.enableVertexAttribArray(this.charLocs.aUv),t.vertexAttribPointer(this.charLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform4f(this.charLocs.uCharRect,c,d,u,h),t.uniform2f(this.charLocs.uStageScale,n,s),t.uniform2f(this.charLocs.uStageOffset,r,a),t.uniform1f(this.charLocs.uTableParallaxX,l),t.uniform1f(this.charLocs.uTime,e.t),t.uniform1f(this.charLocs.uBreath,e.breath),t.uniform1f(this.charLocs.uSway,e.sway),t.uniform1f(this.charLocs.uHeadTilt,e.headTilt),t.uniform1f(this.charLocs.uNod,e.nod),t.uniform1f(this.charLocs.uSpeakBob,e.speakBob),t.uniform1f(this.charLocs.uLeanScale,e.leanScale),t.uniform1f(this.charLocs.uIsArmsPass,0),t.uniform1f(this.charLocs.uBlink,e.blink),t.uniform1f(this.charLocs.uTableGlow,e.spotPulse*e.charLit),t.uniform1f(this.charLocs.uCharLit,e.charLit),t.uniform1f(this.charLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texBodyOpen),t.uniform1i(this.charLocs.uTexPrimary,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texBodyClose),t.uniform1i(this.charLocs.uTexClose,1),t.drawArrays(t.TRIANGLES,0,this.gridVertexCount),t.useProgram(this.quadProg),t.bindBuffer(t.ARRAY_BUFFER,this.quadBuf),t.enableVertexAttribArray(this.quadLocs.aUv),t.vertexAttribPointer(this.quadLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform2f(this.quadLocs.uStageScale,n,s),t.uniform2f(this.quadLocs.uStageOffset,r,a),t.uniform1f(this.quadLocs.uParallaxX,l),t.uniform1f(this.quadLocs.uIsTable,1),t.uniform1f(this.quadLocs.uSpotPulse,e.spotPulse),t.uniform1f(this.quadLocs.uCharLit,e.charLit),t.uniform1f(this.quadLocs.uBgLit,e.bgLit),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texTableFg),t.uniform1i(this.quadLocs.uTex,0),t.drawArrays(t.TRIANGLES,0,6),t.useProgram(this.charProg),t.bindBuffer(t.ARRAY_BUFFER,this.gridBuf),t.enableVertexAttribArray(this.charLocs.aUv),t.vertexAttribPointer(this.charLocs.aUv,2,t.FLOAT,!1,0,0),t.uniform1f(this.charLocs.uIsArmsPass,1),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texArmsFront),t.uniform1i(this.charLocs.uTexPrimary,0),t.drawArrays(t.TRIANGLES,0,this.gridVertexCount)}renderAmbientFx(e,t,n,s=1,r=1){if(!this.fxCtx||!this.fxCanvas)return;const a=this.fxCtx,o=this.fxCanvas.width,l=this.fxCanvas.height;if(a.clearRect(0,0,o,l),s<=.01)return;const c=s*(.62+.38*r),d=l*(.58-this.readingViewOffset*.7),u=a.createRadialGradient(o*.5,d,8,o*.5,d-l*.06,Math.min(o,l)*.42);u.addColorStop(0,`rgba(255, 206, 118, ${(.14*n*c).toFixed(3)})`),u.addColorStop(.55,`rgba(232, 168, 76, ${(.05*n*c).toFixed(3)})`),u.addColorStop(1,"rgba(255, 180, 80, 0)"),a.fillStyle=u,a.fillRect(0,l*.15,o,l*.75);const h=.55+.45*r;for(let p=0;p<this.particles.length;p++){const g=this.particles[p];if(g.x+=(g.vx*e+Math.sin(t*.8+g.phase)*22e-5)*h,g.y+=g.vy*e*h,g.y<.22||g.x<.16||g.x>.84){this.particles[p]=this.makeParticle(!1);continue}const _=Math.abs(g.x-.5)/.28,m=Math.max(0,1-_*_),f=(.4+.6*Math.sin(t*2.2+g.phase))*m*c,y=g.x*o,S=g.y*l,v=g.r*(window.devicePixelRatio||1);a.beginPath(),a.arc(y,S,v,0,Math.PI*2),a.fillStyle=`rgba(255, 224, 152, ${(g.alpha*f).toFixed(3)})`,a.fill()}}}function rh(i,e,t){const n=ah(i,i.VERTEX_SHADER,e),s=ah(i,i.FRAGMENT_SHADER,t);if(!n||!s)return null;const r=i.createProgram();return i.attachShader(r,n),i.attachShader(r,s),i.linkProgram(r),i.getProgramParameter(r,i.LINK_STATUS)?r:(console.warn("Program link error:",i.getProgramInfoLog(r)),null)}function ah(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),i.getShaderParameter(n,i.COMPILE_STATUS)?n:(console.warn("Shader compile error:",i.getShaderInfoLog(n)),i.deleteShader(n),null)}const _e=Object.freeze({LOADING:"1_LOADING",CLARIFY:"2_CLARIFY",MEDITATE:"3_MEDITATE",SHUFFLE:"4_SHUFFLE",DRAW:"5_DRAW",SINGLE_REVEAL:"6_SINGLE_REVEAL",FULL_READING:"7_FULL_READING"}),to=Object.freeze({[_e.LOADING]:{step:1,nameZh:"Loading",sceneMode:"SANCTUARY"},[_e.CLARIFY]:{step:2,nameZh:"釐清問題",sceneMode:"SANCTUARY"},[_e.MEDITATE]:{step:3,nameZh:"注入意念",sceneMode:"TABLE"},[_e.SHUFFLE]:{step:4,nameZh:"洗牌",sceneMode:"TABLE"},[_e.DRAW]:{step:5,nameZh:"抽牌",sceneMode:"TABLE"},[_e.SINGLE_REVEAL]:{step:6,nameZh:"抽牌單張展示",sceneMode:"TABLE"},[_e.FULL_READING]:{step:7,nameZh:"完整結果解析",sceneMode:"SANCTUARY"}});class nv{constructor(e=null){this.stage=_e.LOADING,this.runId=1,this.onStageChange=e,this.timeouts=new Set,this.intervals=new Set}nextRun(){return this.clearTimers(),this.runId+=1,this.runId}isActiveRun(e){return e===this.runId}transitionTo(e){if(!to[e])throw new Error(`Unknown tarot flow stage: ${e}`);const t=this.stage;this.stage=e,document.body.dataset.stage=e;const n=e===_e.LOADING,s=e===_e.LOADING||e===_e.CLARIFY||e===_e.FULL_READING,r=e===_e.MEDITATE,a=e===_e.FULL_READING;document.body.classList.toggle("is-loading",n),document.body.classList.toggle("sanctuary-mode",s),document.body.classList.toggle("meditation-mode",r),document.body.classList.toggle("reading-view",a),e!==_e.SINGLE_REVEAL&&document.body.classList.remove("closeup-active"),e!==_e.CLARIFY&&e!==_e.FULL_READING&&document.body.classList.remove("soraya-contemplating"),typeof this.onStageChange=="function"&&t!==e&&this.onStageChange(e,t)}isSanctuaryScene(){var e;return((e=to[this.stage])==null?void 0:e.sceneMode)==="SANCTUARY"}isTableScene(){var e;return((e=to[this.stage])==null?void 0:e.sceneMode)==="TABLE"}setTimeout(e,t){const n=this.runId,s=window.setTimeout(()=>{this.timeouts.delete(s),this.runId===n&&e()},t);return this.timeouts.add(s),s}setInterval(e,t){const n=this.runId,s=window.setInterval(()=>{if(this.runId!==n){this.clearInterval(s);return}e()},t);return this.intervals.add(s),s}clearTimeout(e){e!=null&&(window.clearTimeout(e),this.timeouts.delete(e))}clearInterval(e){e!=null&&(window.clearInterval(e),this.intervals.delete(e))}clearTimers(){for(const e of this.timeouts)window.clearTimeout(e);this.timeouts.clear();for(const e of this.intervals)window.clearInterval(e);this.intervals.clear()}}const iv=""+new URL("dialogue_oil_frame-BhYahPwx.webp",import.meta.url).href,sv=""+new URL("plaque_gold-BIgL_Tco.webp",import.meta.url).href,rv=""+new URL("plaque_dark-CQfGjkbr.webp",import.meta.url).href,av=""+new URL("oil_canvas_patch-BOMQKQbj.webp",import.meta.url).href,In=78,Tl=od();if(Tl){document.body.classList.add("debug-mode");const i=document.getElementById("debug-mode-badge");i&&i.classList.remove("hidden")}const _s=document.getElementById("canvas-container"),ov=document.getElementById("spread-title"),no=document.getElementById("question-sub"),xn=document.getElementById("status-hint"),ss=document.getElementById("slot-pills"),ma=document.getElementById("spotlight-vignette"),lv=document.getElementById("closeup-card-banner"),Ct=new t_;Ct.background=new He("#070913");const hn=new Ot(40,window.innerWidth/window.innerHeight,2.2,38),_n=new e_({antialias:!0,powerPreference:"high-performance"});_n.setPixelRatio(Math.min(window.devicePixelRatio||1,2));_n.setSize(window.innerWidth,window.innerHeight);_n.toneMapping=Eh;_n.toneMappingExposure=1.12;_s.appendChild(_n.domElement);const dd=new f_("#cbd0f0",1.15);Ct.add(dd);const bl=new ed("#ffe5b8",2.35);bl.position.set(2.2,11.5,3.8);Ct.add(bl);const wl=new ed("#8ca6ff",.9);wl.position.set(-4.5,8,-5);Ct.add(wl);const ud=new Bt(56,56);ud.rotateX(-Math.PI/2);const cv=new ua({color:"#080c18",roughness:.95,metalness:.05}),fd=new ht(ud,cv);fd.position.y=-.002;Ct.add(fd);const hv=g_(),pd=new Bt(1,1);pd.rotateX(-Math.PI/2);const md={value:0},Jr=new ua({map:hv,roughness:.88,metalness:.08,transparent:!0});Jr.onBeforeCompile=i=>{i.uniforms.uEdgeFeather=md,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uEdgeFeather;`).replace("#include <map_fragment>",`#include <map_fragment>
      if (uEdgeFeather > 0.001) {
        float fx = smoothstep(0.0, uEdgeFeather, vMapUv.x) * smoothstep(1.0, 1.0 - uEdgeFeather, vMapUv.x);
        diffuseColor.a *= fx;
      }`)};const Al=new ht(pd,Jr);Al.position.y=0;Ct.add(Al);const gd=new Jh;let jo=0,Qo=[];function ea(){if(jo++,jo>=2){for(const i of Qo)i();Qo=[]}}function dv(){return jo>=2?Promise.resolve():new Promise(i=>Qo.push(i))}gd.load("./assets/cards/desktop_web.jpg",i=>{i.colorSpace=ut,i.anisotropy=4,Jr.map=i,Jr.needsUpdate=!0,ea()},void 0,()=>ea());const ci=new Qh({color:"#d8ab58",transparent:!0,opacity:.22}),uv=[new z(-1,.003,-1),new z(1,.003,-1),new z(1,.003,1),new z(-1,.003,1),new z(-1,.003,-1)],fv=new nn().setFromPoints(uv),_d=new s_(fv,ci);Ct.add(_d);const{colorTex:pv}=m_(),vd=x_(Pn,Ut,Lt,Xr),ta=new ua({map:pv,metalness:.24,roughness:.38});gd.load("./assets/cards/card_back_web.jpg",i=>{i.colorSpace=ut,i.anisotropy=4,ta.map=i,ta.needsUpdate=!0,ea()},void 0,()=>ea());const Sn=new xl(vd,ta,In);Sn.instanceMatrix.setUsage(fl);Sn.frustumCulled=!1;Sn.renderOrder=2;Ct.add(Sn);const mv=__(),Cl=new Bt(Pn*1.24,Ut*1.18);Cl.rotateX(-Math.PI/2);const xd=new Jt({map:mv,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),qn=new xl(Cl,xd,In);qn.instanceMatrix.setUsage(fl);qn.frustumCulled=!1;qn.renderOrder=1;Ct.add(qn);const ge=new y_(In),Zs=S_(In),ga=new Bt(Pn*.92,Ut*.94);ga.rotateX(-Math.PI/2);ga.translate(0,Lt*.5+25e-5,0);const Jo=new Float32Array(In*2);function gv(){for(let i=0;i<In;i++){const e=ge.cards[i].deckId;Jo[i*2]=e%Zs.cols,Jo[i*2+1]=Math.floor(e/Zs.cols)}}gv();const _v=new Zo(Jo,2);ga.setAttribute("aCell",_v);const vv=new Rn({uniforms:{uAtlas:{value:Zs.tex},uGrid:{value:new Ge(Zs.cols,Zs.rows)}},vertexShader:`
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
  `,transparent:!0,depthTest:!0,depthWrite:!1}),Vt=new xl(ga,vv,In);Vt.instanceMatrix.setUsage(fl);Vt.frustumCulled=!1;Vt.renderOrder=3;Vt.visible=!1;Ct.add(Vt);const xv=v_(),Md=new Bt(Pn*1.24,Ut*1.16);Md.rotateX(-Math.PI/2);const Sd=new Jt({map:xv,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),un=new ht(Md,Sd);un.renderOrder=12;un.visible=!1;Ct.add(un);const yd=M_(),Ed=new Bt(3.5,3.8);Ed.rotateX(-Math.PI/2);const Ai=new Jt({map:yd,color:new He("#d8ccf2"),transparent:!0,opacity:0,blending:oo,depthTest:!0,depthWrite:!1}),fn=new ht(Ed,Ai);fn.position.set(0,.0026,0);fn.renderOrder=1;fn.visible=!1;Ct.add(fn);const st=new $_({scene:Ct,camera:hn,cardGeo:vd,backMat:ta,shadowGeo:Cl,shadowMat:xd,spotlightPoolTex:yd,lights:{ambientLight:dd,mainSpot:bl,rimLight:wl},closeupBannerEl:lv,onStateChange:i=>{i.stage==="INTRO_DIM"&&(ge.setMode("REVEAL"),ma.classList.add("active")),Ln()}}),Ks=[],Td=new Ml(.93,1,48);Td.rotateX(-Math.PI/2);const bd=new da(1,48);bd.rotateX(-Math.PI/2);const wd=new da(.075,24);wd.rotateX(-Math.PI/2);function Mv(i){for(;Ks.length<=i;){const e=new Ws,t=new ht(bd,new Jt({color:"#f2c872",transparent:!0,opacity:.12,depthTest:!1,depthWrite:!1}));t.renderOrder=20;const n=new ht(Td,new Jt({color:"#ffe099",transparent:!0,opacity:.72,depthTest:!1,depthWrite:!1}));n.renderOrder=21;const s=new ht(wd,new Jt({color:"#fff4d2",transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}));s.renderOrder=22,s.position.y=.002,e.add(t,n,s),e.visible=!1,Ct.add(e),Ks.push({group:e,disc:t,ring:n,dot:s})}return Ks[i]}const na=new p_,Ad=new li(new z(0,1,0),0),js=new Ge,io=new z;function Ji(i,e){return js.set(i,e),na.setFromCamera(js,hn),na.ray.intersectPlane(Ad,new z)}function ia(i,e){const t=_n.domElement.getBoundingClientRect();return js.x=(i-t.left)/t.width*2-1,js.y=-((e-t.top)/t.height)*2+1,na.setFromCamera(js,hn),na.ray.intersectPlane(Ad,io)?{x:io.x,z:io.z}:null}let oh=6,Rl=5.5;function Cd(){const i=Math.max(1,_s.clientWidth||window.innerWidth),e=Math.max(1,_s.clientHeight||window.innerHeight),t=document.querySelector("#hud-top .title-badge");let n=null;if(t){const o=t.getBoundingClientRect(),l=Math.max(10,o.top),d=(ss?ss.classList.contains("hidden"):!1)?28:0,u=Math.min(e*.38,l+Math.max(74,o.height+d)+18),h=ia(i*.5,u);h&&(n=h.z)}const s=Math.max(e*.68,e-68),r=ia(i*.5,s),a=r?r.z:null;ge.setFannedVerticalLimits(n,a)}function _a(){const i=Math.max(1,_s.clientWidth||window.innerWidth),e=Math.max(1,_s.clientHeight||window.innerHeight),t=i/e;hn.aspect=t,hn.updateProjectionMatrix();const n=Jl.degToRad(hn.fov),s=t<.82?5.6:t<1.18?6.8:8.4,a=(t<.82?10.3:t<1.18?9.6:9)/(2*Math.tan(n/2)),o=s/(2*Math.tan(n/2)*t),l=Math.max(9.2,a,o),c=Jl.degToRad(7);hn.position.set(0,Math.cos(c)*l,Math.sin(c)*l),hn.lookAt(0,0,0),hn.updateMatrixWorld();const d=Ji(1,0),u=Ji(0,1),h=Ji(0,-1),p=d?Math.abs(d.x)*2.06:12,g=u&&h?(Math.abs(u.z)+Math.abs(h.z))*1.04:14,_=g*1.06,m=t>.88?Math.min(p,Math.max(10.6,_)):p;md.value=p>m+.25?.055:0,Al.scale.set(m,1,g);const f=Ji(.94,0),y=Ji(0,.76),S=Ji(0,-.78),v=f?Math.abs(f.x):2.8,R=Math.max(2.6,m*.455),b=Math.min(v,R,4.95),A=y&&S?Math.min(Math.abs(y.z),Math.abs(S.z)):3.6;oh=u?Math.abs(u.z):6,Rl=h?Math.abs(h.z):5.5,ge.setBounds(b,A),Cd(),st.setViewportBounds(b,A,oh);const L=ge.bounds.halfX+Pn*.52,T=ge.bounds.halfZ+Ut*.52;_d.scale.set(L,1,T),_n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_n.setSize(i,e)}window.addEventListener("resize",_a);typeof ResizeObserver<"u"&&new ResizeObserver(()=>_a()).observe(_s);_a();const Xt=_n.domElement,Hn=document.getElementById("btn-secondary"),cn=document.getElementById("btn-primary"),Sv=document.getElementById("sanctuary-screen"),yv=document.getElementById("soraya-stage-canvas"),Ev=document.getElementById("soraya-fx-canvas"),lh=document.getElementById("soraya-status-dot"),Pl=document.getElementById("consult-panel"),$t=document.getElementById("consult-messages"),el=document.getElementById("consult-form"),Qt=document.getElementById("consult-input"),tl=document.getElementById("consult-send-btn"),Rd=document.getElementById("consult-ready-bar"),Tv=document.getElementById("btn-skip-consult"),bv=document.getElementById("btn-enter-table"),Zn=document.getElementById("meditation-layer"),At=document.getElementById("meditation-aura-canvas"),vs=At?At.getContext("2d"):null,ch=document.getElementById("meditation-main-text"),hh=document.getElementById("meditation-sub-text"),dh=document.getElementById("meditation-bottom-hint");function Ll(){if(!At)return;const i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),t=340/Math.min(i,e),n=Math.max(240,Math.round(i*t)),s=Math.max(240,Math.round(e*t));(At.width!==n||At.height!==s)&&(At.width=n,At.height=s)}Ll();window.addEventListener("resize",Ll);const en=document.getElementById("reading-panel"),rs=document.getElementById("reading-status-dot"),wv=document.getElementById("reading-spread-name"),pn=document.getElementById("reading-scroll"),Nr=document.getElementById("reading-content"),bn=document.getElementById("reading-footer"),uh=document.getElementById("btn-detail-result"),Av=document.getElementById("btn-new-consultation"),Kn=document.getElementById("detail-book-modal"),fh=document.getElementById("detail-book-scroll"),ph=document.getElementById("detail-book-body"),mh=document.getElementById("btn-close-detail-book"),Vn=document.getElementById("stage-black-curtain"),xt=new tv({stageEl:Sv,stageCanvas:yv,fxCanvas:Ev});window.visualViewport&&window.visualViewport.addEventListener("resize",()=>xt.resize());const ae=new nv;let tt=null,Yt="",An=null,Ri=[],Ci=!1,xs=!1,ir=!1,Qs=[],sa=null,wn=null,cs=null,ra=-1;function nl(){cs=null,ra=-1}function Il(){if(!tt||!st.drawnItems||st.drawnItems.length===0)return null;if(cs&&ra===ae.runId)return cs;ra=ae.runId;const e=cd({drawBrief:An,crystallizedQuestion:Yt,spread:tt,drawnItems:st.drawnItems.slice()});return e.catch(()=>{}),cs=e,e}function so(){ir=!0}en&&(en.addEventListener("pointerdown",so,{passive:!0}),en.addEventListener("touchstart",so,{passive:!0}),en.addEventListener("wheel",so,{passive:!0}));function Js(i,e){return new Promise(t=>{ae.setTimeout(()=>{t(ae.isActiveRun(i))},e)})}function Dl(){document.body.classList.remove("stage7-black-seed"),Vn&&Vn.classList.remove("active","instant-release"),en&&en.classList.remove("from-black-hidden")}let hi=0,$s=0,Pd=1.6,Wt="NONE",Wn=0,il=new Array(In).fill(null);function Cv(){const i=ge.activeCount;ge.tierSlots.length!==i&&ge.buildTiersLayout();let e=1/0,t=-1/0;for(let a=0;a<i;a++){const o=ge.cards[a];o.isDrawn||(o.z<e&&(e=o.z),o.z>t&&(t=o.z))}const n=Math.max(.5,t-e),s=Rl+Ut*1.35+1.15;let r=.8;for(let a=0;a<In;a++){const o=ge.cards[a];if(a>=i||o.isDrawn){il[a]=null;continue}const l=ge.tierSlots[Math.max(0,Math.min(i-1,Math.round(o.rank)))];let c=0,d=0;l?(c=Math.max(0,l.numRows-1-l.row),d=l.count>1?l.col/(l.count-1)*2-1:0):c=Math.max(0,Math.min(1,(t-o.z)/n))*3;const u=(1-Math.abs(d))*.042+Math.random()*.032,h=c*.22+u,p=Math.max(3.8,s-o.z)+Math.random()*.55,g=.74+Math.max(0,p-3.8)*.048+Math.random()*.045,_=o.x*.1+(Math.random()-.5)*.42,m=(Math.random()-.5)*.14,f=o.x*.032+(Math.random()-.5)*.24;il[a]={delay:h,duration:g,dx:_,dz:p,swayAmp:m,spinYaw:f},h+g>r&&(r=h+g)}$s=0,Pd=r}let wt="INACTIVE",Ii=null,It=0,Di=0,er=0,qr=!1,aa=0,Ui={x:.5,y:.52};const Rv=Array.from({length:14},(i,e)=>({angle:e/14*Math.PI*2,dist:.08+e%5*.055,speed:.16+e%4*.045,size:7+e%3*5,hueIdx:e%4,phase:e*1.17})),ro=[[255,182,214],[255,204,178],[252,232,176],[164,236,222],[174,214,255],[216,182,255]];function gh(i){const e=ro.length,t=(i%1+1)%1*e,n=Math.floor(t)%e,s=(n+1)%e,r=t-Math.floor(t),a=r*r*(3-2*r),o=ro[n],l=ro[s],c=Math.round(o[0]+(l[0]-o[0])*a),d=Math.round(o[1]+(l[1]-o[1])*a),u=Math.round(o[2]+(l[2]-o[2])*a);return`${c}, ${d}, ${u}`}function Pv(i){Ll(),wt="WAITING_HOLD",Ii=null,It=0,Di=0,er=0,qr=!1,aa=0,Ui={x:.5,y:.5},document.body.classList.add("meditation-mode"),Zn&&Zn.classList.remove("hidden","dissipating","is-holding","prompt-faded"),ch&&(ch.textContent="輕按牌組，在心中默念三次你想問的事"),hh&&(hh.textContent=i?`「${i}」`:"靜下心來，想著此刻最想尋求指引的事"),dh&&(dh.textContent="長按牌背注入心念，默念完鬆開手指即可"),vs&&At&&vs.clearRect(0,0,At.width,At.height),fn.visible=!0,Ai.opacity=.05}function Ul(){wt="INACTIVE",Ii=null,It=0,Di=0,er=0,document.body.classList.remove("meditation-mode"),Zn&&(Zn.classList.add("hidden"),Zn.classList.remove("dissipating","is-holding","prompt-faded")),vs&&At&&vs.clearRect(0,0,At.width,At.height),fn.visible=!1,Ai.opacity=0}function Fr(i){if(!vs||!At)return;const e=vs,t=At.width,n=At.height;e.clearRect(0,0,t,n),aa+=i;const s=aa,r=.75+.25*(.5-.5*Math.cos(s*1.48)),a=.78+.22*(.5-.5*Math.cos(s*1.48-.9));if(It<=.003){wt==="WAITING_HOLD"?(fn.visible=!0,Ai.color.setRGB(.95,.84,.76),Ai.opacity=.045+.035*r,fn.scale.setScalar(.86+.04*r)):fn.visible=!1;return}const o=It,l=t*(.5+(Ui.x-.5)*.08),c=n*(.5+(Ui.y-.5)*.08),d=Math.hypot(t*.5,n*.5)*1.16;e.globalCompositeOperation="lighter";const u=[{x:l+Math.cos(s*.34)*t*.12,y:c+Math.sin(s*.29)*n*.09,r:d*(.46+.04*r),rgb:"255, 184, 214",peak:.115*o*r},{x:l+Math.cos(s*.3+2.09)*t*.13,y:c+Math.sin(s*.27+2.09)*n*.1,r:d*(.45+.04*a),rgb:"212, 182, 255",peak:.11*o*a},{x:l+Math.cos(-s*.26+4.18)*t*.12,y:c+Math.sin(-s*.31+4.18)*n*.09,r:d*(.44+.04*r),rgb:"166, 234, 224",peak:.1*o*r},{x:l,y:c,r:d*(.26+.035*a),rgb:"255, 214, 186",peak:.125*o*a}];for(const y of u){const S=e.createRadialGradient(y.x,y.y,0,y.x,y.y,y.r);S.addColorStop(0,`rgba(${y.rgb}, ${y.peak.toFixed(4)})`),S.addColorStop(.48,`rgba(${y.rgb}, ${(y.peak*.48).toFixed(4)})`),S.addColorStop(.82,`rgba(${y.rgb}, ${(y.peak*.14).toFixed(4)})`),S.addColorStop(1,`rgba(${y.rgb}, 0)`),e.fillStyle=S,e.fillRect(0,0,t,n)}const h=5,p=3.8;for(let y=0;y<h;y++){const S=(s/p+y/h)%1,v=Math.pow(S,.86),R=d*(.03+.94*v),b=d*(.068+.062*S),A=Math.max(0,R-b),L=R+b,T=Math.sin(S*Math.PI)*Math.pow(1-S,.36),M=.155*o*T*(.86+.14*r);if(M<=.002)continue;const C=gh(s*.09+y*.21),G=gh(s*.09+y*.21+.15),k=e.createRadialGradient(l,c,A,l,c,L);k.addColorStop(0,`rgba(${C}, 0)`),k.addColorStop(.34,`rgba(${C}, ${(M*.54).toFixed(4)})`),k.addColorStop(.55,`rgba(${G}, ${M.toFixed(4)})`),k.addColorStop(.78,`rgba(${G}, ${(M*.38).toFixed(4)})`),k.addColorStop(1,`rgba(${G}, 0)`),e.fillStyle=k,e.fillRect(0,0,t,n)}const g=["255, 192, 220","218, 190, 255","174, 236, 226","255, 216, 186"];for(const y of Rv){const S=(s*.18+y.phase*.23)%1,v=y.angle+s*y.speed*.45,R=d*(.06+.56*S),b=l+Math.cos(v)*R,A=c+Math.sin(v)*R,L=Math.sin(S*Math.PI),T=.1*o*r*L,M=e.createRadialGradient(b,A,0,b,A,y.size);M.addColorStop(0,`rgba(${g[y.hueIdx]}, ${T.toFixed(4)})`),M.addColorStop(1,`rgba(${g[y.hueIdx]}, 0)`),e.fillStyle=M,e.beginPath(),e.arc(b,A,y.size,0,Math.PI*2),e.fill()}fn.visible=!0;const _=.5+.5*Math.sin(s*.82),m=.5+.5*Math.sin(s*.82+2.1);Ai.color.setRGB(.88+.1*_,.76+.14*m,.92-.06*_);const f=.5+.5*Math.sin(s/p*Math.PI*2*h);Ai.opacity=(.07+.19*o)*r*(.9+.1*f),fn.scale.setScalar(.96+.18*o*r)}function qe(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ms(){$t.scrollTop=$t.scrollHeight}function sr(i,e=!1){xt.setState(i);const t=!!(i==="THINKING"&&e);document.body.classList.toggle("soraya-contemplating",t),ae.stage!==_e.FULL_READING&&(t?xt.setStageLighting({charLit:.95,bgLit:.44}):xt.setStageLighting({charLit:1,bgLit:1})),i==="THINKING"?lh.classList.add("thinking"):lh.classList.remove("thinking")}function Lv(i){const e=document.createElement("div");e.className="chat-bubble user",e.textContent=i,$t.appendChild(e),Ms()}function Ld(i,e){if(!i)return null;const t=document.createElement("div");return t.className="soraya-thinking-hint",t.textContent="思考中…",i.appendChild(t),typeof e=="function"&&e(),t}async function Id(i,e){if(!i||!i.parentNode)return!0;i.classList.add("fade-out");const t=await Js(e,340);return i.parentNode&&i.parentNode.removeChild(i),t}function Iv(i,e,{lockBubbleWidth:t=!1}={}){const n=String(e||"").split(/\n{2,}/).map(a=>a.trim()).filter(Boolean);if(n.length===0)return[];const s=document.createElement("div");if(s.style.cssText="visibility:hidden;pointer-events:none;white-space:pre-wrap;word-break:break-word;padding-right:6px;",i.appendChild(s),t){s.textContent=n.join(`
`);const a=Math.ceil(i.getBoundingClientRect().width);a>24&&(i.style.width=`${a}px`)}const r=[];for(const a of n){const o=a.split(`
`),l=[];for(const c of o){if(!c)continue;s.textContent=c;const d=s.firstChild;if(!d)continue;const u=Array.from(c);if(s.getBoundingClientRect().width<=4){for(let f=0;f<u.length;f+=20)l.push(u.slice(f,f+20).join(""));continue}const p=document.createRange();let g=0,_="",m=null;for(let f=0;f<u.length;f++){const y=u[f],S=g+y.length;p.setStart(d,g),p.setEnd(d,S);const v=p.getClientRects(),R=v.length>0?v[v.length-1]:null;g=S,R&&R.height>0?m===null?(m=R.top,_=y):R.top-m>5?(_&&l.push(_),m=R.top,_=y):_+=y:_+=y}_&&l.push(_)}l.length>0&&r.push(l)}return s.parentNode&&s.parentNode.removeChild(s),r}function oa(i,e,{lockBubbleWidth:t=!1,baseLineMs:n=220,msPerChar:s=20,minLineMs:r=420,maxLineMs:a=780,overlapRatio:o=.84,paraPauseMs:l=500,shouldContinue:c=()=>!0,onLineReveal:d=null}={}){return new Promise(u=>{const h=Iv(i,e,{lockBubbleWidth:t});if(h.length===0){u(!0);return}const p=[];let g=0;for(let f=0;f<h.length;f++){f>0&&p.push({isGap:!0,startMs:g,durMs:0,spawned:!1,done:!1});const y=h[f];for(let S=0;S<y.length;S++){const v=y[S],R=Array.from(v).length,b=Math.max(r,Math.min(a,n+R*s));p.push({isGap:!1,text:v,startMs:g,durMs:b,el:null,spawned:!1,done:!1}),S<y.length-1?g+=b*o:g+=b+(f<h.length-1?l:0)}}const _=performance.now();function m(f){if(!c()){u(!1);return}const y=f-_;let S=!0,v=!1;for(let R=0;R<p.length;R++){const b=p[R];if(b.done)continue;if(y<b.startMs){S=!1;continue}if(!b.spawned){if(b.spawned=!0,b.isGap){const G=document.createElement("div");G.className="soraya-para-gap",i.appendChild(G),b.done=!0,v=!0;continue}const C=document.createElement("span");C.className="soraya-reveal-line",C.textContent=b.text,i.appendChild(C),b.el=C,v=!0}const A=Math.min(1,(y-b.startMs)/Math.max(1,b.durMs)),T=`${((1-(.35*Math.sin(A*Math.PI*.5)+.65*(.5-.5*Math.cos(A*Math.PI))))*100).toFixed(2)}% 0%`,M=A<.14?(A/.14).toFixed(3):"1";b.el&&(b.el.style.opacity=M,b.el.style.webkitMaskPosition=T,b.el.style.maskPosition=T),A>=1?(b.done=!0,b.el&&(b.el.classList.add("done"),b.el.style.webkitMaskPosition="",b.el.style.maskPosition="")):S=!1}v&&typeof d=="function"&&d(),S?(typeof d=="function"&&d(),u(!0)):requestAnimationFrame(m)}requestAnimationFrame(m)})}let _h=0;function sl(i,e){const t=++_h,n=ae.runId,s=document.createElement("div");s.className="chat-bubble assistant",$t.appendChild(s),Ms(),sr("SPEAKING",!1),oa(s,i,{lockBubbleWidth:!0,baseLineMs:230,msPerChar:20,minLineMs:430,maxLineMs:800,overlapRatio:.84,paraPauseMs:500,shouldContinue:()=>t===_h&&ae.isActiveRun(n),onLineReveal:Ms}).then(r=>{r&&(sr("IDLE",!1),typeof e=="function"&&e())})}function Nl({playGreeting:i=!0,keepLoadingStage:e=!1}={}){ae.nextRun(),Dl(),Ul(),Fl(),Yt="",An=null,xs=!1,nl(),Qs=[],sa=null,nl(),Ri=[],Ci=!1,ma.classList.remove("active"),Pl.classList.remove("hidden"),en.classList.add("hidden"),bn&&bn.classList.add("hidden"),el.classList.remove("hidden"),Rd.classList.add("hidden"),Qt.value="",Qt.disabled=!1,tl.disabled=!1,$t.innerHTML="",sr("IDLE",!1),xt.setStageLighting({charLit:1,bgLit:1,immediate:!0}),xt.setActive(!0),e?ae.transitionTo(_e.LOADING):ae.transitionTo(_e.CLARIFY),ae.setTimeout(()=>xt.resize(),30),i&&!e&&Dd()}function Dv(i,e){if(!$t||!i)return;const t=$t.querySelector(".consult-chosen-spread");t&&t.remove();const n=document.createElement("div");n.className="consult-chosen-spread";const s=((e==null?void 0:e.coreQuestion)||Yt||"").trim(),r=((e==null?void 0:e.spreadReason)||i.desc||"").trim();n.innerHTML=`
    <div class="ccs-eyebrow">✦ 本次占卜定題與選用牌陣</div>
    <div class="ccs-top">
      <span class="ccs-name">${qe(i.name)}</span>
      <span class="ccs-count">共 ${i.slots.length} 張</span>
    </div>
    ${s?`<div class="ccs-question">「${qe(s)}」</div>`:""}
    ${r?`<div class="ccs-reason">${qe(r)}</div>`:""}
  `,$t.appendChild(n),Ms()}function Uv(){if(!Tl||!$t||ae.stage!==_e.CLARIFY)return;const i=$t.querySelector(".spread-quick-picker");i&&i.remove();const e=document.createElement("div");e.className="spread-quick-picker";const t=document.createElement("div");t.className="spread-quick-header",t.textContent="✦ DEBUG 離線測試：可直接點選任一牌陣測流程（亦可輸入文字測離線問診）",e.appendChild(t);const n=document.createElement("div");n.className="spread-quick-list";for(const s of tn){const r=document.createElement("button");r.type="button",r.className="spread-quick-item";const a=s.id==="single_guidance_1"?"抽取今日整體運勢與當下最需要注意的事":s.desc;r.innerHTML=`
      <span class="sq-top">
        <span class="sq-name">${qe(s.name)}</span>
        <span class="sq-count">${s.slots.length} 張</span>
      </span>
      <span class="sq-desc">${qe(a)}</span>
    `,r.addEventListener("click",()=>{if(ae.stage!==_e.CLARIFY||Ci)return;Qt.blur();const o=Qt.value.trim()||Ri.filter(c=>c.role==="user").map(c=>c.text).join("，"),l=As(s.id,o);Ol(s,l)}),n.appendChild(r)}e.appendChild(n),$t.appendChild(e),$t.scrollTop=0}function Dd(){if(Ri.length>0||ae.stage!==_e.CLARIFY)return;const i="歡迎來到星光帳篷，我是索拉雅。先坐下來深呼吸一下吧——今天是什麼事牽動著你，想來聽聽牌怎麼說呢？";Ri.push({role:"assistant",text:i}),sl(i,()=>{Tl?Uv():ae.stage===_e.CLARIFY&&!Ci&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: fine)").matches&&Qt.focus()})}el.addEventListener("submit",async i=>{if(i.preventDefault(),ae.stage!==_e.CLARIFY||Ci)return;const e=Qt.value.trim();if(!e)return;const t=ae.runId;Ci=!0,Qt.value="",Qt.disabled=!0,tl.disabled=!0,Ri.push({role:"user",text:e}),Lv(e),sr("THINKING",!0);const n=Ld($t,Ms),s=await O_(Ri);if(!ae.isActiveRun(t)||ae.stage!==_e.CLARIFY){n!=null&&n.parentNode&&n.parentNode.removeChild(n);return}if(!(!await Id(n,t)||!ae.isActiveRun(t)||ae.stage!==_e.CLARIFY))if(Ri.push({role:"assistant",text:s.reply}),s.status==="ready"){const a=tn.find(o=>o.id===s.recommendedSpreadId)||tn[0];tt=a,An=s.drawBrief||As(a.id,s.crystallizedQuestion||e),Yt=An.coreQuestion||s.crystallizedQuestion||e,sl(s.reply,()=>{ae.isActiveRun(t)&&(Ci=!1,Dv(a,An),el.classList.add("hidden"),Rd.classList.remove("hidden"),Ms())})}else sl(s.reply,()=>{ae.isActiveRun(t)&&(Ci=!1,Qt.disabled=!1,tl.disabled=!1,Qt.focus())})});bv.addEventListener("click",()=>{if(ae.stage!==_e.CLARIFY)return;Qt.blur();const i=tt||tn[0],e=An||As(i.id,Yt);Ol(i,e)});Tv.addEventListener("click",()=>{if(ae.stage!==_e.CLARIFY)return;Qt.blur();const i=ad(),e=tn.find(t=>t.id==="single_guidance_1")||tn[0];Ol(e,i)});function Fl(){wn&&(clearTimeout(wn),wn=null),Kn&&(Kn.classList.remove("active"),Kn.classList.add("hidden"))}function Nv(){if(!Kn||!ph)return;wn&&(clearTimeout(wn),wn=null);const i=tt?tt.name:"牌陣解讀",e=sa,t=Yt?`<div class="book-question">「${qe(Yt)}」</div>`:"",n=e!=null&&e.spreadOverview?`
      <section class="book-reading-block">
        <h3>✦ 核心回應與全局能量盤點</h3>
        <p>${qe(e.questionAnswer)}</p>
        <div class="book-sub-note">${qe(e.spreadOverview.arcanaAndSuitPattern)}</div>
        <div class="book-sub-note">${qe(e.spreadOverview.energyDynamics)}</div>
      </section>
    `:"",s=st.drawnItems.map((a,o)=>{var u;const l=(u=e==null?void 0:e.cardReadings)==null?void 0:u[o],c=N_(a,o),d=a.isReversed?"rev":"";if(l){const h=l.orientation==="crossed"?"橫置交錯":l.orientation==="reversed"?"逆位":"正位",p=(l.salientObservations||[]).map(g=>`
              <div class="book-obs-box">
                <div class="book-obs-title">視覺焦點｜${qe(g.element)}</div>
                <div class="book-obs-rel">${qe(g.visualRelation)}</div>
                <div class="book-obs-assoc">${qe(g.contextualAssociation)}</div>
              </div>
            `).join("");return`
          <article class="book-card-entry">
            <div class="book-card-head">
              <div class="book-card-thumb">
                <img class="${d}" src="${a.deckCard.imageUrl}" alt="${qe(l.cardZhName)}" />
              </div>
              <div class="book-card-meta">
                <span class="book-slot-pill">第 ${o+1} 張 · ${qe(l.slotLabel)}</span>
                <h4 class="book-card-name">${qe(l.cardZhName)}（${h}）</h4>
                <div class="book-card-role">${qe(a.slot.hint)}</div>
              </div>
            </div>
            <p class="book-card-meaning">${qe(l.orientationMeaning)}</p>
            ${p}
            <div class="book-slot-synthesis">✦ 牌位小結：${qe(l.slotSynthesis)}</div>
          </article>
        `}return`
        <article class="book-card-entry">
          <div class="book-card-head">
            <div class="book-card-thumb">
              <img class="${d}" src="${a.deckCard.imageUrl}" alt="${qe(a.deckCard.zhName)}" />
            </div>
            <div class="book-card-meta">
              <span class="book-slot-pill">${qe(c.slotBadge)}</span>
              <h4 class="book-card-name">${qe(c.cardTitle)}</h4>
              <div class="book-card-role">${qe(c.slotRole)}</div>
            </div>
          </div>
          <p class="book-card-meaning">${qe(c.meaningText)}</p>
        </article>
      `}).join("");let r="";if(e){const a=e.concernResponses&&e.concernResponses.length>0?`
          <section class="book-reading-block">
            <h3>✦ 疑慮回應</h3>
            ${e.concernResponses.map(o=>`
                  <div class="book-concern-qa">
                    <div class="book-concern-q">・${qe(o.concern)}</div>
                    <p>${qe(o.response)}</p>
                  </div>
                `).join("")}
          </section>
        `:"";r=`
      <section class="book-reading-block">
        <h3>✦ 跨牌對照與脈絡整合</h3>
        <p>${qe(e.crossCardComparison)}</p>
        <p class="book-para-top">${qe(e.narrativeSynthesis)}</p>
      </section>
      ${a}
      <section class="book-reading-block">
        <h3>✦ 行動建議與能量彈性</h3>
        <p>${qe(e.actionableAdvice)}</p>
        <div class="book-sub-note">${qe(e.uncertainty.note)}</div>
      </section>
    `}else r=(Qs||[]).map(a=>`
          <section class="book-reading-block">
            <h3>${qe(a.title)}</h3>
            <p>${qe(a.body)}</p>
          </section>
        `).join("");ph.innerHTML=`
    <header class="book-header">
      <div class="book-eyebrow">✦ 星光塔羅帳篷 ✦</div>
      <h2 class="book-title">${qe(i)}</h2>
      ${t}
    </header>

    ${n}

    <div class="book-chapter-heading">各牌位視覺判讀</div>
    <div class="book-cards-list">${s}</div>

    <div class="book-chapter-heading">跨牌整合與指引</div>
    <div class="book-reading-list">${r}</div>

    <div class="book-end-ornament">— ✦ —</div>
  `,fh&&(fh.scrollTop=0),Kn.classList.remove("hidden"),requestAnimationFrame(()=>{Kn.classList.add("active")})}function Fv(){Kn&&(Kn.classList.remove("active"),wn&&clearTimeout(wn),wn=setTimeout(()=>{Kn.classList.add("hidden"),wn=null},320))}uh&&uh.addEventListener("click",()=>{Nv()});mh&&mh.addEventListener("click",()=>{Fv()});let vh=0;async function Ov(i,e,t){const n=++vh;if(!e||e.length===0){bn&&bn.classList.remove("hidden");return}function s(){!ir&&pn&&(pn.scrollTop=pn.scrollHeight)}const r=()=>n===vh&&ae.isActiveRun(t)&&ae.stage===_e.FULL_READING;for(let a=0;a<e.length;a++){if(!r())return;const o=e[a],l=document.createElement("div");l.className="reading-section";const c=document.createElement("h3"),d=document.createElement("p");if(l.appendChild(c),l.appendChild(d),i.appendChild(l),s(),!await oa(c,o.title,{lockBubbleWidth:!1,baseLineMs:300,msPerChar:16,minLineMs:380,maxLineMs:560,overlapRatio:1,paraPauseMs:0,shouldContinue:r,onLineReveal:s})||!r()||!await oa(d,o.body,{lockBubbleWidth:!1,baseLineMs:210,msPerChar:17,minLineMs:400,maxLineMs:720,overlapRatio:.84,paraPauseMs:500,shouldContinue:r,onLineReveal:s})||!r()||a<e.length-1&&(!await Js(t,500)||!r()))return}rs&&rs.classList.remove("thinking"),sr("IDLE",!1),bn&&bn.classList.remove("hidden"),requestAnimationFrame(()=>{s()})}function Bv(i,e,t){return oa(i,e,{lockBubbleWidth:!1,baseLineMs:230,msPerChar:20,minLineMs:430,maxLineMs:800,overlapRatio:.84,paraPauseMs:500,shouldContinue:()=>ae.isActiveRun(t)&&ae.stage===_e.FULL_READING,onLineReveal:()=>{!ir&&pn&&(pn.scrollTop=pn.scrollHeight)}})}async function xh(){const i=ae.runId;Fl(),ir=!1,Qs=[],sa=null,ae.transitionTo(_e.FULL_READING),document.body.classList.add("soraya-contemplating","stage7-black-seed"),Pl.classList.add("hidden"),bn&&bn.classList.add("hidden"),en.classList.add("from-black-hidden"),en.classList.remove("hidden"),rs&&rs.classList.add("thinking"),xt.setActive(!0),xt.resize(),xt.beginSpotlightFromBlackContemplation(),xt.update(1e-4,performance.now()),wv.textContent=tt?tt.name:"",Nr.innerHTML="",pn&&(pn.scrollTop=0);const e=cs&&ra===i?cs:Il()||cd({drawBrief:An,crystallizedQuestion:Yt,spread:tt,drawnItems:st.drawnItems});if(!await Js(i,340)||ae.stage!==_e.FULL_READING||(document.body.classList.remove("stage7-black-seed"),en.offsetWidth,en.classList.remove("from-black-hidden"),!await Js(i,520)||ae.stage!==_e.FULL_READING))return;const s=document.createElement("div");s.className="chat-bubble assistant reading-preface-bubble",Nr.appendChild(s);const r=V_(st.drawnItems.length);if(!await Bv(s,r,i)||!ae.isActiveRun(i)||ae.stage!==_e.FULL_READING)return;const o=Ld(Nr,()=>{!ir&&pn&&(pn.scrollTop=pn.scrollHeight)});let l=null;try{const[u,h]=await Promise.all([e,Js(i,700)]);if(!h||!ae.isActiveRun(i)||ae.stage!==_e.FULL_READING){o!=null&&o.parentNode&&o.parentNode.removeChild(o);return}l=u}catch(u){if(!ae.isActiveRun(i)||ae.stage!==_e.FULL_READING){o!=null&&o.parentNode&&o.parentNode.removeChild(o);return}console.error("Reading API failed:",u),l={sections:[{title:"✦ 連線稍有中斷",body:"剛才帳篷外的風聲稍微干擾了思緒，你仍可先查看「詳細結果」裡的單張牌義，或再占一次。"}]}}if(sa=l.readingResult||null,Qs=l.sections||[],!await Id(o,i)||!ae.isActiveRun(i)||ae.stage!==_e.FULL_READING)return;document.body.classList.remove("soraya-contemplating"),xt.awakenToFullBrightness("SPEAKING"),rs&&rs.classList.remove("thinking");const d=document.createElement("div");d.className="reading-sections-flow",Nr.appendChild(d),Ov(d,Qs,i)}function zv(){const i=ae.runId;if(Dl(),!Vn){xh();return}Vn.classList.add("active"),ae.setTimeout(()=>{ae.isActiveRun(i)&&(xh(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{!ae.isActiveRun(i)||!Vn||(Vn.classList.add("instant-release"),Vn.classList.remove("active"),ae.setTimeout(()=>{Vn&&Vn.classList.remove("instant-release")},60))})}))},740)}Av.addEventListener("click",()=>{Nl({playGreeting:!0})});function kv(){if(!tt)return;const i=tt.slots.length,e=st.drawnItems.length,t=ge.mode,n=t==="FANNED"||t==="FANNING";if(ss.classList.toggle("hidden",!n),!!n){if(i>=6){if(e>=i){ss.innerHTML=`<span class="slot-pill done">✓ 全 ${i} 張牌位已選齊</span>`;return}ss.innerHTML=tt.slots.map((s,r)=>r<e?`<span class="slot-pill done">✓${r+1}</span>`:r===e&&t==="FANNED"?`<span class="slot-pill current">${r+1}. ${s.label}</span>`:`<span class="slot-pill">${r+1}</span>`).join("");return}ss.innerHTML=tt.slots.map((s,r)=>{let a="slot-pill",o=`${r+1}.`;return r<e?(a+=" done",o="✓ "):r===e&&t==="FANNED"&&(a+=" current"),`<span class="${a}">${o}${s.label}</span>`}).join("")}}function Ln(){const i=ge.mode,e=tt?tt.slots.length:3,t=st.drawnItems.length;if(tt&&(ov.textContent=`${tt.name} · 共 ${e} 張`),Yt?(no.textContent=`「${Yt}」`,no.classList.remove("hidden")):no.classList.add("hidden"),kv(),Hn.style.display="",cn.style.display="",i==="STACKED")xn.textContent=`${tt?tt.desc:""} · 輕觸牌堆開始洗牌`,Hn.textContent="重新提問",cn.textContent="✦ 開始洗牌",ci.opacity=ae.stage===_e.MEDITATE?0:.2;else if(i==="SHUFFLING")xn.textContent="一面默想問題，一面隨心撥洗牌組",Hn.textContent="重新提問",cn.textContent="✦ 收牌展開",ci.opacity=.24;else if(i==="GATHERING"||i==="STACK_PAUSE")xn.textContent="正在收攏牌組…",Hn.style.display="none",cn.style.display="none",ci.opacity=.14;else if(i==="FANNING")xn.textContent="正在展開牌列…",Hn.style.display="none",cn.style.display="none",ci.opacity=.08,Cd();else if(i==="FANNED")if(ci.opacity=t>=e?0:.08,cn.style.display="none",t>=e)Hn.style.display="none",xn.textContent="牌陣已選齊";else{Hn.textContent="重新洗牌";const n=tt.slots[t];xn.textContent=`第 ${t+1} 張「${n.label}」— 按住牌往上拉出，亮框後放開選取`}else if(i==="REVEAL")if(ci.opacity=0,Hn.style.display="none",st.stage==="COMPLETE"&&!xs?(cn.style.display="",cn.textContent="✦ 開始解讀"):cn.style.display="none",st.stage==="INTRO_DIM")xn.textContent="牌陣已就位，即將揭曉牌面…";else if(st.stage==="SEQUENTIAL_FLIP"){const n=st.currentRevealIdx,s=tt.slots[Math.min(n,e-1)];xn.textContent=`第 ${n+1} 張「${s.label}」`}else st.stage==="COMPLETE"&&(xn.textContent="牌面已全數揭曉")}function Ol(i,e=""){if(ae.nextRun(),Dl(),Fl(),Pl.classList.add("hidden"),en.classList.add("hidden"),bn&&bn.classList.add("hidden"),xt.setActive(!1),tt=i||w_(),e&&typeof e=="object")An=e,Yt=e.coreQuestion||"";else{const t=typeof e=="string"?e:"";An=As(tt.id,t),Yt=An.coreQuestion||t}xs=!1,nl(),ma.classList.remove("active"),hi=0,Wt="NONE",Wn=0,Sn.visible=!0,qn.visible=!0,Vt.visible=!1,un.visible=!1,ge.restoreAllDrawnCards(),ge.canDrawCards=!0,st.resetWithSpread(tt),_a(),ge.initNeatStack(),ae.transitionTo(_e.MEDITATE),ci.opacity=0,Pv(Yt),Ln()}function Hv(){ae.transitionTo(_e.SHUFFLE),ge.mode==="STACKED"&&ge.scatterDeck(),Ln()}function Gv(){wt!=="INACTIVE"&&Ul(),ae.transitionTo(_e.DRAW),ge.gatherAndFan(),Ln()}function Vv(){ae.transitionTo(_e.SINGLE_REVEAL),Il(),st.beginSpotlightIntro()}ge.onModeChange=i=>{i==="SHUFFLING"&&ae.stage===_e.MEDITATE?ae.transitionTo(_e.SHUFFLE):(i==="FANNING"||i==="FANNED")&&ae.stage===_e.SHUFFLE&&ae.transitionTo(_e.DRAW),Ln()};ge.onPreselectChange=null;ge.onCardDraw=i=>{st.addDrawnCard(i),st.drawnItems.length>=tt.slots.length&&(ge.lockCardInteraction(),un.visible=!1,Il(),Wt="WAIT_CARD_EXIT",Wn=0),Ln()};const ks=document.getElementById("loading-curtain"),Or=document.getElementById("loading-bar-fill"),Br=document.getElementById("loading-status-label");tt=tn[0];st.resetWithSpread(tt);ge.initNeatStack();_n.render(Ct,hn);Nl({playGreeting:!1,keepLoadingStage:!0});(async function(){const e=performance.now();let t=0,n=5,s=!1;function r(){const h=t+(s?1:0),p=n+1,g=Math.min(100,Math.round(h/p*100));Or&&(Or.style.width=`${g}%`),Br&&(Br.textContent=`✦ 點亮燭火中 · ${g}%`)}xt.onProgress((h,p)=>{t=h,n=p,r()});const a=xt.whenReady(),o=dv().then(()=>{s=!0,r()}),l=Promise.all([iv,sv,rv,av].map(h=>new Promise(p=>{const g=new Image;g.onload=p,g.onerror=p,g.src=h}))),c=new Promise(h=>setTimeout(h,2300)),d=new Promise(h=>setTimeout(h,7e3));await Promise.race([Promise.all([a,o,l,c]),d]),xt.resize(),xt.update(.016,performance.now()),Or&&(Or.style.width="100%"),Br&&(Br.textContent="✦ 燭火已暖，請入座");const u=performance.now()-e;u<2300&&await new Promise(h=>setTimeout(h,2300-u)),ae.transitionTo(_e.CLARIFY),ks&&(ks.classList.add("fade-out"),setTimeout(()=>{ks.parentNode&&ks.parentNode.removeChild(ks)},1050)),ae.setTimeout(()=>{Dd()},380)})();Xt.addEventListener("pointerdown",i=>{if(!ae.isTableScene()||i.pointerType==="mouse"&&i.button!==0)return;i.preventDefault();const e=ia(i.clientX,i.clientY);if(e){if(ae.stage===_e.MEDITATE){if(wt==="DISSIPATING")return;Math.abs(e.x)<=Pn*1.85&&Math.abs(e.z)<=Ut*1.45&&(Ii=i.pointerId,Xt.setPointerCapture(i.pointerId),wt="HOLDING",Di=0,Ui.x=i.clientX/Math.max(1,window.innerWidth),Ui.y=i.clientY/Math.max(1,window.innerHeight),Zn&&Zn.classList.add("is-holding","prompt-faded"));return}if(ae.stage===_e.SINGLE_REVEAL||ge.mode==="REVEAL"){!xs&&(st.stage==="SEQUENTIAL_FLIP"||st.stage==="COMPLETE")&&st.handleTap(e.x,e.z);return}ge.mode==="FANNED"&&(!ge.canDrawCards||Wt!=="NONE")||(Xt.setPointerCapture(i.pointerId),ge.onPointerDown(i.pointerId,e.x,e.z,i.pointerType),ge.mode!=="FANNED"&&Ln())}});Xt.addEventListener("pointermove",i=>{if(!ae.isTableScene())return;if(ae.stage===_e.MEDITATE){i.pointerId===Ii&&(i.preventDefault(),Ui.x=i.clientX/Math.max(1,window.innerWidth),Ui.y=i.clientY/Math.max(1,window.innerHeight));return}const e=ia(i.clientX,i.clientY);i.pointerType==="mouse"&&ge.mode==="FANNED"&&ge.canDrawCards&&Wt==="NONE"&&e&&ge.setHoverPoint(e.x,e.z),ge.pointers.has(i.pointerId)&&(i.preventDefault(),e&&ge.onPointerMove(i.pointerId,e.x,e.z))});Xt.addEventListener("pointerleave",()=>{ge.clearHoverPoint()});function Ud(i){if(ae.stage===_e.MEDITATE){i.pointerId===Ii&&(Ii=null,Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId),wt==="HOLDING"&&(wt="RELEASE_COUNTDOWN",Di=0));return}if(!ge.pointers.has(i.pointerId)){Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId);return}ge.onPointerUp(i.pointerId),Xt.hasPointerCapture(i.pointerId)&&Xt.releasePointerCapture(i.pointerId),ge.mode!=="FANNED"&&Ln()}window.addEventListener("blur",()=>{ae.stage===_e.MEDITATE&&wt==="HOLDING"&&(Ii=null,wt="RELEASE_COUNTDOWN",Di=0)});Xt.addEventListener("pointerup",Ud);Xt.addEventListener("pointercancel",Ud);window.addEventListener("contextmenu",i=>{ae.isTableScene()&&i.preventDefault()});document.addEventListener("gesturestart",i=>i.preventDefault());Hn.addEventListener("click",()=>{if(ae.stage===_e.SHUFFLE)Nl({playGreeting:!0});else if(ae.stage===_e.DRAW&&ge.mode==="FANNED"){if(!ge.canDrawCards||Wt!=="NONE")return;ma.classList.remove("active"),hi=0,Wt="NONE",Wn=0,un.visible=!1,ge.restoreAllDrawnCards(),ge.canDrawCards=!0,st.resetWithSpread(tt),ae.transitionTo(_e.SHUFFLE),ge.gatherToStack(!1),xn.textContent="重新收牌並打散…",ae.setTimeout(()=>{ae.stage===_e.SHUFFLE&&ge.scatterDeck()},520)}});cn.addEventListener("click",()=>{ae.stage===_e.SHUFFLE?ge.mode==="STACKED"?ge.scatterDeck():ge.mode==="SHUFFLING"&&Gv():(ae.stage===_e.SINGLE_REVEAL||ge.mode==="REVEAL")&&st.stage==="COMPLETE"&&!xs&&(xs=!0,st.closeInspect(),cn.style.display="none",zv())});const es=new ft,Hs=new ft,ao=new je().makeScale(0,0,0);let Mh=performance.now();function Nd(i){requestAnimationFrame(Nd);const e=(i-Mh)/1e3;if(Mh=i,ae.isSanctuaryScene()){xt.update(e,i);return}ge.step(e),st.update(e,i);const t=ge.activeCount,n=Math.min(e,.05);if(wt!=="INACTIVE"&&(wt==="WAITING_HOLD"?(It=Math.max(0,It-n*2),Fr(n)):wt==="HOLDING"?(It+=(1-It)*Math.min(1,n*2.2),Fr(n)):wt==="RELEASE_COUNTDOWN"?(Di+=n,It+=(.84-It)*Math.min(1,n*1.4),Fr(n),Di>=1&&(wt="DISSIPATING",er=0,Zn&&Zn.classList.add("dissipating"))):wt==="DISSIPATING"&&(er+=n,It=Math.max(0,It-n*1.9),Fr(n),!qr&&er>=.36&&(qr=!0,Hv()),qr&&It<=.005&&Ul())),Wt==="WAIT_CARD_EXIT"?st.areAllDrawnCardsCollected()&&(Wn+=n,Wn>=.08&&(Cv(),Wt="DISMISS_DECK",Wn=0,hi=.001,Ln())):Wt==="DISMISS_DECK"?($s+=n,hi=Math.min(1,$s/Math.max(.2,Pd)),hi>=1&&(Sn.visible=!1,qn.visible=!1,Vt.visible=!1,Wt="PRE_REVEAL_PAUSE",Wn=0)):Wt==="PRE_REVEAL_PAUSE"&&(Wn+=n,Wn>=.18&&(Wt="NONE",Vv())),Sn.visible){const a=hi>0;for(let o=0;o<In;o++){const l=ge.cards[o];if(o>=t||l.isDrawn){Sn.setMatrixAt(o,ao),qn.setMatrixAt(o,ao),Vt.visible&&Vt.setMatrixAt(o,ao);continue}let c=l.x,d=l.y,u=l.z,h=l.angle,p=l.tiltX,g=l.tiltZ,_=1;if(a){const y=il[o],S=Math.min(1,$s*8),v=.016+l.rank*.0055;if(d=l.y+(v-l.y)*S,p=0,g=0,_=.3,y){const R=Math.max(0,Math.min(1,($s-y.delay)/Math.max(.1,y.duration))),b=.58*(1-Math.cos(R*Math.PI*.5))+.42*(R*R),A=R*R*(3-2*R),L=y.swayAmp*Math.sin(R*Math.PI*1.15);c=l.x+y.dx*A+L,u=l.z+y.dz*b,h=l.angle+y.spinYaw*A}else u=l.z+hi*(Rl*2.2+Ut+2)}else It>.002&&ge.mode==="STACKED"?d+=It*(.006+.008*(.5-.5*Math.cos(aa*1.48)))*(o/Math.max(1,t)):(ge.mode==="FANNED"||ge.mode==="SHUFFLING")&&(_=.28);es.position.set(c,d,u),es.rotation.set(p,h,g,"YXZ"),es.scale.set(1,_,1),es.updateMatrix(),Sn.setMatrixAt(o,es.matrix),Vt.visible&&Vt.setMatrixAt(o,es.matrix);const m=Math.min(.06,l.y*.28);Hs.position.set(c+m*.6,.0032,u+m),Hs.rotation.set(0,h,0);const f=1+Math.min(.04,l.y*.18);Hs.scale.set(f,1,f),Hs.updateMatrix(),qn.setMatrixAt(o,Hs.matrix)}Sn.instanceMatrix.needsUpdate=!0,qn.instanceMatrix.needsUpdate=!0,Vt.visible&&(Vt.instanceMatrix.needsUpdate=!0)}const s=ge.highlightedCard;if(ge.mode==="FANNED"&&ge.canDrawCards&&Wt==="NONE"&&hi<=0&&s&&!s.isDrawn&&s.borderGlow>.006){un.visible=!0,un.position.set(s.x,s.y+Lt*.28+.001,s.z),un.rotation.set(0,s.angle,0);const a=Math.min(1,s.borderGlow),o=.96+.04*Math.sin(i*.007);un.scale.setScalar(.992+a*.016),Sd.opacity=Math.min(1,a*.98*o)}else un.visible=!1;let r=0;if(ge.mode==="SHUFFLING")for(const a of ge.pointers.values()){const o=Mv(r++);o.group.visible=!0,o.group.position.set(a.x,.045,a.z);const l=ge.params.colliderRadius,c=1+Math.sin(i*.008)*.025;o.ring.scale.set(l*c,1,l*c),o.disc.scale.set(l,1,l);const d=a.pinnedCard!==null;o.dot.scale.setScalar(d?1.35:.85),o.ring.material.opacity=d?.88:.62}for(let a=r;a<Ks.length;a++)Ks[a].group.visible=!1;_n.render(Ct,hn)}requestAnimationFrame(Nd);
