(()=>{function kc(){var gt=(()=>{var Mi=Object.defineProperty,Zi=Object.getOwnPropertyDescriptor,_r=Object.getOwnPropertyNames,oi=Object.prototype.hasOwnProperty,at=(e,t)=>{for(var i in t)Mi(e,i,{get:t[i],enumerable:!0})},Wi=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _r(t))!oi.call(e,a)&&a!==i&&Mi(e,a,{get:()=>t[a],enumerable:!(r=Zi(t,a))||r.enumerable});return e},Ci=e=>Wi(Mi({},"__esModule",{value:!0}),e),gi={};at(gi,{createDiorama:()=>F5,createRecorder:()=>b6,createRenderer:()=>Gy});/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/var Qt=0,Fr=1,Or=2,or=1,zr=2,xr=3,sr=0,Zt=1,ht=2,Rt=0,yr=1,$r=2,$s=3,en=4,os=5,Ma=100,Ae=101,et=102,vi=103,Xi=104,qi=200,nr=201,tn=202,rn=203,an=204,ss=205,Cp=206,Rp=207,Pp=208,Lp=209,Dp=210,Np=211,Up=212,Ip=213,Fp=214,Il=0,Fl=1,Ol=2,ns=3,zl=4,Bl=5,kl=6,Hl=7,Gl=0,Op=1,zp=2,ea=0,Gc=1,Vc=2,Wc=3,on=4,Xc=5,qc=6,jc=7,Yc=300,Ba=301,ls=302,Vl=303,Wl=304,uo=1e3,ta=1001,Xl=1002,Si=1003,Bp=1004,sn=1005,ti=1006,ql=1007,Ji=1008,Ii=1009,Kc=1010,Qc=1011,us=1012,jl=1013,Br=1014,kr=1015,lr=1016,Yl=1017,Kl=1018,ho=1020,Zc=35902,Jc=35899,$c=1021,ed=1022,Mr=1023,Sa=1026,ba=1027,nn=1028,Ql=1029,ka=1030,Zl=1031,Jl=1033,ln=33776,un=33777,hn=33778,cn=33779,$l=35840,eu=35841,tu=35842,iu=35843,ru=36196,au=37492,ou=37496,su=37488,nu=37489,dn=37490,lu=37491,uu=37808,hu=37809,cu=37810,du=37811,fu=37812,pu=37813,mu=37814,gu=37815,vu=37816,_u=37817,xu=37818,yu=37819,Mu=37820,Su=37821,bu=36492,wu=36494,Eu=36495,Tu=36283,Au=36284,fn=36285,Cu=36286,pn=2300,Ru=2301,Pu=2302,td=2303,id=2400,rd=2401,ad=2402,kp=3200,mn=0,Hp=1,wa="",$i="srgb",hs="srgb-linear",gn="linear",It="srgb",Lu=7680,Gp=519,Vp=512,Wp=513,Xp=514,od=515,qp=516,jp=517,sd=518,nd=519,Yp=35044,ld=35048,ud="300 es",Sr=2e3,cs=2001;function Kp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zp(){let e=vn("canvas");return e.style.display="block",e}var hd={},co=null;function cd(...e){let t="THREE."+e.shift();co?co("log",t,...e):console.log(t,...e)}function dd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Je(...e){e=dd(e);let t="THREE."+e.shift();if(co)co("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function rt(...e){e=dd(e);let t="THREE."+e.shift();if(co)co("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function _n(...e){let t=e.join(" ");t in hd||(hd[t]=!0,Je(...e))}function Jp(e,t,i){return new Promise(function(r,a){function o(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(o,i);break;default:r()}}setTimeout(o,i)})}var $p={[Il]:Il,[Ol]:kl,[zl]:zl,[ns]:Bl,[Fl]:Fl,[kl]:Ol,[Hl]:Hl,[Bl]:ns},Ha=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=Math.PI/180,Nu=180/Math.PI;function fo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ri[e&255]+Ri[e>>8&255]+Ri[e>>16&255]+Ri[e>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[i&63|128]+Ri[i>>8&255]+"-"+Ri[i>>16&255]+Ri[i>>24&255]+Ri[r&255]+Ri[r>>8&255]+Ri[r>>16&255]+Ri[r>>24&255]).toLowerCase()}function vt(e,t,i){return Math.max(t,Math.min(i,e))}function em(e,t){return(e%t+t)%t}function Uu(e,t,i){return(1-i)*e+i*t}function tm(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Iu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(e,t){if(t.constructor===Float32Array)return e;let i=Iu(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function rm(e,t){if(t.constructor===Float32Array)return e;let i=Iu(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var fd=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=vt(this.x,t.x,i.x),this.y=vt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=vt(this.x,t,i),this.y=vt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(vt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),o=this.x-t.x,s=this.y-t.y;return this.x=o*r-s*a+t.x,this.y=o*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;var Se=fd,ia=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,o,s){let n=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],c=a[o+0],d=a[o+1],f=a[o+2],g=a[o+3];if(h!==g||n!==c||l!==d||u!==f){let v=n*c+l*d+u*f+h*g;v<0&&(c=-c,d=-d,f=-f,g=-g,v=-v);let m=1-s;if(v<.9995){let p=Math.acos(v),x=Math.sin(p);m=Math.sin(m*p)/x,s=Math.sin(s*p)/x,n=n*m+c*s,l=l*m+d*s,u=u*m+f*s,h=h*m+g*s}else{n=n*m+c*s,l=l*m+d*s,u=u*m+f*s,h=h*m+g*s;let p=1/Math.sqrt(n*n+l*l+u*u+h*h);n*=p,l*=p,u*=p,h*=p}}e[t]=n,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,o){let s=i[r],n=i[r+1],l=i[r+2],u=i[r+3],h=a[o],c=a[o+1],d=a[o+2],f=a[o+3];return e[t]=s*f+u*h+n*d-l*c,e[t+1]=n*f+u*c+l*h-s*d,e[t+2]=l*f+u*d+s*c-n*h,e[t+3]=u*f-s*h-n*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,o=e._order,s=Math.cos,n=Math.sin,l=s(i/2),u=s(r/2),h=s(a/2),c=n(i/2),d=n(r/2),f=n(a/2);switch(o){case"XYZ":this._x=c*u*h+l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h-c*d*f;break;case"YXZ":this._x=c*u*h+l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h+c*d*f;break;case"ZXY":this._x=c*u*h-l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h-c*d*f;break;case"ZYX":this._x=c*u*h-l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h+c*d*f;break;case"YZX":this._x=c*u*h+l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h-c*d*f;break;case"XZY":this._x=c*u*h-l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h+c*d*f;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],o=t[1],s=t[5],n=t[9],l=t[2],u=t[6],h=t[10],c=i+s+h;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-n)*d,this._y=(a-l)*d,this._z=(o-r)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(u-n)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(a+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(a-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(n+u)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(o-r)/d,this._x=(a+l)/d,this._y=(n+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,o=e._w,s=t._x,n=t._y,l=t._z,u=t._w;return this._x=i*u+o*s+r*l-a*n,this._y=r*u+o*n+a*s-i*l,this._z=a*u+o*l+i*n-r*s,this._w=o*u-i*s-r*n-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,o=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,o=-o,s=-s);let n=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);n=Math.sin(n*l)/u,t=Math.sin(t*l)/u,this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+o*t,this._onChangeCallback()}else this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pd=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(md.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,o=t.elements;return this.x=o[0]*i+o[3]*r+o[6]*a,this.y=o[1]*i+o[4]*r+o[7]*a,this.z=o[2]*i+o[5]*r+o[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,o=t.elements,s=1/(o[3]*i+o[7]*r+o[11]*a+o[15]);return this.x=(o[0]*i+o[4]*r+o[8]*a+o[12])*s,this.y=(o[1]*i+o[5]*r+o[9]*a+o[13])*s,this.z=(o[2]*i+o[6]*r+o[10]*a+o[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,o=t.x,s=t.y,n=t.z,l=t.w,u=2*(s*a-n*r),h=2*(n*i-o*a),c=2*(o*r-s*i);return this.x=i+l*u+s*c-n*h,this.y=r+l*h+n*u-o*c,this.z=a+l*c+o*h-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a,this.y=o[1]*i+o[5]*r+o[9]*a,this.z=o[2]*i+o[6]*r+o[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=vt(this.x,t.x,i.x),this.y=vt(this.y,t.y,i.y),this.z=vt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=vt(this.x,t,i),this.y=vt(this.y,t,i),this.z=vt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,o=t.z,s=i.x,n=i.y,l=i.z;return this.x=a*l-o*n,this.y=o*s-r*l,this.z=r*n-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Fu.copy(this).projectOnVector(t),this.sub(Fu)}reflect(t){return this.sub(Fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(vt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;var O=pd,Fu=new O,md=new ia,gd=class{constructor(t,i,r,a,o,s,n,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,o,s,n,l,u)}set(t,i,r,a,o,s,n,l,u){let h=this.elements;return h[0]=t,h[1]=a,h[2]=n,h[3]=i,h[4]=o,h[5]=l,h[6]=r,h[7]=s,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,o=this.elements,s=r[0],n=r[3],l=r[6],u=r[1],h=r[4],c=r[7],d=r[2],f=r[5],g=r[8],v=a[0],m=a[3],p=a[6],x=a[1],b=a[4],y=a[7],w=a[2],A=a[5],M=a[8];return o[0]=s*v+n*x+l*w,o[3]=s*m+n*b+l*A,o[6]=s*p+n*y+l*M,o[1]=u*v+h*x+c*w,o[4]=u*m+h*b+c*A,o[7]=u*p+h*y+c*M,o[2]=d*v+f*x+g*w,o[5]=d*m+f*b+g*A,o[8]=d*p+f*y+g*M,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],o=t[3],s=t[4],n=t[5],l=t[6],u=t[7],h=t[8];return i*s*h-i*n*u-r*o*h+r*n*l+a*o*u-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],o=t[3],s=t[4],n=t[5],l=t[6],u=t[7],h=t[8],c=h*s-n*u,d=n*l-h*o,f=u*o-s*l,g=i*c+r*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=c*v,t[1]=(a*u-h*r)*v,t[2]=(n*r-a*s)*v,t[3]=d*v,t[4]=(h*i-a*l)*v,t[5]=(a*o-n*i)*v,t[6]=f*v,t[7]=(r*l-u*i)*v,t[8]=(s*i-r*o)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,o,s,n){let l=Math.cos(o),u=Math.sin(o);return this.set(r*l,r*u,-r*(l*s+u*n)+s+t,-a*u,a*l,-a*(-u*s+l*n)+n+i,0,0,1),this}scale(t,i){return _n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ou.makeScale(t,i)),this}rotate(t){return _n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ou.makeRotation(-t)),this}translate(t,i){return _n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ou.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var lt=gd,Ou=new lt,vd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let e={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(a,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===It&&(a.r=ra(a.r),a.g=ra(a.g),a.b=ra(a.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===It&&(a.r=po(a.r),a.g=po(a.g),a.b=po(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===wa?gn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hs]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$i},outputColorSpaceConfig:{drawingBufferColorSpace:$i}},[$i]:{primaries:t,whitePoint:r,transfer:It,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$i}}}),e}var St=am();function ra(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function po(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var mo,om=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mo===void 0&&(mo=vn("canvas")),mo.width=e.width,mo.height=e.height;let r=mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=ra(a[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ra(t[i]/255)*255):t[i]=ra(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,zu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,s=r.length;o<s;o++)r[o].isDataTexture?a.push(Bu(r[o].image)):a.push(Bu(r[o]))}else a=Bu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Bu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?om.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var nm=0,ku=new O,er=class Nl extends Ha{constructor(t=Nl.DEFAULT_IMAGE,i=Nl.DEFAULT_MAPPING,r=ta,a=ta,o=ti,s=Ji,n=Mr,l=Ii,u=Nl.DEFAULT_ANISOTROPY,h=wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=fo(),this.name="",this.source=new zu(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=n,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Je(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Je(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case ta:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case ta:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=Yc,er.DEFAULT_ANISOTROPY=1;var xd=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,o=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*o,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*o,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*o,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,o,s=t.elements,n=s[0],l=s[4],u=s[8],h=s[1],c=s[5],d=s[9],f=s[2],g=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(u-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(n+c+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(n+1)/2,x=(c+1)/2,b=(v+1)/2,y=(l+h)/4,w=(u+f)/4,A=(d+g)/4;return p>x&&p>b?p<.01?(r=0,a=.707106781,o=.707106781):(r=Math.sqrt(p),a=y/r,o=w/r):x>b?x<.01?(r=.707106781,a=0,o=.707106781):(a=Math.sqrt(x),r=y/a,o=A/a):b<.01?(r=.707106781,a=.707106781,o=0):(o=Math.sqrt(b),r=w/o,a=A/o),this.set(r,a,o,i),this}let m=Math.sqrt((g-d)*(g-d)+(u-f)*(u-f)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(u-f)/m,this.z=(h-l)/m,this.w=Math.acos((n+c+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=vt(this.x,t.x,i.x),this.y=vt(this.y,t.y,i.y),this.z=vt(this.z,t.z,i.z),this.w=vt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=vt(this.x,t,i),this.y=vt(this.y,t,i),this.z=vt(this.z,t,i),this.w=vt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xd.prototype.isVector4=!0;var Ft=xd,lm=class extends Ha{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new er({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zu(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class extends lm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yd=class extends er{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hu=class extends er{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Md=class lp{constructor(t,i,r,a,o,s,n,l,u,h,c,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,o,s,n,l,u,h,c,d,f,g,v,m)}set(t,i,r,a,o,s,n,l,u,h,c,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=o,p[5]=s,p[9]=n,p[13]=l,p[2]=u,p[6]=h,p[10]=c,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lp().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/go.setFromMatrixColumn(t,0).length(),o=1/go.setFromMatrixColumn(t,1).length(),s=1/go.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*o,i[5]=r[5]*o,i[6]=r[6]*o,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,o=t.z,s=Math.cos(r),n=Math.sin(r),l=Math.cos(a),u=Math.sin(a),h=Math.cos(o),c=Math.sin(o);if(t.order==="XYZ"){let d=s*h,f=s*c,g=n*h,v=n*c;i[0]=l*h,i[4]=-l*c,i[8]=u,i[1]=f+g*u,i[5]=d-v*u,i[9]=-n*l,i[2]=v-d*u,i[6]=g+f*u,i[10]=s*l}else if(t.order==="YXZ"){let d=l*h,f=l*c,g=u*h,v=u*c;i[0]=d+v*n,i[4]=g*n-f,i[8]=s*u,i[1]=s*c,i[5]=s*h,i[9]=-n,i[2]=f*n-g,i[6]=v+d*n,i[10]=s*l}else if(t.order==="ZXY"){let d=l*h,f=l*c,g=u*h,v=u*c;i[0]=d-v*n,i[4]=-s*c,i[8]=g+f*n,i[1]=f+g*n,i[5]=s*h,i[9]=v-d*n,i[2]=-s*u,i[6]=n,i[10]=s*l}else if(t.order==="ZYX"){let d=s*h,f=s*c,g=n*h,v=n*c;i[0]=l*h,i[4]=g*u-f,i[8]=d*u+v,i[1]=l*c,i[5]=v*u+d,i[9]=f*u-g,i[2]=-u,i[6]=n*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*u,g=n*l,v=n*u;i[0]=l*h,i[4]=v-d*c,i[8]=g*c+f,i[1]=c,i[5]=s*h,i[9]=-n*h,i[2]=-u*h,i[6]=f*c+g,i[10]=d-v*c}else if(t.order==="XZY"){let d=s*l,f=s*u,g=n*l,v=n*u;i[0]=l*h,i[4]=-c,i[8]=u*h,i[1]=d*c+v,i[5]=s*h,i[9]=f*c-g,i[2]=g*c-f,i[6]=n*h,i[10]=v*c+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,hm)}lookAt(t,i,r){let a=this.elements;return tr.subVectors(t,i),tr.lengthSq()===0&&(tr.z=1),tr.normalize(),Ea.crossVectors(r,tr),Ea.lengthSq()===0&&(Math.abs(r.z)===1?tr.x+=1e-4:tr.z+=1e-4,tr.normalize(),Ea.crossVectors(r,tr)),Ea.normalize(),xn.crossVectors(tr,Ea),a[0]=Ea.x,a[4]=xn.x,a[8]=tr.x,a[1]=Ea.y,a[5]=xn.y,a[9]=tr.y,a[2]=Ea.z,a[6]=xn.z,a[10]=tr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,o=this.elements,s=r[0],n=r[4],l=r[8],u=r[12],h=r[1],c=r[5],d=r[9],f=r[13],g=r[2],v=r[6],m=r[10],p=r[14],x=r[3],b=r[7],y=r[11],w=r[15],A=a[0],M=a[4],E=a[8],R=a[12],N=a[1],P=a[5],I=a[9],z=a[13],D=a[2],B=a[6],K=a[10],G=a[14],te=a[3],Y=a[7],W=a[11],ee=a[15];return o[0]=s*A+n*N+l*D+u*te,o[4]=s*M+n*P+l*B+u*Y,o[8]=s*E+n*I+l*K+u*W,o[12]=s*R+n*z+l*G+u*ee,o[1]=h*A+c*N+d*D+f*te,o[5]=h*M+c*P+d*B+f*Y,o[9]=h*E+c*I+d*K+f*W,o[13]=h*R+c*z+d*G+f*ee,o[2]=g*A+v*N+m*D+p*te,o[6]=g*M+v*P+m*B+p*Y,o[10]=g*E+v*I+m*K+p*W,o[14]=g*R+v*z+m*G+p*ee,o[3]=x*A+b*N+y*D+w*te,o[7]=x*M+b*P+y*B+w*Y,o[11]=x*E+b*I+y*K+w*W,o[15]=x*R+b*z+y*G+w*ee,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],o=t[12],s=t[1],n=t[5],l=t[9],u=t[13],h=t[2],c=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15],x=l*f-u*d,b=n*f-u*c,y=n*d-l*c,w=s*f-u*h,A=s*d-l*h,M=s*c-n*h;return i*(v*x-m*b+p*y)-r*(g*x-m*w+p*A)+a*(g*b-v*w+p*M)-o*(g*y-v*A+m*M)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],o=t[1],s=t[5],n=t[9],l=t[2],u=t[6],h=t[10];return i*(s*h-n*u)-r*(o*h-n*l)+a*(o*u-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],o=t[3],s=t[4],n=t[5],l=t[6],u=t[7],h=t[8],c=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=i*n-r*s,b=i*l-a*s,y=i*u-o*s,w=r*l-a*n,A=r*u-o*n,M=a*u-o*l,E=h*v-c*g,R=h*m-d*g,N=h*p-f*g,P=c*m-d*v,I=c*p-f*v,z=d*p-f*m,D=x*z-b*I+y*P+w*N-A*R+M*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(n*z-l*I+u*P)*B,t[1]=(a*I-r*z-o*P)*B,t[2]=(v*M-m*A+p*w)*B,t[3]=(d*A-c*M-f*w)*B,t[4]=(l*N-s*z-u*R)*B,t[5]=(i*z-a*N+o*R)*B,t[6]=(m*y-g*M-p*b)*B,t[7]=(h*M-d*y+f*b)*B,t[8]=(s*I-n*N+u*E)*B,t[9]=(r*N-i*I-o*E)*B,t[10]=(g*A-v*y+p*x)*B,t[11]=(c*y-h*A-f*x)*B,t[12]=(n*R-s*P-l*E)*B,t[13]=(i*P-r*R+a*E)*B,t[14]=(v*b-g*w-m*x)*B,t[15]=(h*w-c*b+d*x)*B,this}scale(t){let i=this.elements,r=t.x,a=t.y,o=t.z;return i[0]*=r,i[4]*=a,i[8]*=o,i[1]*=r,i[5]*=a,i[9]*=o,i[2]*=r,i[6]*=a,i[10]*=o,i[3]*=r,i[7]*=a,i[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),o=1-r,s=t.x,n=t.y,l=t.z,u=o*s,h=o*n;return this.set(u*s+r,u*n-a*l,u*l+a*n,0,u*n+a*l,h*n+r,h*l-a*s,0,u*l-a*n,h*l+a*s,o*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,o,s){return this.set(1,r,o,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,o=i._x,s=i._y,n=i._z,l=i._w,u=o+o,h=s+s,c=n+n,d=o*u,f=o*h,g=o*c,v=s*h,m=s*c,p=n*c,x=l*u,b=l*h,y=l*c,w=r.x,A=r.y,M=r.z;return a[0]=(1-(v+p))*w,a[1]=(f+y)*w,a[2]=(g-b)*w,a[3]=0,a[4]=(f-y)*A,a[5]=(1-(d+p))*A,a[6]=(m+x)*A,a[7]=0,a[8]=(g+b)*M,a[9]=(m-x)*M,a[10]=(1-(d+v))*M,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let o=this.determinantAffine();if(o===0)return r.set(1,1,1),i.identity(),this;let s=go.set(a[0],a[1],a[2]).length(),n=go.set(a[4],a[5],a[6]).length(),l=go.set(a[8],a[9],a[10]).length();o<0&&(s=-s),br.copy(this);let u=1/s,h=1/n,c=1/l;return br.elements[0]*=u,br.elements[1]*=u,br.elements[2]*=u,br.elements[4]*=h,br.elements[5]*=h,br.elements[6]*=h,br.elements[8]*=c,br.elements[9]*=c,br.elements[10]*=c,i.setFromRotationMatrix(br),r.x=s,r.y=n,r.z=l,this}makePerspective(t,i,r,a,o,s,n=Sr,l=!1){let u=this.elements,h=2*o/(i-t),c=2*o/(r-a),d=(i+t)/(i-t),f=(r+a)/(r-a),g,v;if(l)g=o/(s-o),v=s*o/(s-o);else if(n===Sr)g=-(s+o)/(s-o),v=-2*s*o/(s-o);else if(n===cs)g=-s/(s-o),v=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,i,r,a,o,s,n=Sr,l=!1){let u=this.elements,h=2/(i-t),c=2/(r-a),d=-(i+t)/(i-t),f=-(r+a)/(r-a),g,v;if(l)g=1/(s-o),v=s/(s-o);else if(n===Sr)g=-2/(s-o),v=-(s+o)/(s-o);else if(n===cs)g=-1/(s-o),v=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Md.prototype.isMatrix4=!0;var ft=Md,go=new O,br=new ft,um=new O(0,0,0),hm=new O(1,1,1),Ea=new O,xn=new O,tr=new O,Sd=new ft,bd=new ia,Hr=class up{constructor(t=0,i=0,r=0,a=up.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,o=a[0],s=a[4],n=a[8],l=a[1],u=a[5],h=a[9],c=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(vt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(n,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(n,f));break;case"XZY":this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(n,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hr.DEFAULT_ORDER="XYZ";var wd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,Ed=new O,vo=new ia,aa=new ft,yn=new O,ds=new O,dm=new O,fm=new ia,Td=new O(1,0,0),Ad=new O(0,1,0),Cd=new O(0,0,1),Rd={type:"added"},pm={type:"removed"},_o={type:"childadded",child:null},Gu={type:"childremoved",child:null},Fi=class Ul extends Ha{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ul.DEFAULT_UP.clone();let t=new O,i=new Hr,r=new ia,a=new O(1,1,1);function o(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ft},normalMatrix:{value:new lt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ul.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ul.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return vo.setFromAxisAngle(t,i),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,i){return vo.setFromAxisAngle(t,i),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,i){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?yn.copy(t):yn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(ds,yn,this.up):aa.lookAt(yn,ds,this.up),this.quaternion.setFromRotationMatrix(aa),a&&(aa.extractRotation(a.matrixWorld),vo.setFromRotationMatrix(aa),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),_o.child=t,this.dispatchEvent(_o),_o.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(pm),Gu.child=t,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),_o.child=t,this.dispatchEvent(_o),_o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let o=this.children[r].getObjectByProperty(t,i);if(o!==void 0)return o}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let o=0,s=a.length;o<s;o++)a[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*r-o[8]*a,o[13]+=r-o[1]*i-o[5]*r-o[9]*a,o[14]+=a-o[2]*i-o[6]*r-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let o=this.children;for(let s=0,n=o.length;s<n;s++)o[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(n=>({...n})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];o(t.shapes,c)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,u=this.material.length;l<u;l++)n.push(o(t.materials,this.material[l]));a.material=n}else a.material=o(t.materials,this.material);if(this.children.length>0){a.children=[];for(let n=0;n<this.children.length;n++)a.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];a.animations.push(o(t.animations,l))}}if(i){let n=s(t.geometries),l=s(t.materials),u=s(t.textures),h=s(t.images),c=s(t.shapes),d=s(t.skeletons),f=s(t.animations),g=s(t.nodes);n.length>0&&(r.geometries=n),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),h.length>0&&(r.images=h),c.length>0&&(r.shapes=c),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(n){let l=[];for(let u in n){let h=n[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fi.DEFAULT_UP=new O(0,1,0),Fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,Fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Vu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,o=null,s=this._targetRay,n=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],c=u.position.distanceTo(h.position),d=.02,f=.005;l.inputState.pinching&&c>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else n!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return s!==null&&(s.visible=r!==null),n!==null&&(n.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ta={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Wu(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<.16666666666666666?e+(t-e)*6*i:i<.5?t:i<.6666666666666666?e+(t-e)*6*(.6666666666666666-i):e}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=em(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=Wu(o,a,e+1/3),this.g=Wu(o,a,e),this.b=Wu(o,a,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=$i){function i(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=r[1],s=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$i){let i=Pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$i){return St.workingToColorSpace(Pi.copy(this),e),Math.round(vt(Pi.r*255,0,255))*65536+Math.round(vt(Pi.g*255,0,255))*256+Math.round(vt(Pi.b*255,0,255))}getHexString(e=$i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Pi.copy(this),t);let i=Pi.r,r=Pi.g,a=Pi.b,o=Math.max(i,r,a),s=Math.min(i,r,a),n,l,u=(s+o)/2;if(s===o)n=0,l=0;else{let h=o-s;switch(l=u<=.5?h/(o+s):h/(2-o-s),o){case i:n=(r-a)/h+(r<a?6:0);break;case r:n=(a-i)/h+2;break;case a:n=(i-r)/h+4;break}n/=6}return e.h=n,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Pi.copy(this),t),e.r=Pi.r,e.g=Pi.g,e.b=Pi.b,e}getStyle(e=$i){St.workingToColorSpace(Pi.copy(this),e);let t=Pi.r,i=Pi.g,r=Pi.b;return e!==$i?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ta),this.setHSL(Ta.h+e,Ta.s+t,Ta.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ta),e.getHSL(Mn);let i=Uu(Ta.h,Mn.h,t),r=Uu(Ta.s,Mn.s,t),a=Uu(Ta.l,Mn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new ct;ct.NAMES=Pd;var Sn=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hr,this.environmentIntensity=1,this.environmentRotation=new Hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wr=new O,oa=new O,Xu=new O,sa=new O,xo=new O,yo=new O,Ld=new O,qu=new O,ju=new O,Yu=new O,Ku=new Ft,Qu=new Ft,Zu=new Ft,Mo=class rs{constructor(t=new O,i=new O,r=new O){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),wr.subVectors(t,i),a.cross(wr);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(t,i,r,a,o){wr.subVectors(a,i),oa.subVectors(r,i),Xu.subVectors(t,i);let s=wr.dot(wr),n=wr.dot(oa),l=wr.dot(Xu),u=oa.dot(oa),h=oa.dot(Xu),c=s*u-n*n;if(c===0)return o.set(0,0,0),null;let d=1/c,f=(u*l-n*h)*d,g=(s*h-n*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,i,r,a,o,s,n,l){return this.getBarycoord(t,i,r,a,sa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,sa.x),l.addScaledVector(s,sa.y),l.addScaledVector(n,sa.z),l)}static getInterpolatedAttribute(t,i,r,a,o,s){return Ku.setScalar(0),Qu.setScalar(0),Zu.setScalar(0),Ku.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,r),Zu.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ku,o.x),s.addScaledVector(Qu,o.y),s.addScaledVector(Zu,o.z),s}static isFrontFacing(t,i,r,a){return wr.subVectors(r,i),oa.subVectors(t,i),wr.cross(oa).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wr.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),wr.cross(oa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return rs.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,o){return rs.getInterpolation(t,this.a,this.b,this.c,i,r,a,o)}containsPoint(t){return rs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,o=this.c,s,n;xo.subVectors(a,r),yo.subVectors(o,r),qu.subVectors(t,r);let l=xo.dot(qu),u=yo.dot(qu);if(l<=0&&u<=0)return i.copy(r);ju.subVectors(t,a);let h=xo.dot(ju),c=yo.dot(ju);if(h>=0&&c<=h)return i.copy(a);let d=l*c-h*u;if(d<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),i.copy(r).addScaledVector(xo,s);Yu.subVectors(t,o);let f=xo.dot(Yu),g=yo.dot(Yu);if(g>=0&&f<=g)return i.copy(o);let v=f*u-l*g;if(v<=0&&u>=0&&g<=0)return n=u/(u-g),i.copy(r).addScaledVector(yo,n);let m=h*g-f*c;if(m<=0&&c-h>=0&&f-g>=0)return Ld.subVectors(o,a),n=(c-h)/(c-h+(f-g)),i.copy(a).addScaledVector(Ld,n);let p=1/(m+v+d);return s=v*p,n=d*p,i.copy(r).addScaledVector(xo,s).addScaledVector(yo,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ir=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Er):Er.fromBufferAttribute(a,o),Er.applyMatrix4(e.matrixWorld),this.expandByPoint(Er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bn.copy(i.boundingBox)),bn.applyMatrix4(e.matrixWorld),this.union(bn)}let r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Er),Er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),wn.subVectors(this.max,fs),So.subVectors(e.a,fs),bo.subVectors(e.b,fs),wo.subVectors(e.c,fs),Aa.subVectors(bo,So),Ca.subVectors(wo,bo),Ga.subVectors(So,wo);let t=[0,-Aa.z,Aa.y,0,-Ca.z,Ca.y,0,-Ga.z,Ga.y,Aa.z,0,-Aa.x,Ca.z,0,-Ca.x,Ga.z,0,-Ga.x,-Aa.y,Aa.x,0,-Ca.y,Ca.x,0,-Ga.y,Ga.x,0];return!Ju(t,So,bo,wo,wn)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,So,bo,wo,wn))?!1:(En.crossVectors(Aa,Ca),t=[En.x,En.y,En.z],Ju(t,So,bo,wo,wn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new O,new O,new O,new O,new O,new O,new O,new O],Er=new O,bn=new ir,So=new O,bo=new O,wo=new O,Aa=new O,Ca=new O,Ga=new O,fs=new O,wn=new O,En=new O,Va=new O;function Ju(e,t,i,r,a){for(let o=0,s=e.length-3;o<=s;o+=3){Va.fromArray(e,o);let n=a.x*Math.abs(Va.x)+a.y*Math.abs(Va.y)+a.z*Math.abs(Va.z),l=t.dot(Va),u=i.dot(Va),h=r.dot(Va);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>n)return!1}return!0}var ni=new O,Tn=new Se,gm=0,Li=class extends Ha{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yp,this.updateRanges=[],this.gpuType=kr,this.version=0,this._normalizationScale=e!==void 0?Iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXY(t,Tn.x,Tn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):im(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rm(e,this.array)}},Dd=class extends Li{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Nd=class extends Li{constructor(e,t,i){super(new Uint32Array(e),t,i)}},st=class extends Li{constructor(e,t,i){super(new Float32Array(e),t,i)}},vm=new ir,ps=new O,$u=new O,Wa=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ps,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add($u)),this.expandByPoint(ps.copy(e.center).sub($u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_m=0,hr=new ft,eh=new Fi,Eo=new O,rr=new ir,ms=new ir,_i=new O,Gt=class hp extends Ha{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?Nd:Dd)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new lt().getNormalMatrix(t);r.applyNormalMatrix(o),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hr.makeRotationFromQuaternion(t),this.applyMatrix4(hr),this}rotateX(t){return hr.makeRotationX(t),this.applyMatrix4(hr),this}rotateY(t){return hr.makeRotationY(t),this.applyMatrix4(hr),this}rotateZ(t){return hr.makeRotationZ(t),this.applyMatrix4(hr),this}translate(t,i,r){return hr.makeTranslation(t,i,r),this.applyMatrix4(hr),this}scale(t,i,r){return hr.makeScale(t,i,r),this.applyMatrix4(hr),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,o=t.length;a<o;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new st(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let o=t[a];i.setXYZ(a,o.x,o.y,o.z||0)}t.length>i.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let o=i[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(_i.addVectors(this.boundingBox.min,rr.min),this.boundingBox.expandByPoint(_i),_i.addVectors(this.boundingBox.max,rr.max),this.boundingBox.expandByPoint(_i)):(this.boundingBox.expandByPoint(rr.min),this.boundingBox.expandByPoint(rr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let r=this.boundingSphere.center;if(rr.setFromBufferAttribute(t),i)for(let o=0,s=i.length;o<s;o++){let n=i[o];ms.setFromBufferAttribute(n),this.morphTargetsRelative?(_i.addVectors(rr.min,ms.min),rr.expandByPoint(_i),_i.addVectors(rr.max,ms.max),rr.expandByPoint(_i)):(rr.expandByPoint(ms.min),rr.expandByPoint(ms.max))}rr.getCenter(r);let a=0;for(let o=0,s=t.count;o<s;o++)_i.fromBufferAttribute(t,o),a=Math.max(a,r.distanceToSquared(_i));if(i)for(let o=0,s=i.length;o<s;o++){let n=i[o],l=this.morphTargetsRelative;for(let u=0,h=n.count;u<h;u++)_i.fromBufferAttribute(n,u),l&&(Eo.fromBufferAttribute(t,u),_i.add(Eo)),a=Math.max(a,r.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,o=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Li(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let n=[],l=[],u=new Uint8Array(r.count);for(let R=0;R<r.count;R++)n[R]=new O,l[R]=new O;let h=new O,c=new O,d=new O,f=new Se,g=new Se,v=new Se,m=new O,p=new O;function x(R,N,P){u[R]=u[N]=u[P]=1,h.fromBufferAttribute(r,R),c.fromBufferAttribute(r,N),d.fromBufferAttribute(r,P),f.fromBufferAttribute(o,R),g.fromBufferAttribute(o,N),v.fromBufferAttribute(o,P),c.sub(h),d.sub(h),g.sub(f),v.sub(f);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(m.copy(c).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(I),p.copy(d).multiplyScalar(g.x).addScaledVector(c,-v.x).multiplyScalar(I),n[R].add(m),n[N].add(m),n[P].add(m),l[R].add(p),l[N].add(p),l[P].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,N=b.length;R<N;++R){let P=b[R],I=P.start,z=P.count;for(let D=I,B=I+z;D<B;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new O,w=new O,A=new O,M=new O;function E(R){A.fromBufferAttribute(a,R),M.copy(A);let N=n[R];y.copy(N),y.sub(A.multiplyScalar(A.dot(N))).normalize(),w.crossVectors(M,N);let P=w.dot(l[R])<0?-1:1;s.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,N=r.count;R<N;++R)u[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new O,o=new O,s=new O,n=new O,l=new O,u=new O,h=new O,c=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),o.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,o),c.subVectors(a,o),h.cross(c),n.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),u.fromBufferAttribute(r,m),n.add(h),l.add(h),u.add(h),r.setXYZ(g,n.x,n.y,n.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),o.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),h.subVectors(s,o),c.subVectors(a,o),h.cross(c),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)_i.fromBufferAttribute(t,i),_i.normalize(),t.setXYZ(i,_i.x,_i.y,_i.z)}toNonIndexed(){function t(n,l){let u=n.array,h=n.itemSize,c=n.normalized,d=new u.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){n.isInterleavedBufferAttribute?f=l[v]*n.data.stride+n.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=u[f++]}return new Li(d,h,c)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new hp,r=this.index.array,a=this.attributes;for(let n in a){let l=a[n],u=t(l,r);i.setAttribute(n,u)}let o=this.morphAttributes;for(let n in o){let l=[],u=o[n];for(let h=0,c=u.length;h<c;h++){let d=u[h],f=t(d,r);l.push(f)}i.morphAttributes[n]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let n=0,l=s.length;n<l;n++){let u=s[n];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let u=r[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},o=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,d=u.length;c<d;c++){let f=u[c];h.push(f.toJSON(t.data))}h.length>0&&(a[l]=h,o=!0)}o&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let u in a){let h=a[u];this.setAttribute(u,h.clone(i))}let o=t.morphAttributes;for(let u in o){let h=[],c=o[u];for(let d=0,f=c.length;d<f;d++)h.push(c[d].clone(i));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,h=s.length;u<h;u++){let c=s[u];this.addGroup(c.start,c.count,c.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new O,xm=new O,ym=new lt,la=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=th.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(th),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ym.getNormalMatrix(e),r=this.coplanarPoint(th).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,Ra=class extends Ha{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=yr,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=an,this.blendDst=ss,this.blendEquation=Ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lu,this.stencilZFail=Lu,this.stencilZPass=Lu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let o=[];for(let s in a){let n=a[s];delete n.metadata,o.push(n)}return o}if(t){let a=r(e.textures),o=r(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new la().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ua=new O,ih=new O,An=new O,Cn=new O,rh=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ua)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ua.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ua.copy(this.origin).addScaledVector(this.direction,t),ua.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ih.copy(e).add(t).multiplyScalar(.5),An.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(ih);let a=e.distanceTo(t)*.5,o=-this.direction.dot(An),s=Cn.dot(this.direction),n=-Cn.dot(An),l=Cn.lengthSq(),u=Math.abs(1-o*o),h,c,d,f;if(u>0)if(h=o*n-s,c=o*s-n,f=a*u,h>=0)if(c>=-f)if(c<=f){let g=1/u;h*=g,c*=g,d=h*(h+o*c+2*s)+c*(o*h+c+2*n)+l}else c=a,h=Math.max(0,-(o*c+s)),d=-h*h+c*(c+2*n)+l;else c=-a,h=Math.max(0,-(o*c+s)),d=-h*h+c*(c+2*n)+l;else c<=-f?(h=Math.max(0,-(-o*a+s)),c=h>0?-a:Math.min(Math.max(-a,-n),a),d=-h*h+c*(c+2*n)+l):c<=f?(h=0,c=Math.min(Math.max(-a,-n),a),d=c*(c+2*n)+l):(h=Math.max(0,-(o*a+s)),c=h>0?a:Math.min(Math.max(-a,-n),a),d=-h*h+c*(c+2*n)+l);else c=o>0?-a:a,h=Math.max(0,-(o*c+s)),d=-h*h+c*(c+2*n)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ih).addScaledVector(An,c),d}intersectSphere(e,t){if(e.radius<0)return null;ua.subVectors(e.center,this.origin);let i=ua.dot(this.direction),r=ua.dot(ua)-i*i,a=e.radius*e.radius;if(r>a)return null;let o=Math.sqrt(a-r),s=i-o,n=i+o;return n<0?null:s<0?this.at(n,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,o,s,n,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,c=this.origin;return l>=0?(i=(e.min.x-c.x)*l,r=(e.max.x-c.x)*l):(i=(e.max.x-c.x)*l,r=(e.min.x-c.x)*l),u>=0?(a=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(a=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),i>o||a>r||((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),h>=0?(s=(e.min.z-c.z)*h,n=(e.max.z-c.z)*h):(s=(e.max.z-c.z)*h,n=(e.min.z-c.z)*h),i>n||s>r)||((s>i||i!==i)&&(i=s),(n<r||r!==r)&&(r=n),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ua)!==null}intersectTriangle(e,t,i,r,a){let o=this.origin,s=this.direction,n=s.x,l=s.y,u=s.z,h=e.x-o.x,c=e.y-o.y,d=e.z-o.z,f=t.x-o.x,g=t.y-o.y,v=t.z-o.z,m=i.x-o.x,p=i.y-o.y,x=i.z-o.z,b=Math.abs(n),y=Math.abs(l),w=Math.abs(u),A,M,E,R,N,P,I,z,D,B,K,G;if(b>=y&&b>=w?(E=n,P=h,D=f,G=m,n>=0?(A=l,M=u,R=c,N=d,I=g,z=v,B=p,K=x):(A=u,M=l,R=d,N=c,I=v,z=g,B=x,K=p)):y>=w?(E=l,P=c,D=g,G=p,l>=0?(A=u,M=n,R=d,N=h,I=v,z=f,B=x,K=m):(A=n,M=u,R=h,N=d,I=f,z=v,B=m,K=x)):(E=u,P=d,D=v,G=x,u>=0?(A=n,M=l,R=h,N=c,I=f,z=g,B=m,K=p):(A=l,M=n,R=c,N=h,I=g,z=f,B=p,K=m)),E===0)return null;let te=A/E,Y=M/E,W=1/E,ee=R-te*P,me=N-Y*P,J=I-te*D,se=z-Y*D,be=B-te*G,Ie=K-Y*G,ke=be*se-Ie*J,ve=ee*Ie-me*be,Ze=J*me-se*ee;if(r){if(ke<0||ve<0||Ze<0)return null}else if((ke<0||ve<0||Ze<0)&&(ke>0||ve>0||Ze>0))return null;let Fe=ke+ve+Ze;if(Fe===0)return null;let _e=W*(ke*P+ve*D+Ze*G);return(Fe>0?_e<0:_e>0)?null:this.at(_e/Fe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ah=class extends Ra{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hr,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new ft,Xa=new rh,Rn=new Wa,Id=new O,Pn=new O,Ln=new O,Dn=new O,oh=new O,Nn=new O,Fd=new O,Un=new O,Di=class extends Fi{constructor(e=new Gt,t=new ah){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Nn.set(0,0,0);for(let n=0,l=a.length;n<l;n++){let u=s[n],h=a[n];u!==0&&(oh.fromBufferAttribute(h,e),o?Nn.addScaledVector(oh,u):Nn.addScaledVector(oh.sub(t),u))}t.add(Nn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rn.copy(i.boundingSphere),Rn.applyMatrix4(a),Xa.copy(e.ray).recast(e.near),!(Rn.containsPoint(Xa.origin)===!1&&(Xa.intersectSphere(Rn,Id)===null||Xa.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Ud.copy(a).invert(),Xa.copy(e.ray).applyMatrix4(Ud),!(i.boundingBox!==null&&Xa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xa)))}_computeIntersections(e,t,i){let r,a=this.geometry,o=this.material,s=a.index,n=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,c=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(o))for(let f=0,g=c.length;f<g;f++){let v=c[f],m=o[v.materialIndex],p=Math.max(v.start,d.start),x=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let b=p,y=x;b<y;b+=3){let w=s.getX(b),A=s.getX(b+1),M=s.getX(b+2);r=In(this,m,e,i,l,u,h,w,A,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=s.getX(v),x=s.getX(v+1),b=s.getX(v+2);r=In(this,o,e,i,l,u,h,p,x,b),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(n!==void 0)if(Array.isArray(o))for(let f=0,g=c.length;f<g;f++){let v=c[f],m=o[v.materialIndex],p=Math.max(v.start,d.start),x=Math.min(n.count,Math.min(v.start+v.count,d.start+d.count));for(let b=p,y=x;b<y;b+=3){let w=b,A=b+1,M=b+2;r=In(this,m,e,i,l,u,h,w,A,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),g=Math.min(n.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=v,x=v+1,b=v+2;r=In(this,o,e,i,l,u,h,p,x,b),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Sm(e,t,i,r,a,o,s,n){let l;if(t.side===Zt?l=r.intersectTriangle(s,o,a,!0,n):l=r.intersectTriangle(a,o,s,t.side===sr,n),l===null)return null;Un.copy(n),Un.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo(Un);return u<i.near||u>i.far?null:{distance:u,point:Un.clone(),object:e}}function In(e,t,i,r,a,o,s,n,l,u){e.getVertexPosition(n,Pn),e.getVertexPosition(l,Ln),e.getVertexPosition(u,Dn);let h=Sm(e,t,i,r,Pn,Ln,Dn,Fd);if(h){let c=new O;Mo.getBarycoord(Fd,Pn,Ln,Dn,c),a&&(h.uv=Mo.getInterpolatedAttribute(a,n,l,u,c,new Se)),o&&(h.uv1=Mo.getInterpolatedAttribute(o,n,l,u,c,new Se)),s&&(h.normal=Mo.getInterpolatedAttribute(s,n,l,u,c,new O),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let d={a:n,b:l,c:u,normal:new O,materialIndex:0};Mo.getNormal(Pn,Ln,Dn,d.normal),h.face=d,h.barycoord=c}return h}var sh=class extends er{constructor(e=null,t=1,i=1,r,a,o,s,n,l=Si,u=Si,h,c){super(null,o,s,n,l,u,r,a,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qa=new Wa,bm=new Se(.5,.5),Fn=new O,To=class{constructor(e=new la,t=new la,i=new la,r=new la,a=new la,o=new la){this.planes=[e,t,i,r,a,o]}set(e,t,i,r,a,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sr,i=!1){let r=this.planes,a=e.elements,o=a[0],s=a[1],n=a[2],l=a[3],u=a[4],h=a[5],c=a[6],d=a[7],f=a[8],g=a[9],v=a[10],m=a[11],p=a[12],x=a[13],b=a[14],y=a[15];if(r[0].setComponents(l-o,d-u,m-f,y-p).normalize(),r[1].setComponents(l+o,d+u,m+f,y+p).normalize(),r[2].setComponents(l+s,d+h,m+g,y+x).normalize(),r[3].setComponents(l-s,d-h,m-g,y-x).normalize(),i)r[4].setComponents(n,c,v,b).normalize(),r[5].setComponents(l-n,d-c,m-v,y-b).normalize();else if(r[4].setComponents(l-n,d-c,m-v,y-b).normalize(),t===Sr)r[5].setComponents(l+n,d+c,m+v,y+b).normalize();else if(t===cs)r[5].setComponents(n,c,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qa)}intersectsSprite(e){qa.center.set(0,0,0);let t=bm.distanceTo(e.center);return qa.radius=.7071067811865476+t,qa.applyMatrix4(e.matrixWorld),this.intersectsSphere(qa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Fn.x=r.normal.x>0?e.max.x:e.min.x,Fn.y=r.normal.y>0?e.max.y:e.min.y,Fn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new ft,wm=class cp{constructor(){this.coordinateSystem=Sr,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let o=i[a];Od.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),r[a]===void 0&&(r[a]=new To),r[a].setFromProjectionMatrix(Od,o.coordinateSystem,o.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new To),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new cp().copy(this)}},zd=class extends Ra{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},On=new O,zn=new O,Bd=new ft,gs=new rh,Bn=new Wa,nh=new O,kd=new O,Em=class extends Fi{constructor(e=new Gt,t=new zd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)On.fromBufferAttribute(t,r-1),zn.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=On.distanceTo(zn);e.setAttribute("lineDistance",new st(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bn.copy(i.boundingSphere),Bn.applyMatrix4(r),Bn.radius+=a,e.ray.intersectsSphere(Bn)===!1)return;Bd.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Bd);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=s*s,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let c=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=c,g=d-1;f<g;f+=l){let v=u.getX(f),m=u.getX(f+1),p=kn(this,e,gs,n,v,m,f);p&&t.push(p)}if(this.isLineLoop){let f=u.getX(d-1),g=u.getX(c),v=kn(this,e,gs,n,f,g,d-1);v&&t.push(v)}}else{let c=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let f=c,g=d-1;f<g;f+=l){let v=kn(this,e,gs,n,f,f+1,f);v&&t.push(v)}if(this.isLineLoop){let f=kn(this,e,gs,n,d-1,c,d-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kn(e,t,i,r,a,o,s){let n=e.geometry.attributes.position;if(On.fromBufferAttribute(n,a),zn.fromBufferAttribute(n,o),i.distanceSqToSegment(On,zn,nh,kd)>r)return;nh.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(nh);if(!(l<t.near||l>t.far))return{distance:l,point:kd.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Hd=new O,Gd=new O,Tm=class extends Em{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Hd.fromBufferAttribute(t,r),Gd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Hd.distanceTo(Gd);e.setAttribute("lineDistance",new st(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Am=class extends Ra{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new ft,lh=new rh,Hn=new Wa,Gn=new O,Cm=class extends Fi{constructor(e=new Gt,t=new Am){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(r),Hn.radius+=a,e.ray.intersectsSphere(Hn)===!1)return;Vd.copy(r).invert(),lh.copy(e.ray).applyMatrix4(Vd);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=s*s,l=i.index,u=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),c=Math.min(l.count,o.start+o.count);for(let d=h,f=c;d<f;d++){let g=l.getX(d);Gn.fromBufferAttribute(u,g),Wd(Gn,g,n,r,e,t,this)}}else{let h=Math.max(0,o.start),c=Math.min(u.count,o.start+o.count);for(let d=h,f=c;d<f;d++)Gn.fromBufferAttribute(u,d),Wd(Gn,d,n,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(e,t,i,r,a,o,s){let n=lh.distanceSqToPoint(e);if(n<i){let l=new O;lh.closestPointToPoint(e,l),l.applyMatrix4(r);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;o.push({distance:u,distanceToRay:Math.sqrt(n),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Rm=class extends er{constructor(e=[],t,i,r,a,o,s,n,l,u,h,c){super(null,o,s,n,l,u,r,a,h,c),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Pm=class extends Rm{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,Ba),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Xd=class extends er{constructor(e=[],t=Ba,i,r,a,o,s,n,l,u){super(e,t,i,r,a,o,s,n,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lm=class extends er{constructor(e,t,i,r,a,o,s,n,l){super(e,t,i,r,a,o,s,n,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ja=class extends er{constructor(e,t,i=Br,r,a,o,s=Si,n=Si,l,u=Sa,h=1){if(u!==Sa&&u!==ba)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:h};super(c,r,a,o,s,n,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qd=class extends ja{constructor(e,t=Br,i=Ba,r,a,o=Si,s=Si,n,l=Sa){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,a,o,s,n,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jd=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ao=class dp extends Gt{constructor(t=1,i=1,r=1,a=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:o,depthSegments:s};let n=this;a=Math.floor(a),o=Math.floor(o),s=Math.floor(s);let l=[],u=[],h=[],c=[],d=0,f=0;g("z","y","x",-1,-1,r,i,t,s,o,0),g("z","y","x",1,-1,r,i,-t,s,o,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,o,4),g("x","y","z",-1,-1,t,i,-r,a,o,5),this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(c,2));function g(v,m,p,x,b,y,w,A,M,E,R){let N=y/M,P=w/E,I=y/2,z=w/2,D=A/2,B=M+1,K=E+1,G=0,te=0,Y=new O;for(let W=0;W<K;W++){let ee=W*P-z;for(let me=0;me<B;me++){let J=me*N-I;Y[v]=J*x,Y[m]=ee*b,Y[p]=D,u.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),c.push(me/M),c.push(1-W/E),G+=1}}for(let W=0;W<E;W++)for(let ee=0;ee<M;ee++){let me=d+ee+B*W,J=d+ee+B*(W+1),se=d+(ee+1)+B*(W+1),be=d+(ee+1)+B*W;l.push(me,J,be),l.push(J,se,be),te+=6}n.addGroup(f,te,R),f+=te,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uh=class fp extends Gt{constructor(t=1,i=1,r=1,a=32,o=1,s=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:o,openEnded:s,thetaStart:n,thetaLength:l};let u=this;a=Math.floor(a),o=Math.floor(o);let h=[],c=[],d=[],f=[],g=0,v=[],m=r/2,p=0;x(),s===!1&&(t>0&&b(!0),i>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){let y=new O,w=new O,A=0,M=(i-t)/r;for(let E=0;E<=o;E++){let R=[],N=E/o,P=N*(i-t)+t;for(let I=0;I<=a;I++){let z=I/a,D=z*l+n,B=Math.sin(D),K=Math.cos(D);w.x=P*B,w.y=-N*r+m,w.z=P*K,c.push(w.x,w.y,w.z),y.set(B,M,K).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-N),R.push(g++)}v.push(R)}for(let E=0;E<a;E++)for(let R=0;R<o;R++){let N=v[R][E],P=v[R+1][E],I=v[R+1][E+1],z=v[R][E+1];(t>0||R!==0)&&(h.push(N,P,z),A+=3),(i>0||R!==o-1)&&(h.push(P,I,z),A+=3)}u.addGroup(p,A,0),p+=A}function b(y){let w=g,A=new Se,M=new O,E=0,R=y===!0?t:i,N=y===!0?1:-1;for(let I=1;I<=a;I++)c.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),g++;let P=g;for(let I=0;I<=a;I++){let z=I/a*l+n,D=Math.cos(z),B=Math.sin(z);M.x=R*B,M.y=m*N,M.z=R*D,c.push(M.x,M.y,M.z),d.push(0,N,0),A.x=D*.5+.5,A.y=B*.5*N+.5,f.push(A.x,A.y),g++}for(let I=0;I<a;I++){let z=w+I,D=P+I;y===!0?h.push(D,D+1,z):h.push(D+1,D,z),E+=3}u.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,o;t?o=t:o=e*i[a-1];let s=0,n=a-1,l;for(;s<=n;)if(r=Math.floor(s+(n-s)/2),l=i[r]-o,l<0)s=r+1;else if(l>0)n=r-1;else{n=r;break}if(r=n,i[r]===o)return r/(a-1);let u=i[r],h=i[r+1]-u,c=(o-u)/h;return(r+c)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),s=t||(a.isVector2?new Se:new O);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],a=[],o=[],s=new O,n=new ft;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new O)}a[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),c=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),c<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),o[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(vt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(n.makeRotationAxis(s,f))}o[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(vt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(n.makeRotationAxis(r[f],d*f)),o[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hh=class extends Gr{constructor(e=0,t=0,i=1,r=1,a=0,o=Math.PI*2,s=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=s,this.aRotation=n}getPoint(e,t=new Se){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(o?a=0:a=r),this.aClockwise===!0&&!o&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,n=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=n-this.aX,d=l-this.aY;n=c*u-d*h+this.aX,l=c*h+d*u+this.aY}return i.set(n,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dm=class extends hh{constructor(e,t,i,r,a,o){super(e,t,i,i,r,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let e=0,t=0,i=0,r=0;function a(o,s,n,l){e=o,t=n,i=-3*o+3*s-2*n-l,r=2*o-2*s+n+l}return{initCatmullRom:function(o,s,n,l,u){a(s,n,u*(n-o),u*(l-s))},initNonuniformCatmullRom:function(o,s,n,l,u,h,c){let d=(s-o)/u-(n-o)/(u+h)+(n-s)/h,f=(n-s)/h-(l-s)/(h+c)+(l-n)/c;d*=h,f*=h,a(s,n,d,f)},calc:function(o){let s=o*o,n=s*o;return e+t*o+i*s+r*n}}}var Yd=new O,Kd=new O,dh=new ch,fh=new ch,ph=new ch,Vn=class extends Gr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,o=(a-(this.closed?0:1))*e,s=Math.floor(o),n=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:n===0&&s===a-1&&(s=a-2,n=1);let l,u;this.closed||s>0?l=r[(s-1)%a]:(Kd.subVectors(r[0],r[1]).add(r[0]),l=Kd);let h=r[s%a],c=r[(s+1)%a];if(this.closed||s+2<a?u=r[(s+2)%a]:(Yd.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d);g<1e-4&&(g=1),f<1e-4&&(f=g),v<1e-4&&(v=g),dh.initNonuniformCatmullRom(l.x,h.x,c.x,u.x,f,g,v),fh.initNonuniformCatmullRom(l.y,h.y,c.y,u.y,f,g,v),ph.initNonuniformCatmullRom(l.z,h.z,c.z,u.z,f,g,v)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(l.x,h.x,c.x,u.x,this.tension),fh.initCatmullRom(l.y,h.y,c.y,u.y,this.tension),ph.initCatmullRom(l.z,h.z,c.z,u.z,this.tension));return i.set(dh.calc(n),fh.calc(n),ph.calc(n)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qd(e,t,i,r,a){let o=(r-t)*.5,s=(a-i)*.5,n=e*e,l=e*n;return(2*i-2*r+o+s)*l+(-3*i+3*r-2*o-s)*n+o*e+i}function Nm(e,t){let i=1-e;return i*i*t}function Um(e,t){return 2*(1-e)*e*t}function Im(e,t){return e*e*t}function vs(e,t,i,r){return Nm(e,t)+Um(e,i)+Im(e,r)}function Fm(e,t){let i=1-e;return i*i*i*t}function Om(e,t){let i=1-e;return 3*i*i*e*t}function zm(e,t){return 3*(1-e)*e*e*t}function Bm(e,t){return e*e*e*t}function _s(e,t,i,r,a){return Fm(e,t)+Om(e,i)+zm(e,r)+Bm(e,a)}var Zd=class extends Gr{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,o=this.v2,s=this.v3;return i.set(_s(e,r.x,a.x,o.x,s.x),_s(e,r.y,a.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},km=class extends Gr{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,o=this.v2,s=this.v3;return i.set(_s(e,r.x,a.x,o.x,s.x),_s(e,r.y,a.y,o.y,s.y),_s(e,r.z,a.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jd=class extends Gr{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hm=class extends Gr{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$d=class extends Gr{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,o=this.v2;return i.set(vs(e,r.x,a.x,o.x),vs(e,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},e0=class extends Gr{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,o=this.v2;return i.set(vs(e,r.x,a.x,o.x),vs(e,r.y,a.y,o.y),vs(e,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},t0=class extends Gr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,o=Math.floor(a),s=a-o,n=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Qd(s,n.x,l.x,u.x,h.x),Qd(s,n.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Wn=Object.freeze({__proto__:null,ArcCurve:Dm,CatmullRomCurve3:Vn,CubicBezierCurve:Zd,CubicBezierCurve3:km,EllipseCurve:hh,LineCurve:Jd,LineCurve3:Hm,QuadraticBezierCurve:$d,QuadraticBezierCurve3:e0,SplineCurve:t0}),Gm=class extends Gr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let o=r[a]-i,s=this.curves[a],n=s.getLength(),l=n===0?0:1-o/n;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let o=a[r],s=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,n=o.getPoints(s);for(let l=0;l<n.length;l++){let u=n[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Wn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},xs=class extends Gm{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Jd(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new $d(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,o){let s=new Zd(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,o));return this.curves.push(s),this.currentPoint.set(a,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new t0(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,o){let s=this.currentPoint.x,n=this.currentPoint.y;return this.absarc(e+s,t+n,i,r,a,o),this}absarc(e,t,i,r,a,o){return this.absellipse(e,t,i,i,r,a,o),this}ellipse(e,t,i,r,a,o,s,n){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,a,o,s,n),this}absellipse(e,t,i,r,a,o,s,n){let l=new hh(e,t,i,r,a,o,s,n);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Co=class extends xs{constructor(e){super(e),this.uuid=fo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new xs().fromJSON(r))}return this}};function Vm(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,o=i0(e,0,a,i,!0),s=[];if(!o||o.next===o.prev)return s;let n,l,u;if(r&&(o=Ym(e,t,o,i)),e.length>80*i){n=e[0],l=e[1];let h=n,c=l;for(let d=i;d<a;d+=i){let f=e[d],g=e[d+1];f<n&&(n=f),g<l&&(l=g),f>h&&(h=f),g>c&&(c=g)}u=Math.max(h-n,c-l),u=u!==0?32767/u:0}return ys(o,s,i,n,l,u,0),s}function i0(e,t,i,r,a){let o;if(a===og(e,t,i,r)>0)for(let s=t;s<i;s+=r)o=s0(s/r|0,e[s],e[s+1],o);else for(let s=i-r;s>=t;s-=r)o=s0(s/r|0,e[s],e[s+1],o);return o&&Ro(o,o.next)&&(bs(o),o=o.next),o}function Ya(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Ro(i,i.next)||Jt(i.prev,i,i.next)===0)){if(bs(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ys(e,t,i,r,a,o,s){if(!e)return;!s&&o&&$m(e,r,a,o);let n=e;for(;e.prev!==e.next;){let l=e.prev,u=e.next;if(o?Xm(e,r,a,o):Wm(e)){t.push(l.i,e.i,u.i),bs(e),e=u.next,n=u.next;continue}if(e=u,e===n){s?s===1?(e=qm(Ya(e),t),ys(e,t,i,r,a,o,2)):s===2&&jm(e,t,i,r,a,o):ys(Ya(e),t,i,r,a,o,1);break}}}function Wm(e){let t=e.prev,i=e,r=e.next;if(Jt(t,i,r)>=0)return!1;let a=t.x,o=i.x,s=r.x,n=t.y,l=i.y,u=r.y,h=Math.min(a,o,s),c=Math.min(n,l,u),d=Math.max(a,o,s),f=Math.max(n,l,u),g=r.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=c&&g.y<=f&&Ms(a,n,o,l,s,u,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xm(e,t,i,r){let a=e.prev,o=e,s=e.next;if(Jt(a,o,s)>=0)return!1;let n=a.x,l=o.x,u=s.x,h=a.y,c=o.y,d=s.y,f=Math.min(n,l,u),g=Math.min(h,c,d),v=Math.max(n,l,u),m=Math.max(h,c,d),p=mh(f,g,t,i,r),x=mh(v,m,t,i,r),b=e.prevZ,y=e.nextZ;for(;b&&b.z>=p&&y&&y.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==a&&b!==s&&Ms(n,h,l,c,u,d,b.x,b.y)&&Jt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Ms(n,h,l,c,u,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==a&&b!==s&&Ms(n,h,l,c,u,d,b.x,b.y)&&Jt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Ms(n,h,l,c,u,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qm(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Ro(r,a)&&a0(r,i,i.next,a)&&Ss(r,a)&&Ss(a,r)&&(t.push(r.i,i.i,a.i),bs(i),bs(i.next),i=e=a),i=i.next}while(i!==e);return Ya(i)}function jm(e,t,i,r,a,o){let s=e;do{let n=s.next.next;for(;n!==s.prev;){if(s.i!==n.i&&ig(s,n)){let l=o0(s,n);s=Ya(s,s.next),l=Ya(l,l.next),ys(s,t,i,r,a,o,0),ys(l,t,i,r,a,o,0);return}n=n.next}s=s.next}while(s!==e)}function Ym(e,t,i,r){let a=[];for(let o=0,s=t.length;o<s;o++){let n=t[o]*r,l=o<s-1?t[o+1]*r:e.length,u=i0(e,n,l,r,!1);u===u.next&&(u.steiner=!0),a.push(tg(u))}a.sort(Km);for(let o=0;o<a.length;o++)i=Qm(a[o],i);return i}function Km(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Qm(e,t){let i=Zm(e,t);if(!i)return t;let r=o0(i,e);return Ya(r,r.next),Ya(i,i.next)}function Zm(e,t){let i=t,r=e.x,a=e.y,o=-1/0,s;if(Ro(e,i))return i;do{if(Ro(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let c=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(c<=r&&c>o&&(o=c,s=i.x<i.next.x?i:i.next,c===r))return s}i=i.next}while(i!==t);if(!s)return null;let n=s,l=s.x,u=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&r0(a<u?r:o,a,l,u,a<u?o:r,a,i.x,i.y)){let c=Math.abs(a-i.y)/(r-i.x);Ss(i,e)&&(c<h||c===h&&(i.x>s.x||i.x===s.x&&Jm(s,i)))&&(s=i,h=c)}i=i.next}while(i!==n);return s}function Jm(e,t){return Jt(e.prev,e,t.prev)<0&&Jt(t.next,e,e.next)<0}function $m(e,t,i,r){let a=e;do a.z===0&&(a.z=mh(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,eg(a)}function eg(e){let t,i=1;do{let r=e,a;e=null;let o=null;for(t=0;r;){t++;let s=r,n=0;for(let u=0;u<i&&(n++,s=s.nextZ,!!s);u++);let l=i;for(;n>0||l>0&&s;)n!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,n--):(a=s,s=s.nextZ,l--),o?o.nextZ=a:e=a,a.prevZ=o,o=a;r=s}o.nextZ=null,i*=2}while(t>1);return e}function mh(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function tg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function r0(e,t,i,r,a,o,s,n){return(a-s)*(t-n)>=(e-s)*(o-n)&&(e-s)*(r-n)>=(i-s)*(t-n)&&(i-s)*(o-n)>=(a-s)*(r-n)}function Ms(e,t,i,r,a,o,s,n){return!(e===s&&t===n)&&r0(e,t,i,r,a,o,s,n)}function ig(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!rg(e,t)&&(Ss(e,t)&&Ss(t,e)&&ag(e,t)&&(Jt(e.prev,e,t.prev)||Jt(e,t.prev,t))||Ro(e,t)&&Jt(e.prev,e,e.next)>0&&Jt(t.prev,t,t.next)>0)}function Jt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Ro(e,t){return e.x===t.x&&e.y===t.y}function a0(e,t,i,r){let a=qn(Jt(e,t,i)),o=qn(Jt(e,t,r)),s=qn(Jt(i,r,e)),n=qn(Jt(i,r,t));return!!(a!==o&&s!==n||a===0&&Xn(e,i,t)||o===0&&Xn(e,r,t)||s===0&&Xn(i,e,r)||n===0&&Xn(i,t,r))}function Xn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function qn(e){return e>0?1:e<0?-1:0}function rg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&a0(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ss(e,t){return Jt(e.prev,e,e.next)<0?Jt(e,t,e.next)>=0&&Jt(e,e.prev,t)>=0:Jt(e,t,e.prev)<0||Jt(e,e.next,t)<0}function ag(e,t){let i=e,r=!1,a=(e.x+t.x)/2,o=(e.y+t.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function o0(e,t){let i=gh(e.i,e.x,e.y),r=gh(t.i,t.x,t.y),a=e.next,o=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,o.next=r,r.prev=o,r}function s0(e,t,i,r){let a=gh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function bs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gh(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(e,t,i,r){let a=0;for(let o=t,s=i-r;o<i;o+=r)a+=(e[s]-e[o])*(e[o+1]+e[s+1]),s=o;return a}var sg=class{static triangulate(e,t,i=2){return Vm(e,t,i)}},Ka=class pp{static area(t){let i=t.length,r=0;for(let a=i-1,o=0;o<i;a=o++)r+=t[a].x*t[o].y-t[o].x*t[a].y;return r*.5}static isClockWise(t){return pp.area(t)<0}static triangulateShape(t,i){let r=[],a=[],o=[];n0(t),l0(r,t);let s=t.length;i.forEach(n0);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,l0(r,i[l]);let n=sg.triangulate(r,a);for(let l=0;l<n.length;l+=3)o.push(n.slice(l,l+3));return o}};function n0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function l0(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var vh=class mp extends Gt{constructor(t=new Co([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],o=[];for(let n=0,l=t.length;n<l;n++){let u=t[n];s(u)}this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.computeVertexNormals();function s(n){let l=[],u=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,c=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:f-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:ng,b,y=!1,w,A,M,E;if(p){b=p.getSpacedPoints(h),y=!0,d=!1;let oe=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,oe),A=new O,M=new O,E=new O}d||(m=0,f=0,g=0,v=0);let R=n.extractPoints(u),N=R.shape,P=R.holes;if(!Ka.isClockWise(N)){N=N.reverse();for(let oe=0,ce=P.length;oe<ce;oe++){let le=P[oe];Ka.isClockWise(le)&&(P[oe]=le.reverse())}}function I(oe){let ce=10000000000000001e-36,le=oe[0];for(let ye=1;ye<=oe.length;ye++){let we=ye%oe.length,Ne=oe[we],Oe=Ne.x-le.x,$e=Ne.y-le.y,nt=Oe*Oe+$e*$e,ut=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(le.x),Math.abs(le.y)),k=ce*ut*ut;if(nt<=k){oe.splice(we,1),ye--;continue}le=Ne}}I(N),P.forEach(I);let z=P.length,D=N;for(let oe=0;oe<z;oe++){let ce=P[oe];N=N.concat(ce)}function B(oe,ce,le){return ce||rt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ce,le)}let K=N.length;function G(oe,ce,le){let ye,we,Ne,Oe=oe.x-ce.x,$e=oe.y-ce.y,nt=le.x-oe.x,ut=le.y-oe.y,k=Oe*Oe+$e*$e,Lt=Oe*ut-$e*nt;if(Math.abs(Lt)>Number.EPSILON){let Ye=Math.sqrt(k),wt=Math.sqrt(nt*nt+ut*ut),Te=ce.x-$e/Ye,Mt=ce.y+Oe/Ye,We=le.x-ut/wt,Ke=le.y+nt/wt,Wt=((We-Te)*ut-(Ke-Mt)*nt)/(Oe*ut-$e*nt);ye=Te+Oe*Wt-oe.x,we=Mt+$e*Wt-oe.y;let L=ye*ye+we*we;if(L<=2)return new Se(ye,we);Ne=Math.sqrt(L/2)}else{let Ye=!1;Oe>Number.EPSILON?nt>Number.EPSILON&&(Ye=!0):Oe<-Number.EPSILON?nt<-Number.EPSILON&&(Ye=!0):Math.sign($e)===Math.sign(ut)&&(Ye=!0),Ye?(ye=-$e,we=Oe,Ne=Math.sqrt(k)):(ye=Oe,we=$e,Ne=Math.sqrt(k/2))}return new Se(ye/Ne,we/Ne)}let te=[];for(let oe=0,ce=D.length,le=ce-1,ye=oe+1;oe<ce;oe++,le++,ye++)le===ce&&(le=0),ye===ce&&(ye=0),te[oe]=G(D[oe],D[le],D[ye]);let Y=[],W,ee=te.concat();for(let oe=0,ce=z;oe<ce;oe++){let le=P[oe];W=[];for(let ye=0,we=le.length,Ne=we-1,Oe=ye+1;ye<we;ye++,Ne++,Oe++)Ne===we&&(Ne=0),Oe===we&&(Oe=0),W[ye]=G(le[ye],le[Ne],le[Oe]);Y.push(W),ee=ee.concat(W)}let me;if(m===0)me=Ka.triangulateShape(D,P);else{let oe=[],ce=[];for(let le=0;le<m;le++){let ye=le/m,we=f*Math.cos(ye*Math.PI/2),Ne=g*Math.sin(ye*Math.PI/2)+v;for(let Oe=0,$e=D.length;Oe<$e;Oe++){let nt=B(D[Oe],te[Oe],Ne);ve(nt.x,nt.y,-we),ye===0&&oe.push(nt)}for(let Oe=0,$e=z;Oe<$e;Oe++){let nt=P[Oe];W=Y[Oe];let ut=[];for(let k=0,Lt=nt.length;k<Lt;k++){let Ye=B(nt[k],W[k],Ne);ve(Ye.x,Ye.y,-we),ye===0&&ut.push(Ye)}ye===0&&ce.push(ut)}}me=Ka.triangulateShape(oe,ce)}let J=me.length,se=g+v;for(let oe=0;oe<K;oe++){let ce=d?B(N[oe],ee[oe],se):N[oe];y?(M.copy(w.normals[0]).multiplyScalar(ce.x),A.copy(w.binormals[0]).multiplyScalar(ce.y),E.copy(b[0]).add(M).add(A),ve(E.x,E.y,E.z)):ve(ce.x,ce.y,0)}for(let oe=1;oe<=h;oe++)for(let ce=0;ce<K;ce++){let le=d?B(N[ce],ee[ce],se):N[ce];y?(M.copy(w.normals[oe]).multiplyScalar(le.x),A.copy(w.binormals[oe]).multiplyScalar(le.y),E.copy(b[oe]).add(M).add(A),ve(E.x,E.y,E.z)):ve(le.x,le.y,c/h*oe)}for(let oe=m-1;oe>=0;oe--){let ce=oe/m,le=f*Math.cos(ce*Math.PI/2),ye=g*Math.sin(ce*Math.PI/2)+v;for(let we=0,Ne=D.length;we<Ne;we++){let Oe=B(D[we],te[we],ye);ve(Oe.x,Oe.y,c+le)}for(let we=0,Ne=P.length;we<Ne;we++){let Oe=P[we];W=Y[we];for(let $e=0,nt=Oe.length;$e<nt;$e++){let ut=B(Oe[$e],W[$e],ye);y?ve(ut.x,ut.y+b[h-1].y,b[h-1].x+le):ve(ut.x,ut.y,c+le)}}}be(),Ie();function be(){let oe=a.length/3;if(d){let ce=0,le=K*ce;for(let ye=0;ye<J;ye++){let we=me[ye];Ze(we[2]+le,we[1]+le,we[0]+le)}ce=h+m*2,le=K*ce;for(let ye=0;ye<J;ye++){let we=me[ye];Ze(we[0]+le,we[1]+le,we[2]+le)}}else{for(let ce=0;ce<J;ce++){let le=me[ce];Ze(le[2],le[1],le[0])}for(let ce=0;ce<J;ce++){let le=me[ce];Ze(le[0]+K*h,le[1]+K*h,le[2]+K*h)}}r.addGroup(oe,a.length/3-oe,0)}function Ie(){let oe=a.length/3,ce=0;ke(D,ce),ce+=D.length;for(let le=0,ye=P.length;le<ye;le++){let we=P[le];ke(we,ce),ce+=we.length}r.addGroup(oe,a.length/3-oe,1)}function ke(oe,ce){let le=oe.length;for(;--le>=0;){let ye=le,we=le-1;we<0&&(we=oe.length-1);for(let Ne=0,Oe=h+m*2;Ne<Oe;Ne++){let $e=K*Ne,nt=K*(Ne+1),ut=ce+ye+$e,k=ce+we+$e,Lt=ce+we+nt,Ye=ce+ye+nt;Fe(ut,k,Lt,Ye)}}}function ve(oe,ce,le){l.push(oe),l.push(ce),l.push(le)}function Ze(oe,ce,le){_e(oe),_e(ce),_e(le);let ye=a.length/3,we=x.generateTopUV(r,a,ye-3,ye-2,ye-1);Xe(we[0]),Xe(we[1]),Xe(we[2])}function Fe(oe,ce,le,ye){_e(oe),_e(ce),_e(ye),_e(ce),_e(le),_e(ye);let we=a.length/3,Ne=x.generateSideWallUV(r,a,we-6,we-3,we-2,we-1);Xe(Ne[0]),Xe(Ne[1]),Xe(Ne[3]),Xe(Ne[1]),Xe(Ne[2]),Xe(Ne[3])}function _e(oe){a.push(l[oe*3+0]),a.push(l[oe*3+1]),a.push(l[oe*3+2])}function Xe(oe){o.push(oe.x),o.push(oe.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return lg(i,r,t)}static fromJSON(t,i){let r=[];for(let o=0,s=t.shapes.length;o<s;o++){let n=i[t.shapes[o]];r.push(n)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Wn[a.type]().fromJSON(a)),new mp(r,t.options)}},ng={generateTopUV:function(e,t,i,r,a){let o=t[i*3],s=t[i*3+1],n=t[r*3],l=t[r*3+1],u=t[a*3],h=t[a*3+1];return[new Se(o,s),new Se(n,l),new Se(u,h)]},generateSideWallUV:function(e,t,i,r,a,o){let s=t[i*3],n=t[i*3+1],l=t[i*3+2],u=t[r*3],h=t[r*3+1],c=t[r*3+2],d=t[a*3],f=t[a*3+1],g=t[a*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(n-h)<Math.abs(s-u)?[new Se(s,1-l),new Se(u,1-c),new Se(d,1-g),new Se(v,1-p)]:[new Se(n,1-l),new Se(h,1-c),new Se(f,1-g),new Se(m,1-p)]}};function lg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let o=e[r];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var ug=class gp extends Gt{constructor(t=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=vt(a,0,Math.PI*2);let o=[],s=[],n=[],l=[],u=[],h=1/i,c=new O,d=new Se,f=new O,g=new O,v=new O,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=i;x++){let b=r+x*h*a,y=Math.sin(b),w=Math.cos(b);for(let A=0;A<=t.length-1;A++){c.x=t[A].x*y,c.y=t[A].y,c.z=t[A].x*w,s.push(c.x,c.y,c.z),d.x=x/i,d.y=A/(t.length-1),n.push(d.x,d.y);let M=l[3*A+0]*y,E=l[3*A+1],R=l[3*A+0]*w;u.push(M,E,R)}}for(let x=0;x<i;x++)for(let b=0;b<t.length-1;b++){let y=b+x*t.length,w=y,A=y+t.length,M=y+t.length+1,E=y+1;o.push(w,A,E),o.push(M,E,A)}this.setIndex(o),this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(n,2)),this.setAttribute("normal",new st(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gp(t.points,t.segments,t.phiStart,t.phiLength)}},Po=class vp extends Gt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let o=t/2,s=i/2,n=Math.floor(r),l=Math.floor(a),u=n+1,h=l+1,c=t/n,d=i/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-s;for(let b=0;b<u;b++){let y=b*c-o;g.push(y,-x,0),v.push(0,0,1),m.push(b/n),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<n;x++){let b=x+u*p,y=x+u*(p+1),w=x+1+u*(p+1),A=x+1+u*p;f.push(b,y,A),f.push(y,w,A)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vp(t.width,t.height,t.widthSegments,t.heightSegments)}},hg=class _p extends Gt{constructor(t=.5,i=1,r=32,a=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:o,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let n=[],l=[],u=[],h=[],c=t,d=(i-t)/a,f=new O,g=new Se;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){let p=o+m/r*s;f.x=c*Math.cos(p),f.y=c*Math.sin(p),l.push(f.x,f.y,f.z),u.push(0,0,1),g.x=(f.x/i+1)/2,g.y=(f.y/i+1)/2,h.push(g.x,g.y)}c+=d}for(let v=0;v<a;v++){let m=v*(r+1);for(let p=0;p<r;p++){let x=p+m,b=x,y=x+r+1,w=x+r+2,A=x+1;n.push(b,y,A),n.push(y,w,A)}}this.setIndex(n),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _p(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cg=class xp extends Gt{constructor(t=new Co([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],o=[],s=[],n=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(n,l,h),n+=l,l=0;this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(s,2));function u(h){let c=a.length/3,d=h.extractPoints(i),f=d.shape,g=d.holes;Ka.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];Ka.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Ka.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){let x=f[m];a.push(x.x,x.y,0),o.push(0,0,1),s.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){let x=v[m],b=x[0]+c,y=x[1]+c,w=x[2]+c;r.push(b,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return dg(i,t)}static fromJSON(t,i){let r=[];for(let a=0,o=t.shapes.length;a<o;a++){let s=i[t.shapes[a]];r.push(s)}return new xp(r,t.curveSegments)}};function dg(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var _h=class yp extends Gt{constructor(t=1,i=32,r=16,a=0,o=Math.PI*2,s=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:o,thetaStart:s,thetaLength:n},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+n,Math.PI),u=0,h=[],c=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=r;p++){let x=[],b=p/r,y=s+b*n,w=t*Math.cos(y),A=Math.sqrt(t*t-w*w),M=0;p===0&&s===0?M=.5/i:p===r&&l===Math.PI&&(M=-.5/i);for(let E=0;E<=i;E++){let R=E/i,N=a+R*o;c.x=-A*Math.cos(N),c.y=w,c.z=A*Math.sin(N),g.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),m.push(R+M,1-b),x.push(u++)}h.push(x)}for(let p=0;p<r;p++)for(let x=0;x<i;x++){let b=h[p][x+1],y=h[p][x],w=h[p+1][x],A=h[p+1][x+1];(p!==0||s>0)&&f.push(b,y,A),(p!==r-1||l<Math.PI)&&f.push(y,w,A)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fg=class Mp extends Gt{constructor(t=1,i=.4,r=12,a=48,o=Math.PI*2,s=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:o,thetaStart:s,thetaLength:n},r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],c=[],d=new O,f=new O,g=new O;for(let v=0;v<=r;v++){let m=s+v/r*n;for(let p=0;p<=a;p++){let x=p/a*o;f.x=(t+i*Math.cos(m))*Math.cos(x),f.y=(t+i*Math.cos(m))*Math.sin(x),f.z=i*Math.sin(m),u.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),c.push(p/a),c.push(v/r)}}for(let v=1;v<=r;v++)for(let m=1;m<=a;m++){let p=(a+1)*v+m-1,x=(a+1)*(v-1)+m-1,b=(a+1)*(v-1)+m,y=(a+1)*v+m;l.push(p,x,y),l.push(x,b,y)}this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mp(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xh=class Sp extends Gt{constructor(t=new e0(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),i=64,r=1,a=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:o};let s=t.computeFrenetFrames(i,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let n=new O,l=new O,u=new Se,h=new O,c=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function v(){for(let b=0;b<i;b++)m(b);m(o===!1?i:0),x(),p()}function m(b){h=t.getPointAt(b/i,h);let y=s.normals[b],w=s.binormals[b];for(let A=0;A<=a;A++){let M=A/a*Math.PI*2,E=Math.sin(M),R=-Math.cos(M);l.x=R*y.x+E*w.x,l.y=R*y.y+E*w.y,l.z=R*y.z+E*w.z,l.normalize(),d.push(l.x,l.y,l.z),n.x=h.x+r*l.x,n.y=h.y+r*l.y,n.z=h.z+r*l.z,c.push(n.x,n.y,n.z)}}function p(){for(let b=1;b<=i;b++)for(let y=1;y<=a;y++){let w=(a+1)*(b-1)+(y-1),A=(a+1)*b+(y-1),M=(a+1)*b+y,E=(a+1)*(b-1)+y;g.push(w,A,E),g.push(A,M,E)}}function x(){for(let b=0;b<=i;b++)for(let y=0;y<=a;y++)u.x=b/i,u.y=y/a,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sp(new Wn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lo(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(u0(a))a.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(u0(a[0])){let o=[];for(let s=0,n=a.length;s<n;s++)o[s]=a[s].clone();t[i][r]=o}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Oi(e){let t={};for(let i=0;i<e.length;i++){let r=Lo(e[i]);for(let a in r)t[a]=r[a]}return t}function u0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function h0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:St.workingColorSpace}var yh={clone:Lo,merge:Oi},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tr=class extends Ra{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vg=class extends Tr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends Ra{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mn,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_g=class extends Ra{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mn,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hr,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xg=class extends Ra{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yg=class extends Ra{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function jn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ws=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let o;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let n=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(r=a,a=t[--i-1],e>=a)break e}o=i,i=0;break t}break i}for(;i<o;){let s=i+o>>>1;e<t[s]?o=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let o=0;o!==r;++o)t[o]=i[a+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mg=class extends ws{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,o=e+1,s=r[a],n=r[o];if(s===void 0)switch(this.getSettings_().endingStart){case rd:a=e,s=2*t-i;break;case ad:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(n===void 0)switch(this.getSettings_().endingEnd){case rd:o=e,n=2*i-t;break;case ad:o=1,n=i+r[1]-r[0];break;default:o=e-1,n=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(n-i),this._offsetPrev=a*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,u=this._offsetPrev,h=this._offsetNext,c=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),g=f*f,v=g*f,m=-c*v+2*c*g-c*f,p=(1+c)*v+(-1.5-2*c)*g+(-.5+c)*f+1,x=(-1-d)*v+(1.5+d)*g+.5*f,b=d*v-d*g;for(let y=0;y!==s;++y)a[y]=m*o[u+y]+p*o[l+y]+x*o[n+y]+b*o[h+y];return a}},Sg=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,u=(i-t)/(r-t),h=1-u;for(let c=0;c!==s;++c)a[c]=o[l+c]*h+o[n+c]*u;return a}},bg=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wg=class extends ws{interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(i-t)/(r-t),g=1-f;for(let v=0;v!==s;++v)a[v]=o[l+v]*g+o[n+v]*f;return a}let c=s*2,d=e-1;for(let f=0;f!==s;++f){let g=o[l+f],v=o[n+f],m=d*c+f*2,p=h[m],x=h[m+1],b=e*c+f*2,y=u[b],w=u[b+1],A=Tg(i,t,p,y,r);a[f]=c0(A,g,x,w,v)}return a}};function c0(e,t,i,r,a){let o=1-e;return o*o*o*t+3*o*o*e*i+3*o*e*e*r+e*e*e*a}function Eg(e,t,i,r,a){let o=1-e;return 3*o*o*(i-t)+6*o*e*(r-i)+3*e*e*(a-r)}function Tg(e,t,i,r,a){let o=(e-t)/(a-t);for(let s=0;s<8;s++){let n=c0(o,t,i,r,a)-e;if(Math.abs(n)<1e-10)break;let l=Eg(o,t,i,r,a);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-n/l))}return o}var Vr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),jn(e.settings)&&(i.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pn:t=this.InterpolantFactoryMethodDiscrete;break;case Ru:t=this.InterpolantFactoryMethodLinear;break;case Pu:t=this.InterpolantFactoryMethodSmooth;break;case td:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pn;case this.InterpolantFactoryMethodLinear:return Ru;case this.InterpolantFactoryMethodSmooth:return Pu;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;jn(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;jn(this.settings)&&(f0(this.settings.inTangents,e),f0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,o=r-1;for(;a!==r&&i[a]<e;)++a;for(;o!==-1&&i[o]>t;)--o;if(++o,a!==0||o!==r){a>=o&&(o=Math.max(o,1),a=o-1);let s=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==a;s++){let n=i[s];if(typeof n=="number"&&isNaN(n)){rt("KeyframeTrack: Time is not a valid number.",this,s,n),e=!1;break}if(o!==null&&o>n){rt("KeyframeTrack: Out of order keys.",this,s,n,o),e=!1;break}o=n}if(r!==void 0&&Qp(r))for(let s=0,n=r.length;s!==n;++s){let l=r[s];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pu,a=e.length-1,o=1;for(let s=1;s<a;++s){let n=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(r)n=!0;else{let h=s*i,c=h-i,d=h+i;for(let f=0;f!==i;++f){let g=t[h+f];if(g!==t[c+f]||g!==t[d+f]){n=!0;break}}}if(n){if(s!==o){e[o]=e[s];let h=s*i,c=o*i;for(let d=0;d!==i;++d)t[c+d]=t[h+d]}++o}}if(a>0){e[o]=e[a];for(let s=a*i,n=o*i,l=0;l!==i;++l)t[n+l]=t[s+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,jn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function d0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function f0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Vr.prototype.ValueTypeName="",Vr.prototype.TimeBufferType=Float32Array,Vr.prototype.ValueBufferType=Float32Array,Vr.prototype.DefaultInterpolation=Ru;var Es=class extends Vr{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool",Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=pn,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ag=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}};Ag.prototype.ValueTypeName="color";var Cg=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}};Cg.prototype.ValueTypeName="number";var Rg=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=(i-t)/(r-t),l=e*s;for(let u=l+s;l!==u;l+=4)ia.slerpFlat(a,0,o,l-s,o,l,n);return a}},p0=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Rg(this.times,this.values,this.getValueSize(),e)}};p0.prototype.ValueTypeName="quaternion",p0.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Vr{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string",Ts.prototype.ValueBufferType=Array,Ts.prototype.DefaultInterpolation=pn,Ts.prototype.InterpolantFactoryMethodLinear=void 0,Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Pg=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}};Pg.prototype.ValueTypeName="vector";var Lg=class{constructor(e,t,i){let r=this,a=!1,o=0,s=0,n,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,s),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,s),o===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),n?n(u):u},this.setURLModifier=function(u){return n=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,c=l.length;h<c;h+=2){let d=l[h],f=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new Lg,Ng=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ng.DEFAULT_MATERIAL_NAME="__DEFAULT";var m0=class extends Fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ug=class extends m0{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mh=new ft,g0=new O,v0=new O,Ig=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;g0.setFromMatrixPosition(e.matrixWorld),t.position.copy(g0),v0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,o=r?r.z/a.x:1,s=r?r.w/a.y:1,n=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===cs||e.reversedDepth?t.set(.5*o,0,0,.5*o+n,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+n,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yn=new O,Kn=new ia,Wr=new O,_0=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yn,Kn,Wr),Wr.x===1&&Wr.y===1&&Wr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yn,Kn,Wr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yn,Kn,Wr),Wr.x===1&&Wr.y===1&&Wr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yn,Kn,Wr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pa=new O,x0=new Se,y0=new Se,Ar=class extends _0{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Du*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nu*2*Math.atan(Math.tan(Du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pa.x,Pa.y).multiplyScalar(-e/Pa.z),Pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pa.x,Pa.y).multiplyScalar(-e/Pa.z)}getViewSize(e,t){return this.getViewBounds(e,x0,y0),t.subVectors(y0,x0)}setViewOffset(e,t,i,r,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Du*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let n=o.fullWidth,l=o.fullHeight;a+=o.offsetX*r/n,t-=o.offsetY*i/l,r*=o.width/n,i*=o.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},No=class extends _0{constructor(e=-1,t=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,o=i+e,s=r+t,n=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,s-=u*this.view.offsetY,n=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fg=class extends Ig{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sh=class extends m0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.target=new Fi,this.shadow=new Fg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Uo=-90,Io=1,bh=class extends Fi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ar(Uo,Io,e,t);r.layers=this.layers,this.add(r);let a=new Ar(Uo,Io,e,t);a.layers=this.layers,this.add(a);let o=new Ar(Uo,Io,e,t);o.layers=this.layers,this.add(o);let s=new Ar(Uo,Io,e,t);s.layers=this.layers,this.add(s);let n=new Ar(Uo,Io,e,t);n.layers=this.layers,this.add(n);let l=new Ar(Uo,Io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,o,s,n]=t;for(let l of t)this.remove(l);if(e===Sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(e===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,s,n,l,u]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,c,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Og=class extends Ar{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wh="\\[\\]\\.:\\/",zg=new RegExp("["+wh+"]","g"),Eh="[^"+wh+"]",Bg="[^"+wh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Hg=/(WCOD+)?/.source.replace("WCOD",Bg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Wg=new RegExp("^"+kg+Hg+Gg+Vg+"$"),Xg=["material","materials","bones","map"],qg=class{constructor(e,t,i){let r=i||ii.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ii=class as{constructor(t,i,r){this.path=i,this.parsedPath=r||as.parseTrackName(i),this.node=as.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new as.Composite(t,i,r):new as(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let i=Wg.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=r.nodeName.substring(a+1);Xg.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let s=0;s<o.length;s++){let n=o[s];if(n.name===i||n.uuid===i)return n;let l=r(n.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,o=i.propertyIndex;if(t||(t=as.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let s=t[a];if(s===void 0){let u=i.nodeName;rt("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ii.Composite=qg,ii.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ii.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ii.prototype.GetterByBindingType=[ii.prototype._getValue_direct,ii.prototype._getValue_array,ii.prototype._getValue_arrayElement,ii.prototype._getValue_toArray],ii.prototype.SetterByBindingTypeAndVersioning=[[ii.prototype._setValue_direct,ii.prototype._setValue_direct_setNeedsUpdate,ii.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_array,ii.prototype._setValue_array_setNeedsUpdate,ii.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_arrayElement,ii.prototype._setValue_arrayElement_setNeedsUpdate,ii.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_fromArray,ii.prototype._setValue_fromArray_setNeedsUpdate,ii.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L6=new Float32Array(1),M0=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let o=this.elements;return o[0]=t,o[2]=i,o[1]=r,o[3]=a,this}};M0.prototype.isMatrix2=!0;var D6=M0;function S0(e,t,i,r){let a=jg(r);switch(i){case $c:return e*t;case nn:return e*t/a.components*a.byteLength;case Ql:return e*t/a.components*a.byteLength;case ka:return e*t*2/a.components*a.byteLength;case Zl:return e*t*2/a.components*a.byteLength;case ed:return e*t*3/a.components*a.byteLength;case Mr:return e*t*4/a.components*a.byteLength;case Jl:return e*t*4/a.components*a.byteLength;case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case eu:case iu:return Math.max(e,16)*Math.max(t,8)/4;case $l:case tu:return Math.max(e,8)*Math.max(t,8)/2;case ru:case au:case su:case nu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ou:case dn:case lu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case du:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Su:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bu:case wu:case Eu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tu:case Au:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fn:case Cu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function jg(e){switch(e){case Ii:case Kc:return{byteLength:1,components:1};case us:case Qc:case lr:return{byteLength:2,components:1};case Yl:case Kl:return{byteLength:2,components:4};case Br:case jl:case kr:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function b0(){let e=null,t=!1,i=null,r=null;function a(o,s){r=e.requestAnimationFrame(a),i(o,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(o){i=o},setContext:function(o){e=o}}}function Yg(e){let t=new WeakMap;function i(n,l){let u=n.array,h=n.usage,c=u.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,u,h),n.onUploadCallback();let f;if(u instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=e.HALF_FLOAT;else if(u instanceof Uint16Array)n.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=e.SHORT;else if(u instanceof Uint32Array)f=e.UNSIGNED_INT;else if(u instanceof Int32Array)f=e.INT;else if(u instanceof Int8Array)f=e.BYTE;else if(u instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:n.version,size:c}}function r(n,l,u){let h=l.array,c=l.updateRanges;if(e.bindBuffer(u,n),c.length===0)e.bufferSubData(u,0,h);else{c.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<c.length;f++){let g=c[d],v=c[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,g=c.length;f<g;f++){let v=c[f];e.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let l=t.get(n);l&&(e.deleteBuffer(l.buffer),t.delete(n))}function s(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let h=t.get(n);(!h||h.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let u=t.get(n);if(u===void 0)t.set(n,i(n,l));else if(u.version<n.version){if(u.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,n,l),u.version=n.version}}return{get:a,remove:o,update:s}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t2=`#ifdef USE_AOMAP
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
#endif`,i2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r2=`#ifdef USE_BATCHING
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
#endif`,a2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l2=`#ifdef USE_IRIDESCENCE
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
#endif`,u2=`#ifdef USE_BUMPMAP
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
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_2=`#define PI 3.141592653589793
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
} // validated`,x2=`vec3 transformedNormal = objectNormal;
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
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w2="gl_FragColor = linearToOutputTexel( gl_FragColor );",E2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C2=`#ifdef USE_ENVMAP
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
#endif`,R2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P2=`#ifdef USE_ENVMAP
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
#endif`,L2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I2=`#ifdef USE_GRADIENTMAP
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
}`,F2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k2=`#ifdef USE_ENVMAP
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
#endif`,H2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X2=`PhysicalMaterial material;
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
#endif`,q2=`uniform sampler2D dfgLUT;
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
}`,j2=`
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
#endif`,Y2=`#if defined( RE_IndirectDiffuse )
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
#endif`,K2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,av=`#if defined( USE_POINTS_UV )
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
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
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
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,_v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nv=`float getShadowMask() {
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
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kv=`uniform sampler2D t2D;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e3=`#include <common>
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
}`,t3=`#if DEPTH_PACKING == 3200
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
}`,i3=`#define DISTANCE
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
}`,r3=`#define DISTANCE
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
}`,a3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s3=`uniform float scale;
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
}`,n3=`uniform vec3 diffuse;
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
}`,l3=`#include <common>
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
}`,u3=`uniform vec3 diffuse;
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
}`,h3=`#define LAMBERT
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
}`,c3=`#define LAMBERT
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
}`,d3=`#define MATCAP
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
}`,f3=`#define MATCAP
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
}`,p3=`#define NORMAL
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
}`,m3=`#define NORMAL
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
}`,g3=`#define PHONG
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
}`,v3=`#define PHONG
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
}`,_3=`#define STANDARD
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
}`,x3=`#define STANDARD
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
}`,y3=`#define TOON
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
}`,M3=`#define TOON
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
}`,S3=`uniform float size;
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
}`,b3=`uniform vec3 diffuse;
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
}`,w3=`#include <common>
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
}`,E3=`uniform vec3 color;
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
}`,T3=`uniform float rotation;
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
}`,A3=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Kg,alphahash_pars_fragment:Qg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:$g,alphatest_pars_fragment:e2,aomap_fragment:t2,aomap_pars_fragment:i2,batching_pars_vertex:r2,batching_vertex:a2,begin_vertex:o2,beginnormal_vertex:s2,bsdfs:n2,iridescence_fragment:l2,bumpmap_pars_fragment:u2,clipping_planes_fragment:h2,clipping_planes_pars_fragment:c2,clipping_planes_pars_vertex:d2,clipping_planes_vertex:f2,color_fragment:p2,color_pars_fragment:m2,color_pars_vertex:g2,color_vertex:v2,common:_2,defaultnormal_vertex:x2,displacementmap_pars_vertex:y2,displacementmap_vertex:M2,emissivemap_fragment:S2,emissivemap_pars_fragment:b2,colorspace_fragment:w2,colorspace_pars_fragment:E2,envmap_fragment:T2,envmap_common_pars_fragment:A2,envmap_pars_fragment:C2,envmap_pars_vertex:R2,envmap_physical_pars_fragment:k2,envmap_vertex:P2,fog_vertex:L2,fog_pars_vertex:D2,fog_fragment:N2,fog_pars_fragment:U2,gradientmap_pars_fragment:I2,lightmap_pars_fragment:F2,lights_lambert_fragment:O2,lights_lambert_pars_fragment:z2,lights_pars_begin:B2,lights_toon_fragment:H2,lights_toon_pars_fragment:G2,lights_phong_fragment:V2,lights_phong_pars_fragment:W2,lights_physical_fragment:X2,lights_physical_pars_fragment:q2,lights_fragment_begin:j2,lights_fragment_maps:Y2,lights_fragment_end:K2,lightprobes_pars_fragment:Q2,logdepthbuf_fragment:Z2,logdepthbuf_pars_fragment:J2,logdepthbuf_pars_vertex:$2,logdepthbuf_vertex:ev,map_fragment:tv,map_pars_fragment:iv,map_particle_fragment:rv,map_particle_pars_fragment:av,metalnessmap_fragment:ov,metalnessmap_pars_fragment:sv,morphinstance_vertex:nv,morphcolor_vertex:lv,morphnormal_vertex:uv,morphtarget_pars_vertex:hv,morphtarget_vertex:cv,normal_fragment_begin:dv,normal_fragment_maps:fv,normal_pars_fragment:pv,normal_pars_vertex:mv,normal_vertex:gv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:_v,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:yv,iridescence_pars_fragment:Mv,opaque_fragment:Sv,packing:bv,premultiplied_alpha_fragment:wv,project_vertex:Ev,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Cv,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Nv,skinbase_vertex:Uv,skinning_pars_vertex:Iv,skinning_vertex:Fv,skinnormal_vertex:Ov,specularmap_fragment:zv,specularmap_pars_fragment:Bv,tonemapping_fragment:kv,tonemapping_pars_fragment:Hv,transmission_fragment:Gv,transmission_pars_fragment:Vv,uv_pars_fragment:Wv,uv_pars_vertex:Xv,uv_vertex:qv,worldpos_vertex:jv,background_vert:Yv,background_frag:Kv,backgroundCube_vert:Qv,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:$v,depth_vert:e3,depth_frag:t3,distance_vert:i3,distance_frag:r3,equirect_vert:a3,equirect_frag:o3,linedashed_vert:s3,linedashed_frag:n3,meshbasic_vert:l3,meshbasic_frag:u3,meshlambert_vert:h3,meshlambert_frag:c3,meshmatcap_vert:d3,meshmatcap_frag:f3,meshnormal_vert:p3,meshnormal_frag:m3,meshphong_vert:g3,meshphong_frag:v3,meshphysical_vert:_3,meshphysical_frag:x3,meshtoon_vert:y3,meshtoon_frag:M3,points_vert:S3,points_frag:b3,shadow_vert:w3,shadow_frag:E3,sprite_vert:T3,sprite_frag:A3},Le={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Xr={basic:{uniforms:Oi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Oi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Oi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Oi([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Oi([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ct(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Oi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Oi([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Oi([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Oi([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Oi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Oi([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Oi([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Oi([Le.lights,Le.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Xr.physical={uniforms:Oi([Xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Qn={r:0,b:0,g:0},C3=new ft,w0=new lt;w0.set(-1,0,0,0,1,0,0,0,1);function R3(e,t,i,r,a,o){let s=new ct(0),n=a===!0?0:1,l,u,h=null,c=0,d=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let y=x.backgroundBlurriness>0;b=t.get(b,y)}return b}function g(x){let b=!1,y=f(x);y===null?m(s,n):y&&y.isColor&&(m(y,1),b=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(x,b){let y=f(b);y&&y.isCubeTexture?(u===void 0&&(u=new Di(new Ao(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Lo(Xr.backgroundCube.uniforms),vertexShader:Xr.backgroundCube.vertexShader,fragmentShader:Xr.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C3.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(w0),u.material.toneMapped=St.getTransfer(y.colorSpace)!==It,(h!==y||c!==y.version||d!==e.toneMapping)&&(u.material.needsUpdate=!0,h=y,c=y.version,d=e.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Di(new Po(2,2),new Tr({name:"BackgroundMaterial",uniforms:Lo(Xr.background.uniforms),vertexShader:Xr.background.vertexShader,fragmentShader:Xr.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||c!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,c=y.version,d=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Qn,h0(e)),i.buffers.color.setClear(Qn.r,Qn.g,Qn.b,b,o)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,b=1){s.set(x),n=b,m(s,n)},getClearAlpha:function(){return n},setClearAlpha:function(x){n=x,m(s,n)},render:g,addToRenderList:v,dispose:p}}function P3(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),o=a,s=!1;function n(P,I,z,D,B){let K=!1,G=c(P,D,z,I);o!==G&&(o=G,u(o.object)),K=f(P,D,z,B),K&&g(P,D,z,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,y(P,I,z,D),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function u(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function c(P,I,z,D){let B=D.wireframe===!0,K=r[I.id];K===void 0&&(K={},r[I.id]=K);let G=P.isInstancedMesh===!0?P.id:0,te=K[G];te===void 0&&(te={},K[G]=te);let Y=te[z.id];Y===void 0&&(Y={},te[z.id]=Y);let W=Y[B];return W===void 0&&(W=d(l()),Y[B]=W),W}function d(P){let I=[],z=[],D=[];for(let B=0;B<i;B++)I[B]=0,z[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,I,z,D){let B=o.attributes,K=I.attributes,G=0,te=z.getAttributes();for(let Y in te)if(te[Y].location>=0){let W=B[Y],ee=K[Y];if(ee===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function g(P,I,z,D){let B={},K=I.attributes,G=0,te=z.getAttributes();for(let Y in te)if(te[Y].location>=0){let W=K[Y];W===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),B[Y]=ee,G++}o.attributes=B,o.attributesNum=G,o.index=D}function v(){let P=o.newAttributes;for(let I=0,z=P.length;I<z;I++)P[I]=0}function m(P){p(P,0)}function p(P,I){let z=o.newAttributes,D=o.enabledAttributes,B=o.attributeDivisors;z[P]=1,D[P]===0&&(e.enableVertexAttribArray(P),D[P]=1),B[P]!==I&&(e.vertexAttribDivisor(P,I),B[P]=I)}function x(){let P=o.newAttributes,I=o.enabledAttributes;for(let z=0,D=I.length;z<D;z++)I[z]!==P[z]&&(e.disableVertexAttribArray(z),I[z]=0)}function b(P,I,z,D,B,K,G){G===!0?e.vertexAttribIPointer(P,I,z,B,K):e.vertexAttribPointer(P,I,z,D,B,K)}function y(P,I,z,D){v();let B=D.attributes,K=z.getAttributes(),G=I.defaultAttributeValues;for(let te in K){let Y=K[te];if(Y.location>=0){let W=B[te];if(W===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let ee=W.normalized,me=W.itemSize,J=t.get(W);if(J===void 0)continue;let se=J.buffer,be=J.type,Ie=J.bytesPerElement,ke=be===e.INT||be===e.UNSIGNED_INT||W.gpuType===jl;if(W.isInterleavedBufferAttribute){let ve=W.data,Ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Fe=W.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)p(Y.location+_e,ve.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);e.bindBuffer(e.ARRAY_BUFFER,se);for(let _e=0;_e<Y.locationSize;_e++)b(Y.location+_e,me/Y.locationSize,be,ee,Ze*Ie,(Fe+me/Y.locationSize*_e)*Ie,ke)}else{if(W.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)p(Y.location+ve,W.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ve=0;ve<Y.locationSize;ve++)m(Y.location+ve);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ve=0;ve<Y.locationSize;ve++)b(Y.location+ve,me/Y.locationSize,be,ee,me*Ie,me/Y.locationSize*ve*Ie,ke)}}else if(G!==void 0){let ee=G[te];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(Y.location,ee);break;case 3:e.vertexAttrib3fv(Y.location,ee);break;case 4:e.vertexAttrib4fv(Y.location,ee);break;default:e.vertexAttrib1fv(Y.location,ee)}}}}x()}function w(){R();for(let P in r){let I=r[P];for(let z in I){let D=I[z];for(let B in D){let K=D[B];for(let G in K)h(K[G].object),delete K[G];delete D[B]}}delete r[P]}}function A(P){if(r[P.id]===void 0)return;let I=r[P.id];for(let z in I){let D=I[z];for(let B in D){let K=D[B];for(let G in K)h(K[G].object),delete K[G];delete D[B]}}delete r[P.id]}function M(P){for(let I in r){let z=r[I];for(let D in z){let B=z[D];if(B[P.id]===void 0)continue;let K=B[P.id];for(let G in K)h(K[G].object),delete K[G];delete B[P.id]}}}function E(P){for(let I in r){let z=r[I],D=P.isInstancedMesh===!0?P.id:0,B=z[D];if(B!==void 0){for(let K in B){let G=B[K];for(let te in G)h(G[te].object),delete G[te];delete B[K]}delete z[D],Object.keys(z).length===0&&delete r[I]}}}function R(){N(),s=!0,o!==a&&(o=a,u(o.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:n,reset:R,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function L3(e,t,i){let r;function a(l){r=l}function o(l,u){e.drawArrays(r,l,u),i.update(u,r,1)}function s(l,u,h){h!==0&&(e.drawArraysInstanced(r,l,u,h),i.update(u,r,h))}function n(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,h);let c=0;for(let d=0;d<h;d++)c+=u[d];i.update(c,r,1)}this.setMode=a,this.render=o,this.renderInstances=s,this.renderMultiDraw=n}function D3(e,t,i,r){let a;function o(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(M){return!(M!==Mr&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(M){let E=M===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ii&&M!==kr&&!E&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",h=l(u);h!==u&&(Je("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let c=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&c===!1;i.reversedDepthBuffer===!0&&c===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&c===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:n,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:A}}function N3(e){let t=this,i=null,r=0,a=!1,o=!1,s=new la,n=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let f=c.length!==0||d||r!==0||a;return a=d,r=c.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(c,d){i=h(c,d,0)},this.setState=function(c,d,f){let g=c.clippingPlanes,v=c.clipIntersection,m=c.clipShadows,p=e.get(c);if(!a||g===null||g.length===0||o&&!m)o?h(null):u();else{let x=o?0:r,b=x*4,y=p.clippingState||null;l.value=y,y=h(g,d,b,f);for(let w=0;w!==b;++w)y[w]=i[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(c,d,f,g){let v=c!==null?c.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;n.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)s.copy(c[b]).applyMatrix4(x,n),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Th=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ao(5,5,5),a=new Tr({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Rt});a.uniforms.tEquirect.value=t;let o=new Di(r,a),s=t.minFilter;return t.minFilter===Ji&&(t.minFilter=ti),new bh(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(a)}},E0=256,U3=3,I3=20,T0=256,A0=16,F3=3,O3=new O,z3=new ct,C0=class bp{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bh(1,10,null),this._boxMesh=new Di(new Ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,o={}){let{size:s=256,position:n=O3}=o,l=this._renderer;this._setSize(s);let u=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(z3));let m=new bh(r,a,h);return m.position.copy(n),m.update(l,t),l.autoClear=c,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(E0,tm(t))}_fromTexture(t,i){t.mapping===Ba||t.mapping===ls?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=R0(t,!1,!1),r=Math.log2(t)-U3;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=R0(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,o=this._cubeCamera;a.material=r,o.renderTarget=t,o.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),o.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Ba||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B3(),this._integrationMaterial=k3());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(i/A0);for(let s=0;s<=r;s++){let n=bp.lodToRoughness(s,r);if(s>r-F3)o.roughness.value=n,this._renderCube(t,s,this._integrationMaterial);else{let l=n>0?Math.log2(i)+.5*Math.log2(6/(T0*Math.pow(n,4)))+.5:0;a.roughness.value=n,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=H3());let r=this._blurMaterial,a=r.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(o,0,r)}};function R0(e,t,i){return new Th(e,{minFilter:Ji,generateMipmaps:t,type:lr,colorSpace:hs,depthBuffer:i})}function As(e,t,i){return new Tr({name:e,uniforms:t,vertexShader:pt.cube_vert,fragmentShader:i,side:Zt,blending:Rt,depthTest:!1,depthWrite:!1})}function B3(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T0}u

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
	`)}function k3(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A0}},`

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
	`)}function H3(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I3}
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
	`)}function P0(){return As("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(){return As("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G3(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,f=!1){return d==null?null:f?s(d):o(d)}function o(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(t.has(d)){let g=t.get(d).texture;return n(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Th(g.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",u),n(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Vl||f===Wl,v=f===Ba||f===ls;if(g||v){let m=i.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return r===null&&(r=new C0(e)),m=g?r.fromEquirectangular(d,m):r.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,i.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&l(x)?(r===null&&(r=new C0(e)),m=g?r.fromEquirectangular(d):r.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,i.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function n(d,f){return f===Vl?d.mapping=Ba:f===Wl&&(d.mapping=ls),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=i.get(f);g!==void 0&&(i.delete(f),g.dispose())}function c(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:c}}function V3(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&_n("WebGLRenderer: "+r+" extension not supported."),a}}}function W3(e,t,i,r){let a={},o=new WeakMap,s=new FinalizationRegistry(g=>delete a[g]);function n(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",n),delete a[g.id],s.unregister(g);let v=o.get(g);v&&(t.remove(v),o.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function u(g,v){return a[v.id]!==void 0||(v.addEventListener("dispose",n),a[v.id]=new WeakRef(v),s.register(v,v.id,v),i.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function c(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Nd:Dd,y=new b(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let M=v.array;p=v.version;for(let E=0,R=0;E<x;E+=3){let N=M[E+0],P=M[E+1],I=M[E+2];w[R++]=N,w[R++]=P,w[R++]=P,w[R++]=I,w[R++]=I,w[R++]=N}}else{p=m.version;for(let M=0,E=0;M<x;M+=3){let R=M+0,N=M+1,P=M+2;w[E++]=R,w[E++]=N,w[E++]=N,w[E++]=P,w[E++]=P,w[E++]=R}}y.version=p;let A=o.get(g);A&&t.remove(A),o.set(g,y)}function d(g){let v=o.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&c(g)}else c(g);return o.get(g)}function f(){for(let g in a){let v=a[g].deref();v!==void 0&&l(v)}}return{get:u,update:h,getWireframeAttribute:d,dispose:f}}function X3(e,t,i){let r;function a(c){r=c}let o,s;function n(c){o=c.type,s=c.bytesPerElement}function l(c,d){e.drawElements(r,d,o,c*s),i.update(d,r,1)}function u(c,d,f){f!==0&&(e.drawElementsInstanced(r,d,o,c*s,f),i.update(d,r,f))}function h(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,o,c,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v];i.update(g,r,1)}this.setMode=a,this.setIndex=n,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function q3(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,s,n){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=n*(o/3);break;case e.LINES:i.lines+=n*(o/2);break;case e.LINE_STRIP:i.lines+=n*(o-1);break;case e.LINE_LOOP:i.lines+=n*o;break;case e.POINTS:i.points+=n*o;break;default:rt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function j3(e,t,i){let r=new WeakMap,a=new Ft;function o(s,n,l){let u=s.morphTargetInfluences,h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,c=h!==void 0?h.length:0,d=r.get(n);if(d===void 0||d.count!==c){let f=function(){E.dispose(),r.delete(n),n.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let g=n.morphAttributes.position!==void 0,v=n.morphAttributes.normal!==void 0,m=n.morphAttributes.color!==void 0,p=n.morphAttributes.position||[],x=n.morphAttributes.normal||[],b=n.morphAttributes.color||[],y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let w=n.attributes.position.count*y,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*A*4*c),E=new yd(M,w,A,c);E.type=kr,E.needsUpdate=!0;let R=y*4;for(let N=0;N<c;N++){let P=p[N],I=x[N],z=b[N],D=w*A*4*N;for(let B=0;B<P.count;B++){let K=B*R;g===!0&&(a.fromBufferAttribute(P,B),M[D+K+0]=a.x,M[D+K+1]=a.y,M[D+K+2]=a.z,M[D+K+3]=0),v===!0&&(a.fromBufferAttribute(I,B),M[D+K+4]=a.x,M[D+K+5]=a.y,M[D+K+6]=a.z,M[D+K+7]=0),m===!0&&(a.fromBufferAttribute(z,B),M[D+K+8]=a.x,M[D+K+9]=a.y,M[D+K+10]=a.z,M[D+K+11]=z.itemSize===4?a.w:1)}}d={count:c,texture:E,size:new Se(w,A)},r.set(n,d),n.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];let g=n.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:o}}function Y3(e,t,i,r,a){let o=new WeakMap;function s(u){let h=a.render.frame,c=u.geometry,d=t.get(u,c);if(o.get(d)!==h&&(t.update(d),o.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==h&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),o.set(u,h))),u.isSkinnedMesh){let f=u.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return d}function n(){o=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:n}}var K3={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[on]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function Q3(e,t,i,r,a,o){let s=new ur(t,i,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,l=null,u=null,h=new Gt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let c=new vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Di(h,c),f=new No(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,b=[],y=!1;this.setSize=function(w,A){s.setSize(w,A),n!==null&&n.setSize(w,A),l!==null&&l.setSize(w,A);for(let M=0;M<b.length;M++){let E=b[M];E.setSize&&E.setSize(w,A)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let A=s.width,M=s.height;b.length>0&&n===null&&(n=new ur(A,M,{type:lr,depthBuffer:!1,stencilBuffer:!1}),l=new ur(A,M,{type:lr,depthBuffer:!1,stencilBuffer:!1}));let E=a===!0&&b.some(R=>R.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&u===null&&(u=new ja(A,M),o===!0&&(u.format=ba,u.type=ho)),s.dispose(),s.depthTexture=E?u:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let R=0;R<b.length;R++){let N=b[R];N.setSize&&N.setSize(A,M),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(u)}},this.begin=function(w,A){if(m||w.toneMapping===ea&&b.length===0)return!1;if(x=A,A!==null){let M=A.width,E=A.height;(s.width!==M||s.height!==E)&&this.setSize(M,E)}return y===!1&&w.setRenderTarget(s),p=w.toneMapping,w.toneMapping=ea,!0},this.hasRenderPass=function(){return y},this.end=function(w,A){w.toneMapping=p,m=!0;let M=s,E=n;for(let R=0;R<b.length;R++){let N=b[R];N.enabled!==!1&&(N.render(w,E,M,A),N.needsSwap!==!1&&(M=E,E=E===n?l:n))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,c.defines={},St.getTransfer(g)===It&&(c.defines.SRGB_TRANSFER="");let R=K3[v];R&&(c.defines[R]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(x),w.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),n!==null&&n.dispose(),l!==null&&l.dispose(),h.dispose(),c.dispose()}}var D0=new er,N0=new ja(1,1),U0=new qd(1),I0=new yd,F0=new Hu,O0=new Xd,z0=[],B0=[],k0=new Float32Array(16),H0=new Float32Array(9),G0=new Float32Array(4);function Fo(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,o=z0[a];if(o===void 0&&(o=new Float32Array(a),z0[a]=o),t!==0){r.toArray(o,0);for(let s=1,n=0;s!==t;++s)n+=i,e[s].toArray(o,n)}return o}function hi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ci(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Zn(e,t){let i=B0[t];i===void 0&&(i=new Int32Array(t),B0[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Z3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function J3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hi(i,t))return;e.uniform2fv(this.addr,t),ci(i,t)}}function $3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(hi(i,t))return;e.uniform3fv(this.addr,t),ci(i,t)}}function e_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hi(i,t))return;e.uniform4fv(this.addr,t),ci(i,t)}}function t_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(hi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ci(i,t)}else{if(hi(i,r))return;G0.set(r),e.uniformMatrix2fv(this.addr,!1,G0),ci(i,r)}}function i_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(hi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ci(i,t)}else{if(hi(i,r))return;H0.set(r),e.uniformMatrix3fv(this.addr,!1,H0),ci(i,r)}}function r_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(hi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ci(i,t)}else{if(hi(i,r))return;k0.set(r),e.uniformMatrix4fv(this.addr,!1,k0),ci(i,r)}}function a_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function o_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hi(i,t))return;e.uniform2iv(this.addr,t),ci(i,t)}}function s_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hi(i,t))return;e.uniform3iv(this.addr,t),ci(i,t)}}function n_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hi(i,t))return;e.uniform4iv(this.addr,t),ci(i,t)}}function l_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function u_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hi(i,t))return;e.uniform2uiv(this.addr,t),ci(i,t)}}function h_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hi(i,t))return;e.uniform3uiv(this.addr,t),ci(i,t)}}function c_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hi(i,t))return;e.uniform4uiv(this.addr,t),ci(i,t)}}function Jn(e){return e.version===0&&(e.compareFunction=nd,e.needsUpdate=!0),e}function d_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?o=Jn(N0):o=D0,i.setTexture2D(t||o,a)}function f_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||F0,a)}function p_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Jn(U0):o=O0,i.setTextureCube(t||o,a)}function m_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||I0,a)}function g_(e){switch(e){case 5126:return Z3;case 35664:return J3;case 35665:return $3;case 35666:return e_;case 35674:return t_;case 35675:return i_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return s_;case 35669:case 35673:return n_;case 5125:return l_;case 36294:return u_;case 36295:return h_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function v_(e,t){e.uniform1fv(this.addr,t)}function __(e,t){let i=Fo(t,this.size,2);e.uniform2fv(this.addr,i)}function x_(e,t){let i=Fo(t,this.size,3);e.uniform3fv(this.addr,i)}function y_(e,t){let i=Fo(t,this.size,4);e.uniform4fv(this.addr,i)}function M_(e,t){let i=Fo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function S_(e,t){let i=Fo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function b_(e,t){let i=Fo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function w_(e,t){e.uniform1iv(this.addr,t)}function E_(e,t){e.uniform2iv(this.addr,t)}function T_(e,t){e.uniform3iv(this.addr,t)}function A_(e,t){e.uniform4iv(this.addr,t)}function C_(e,t){e.uniform1uiv(this.addr,t)}function R_(e,t){e.uniform2uiv(this.addr,t)}function P_(e,t){e.uniform3uiv(this.addr,t)}function L_(e,t){e.uniform4uiv(this.addr,t)}function D_(e,t,i){let r=this.cache,a=t.length,o=Zn(i,a);hi(r,o)||(e.uniform1iv(this.addr,o),ci(r,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=Jn(N0):s=D0;for(let n=0;n!==a;++n)i.setTexture2D(t[n]||s,o[n])}function N_(e,t,i){let r=this.cache,a=t.length,o=Zn(i,a);hi(r,o)||(e.uniform1iv(this.addr,o),ci(r,o));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||F0,o[s])}function U_(e,t,i){let r=this.cache,a=t.length,o=Zn(i,a);hi(r,o)||(e.uniform1iv(this.addr,o),ci(r,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Jn(U0):s=O0;for(let n=0;n!==a;++n)i.setTextureCube(t[n]||s,o[n])}function I_(e,t,i){let r=this.cache,a=t.length,o=Zn(i,a);hi(r,o)||(e.uniform1iv(this.addr,o),ci(r,o));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||I0,o[s])}function F_(e){switch(e){case 5126:return v_;case 35664:return __;case 35665:return x_;case 35666:return y_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return R_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return I_}}var O_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},z_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},B_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function V0(e,t){e.seq.push(t),e.map[t.id]=t}function k_(e,t,i){let r=e.name,a=r.length;for(Ah.lastIndex=0;;){let o=Ah.exec(r),s=Ah.lastIndex,n=o[1],l=o[2]==="]",u=o[3];if(l&&(n=n|0),u===void 0||u==="["&&s+2===a){V0(i,u===void 0?new O_(n,e,t):new z_(n,e,t));break}else{let h=i.map[n];h===void 0&&(h=new B_(n),V0(i,h)),i=h}}}var $n=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let s=e.getActiveUniform(t,o),n=e.getUniformLocation(t,s.name);k_(s,n,this)}let r=[],a=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,o=t.length;a!==o;++a){let s=t[a],n=i[s.id];n.needsUpdate!==!1&&s.setValue(e,n.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function W0(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var H_=37297,G_=0;function V_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),o=Math.min(t+6,i.length);for(let s=a;s<o;s++){let n=s+1;r.push(`${n===t?">":" "} ${n}: ${i[s]}`)}return r.join(`
`)}var X0=new lt;function W_(e){St._getMatrix(X0,St.workingColorSpace,e);let t=`mat3( ${X0.elements.map(i=>i.toFixed(4))} )`;switch(St.getTransfer(e)){case gn:return[t,"LinearTransferOETF"];case It:return[t,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function q0(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let s=parseInt(o[1]);return i.toUpperCase()+`

`+a+`

`+V_(e.getShaderSource(t),s)}else return a}function X_(e,t){let i=W_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[Gc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[on]:"ACESFilmic",[qc]:"AgX",[jc]:"Neutral",[Xc]:"Custom"};function j_(e,t){let i=q_[t];return i===void 0?(Je("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var el=new O;function Y_(){St.getLuminanceCoefficients(el);let e=el.x.toFixed(4),t=el.y.toFixed(4),i=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Q_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Z_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let o=e.getActiveAttrib(t,a),s=o.name,n=1;o.type===e.FLOAT_MAT2&&(n=2),o.type===e.FLOAT_MAT3&&(n=3),o.type===e.FLOAT_MAT4&&(n=4),i[s]={type:o.type,location:e.getAttribLocation(t,s),locationSize:n}}return i}function Cs(e){return e!==""}function j0(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Y0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(J_,$_)}function $_(e,t){let i=pt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(i)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(e){return e.replace(ex,tx)}function tx(e,t,i,r){let a="";for(let o=parseInt(t);o<parseInt(i);o++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Q0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ix={[or]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function rx(e){return ix[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[ls]:"ENVMAP_MODE_REFRACTION"};function ox(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function nx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":sx[e.combine]||"ENVMAP_BLENDING_NONE"}function lx(e,t,i,r){let a=e.getContext(),o=i.defines,s=i.vertexShader,n=i.fragmentShader,l=rx(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(i),c=nx(i),d=K_(i),f=Q_(o),g=a.createProgram(),v,m,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Cs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(v=[Q0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[Q0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ea?"#define TONE_MAPPING":"",i.toneMapping!==ea?pt.tonemapping_pars_fragment:"",i.toneMapping!==ea?j_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,X_("linearToOutputTexel",i.outputColorSpace),Y_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Cs).join(`
`)),s=Ch(s),s=j0(s,i),s=Y0(s,i),n=Ch(n),n=j0(n,i),n=Y0(n,i),s=K0(s),n=K0(n),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",i.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+s,b=p+m+n,y=W0(a,a.VERTEX_SHADER,x),w=W0(a,a.FRAGMENT_SHADER,b);a.attachShader(g,y),a.attachShader(g,w),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function A(N){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(g)||"",I=a.getShaderInfoLog(y)||"",z=a.getShaderInfoLog(w)||"",D=P.trim(),B=I.trim(),K=z.trim(),G=!0,te=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,y,w);else{let Y=q0(a,y,"vertex"),W=q0(a,w,"fragment");rt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+D+`
`+Y+`
`+W)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(B===""||K==="")&&(te=!1);te&&(N.diagnostics={runnable:G,programLog:D,vertexShader:{log:B,prefix:v},fragmentShader:{log:K,prefix:m}})}a.deleteShader(y),a.deleteShader(w),M=new $n(a,g),E=Z_(a,g)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(g,H_)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var ux=0,hx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cx(e),t.set(e,i)),i}},cx=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function dx(e){return e===ka||e===dn||e===fn}function fx(e,t,i,r,a,o){let s=new wd,n=new hx,l=new Set,u=[],h=new Map,c=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,R,N,P,I){let z=N.fog,D=P.geometry,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=t.get(M.envMap||B,K),te=d[M.type],Y=r.precision;M.precision!==null&&(Y=r.getMaxPrecision(M.precision),Y!==M.precision&&Je("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=W!==void 0?W.length:0,me=0;D.morphAttributes.position!==void 0&&(me=1),D.morphAttributes.normal!==void 0&&(me=2),D.morphAttributes.color!==void 0&&(me=3);let J,se,be,Ie;if(te){let Be=Xr[te];J=Be.vertexShader,se=Be.fragmentShader}else{J=M.vertexShader,se=M.fragmentShader;let Be=n.getVertexShaderStage(M),Yt=n.getFragmentShaderStage(M);n.update(M,Be,Yt),be=Be.id,Ie=Yt.id}let ke=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ze=P.isInstancedMesh===!0,Fe=P.isBatchedMesh===!0,_e=!!M.map,Xe=!!M.matcap,oe=!!G,ce=oe&&G.isPMREMTexture===!0,le=!!M.aoMap,ye=!!M.lightMap,we=!!M.bumpMap&&M.wireframe===!1,Ne=!!M.normalMap,Oe=!!M.displacementMap,$e=!!M.emissiveMap,nt=!!M.metalnessMap,ut=!!M.roughnessMap,k=M.anisotropy>0,Lt=M.clearcoat>0,Ye=M.diffuseRoughness>0,wt=M.dispersion>0,Te=M.retroreflectivity>0,Mt=M.iridescence>0,We=M.sheen>0,Ke=M.transmission>0,Wt=k&&!!M.anisotropyMap,L=Lt&&!!M.clearcoatMap,T=Lt&&!!M.clearcoatNormalMap,q=Lt&&!!M.clearcoatRoughnessMap,de=Ye&&!!M.diffuseRoughnessMap,ie=Mt&&!!M.iridescenceMap,xe=Mt&&!!M.iridescenceThicknessMap,Ce=We&&!!M.sheenColorMap,V=We&&!!M.sheenRoughnessMap,X=!!M.specularMap,ae=!!M.specularColorMap,F=!!M.specularIntensityMap,Z=Ke&&!!M.transmissionMap,ne=Ke&&!!M.thicknessMap,ue=!!M.gradientMap,fe=!!M.alphaMap,Me=M.alphaTest>0,Ve=!!M.alphaHash,pe=!!M.extensions,ot=ea;M.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ot=e.toneMapping);let qe=ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Et={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:se,defines:M.defines,customVertexShaderID:be,customFragmentShaderID:Ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:Fe,batchingColor:Fe&&P._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&P.instanceColor!==null,instancingMorph:Ze&&P.morphTexture!==null,outputColorSpace:ke===null?e.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:Xe,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:ce,envMapMaxLod:ce?qe.length-1:null,envMapSize:ce?qe[0].width:null,aoMap:le,lightMap:ye,bumpMap:we,normalMap:Ne,displacementMap:Oe,emissiveMap:$e,normalMapObjectSpace:Ne&&M.normalMapType===Hp,normalMapTangentSpace:Ne&&M.normalMapType===mn,packedNormalMap:Ne&&M.normalMapType===mn&&dx(M.normalMap.format),metalnessMap:nt,roughnessMap:ut,anisotropy:k,anisotropyMap:Wt,clearcoat:Lt,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Ye,diffuseRoughnessMap:de,dispersion:wt,retroreflection:Te,iridescence:Mt,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:We,sheenColorMap:Ce,sheenRoughnessMap:V,specularMap:X,specularColorMap:ae,specularIntensityMap:F,transmission:Ke,transmissionMap:Z,thicknessMap:ne,gradientMap:ue,opaque:M.transparent===!1&&M.blending===yr&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:Ve,combine:M.combine,mapUv:_e&&f(M.map.channel),aoMapUv:le&&f(M.aoMap.channel),lightMapUv:ye&&f(M.lightMap.channel),bumpMapUv:we&&f(M.bumpMap.channel),normalMapUv:Ne&&f(M.normalMap.channel),displacementMapUv:Oe&&f(M.displacementMap.channel),emissiveMapUv:$e&&f(M.emissiveMap.channel),metalnessMapUv:nt&&f(M.metalnessMap.channel),roughnessMapUv:ut&&f(M.roughnessMap.channel),anisotropyMapUv:Wt&&f(M.anisotropyMap.channel),clearcoatMapUv:L&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(M.sheenRoughnessMap.channel),specularMapUv:X&&f(M.specularMap.channel),specularColorMapUv:ae&&f(M.specularColorMap.channel),specularIntensityMapUv:F&&f(M.specularIntensityMap.channel),transmissionMapUv:Z&&f(M.transmissionMap.channel),thicknessMapUv:ne&&f(M.thicknessMap.channel),alphaMapUv:fe&&f(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ne||k),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(_e||fe),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:me,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:I.filter(Be=>Be.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===It,decodeVideoTextureEmissive:$e&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===It,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ht,flipSided:M.side===Zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&M.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function v(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(E,M),p(E,M),E.push(e.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function p(M,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.diffuseRoughness&&s.enable(25),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),M.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),M.push(s.mask)}function x(M){let E=d[M.type],R;if(E){let N=Xr[E];R=yh.clone(N.uniforms)}else R=M.uniforms;return R}function b(M,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new lx(e,E,M,a),u.push(R),h.set(E,R)),R}function y(M){if(--M.usedTimes===0){let E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){n.remove(M)}function A(){n.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:A}}function px(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let n=e.get(s);return n===void 0&&(n={},e.set(s,n)),n}function r(s){e.delete(s)}function a(s,n,l){e.get(s)[n]=l}function o(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:o}}function mx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Z0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function J0(){let e=[],t=0,i=[],r=[],a=[];function o(){t=0,i.length=0,r.length=0,a.length=0}function s(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function n(d,f,g,v,m,p){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},e[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=s(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=p),t++,x}function l(d,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let b=n(d,f,g,v,m,p);g.transmission>0?r.push(b):g.transparent===!0?a.push(b):i.push(b)}function u(d,f,g,v,m,p){let x=n(d,f,g,v,m,p);g.transmission>0?r.unshift(x):g.transparent===!0?a.unshift(x):i.unshift(x)}function h(d,f){i.length>1&&i.sort(d||mx),r.length>1&&r.sort(f||Z0),a.length>1&&a.sort(f||Z0)}function c(){for(let d=t,f=e.length;d<f;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:o,push:l,unshift:u,finish:c,sort:h}}function gx(){let e=new WeakMap;function t(r,a){let o=e.get(r),s;return o===void 0?(s=new J0,e.set(r,[s])):a>=o.length?(s=new J0,o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function vx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new O,color:new ct};break;case"SpotLight":i={position:new O,direction:new O,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new ct,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":i={color:new ct,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=i,i}}}function _x(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var xx=0;function yx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Mx(e){let t=new vx,i=_x(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new O);let a=new O,o=new ft,s=new ft;function n(u){let h=0,c=0,d=0;for(let I=0;I<9;I++)r.probe[I].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,b=0,y=0,w=0,A=0,M=0,E=0,R=0,N=0;u.sort(yx);for(let I=0,z=u.length;I<z;I++){let D=u[I],B=D.color,K=D.intensity,G=D.distance,te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ka?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*K,c+=B.g*K,d+=B.b*K;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(D.sh.coefficients[Y],K);N++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,ee=i.get(D);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),r.sunShadow[g]=ee,r.sunShadowMap[g]=te;let me=W.getViewportCount();for(let J=0;J<me;J++)r.sunShadowMatrix[v+J]=W.getMatrix(J),r.sunShadowCascade[v+J]=W._cascadeData[J];v+=me,g++}r.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,ee=i.get(D);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,r.directionalShadow[m]=ee,r.directionalShadowMap[m]=te,r.directionalShadowMatrix[m]=D.shadow.matrix,w++}r.directional[m]=Y,m++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(B).multiplyScalar(K),Y.distance=G,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,r.spot[x]=Y;let W=D.shadow;if(D.map&&(r.spotLightMap[E]=D.map,E++,W.updateMatrices(D),D.castShadow&&R++),r.spotLightMatrix[x]=W.matrix,D.castShadow){let ee=i.get(D);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,r.spotShadow[x]=ee,r.spotShadowMap[x]=te,M++}x++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(B).multiplyScalar(K),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),r.rectArea[b]=Y,b++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let W=D.shadow,ee=i.get(D);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,r.pointShadow[p]=ee,r.pointShadowMap[p]=te,r.pointShadowMatrix[p]=D.shadow.matrix,A++}r.point[p]=Y,p++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(K),Y.groundColor.copy(D.groundColor).multiplyScalar(K),r.hemi[y]=Y,y++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=c,r.ambient[2]=d;let P=r.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==b||P.hemiLength!==y||P.numSunShadows!==g||P.numDirectionalShadows!==w||P.numPointShadows!==A||P.numSpotShadows!==M||P.numSpotMaps!==E||P.numLightProbes!==N)&&(r.sun.length=f,r.directional.length=m,r.spot.length=x,r.rectArea.length=b,r.point.length=p,r.hemi.length=y,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.directionalShadowMatrix.length=w,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+E-R,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=N,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=b,P.hemiLength=y,P.numSunShadows=g,P.numDirectionalShadows=w,P.numPointShadows=A,P.numSpotShadows=M,P.numSpotMaps=E,P.numLightProbes=N,r.version=xx++)}function l(u,h){let c=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,b=u.length;x<b;x++){let y=u[x];if(y.isSunLight){let w=r.sun[c];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),c++}else if(y.isDirectionalLight){let w=r.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),d++}else if(y.isSpotLight){let w=r.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=r.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),s.identity(),o.copy(y.matrixWorld),o.premultiply(p),s.extractRotation(o),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){let w=r.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=r.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:n,setupView:l,state:r}}function $0(e){let t=new Mx(e),i=[],r=[],a=[];function o(c){h.camera=c,i.length=0,r.length=0,a.length=0}function s(c){c.isLightProbeGrid?a.push(c):i.push(c)}function n(c){r.push(c)}function l(){t.setup(i),a.sort((c,d)=>c.priority-d.priority||c.id-d.id)}function u(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:n}}function Sx(e){let t=new WeakMap;function i(a,o=0){let s=t.get(a),n;return s===void 0?(n=new $0(e),t.set(a,[n])):o>=s.length?(n=new $0(e),s.push(n)):n=s[o],n}function r(){t=new WeakMap}return{get:i,dispose:r}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Tx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ef=new ft,Rs=new O,Rh=new O;function Ax(e,t,i){let r=new To,a=new Se,o=new Se,s=new Ft,n=new xg,l=new yg,u={},h=i.maxTextureSize,c={[sr]:Zt,[Zt]:sr,[ht]:ht},d=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Di(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let p=this.type;this.render=function(A,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===zr&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=e.getRenderTarget(),N=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Rt),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==this.type;z&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=A.length;D<B;D++){let K=A[D],G=K.shadow;if(G===void 0){Je("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let te=G.getFrameExtents();a.multiply(te),o.copy(G.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(o.x=Math.floor(h/te.x),a.x=o.x*te.x,G.mapSize.x=o.x),a.y>h&&(o.y=Math.floor(h/te.y),a.y=o.y*te.y,G.mapSize.y=o.y));let Y=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===xr){if(K.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ur(a.x,a.y,{format:ka,type:lr,minFilter:ti,magFilter:ti,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new ja(a.x,a.y,kr),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=Sa,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Si,G.map.depthTexture.magFilter=Si}else K.isPointLight?(G.map=new Th(a.x),G.map.depthTexture=new qd(a.x,Br)):(G.map=new ur(a.x,a.y),G.map.depthTexture=new ja(a.x,a.y,Br)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=Sa,this.type===or?(G.map.depthTexture.compareFunction=Y?sd:od,G.map.depthTexture.minFilter=ti,G.map.depthTexture.magFilter=ti):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Si,G.map.depthTexture.magFilter=Si);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,E);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let me=0;me<W;me++){let J=G.getCamera(me);if(K.isPointLight){let se=G.camera,be=G.matrix,Ie=K.distance||se.far;Ie!==se.far&&(se.far=Ie,se.updateProjectionMatrix()),Rs.setFromMatrixPosition(K.matrixWorld),se.position.copy(Rs),Rh.copy(se.position),Rh.add(Ex[me]),se.up.copy(Tx[me]),se.lookAt(Rh),se.updateMatrixWorld(),be.makeTranslation(-Rs.x,-Rs.y,-Rs.z),ef.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ef,se.coordinateSystem,se.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,me),e.clear();else{me===0&&(e.setRenderTarget(G.map),e.clear());let se=G.getViewport(me);s.set(o.x*se.x,o.y*se.y,o.x*se.z,o.y*se.w),I.viewport(s)}r=G.getFrustum(me),y(M,E,J,K,ee,this.type)}G.isPointLightShadow!==!0&&this.type===xr&&x(G,E),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(R,N,P)};function x(A,M){let E=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ur(a.x,a.y,{format:ka,type:lr}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(M,null,E,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(M,null,E,f,v,null)}function b(A,M,E,R){let N=null,P=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)N=P;else if(N=E.isPointLight===!0?l:n,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=N.uuid,z=M.uuid,D=u[I];D===void 0&&(D={},u[I]=D);let B=D[z];B===void 0&&(B=N.clone(),D[z]=B,M.addEventListener("dispose",w)),N=B}if(N.visible=M.visible,N.wireframe=M.wireframe,R===xr?N.side=M.shadowSide!==null?M.shadowSide:M.side:N.side=M.shadowSide!==null?M.shadowSide:c[M.side],N.alphaMap=M.alphaMap,N.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,N.map=M.map,N.clipShadows=M.clipShadows,N.clippingPlanes=M.clippingPlanes,N.clipIntersection=M.clipIntersection,N.displacementMap=M.displacementMap,N.displacementScale=M.displacementScale,N.displacementBias=M.displacementBias,N.wireframeLinewidth=M.wireframeLinewidth,N.linewidth=M.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let I=e.properties.get(N);I.light=E}return N}function y(A,M,E,R,N,P){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===xr)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let z=t.update(A),D=A.material;if(Array.isArray(D)){let B=z.groups;for(let K=0,G=B.length;K<G;K++){let te=B[K],Y=D[te.materialIndex];if(Y&&Y.visible){let W=b(A,Y,R,P);A.onBeforeShadow(e,A,M,E,z,W,te),e.renderBufferDirect(E,null,z,W,A,te),A.onAfterShadow(e,A,M,E,z,W,te)}}}else if(D.visible){let B=b(A,D,R,P);A.onBeforeShadow(e,A,M,E,z,B,null),e.renderBufferDirect(E,null,z,B,A,null),A.onAfterShadow(e,A,M,E,z,B,null)}}let I=A.children;for(let z=0,D=I.length;z<D;z++)y(I[z],M,E,R,N,P)}function w(A){A.target.removeEventListener("dispose",w);for(let M in u){let E=u[M],R=A.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Cx(e,t){function i(){let F=!1,Z=new Ft,ne=null,ue=new Ft(0,0,0,0);return{setMask:function(fe){ne!==fe&&!F&&(e.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){F=fe},setClear:function(fe,Me,Ve,pe,ot){ot===!0&&(fe*=pe,Me*=pe,Ve*=pe),Z.set(fe,Me,Ve,pe),ue.equals(Z)===!1&&(e.clearColor(fe,Me,Ve,pe),ue.copy(Z))},reset:function(){F=!1,ne=null,ue.set(-1,0,0,0)}}}function r(){let F=!1,Z=!1,ne=null,ue=null,fe=null;return{setReversed:function(Me){if(Z!==Me){let Ve=t.get("EXT_clip_control");Me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Z=Me;let pe=fe;fe=null,this.setClear(pe)}},getReversed:function(){return Z},setTest:function(Me){Me?ve(e.DEPTH_TEST):Ze(e.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!F&&(e.depthMask(Me),ne=Me)},setFunc:function(Me){if(Z&&(Me=$p[Me]),ue!==Me){switch(Me){case Il:e.depthFunc(e.NEVER);break;case Fl:e.depthFunc(e.ALWAYS);break;case Ol:e.depthFunc(e.LESS);break;case ns:e.depthFunc(e.LEQUAL);break;case zl:e.depthFunc(e.EQUAL);break;case Bl:e.depthFunc(e.GEQUAL);break;case kl:e.depthFunc(e.GREATER);break;case Hl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Me}},setLocked:function(Me){F=Me},setClear:function(Me){fe!==Me&&(fe=Me,Z&&(Me=1-Me),e.clearDepth(Me))},reset:function(){F=!1,ne=null,ue=null,fe=null,Z=!1}}}function a(){let F=!1,Z=null,ne=null,ue=null,fe=null,Me=null,Ve=null,pe=null,ot=null;return{setTest:function(qe){F||(qe?ve(e.STENCIL_TEST):Ze(e.STENCIL_TEST))},setMask:function(qe){Z!==qe&&!F&&(e.stencilMask(qe),Z=qe)},setFunc:function(qe,Et,Be){(ne!==qe||ue!==Et||fe!==Be)&&(e.stencilFunc(qe,Et,Be),ne=qe,ue=Et,fe=Be)},setOp:function(qe,Et,Be){(Me!==qe||Ve!==Et||pe!==Be)&&(e.stencilOp(qe,Et,Be),Me=qe,Ve=Et,pe=Be)},setLocked:function(qe){F=qe},setClear:function(qe){ot!==qe&&(e.clearStencil(qe),ot=qe)},reset:function(){F=!1,Z=null,ne=null,ue=null,fe=null,Me=null,Ve=null,pe=null,ot=null}}}let o=new i,s=new r,n=new a,l={},u=new WeakMap,h={},c={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,b=null,y=null,w=null,A=null,M=null,E=new ct(0,0,0),R=0,N=!1,P=null,I=null,z=null,D=null,B=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,te=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=te>=2);let W=null,ee={},me=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),se=new Ft().fromArray(me),be=new Ft().fromArray(J);function Ie(F,Z,ne,ue){let fe=new Uint8Array(4),Me=e.createTexture();e.bindTexture(F,Me),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ve=0;Ve<ne;Ve++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(Z+Ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return Me}let ke={};ke[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ke[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ke[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),n.setClear(0),ve(e.DEPTH_TEST),s.setFunc(ns),we(!1),Ne(Fr),ve(e.CULL_FACE),le(Rt);function ve(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function Ze(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Fe(F,Z){return d[F]!==Z?(e.bindFramebuffer(F,Z),d[F]=Z,F===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Z),F===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Z),!0):!1}function _e(F,Z){let ne=g,ue=!1;if(F){ne=f.get(Z),ne===void 0&&(ne=[],f.set(Z,ne));let fe=F.textures;if(ne.length!==fe.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,Ve=fe.length;Me<Ve;Me++)ne[Me]=e.COLOR_ATTACHMENT0+Me;ne.length=fe.length,ue=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ue=!0);ue&&e.drawBuffers(ne)}function Xe(F){return v!==F?(e.useProgram(F),v=F,!0):!1}let oe={[Ma]:e.FUNC_ADD,[Ae]:e.FUNC_SUBTRACT,[et]:e.FUNC_REVERSE_SUBTRACT};oe[vi]=e.MIN,oe[Xi]=e.MAX;let ce={[qi]:e.ZERO,[nr]:e.ONE,[tn]:e.SRC_COLOR,[an]:e.SRC_ALPHA,[Dp]:e.SRC_ALPHA_SATURATE,[Pp]:e.DST_COLOR,[Cp]:e.DST_ALPHA,[rn]:e.ONE_MINUS_SRC_COLOR,[ss]:e.ONE_MINUS_SRC_ALPHA,[Lp]:e.ONE_MINUS_DST_COLOR,[Rp]:e.ONE_MINUS_DST_ALPHA,[Np]:e.CONSTANT_COLOR,[Up]:e.ONE_MINUS_CONSTANT_COLOR,[Ip]:e.CONSTANT_ALPHA,[Fp]:e.ONE_MINUS_CONSTANT_ALPHA};function le(F,Z,ne,ue,fe,Me,Ve,pe,ot,qe){if(F===Rt){m===!0&&(Ze(e.BLEND),m=!1);return}if(m===!1&&(ve(e.BLEND),m=!0),F!==os){if(F!==p||qe!==N){if((x!==Ma||w!==Ma)&&(e.blendEquation(e.FUNC_ADD),x=Ma,w=Ma),qe)switch(F){case yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $r:e.blendFunc(e.ONE,e.ONE);break;case $s:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case en:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt("WebGLState: Invalid blending: ",F);break}else switch(F){case yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $r:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $s:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case en:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",F);break}b=null,y=null,A=null,M=null,E.set(0,0,0),R=0,p=F,N=qe}return}fe=fe||Z,Me=Me||ne,Ve=Ve||ue,(Z!==x||fe!==w)&&(e.blendEquationSeparate(oe[Z],oe[fe]),x=Z,w=fe),(ne!==b||ue!==y||Me!==A||Ve!==M)&&(e.blendFuncSeparate(ce[ne],ce[ue],ce[Me],ce[Ve]),b=ne,y=ue,A=Me,M=Ve),(pe.equals(E)===!1||ot!==R)&&(e.blendColor(pe.r,pe.g,pe.b,ot),E.copy(pe),R=ot),p=F,N=!1}function ye(F,Z){F.side===ht?Ze(e.CULL_FACE):ve(e.CULL_FACE);let ne=F.side===Zt;Z&&(ne=!ne),we(ne),F.blending===yr&&F.transparent===!1?le(Rt):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),o.setMask(F.colorWrite);let ue=F.stencilWrite;n.setTest(ue),ue&&(n.setMask(F.stencilWriteMask),n.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),n.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){P!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),P=F)}function Ne(F){F!==Qt?(ve(e.CULL_FACE),F!==I&&(F===Fr?e.cullFace(e.BACK):F===Or?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ze(e.CULL_FACE),I=F}function Oe(F){F!==z&&(G&&e.lineWidth(F),z=F)}function $e(F,Z,ne){F?(ve(e.POLYGON_OFFSET_FILL),(D!==Z||B!==ne)&&(D=Z,B=ne,s.getReversed()&&(Z=-Z,ne=-ne),e.polygonOffset(Z,ne))):Ze(e.POLYGON_OFFSET_FILL)}function nt(F){F?ve(e.SCISSOR_TEST):Ze(e.SCISSOR_TEST)}function ut(F){F===void 0&&(F=e.TEXTURE0+K-1),W!==F&&(e.activeTexture(F),W=F)}function k(F,Z,ne){ne===void 0&&(W===null?ne=e.TEXTURE0+K-1:ne=W);let ue=ee[ne];ue===void 0&&(ue={type:void 0,texture:void 0},ee[ne]=ue),(ue.type!==F||ue.texture!==Z)&&(W!==ne&&(e.activeTexture(ne),W=ne),e.bindTexture(F,Z||ke[F]),ue.type=F,ue.texture=Z)}function Lt(){let F=ee[W];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ye(){try{e.compressedTexImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function wt(){try{e.compressedTexImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Te(){try{e.texSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Mt(){try{e.texSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ke(){try{e.compressedTexSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Wt(){try{e.texStorage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function L(){try{e.texStorage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function T(){try{e.texImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function q(){try{e.texImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function de(F){return c[F]!==void 0?c[F]:e.getParameter(F)}function ie(F,Z){c[F]!==Z&&(e.pixelStorei(F,Z),c[F]=Z)}function xe(F){se.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function Ce(F){be.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),be.copy(F))}function V(F,Z){let ne=u.get(Z);ne===void 0&&(ne=new WeakMap,u.set(Z,ne));let ue=ne.get(F);ue===void 0&&(ue=e.getUniformBlockIndex(Z,F.name),e.uniformBlockBinding(Z,ue,ue),ne.set(F,ue))}function X(F,Z,ne){let ue=u.get(Z).get(F);l[ue]!==ne&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,ne),l[ue]=ne)}function ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},c={},W=null,ee={},d={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,b=null,y=null,w=null,A=null,M=null,E=new ct(0,0,0),R=0,N=!1,P=null,I=null,z=null,D=null,B=null,se.set(0,0,e.canvas.width,e.canvas.height),be.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),n.reset()}return{buffers:{color:o,depth:s,stencil:n},enable:ve,disable:Ze,bindFramebuffer:Fe,drawBuffers:_e,useProgram:Xe,setBlending:le,setMaterial:ye,setFlipSided:we,setCullFace:Ne,setLineWidth:Oe,setPolygonOffset:$e,setScissorTest:nt,activeTexture:ut,bindTexture:k,unbindTexture:Lt,compressedTexImage2D:Ye,compressedTexImage3D:wt,texImage2D:T,texImage3D:q,pixelStorei:ie,getParameter:de,updateUBOMapping:V,uniformBlockBinding:X,texStorage2D:Wt,texStorage3D:L,texSubImage2D:Te,texSubImage3D:Mt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:xe,viewport:Ce,reset:ae}}function Rx(e,t,i,r,a,o,s){let n=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,h=new WeakMap,c=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return m?new OffscreenCanvas(L,T):vn("canvas")}function x(L,T,q){let de=1,ie=Wt(L);if((ie.width>q||ie.height>q)&&(de=q/Math.max(ie.width,ie.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(de*ie.width),Ce=Math.floor(de*ie.height);d===void 0&&(d=p(xe,Ce));let V=T?p(xe,Ce):d;return V.width=xe,V.height=Ce,V.getContext("2d").drawImage(L,0,0,xe,Ce),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+xe+"x"+Ce+")."),V}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function b(L){return L.generateMipmaps}function y(L){e.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(L,T,q,de,ie,xe=!1){if(L!==null){if(e[L]!==void 0)return e[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ce;de&&(Ce=t.get("EXT_texture_norm16"),Ce||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=T;if(T===e.RED&&(q===e.FLOAT&&(V=e.R32F),q===e.HALF_FLOAT&&(V=e.R16F),q===e.UNSIGNED_BYTE&&(V=e.R8),q===e.UNSIGNED_SHORT&&Ce&&(V=Ce.R16_EXT),q===e.SHORT&&Ce&&(V=Ce.R16_SNORM_EXT)),T===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(V=e.R8UI),q===e.UNSIGNED_SHORT&&(V=e.R16UI),q===e.UNSIGNED_INT&&(V=e.R32UI),q===e.BYTE&&(V=e.R8I),q===e.SHORT&&(V=e.R16I),q===e.INT&&(V=e.R32I)),T===e.RG&&(q===e.FLOAT&&(V=e.RG32F),q===e.HALF_FLOAT&&(V=e.RG16F),q===e.UNSIGNED_BYTE&&(V=e.RG8),q===e.UNSIGNED_SHORT&&Ce&&(V=Ce.RG16_EXT),q===e.SHORT&&Ce&&(V=Ce.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(V=e.RG8UI),q===e.UNSIGNED_SHORT&&(V=e.RG16UI),q===e.UNSIGNED_INT&&(V=e.RG32UI),q===e.BYTE&&(V=e.RG8I),q===e.SHORT&&(V=e.RG16I),q===e.INT&&(V=e.RG32I)),T===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(V=e.RGB8UI),q===e.UNSIGNED_SHORT&&(V=e.RGB16UI),q===e.UNSIGNED_INT&&(V=e.RGB32UI),q===e.BYTE&&(V=e.RGB8I),q===e.SHORT&&(V=e.RGB16I),q===e.INT&&(V=e.RGB32I)),T===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),q===e.UNSIGNED_INT&&(V=e.RGBA32UI),q===e.BYTE&&(V=e.RGBA8I),q===e.SHORT&&(V=e.RGBA16I),q===e.INT&&(V=e.RGBA32I)),T===e.RGB&&(q===e.UNSIGNED_SHORT&&Ce&&(V=Ce.RGB16_EXT),q===e.SHORT&&Ce&&(V=Ce.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),T===e.RGBA){let X=xe?gn:St.getTransfer(ie);q===e.FLOAT&&(V=e.RGBA32F),q===e.HALF_FLOAT&&(V=e.RGBA16F),q===e.UNSIGNED_BYTE&&(V=X===It?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&Ce&&(V=Ce.RGBA16_EXT),q===e.SHORT&&Ce&&(V=Ce.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function M(L,T){let q;return L?T===null||T===Br||T===ho?q=e.DEPTH24_STENCIL8:T===kr?q=e.DEPTH32F_STENCIL8:T===us&&(q=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Br||T===ho?q=e.DEPTH_COMPONENT24:T===kr?q=e.DEPTH_COMPONENT32F:T===us&&(q=e.DEPTH_COMPONENT16),q}function E(L,T){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Si&&L.minFilter!==ti?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){let T=new WeakRef(L);r.get(L).__ref=T,g.add(T),v.register(L,T,T)}function N(L){let T=r.get(L).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function P(L){z(L.target)}function I(L){D(L.target)}function z(L){L.removeEventListener("dispose",P),N(L),K(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&c.delete(L)}function D(L){L.removeEventListener("dispose",I),N(L),te(L)}function B(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):z(T))}g.clear(),c.clear()}function K(L){let T=r.get(L);if(T.__webglInit===void 0)return;let q=L.source,de=f.get(q);if(de){let ie=de[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&G(L),Object.keys(de).length===0&&f.delete(q)}r.remove(L)}function G(L){let T=r.get(L);e.deleteTexture(T.__webglTexture);let q=L.source,de=f.get(q);delete de[T.__cacheKey],s.memory.textures--}function te(L){let T=r.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&z(q),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let xe=0;xe<T.__webglFramebuffer[ie].length;xe++)e.deleteFramebuffer(T.__webglFramebuffer[ie][xe]);else e.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)e.deleteFramebuffer(T.__webglFramebuffer[ie]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let de=L.textures;for(let ie=0,xe=de.length;ie<xe;ie++){let Ce=r.get(de[ie]);Ce.__webglTexture&&(e.deleteTexture(Ce.__webglTexture),s.memory.textures--),r.remove(de[ie])}r.remove(L)}let Y=0;function W(){Y=0}function ee(){return Y}function me(L){Y=L}function J(){let L=Y;return L>=a.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),Y+=1,L}function se(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function be(L,T){let q=r.get(L);if(L.isVideoTexture&&We(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let de=L.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(q,L,T);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+T)}function Ie(L,T){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ye(q,L,T);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+T)}function ke(L,T){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ye(q,L,T);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+T)}function ve(L,T){let q=r.get(L);if(L.version>0&&q.__version!==L.version){we(q,L,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+T)}let Ze={[uo]:e.REPEAT,[ta]:e.CLAMP_TO_EDGE,[Xl]:e.MIRRORED_REPEAT},Fe={[Si]:e.NEAREST,[Bp]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[ti]:e.LINEAR,[ql]:e.LINEAR_MIPMAP_NEAREST,[Ji]:e.LINEAR_MIPMAP_LINEAR},_e={[Vp]:e.NEVER,[nd]:e.ALWAYS,[Wp]:e.LESS,[od]:e.LEQUAL,[Xp]:e.EQUAL,[sd]:e.GEQUAL,[qp]:e.GREATER,[jp]:e.NOTEQUAL};function Xe(L,T){if(T.type===kr&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ti||T.magFilter===ql||T.magFilter===sn||T.magFilter===Ji||T.minFilter===ti||T.minFilter===ql||T.minFilter===sn||T.minFilter===Ji)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Ze[T.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Ze[T.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Ze[T.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,Fe[T.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,Fe[T.minFilter]),T.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Si||T.minFilter!==sn&&T.minFilter!==Ji||T.type===kr&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function oe(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));let de=T.source,ie=f.get(de);ie===void 0&&(ie={},f.set(de,ie));let xe=se(T);if(xe!==L.__cacheKey){ie[xe]===void 0&&(ie[xe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),ie[xe].usedTimes++;let Ce=ie[L.__cacheKey];Ce!==void 0&&(ie[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&G(T)),L.__cacheKey=xe,L.__webglTexture=ie[xe].texture}return q}function ce(L,T,q){return Math.floor(Math.floor(L/q)/T)}function le(L,T,q,de){let ie=L.updateRanges;if(ie.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,q,de,T.data);else{ie.sort((ae,F)=>ae.start-F.start);let xe=0;for(let ae=1;ae<ie.length;ae++){let F=ie[xe],Z=ie[ae],ne=F.start+F.count,ue=ce(Z.start,T.width,4),fe=ce(F.start,T.width,4);Z.start<=ne+1&&ue===fe&&ce(Z.start+Z.count-1,T.width,4)===ue?F.count=Math.max(F.count,Z.start+Z.count-F.start):(++xe,ie[xe]=Z)}ie.length=xe+1;let Ce=i.getParameter(e.UNPACK_ROW_LENGTH),V=i.getParameter(e.UNPACK_SKIP_PIXELS),X=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let ae=0,F=ie.length;ae<F;ae++){let Z=ie[ae],ne=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),fe=ne%T.width,Me=Math.floor(ne/T.width),Ve=ue;i.pixelStorei(e.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(e.UNPACK_SKIP_ROWS,Me),i.texSubImage2D(e.TEXTURE_2D,0,fe,Me,Ve,1,q,de,T.data)}L.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Ce),i.pixelStorei(e.UNPACK_SKIP_PIXELS,V),i.pixelStorei(e.UNPACK_SKIP_ROWS,X)}}function ye(L,T,q){let de=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=e.TEXTURE_3D);let ie=oe(L,T),xe=T.source;i.bindTexture(de,L.__webglTexture,e.TEXTURE0+q);let Ce=r.get(xe);if(xe.version!==Ce.__version||ie===!0){if(i.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let pe=St.getPrimaries(St.workingColorSpace),ot=T.colorSpace===wa?null:St.getPrimaries(T.colorSpace),qe=T.colorSpace===wa||pe===ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let V=x(T.image,!1,a.maxTextureSize);V=Ke(T,V);let X=o.convert(T.format,T.colorSpace),ae=o.convert(T.type),F=A(T.internalFormat,X,ae,T.normalized,T.colorSpace,T.isVideoTexture);Xe(de,T);let Z,ne=T.mipmaps,ue=T.isVideoTexture!==!0,fe=Ce.__version===void 0||ie===!0,Me=xe.dataReady,Ve=E(T,V);if(T.isDepthTexture)F=M(T.format===ba,T.type),fe&&(ue?i.texStorage2D(e.TEXTURE_2D,1,F,V.width,V.height):i.texImage2D(e.TEXTURE_2D,0,F,V.width,V.height,0,X,ae,null));else if(T.isDataTexture)if(ne.length>0){ue&&fe&&i.texStorage2D(e.TEXTURE_2D,Ve,F,ne[0].width,ne[0].height);for(let pe=0,ot=ne.length;pe<ot;pe++)Z=ne[pe],ue?Me&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,Z.width,Z.height,X,ae,Z.data):i.texImage2D(e.TEXTURE_2D,pe,F,Z.width,Z.height,0,X,ae,Z.data);T.generateMipmaps=!1}else ue?(fe&&i.texStorage2D(e.TEXTURE_2D,Ve,F,V.width,V.height),Me&&le(T,V,X,ae)):i.texImage2D(e.TEXTURE_2D,0,F,V.width,V.height,0,X,ae,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,F,ne[0].width,ne[0].height,V.depth);for(let pe=0,ot=ne.length;pe<ot;pe++)if(Z=ne[pe],T.format!==Mr)if(X!==null)if(ue){if(Me)if(T.layerUpdates.size>0){let qe=S0(Z.width,Z.height,T.format,T.type);for(let Et of T.layerUpdates){let Be=Z.data.subarray(Et*qe/Z.data.BYTES_PER_ELEMENT,(Et+1)*qe/Z.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,Et,Z.width,Z.height,1,X,Be)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Z.width,Z.height,V.depth,X,Z.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,F,Z.width,Z.height,V.depth,0,Z.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Me&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Z.width,Z.height,V.depth,X,ae,Z.data):i.texImage3D(e.TEXTURE_2D_ARRAY,pe,F,Z.width,Z.height,V.depth,0,X,ae,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&fe&&i.texStorage2D(e.TEXTURE_2D,Ve,F,ne[0].width,ne[0].height);for(let pe=0,ot=ne.length;pe<ot;pe++)Z=ne[pe],T.format!==Mr?X!==null?ue?Me&&i.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,Z.width,Z.height,X,Z.data):i.compressedTexImage2D(e.TEXTURE_2D,pe,F,Z.width,Z.height,0,Z.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Me&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,Z.width,Z.height,X,ae,Z.data):i.texImage2D(e.TEXTURE_2D,pe,F,Z.width,Z.height,0,X,ae,Z.data)}else if(T.isDataArrayTexture)if(ue){if(fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,F,V.width,V.height,V.depth),Me)if(T.layerUpdates.size>0){let pe=S0(V.width,V.height,T.format,T.type);for(let ot of T.layerUpdates){let qe=V.data.subarray(ot*pe/V.data.BYTES_PER_ELEMENT,(ot+1)*pe/V.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ot,V.width,V.height,1,X,ae,qe)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,X,ae,V.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,F,V.width,V.height,V.depth,0,X,ae,V.data);else if(T.isData3DTexture)ue?(fe&&i.texStorage3D(e.TEXTURE_3D,Ve,F,V.width,V.height,V.depth),Me&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,X,ae,V.data)):i.texImage3D(e.TEXTURE_3D,0,F,V.width,V.height,V.depth,0,X,ae,V.data);else if(T.isFramebufferTexture){if(fe)if(ue)i.texStorage2D(e.TEXTURE_2D,Ve,F,V.width,V.height);else{let pe=V.width,ot=V.height;for(let qe=0;qe<Ve;qe++)i.texImage2D(e.TEXTURE_2D,qe,F,pe,ot,0,X,ae,null),pe>>=1,ot>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let pe=e.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),V.parentNode!==pe){pe.appendChild(V),c.add(T),pe.onpaint=ot=>{let qe=ot.changedElements;for(let Et of c)qe.includes(Et.image)&&(Et.needsUpdate=!0)},pe.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,V);else{let ot=e.RGBA,qe=e.RGBA,Et=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ot,qe,Et,V)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ue&&fe){let pe=Wt(ne[0]);i.texStorage2D(e.TEXTURE_2D,Ve,F,pe.width,pe.height)}for(let pe=0,ot=ne.length;pe<ot;pe++)Z=ne[pe],ue?Me&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,X,ae,Z):i.texImage2D(e.TEXTURE_2D,pe,F,X,ae,Z);T.generateMipmaps=!1}else if(ue){if(fe){let pe=Wt(V);i.texStorage2D(e.TEXTURE_2D,Ve,F,pe.width,pe.height)}Me&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,X,ae,V)}else i.texImage2D(e.TEXTURE_2D,0,F,X,ae,V);b(T)&&T.mipmapsAutoUpdate===!0&&y(de),Ce.__version=xe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function we(L,T,q){if(T.image.length!==6)return;let de=oe(L,T),ie=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+q);let xe=r.get(ie);if(ie.version!==xe.__version||de===!0){i.activeTexture(e.TEXTURE0+q);let Ce=St.getPrimaries(St.workingColorSpace),V=T.colorSpace===wa?null:St.getPrimaries(T.colorSpace),X=T.colorSpace===wa||Ce===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,Z=[];for(let Be=0;Be<6;Be++)!ae&&!F?Z[Be]=x(T.image[Be],!0,a.maxCubemapSize):Z[Be]=F?T.image[Be].image:T.image[Be],Z[Be]=Ke(T,Z[Be]);let ne=Z[0],ue=o.convert(T.format,T.colorSpace),fe=o.convert(T.type),Me=A(T.internalFormat,ue,fe,T.normalized,T.colorSpace),Ve=T.isVideoTexture!==!0,pe=xe.__version===void 0||de===!0,ot=ie.dataReady,qe=E(T,ne);Xe(e.TEXTURE_CUBE_MAP,T);let Et;if(T.isDepthTexture){if(Me=M(T.format===ba,T.type),pe)if(Ve)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let Be=0;Be<6;Be++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Me,ne.width,ne.height,0,ue,fe,null)}else if(ae){Ve&&pe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,qe,Me,ne.width,ne.height);for(let Be=0;Be<6;Be++){Et=Z[Be].mipmaps;for(let Yt=0;Yt<Et.length;Yt++){let Kt=Et[Yt];T.format!==Mr?ue!==null?Ve?ot&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,0,0,Kt.width,Kt.height,ue,Kt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,Me,Kt.width,Kt.height,0,Kt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ot&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,0,0,Kt.width,Kt.height,ue,fe,Kt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,Me,Kt.width,Kt.height,0,ue,fe,Kt.data)}}}else{if(Et=T.mipmaps,Ve&&pe){Et.length>0&&qe++;let Be=Wt(Z[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,qe,Me,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(F){Ve?ot&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Z[Be].width,Z[Be].height,ue,fe,Z[Be].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Me,Z[Be].width,Z[Be].height,0,ue,fe,Z[Be].data);for(let Yt=0;Yt<Et.length;Yt++){let Kt=Et[Yt].image[Be].image;Ve?ot&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,0,0,Kt.width,Kt.height,ue,fe,Kt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,Me,Kt.width,Kt.height,0,ue,fe,Kt.data)}}else{Ve?ot&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ue,fe,Z[Be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Me,ue,fe,Z[Be]);for(let Yt=0;Yt<Et.length;Yt++){let Kt=Et[Yt];Ve?ot&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,0,0,ue,fe,Kt.image[Be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,Me,ue,fe,Kt.image[Be])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),xe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ne(L,T,q,de,ie,xe){let Ce=o.convert(q.format,q.colorSpace),V=o.convert(q.type),X=A(q.internalFormat,Ce,V,q.normalized,q.colorSpace),ae=r.get(T),F=r.get(q);if(F.__renderTarget=T,!ae.__hasExternalTextures){let Z=Math.max(1,T.width>>xe),ne=Math.max(1,T.height>>xe);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?i.texImage3D(ie,xe,X,Z,ne,T.depth,0,Ce,V,null):i.texImage2D(ie,xe,X,Z,ne,0,Ce,V,null)}i.bindFramebuffer(e.FRAMEBUFFER,L),Mt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,ie,F.__webglTexture,0,Te(T)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,de,ie,F.__webglTexture,xe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(L,T,q){if(e.bindRenderbuffer(e.RENDERBUFFER,L),T.depthBuffer){let de=T.depthTexture,ie=de&&de.isDepthTexture?de.type:null,xe=M(T.stencilBuffer,ie),Ce=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Mt(T)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(T),xe,T.width,T.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(T),xe,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,xe,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,L)}else{let de=T.textures;for(let ie=0;ie<de.length;ie++){let xe=de[ie],Ce=o.convert(xe.format,xe.colorSpace),V=o.convert(xe.type),X=A(xe.internalFormat,Ce,V,xe.normalized,xe.colorSpace);Mt(T)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(T),X,T.width,T.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(T),X,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,X,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function $e(L,T,q){let de=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=r.get(T.depthTexture);ie.__renderTarget=T;let xe=de?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),de?ve(T.depthTexture,0):be(T.depthTexture,0);let Ce=ie.__webglTexture,V=Te(T),X=de?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,ae=T.depthTexture.format===ba?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===Sa)Mt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,X,Ce,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ae,X,Ce,0);else if(T.depthTexture.format===ba)Mt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,X,Ce,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ae,X,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(L){let T=r.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let de=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",ie)};de.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=de}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)$e(T.__webglFramebuffer[de],L,de);else L.texture.mipmaps.length>0?$e(T.__webglFramebuffer[0],L,0):$e(T.__webglFramebuffer,L,0);else if(q){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=e.createRenderbuffer(),Oe(T.__webglDepthbuffer[de],L,!1);else{let ie=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[de];e.bindRenderbuffer(e.RENDERBUFFER,xe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Oe(T.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,ie)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(L,T,q){let de=r.get(L);T!==void 0&&Ne(de.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&nt(L)}function k(L){let T=L.texture,q=r.get(L),de=r.get(T);L.addEventListener("dispose",I),R(L);let ie=L.textures,xe=L.isWebGLCubeRenderTarget===!0,Ce=ie.length>1;if(Ce||(de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture()),de.__version=T.version,s.memory.textures++),xe){q.__webglFramebuffer=[];for(let V=0;V<6;V++)if(T.mipmaps.length>0){q.__webglFramebuffer[V]=[];for(let X=0;X<T.mipmaps.length;X++)q.__webglFramebuffer[V][X]=e.createFramebuffer()}else q.__webglFramebuffer[V]=e.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let V=0;V<T.mipmaps.length;V++)q.__webglFramebuffer[V]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let V=0,X=ie.length;V<X;V++){let ae=r.get(ie[V]);ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&Mt(L)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let V=0;V<ie.length;V++){let X=ie[V];q.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let ae=o.convert(X.format,X.colorSpace),F=o.convert(X.type),Z=A(X.internalFormat,ae,F,X.normalized,X.colorSpace,L.isXRRenderTarget===!0),ne=Te(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,Z,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,q.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(q.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(xe){i.bindTexture(e.TEXTURE_CUBE_MAP,de.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,T);for(let V=0;V<6;V++)if(T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Ne(q.__webglFramebuffer[V][X],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,X);else Ne(q.__webglFramebuffer[V],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);b(T)?y(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ce){for(let V=0,X=ie.length;V<X;V++){let ae=ie[V],F=r.get(ae),Z=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Z,F.__webglTexture),Xe(Z,ae),Ne(q.__webglFramebuffer,L,ae,e.COLOR_ATTACHMENT0+V,Z,0),b(ae)&&y(Z)}i.unbindTexture()}else{let V=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(V,de.__webglTexture),Xe(V,T),T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Ne(q.__webglFramebuffer[X],L,T,e.COLOR_ATTACHMENT0,V,X);else Ne(q.__webglFramebuffer,L,T,e.COLOR_ATTACHMENT0,V,0);b(T)?y(V):T.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&nt(L)}function Lt(L){let T=L.textures;for(let q=0,de=T.length;q<de;q++){let ie=T[q];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let xe=w(L),Ce=r.get(ie).__webglTexture;i.bindTexture(xe,Ce),y(xe),i.unbindTexture()}}}let Ye=[];function wt(L){if(L.samples>0){if(Mt(L)===!1){let T=L.textures,q=L.width,de=L.height,ie=e.COLOR_BUFFER_BIT,xe=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=r.get(L),V=T.length>1;if(V)for(let X=0;X<T.length;X++)i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let X=0;X<T.length;X++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[X]);let ae=r.get(T[X]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}e.blitFramebuffer(0,0,q,de,0,0,q,de,ie,e.NEAREST),l===!0&&(Ye.length=0,Ye.push(e.COLOR_ATTACHMENT0+X),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ye.push(xe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ye))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let X=0;X<T.length;X++){i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[X]);let ae=r.get(T[X]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.TEXTURE_2D,ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function Te(L){return Math.min(a.maxSamples,L.samples)}function Mt(L){let T=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(L){let T=s.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ke(L,T){let q=L.colorSpace,de=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==hs&&q!==wa&&(St.getTransfer(q)===It?(de!==Mr||ie!==Ii)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),T}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=me,this.setTexture2D=be,this.setTexture2DArray=Ie,this.setTexture3D=ke,this.setTextureCube=ve,this.rebindTextures=ut,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Mt,this.dispose=B}function Px(e,t){function i(r,a=wa){let o,s=St.getTransfer(a);if(r===Ii)return e.UNSIGNED_BYTE;if(r===Yl)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Kl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Zc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Jc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Kc)return e.BYTE;if(r===Qc)return e.SHORT;if(r===us)return e.UNSIGNED_SHORT;if(r===jl)return e.INT;if(r===Br)return e.UNSIGNED_INT;if(r===kr)return e.FLOAT;if(r===lr)return e.HALF_FLOAT;if(r===$c)return e.ALPHA;if(r===ed)return e.RGB;if(r===Mr)return e.RGBA;if(r===Sa)return e.DEPTH_COMPONENT;if(r===ba)return e.DEPTH_STENCIL;if(r===nn)return e.RED;if(r===Ql)return e.RED_INTEGER;if(r===ka)return e.RG;if(r===Zl)return e.RG_INTEGER;if(r===Jl)return e.RGBA_INTEGER;if(r===ln||r===un||r===hn||r===cn)if(s===It)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ln)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===un)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===cn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ln)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===un)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===cn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$l||r===eu||r===tu||r===iu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===$l)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===eu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===tu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===iu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ru||r===au||r===ou||r===su||r===nu||r===dn||r===lu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ru||r===au)return s===It?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ou)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(r===su)return o.COMPRESSED_R11_EAC;if(r===nu)return o.COMPRESSED_SIGNED_R11_EAC;if(r===dn)return o.COMPRESSED_RG11_EAC;if(r===lu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===uu||r===hu||r===cu||r===du||r===fu||r===pu||r===mu||r===gu||r===vu||r===_u||r===xu||r===yu||r===Mu||r===Su)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===uu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===du)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_u)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mu)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Su)return s===It?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bu||r===wu||r===Eu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===bu)return s===It?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tu||r===Au||r===fn||r===Cu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Tu)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fn)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ho?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,Nx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tr({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Di(new Po(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ux=class extends Ha{constructor(e,t){super();let i=this,r=null,a=1,o=null,s="local-floor",n=1,l=null,u=null,h=null,c=null,d=null,f=null,g=typeof XRWebGLBinding<"u",v=new Nx,m={},p=t.getContextAttributes(),x=null,b=null,y=[],w=[],A=new Se,M=null,E=null,R=new Ar;R.viewport=new Ft;let N=new Ar;N.viewport=new Ft;let P=[R,N],I=new Og,z=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=y[J];return se===void 0&&(se=new Vu,y[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=y[J];return se===void 0&&(se=new Vu,y[J]=se),se.getGripSpace()},this.getHand=function(J){let se=y[J];return se===void 0&&(se=new Vu,y[J]=se),se.getHandSpace()};function B(J){let se=w.indexOf(J.inputSource);if(se===-1)return;let be=y[se];be!==void 0&&(be.update(J.inputSource,J.frame,l||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",G);for(let J=0;J<y.length;J++){let se=w[J];se!==null&&(w[J]=null,y[J].disconnect(se))}z=null,D=null,v.reset();for(let J in m)delete m[J];if(e.setRenderTarget(x),d=null,c=null,h=null,r=null,b=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){s=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",K),r.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,Ie=null;p.depth&&(Ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?ba:Sa,be=p.stencil?ho:Br);let ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};h=this.getBinding(),c=h.createProjectionLayer(ke),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),b=new ur(c.textureWidth,c.textureHeight,{format:Mr,type:Ii,depthTexture:new ja(c.textureWidth,c.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ur(d.framebufferWidth,d.framebufferHeight,{format:Mr,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(n),l=null,o=await r.requestReferenceSpace(s),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(J){for(let se=0;se<J.removed.length;se++){let be=J.removed[se],Ie=w.indexOf(be);Ie>=0&&(w[Ie]=null,y[Ie].disconnect(be))}for(let se=0;se<J.added.length;se++){let be=J.added[se],Ie=w.indexOf(be);if(Ie===-1){for(let ve=0;ve<y.length;ve++)if(ve>=w.length){w.push(be),Ie=ve;break}else if(w[ve]===null){w[ve]=be,Ie=ve;break}if(Ie===-1)break}let ke=y[Ie];ke&&ke.connect(be)}}function te(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let se=J.near,be=J.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(be=v.depthFar)),I.near=N.near=R.near=se,I.far=N.far=R.far=be,(z!==I.near||D!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,D=I.far),I.layers.mask=J.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Ie=J.parent,ke=I.cameras;te(I,Ie);for(let ve=0;ve<ke.length;ve++)te(ke[ve],Ie);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,I,Ie)};function Y(J,se,be){be===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Nu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&d===null))return n},this.setFoveation=function(J){n=J,c!==null&&(c.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let W=null;function ee(J,se){if(u=se.getViewerPose(l||o),f=se,u!==null){let be=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ie=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let ve=0;ve<be.length;ve++){let Ze=be[ve],Fe=null;if(d!==null)Fe=d.getViewport(Ze);else{let Xe=h.getViewSubImage(c,Ze);Fe=Xe.viewport,ve===0&&(e.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(b))}let _e=P[ve];_e===void 0&&(_e=new Ar,_e.layers.enable(ve),_e.viewport=new Ft,P[ve]=_e),_e.matrix.fromArray(Ze.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ze.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),ve===0&&(I.matrix.copy(_e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(_e)}let ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let ve=h.getDepthInformation(be[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,r.renderState)}if(ke&&ke.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let ve=0;ve<be.length;ve++){let Ze=be[ve].camera;if(Ze){let Fe=m[Ze];Fe||(Fe=new jd,m[Ze]=Fe);let _e=h.getCameraImage(Ze);Fe.sourceTexture=_e}}}}for(let be=0;be<y.length;be++){let Ie=w[be],ke=y[be];Ie!==null&&ke!==void 0&&ke.update(Ie,se,l||o)}W&&W(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}let me=new b0;me.setAnimationLoop(ee),this.setAnimationLoop=function(J){W=J},this.dispose=function(){}}},Ix=new ft,tf=new lt;tf.set(-1,0,0,0,1,0,0,0,1);function Fx(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,h0(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,x,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(m,p):p.isMeshLambertMaterial?(o(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(m,p),c(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&n(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function n(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Ox(e,t,i,r){let a={},o={};function s(x,b){let y=b.program;r.uniformBlockBinding(x,y,a[x.id])}function n(x,b){let y=a[x.id];y===void 0&&(g(x),y=l(x),a[x.id]=y,x.addEventListener("dispose",m));let w=b.program;r.updateUBOMapping(x,w);let A=t.render.frame;o[x.id]!==A&&(u(x),o[x.id]=A)}function l(x){let b=e.createBuffer(),y=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,w),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function u(x){let b=a[x.id],y=x.uniforms,w=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,M=y.length;A<M;A++){let E=y[A];if(Array.isArray(E))for(let R=0,N=E.length;R<N;R++)h(E[R],A,R,w);else h(E,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,b,y,w){if(d(x,b,y,w)===!0){let A=x.__offset,M=x.value;if(Array.isArray(M)){let E=0;for(let R=0;R<M.length;R++){let N=M[R],P=v(N,!0);c(N,x.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else c(M,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,x.__data)}}function c(x,b,y){typeof x=="number"||typeof x=="boolean"?b[y]=x:x.isMatrix3?(b[y]=x.elements[0],b[y+1]=x.elements[1],b[y+2]=x.elements[2],b[y+3]=0,b[y+4]=x.elements[3],b[y+5]=x.elements[4],b[y+6]=x.elements[5],b[y+7]=0,b[y+8]=x.elements[6],b[y+9]=x.elements[7],b[y+10]=x.elements[8],b[y+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-y),y):x.toArray(b,y)}function d(x,b,y,w){let A=x.value,M=b+"_"+y;if(Array.isArray(A)){w[M]===void 0&&(w[M]=[]);let E=w[M],R=!1;for(let N=0;N<A.length;N++)f(A[N],E,N)===!0&&(R=!0);return R}return f(A,w,M)}function f(x,b,y){if(b[y]===void 0)return typeof x=="number"||typeof x=="boolean"?b[y]=x:ArrayBuffer.isView(x)?b[y]=x.slice():b[y]=x.clone(),!0;{let w=b[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return b[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let b=x.uniforms,y=0,w=16;for(let M=0,E=b.length;M<E;M++){let R=Array.isArray(b[M])?b[M]:[b[M]];for(let N=0,P=R.length;N<P;N++){let I=R[N],z=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[M])||Array.isArray(I.value),B=y;for(let G=0,te=z.length;G<te;G++){let Y=z[G],W=v(Y,D),ee=y%w,me=ee%W.boundary,J=ee+me;y+=me,J!==0&&w-J<W.storage&&(y+=w-J),G===0&&(B=y),y+=W.storage}let K=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new K((y-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let A=y%w;return A>0&&(y+=w-A),x.__size=y,x.__cache={},this}function v(x,b){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let b=x.target;b.removeEventListener("dispose",m),e.deleteBuffer(a[b.id]),delete a[b.id],delete o[b.id]}function p(){for(let x in a)e.deleteBuffer(a[x]);a={},o={}}return{bind:s,update:n,dispose:p}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qr=null;function Bx(){return qr===null&&(qr=new sh(zx,16,16,ka,lr),qr.name="DFG_LUT",qr.minFilter=ti,qr.magFilter=ti,qr.wrapS=ta,qr.wrapT=ta,qr.generateMipmaps=!1,qr.needsUpdate=!0),qr}var Ph=class{constructor(e={}){let{canvas:t=Zp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Ii}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=d,v=new Set([Jl,Zl,Ql]),m=new Set([Ii,Br,us,ho,Yl,Kl]),p=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},y=null,w=null,A=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ea,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,P=null,I=null,z=null,D=null;this._outputColorSpace=$i;let B=0,K=0,G=null,te=-1,Y=null,W=new Ft,ee=new Ft,me=null,J=new ct(0),se=0,be=t.width,Ie=t.height,ke=1,ve=null,Ze=null,Fe=new Ft(0,0,be,Ie),_e=new Ft(0,0,be,Ie),Xe=!1,oe=new To,ce=new wm,le=!1,ye=!1,we=new ft,Ne=new O,Oe=new Ft,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ut(){return G===null?ke:1}let k=i;function Lt(C,H){return t.getContext(C,H)}let Ye,wt,Te,Mt,We,Ke,Wt,L,T,q,de,ie,xe,Ce,V,X,ae,F,Z,ne,ue,fe,Me;try{let C={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:n,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Et,!1),k===null){let H="webgl2";if(k=Lt(H,C),k===null)throw Lt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(C){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Et,!1),rt("WebGLRenderer: "+C.message),C}function Ve(){Ye=new V3(k),Ye.init(),ue=new Px(k,Ye),wt=new D3(k,Ye,e,ue),Te=new Cx(k,Ye),wt.reversedDepthBuffer&&c&&Te.buffers.depth.setReversed(!0),I=k.createFramebuffer(),z=k.createFramebuffer(),D=k.createFramebuffer(),Mt=new q3(k),We=new px,Ke=new Rx(k,Ye,Te,We,wt,ue,Mt),Wt=new G3(R),L=new Yg(k),fe=new P3(k,L),T=new W3(k,L,Mt,fe),q=new Y3(k,T,L,fe,Mt),F=new j3(k,wt,Ke),V=new N3(We),de=new fx(R,Wt,Ye,wt,fe,V),ie=new Fx(R,We),xe=new gx,Ce=new Sx(Ye),ae=new R3(R,Wt,Te,q,f,n),X=new Ax(R,q,wt),Me=new Ox(k,Mt,wt,Te),Z=new L3(k,Ye,Mt),ne=new X3(k,Ye,Mt),Mt.programs=de.programs,R.capabilities=wt,R.extensions=Ye,R.properties=We,R.renderLists=xe,R.shadowMap=X,R.state=Te,R.info=Mt}g!==Ii&&(E=new Q3(g,t.width,t.height,s,r,a));let pe=new Ux(R,k);this.xr=pe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(C){C!==void 0&&(ke=C,this.setSize(be,Ie,!1))},this.getSize=function(C){return C.set(be,Ie)},this.setSize=function(C,H,$=!0){if(pe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,Ie=H,t.width=Math.floor(C*ke),t.height=Math.floor(H*ke),$===!0&&(t.style.width=C+"px",t.style.height=H+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(be*ke,Ie*ke).floor()},this.setDrawingBufferSize=function(C,H,$){be=C,Ie=H,ke=$,t.width=Math.floor(C*$),t.height=Math.floor(H*$),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(g===Ii){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Fe)},this.setViewport=function(C,H,$,Q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,H,$,Q),Te.viewport(W.copy(Fe).multiplyScalar(ut()).round())},this.getScissor=function(C){return C.copy(_e)},this.setScissor=function(C,H,$,Q){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,H,$,Q),Te.scissor(ee.copy(_e).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(C){Te.setScissorTest(Xe=C)},this.setOpaqueSort=function(C){ve=C},this.setTransparentSort=function(C){Ze=C},this.getClearColor=function(C){return C.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,$=!0){let Q=0;if(C){let j=!1;if(G!==null){let Ee=G.texture.format;j=v.has(Ee)}if(j){let Ee=G.texture.type,De=m.has(Ee),Pe=ae.getClearColor(),ze=ae.getClearAlpha(),Qe=Pe.r,yt=Pe.g,Tt=Pe.b;De?(p[0]=Qe,p[1]=yt,p[2]=Tt,p[3]=ze,k.clearBufferuiv(k.COLOR,0,p)):(x[0]=Qe,x[1]=yt,x[2]=Tt,x[3]=ze,k.clearBufferiv(k.COLOR,0,x))}else Q|=k.COLOR_BUFFER_BIT}H&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Et,!1),ae.dispose(),xe.dispose(),Ce.dispose(),Ke.dispose(),We.dispose(),Wt.dispose(),q.dispose(),T.dispose(),fe.dispose(),Me.dispose(),de.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",J1),pe.removeEventListener("sessionend",$1),oo.stop()};function ot(C){C.preventDefault(),cd("WebGLRenderer: Context Lost."),N=!0}function qe(){cd("WebGLRenderer: Context Restored."),N=!1;let C=Mt.autoReset,H=X.enabled,$=X.autoUpdate,Q=X.needsUpdate,j=X.type;Ve(),Mt.autoReset=C,X.enabled=H,X.autoUpdate=$,X.needsUpdate=Q,X.type=j}function Et(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Be(C){let H=C.target;H.removeEventListener("dispose",Be),Yt(H)}function Yt(C){Kt(C),We.remove(C)}function Kt(C){let H=We.get(C).programs;H!==void 0&&(H.forEach(function($){de.releaseProgram($)}),C.isShaderMaterial&&de.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,$,Q,j,Ee){H===null&&(H=$e);let De=j.isMesh&&j.matrixWorld.determinantAffine()<0,Pe=T6(C,H,$,Q,j);Te.setMaterial(Q,De);let ze=$.index,Qe=1;if(Q.wireframe===!0){if(ze=T.getWireframeAttribute($),ze===void 0)return;Qe=2}let yt=$.drawRange,Tt=$.attributes.position,Ge=yt.start*Qe,Ut=(yt.start+yt.count)*Qe;Ee!==null&&(Ge=Math.max(Ge,Ee.start*Qe),Ut=Math.min(Ut,(Ee.start+Ee.count)*Qe)),ze!==null?(Ge=Math.max(Ge,0),Ut=Math.min(Ut,ze.count)):Tt!=null&&(Ge=Math.max(Ge,0),Ut=Math.min(Ut,Tt.count));let ui=Ut-Ge;if(ui<0||ui===1/0)return;fe.setup(j,Q,Pe,$,ze);let Bt,Ht=Z;if(ze!==null&&(Bt=L.get(ze),Ht=ne,Ht.setIndex(Bt)),j.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*ut()),Ht.setMode(k.LINES)):Ht.setMode(k.TRIANGLES);else if(j.isLine){let ai=Q.linewidth;ai===void 0&&(ai=1),Te.setLineWidth(ai*ut()),j.isLineSegments?Ht.setMode(k.LINES):j.isLineLoop?Ht.setMode(k.LINE_LOOP):Ht.setMode(k.LINE_STRIP)}else j.isPoints?Ht.setMode(k.POINTS):j.isSprite&&Ht.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Ht.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ai=j._multiDrawStarts,je=j._multiDrawCounts,Gi=j._multiDrawCount,so=ze?L.get(ze).bytesPerElement:1,no=We.get(Q).currentProgram.getUniforms();for(let Ui=0;Ui<Gi;Ui++)no.setValue(k,"_gl_DrawID",Ui),Ht.render(ai[Ui]/so,je[Ui])}else if(j.isInstancedMesh)Ht.renderInstances(Ge,ui,j.count);else if($.isInstancedBufferGeometry){let ai=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,je=Math.min($.instanceCount,ai);Ht.renderInstances(Ge,ui,je)}else Ht.render(Ge,ui)};function Z1(C,H,$,Q){P!==null&&C.isNodeMaterial&&P.setObject(Q,C),le===!0&&V.setState(C,$,!1),C.transparent===!0&&C.side===ht&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Js(C,H,Q),C.side=sr,C.needsUpdate=!0,Js(C,H,Q),C.side=ht):Js(C,H,Q)}this.compile=function(C,H,$=null){$===null&&($=C),P!==null&&P.renderStart(C,H,$),w=Ce.get($),w.init(H),M.push(w),$.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),C!==$&&C.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),ye=this.localClippingEnabled,le=V.init(this.clippingPlanes,ye),le===!0&&V.setGlobalState(this.clippingPlanes,H),P!==null&&X.render(w.state.shadowsArray,$,H);let Q=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){let Pe=Ee[De];Z1(Pe,$,H,j),Q.add(Pe)}else Z1(Ee,$,H,j),Q.add(Ee)}),w=M.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(C,H,$=null){let Q=this.compile(C,H,$);return new Promise(j=>{function Ee(){if(Q.forEach(function(De){let Pe=We.get(De).currentProgram;(Pe===void 0||Pe.isReady())&&Q.delete(De)}),Q.size===0){j(C);return}setTimeout(Ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let zc=null;function w6(C){zc&&zc(C)}function J1(){oo.stop()}function $1(){oo.start()}let oo=new b0;oo.setAnimationLoop(w6),typeof self<"u"&&oo.setContext(self),this.setAnimationLoop=function(C){zc=C,pe.setAnimationLoop(C),C===null?oo.stop():oo.start()},pe.addEventListener("sessionstart",J1),pe.addEventListener("sessionend",$1),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;P!==null&&P.renderStart(C,H);let $=pe.enabled===!0&&pe.isPresenting===!0,Q=E!==null&&(G===null||$)&&E.begin(R,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,H,G),w=Ce.get(C,M.length),w.init(H),w.state.textureUnits=Ke.getTextureUnits(),M.push(w),we.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ce.setFromArrayCamera(H):oe.setFromProjectionMatrix(we,Sr,H.reversedDepth),ye=this.localClippingEnabled,le=V.init(this.clippingPlanes,ye),y=xe.get(C,A.length),y.init(),A.push(y),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&Bc(Ee,H,-1/0,R.sortObjects)}Bc(C,H,0,R.sortObjects),y.finish(),P!==null&&P.updateLights(w.state.lightsArray),R.sortObjects===!0&&y.sort(ve,Ze),nt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,nt&&ae.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),le===!0&&V.beginShadows();let j=w.state.shadowsArray;if(X.render(j,C,H),le===!0&&V.endShadows(),(Q&&E.hasRenderPass())===!1){let Ee=y.opaque,De=y.transmissive;if(w.setupLights(),H.isArrayCamera){let Pe=H.cameras;if(De.length>0)for(let ze=0,Qe=Pe.length;ze<Qe;ze++){let yt=Pe[ze];tp(Ee,De,C,yt)}nt&&ae.render(C);for(let ze=0,Qe=Pe.length;ze<Qe;ze++){let yt=Pe[ze];ep(y,C,yt,yt.viewport)}}else De.length>0&&tp(Ee,De,C,H),nt&&ae.render(C),ep(y,C,H)}G!==null&&K===0&&(Ke.updateMultisampleRenderTarget(G),Ke.updateRenderTargetMipmap(G)),Q&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,H),fe.resetDefaultState(),te=-1,Y=null,M.pop(),M.length>0?(w=M[M.length-1],Ke.setTextureUnits(w.state.textureUnits),le===!0&&V.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,P!==null&&P.renderEnd()};function Bc(C,H,$,Q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Ee=H.isArrayCamera?ce:oe;if(!C.frustumCulled||C.intersectsFrustum(Ee)){Q&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let De=q.update(C),Pe=C.material;Pe.visible&&y.push(C,De,Pe,$,Oe.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Ee=H.isArrayCamera?ce:oe;if(!C.frustumCulled||C.intersectsFrustum(Ee)){let De=q.update(C),Pe=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Oe.copy(De.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Pe)){let ze=De.groups;for(let Qe=0,yt=ze.length;Qe<yt;Qe++){let Tt=ze[Qe],Ge=Pe[Tt.materialIndex];Ge&&Ge.visible&&y.push(C,De,Ge,$,Oe.z,Tt,H)}}else Pe.visible&&y.push(C,De,Pe,$,Oe.z,null,H)}}}let j=C.children;for(let Ee=0,De=j.length;Ee<De;Ee++)Bc(j[Ee],H,$,Q)}function ep(C,H,$,Q){let{opaque:j,transmissive:Ee,transparent:De}=C;w.setupLightsView($),le===!0&&V.setGlobalState(R.clippingPlanes,$),Q&&Te.viewport(W.copy(Q)),j.length>0&&Ll(j,H,$),Ee.length>0&&Ll(Ee,H,$),De.length>0&&Ll(De,H,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function tp(C,H,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Tt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new ur(1,1,{generateMipmaps:!0,type:Tt?lr:Ii,minFilter:Ji,samples:Math.max(4,wt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let j=w.state.transmissionRenderTarget[Q.id],Ee=Q.viewport||W;j.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),Pe=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();R.setRenderTarget(j),R.getClearColor(J),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),nt&&ae.render($);let Qe=R.toneMapping;R.toneMapping=ea;let yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),le===!0&&V.setGlobalState(R.clippingPlanes,Q),Ll(C,$,Q),Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Ge=0,Ut=H.length;Ge<Ut;Ge++){let ui=H[Ge],{object:Bt,geometry:Ht,material:ai,group:je}=ui;if(ai.side===ht&&Bt.layers.test(Q.layers)){let Gi=ai.side;ai.side=Zt,ai.needsUpdate=!0,ip(Bt,$,Q,Ht,ai,je),ai.side=Gi,ai.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j))}R.setRenderTarget(De,Pe,ze),R.setClearColor(J,se),yt!==void 0&&(Q.viewport=yt),R.toneMapping=Qe}function Ll(C,H,$){let Q=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Ee=C.length;j<Ee;j++){let De=C[j],{object:Pe,geometry:ze,group:Qe}=De,yt=De.material;yt.allowOverride===!0&&Q!==null&&(yt=Q),Pe.layers.test($.layers)&&ip(Pe,H,$,ze,yt,Qe)}}function ip(C,H,$,Q,j,Ee){P!==null&&j.isNodeMaterial&&P.setObject(C,j),C.onBeforeRender(R,H,$,Q,j,Ee),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(R,H,$,Q,C,Ee),j.transparent===!0&&j.side===ht&&j.forceSinglePass===!1?(j.side=Zt,j.needsUpdate=!0,R.renderBufferDirect($,H,Q,j,C,Ee),j.side=sr,j.needsUpdate=!0,R.renderBufferDirect($,H,Q,j,C,Ee),j.side=ht):R.renderBufferDirect($,H,Q,j,C,Ee),C.onAfterRender(R,H,$,Q,j,Ee)}function rp(C){let H=0;for(let $ of C)$.texture!==null&&H++;return H}function Js(C,H,$){H.isScene!==!0&&(H=$e);let Q=We.get(C),j=w.state.lights,Ee=w.state.shadowsArray,De=j.state.version,Pe=de.getParameters(C,j.state,Ee,H,$,w.state.lightProbeGridArray),ze=de.getProgramCacheKey(Pe),Qe=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=Wt.get(C.envMap||Q.environment,yt),Q.envMapRotation=Q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",Be),Qe=new Map,Q.programs=Qe,Q.programVariants=new Map);let Tt=Qe.get(ze);if(Tt!==void 0){if(Q.currentProgram===Tt&&Q.lightsStateVersion===De)return op(C,Pe),Tt}else Pe.uniforms=de.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,$,Pe),C.onBeforeCompile(Pe,R),Tt=de.acquireProgram(Pe,ze),Qe.set(ze,Tt),Q.uniforms=Pe.uniforms;let Ge=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=V.uniform),op(C,Pe),Q.needsLights=C6(C),Q.lightsStateVersion=De,Q.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=rp(w.state.lightProbeGridArray),Q.currentProgram=Tt,Q.uniformsList=null,Tt}function E6(C,H,$,Q,j){let Ee=We.get(C),De=Ee.currentProgram.id+","+Q+","+j,Pe=Ee.programVariants.get(De);return Pe===void 0?(Pe=Js(C,H,$),Ee.programVariants.set(De,Pe)):(Ee.currentProgram=Pe,Ee.uniformsList=null,Ee.outputColorSpace=Q,Ee.toneMapping=j),Pe}function ap(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=$n.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function op(C,H){let $=We.get(C);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function T6(C,H,$,Q,j){H.isScene!==!0&&(H=$e),Ke.resetTextureUnits();let Ee=H.fog,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:St.workingColorSpace,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Qe=Wt.get(Q.envMap||De,ze),yt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Tt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!$.morphAttributes.position,Ut=!!$.morphAttributes.normal,ui=!!$.morphAttributes.color,Bt=ea;Q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Bt=R.toneMapping);let Ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ai=Ht!==void 0?Ht.length:0,je=We.get(Q),Gi=w.state.lights;if(le===!0&&(ye===!0||C!==Y)){let Xt=C===Y&&Q.id===te;V.setState(Q,C,Xt)}let so=!1,no=!1;Q.version===je.__version?je.needsLights&&je.lightsStateVersion!==Gi.state.version||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==Qe||Q.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==V.numPlanes||je.numIntersection!==V.numIntersection)||je.vertexAlphas!==yt||je.vertexTangents!==Tt||je.morphTargets!==Ge||je.morphNormals!==Ut||je.morphColors!==ui||je.morphTargetsCount!==ai||je.numLightProbeGrids!==rp(w.state.lightProbeGridArray)?so=!0:(je.outputColorSpace!==Pe||je.toneMapping!==Bt)&&(no=!0):(so=!0,je.__version=Q.version);let Ui=je.currentProgram;(so===!0||no===!0)&&(Ui=no===!0?E6(Q,H,j,Pe,Bt):Js(Q,H,j),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Ui,je));let Dl=!1,za=!1,lo=!1,At=Ui.getUniforms(),Ai=je.uniforms;if(Te.useProgram(Ui.program)&&(Dl=!0,za=!0,lo=!0),Q.id!==te&&(te=Q.id,za=!0),Dl||Y!==C){Te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",C.projectionMatrix),At.setValue(k,"viewMatrix",C.matrixWorldInverse);let Xt=At.map.cameraPosition;Xt!==void 0&&Xt.setValue(k,Ne.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,za=!0,lo=!0)}if(je.needsLights&&(Gi.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",Gi.state.sunShadowMap,Ke),Gi.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",Gi.state.directionalShadowMap,Ke),Gi.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",Gi.state.spotShadowMap,Ke),Gi.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",Gi.state.pointShadowMap,Ke)),j.isSkinnedMesh){At.setOptional(k,j,"bindMatrix"),At.setOptional(k,j,"bindMatrixInverse");let Xt=j.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(k,"boneTexture",Xt.boneTexture,Ke))}j.isBatchedMesh&&(At.setOptional(k,j,"batchingTexture"),At.setValue(k,"batchingTexture",j._matricesTexture,Ke),At.setOptional(k,j,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",j._indirectTexture,Ke),At.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",j._colorsTexture,Ke));let Ir=$.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&F.update(j,$,Ui),(za||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,At.setValue(k,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(Ai.envMapIntensity.value=H.environmentIntensity),Ai.dfgLUT!==void 0&&(Ai.dfgLUT.value=Bx()),za){if(At.setValue(k,"toneMappingExposure",R.toneMappingExposure),je.needsLights&&A6(Ai,lo),Ee&&Q.fog===!0&&ie.refreshFogUniforms(Ai,Ee),ie.refreshMaterialUniforms(Ai,Q,ke,Ie,w.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){let Xt=b,Vi=0;for(let ya of w.state.lightProbeGridArray)ya.texture!==null&&(Xt.textures[Vi]=ya.texture,Xt.min[Vi]=ya.boundingBox.min,Xt.max[Vi]=ya.boundingBox.max,Xt.resolution[Vi]=ya.resolution,Vi++);for(let ya in Xt)Xt[ya].length=Vi;Ai.probesSH.value=Xt.textures,Ai.probesMin.value=Xt.min,Ai.probesMax.value=Xt.max,Ai.probesResolution.value=Xt.resolution}$n.upload(k,ap(je),Ai,Ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($n.upload(k,ap(je),Ai,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(k,"center",j.center),At.setValue(k,"modelViewMatrix",j.modelViewMatrix),At.setValue(k,"normalMatrix",j.normalMatrix),At.setValue(k,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){let Xt=Q.uniformsGroups;for(let Vi=0,ya=Xt.length;Vi<ya;Vi++){let np=Xt[Vi];Me.update(np,Ui),Me.bind(np,Ui)}}return Ui}function A6(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function C6(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,H,$){let Q=We.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=H,We.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let $=We.get(C);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,$=0){G=C,B=H,K=$;let Q=null,j=!1,Ee=!1;if(C){let De=We.get(C);if(De.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(k.FRAMEBUFFER,De.__webglFramebuffer),W.copy(C.viewport),ee.copy(C.scissor),me=C.scissorTest,Te.viewport(W),Te.scissor(ee),Te.setScissorTest(me),te=-1;return}else if(De.__webglFramebuffer===void 0)Ke.setupRenderTarget(C);else if(De.__hasExternalTextures)Ke.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(De.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(C)}}let Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);let ze=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?Q=ze[H][$]:Q=ze[H],j=!0):C.samples>0&&Ke.useMultisampledRTT(C)===!1?Q=We.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?Q=ze[$]:Q=ze,W.copy(C.viewport),ee.copy(C.scissor),me=C.scissorTest}else W.copy(Fe).multiplyScalar(ke).floor(),ee.copy(_e).multiplyScalar(ke).floor(),me=Xe;if($!==0&&(Q=I),Te.bindFramebuffer(k.FRAMEBUFFER,Q)&&Te.drawBuffers(C,Q),Te.viewport(W),Te.scissor(ee),Te.setScissorTest(me),j){let De=We.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,$)}else if(Ee){let De=H;for(let Pe=0;Pe<C.textures.length;Pe++){let ze=We.get(C.textures[Pe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,$,De)}}else if(C!==null&&$!==0){let De=We.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,$)}te=-1};function sp(C){let H=We.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=wt.textureFormatReadable(C.format),H.__typeReadable=wt.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,$,Q,j,Ee,De,Pe=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(ze=ze[De],Array.isArray(ze)&&(ze=ze[0])),ze){Te.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Qe=C.textures[Pe],yt=Qe.format,Tt=Qe.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let Ge=sp(Qe);if(Ge.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Q&&$>=0&&$<=C.height-j&&k.readPixels(H,$,Q,j,ue.convert(yt),ue.convert(Tt),Ee)}finally{let Qe=G!==null?We.get(G).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,H,$,Q,j,Ee,De,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(ze=ze[De],Array.isArray(ze)&&(ze=ze[0])),ze)if(H>=0&&H<=C.width-Q&&$>=0&&$<=C.height-j){Te.bindFramebuffer(k.FRAMEBUFFER,ze);let Qe=C.textures[Pe],yt=Qe.format,Tt=Qe.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let Ge=sp(Qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(H,$,Q,j,ue.convert(yt),ue.convert(Tt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let ui=G!==null?We.get(G).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,ui);let Bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Jp(k,Bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ut),k.deleteSync(Bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,$=0){let Q=Math.pow(2,-$),j=Math.floor(C.image.width*Q),Ee=Math.floor(C.image.height*Q),De=H!==null?H.x:0,Pe=H!==null?H.y:0;Ke.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,De,Pe,j,Ee),Te.unbindTexture()},this.copyTextureToTexture=function(C,H,$=null,Q=null,j=0,Ee=0){let De,Pe,ze,Qe,yt,Tt,Ge,Ut,ui,Bt=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if($!==null)De=$.max.x-$.min.x,Pe=$.max.y-$.min.y,ze=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,yt=$.min.y,Tt=$.isBox3?$.min.z:0;else{let At=Math.pow(2,-j);De=Math.floor(Bt.width*At),Pe=Math.floor(Bt.height*At),C.isDataArrayTexture?ze=Bt.depth:C.isData3DTexture?ze=Math.floor(Bt.depth*At):ze=1,Qe=0,yt=0,Tt=0}Q!==null?(Ge=Q.x,Ut=Q.y,ui=Q.z):(Ge=0,Ut=0,ui=0);let Ht=ue.convert(H.format),ai=ue.convert(H.type),je;H.isData3DTexture?(Ke.setTexture3D(H,0),je=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),je=k.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),je=k.TEXTURE_2D),Te.activeTexture(k.TEXTURE0),Te.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Te.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Te.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Gi=Te.getParameter(k.UNPACK_ROW_LENGTH),so=Te.getParameter(k.UNPACK_IMAGE_HEIGHT),no=Te.getParameter(k.UNPACK_SKIP_PIXELS),Ui=Te.getParameter(k.UNPACK_SKIP_ROWS),Dl=Te.getParameter(k.UNPACK_SKIP_IMAGES);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Bt.width),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Bt.height),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),Te.pixelStorei(k.UNPACK_SKIP_ROWS,yt),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Tt);let za=C.isDataArrayTexture||C.isData3DTexture,lo=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let At=We.get(C),Ai=We.get(H),Ir=We.get(At.__renderTarget),Xt=We.get(Ai.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Ir.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Vi=0;Vi<ze;Vi++)za&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(C).__webglTexture,j,Tt+Vi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(H).__webglTexture,Ee,ui+Vi)),k.blitFramebuffer(Qe,yt,Qe+De,yt+Pe,Ge,Ut,Ge+De,Ut+Pe,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||We.has(C)){let At=We.get(C),Ai=We.get(H);Te.bindFramebuffer(k.READ_FRAMEBUFFER,z),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let Ir=0;Ir<ze;Ir++)za?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,j,Tt+Ir):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,j),lo?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ai.__webglTexture,Ee,ui+Ir):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ai.__webglTexture,Ee),j!==0?k.blitFramebuffer(Qe,yt,Qe+De,yt+Pe,Ge,Ut,Ge+De,Ut+Pe,k.COLOR_BUFFER_BIT,k.NEAREST):lo?k.copyTexSubImage3D(je,Ee,Ge,Ut,ui+Ir,Qe,yt,De,Pe):k.copyTexSubImage2D(je,Ee,Ge,Ut,Qe,yt,De,Pe);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else lo?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(je,Ee,Ge,Ut,ui,De,Pe,ze,Ht,ai,Bt.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(je,Ee,Ge,Ut,ui,De,Pe,ze,Ht,Bt.data):k.texSubImage3D(je,Ee,Ge,Ut,ui,De,Pe,ze,Ht,ai,Bt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,Ge,Ut,De,Pe,Ht,ai,Bt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,Ge,Ut,Bt.width,Bt.height,Ht,Bt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,Ge,Ut,De,Pe,Ht,ai,Bt);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Gi),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,so),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,no),Te.pixelStorei(k.UNPACK_SKIP_ROWS,Ui),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Dl),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(je),Te.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ke.setTextureCube(C,0):C.isData3DTexture?Ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ke.setTexture2DArray(C,0):Ke.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){B=0,K=0,G=null,Te.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}},xi=128,rf=5.84,Lh=xi/rf,kx=xi*xi;function Hx(e){let t=new Uint8Array(xi*xi*xi),i=new ft,r=new O,a=new O,o=new O,s=new ft().makeScale(Lh,Lh,Lh).setPosition(xi/2,xi/2,xi/2);function n(){a.sub(r),o.sub(r);let h=1+Math.trunc(a.length()*1.45);for(let c=0;c<=h;c++){let d=c/h,f=r.x+d*a.x,g=r.y+d*a.y,v=r.z+d*a.z,m=1+Math.trunc(o.length()*(1-d)*1.45),p=(1-d)/m;for(let x=0;x<=m;x++){let b=x*p,y=Math.floor(f+b*o.x),w=Math.floor(g+b*o.y),A=Math.floor(v+b*o.z);y>=0&&y<xi&&w>=0&&w<xi&&A>=0&&A<xi&&(t[A*kx+w*xi+y]=255)}}}function l(h,c){if(h.userData.moving)return;if(h.updateMatrix(),!h.isMesh){let m=c.clone().multiply(h.matrix);for(let p of h.children)l(p,m);return}if(h.material.transparent||h.material.userData.flat)return;let d=h.geometry,f=d.getAttribute("position"),g=d.index?.array;i.multiplyMatrices(c,h.matrix);let v=g?.length??f.count;for(let m=0;m<v;m+=3)r.fromBufferAttribute(f,g?g[m]:m).applyMatrix4(i),a.fromBufferAttribute(f,g?g[m+1]:m+1).applyMatrix4(i),o.fromBufferAttribute(f,g?g[m+2]:m+2).applyMatrix4(i),n()}for(let h of e.children)l(h,s);let u=new Hu(t,xi,xi,xi);return u.format=nn,u.type=Ii,u.minFilter=Ji,u.magFilter=ti,u.generateMipmaps=!0,u.needsUpdate=!0,u}var Gx=`
  vec3 samplePoint = (gearLocal * vec4(gearPoint,1.)).xyz/${rf.toFixed(2)}+.5;
  vec3 shellN=normalize(mat3(gearLocal)*transformDirectionByInverseViewMatrix(nonPerturbedNormal,viewMatrix));
  float detail = textureLod(casing,samplePoint+shellN*${(1.85/xi).toFixed(6)},1.3).r;
  float seat = textureLod(casing,samplePoint+shellN*${(3.9/xi).toFixed(6)},2.61).r;
  float contact = min(.76,max(detail-.066,0.)*.76+max(seat-.054,0.)*1.25)*whole;
  reflectedLight.indirectDiffuse *= 1.-contact;
  reflectedLight.indirectSpecular *= 1.-contact*.92;
  reflectedLight.directDiffuse *= 1.-contact*.51;
  reflectedLight.directSpecular *= 1.-contact*.27;
`,cr=Uint8Array,Oo=Uint16Array,Vx=Int32Array,af=new cr([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),of=new cr([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Wx=new cr([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),sf=function(e,t){for(var i=new Oo(31),r=0;r<31;++r)i[r]=t+=1<<e[r-1];for(var a=new Vx(i[30]),r=1;r<30;++r)for(var o=i[r];o<i[r+1];++o)a[o]=o-i[r]<<5|r;return{b:i,r:a}},nf=sf(af,2),lf=nf.b,Xx=nf.r;lf[28]=258,Xx[258]=28;var uf=sf(of,0),qx=uf.b,N6=uf.r,Dh=new Oo(32768);for(Pt=0;Pt<32768;++Pt)ha=(Pt&43690)>>1|(Pt&21845)<<1,ha=(ha&52428)>>2|(ha&13107)<<2,ha=(ha&61680)>>4|(ha&3855)<<4,Dh[Pt]=((ha&65280)>>8|(ha&255)<<8)>>1;var ha,Pt,Ps=(function(e,t,i){for(var r=e.length,a=0,o=new Oo(t);a<r;++a)e[a]&&++o[e[a]-1];var s=new Oo(t);for(a=1;a<t;++a)s[a]=s[a-1]+o[a-1]<<1;var n;if(i){n=new Oo(1<<t);var l=15-t;for(a=0;a<r;++a)if(e[a])for(var u=a<<4|e[a],h=t-e[a],c=s[e[a]-1]++<<h,d=c|(1<<h)-1;c<=d;++c)n[Dh[c]>>l]=u}else for(n=new Oo(r),a=0;a<r;++a)e[a]&&(n[a]=Dh[s[e[a]-1]++]>>15-e[a]);return n}),Ls=new cr(288);for(Pt=0;Pt<144;++Pt)Ls[Pt]=8;var Pt;for(Pt=144;Pt<256;++Pt)Ls[Pt]=9;var Pt;for(Pt=256;Pt<280;++Pt)Ls[Pt]=7;var Pt;for(Pt=280;Pt<288;++Pt)Ls[Pt]=8;var Pt,hf=new cr(32);for(Pt=0;Pt<32;++Pt)hf[Pt]=5;var Pt,jx=Ps(Ls,9,1),Yx=Ps(hf,5,1),Nh=function(e){for(var t=e[0],i=1;i<e.length;++i)e[i]>t&&(t=e[i]);return t},Cr=function(e,t,i){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&i},Uh=function(e,t){var i=t/8|0;return(e[i]|e[i+1]<<8|e[i+2]<<16)>>(t&7)},Kx=function(e){return(e+7)/8|0},Qx=function(e,t,i){return(t==null||t<0)&&(t=0),(i==null||i>e.length)&&(i=e.length),new cr(e.subarray(t,i))},Zx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ca=function(e,t,i){var r=new Error(t||Zx[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,ca),!i)throw r;return r},Jx=function(e,t,i,r){var a=e.length,o=r?r.length:0;if(!a||t.f&&!t.l)return i||new cr(0);var s=!i,n=s||t.i!=2,l=t.i;s&&(i=new cr(a*3));var u=function(_e){var Xe=i.length;if(_e>Xe){var oe=new cr(Math.max(Xe*2,_e));oe.set(i),i=oe}},h=t.f||0,c=t.p||0,d=t.b||0,f=t.l,g=t.d,v=t.m,m=t.n,p=a*8;do{if(!f){h=Cr(e,c,1);var x=Cr(e,c+1,3);if(c+=3,x)if(x==1)f=jx,g=Yx,v=9,m=5;else if(x==2){var b=Cr(e,c,31)+257,y=Cr(e,c+10,15)+4,w=b+Cr(e,c+5,31)+1;c+=14;for(var A=new cr(w),M=new cr(19),E=0;E<y;++E)M[Wx[E]]=Cr(e,c+E*3,7);c+=y*3;for(var R=Nh(M),N=(1<<R)-1,P=Ps(M,R,1),E=0;E<w;){var I=P[Cr(e,c,N)];c+=I&15;var z=I>>4;if(z<16)A[E++]=z;else{var D=0,B=0;for(z==16?(B=3+Cr(e,c,3),c+=2,D=A[E-1]):z==17?(B=3+Cr(e,c,7),c+=3):z==18&&(B=11+Cr(e,c,127),c+=7);B--;)A[E++]=D}}var K=A.subarray(0,b),G=A.subarray(b);v=Nh(K),m=Nh(G),f=Ps(K,v,1),g=Ps(G,m,1)}else ca(1);else{var z=Kx(c)+4,te=e[z-4]|e[z-3]<<8,Y=z+te;if(Y>a){l&&ca(0);break}n&&u(d+te),i.set(e.subarray(z,Y),d),t.b=d+=te,t.p=c=Y*8,t.f=h;continue}if(c>p){l&&ca(0);break}}n&&u(d+131072);for(var W=(1<<v)-1,ee=(1<<m)-1,me=c;;me=c){var D=f[Uh(e,c)&W],J=D>>4;if(c+=D&15,c>p){l&&ca(0);break}if(D||ca(2),J<256)i[d++]=J;else if(J==256){me=c,f=null;break}else{var se=J-254;if(J>264){var E=J-257,be=af[E];se=Cr(e,c,(1<<be)-1)+lf[E],c+=be}var Ie=g[Uh(e,c)&ee],ke=Ie>>4;Ie||ca(3),c+=Ie&15;var G=qx[ke];if(ke>3){var be=of[ke];G+=Uh(e,c)&(1<<be)-1,c+=be}if(c>p){l&&ca(0);break}n&&u(d+131072);var ve=d+se;if(d<G){var Ze=o-G,Fe=Math.min(G,ve);for(Ze+d<0&&ca(3);d<Fe;++d)i[d]=r[Ze+d]}for(;d<ve;++d)i[d]=i[d-G]}}t.l=f,t.p=me,t.b=d,t.f=h,f&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h);return d!=i.length&&s?Qx(i,0,d):i.subarray(0,d)},$x=new cr(0);function e4(e,t){return Jx(e,{i:2},t&&t.out,t&&t.dictionary)}var t4=typeof TextDecoder<"u"&&new TextDecoder,i4=0;try{t4.decode($x,{stream:!0}),i4=1}catch{}var tl=[256,128,64,32,16,8],Ds=tl.reduce((e,t)=>e+6*t*t,0);function r4(e){let t=e4(e);if(t.length!==Ds*6)throw Error("\u706F\u68DA\u5C3A\u5BF8\u4E0E\u7EB9\u7406\u4E0D\u7B26");let i=new Uint16Array(Ds*4);for(let r=0;r<3;r++){let a=r*2*Ds,o=a+Ds,s=0;for(let n=0,l=r;n<Ds;n++,l+=4){let u=t[a+n]|t[o+n]<<8;s+=u>>>1^-(u&1),i[l]=s+(r?i[l-1]:0),r===0&&(i[l+3]=15360)}}return i}function a4(e,t){let i=r4(t),r=0,a=Array.from({length:6},()=>{let s=tl.map(n=>{let l=i.subarray(r,r+4*n*n);return r+=l.length,{width:n,height:n,data:l}});return{width:tl[0],height:tl[0],mipmaps:s}}),o=new Pm(a,Mr,lr);o.colorSpace=hs,o.minFilter=Ji,o.magFilter=ti,o.isPMREMTexture=!0,o.needsUpdate=!0,e.environment=o,e.environmentIntensity=.72}function o4(){let e=new Uint8Array(1048576),t=9081,i=()=>((t=Math.imul(1664525,t)+1013904223>>>0)>>>8)/16777216,r=()=>Math.round(255*(i()+i())*.5),a=32,o=512/a,s=Array.from({length:a*a},()=>[.2+i()*.6,.2+i()*.6,i()]),n=(u,h)=>s[(u+a)%a+(h+a)%a*a];for(let u=0,h=0;u<512;u++){let c=r();for(let d=0;d<512;d++){let f=d/o,g=u/o,v=3,m=3,p=0;for(let b=Math.floor(g)-1;b<=Math.floor(g)+1;b++)for(let y=Math.floor(f)-1;y<=Math.floor(f)+1;y++){let[w,A,M]=n(y,b),E=(y+w-f)**2+(b+A-g)**2;E<v?(m=v,v=E,p=M):E<m&&(m=E)}let x=Math.min(1,(m-v)*5.95);e[h++]=r(),e[h++]=r(),e[h++]=Math.round(.68*c+.32*r()),e[h++]=Math.round(209*x*(.78+.22*p)*(1-v*.39)+.18*r())}}let l=new sh(e,512,512);return l.wrapS=l.wrapT=uo,l.magFilter=ti,l.minFilter=Ji,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var s4={polar:[.44,.08,0,1.26],ceramic:[.24,.04,0,1.1],ivory:[.39,0,0,1.1],steel:[.35,.61,0,.74],titanium:[.39,.62,0,.67],alum:[.37,.78,0,.81],chrome:[.13,.1,0,.92],brass:[.32,.3,0,1.08],charcoal:[.47,.34,0,1.04],dark:[.47,.1,0,1.2],black:[.32,.06,0,1],rubber:[.86,0,.29,1.65],grip:[.88,0,1,.66],yellow:[.31,0,0,1.2],vinyl:[.45,.32,0,.71],magnet:[.39,.48,0,.91],enamel:[.19,.06,0,1.09]},n4=`
  vec3 axis=abs(gearNormal);
  vec2 grainUV=axis.z>max(axis.x,axis.y)?gearCoord.xy:(axis.y>axis.x?gearCoord.xz:gearCoord.zy);
  vec4 grit=texture2D(wearMap,grainUV*finish.w);
  float satin=grit.b-.5;
  float stamp=grit.a-.48;
  float fleck=grit.r-.5;
  vec2 shift=vec2(grit.rg-.5)*finish.x*.192;
  shift.y+=satin*finish.y*.139;
  vec2 relief=vec2(dFdx(stamp),dFdy(stamp));
  normal=normalize(normal+vec3(shift-relief*finish.z*.32,0.));
  diffuseColor.rgb*=1.+finish.x*.42*fleck+finish.y*.49*satin+finish.z*.52*stamp;
  roughnessFactor=clamp(roughnessFactor+finish.x*.22*fleck+finish.y*.37*satin+finish.z*.19*stamp,.052,.98);
`;function l4(e,t){if(!e.isMeshStandardMaterial)return;let i=s4[e.name],r=e.onBeforeCompile,a=e.customProgramCacheKey()+(e.userData.iris?"/iris":""),o=e.userData.iris?"gearCoord=vec3(uv,0.);gearNormal=vec3(0.,0.,1.);":"gearCoord=position;gearNormal=normal;";e.customProgramCacheKey=()=>a+(i?"/knurl":"/smooth"),e.onBeforeCompile=function(s,n){r.call(this,s,n),Object.assign(s.uniforms,t),i&&(s.uniforms.finish={value:new Ft(...i)});let l="varying vec3 gearPoint;"+(i?" varying vec3 gearCoord; varying vec3 gearNormal;":"")+`
`;s.vertexShader=l+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gearPoint=(modelMatrix*vec4(transformed,1.)).xyz;`+(i?o:"")),s.fragmentShader=l+`uniform highp sampler3D casing;uniform mat4 gearLocal;uniform float whole;
`+(i?`uniform sampler2D wearMap;uniform vec4 finish;
`:"")+s.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(i?n4:"")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+Gx)}}function cf(e,t,i,r=!1){a4(t,i);function a(v,m,p,x,b){let y=new Sh(v,m);return y.position.set(p,x,b),t.add(y),y}let o=a(16775145,r?1.86:1.93,-4.1,6.8,5.1);a(14281215,.863,4,1.92,2.71),a(13230079,2.26,1.61,3.86,-4.5),a(16773069,.43,-3.4,-2,-1.37),e.shadowMap.enabled=!0,e.shadowMap.type=or,o.castShadow=!0;let s=r?1024:1536;o.shadow.mapSize.set(s,s),o.shadow.bias=-19e-5,o.shadow.normalBias=.007,o.shadow.radius=2.6;let n=r?2.96:3.92;Object.assign(o.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:3,far:16}),o.shadow.camera.updateProjectionMatrix();let l=new Map,u={wearMap:{value:o4()},gearLocal:{value:new ft},whole:{value:1},casing:{value:null}};function h(v){v.userData.shell=Hx(v),v.traverse(m=>{if(!m.isMesh)return;let p=m.material;if(!l.has(p)){let x=p.clone();x.onBeforeCompile=p.onBeforeCompile,x.customProgramCacheKey=p.customProgramCacheKey,l4(x,u),l.set(p,x)}m.material=l.get(p),m.receiveShadow=!p.userData.flat&&!p.transparent,m.castShadow=m.receiveShadow})}function c(v,m=1){v.updateWorldMatrix(!0,!1),u.gearLocal.value.copy(v.matrixWorld).invert(),u.whole.value=m,u.casing.value=v.userData.shell}let d=!1,f=!1;function g(v,m){if(!d&&(d=!0,typeof document>"u"&&e.extensions.has("KHR_parallel_shader_compile"))){f=!0;let p=()=>{f=!1,m()};try{e.compileAsync(t,v).then(p,p)}catch{f=!1}}return f}return{install:h,expose:c,develop:g}}function Ih(e=!1){let t=new ji({color:e?7246763:7705253,metalness:.39,roughness:e?.098:.161,transparent:!0,opacity:.24,depthWrite:!1});return t.customProgramCacheKey=()=>e?"meter-window":"reel-window",t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float viewCos=clamp(dot(normal,geometryViewDir),0.,1.);
      float edge=pow(1.-viewCos,2.85);
      vec3 band=reflectedLight.indirectSpecular+reflectedLight.directSpecular*.35;
      float panel=dot(band,vec3(.21,.72,.07));
      outgoingLight=vec3(.024,.041,.067)+band*(.69+.29*edge);
      diffuseColor.a=clamp(${e?".036":".138"}+panel*.34+edge*.53,0.,${e?".32":".55"});
      #include <opaque_fragment>`)},t}var zo={name:"DEEP",tagline:"\u4E2A\u4EBA\u5B98\u7F51",subtitle:"STUDENT MAKER / OPEN SOURCE",bio:"\u653E\u5B66\u540E\u5199\u4EE3\u7801\uFF0C\u5199\u5B8C\u4E86\u5C31\u5F00\u6E90",interests:["VIBE CODING","\u4EA4\u4E92\u8BBE\u8BA1","\u5C0F\u8BF4"],description:"deepseekv5 \u7684\u4E2A\u4EBA\u5B98\u7F51\uFF1A\u684C\u9762\u5DE5\u5177\u30013D \u7F51\u9875\u3001\u81EA\u52A8\u5316\u4E0E AI \u667A\u80FD\u4F53\uFF0C\u5168\u90E8\u5F00\u6E90\u3002",projects:{frame:{title:"Kitten",summary:"\u7ED9\u7F16\u7A0B\u732B KittenN \u7F16\u8F91\u5668\u6362\u4E00\u5957\u6DF1\u8272\u73BB\u7483\u4E3B\u9898\u3002",link:"https://github.com/deepseekv5/kittenN-cyberpunk-editor"},tape:{title:"Arcade",summary:"\u5728\u6D4F\u89C8\u5668\u91CC\u8D70\u8FDB\u522B\u4EBA\u642D\u597D\u7684 3D \u5730\u56FE\u3002",link:"https://github.com/deepseekv5/arcadia-base"},node:{title:"WineGo",summary:"\u5728 Mac \u4E0A\u8DD1 exe\uFF0C\u4E0D\u88C5\u865A\u62DF\u673A\u3002",link:"https://github.com/deepseekv5/WineAppRunner"},rover:{title:"Jutian",summary:"\u80FD\u8BFB\u6587\u4EF6\u3001\u8DD1\u7EC8\u7AEF\u3001\u505A PPT \u7684\u684C\u9762\u667A\u80FD\u4F53\u3002",link:"https://deepseekv5.github.io/jutian-agent/"},orbit:{title:"\u5C0F\u8BF4\u96C6",summary:"\u4E24\u7BC7\u5316\u540D\u5199\u4F5C\u7684\u6821\u56ED\u6545\u4E8B\uFF0C\u5171 16 \u7AE0\u3002",link:"https://deepseekv5.github.io/novels-lock.html"}},gallery:["\u6668\u5149\u8D8A\u8FC7\u96EA\u5CF0\uFF0C\u7167\u4EAE\u94F6\u8272\u5706\u9876\u548C\u4E2D\u7EE7\u5854\u3002\u4E00\u5217\u4E24\u8282\u7F16\u7EC4\u7684\u9EC4\u767D\u5217\u8F66\u6B63\u9A76\u5165\u9632\u96EA\u5ECA\u3002","\u6674\u7A7A\u4E0B\uFF0C\u9EC4\u767D\u5217\u8F66\u8DE8\u8FC7\u84DD\u8272\u6D77\u6E7E\uFF0C\u6CBF\u7740\u5F2F\u66F2\u7684\u9AD8\u67B6\u9A76\u5411\u5C71\u8170\u4E0A\u7684\u767D\u5854\u3002","\u66AE\u8272\u4E2D\uFF0C\u9AD8\u539F\u4E0A\u7684\u4E94\u5EA7\u5929\u7EBF\u671D\u5411\u540C\u4E00\u7247\u5929\u7A7A\uFF0C\u4E3B\u76D8\u65C1\u6709\u673A\u623F\u548C\u4E24\u6839\u901A\u4FE1\u6845\u6746\u3002"],preferences:{parallax:!0,dialDay:!1,sound:!1}},df={A:"M0 100 34 0H66L100 100H72L67 82H33L28 100ZM40 61H60L50 27Z",B:"M3 0H62Q94 0 94 26Q94 41 80 48Q97 52 97 72Q97 100 64 100H3ZM30 21V39H57Q67 39 67 30Q67 21 57 21ZM30 59V79H59Q70 79 70 69Q70 59 59 59Z",C:"M99 37H71Q68 22 51 22Q28 22 28 50Q28 78 51 78Q67 78 71 62H99Q95 100 50 100Q0 100 0 50Q0 0 50 0Q95 0 99 37Z",D:"M3 0H46Q98 0 98 50Q98 100 46 100H3ZM31 23V77H45Q70 77 70 50Q70 23 45 23Z",E:"M4 0H95V22H32V39H86V60H32V78H96V100H4Z",F:"M5 0H97V23H33V41H87V64H33V100H5Z",G:"M98 33H69Q65 22 50 22Q28 22 28 50Q28 78 51 78Q68 78 72 63H48V44H98V100H79L77 91Q66 100 48 100Q0 100 0 50Q0 0 51 0Q91 0 98 33Z",H:"M2 0H30V36H70V0H98V100H70V61H30V100H2Z",I:"M14 0H86V22H64V78H86V100H14V78H36V22H14Z",J:"M37 0H92V63Q92 100 49 100Q7 100 7 61H34Q34 77 49 77Q64 77 64 61V22H37Z",K:"M2 0H30V40L64 0H98L59 43L100 100H66L40 63L30 74V100H2Z",L:"M6 0H34V76H96V100H6Z",M:"M0 0H33L50 49L67 0H100V100H75V42L57 100H43L25 42V100H0Z",N:"M2 0H30L71 56V0H98V100H71L29 44V100H2Z",O:"M50 0Q100 0 100 50Q100 100 50 100Q0 100 0 50Q0 0 50 0ZM50 23Q28 23 28 50Q28 77 50 77Q72 77 72 50Q72 23 50 23Z",P:"M4 0H58Q96 0 96 35Q96 69 58 69H32V100H4ZM32 22V47H55Q68 47 68 35Q68 22 55 22Z",R:"M3 0H60Q96 0 96 33Q96 55 77 62L99 100H67L48 66H31V100H3ZM31 21V45H55Q68 45 68 33Q68 21 55 21Z",S:"M94 31H67Q67 20 49 20Q33 20 33 28Q33 35 57 39Q97 45 97 69Q97 100 50 100Q4 100 2 66H30Q32 79 51 79Q69 79 69 71Q69 64 48 61Q5 55 5 31Q5 0 50 0Q92 0 94 31Z",T:"M0 0H100V24H64V100H36V24H0Z",U:"M2 0H30V57Q30 77 50 77Q70 77 70 57V0H98V57Q98 100 50 100Q2 100 2 57Z",V:"M0 0H30L50 68L70 0H100L66 100H34Z",W:"M0 0H24L33 60L42 0H58L67 60L76 0H100L82 100H58L50 50L42 100H18Z",X:"M1 0H33L50 29L68 0H99L66 49L100 100H67L50 71L33 100H0L34 49Z",Y:"M0 0H31L50 37L69 0H100L64 63V100H36V63Z",Z:"M4 0H96V22L43 77H96V100H3V78L57 23H4Z"};df.Q="M49 0Q98 0 98 48Q98 71 87 82L100 100H74L70 94Q59 98 49 98Q0 98 0 49Q0 0 49 0ZM49 23Q28 23 28 49Q28 76 49 76L57 75L45 58H68L70 61L71 49Q71 23 49 23Z";var u4=e=>df[e[0]],Ns=new O;function dr(e,t,i,r,a,o){let s=2*Math.PI*a/4,n=Math.max(o-2*a,0),l=Math.PI/4;Ns.copy(t),Ns[r]=0,Ns.normalize();let u=.5*s/(s+n),h=1-Ns.angleTo(e)/l;return Math.sign(Ns[i])===1?h*u:n/(s+n)+u+u*(1-h)}var h4=class wp extends Ao{constructor(t=1,i=1,r=1,a=2,o=.1){let s=a*2+1;if(o=Math.min(t/2,i/2,r/2,o),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:o},s===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let l=new O,u=new O,h=new O(t,i,r).divideScalar(2).subScalar(o),c=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=c.length/6,v=new O,m=.5/s;for(let p=0,x=0;p<c.length;p+=3,x+=2)switch(l.fromArray(c,p),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),c[p+0]=h.x*Math.sign(l.x)+u.x*o,c[p+1]=h.y*Math.sign(l.y)+u.y*o,c[p+2]=h.z*Math.sign(l.z)+u.z*o,d[p+0]=u.x,d[p+1]=u.y,d[p+2]=u.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[x+0]=dr(v,u,"z","y",o,r),f[x+1]=1-dr(v,u,"y","z",o,i);break;case 1:v.set(-1,0,0),f[x+0]=1-dr(v,u,"z","y",o,r),f[x+1]=1-dr(v,u,"y","z",o,i);break;case 2:v.set(0,1,0),f[x+0]=1-dr(v,u,"x","z",o,t),f[x+1]=dr(v,u,"z","x",o,r);break;case 3:v.set(0,-1,0),f[x+0]=1-dr(v,u,"x","z",o,t),f[x+1]=1-dr(v,u,"z","x",o,r);break;case 4:v.set(0,0,1),f[x+0]=1-dr(v,u,"x","y",o,t),f[x+1]=1-dr(v,u,"y","x",o,i);break;case 5:v.set(0,0,-1),f[x+0]=dr(v,u,"x","y",o,t),f[x+1]=1-dr(v,u,"y","x",o,i);break}}static fromJSON(t){return new wp(t.width,t.height,t.depth,t.segments,t.radius)}};function c4(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},s={},n=e[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=n;let u=0;for(let h=0;h<e.length;++h){let c=e[h],d=0,f=0;if(i!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in c.attributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(c.attributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(n!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in c.morphAttributes){if(!a.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(c.morphAttributes[g]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(i)g=c.index.count;else if(c.attributes.position!==void 0)g=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,h),u+=g}}if(i){let h=0,c=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let g=0;g<f.count;++g)c.push(f.getX(g)+h);h+=e[d].attributes.position.count}l.setIndex(c)}for(let h in o){let c=ff(o[h]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,c)}for(let h in s){let c=s[h][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<c;++d){let f=[];for(let v=0;v<s[h].length;++v)f.push(s[h][v][d]);let g=ff(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ff(e){let t,i,r,a=-1,o=0;for(let u=0;u<e.length;++u){let h=e[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=h.itemSize),i!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=h.normalized),r!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*i}let s=new t(o),n=new Li(s,i,r),l=0;for(let u=0;u<e.length;++u){let h=e[u];if(h.isInterleavedBufferAttribute){let c=l/i;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<i;g++){let v=h.getComponent(d,g);n.setComponent(d+c,g,v)}}else s.set(h.array,l);l+=h.count*i}return a!==void 0&&(n.gpuType=a),n}var qt=Math.PI,mt=2*qt,Re=qt/2,{sin:dt,cos:_t}=Math,La=(e=0,t=0,i=0)=>new O(e,t,i),il=new Map,Us=(e,t)=>(il.has(e)||il.set(e,t()),il.get(e));function $t(e,t=.1,i=.6,r={}){return new ji({color:e,metalness:t,roughness:i,...r})}var S={polar:$t(15000799,.27,.384),ceramic:$t(16118761,.09,.47),ivory:$t(12369333,.08,.54),alum:$t(12172480,.95,.28),chrome:$t(15264751,.99,.15),steel:$t(8358289,.85,.33),titanium:$t(5263962,.79,.32),charcoal:$t(2566188,.48,.43),dark:$t(1579550,.28,.56),rubber:$t(1513500,.04,.71),grip:$t(2566701,.026,.65),enamel:$t(3160384,.58,.276),magnet:$t(5322285,.46,.337,{side:ht}),vinyl:$t(3878182,.41,.351),black:$t(526603,.25,.41),brass:$t(13078601,.92,.33),yellow:$t(16763648,.06,.48,{emissive:4007680}),accent:$t(16742412,.14,.38),light:$t(16769298,.02,.3,{emissive:16174096,emissiveIntensity:1.26}),red:$t(16206373,.34,.2,{emissive:9178628}),glass:$t(1318448,.7,.08),clear:$t(10462640,.39,.21,{transparent:!0,opacity:.24,depthWrite:!1}),smoke:$t(3357253,.66,.19,{transparent:!0,opacity:.54,depthWrite:!1})};for(let[e,t]of Object.entries(S))t.name=e;function xt(e,t=0,i=0,r=0){let a=new zt;return a.userData.axis=La(t,i,r),e.add(a),a}function he(e,t=0,i=0,r=0){e.userData.travel=t||i||r?La(t,i,r):null}function d4(e,t){for(let i of e.children){let{travel:r,zero:a}=i.userData;r&&a&&i.position.copy(a).addScaledVector(r,t)}}function bi(e,t,i,r,a,o,s=0,n=0,l=0){let u=new Di(t,i);return u.position.set(r,a,o),u.rotation.set(s,n,l),e.add(u),e.userData.travel&&(u.userData.travel=e.userData.travel),u}function U(e,t,i,r,a,o,s,n,l=0,u=0){let h=[o,s,n,l].join("_");return bi(e,Us(h,()=>l?new h4(o,s,n,l>.08?3:l>.028?2:1,l):new Ao(o,s,n)),t,i,r,a,0,0,u)}function re(e,t,i,r,a,o,s,n=Re,l=64,u=o){let h=["drum",o,u,s,l].join("_");return bi(e,Us(h,()=>new uh(o,u,s,l)),t,i,r,a,n)}function Fh(e,t,i,r,a,o,s=o,n=o){let l=bi(e,Us("lens",()=>new _h(1,40,24)),t,i,r,a);return l.scale.set(o,s,n),l}function ge(e,t,i,r,a,o,s,n,l=.008,u=Re,h=80){let c=["ring",o,s,n,l,h].join("_");return bi(e,Us(c,()=>{let d=Math.min(l,n*.4,(o-s)*.36),f=n*.5,g=[[s,-f+d],[s+d,-f],[o-d,-f],[o,-f+d],[o,f-d],[o-d,f],[s+d,f],[s,f-d],[s,-f+d]];return new ug(g.map(([v,m])=>new Se(v,m)),h)}),t,i,r,a,u)}function Is(e,t,i,r=.012){let a=new Vn(i.map(o=>La(...o)));return bi(e,new xh(a,i.length*5,r,8,!1),t,0,0,0)}function di(e,t,i,r,a=.045,o=1,s=S.steel){re(e,S.black,t,i,r,a*1.15,.01,Re,20),re(e,s,t,i,r+o*.006,a,.016,Re,20);let n=dt(27*t+7*i)*2;for(let l of[n,n+Re])U(e,S.black,t,i,r+o*.015,a*1.42,a*.23,.004,0,l)}function Fs(e,t,i,r,a,o,s,n,l=Re,u=.018,h=.016){for(let c=0;c<n;c++){let d=mt*c/n,f=o*dt(d),g=o*_t(d);l===Re?U(e,t,i+f,r+g,a,u,h,s,0,-d):U(e,t,i+f,r,a+g,u,s,h).rotation.y=d}}function zi(e,t,i,r=!0){let a=typeof document>"u"?new OffscreenCanvas(e,t):document.createElement("canvas");a.width=e,a.height=t;let o=a.getContext("2d");o.textBaseline="middle",o.fillStyle="#fff",i(o,e,t);let s=new Lm(a);s.colorSpace=$i,s.anisotropy=4;let n=new ah({map:s,toneMapped:!1,alphaTest:r?.32:0});return n.userData.flat=!0,n}function fr(e,t,i,r,a,o,s,n=0,l=0,u=0){return bi(e,Us("print_"+o+"_"+s,()=>new Po(o,s)),t,i,r,a,l,n,u)}function li(e,t,i,r,a,o,s,n,l=0,u=0,h=0,c=800){let d=s/n,f=Math.ceil(d*80),g=zi(f,80,(v,m,p)=>{v.font=c+" 70px Arial",v.fillStyle=i,v.textAlign="center";let x=v.measureText(t).width;v.translate(m/2,p/2+4),v.scale(m/x,1),v.fillText(t,0,0)});return fr(e,g,r,a,o,s,n,l,u,h)}function Bo(e,t,i,r,a,o,s="#111416",n=0){fr(e,zi(420,95,l=>{l.fillStyle=s;for(let u=0;u<50;u++)l.fillRect(u*8.4,0,u%4?2+u%3*1.5:7,95)}),t,i,r,a,o,n)}function ko(e,t,i,r,a,o="#16181c",s=0){fr(e,zi(240,182,n=>{if(zo.name!=="YHMX"){n.translate(29,0),n.scale(1.82,1.82),n.fillStyle=o,n.fill(new Path2D(u4(zo.name)),"evenodd");return}n.scale(4,4),n.fillStyle=o,n.fill(new Path2D("M1 0h12l17 28L47 0h12L36 37v8H24v-8ZM13 30l8 14H5zM47 30l8 14H39Z")),n.fillStyle="#ffdf00",n.fill(new Path2D("M20 0h20L30 17Z"))}),t,i,r,a,a*.758,s)}function Ho(e){for(let t of e.children){let i=new Map;he(t);for(let r of t.children){let a=r.material,o=r.userData.travel,s=a.id+"|"+(o?o.toArray().join(","):"");i.has(s)||i.set(s,[]),i.get(s).push(r)}for(let r of i.values()){if(r.length<2)continue;let a=r[0].material,o=r.map(l=>{l.updateMatrix();let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();return u.applyMatrix4(l.matrix),u}),s=c4(o);if(!s)continue;o.forEach(l=>l.dispose()),t.remove(...r);let n=bi(t,s,a,0,0,0);r[0].userData.travel&&(n.userData.travel=r[0].userData.travel)}for(let r of t.children)r.userData.travel&&(r.userData.zero=r.position.clone())}return il.clear(),e}var Go=2*Math.PI/9,pf=.906,f4=.736,p4=-Math.PI/2+Go*.5,{sin:mf,cos:gf,acos:vf,sqrt:m4}=Math,g4=gf(Go*.5),v4=e=>f4*1.4/e,_4=[8,10,13,15,20,25,30,40,50,60,80,100,125,160,200,250,320,400,500,640,800,1e3,1250,1600,2e3];function x4(e){let t=500*(2.8/e)**2,i=r=>Math.abs(Math.log2(t/r));return _4.reduce((r,a)=>i(a)<i(r)?a:r)}var rl=(e,t)=>[t*gf(e),t*mf(e)];function _f(e,t=0){let i=p4+t*Go,r=e*g4,a=i-vf(r/pf),o=a+Math.PI/2,s=a+Go*.5,n=a+vf(r),l=m4(1-r*r)-e*mf(Go*.5);return{pin:i,angle:o,vertex:s,outer:n,h:r,free:l,tip:rl(s,e),pivot:rl(i,pf),rim:rl(n,1)}}function y4(e,t,i,r,a){let o=1.09*a,s=[],n=12,l=m=>-.002+Math.min(m/n,1)*1.004,u=n+3,h=new Gt,c=new Li(new Float32Array(9*u*6),3);c.setUsage(ld);for(let m=0;m<9;m++)for(let p=0;p<u;p++){let x=2*(m*u+p);p!==n&&p<u-1&&s.push(x,x+2,x+1,x+1,x+2,x+3)}h.setAttribute("position",c);let d=new Li(new Float32Array(9*u*4),2);d.setUsage(ld),h.setAttribute("uv",d),h.setIndex(s);let f;function g(m){if(m===f)return;f=m;let p=v4(m);for(let x=0,b=0;x<9;x++){let y=_f(p,x),w=_f(p,x+1),A=Math.cos(y.angle),M=Math.sin(y.angle),E=(R,N,P)=>{let I=R-y.pivot[0],z=N-y.pivot[1];d.setXY(b,o*(I*A+z*M),o*(z*A-I*M)),c.setXYZ(b++,o*R,-o*N,P)};for(let R=0;R<u;R++){let N=l(R),P=(1-N)*y.tip[0]+N*w.tip[0],I=(1-N)*y.tip[1]+N*w.tip[1],[z,D]=rl(y.outer+Go*N,1),B=R===u-1?-.0014:.0116*N+.0037*Math.sin(qt*N);E(P,I,B),E(z,D,B)}}d.needsUpdate=!0,c.needsUpdate=!0,h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere()}g(2.8);let v=new ji({color:4740965,metalness:.79,roughness:.37,side:ht});return v.name="titanium",v.userData.iris=!0,bi(e,h,v,t,i,r).name="diaphragm",g}function Oh(e,t,i,r,a,o,s,n,l){let u=(a*a+o*o)/(2*o),h=new _h(u,80,18,0,mt,0,Math.asin(a/u)),c=new ji({color:s,metalness:.64,roughness:.075,transparent:!0,depthWrite:!1,envMapIntensity:n,opacity:.44});c.customProgramCacheKey=()=>"optic-reflections",c.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      float incidence=clamp(dot(normal,geometryViewDir),0.,1.);
      float fresnel=pow(1.-incidence,3.);
      vec3 film=mix(vec3(.012,.084,.069),vec3(.088,.036,.17),.5+.5*cos(incidence*33.2));
      vec3 glint=reflectedLight.indirectSpecular*.68+reflectedLight.directSpecular*.42;
      float reflectance=dot(glint,vec3(.231,.651,.118));
      outgoingLight=glint+film*(.38+.87*fresnel);
      diffuseColor.a=clamp(.13+reflectance*1.34+.39*fresnel,.14,.82);
      #include <opaque_fragment>`)};let d=bi(e,h,c,t,i,r+o-u,Re);d.renderOrder=l}function M4(e,t,i,r,a){let o=new ji({color:660508,metalness:.45,roughness:.44});re(e,o,t,i,r-.245,.59,.039),ge(e,S.black,t,i,r-.128,.607,.497,.228,.008);for(let n=0;n<6;n++)ge(e,S.charcoal,t,i,r-.203+n*.031,.505,.478+n*.003,.014,.003);he(e,0,0,-.247),ge(e,S.alum,t,i,r-.219,a*.834,a*.795,.018,.003),Oh(e,t,i,r-.219,a*.805,.06,5982393,.97,1),he(e,0,0,.127);let s=y4(e,t,i,r-.147,a);return ge(e,S.black,t,i,r-.112,.521,.427,.025),ge(e,S.steel,t,i,r-.102,.456,.435,.012,.003),he(e,0,0,.401),ge(e,S.titanium,t,i,r-.091,a*.891,a*.865,.017,.003),Oh(e,t,i,r-.091,a*.876,.078,3763089,1.3,2),he(e,0,0,.654),ge(e,S.alum,t,i,r-.009,a*.984,a*.957,.021,.004),Oh(e,t,i,r-.009,a*.967,.119,8376280,1.19,3),s}function xf(e,t,i,r,a,o){if(re(e,S.black,t,a,i,r+.017,.06,0),re(e,S.brass,t,a+.043,i,.081,.084,0,24),he(e,0,.845,0),re(e,S.titanium,t,a+.081,i,r,.116,0),Fs(e,S.alum,t,a+.088,i,r,.096,52,0,.012,.012),he(e,0,1.245,0),re(e,S.steel,t,a+.152,i,r-.012,.026,0),re(e,o,t,a+.175,i,r-.059,.039,0),o===S.yellow&&(re(e,S.yellow,t,a+.207,i,r-.096,.055,0),ge(e,S.alum,t,a+.239,i,r-.112,r-.131,.012,.003,0,48),re(e,S.charcoal,t,a+.236,i,.062,.012,0,32),re(e,S.black,t,a+.245,i,.036,.009,0,24)),o===S.charcoal){for(let s=0;s<12;s++){let n=s*mt/12;U(e,s===0?S.yellow:S.polar,t+(r-.11)*dt(n),a+.195,i+(r-.11)*_t(n),.016,.005,s%3?.043:.09).rotation.y=n}li(e,"A","#eef0ef",t,a+.197,i,.12,.105,0,-Re)}he(e,0,.475,0)}function S4(e){U(e,S.rubber,-.31,-.12,-1.107,2.9,1.76,.18,.085),U(e,S.titanium,-.31,-.12,-1.206,2.76,1.63,.025,.013);let t=zi(900,518,(a,o,s)=>{let n=a.createLinearGradient(0,0,0,s);n.addColorStop(0,"#313b4d"),n.addColorStop(1,"#bebeb4"),a.fillStyle=n,a.fillRect(0,0,o,s),a.fillStyle="#ffd500",a.beginPath(),a.arc(627,196,81,0,mt),a.fill();for(let l=0;l<4;l++){a.beginPath(),a.moveTo(0,s);for(let u=0;u<240;u++)a.lineTo(u*o/239,229+l*51+56*_t(u*.04+l*2)+35*dt(u*.09+l)+10*dt(u*.37)+7*_t(u*1.5));a.lineTo(o,s),a.fillStyle=["#5a626c","#3c434b","#252a32","#111519"][l],a.fill()}a.fillStyle="#17212a",a.beginPath(),a.moveTo(0,411);for(let l=0;l<=120;l++){let u=l*7.5,h=259+Math.max(0,377-u)*.5+Math.max(0,u-512)*.28+Math.min(12,Math.abs(u-410)*.19)*(dt(u*.16)+_t(u*.3))*.47;a.lineTo(u,h)}a.lineTo(o,s),a.lineTo(0,s),a.fill(),a.fillRect(332,248,278,19),a.fillRect(527,263,24,115),a.fillStyle="#445364",a.fillRect(527,264,20,112),a.fillRect(268,341,257,38),a.fillStyle="#151a1d";for(let l=0;l<6;l++)a.fillRect(275+l*42,347,35,32);a.fillRect(401,201,82,52),a.fillRect(484,220,109,32),a.beginPath(),a.arc(442,201,41,qt,mt),a.fill(),a.fillStyle="#adbdc5",a.fillRect(403,207,79,10);for(let l=498;l<580;l+=26)a.fillRect(l,226,17,9);a.fillStyle="#ffdd10",a.fillRect(566,236,9,14),a.strokeStyle="#fff6",a.lineWidth=2;for(let l=1;l<3;l++)a.beginPath(),a.moveTo(o*l/3,0),a.lineTo(o*l/3,s),a.moveTo(0,s*l/3),a.lineTo(o,s*l/3),a.stroke();a.strokeStyle="#ffe700",a.strokeRect(390,199,120,120),a.fillStyle="#fff",a.font="bold 26px Consolas, monospace",a.fillText("FRAME  /  01",26,36),a.fillText("RAW",790,36),a.fillStyle="#ff4b33",a.beginPath(),a.arc(749,36,9,0,mt),a.fill()},!1);fr(e,t,-.31,-.12,-1.221,2.63,1.5,qt).name="display";let i,r=a=>{a=i??a;let{image:o}=t.map,s=o.getContext("2d");s.fillStyle="#111519",s.fillRect(0,450,900,68),s.fillStyle="#fff",s.font="bold 26px Consolas, monospace",s.fillText("A     1/"+x4(a)+"     F"+a.toFixed(1)+"     ISO 200",28,483),t.map.needsUpdate=!0};r(2.8),U(e,Ih(!0),-.31,-.12,-1.228,2.701,1.578,.033,.016),U(e,S.black,-1.6,.89,-1.142,.76,.42,.195,.05),U(e,S.glass,-1.6,.89,-1.244,.59,.286,.03,.015),U(e,S.rubber,1.76,.32,-1.096,.33,1.62,.21,.075);for(let a=0;a<5;a++)U(e,S.charcoal,1.76,.18+a*.12,-1.204,.22,.04,.02,.007);re(e,S.black,1.413,-.2,-1.105,.25,.12),re(e,S.steel,1.413,-.2,-1.169,.229,.01),re(e,S.charcoal,1.413,-.2,-1.182,.194,.02),re(e,S.polar,1.413,-.2,-1.216,.097,.06);for(let a=0;a<4;a++)U(e,a===0?S.yellow:S.charcoal,1.397,.31+a*.195,-1.113,.28,.14,.14,.045),U(e,S.dark,-.93+a*.42,.951,-1.093,.32,.13,.104,.04);return Bo(e,1.45,-.75,-1.068,.39,.13,"#bbb",qt),{reading:r,review:(a,o)=>{t.map.image.getContext("2d").putImageData(a,0,0),i=o,r(o)}}}function b4(e,t,i){let r=xt(e,0,0,.22),a=xt(e,0,0,.94),o=xt(e,0,0,1.94);ge(r,S.alum,t,i,.101,1.044,.766,.126,.02),ge(r,S.charcoal,t,i,.197,.997,.796,.131,.02),ge(r,S.yellow,t,i,.265,.982,.87,.034),ge(r,S.black,t,i,.239,.872,.742,.102,.012);for(let l=0;l<3;l++){let u=l*mt/3+.13;U(r,S.steel,t+.749*dt(u),i+.749*_t(u),.285,.4,.091,.062,.01,-u)}for(let l=0;l<8;l++){let u=l*qt/4+.15;di(r,t+.952*dt(u),i+.952*_t(u),.28,.027)}ge(a,S.black,t,i,.436,.963,.772,.352,.017),ge(a,S.titanium,t,i,.337,.969,.81,.041),ge(a,S.charcoal,t,i,.575,1.001,.813,.26,.021);for(let l=0;l<2;l++)ge(a,S.steel,t,i,.51+l*.14,1.007,.99,.015);for(let l=0;l<30;l++){let u=l*mt/30;U(a,l===0?S.yellow:S.polar,t+1.002*dt(u),i+1.002*_t(u),.582,.014,.01,l%5?.052:.104,0,-u)}ge(a,S.dark,t,i,.869,.958,.735,.35);for(let l=0;l<42;l++){let u=l*mt/42;U(a,l%7?S.ivory:S.yellow,t+.967*dt(u),i+.967*_t(u),.862,.012,.011,l%7?.029:.069,0,-u)}ge(a,S.titanium,t,i,.775,.978,.88,.096),ge(a,S.yellow,t,i,.921,.968,.94,.046),ge(a,S.black,t,i,.984,.978,.856,.06),he(o,0,0,-.657),ge(o,S.rubber,t,i,1.219,1.016,.792,.414,.038),Fs(o,S.charcoal,t,i,1.224,1.016,.364,104,Re,.029,.021),he(o,0,0,.902),ge(o,S.titanium,t,i,1.455,1.007,.812,.087,.015),ge(o,S.chrome,t,i,1.508,.974,.72,.025,.006),he(o,0,0,1.41),ge(o,S.black,t,i,1.566,.955,.662,.106,.022),ge(o,S.steel,t,i,1.615,.939,.919,.015,.004),ge(o,S.dark,t,i,1.625,.925,.668,.026,.004),he(o,0,0,.872);for(let l=0;l<4;l++)ge(o,l===1?S.titanium:S.black,t,i,1.62-.039*l,.682-.046*l,.636-.046*l,.043);ge(o,S.brass,t,i,1.536,.571,.55,.024),he(o);let s=M4(o,t,i,1.484,.526);he(o,0,0,1.417);let n=zi(768,768,(l,u)=>{l.translate(u/2,u/2),l.textAlign="center",l.fillStyle="#f4f4ed",l.font="bold 32px Arial";let h=(c,d,f,g=304)=>{l.save(),l.rotate(d);for(let v of c)l.save(),l.translate(0,-g),f<0&&l.rotate(qt),l.fillText(v,0,0),l.restore(),l.rotate(f);l.restore()};h("FIELD OPTICS    35mm   1:1.4",-1.18,.085),h("ASPH.   /   F\u201335   \xD8 52",4.18,-.091),l.fillStyle="#ffdf00",l.fillRect(-325,-8,42,16),l.fillRect(286,-8,42,16)});fr(o,n,t,i,1.641,2,2);for(let l=0;l<120;l++){let u=mt*l/120;U(o,l%10?S.titanium:S.alum,t+.883*dt(u),i+.883*_t(u),1.641,.007,l%10?.019:.044,.006,0,-u)}he(o,0,0,1.79);for(let l of[-1,1])di(o,t+.713*l,i-.31,1.643,.023);return s}function w4(){let e=new zt,t=xt(e,0,0,-.7),i=xt(e,-.62,0,-.7),r=xt(e,0,.64,-.7),a=xt(e,0,0,-1.56);U(t,S.rubber,0,-.022,-.506,4.22,2.175,1.097,.14),U(t,S.polar,0,-.174,-.472,4.216,1.8,1.108,.14),U(t,S.steel,0,-1.081,-.49,4.2,.187,1.099,.073),U(t,S.dark,0,-1.169,-.493,4.01,.07,.983,.034),U(t,S.black,-.41,-1.193,-.5,1.2,.034,.717,.017),re(t,S.chrome,.651,-1.216,-.51,.154,.055,0),re(t,S.black,.651,-1.248,-.51,.095,.014,0);for(let n of[-1,1]){let l=n*2.114;U(t,S.titanium,l,.487,-.48,.13,.362,.32,.058);let u=ge(t,S.alum,l+n*.126,.484,-.48,.146,.078,.092,.016);u.rotation.x=Re,di(t,n*1.899,.508,.087,.044),di(t,n*1.87,-.886,.085,.041)}U(t,S.charcoal,2.112,-.319,-.523,.044,1.065,.679,.021),U(t,S.dark,2.139,-.319,-.523,.023,.986,.558,.012),li(t,"I/O","#ccc",2.154,-.076,-.51,.23,.104,Re);for(let n=0;n<4;n++)U(t,S.titanium,2.157,-.35-.063*n,-.512,.016,.021,.337);let o=.28,s=-.09;re(t,S.black,o,s,.085,.878,.082),re(t,S.alum,o,s,.125,.833,.023),re(t,S.dark,o,s,.142,.772,.023),U(t,S.steel,o,s,.162,.978,.684,.04,.015),U(t,S.glass,o,s,.194,.883,.589,.04,.012),U(t,S.titanium,o+.791,s,.214,.09,.293,.092,.018);for(let n of[-1,1])U(t,S.brass,o+n*.466,s,.193,.016,.495,.024,.006);for(let n=0;n<4;n++)di(t,o+(n%2?-.526:.526),s+(n>1?.371:-.371),.169,.028);for(let n=0;n<8;n++)re(t,S.brass,o+(n-3.5)*.067,s-.532,.168,.021,.018,Re,12);U(i,S.black,-1.43,-.179,.101,1.171,1.731,.291,.139);for(let n of[.411,-.677])re(i,S.steel,-1.64,n,.256,.12,.075),ge(i,S.brass,-1.64,n,.296,.109,.073,.018,.002),di(i,-1.64,n,.312,.058);he(i,-.256,0,.385),U(i,S.grip,-1.662,-.193,.204,.81,1.724,.519,.184);for(let n=0;n<27;n++){let l=n%2===1;U(i,l?S.black:S.charcoal,-1.678,.508-n*.054,.465,.44,.021,.022,.006,-.18)}he(i,.152,0,.721),U(i,S.yellow,-1.146,-.183,.267,.172,1.692,.103,.045),li(i,"YH\u201301","#151616",-1.145,.273,.321,.496,.115,0,0,-Re),he(i,.152,0,1.014),U(i,S.steel,-1.151,-.67,.334,.187,.25,.101,.027),he(i,.152,0,1.365),di(i,-1.15,-.668,.386,.052,1,S.charcoal),Is(t,S.yellow,[[-2.24,.48,-.51],[-2.434,.36,-.38],[-2.467,.105,-.247],[-2.393,-.16,-.246],[-2.32,-.22,-.359],[-2.247,.04,-.38],[-2.219,.44,-.503]],.024),U(r,S.titanium,0,.719,-.493,4.226,.075,1.08,.037),he(r,0,.139,0),U(r,S.enamel,0,.791,-.502,3.892,.047,.869,.02);for(let n=0;n<8;n++)U(r,S.brass,(n-3.5)*.392,.824,-.248,.203,.033,.079);he(r,0,.408,0),U(r,S.ceramic,0,.981,-.496,4.237,.486,1.119,.089),he(r,0,.646,0),U(r,S.alum,0,1.221,-.497,4.133,.053,1.061,.025),he(r,0,.408,0),U(r,S.titanium,-1.432,.98,.071,1.036,.266,.055,.027),U(r,S.dark,-1.432,.98,.107,.97,.211,.026,.013),U(r,S.ivory,-1.503,.98,.127,.738,.158,.016,.008);for(let n=0;n<19;n++)U(r,S.polar,-1.826+n*.036,.98,.139,.021,.151,.014);re(r,S.red,-1.001,.988,.13,.047,.026,Re,24),U(r,S.black,1.512,.978,.077,.716,.32,.109,.042),U(r,S.titanium,1.512,.978,.145,.594,.276,.038,.019),he(r,0,.408,.35),U(r,S.glass,1.512,.978,.167,.531,.226,.023,.011),he(r,0,.408,0),U(r,S.charcoal,.908,.977,.065,.341,.259,.062,.03),U(r,S.glass,.908,.977,.105,.26,.184,.021,.01),ko(t,1.657,.278,.086,.381),li(t,"FRAME","#1a1c20",1.662,-.006,.086,.51,.133),li(t,"F\u201301","#191a1a",1.67,-.174,.086,.283,.076),Bo(t,1.647,-.755,.086,.424,.118),U(t,S.yellow,1.658,-.542,.089,.488,.09,.024);for(let n=0;n<4;n++)U(t,S.dark,1.495+n*.09,-.542,.104,.039,.094,.01,0,-.36);he(r,0,.684,0),xf(r,-1.514,-.536,.345,1.25,S.yellow),he(r,0,.684,0),xf(r,1.485,-.47,.398,1.25,S.charcoal),he(r,0,.911,0),re(r,S.black,-.869,1.286,-.733,.141,.089,0),re(r,S.steel,-.869,1.329,-.733,.114,.042,0),U(r,S.charcoal,.066,1.281,-.619,.713,.073,.751,.024);for(let n of[-1,1]){U(r,S.alum,.066+n*.292,1.338,-.619,.116,.076,.689,.022);for(let l=0;l<3;l++)re(r,S.brass,.066+n*.105,1.327,-.745+l*.126,.034,.032,0,24)}for(let n of[-1,1]){U(t,S.enamel,n*.944-.31,-.122,-1.051,.344,.948,.049,.021);for(let l=0;l<9;l++)U(t,S.brass,n*.944-.31,(l-4)*.082-.124,-1.08,.191,.034,.017,.005)}return e.userData.fNumber=2.8,Object.assign(e.userData,S4(a)),e.userData.aperture=b4(e,o,s),Ho(e)}var Os=[.807,.642],al=.139,E4=.012,T4=-.951-al;function A4(e=20){let t=(i,r)=>{let a=.9289999999999999,o=-.951- -.028,s=Math.hypot(a,o),n=(r-al)/s,l=Math.atan2(o,a)+Math.acos(n),u=(c,d,f,g)=>[i*(c+f*Math.cos(g)),d+f*Math.sin(g)],h=[u(.918,-.028,r,l)];for(let c=0;c<=e;c++){let d=l-(l+Math.PI/2)*(c/e);h.push(u(1.847,-.951,al,d))}return h};return[...t(-1,Os[0]),...t(1,Os[1]).reverse()]}var yf=3.5,Mf=(e,t)=>{let i=Math.max(0,Math.min(1,e/t));return t*i*i*i*(1-.5*i)+Math.max(0,e-t)};function C4(e){let t=Math.max(0,Math.min(yf,e));return 1.87*(Mf(t-.37,.31)-Mf(t-3.04,.46))}function R4(e){let t=C4(e);return Os.map(i=>t/i)}function Sf(e,t,i,r,a){ge(e,S.vinyl,t,i,r,a,.348,.269,.006,Re,128),ge(e,S.charcoal,t,i,r,.411,.29,.29),he(e,0,0,.204),ge(e,S.yellow,t,i,r,.388,.302,.298),ge(e,S.steel,t,i,r,.342,.239,.318),he(e,0,0,.79),ge(e,S.ceramic,t,i,r,.308,.205,.382);for(let o of[-1,1]){he(e,0,0,o*.027);for(let s=0;s<15;s++){let n=.421+(a-.43)*s/14;bi(e,new hg(n-(s%4?.005:.007),n,112),s%4?S.magnet:S.titanium,t,i,r+o*.135,0,o>0?0:qt)}he(e,0,0,o*.274),ge(e,S.alum,t,i,r+o*.148,.397,.389,.006,0),ge(e,S.steel,t,i,r+o*.147,a+.009,a-.005,.009,.003,Re,112);for(let s=0;s<3;s++){let n=s*mt/3+(t>0?.19:.44),l=(a-.44)/2,u=.421+l;U(e,S.charcoal,t+u*dt(n),i+u*_t(n),r+o*.151,.04,l*2,.013,.004,-n),U(e,S.yellow,t+(a-.045)*dt(n),i+(a-.045)*_t(n),r+o*.16,.062,.059,.01,0,-n)}}he(e,0,0,.79);for(let o=0;o<6;o++){let s=o*mt/6+(t>0?.19:.44),n=s+mt/12;U(e,S.ceramic,t+.189*dt(n),i+.189*_t(n),r,.083,.103,.357,.014,-n);for(let l of[-1,1])re(e,S.dark,t+.266*dt(s),i+.266*_t(s),r+l*.19,.018,.014,Re,18),U(e,S.charcoal,t+.369*dt(s),i+.369*_t(s),r+l*.15,.051,.017,.007,0,-s)}}function P4(e,t){let i=new Co;i.moveTo(-2.129,-1.392),i.lineTo(-2.129,1.392),i.lineTo(2.129,1.392),i.lineTo(2.129,-1.392),i.closePath();let r=(o,s,n)=>{let l=new xs;l.absarc(o,s,n,0,mt,!1),i.holes.push(l)};for(let o of[-1,1])r(o*.918,-.028,.297),r(o*.641,-1.218,.079),r(o*1.124,-1.213,.104);let a=new vh(i,{depth:.043,bevelSegments:2,bevelSize:.005,bevelThickness:.005,curveSegments:36});bi(e,a,Ih(),0,0,t*.314-.0215)}function bf(e,t){let i=.314*t;he(e,0,0,t*.29),P4(e,t),he(e);for(let a of[-1,1]){U(e,S.titanium,a*2.112,0,i*.79,.166,2.87,.232,.074),U(e,S.titanium,0,a*1.366,i*.79,4.3,.144,.244,.071),U(e,S.ivory,a*2.092,0,i,.108,2.759,.062,.024),U(e,S.ivory,0,a*1.346,i,4.215,.092,.064,.029);for(let o of[-1,1])he(e),re(e,S.titanium,a*1.989,o*1.237,i,.148,.104,Re,40),he(e,0,0,t*.937),di(e,a*1.989,o*1.237,i+.05*t,.081,t,S.alum);he(e);for(let o=0;o<14;o++)U(e,S.steel,a*2.064,(o-6.5)*.081,i+.036*t,.072,.023,.026,.007);he(e,0,0,t*.307),ge(e,S.enamel,a*.918,-.028,t*.255,.335,.291,.099),he(e,0,0,t*.575),ge(e,S.steel,a*.918,-.028,t*.341,.333,.3,.019,.004),ge(e,S.black,a*.918,-.028,t*.344,.346,.331,.011,.002);for(let[o,s,n]of[[.641,-1.218,.079],[1.124,-1.213,.104]])ge(e,S.dark,a*o,s,t*.29,n+.057,n-.006,.172,.013),ge(e,S.alum,a*o,s,t*.379,n+.025,n,.02,.006);he(e);for(let o=0;o<6;o++)U(e,S.charcoal,a*(1.506+o*.053),-1.167,.379*t,.024,.276,.042,.009,-.22*a)}let r=zi(632,212,(a,o,s)=>{a.fillStyle="#f2f3ed",a.font="bold 61px Arial",a.textAlign="center";for(let n=0;n<=12;n++){let l=76+n*40;n%6===0&&a.fillText(String(n*50/6),l,54),a.fillRect(l-4,n%3?126:103,8,n%3?52:91)}});he(e,0,0,t*.298),fr(e,r,0,-.36,t*.344,.718,.252,t===1?0:qt)}function wf(e,t){let i=zi(1536,272,(a,o,s)=>{a.fillStyle="#edede8",a.fillRect(0,0,o,s),a.fillStyle="#111215",a.fillRect(0,0,243,s),a.font="900 252px Arial",a.fillStyle="#ffdc00",a.fillText(t===1?"A":"B",31,149),a.fillStyle="#14161b",a.font="900 85px Arial",a.fillText("FIELD  /  TAPE",290,80),a.fillRect(290,137,830,6),a.font="bold 52px Consolas, monospace",a.fillText("STEREO   2 \xD7 45 MIN",292,200),a.fillStyle="#ffdb00",a.fillRect(1165,0,371,s),a.font="900 164px Arial",a.fillStyle="#131419",a.fillText("90",1286,106),a.font="900 38px Arial",a.fillText("TYPE II   CrO",1209,220);let n=1210+a.measureText("TYPE II   CrO").width;a.font="900 24px Arial",a.fillText("2",n,234),a.beginPath(),a.moveTo(1186,140),a.lineTo(1186,49),a.lineTo(1248,94),a.fill()},!1);U(e,S.ceramic,0,.98,.355*t,3.66,.644,.042,.013),fr(e,i,0,.98,.377*t,3.65,.633,t===1?0:qt),U(e,S.ivory,0,.662,.361*t,3.65,.061,.019);let r=zi(1400,32,(a,o,s)=>{a.fillStyle="#22252d",a.fillRect(0,0,o,s),a.fillStyle="#ffdb00";for(let n=0;n<36;n++)a.beginPath(),a.moveTo(n*40,0),a.lineTo(n*40+22,0),a.lineTo(n*40+4,s),a.lineTo(n*40-18,s),a.fill()},!1);fr(e,r,0,.595,t*.346,3.62,.083,t===1?0:qt),U(e,S.black,0,-.842,.32*t,3.514,.317,.11,.035),li(e,"YH\u201302   /   ANALOG ARCHIVE","#f1f2ed",0,-.84,.382*t,1.706,.126,t===1?0:qt),Bo(e,-1.346*t,-.834,.381*t,.543,.154,"#d6dadc",t===1?0:qt),ko(e,1.466*t,-.837,.385*t,.278,"#fafafa",t===1?0:qt)}function L4(e){let t=A4(),i=[],r=[],a=[];for(let n=0;n<t.length;n++){let[l,u]=t[n],h=l<0?-1:1,c=n===0||n===t.length-1,d=l-h*(c?.918:1.847),f=u-(c?-.028:-.951),g=E4/Math.hypot(d,f);for(let v of[0,1])for(let m of[-1,1])i.push(l+v*d*g,u+v*f*g,m*.1345),a.push(n/t.length,m*.5+.5);if(n>0)for(let[v,m]of[[0,1],[1,3],[3,2],[2,0]]){let p=(n-1)*4;r.push(p+v,p+m,p+4+m,p+v,p+4+m,p+4+v)}}let o=new Gt;o.setAttribute("position",new st(i,3)),o.setAttribute("uv",new st(a,2)),o.setIndex(r);let s=o.toNonIndexed();s.computeVertexNormals(),bi(e,s,S.magnet,0,0,0);for(let n of[-1,1]){he(e,n*.115,0,.11),re(e,S.alum,n*1.847,-.951,0,al,.308),he(e,n*.115,0,-.367),re(e,S.dark,n*1.847,-.951,0,.105,.384);for(let l of[-1,1])he(e,n*.115,0,l*.619),ge(e,S.steel,n*1.847,-.951,l*.161,.155,.101,.026,.005,Re,40),he(e,n*.115,0,l*.951),re(e,S.yellow,n*1.847,-.951,l*.205,.059,.037),di(e,n*1.847,-.951,l*.225,.034,l);he(e,0,0,-.456),re(e,S.black,n*.641,-.919,0,.088,.34),ge(e,S.brass,n*.641,-.919,0,.1,.088,.191,.003,Re,36),U(e,S.brass,n*.512,-.981,0,.31,.016,.195,.007,.417*n)}U(e,S.brass,0,-1.04,0,.755,.019,.195,.007),U(e,S.ivory,0,T4+.021,0,.324,.042,.24,.011),U(e,S.enamel,0,-.94,0,.75,.094,.285,.019);for(let n of[-1,1])U(e,S.enamel,n*.381,-.897,0,.077,.166,.285,.017)}function D4(){let e=new zt,t=xt(e),i=xt(e,0,.13,1.48),r=xt(e,0,0,-1.4),a=xt(e,0,-.53,.09),o=xt(e,-.41,.55,.57),s=xt(e,.45,.55,.57);bf(i,1),bf(r,-1),he(i,0,0,.773),wf(i,1),wf(r,-1),Sf(o,-.918,-.028,0,Os[0]),Sf(s,.918,-.028,0,Os[1]),L4(a),e.userData.wind=n=>{let l=R4(n);for(let u=0;u<2;u++){let h=u?s:o,c=l[u],d=u?.918:-.918,f=-.028;h.rotation.z=c,h.position.x+=d*(1-_t(c))+f*dt(c),h.position.y+=f*(1-_t(c))-d*dt(c)}};for(let n of[-1,1]){U(t,S.dark,n*2.115,0,0,.13,2.788,.35,.045),U(t,S.black,n*1.713,-1.367,0,.765,.136,.362,.038),U(t,S.steel,n*1.664,1.263,0,.442,.283,.357,.05),U(t,S.yellow,n*2.183,.636,0,.054,.56,.286,.02),U(t,S.rubber,n*1.664,1.389,0,.27,.12,.261,.028),U(t,S.charcoal,n*1.69,-1.246,0,.517,.22,.431,.03);for(let l of[-1,1])re(t,S.steel,n*1.989,l*1.237,0,.122,.467);U(t,S.enamel,n*1.03,.903,0,1.878,.057,.422,.017),U(t,S.enamel,n*1.96,.945,0,.22,.205,.422,.017),U(t,S.titanium,n*1.613,.942,0,.288,.054,.422,.013,.266*n);for(let l of[-1,1])U(t,S.smoke,n*1.807,-.007,.242*l,.352,1.468,.031,.015),U(t,S.dark,n*.843,.566,.226*l,1.296,.094,.062,.012),U(t,S.enamel,n*1.001,-.815,.205*l,1.371,.129,.07,.014)}return U(t,S.black,0,1.367,0,4.212,.136,.362,.038),U(t,S.charcoal,0,1.18,0,2.621,.258,.37,.056),Ho(e)}var Ef=2*Math.PI,N4=["C4","E4","G4"],U4=e=>440*2**([-9,-5,-2][e]/12),I4=[[[1,.39,-.27],[2,.14,1.82],[3,.73,1.27],[5,.11,-.82]],[[1,.51,.22],[2,.69,-.84],[4,.29,1.41],[6,.11,-.34]],[[1,.34,-1.51],[3,.32,.72],[5,.61,-.28],[7,.16,1.23]]];function Tf(e,t){let i=0;for(let[r,a,o]of I4[e])i+=a*Math.sin(r*t+o);return i}var zh=[];function Af(e,t){if(zh[e]===void 0){let i=0;for(let r=0;r<4096;r++)i=Math.max(i,Math.abs(Tf(e,Ef*r/4096)));zh[e]=.9999/i}return Tf(e,t)*zh[e]}var Cf=156,F4=e=>(e-.44)*1.24,O4=(e,t,i)=>t*Af(e,Ef*i+F4(t)),Vt=class{constructor(e=0,t=4,i=.68,r=5e-4){this.hz=t,this.damping=i,this.epsilon=r,this.snap(e)}get moving(){return this.value!==this.target||this.velocity!==0}snap(e=this.target){return this.target=this.value=e,this.velocity=0,e}step(e){if(!this.moving||e<=0)return this.value;let t=this.hz*2*Math.PI,i=this.damping,r=t*i,a=this.value-this.target,o=this.velocity,s,n;if(i<.99999){let u=t*Math.sqrt(1-i*i),h=Math.exp(-r*e);s=h*Math.cos(u*e),n=h*Math.sin(u*e)/u}else if(i>1.00001){let u=t*Math.sqrt(i*i-1),h=Math.exp((-r+u)*e),c=Math.exp((-r-u)*e);s=(h+c)*.5,n=(h-c)/2/u}else s=Math.exp(-t*e),n=e*s;let l=a*s+(o+r*a)*n;return this.velocity=o*s-(r*o+t*t*a)*n,Math.abs(l)<this.epsilon&&Math.abs(this.velocity)<t*this.epsilon?this.snap():(this.value=this.target+l,this.value)}};function z4(e){let t=0,i=0,r=o=>{let s=Math.min(.08,Math.max(.001,(o-i)*.001));i=o,t=0,e(s,o)&&!t&&(t=requestAnimationFrame(r))},a=()=>{t||(i=performance.now(),t=requestAnimationFrame(r))};return a.stop=()=>{cancelAnimationFrame(t),t=0},a}function Bh(e,t,i=360){return t+Math.round((e-t)/i)*i}var He=(e,t,i)=>e+(t-e)*i,bt=(e,t,i)=>Math.max(t,Math.min(i,e)),fi=e=>(e=bt(e,0,1),e*e*(3-2*e));function kh(e,t,i){if(typeof CSS>"u"||!CSS.supports("animation-timing-function","linear(0,1)"))return i;let r=new Vt(0,t,e);return r.target=1,"linear("+Array.from({length:33},(a,o)=>o===32?1:+r.step(o===0?0:.03125).toFixed(5)).join(",")+")"}var U6=kh(.6,1.83,"cubic-bezier(.19,.95,.2,1.22)"),I6=kh(.76,1.62,"cubic-bezier(.18,.76,.19,1.1)"),F6=kh(.48,2.16,"cubic-bezier(.18,1.48,.32,1)"),zs=new Float32Array(131072),Hh=192741;for(let e=0;e<zs.length;e+=2){Hh=Math.imul(Hh,1664525)+1013904223>>>0;let t=Hh*Math.PI/2147483648;zs[e]=Math.sin(t),zs[e+1]=Math.cos(t)}function Gh(e,t,i,r){let a=.5-i*i-r*r;if(a<=0)return 0;let o=((e&255)+((t&255)<<8))*2,s=a*a;return s*s*(i*zs[o]+r*zs[o+1])}var B4=.3660254037844386,Bs=.21132486540518713;function Ct(e,t){let i=(e+t)*B4,r=Math.floor(e+i),a=Math.floor(t+i),o=(r+a)*Bs,s=e-r+o,n=t-a+o,l=+(s>n),u=1-l;return 79*(Gh(r,a,s,n)+Gh(r+l,a+u,s-l+Bs,n-u+Bs)+Gh(r+1,a+1,s-1+2*Bs,n-1+2*Bs))}function Rf(e,t){let i=e-.626*t,r=t+.429*e,a=Ct(.395*i+.13,.188*r+4.986),o=Ct(.179*e-5,.357*t),s=Ct(.987*i+.52*o,.363*r-.146*a),n=Ct(i*2.091-.252*a,.956*r-.163);return .731*a-.322*Math.abs(s)+.139*n+.182*o+.077*Ct(3.98*i+.066,1.24*r+1.362)}var Qa=-29.56,Da=3.54,ks=12.67,Vo=5.582,ol=Da+Vo*Math.PI,tt={water:-.655,deck:4.039,main:[-6.49,2.117],line:0,west:Qa,east:Da,bend:Vo,outer:ks,back:ol,cut:[-16.77,ol+3.745],portals:[Qa-ks*2.368,ol+3.745],tunnel:8.643,tail:4.878,size:.878,buoys:[[-12.783,3.716,1.481],[.933,-2.298,3.31]]},{water:k4,portals:sl,deck:Hs}=tt;function da(e){return(bt(e,sl[0],ol)-bt(e,Qa,Da))/(e<0?ks:Vo)}function kt(e,t=0,i=0){let r=e<0?ks:Vo,a=da(e),o=bt(e,Qa,Da),s=e-o-r*a,n=r+i,l=Math.cos(a),u=Math.sin(a);return[o+n*u+s*l,Hs+t,n*l-r-s*u]}var Na=sl.map((e,t)=>{let[i,,r]=kt(e),a=t?1:-1,o=da(e),s=a*Math.cos(o),n=-a*Math.sin(o);return{x:i,z:r,dx:s,dz:n,station:e,side:a,inside:(l,u)=>(l-i)*s+(u-r)*n,across:(l,u)=>Math.abs((l-i)*n-(u-r)*s)}}),H4=[-58.676,-53.039,-47.402,-41.765,-36.128,-30.49,-22.49,-14.49,...tt.main,7.101,11.615,16.12,20.891,23.63];function G4(e){let[t,i]=e?tt.cut:sl,r=H4.filter(a=>a>=t+.86&&a<=i-.86);return e?[...r.filter(a=>a<i-3.1),i-1.174]:r}var Ua=[{x:.327,z:-15.649,y:8.732,w:3.53,d:3.594,k:1},{x:-6.412,z:-17.875,y:6.817,w:3.17,d:3.32,k:.669},{x:5.765,z:-14.186,y:7.617,w:2.042,d:2.318,k:.523},{x:-20.013,z:-15.938,y:4.027,w:2.834,d:3.08,k:.723},{x:-31.784,z:-12.442,y:2.715,w:1.913,d:2.058,k:.568},{x:-36.962,z:-23.847,y:6.773,w:1.983,d:2.233,k:.497}],Pf={x:-.883,z:-11.918,y:6.912,w:6.769,d:4.116},V4=[Pf,...Ua],Dt=(e,t=1)=>fi(e/t),{abs:Vh,atan2:W4,hypot:nl,min:pr,max:fa}=Math;function Wh(e,t){let i=nl(e-bt(e,Qa,Da),t),r=e<-15?ks:Vo,a=W4(e-(e<-15?Qa:Da),t+r),o=e<-15?fa(sl[0],Qa+pr(0,a)*r):Da+bt(a<-2.776?a+2*Math.PI:a,0,Math.PI)*r,[s,,n]=kt(o);return i=pr(i,nl(s-e,n-t)),e<=Da&&(i=pr(i,nl(fa(Na[1].x-e,0),t+2*Vo))),i}function Xh(e,t){let i=Ct(.358*e-.146*t,.237*t+4.375),r=Rf(e*.811,t*.743),a=e*.266-t-5.68+1.181*i+.724*r,o=Ct(e*.073+1.1,.099*t),s=k4-.673+.12*r,n=.682+.379*Dt(e+27,19.77),l=a*.163+Dt(a-1.479,.966)*1.692+Dt(a-4.256,1.443)*1.335+Dt(a-7.182,2.198)*1.73+Dt(a-11.416,2.169)*1.37,u=.747*r+.477*i+1.348*o;l=(l+u)*n;let h=4.085+1.62*o+.93*i,c=s+fa(0,pr(9.17+.623*i,l))*Dt(a+.685,2.81)*Dt(e+52.17,6.737);c+=.714*Dt(a+.831,2.988),c-=2.36*Dt(-e-13.956,14.65)*Dt(a,6)*Dt(3.922-Vh(t+h+14.136),3.07);for(let[x,b,y,w]of[[-12.26,8.15,2.093,.532],[13.798,6.491,1.462,.643],[-23.85,1.9,1.854,.676],[13.251,7.62,1.177,.416]]){let A=nl((e-x+.317*i)/y,(t-b+.377*r+.173*(e-x))/w),M=fa(0,1.411-A);c=fa(c,s+M*(.868+.452*r+.217*i))}let d=Wh(e,t);d<4.776&&(c=He(pr(c,Hs-1.527+.257*r),c,Dt(d-1.459,3.317)));for(let x of Na){let b=x.inside(e,t),y=x.across(e,t);if(b<-5.14||b>15.29||y>9.877)continue;let w=Dt(b+.252*pr(3,y)+.149*r,1.059),A=Dt(9.677-y+.562*i,7.966)*Dt(15.23-b,4.672),M=Hs+(x.side>0?2.396+.029*pr(b,6.8)+.131*r+.068*i:2.715+.104*pr(b,6.8)+.248*r+.15*i),E=x.side>0&&t>-10.341?Dt(6.27-y+.41*i,4.084):1;c=fa(c,He(s,M,w*A*E)),y<1.236&&b<.573&&(c=pr(c,Hs-.985))}for(let x of V4){let b=fa(Vh(e-x.x)-x.w/2,Vh(t-x.z)-x.d/2);if(b>=2.882)continue;let y=fa(0,b-.149)*(.386*r+.267*i);c=He(c,x.y+y,1-Dt(b-.159,2.149+.428*o))}let f=-t+.626*i+.37*r+.085*e,g=Dt(e+24.91,9.34)*Dt(11.921-e,4.741)*Dt(t+10.373,1.19),v=s+Dt(f-2.64,1.171)*(1.247+.143*o)+Dt(f-5.043,.631)*1.181+Dt(f-6.922,.721)*1.487+Dt(f-8.231,1.141)*1.641;if(c=He(c,v,g*Dt(f-1.22,.794)),d<1.529){let x=Na[e<-24?0:1];x.across(e,t)<1.96&&x.inside(e,t)>.111||(c=He(pr(c,Hs-1.124-.127*i),c,Dt(d-1.128,.401)))}let m=Dt(-e-2.776,2.405)*Dt(e+16.393,5.198)*Dt(-t-7.793,3.779),p=6.39+.129*r+.071*i;return c=He(c,pr(c,p),m*Dt(t+16.028,2.27)),fa(-1.944,pr(10.343,c))}var Yi=[{name:"\u96EA\u7EBF\u89C2\u6D4B\u7AD9",short:"\u96EA\u7EBF",code:"01",en:"OBSERVATORY",x:-.528,z:-.09,level:.28},{name:"\u6D77\u5CB8\u73AF\u7EBF",short:"\u6D77\u5CB8",code:"02",en:"COASTLINE",x:0,z:.145,level:.065},{name:"\u8D64\u6C99\u9635\u5217",short:"\u8D64\u6C99",code:"03",en:"ARRAY",x:.528,z:-.134,level:.277}],Lf=.379,mr=Yi[1].level,yi={deck:.259,end:.13,piers:[-.091,-.039,.029,.089],scale:.01412,line:Yi[1].z,gate:.069},ll=Ua.slice(0,4).map(e=>({x:yi.gate+e.x*yi.scale,z:yi.line+e.z*yi.scale,k:e.k*yi.scale,y:yi.deck+(e.y-tt.deck)*yi.scale/Lf})),X4=[[ll[0].x+.029,ll[0].y+.044,ll[0].z+.03],[.082,.294,.03],[.068,.281,.06],[.019,.281,.103]],q4=.012,qh=e=>{let t=bt(e,0,1);return t*t*t*(10+t*(6*t-15))};function pa(e){let t=Math.abs(e),i=e<0?Yi[0]:Yi[2];return t<=yi.end?yi.line:t>=.492?t<=.634?i.z:i.z-(e<0?.138:.09)*qh((t-.634)/.251):He(yi.line,i.z,qh((t-yi.end)/(.492-yi.end)))}function Df(e){return Math.atan2(pa(e+1e-4)-pa(e-1e-4),2e-4)}function Wo(e){let t=Math.abs(e),i=e<0?Yi[0].level:Yi[2].level;return He(yi.deck,i+q4,qh((t-yi.end)/.362))}var jh=Yi[0],Yh={x:jh.x-.008,z:jh.z-.101,top:Wo(jh.x)+.281,k:.026},j4=Yi[2],ul=j4.level+.082,ma=[{x:.541,z:-.236,k:.0214},{x:.391,z:-.29,k:.0149},{x:.319,z:-.46,k:.0094},{x:.477,z:-.484,k:.0099},{x:.703,z:-.446,k:.01}],Za=e=>[e.x+e.k*2.614,e.z+e.k*.815],hl=Za(ma[1])[0],Gs=-.185,cl=-.392,dl=[[[.631,-.16],[.631,Gs],[hl+.027,Gs],[hl+.009,Gs-.008],[hl,Gs-.025],[hl,cl]],[[Za(ma[0])[0],Gs],Za(ma[0])],[[Za(ma[2])[0],cl],[Za(ma[4])[0],cl]],...ma.slice(2).map(e=>[[Za(e)[0],cl],Za(e)])],Kh=Yh.x+1.791*Yh.k,fl=dl[0][0][0],Y4=[{start:-.641,end:Kh+.012,axis:Kh,berth:Kh-.0466,shelter:-.5411},{start:-.061,end:.061,axis:0,berth:0},{start:fl-.108,end:fl+.017,axis:fl,berth:fl-.043}],pl=.899,O6=[[-pl,-.332,.051],[-.818,-.411,.151],[-.724,-.459,.151],[-.471,-.502,.208],[-.282,-.456,.206],[-.124,-.406,.343],[.092,-.421,.343],[.297,-.506,.197],[.409,-.566,.197],[.662,-.566,.242],[.79,-.461,.119],[pl,-.306,.071]],Nf=1.91;function K4(e){let t=Math.min(1,Math.max(0,(e-.3)/1.24)),i=fi((e-1.465)/.074)*(1-fi((e-1.564)/.182));return{phase:t,press:i}}function Q4(e,t,i){let r="#ffdf00",a="#eef4f4",o=U4(t),s=Cf*2;e.fillStyle="#10171c",e.fillRect(0,0,840,548),e.fillStyle="#252e34",e.fillRect(0,0,840,94),e.fillStyle=r,e.fillRect(42,23,77,51),e.fillStyle="#181d23",e.font="bold 42px Consolas, monospace",e.fillText(Yi[t].code,57,49),e.fillStyle=a,e.font="bold 40px Consolas, monospace",e.fillText(Yi[t].en+"  /  "+N4[t],150,51);for(let n=0;n<4;n++)e.fillRect(708+n*23,36,16,32);e.strokeStyle="#dde4e8",e.lineWidth=4,e.strokeRect(698,28,106,48),e.fillRect(806,40,8,23),e.font="bold 123px Consolas, monospace",e.fillText(o.toFixed(1),39,176),e.font="bold 60px Consolas, monospace",e.fillText("Hz",446,195),e.fillStyle=r,e.font="bold 71px Consolas, monospace",e.textAlign="right",e.fillText(Math.round(i*100)+"%",801,181),e.textAlign="left";for(let n=0;n<=6;n++)e.fillStyle=n===3?"#64717a":"#29343e",e.fillRect(46,254+n*33,748,n===3?3:2);for(let n=0;n<=16;n++)e.fillStyle=n%8?"#29343e":"#62707b",e.fillRect(46+n*46.75,254,n%8?2:3,201);e.save(),e.beginPath(),e.rect(45,248,752,214),e.clip(),e.lineWidth=4,e.fillStyle="#443916",e.strokeStyle=r;for(let n=0;n<=s;n++){let l=n/Cf,u=46+n*748/s,h=O4(t,i,l)*98;n||e.beginPath(),n%2||e.fillRect(u,354,3,-h),e.lineTo(u,354-h)}e.lineWidth=7,e.lineJoin="round",e.stroke(),e.restore(),e.font="bold 34px Consolas, monospace",e.fillStyle="#d0d8db",e.fillText("SYNTH    /    2T",45,504),e.textAlign="right",e.fillText((2e3/o).toFixed(2)+" ms",798,504),e.textAlign="left",e.fillStyle="#0c101426";for(let n=0;n<548;n+=4)e.fillRect(0,n,840,1)}function Z4(){let e=zi(840,548,()=>{},!1),t={value:1},i=-1,r,a=(o,s)=>{o===i&&s===r||(i=o,r=s,Q4(e.map.image.getContext("2d"),o,s),e.map.needsUpdate=!0)};return a(2,.44),e.customProgramCacheKey=()=>"wave-display",e.onBeforeCompile=o=>{o.uniforms.sweep=t,o.fragmentShader=`uniform float sweep;
`+o.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 uvMeter=(vMapUv-vec2(46./840.,94./548.))*vec2(840./748.,548./200.);
      if(sweep<1.&&uvMeter.x>=0.&&uvMeter.x<=1.&&uvMeter.y>=0.&&uvMeter.y<=1.){
        float edge=uvMeter.x-sweep;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.029,.034),.87*smoothstep(-.002,.004,edge));
        diffuseColor.rgb+=vec3(1.,.82,.23)*(.18*exp(-abs(edge)*33.)+1.-smoothstep(.001,.005,abs(edge)));
      }
    `)},{lcd:e,set:a,sweep:t}}function J4(e){let t=Z4(),{lcd:i}=t;U(e,S.titanium,0,.54,.559,2.201,1.53,.189,.064),he(e,0,0,.035),U(e,S.enamel,0,.54,.643,1.923,1.263,.011);for(let r=0;r<3;r++){U(e,S.black,(r-1)*.55,.62,.649,.376,.295,.009);for(let a=0;a<11;a++)U(e,S.brass,(r-1)*.55+.03*(a-5),.436,.649,.016,.084,.008)}he(e,0,0,.379),U(e,S.black,0,.54,.651,2.142,1.464,.06,.028),he(e,0,0,.909),U(e,S.enamel,0,.54,.681,2.001,1.323,.012),fr(e,i,0,.54,.688,1.996,1.302),he(e,0,0,1.47),U(e,Ih(!0),0,.54,.697,2.095,1.408,.041,.019);for(let r of[-1,1]){U(e,S.steel,r*1.08,.54,.674,.03,.936,.034,.008),U(e,S.titanium,r*1.045,.54,.693,.014,1.376,.026,.005),U(e,S.steel,0,.54+r*.698,.693,2.083,.014,.024,.004);for(let a of[-1,1])U(e,S.alum,r*1.061,.54+a*.443,.676,.028,.051,.014,.004)}return he(e),t}function $4(e,t,i,r){re(e,S.black,t,1.792,i,r+.018,.157,0),he(e,0,.131,0),re(e,S.alum,t,1.893,i,r,.112,0),he(e,0,.341,0),re(e,S.dark,t,2.108,i,r,.367,0),Fs(e,S.titanium,t,2.111,i,r,.296,42,0,.023,.027),he(e,0,.653,0),re(e,S.yellow,t,2.302,i,r-.017,.043,0),he(e,0,.985,0),re(e,S.dark,t,2.345,i,r-.044,.059,0),ge(e,S.steel,t,2.372,i,r-.052,r-.07,.018,.003,0),U(e,S.polar,t,2.38,i+.146,.024,.016,.129),he(e,0,.267,0);for(let a=0;a<16;a++){let o=a*mt/16;U(e,S.charcoal,t+.295*dt(o),1.953,i+.295*_t(o),.022,.051,.018).rotation.y=o}he(e,0,.985,0),li(e,"VOL","#f5f4ef",t,2.38,i-.063,.253,.098,0,-Re)}function ey(e){U(e,S.titanium,-1.203,-1.746,-.082,.206,.242,.114,.038),ge(e,S.steel,-1.322,-1.746,-.082,.153,.092,.096,.017),ge(e,S.alum,-1.322,-1.746,-.082,.121,.096,.105,.008);let t=[[-1.322-.013,-1.746,-.082-.162],[-1.532,-1.739,-.232],[-1.81,-1.58,-.225],[-1.97,-1.105,-.25],[-1.957,-.527,-.195],[-1.891,-.291,-.077],[-1.726,-.404,-.032],[-1.573,-1.361,.027],[-1.514,-1.669,.09],[-1.322-.013,-1.746,-.082+.143],[-1.322-.014,-1.746,-.082]].map(o=>new O(...o)),i=new Vn(t,!0);bi(e,new xh(i,182,.039,12,!0),S.yellow,0,0,0);let r=440,a=i.computeFrenetFrames(r,!0);for(let o of[1,-1]){let s=[];for(let n=0;n<r;n++){let l=n/r,u=mt*30*l*o;s.push(i.getPointAt(l).addScaledVector(a.normals[n],_t(u)*.037).addScaledVector(a.binormals[n],dt(u)*.037))}bi(e,new xh(new Vn(s,!0),r,.0057,4,!0),o>0?S.brass:S.ivory,0,0,0)}U(e,S.grip,-1.584,-1.646,-.061,.164,.19,.423,.039,-.58);for(let o of[-1,1])U(e,S.charcoal,-1.584-.05*o,-1.646+.036*o,-.061,.034,.198,.43,.016,-.58)}function ty(e){U(e,S.enamel,0,-1.35,.502,2.012,.47,.124,.053),U(e,S.black,.241,-1.35,.556,1.288,.343,.039,.017);let t=new Co,i=.632,r=.161;t.moveTo(-i,-r),t.lineTo(-i,r),t.lineTo(i,r),t.lineTo(i,-r),t.closePath();for(let o=-2;o<3;o++)for(let s=-9;s<10;s++){let n=s*.064+o%2*.032,l=o*.055,u=new xs;u.absarc(n,l,.021,0,mt,!1),t.holes.push(u)}let a=new vh(t,{depth:.018,bevelEnabled:!1,curveSegments:5});bi(e,a,S.titanium,.241,-1.35,.576);for(let o of[-1,1])di(e,.241+o*.691,-1.351,.568,.032);U(e,S.yellow,-.705,-1.354,.583,.374,.264,.049,.02),li(e,"03","#18191b",-.705,-1.354,.61,.225,.205)}function iy(e,t,i){U(t,S.enamel,0,-.952,.467,2.064,1.333,.068,.034);for(let r of[.497,-.821]){let a=r>0?i:t;U(e,S.enamel,0,r,.527,1.385,.449,.037,.014),U(e,S.black,0,r,.555,1.146,.236,.054,.016),U(a,S.titanium,0,r,.444,1.163,.219,.057,.024);for(let o=0;o<12;o++){let s=(o-5.5)*.086;U(e,S.brass,s,r,.58,.048,.148,.03,.006),U(a,S.brass,s,r,.41,.048,.132,.025,.006)}for(let o of[-1,1]){for(let s of[-1,1])di(e,o*.882,r+.392*s,.526,.039);U(e,S.enamel,o*.963,r,.524,.135,.436,.048,.017);for(let s=0;s<4;s++)U(e,S.steel,o*.966,r+(s-1.5)*.076,.551,.103,.024,.009)}}U(e,S.titanium,0,1.731,0,1.873,.088,.562,.041);for(let r of[-1,1])re(e,S.black,r*.756,1.78,0,.126,.041,0),re(e,S.brass,r*.756,1.813,0,.061,.052,0);for(let r=0;r<9;r++)U(e,S.brass,(r-4)*.117,1.785,0,.058,.032,.27,.011)}function Uf(e,t,i){U(e,S.rubber,0,.537,t,1.53,.512,.114,.053);for(let r=0;r<7;r++){let a=(r-3)*.19;U(e,S.black,a,.537,t+.053*i,.159,.398,.044,.018),U(e,S.brass,a,.537,t+.078*i,.117,.31,.02,.01),i<0&&U(e,S.brass,a,.533,t+.092*i,.092,.129,.043,.021)}}function If(e){return["left","right","hold"].includes(e)?zi(160,160,t=>{e==="hold"?(t.fillStyle="#111317",t.fillRect(26,15,41,130),t.fillRect(93,15,41,130)):(e==="left"&&(t.translate(160,0),t.scale(-1,1)),t.fillStyle="#fafafa",t.beginPath(),t.moveTo(14,14),t.lineTo(109,80),t.lineTo(14,146),t.fill(),t.fillRect(115,14,26,132))}):null}function ry(e){let t=[["left","hold","right"],["\u2212","SET","+"]],i=S.yellow.clone(),r=If("hold");for(let a=0;a<2;a++)for(let o=0;o<3;o++){let s=(o-1)*.661,n=-.511-a*.39,l=o===1&&a===0;U(e,S.black,s,n,.543,.599,.341,.107,.05),U(e,l?i:S.titanium,s,n,.609,.549,.308,.123,.052);let u=t[a][o],h=l?r:If(u);if(h?fr(e,h,s,n,.673,.148,.148):li(e,u,"#f9f9f8",s,n,.672,o===1?.276:.14,.152),l)for(let c of[-1,1])for(let d=0;d<3;d++)U(e,i,s+c*(.156+d*.03),n,.672,.016,.134,.012,.005)}return ty(e),[i,r]}function ay(e){U(e,S.charcoal,0,-.332,-.766,2.125,2.51,.202,.098),he(e,0,0,.214),U(e,S.rubber,0,-.532,-.603,1.522,1.429,.215,.102),Uf(e,-.676,1),he(e,0,0,-.083);for(let t of[-1,1]){U(e,S.enamel,t*.913,-.326,-.601,.267,2.215,.224,.045),U(e,S.steel,t*.866,-.326,-.58,.046,2.219,.05,.015),U(e,S.black,t*.913,.827,-.583,.25,.139,.139,.029),U(e,S.yellow,t*.913,.903,-.618,.161,.093,.077,.016);for(let i of[-1,1])di(e,t*.891,i*1.056-.332,-.868,.052,-1);for(let i=0;i<6;i++)U(e,S.grip,t*.94,-.353+(i-2.5)*.139,-.876,.136,.073,.035,.013)}he(e,0,0,-.667),U(e,S.titanium,0,-.33,-.865,1.65,1.941,.051,.024),he(e,0,0,-.822),U(e,S.dark,0,-.33,-.89,1.57,1.863,.033,.016),li(e,"DC   /   7.4 V","#e7e7e4",0,.298,-.91,1.31,.215,qt),li(e,"3200 mAh   LI-ION","#abb8bd",0,.041,-.91,1.285,.134,qt),Bo(e,0,-.959,-.91,1.241,.197,"#d0d5d6",qt),ko(e,0,-.383,-.91,.51,"#f5f5f3",qt),he(e,0,.36,0),U(e,S.yellow,0,.914,-.721,.953,.239,.235,.043);for(let t=0;t<6;t++)U(e,S.charcoal,(t-2.5)*.131,.913,-.838,.038,.142,.018,0,-.43);he(e);for(let t=0;t<10;t++)U(e,S.titanium,(t-4.5)*.132,-1.421,-.864,.035,.105,.017,.008)}function oy(){let e=new zt,t=xt(e,0,-.26,-.43),i=xt(e,0,-.74,.994),r=xt(e,0,.676,-.43),a=xt(e,0,0,1.245),o=xt(e,0,-.26,-1.784);U(t,S.rubber,0,-.08,0,2.554,3.685,.987,.184),U(t,S.polar,0,-.118,.048,2.562,3.426,.895,.163),U(t,S.charcoal,0,-.156,.471,2.311,3.152,.096,.048);for(let u of[-1,1]){U(t,S.grip,u*1.201,-.753,-.079,.279,2.207,1.01,.105);for(let h=0;h<11;h++)U(t,S.charcoal,u*1.341,-.585-h*.103,-.08,.064,.055,.741,.018);U(t,S.titanium,u*1.297,.702,-.037,.126,.94,.685,.061),U(t,S.rubber,u*1.359,.645,-.005,.04,.684,.401,.019),U(t,S.yellow,u*1.389,u<0?.546:.742,-.005,.096,.302,.384,.037);for(let h=0;h<3;h++)U(t,S.dark,u*1.437,(u<0?.546:.742)+.072*(h-1),-.005,.014,.024,.24,.007);li(t,u<0?"HOLD":"LINK","#f2f2ef",u*1.364,1.056,-.025,.298,.105,u*Re),U(t,S.enamel,u*1.174,1.281,0,.122,.037,.686,.016);for(let h of[-1,1])di(t,u*1.128,h*1.464-.123,.514,.043)}U(t,S.yellow,0,-1.872,0,2.461,.233,.939,.106),U(t,S.titanium,0,-1.992,0,1.971,.108,.699,.053),U(r,S.dark,0,1.594,.003,2.651,.397,1.082,.112),U(r,S.titanium,0,1.66,.534,2.158,.221,.071,.035),li(r,"NODE   /   FIELD RECORDER","#f5f6f7",-.214,1.66,.574,1.524,.121),re(r,S.black,.832,1.657,.556,.112,.042),ge(r,S.alum,.832,1.657,.581,.096,.074,.02,.004),re(r,S.light,.832,1.657,.591,.071,.043),$4(r,.847,-.064,.306),he(r,0,.134,0),re(r,S.black,-.836,1.868,-.092,.251,.348,0),re(r,S.steel,-.836,2.048,-.092,.218,.105,0),re(r,S.yellow,-.836,2.12,-.092,.183,.139,0),he(r,0,.44,0),re(r,S.dark,-.836,2.55,-.092,.105,.853,0,36,.168),re(r,S.charcoal,-.836,2.995,-.092,.117,.105,0);for(let u=0;u<5;u++)re(r,S.titanium,-.836,2.245+u*.047,-.092,.181-u*.006,.026,0);he(r),U(r,S.titanium,.006,1.816,-.063,.721,.078,.771,.037);for(let u of[-1,1]){let h=u*.166;re(r,S.dark,h,1.862,-.163,.141,.037,0),ge(r,S.alum,h,1.878,-.163,.135,.116,.031,.006,0,36);for(let c=-2;c<=2;c++){let d=Math.sqrt(.012544000000000001-(c*.041)**2);U(r,S.steel,h,1.889,-.163+c*.041,d*2,.021,.024,.01)}li(r,u<0?"L":"R","#d4dad7",h,1.857,.109,.091,.112,0,-Re)}for(let u of[-1,1])di(r,u*1.185,1.57,-.542,.054,-1);Uf(t,-.482,-1),U(t,S.black,0,.989,-.516,1.094,.174,.045,.019),li(t,"RELEASE","#d4d8d7",0,1.238,-.497,.64,.098,qt);for(let u of[-1,1])U(t,S.ivory,u*.435,1.211,-.496,.013,.128,.014,.005,.65*u);ey(t);let s=J4(a),n=ry(i);ay(o),iy(t,i,a),e.children.forEach(u=>u.children.forEach(h=>{h.position.y-=.31})),Ho(e);let l=i.children.filter(u=>n.includes(u.material)).map(u=>[u,u.position.z]);return e.userData.tune=s.set,e.userData.sweep=(u,h)=>{let{phase:c,press:d}=K4(u);s.sweep.value=c;for(let[f,g]of l)f.position.z=g-(h?.036:0)*d},e}var{sin:sy,cos:z6,tan:Ff,atan:ny,PI:Of,abs:B6}=Math,k6=2*Of,ga={width:2.946,base:2.216,radius:.509,track:.454},ly=e=>(e-.5)*Of*48/180,zf=e=>.5+.262*sy(e*.69+.88),Bf=e=>(.205+e*.038)%1;function uy(e,t){let i=Ff(e);return ny(ga.base*i/(ga.base-t*ga.width*.5*i))}function hy(e,t,i){let r=Ff(e);return Math.hypot(1-t*ga.width*.5*r/ga.base,i===1?r:0)}var cy=La(0,1,0);function wi(e,t,i,r,a=.021,o=9,s=a){let n=La(...i),l=La(...r),u=l.clone().sub(n),h=n.add(l).multiplyScalar(.5),c=re(e,t,h.x,h.y,h.z,s,u.length(),0,o,a);return c.quaternion.setFromUnitVectors(cy,u.normalize()),c}function kf(e,t,i,r){let a=La(t,i,r),o=La();return(s,n,l,u="YXZ")=>{e.rotation.set(s,n,l,u),o.copy(a).applyQuaternion(e.quaternion),e.position.add(a).sub(o)}}function Ja(e,t,i,r,a,o=0,s=0,n=0){let l=new ia().setFromEuler(new Hr(o,s,n,"YXZ")),u=new ft().makeRotationFromQuaternion(l).setPosition(i,r,a);for(let h=t;h<e.children.length;h++){let c=e.children[h];c.applyMatrix4(u),c.userData.travel&&(c.userData.travel=c.userData.travel.clone().applyQuaternion(l))}}function Qh(e,t,i,r,a){let o=[],s=[],n=[];for(let u=0;u<=r;u++)for(let h=0;h<=i;h++){let c=o.length/3,d=h/i,f=u/r;o.push(...a(d,f,h,u)),n.push(d,f),h<i&&u<r&&s.push(c,c+1,c+i+1,c+1,c+i+2,c+i+1)}let l=new Gt;return l.setIndex(s),l.setAttribute("position",new st(o,3)),l.setAttribute("uv",new st(n,2)),l.computeVertexNormals(),bi(e,l,t,0,0,0)}function Hf(e,t,i,r,a,o,s=.025,n=S.steel){for(let l=0;l<o;l++){let u=mt*l/o;re(e,n,t+a*dt(u),i,r+a*_t(u),s,s*.72,0,6),re(e,S.black,t+a*dt(u),i+s*.37,r+a*_t(u),s*.42,s*.067,0,6)}}function Rr(e,t,i,r,a,o,s=S.titanium){re(e,s,t,i,r,a,o,0,32);for(let n of[-1,1])ge(e,S.alum,t,i+n*o*.421,r,a*1.28,a*.989,a*.25,.005,0,32)}var jr=-.91,Gf=ga.width*.5,Vf=ga.base*.5,Wf=new ji({color:2108491,metalness:.58,roughness:.214,envMapIntensity:.73});Wf.name="cells";var Xf=new ji({color:16164917,metalness:.82,roughness:.273,side:ht});Xf.name="brass";var qf=new ji({color:8753563,metalness:.83,roughness:.48,side:ht});qf.name="sinter";var jf=new ji({color:2379888,metalness:.59,roughness:.113,envMapIntensity:1.34});jf.name="coating";function dy(e,t,i){let r=t*Gf,a=i*Vf,o=t*1.062,s=[o,jr+.034,a];for(let l of[-1,1]){let u=[t*.772,-.522,a+.206*l];wi(e,S.titanium,u,s,.059),wi(e,S.alum,[t*.729,-.291,a+.203*l],[o,jr+.267,a],.041),U(e,S.yellow,u[0],u[1],u[2],.117,.159,.104,.019)}Rr(e,o,jr+.147,a,.089,.391,S.charcoal),wi(e,S.steel,s,[r,jr,a],.109,24);let n=[];for(let l=0;l<=54;l++){let u=l/54,h=mt*4*u;n.push([o+.035*_t(h),jr+.223+.361*u,a+.035*dt(h)])}Is(e,S.brass,n,.0125),U(e,S.steel,o,jr+.552,a,.169,.083,.187,.011),U(e,S.enamel,o,jr+.64,a,.081,.186,.115,.015),U(e,S.yellow,t*.932,jr+.658,a,.309,.085,.131,.019)}function fy(e,t,i){let r=t*Gf,a=ga.radius,o=ga.track;ge(e,S.titanium,0,0,0,.184,.103,.255,.006,Re,48),re(e,S.enamel,0,0,-.112,.141,.258,Re,38,.116),re(e,S.alum,0,0,.011,.114,.197,Re,40),he(e,0,0,.401),ge(e,S.brass,0,0,.16,.176,.125,.052,.003,Re,36),ge(e,S.charcoal,0,0,.198,.144,.077,.046,.004,Re,48);for(let n=0;n<10;n++){let l=n*mt/10;re(e,S.steel,.107*_t(l),.107*dt(l),.228,.012,.032,Re,6)}he(e,0,0,.755),re(e,S.polar,0,0,.237,.088,.122,Re,32,.105),re(e,S.yellow,0,0,.298,.072,.024,Re,20),re(e,S.dark,0,0,.313,.034,.019,Re,6),he(e,0,0,-.61);let s=(n,l,u=0)=>{let h=a-.033*Math.pow(2*l/o,4)+u;return[h*_t(n),h*dt(n),l]};Qh(e,qf,58,7,(n,l)=>s(n*mt,(l-.5)*o,-.018));for(let n of[-1,1]){for(let u=0;u<42;u++){let h=mt*u/42,c=s(h,-o/2,-.009);for(let d=1;d<=6;d++){let f=s(h+n*d*.062,(-.5+d/6)*o,-.009);wi(e,S.charcoal,c,f,.0065,4),c=f}}let l=.5*o*n;ge(e,S.steel,0,0,l*.98,a-.031,a-.057,.026,.004,Re,42),ge(e,S.dark,0,0,l,a-.063,a-.087,.027,.005,Re,42);for(let u=0;u<15;u++){let h=u*mt/15,c=n===1&&u%5===0;wi(e,c?S.yellow:S.charcoal,[.163*_t(h+.232),.163*dt(h+.232),.109*n],[.431*_t(h),.431*dt(h),l],.019,5),wi(e,S.steel,[.152*_t(h-.112),.152*dt(h-.112),.107*n],[.437*_t(h),.437*dt(h),l],.009,5)}}for(let n=0;n<24;n++){let l=mt*n/24;for(let u of[-1,1]){let h=n%6===0?S.yellow:S.alum;wi(e,h,s(l,-.005*u,.002),s(l+.106,.16*u,.006),.019,5),wi(e,h,s(l+.106,.16*u,.006),s(l+.144,.21*u,.008),.018,5)}}for(let n of[-1,1])ge(e,S.alum,0,0,n*.123,.211,.181,.023,.004,Re,32);return he(e,0,0,-1.027),ge(e,S.titanium,0,0,-.185,.202,.155,.04,.007,Re,36),ge(e,S.yellow,0,0,-.216,.169,.135,.026,.005,Re,36),he(e),Ja(e,0,r,jr,i,0,t*Re),kf(e,r,jr,i)}function Yf(e,t,i,r,a,o,s){let n=e.children.length,l=Qh(e,Xf,24,11,(u,h,c,d)=>{let f=Math.sin(64*c+41.97*d+Math.sin(c*4.23)*5.713),g=Math.sin(23*d+u*7.1+h*.52)*.009+f*.012,v=Math.min(u,h,1-u,1-h,.1)*10;return[a*(u-.5),o*(h-.5),.004+(g+.019)*v]});l.geometry=l.geometry.toNonIndexed(),l.geometry.computeVertexNormals();for(let u of[-1,1])U(e,S.rubber,a*u*.498,0,.016,.027,o+.026,.043,.008),U(e,S.charcoal,0,u*o*.49,.016,a,.03,.043,.007);for(let u=-1;u<2;u++)U(e,S.steel,u*a*.29,-o*.482,.042,.054,.043,.013);Ja(e,n,t,i,r,0,s)}function py(e){U(e,S.dark,0,-.522,0,1.611,.158,2.792,.062),U(e,S.ivory,0,-.246,0,1.768,.484,2.914,.083),U(e,S.titanium,0,-.057,0,1.804,.079,2.949,.016),U(e,S.ceramic,0,.013,0,1.827,.103,2.952,.037),U(e,S.polar,0,-.194,1.461,1.696,.393,.069,.031),U(e,S.rubber,0,-.163,1.499,1.421,.241,.064,.031),U(e,S.yellow,0,-.531,1.42,1.655,.093,.163,.022);for(let r of[-1,1]){for(let o of[1,-1])dy(e,r,o);let a=.547*r;re(e,S.titanium,a,-.151,1.545,.107,.074,Re,24),re(e,S.glass,a,-.151,1.586,.076,.021,Re,32),ge(e,S.alum,a,-.151,1.605,.081,.064,.015,.004,Re,28),re(e,S.light,a-.064*r,-.336,1.496,.024,.026,Re,12),U(e,S.dark,r*.891,-.265,.017,.064,.397,1.452),Yf(e,r*.926,-.261,-.019,1.354,.33,r*Re),U(e,S.black,r*.878,-.322,-.986,.034,.295,.443),Yf(e,r*.894,-.281,.989,.481,.312,r*Re);for(let o=0;o<11;o++)U(e,S.polar,r*.904,-.33,-.794-o*.038,.029,.235,.018);U(e,S.steel,r*.87,-.55,0,.103,.059,2.887,.01);for(let o=0;o<5;o++)U(e,S.rubber,r*.87,-.54,-1.232+o*.62,.118,.102,.069,.013);wi(e,S.steel,[.169*r,.301,.782],[.631*r,.089,1.211],.025),U(e,S.enamel,r*.753,.089,1.173,.177,.086,.359,.02);for(let o=0;o<3;o++)U(e,S.alum,r*.749,.151,1.044+.085*o,.143,.037,.039);for(let o of[-1,1])di(e,r*.793,-.2+o*.125,1.511,.031);Is(e,S.rubber,[[r*.63,-.48,1.413],[r*.77,-.615,1.355],[r*.936,-.61,1.219],[r*1.075,-.83,1.092]],.019)}li(e,"R O V E R   /   Y H   0 4","#fdfdf9",0,-.16,1.538,.704,.112);for(let r=-2;r<=2;r++)U(e,S.black,r*.094,-.532,1.505,.036,.086,.006,0,-.36);U(e,S.polar,0,-.19,-1.465,1.667,.327,.07,.027),Bo(e,-.392,-.191,-1.504,.62,.145,"#232429",qt),ko(e,.426,-.201,-1.507,.356,"#111",qt),U(e,S.enamel,0,.103,-.174,1.453,.084,1.29,.031);for(let r=0;r<11;r++)U(e,S.steel,0,.132,.201-r*.081,1.031,.082,.023);let t=-.707,i=-1.274;re(e,S.black,t,.137,i,.132,.168,0),Rr(e,t,.628,i,.026,.926,S.alum),re(e,S.yellow,t,1.088,i,.034,.121,0),re(e,S.red,t,1.162,i,.035,.049,0);for(let r=0;r<4;r++){let a=r*.028;U(e,S.titanium,t,.719+a,i,.195-.032*r,.012,.024)}}function my(e){re(e,S.charcoal,0,.13,.791,.292,.144,0,32),Hf(e,0,.213,.791,.247,11,.024),Rr(e,0,.307,.791,.184,.217,S.ivory),ge(e,S.yellow,0,.396,.791,.194,.168,.061,.007,0,32),he(e,0,.18,0),Rr(e,0,.876,.791,.088,.97,S.alum);for(let t=0;t<4;t++)ge(e,S.titanium,0,.472+t*.063,.791,.113,.076,.037,.004,0,28);for(let t of[-1,1])wi(e,S.titanium,[t*.086,.458,.791],[t*.193,1.362,.746],.026);Is(e,S.rubber,[[0,.452,.737],[.174,.62,.673],[.172,.991,.684],[0,1.302,.673]],.023),he(e,0,.516,0),Rr(e,0,1.374,.791,.23,.181,S.charcoal),Rr(e,0,1.489,.791,.148,.153,S.yellow),U(e,S.steel,0,1.561,.791,.457,.097,.428,.035),he(e,0,.828,0),U(e,S.polar,0,1.783,.791,1.045,.385,.441,.054),U(e,S.black,0,1.775,.999,.968,.307,.087,.027),U(e,S.ivory,0,1.985,.791,1.118,.067,.563,.025),U(e,S.yellow,.343,1.991,1.062,.282,.047,.034,.008),li(e,"04","#d6dddf",0,1.77,1.049,.15,.125);for(let t of[-1,1]){for(let r=0;r<4;r++)U(e,S.dark,t*.514,1.735+.046*r,.773,.035,.021,.229);he(e,0,.828,.113);let i=.302*t;ge(e,S.titanium,i,1.782,1.061,.136,.095,.149,.009,Re,32),re(e,S.glass,i,1.782,1.119,.101,.046,Re,32),he(e,0,.828,.42),ge(e,S.alum,i,1.782,1.141,.132,.106,.027,.005,Re,32),re(e,S.glass,i,1.782,1.161,.102,.024,Re,32),Fh(e,jf,i,1.782,1.17,.083,.083,.026),he(e,0,.828,.707),ge(e,t===1?S.yellow:S.steel,i,1.782,1.181,.129,.087,.047,.004,Re,40),he(e,0,.828,0)}he(e)}function gy(e){for(let i of[-1,1]){let r=e.children.length;U(e,S.enamel,0,0,0,1.735,.065,1.585,.025),he(e,0,.16,0),U(e,S.alum,0,.033,0,1.699,.039,1.542,.008),he(e,0,.348,0);for(let o=0;o<6;o++)for(let s=0;s<7;s++){let n=.232*(s-3),l=(o-2.5)*.246;U(e,Wf,n,.068,l,.225,.025,.236,.009);for(let u=-1;u<=1;u++)U(e,S.titanium,n+u*.057,.082,l,.002,.002,.226)}he(e,0,.688,0);for(let o of[-1,1])U(e,S.steel,o*.841,.063,0,.034,.079,1.564),U(e,S.polar,0,.052,.774*o,1.725,.088,.033),U(e,S.yellow,i*.695,.056,o*.781,.247,.103,.045,.013);he(e);let a=i*1.115;Ja(e,r,a,.438,-.412,0,0,.166*i);for(let o of[-1,1]){let s=-.412+o*.601;wi(e,S.alum,[i*.162,.204,s],[i*.331,.296,s],.062,12),wi(e,S.steel,[i*.227,.287,s],[i*.227,.287,s+.091],.083,12),wi(e,S.titanium,[i*.948,.366,s],[i*.51,.088,s],.022)}}U(e,S.ivory,0,.225,-.412,.457,.132,1.355,.032);for(let i=0;i<7;i++)U(e,S.dark,0,.286,-.827+i*.081,.376,.028,.034,.004);let t=e.children.length;ko(e,0,0,0,.221,"#111419"),Ja(e,t,0,.301,-.03699999999999998,-Re)}function vy(e){Rr(e,.406,.547,-1.248,.054,1.031,S.titanium),re(e,S.polar,.406,.263,-1.248,.113,.342,0,32),re(e,S.yellow,.406,1.018,-1.248,.081,.125,0,24);let t=e.children.length,i=.432,r=.32,a=Qh(e,S.ivory,48,7,(o,s)=>[i*s*_t(o*mt),i*i*s*s/(4*r),i*s*dt(o*mt)]);a.material=S.ivory.clone(),a.material.side=ht;for(let o=0;o<12;o++){let s=o*qt/6;wi(e,S.steel,[0,-.021,0],[.429*_t(s),.134,.429*dt(s)],.009,6),o%4===0&&wi(e,S.titanium,[.335*_t(s),.088,.335*dt(s)],[0,r,0],.009,6)}re(e,S.yellow,0,r,0,.037,.067,0,12),ge(e,S.polar,0,.141,0,.444,.423,.023,.005,0,48),Ja(e,t,.406,1.068,-1.248,.398,1.19,.004)}function _y(){let e=new zt,t=xt(e,0,-.122,-.013);py(t);let i=[];for(let n of[1,-1])for(let l of[-1,1]){let u=xt(e,l*.773,-.174,n*.341);u.userData.moving=!0,i.push({rotate:fy(u,l,n*Vf),forward:n,side:l,spin:0})}let r=xt(e,0,.699,.459),a=xt(e,.093,.858,-.843),o=xt(e,-.111,.599,-1.129);my(r),gy(a),vy(o);let s=0;return e.userData.pose=(n,l,u)=>{let h=l??zf(n),c=ly(h),d=n<s?n:n-s;for(let g of i){let{rotate:v,forward:m,side:p}=g;n<s&&(g.spin=0);let x=m===1?uy(c,p):0;g.spin+=d*.415*hy(c,p,m),v(g.spin,x,0)}s=n;let f=.791;return r.rotation.y=(1-u)*.311*dt(n*.384),r.position.x-=f*dt(r.rotation.y),r.position.z+=f*(1-_t(r.rotation.y)),h},Ho(e)}var{PI:Xo,cos:Zh,sin:Kf,tan:xy,acos:yy,max:My}=Math,Jh={teeth:40,pinion:20,module:.047,bevel:.00142,pressure:20*Xo/180,arm:1.472},va=Jh,$h=e=>va.module*e*.5,Qf=$h(va.teeth+va.pinion),qo={x:Qf*Zh(.583),z:Qf*Kf(.583)};function Sy(e){let t=e*Xo*2;return{ring:t-.583,pinion:Xo-.583+Xo/va.pinion-t*va.teeth/va.pinion,angle:t}}function by(e){let t=va.module,i=$h(e),r=i*Zh(va.pressure),a=i+.953*t,o=i-1.25*t,s=My(o,r),n=c=>xy(c)-c,l=c=>Xo*.472/e+n(va.pressure)-n(yy(r/c)),u=[],h=(c,d)=>u.push([c*Zh(d),c*Kf(d)]);for(let c=0;c<e;c++){let d=c*Xo*2/e,f=l(s);h(o,d-f),o<s&&h(s,d-f);for(let g=1;g<=5;g++){let v=s+(a-s)*g/5;h(v,d-l(v))}for(let g=5;g>0;g--){let v=s+(a-s)*g/5;h(v,d+l(v))}o<s&&h(s,d+f),h(o,d+f)}return u}var{teeth:Zf,pinion:wy,arm:Yr}=Jh,Vs=.768,Ey=-.402;function Ty(){let e=zi(1536,768,(i,r,a)=>{i.fillStyle="#254552",i.fillRect(0,0,r,a);let o=(h,c)=>[(h+180)/360*r,(90-c)/180*a],s=[[[-168,66],[-150,71],[-121,69],[-105,73],[-91,71],[-88,58],[-82,52],[-76,57],[-78,62],[-66,60],[-62,54],[-56,51],[-63,45],[-69,43],[-76,37],[-81,32],[-80,25],[-88,30],[-96,28],[-97,20],[-92,18],[-86,21],[-88,16],[-77,7],[-84,9],[-94,16],[-103,18],[-106,23],[-113,31],[-116,29],[-123,42],[-126,53],[-139,60],[-150,60],[-159,56],[-153,61]],[[-53,60],[-59,66],[-56,72],[-70,77],[-51,83],[-17,80],[-24,71],[-42,60]],[[-79,8],[-72,11],[-62,10],[-52,5],[-50,0],[-40,-3],[-35,-6],[-39,-15],[-41,-22],[-53,-27],[-56,-36],[-63,-41],[-69,-53],[-74,-55],[-73,-42],[-71,-30],[-70,-19],[-78,-8],[-81,-4]],[[-17,15],[-12,25],[-7,34],[2,36],[11,35],[15,30],[22,33],[33,31],[35,22],[44,12],[51,12],[47,6],[41,-1],[39,-11],[35,-19],[30,-31],[24,-35],[18,-34],[13,-21],[11,-16],[13,-10],[10,1],[8,5],[-4,5],[-10,7]],[[-9,37],[-9,43],[-1,44],[-4,48],[8,54],[10,57],[17,55],[8,59],[15,67],[27,71],[32,69],[39,64],[45,66],[60,70],[70,72],[69,67],[81,72],[101,76],[119,72],[143,73],[160,69],[175,70],[180,65],[171,62],[157,61],[161,53],[155,51],[151,58],[139,56],[135,45],[130,41],[128,34],[125,39],[120,38],[119,33],[122,30],[115,23],[107,21],[108,11],[103,9],[101,14],[100,6],[104,1],[98,7],[97,16],[88,22],[81,16],[77,8],[73,15],[68,23],[59,26],[53,27],[58,22],[54,17],[44,13],[39,22],[36,28],[35,35],[31,36],[29,41],[25,40],[23,37],[19,42],[13,45],[17,39],[15,37],[9,43],[5,43],[1,40]],[[113,-23],[123,-13],[130,-14],[135,-11],[139,-17],[143,-11],[150,-23],[153,-27],[151,-34],[146,-39],[136,-34],[131,-32],[120,-35],[113,-30]],[[130,-1],[142,-2],[151,-8],[143,-8],[137,-5],[132,-5]],[[95,5],[103,-1],[107,-7],[101,-5]],[[108,6],[117,7],[119,0],[115,-4],[109,-2]],[[-7,50],[0,51],[-3,58],[-6,58]],[[131,33],[141,39],[144,44],[141,36]],[[47,-13],[50,-16],[45,-25],[43,-23]],[[165,-47],[176,-38],[174,-43]],[[-180,-73],[-130,-71],[-80,-73],[-61,-65],[-58,-77],[-17,-74],[23,-69],[61,-67],[106,-65],[136,-67],[180,-76],[180,-90],[-180,-90]]],n=new Path2D,l=751,u=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296-.5;for(let h of s){n.moveTo(...o(...h[0]));for(let c=0;c<h.length;c++){let[d,f]=h[c],[g,v]=h[(c+1)%h.length],m=3+Math.round(Math.hypot(d-g,f-v));for(let p=1;p<=m;p++){let x=p===m?0:.96;n.lineTo(...o(d+(g-d)*p/m+x*u(),f+(v-f)*p/m+x*u()))}}n.closePath()}for(let[h,c]of[[28,"#305766"],[17,"#426876"],[8,"#608292"],[3,"#f1ce78"]])i.strokeStyle=c,i.lineJoin="round",i.lineWidth=h,i.stroke(n);i.fillStyle="#c5d5c4",i.fill(n),i.save(),i.clip(n);for(let h=0;h<21500;h++){let c=(.5+u())*r,d=(.5+u())*a;i.fillStyle=dt(c*.035+dt(d*.029)*2.74)>0?"#657b7466":"#fcf5d987",i.fillRect(c,d,3,3)}i.restore();for(let h=1;h<36;h++){let c=h%3===0;i.strokeStyle=c?"#fff8d3aa":"#eaf3e558",i.lineWidth=c?1.93:1.23,i.beginPath(),i.moveTo(h*r/36,0),i.lineTo(h*r/36,a),h<18&&(i.moveTo(0,h*a/18),i.lineTo(r,h*a/18)),i.stroke()}i.fillStyle="#ffce32",i.fillRect(0,a/2-2,r,4);for(let h=0;h<5;h++){let c=r*(h/5+.072);i.fillStyle="#eff6dd",i.font="700 15px Arial",i.textAlign="center",i.fillText(String((h*72+48)%360)+"\xB0",c,a/2+16)}},!1).map,t=new ji({map:e,color:15265510,roughness:.306,metalness:.23});return t.name="ocean",t}function Ay(){let e=zi(640,320,(i,r,a)=>{i.fillStyle="#a5a5a4",i.fillRect(0,0,r,a);let o=931,s=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;for(let n=0;n<1210;n++){let l=s()*r,u=s()*a,h=n<5?20+s()*21:.55+s()**5*9,c=i.createRadialGradient(l,u,0,l,u,h);c.addColorStop(0,n<5?"#686966":"#646465"),c.addColorStop(.75,"#757675"),c.addColorStop(.866,"#dad9d3"),c.addColorStop(1,"#b8b9b200"),i.fillStyle=c,i.fillRect(l-h,u-h,h*2,h*2)}},!1).map,t=new ji({map:e,bumpMap:e,bumpScale:.026,roughness:.72,color:16775915});return t.name="stone",t}function Cy(e,t,i,r,a=!1){let o=zi(1500,1500,(s,n,l)=>{s.translate(n/2,l/2);let u=n/(t*2.144);for(let h=0;h<360;h+=2){let c=mt*h/360;s.save(),s.rotate(-c),s.fillStyle=h%90===0?"#ffbe02":a?"#24313a":"#f3f0df";let d=h%30===0,f=d?r*.31:h%10===0?r*.24:r*.135;s.fillRect(-.008*u,-(t-.018)*u,(d?.021:.011)*u,f*u),d&&(s.font="800 "+Math.round(r*.416*u)+"px Arial",s.textAlign="center",s.fillText(String(h).padStart(3,"0"),0,-(t-r*.56)*u)),s.restore()}s.strokeStyle=a?"#1c242d":"#fcebad",s.lineWidth=3,s.beginPath(),s.arc(0,0,(t-r*.895)*u,0,mt),s.stroke()});fr(e,o,0,i,0,t*2.144,t*2.144,0,-Re)}function Ry(e){re(e,S.rubber,0,-1.362,0,1.712,.095,0,96),re(e,S.titanium,0,-1.276,0,1.867,.141,0,96,1.796),ge(e,S.brass,0,-1.198,0,1.902,1.765,.064,.016,0,96),re(e,S.enamel,0,-1.156,0,1.864,.128,0,96),re(e,S.black,0,-1.068,0,1.769,.081,0,96),ge(e,S.steel,0,-1.023,0,1.751,1.689,.055,.008,0,96),ge(e,S.yellow,0,-1.132,0,1.899,1.851,.026,.003,0,128),Fs(e,S.titanium,0,-1.254,0,1.867,.086,162,0,.033,.021);for(let i=0;i<8;i++){let r=mt*(i+.26)/8,a=1.658*_t(r),o=1.658*dt(r);i!==7&&i!==0&&(Rr(e,a,-.87,o,.068,.406,S.alum),re(e,S.brass,a,-.822,o,.071,.09,0,20)),i%2===0&&re(e,S.rubber,a*.837,-1.442,o*.837,.204,.147,0,36)}re(e,S.alum,0,-.951,0,.313,.147,0,48),re(e,S.brass,0,-.61,0,.136,.821,0,56),re(e,S.dark,qo.x,-.892,qo.z,.112,.352,0,32);for(let i=0;i<7;i++){let r=.61+i*.277;re(e,S.steel,1.16*_t(r),-1.035,1.16*dt(r),.055,.034,0,16),re(e,S.black,1.16*_t(r),-1.018,1.16*dt(r),.024,.015,0,6)}let t=e.children.length;U(e,S.rubber,0,-1.114,1.878,.973,.261,.041,.016),U(e,S.brass,0,-1.114,1.905,.884,.215,.034,.008),U(e,S.enamel,0,-1.114,1.925,.78,.161,.012,.005),li(e,zo.name+"  /  05","#fff5d3",0,-1.114,1.933,.657,.118);for(let i of[-1,1])di(e,i*.435,-1.114,1.918,.027,1,S.chrome);Ja(e,t,0,0,0,0,.18,0)}function Jf(e,t,i,r,a){let o=$h(a),s=a===Zf,n=new Co(by(a).map(([d,f])=>new Se(d,f)));n.closePath();let l=new xs;l.absarc(0,0,o*.777,0,mt,!0),n.holes.push(l);let u=new vh(n,{depth:.085,bevelEnabled:!0,bevelSegments:1,bevelThickness:.004,bevelSize:Jh.bevel,curveSegments:36});bi(e,u,s?S.brass:S.alum,t,i-.0425,r,-Re),ge(e,s?S.alum:S.brass,t,i+.045,r,o*.815,o*.784,.011,.003,0,72);let h=s?6:5;for(let d=0;d<h;d++){let f=d*mt/h+qt/2;U(e,s?S.brass:S.steel,t+o*.499*_t(f),i,r+o*.499*dt(f),o*.666,.075,s?.113:.064,.013).rotation.y=-f}let c=s?.185:.122;ge(e,S.enamel,t,i,r,c*1.316,c*.795,.119,.012,0,48),he(e,0,.268,0),ge(e,S.brass,t,i+.074,r,c*1.34,c*.776,.042,.005,0,48),he(e,0,.51,0),Hf(e,t,i+.106,r,c*1.06,s?9:6,s?.019:.014,S.alum),s||(he(e,0,.745,0),Rr(e,t,i+.201,r,.08,.212,S.alum),ge(e,S.charcoal,t,i+.309,r,.126,.055,.124,.017,0,52),Fs(e,S.steel,t,i+.315,r,.125,.099,28,0,.016,.013),re(e,S.yellow,t,i+.378,r,.122,.023,0,42),U(e,S.dark,t,i+.392,r+.054,.022,.005,.099)),he(e)}function Py(e){ge(e,S.titanium,0,-.666,0,1.913,1.567,.143,.023,0,112),ge(e,S.alum,0,-.63,0,1.938,1.896,.077,.012,0,112),he(e,0,.186,0),ge(e,S.brass,0,-.566,0,1.935,1.588,.064,.011,0,112),ge(e,S.charcoal,0,-.529,0,1.895,1.61,.016,.003,0,112),Cy(e,1.892,-.518,.276),he(e,0,.471,0),ge(e,S.alum,0,-.516,0,1.946,1.894,.04,.004,0,124),he(e)}function Ly(e){Rr(e,0,.054,0,.118,.574,S.alum);let t=e.children.length;Fh(e,Ty(),0,0,0,.778),he(e,0,.415,0),ge(e,S.brass,0,.013,0,.799,.769,.029,.005,0,120),he(e),re(e,S.alum,0,0,0,.059,2.174,0,36);for(let i of[-1,1])he(e,0,i*.313,0),re(e,S.titanium,0,i*.821,0,.127,.088,0,42),re(e,S.brass,0,i*.874,0,.106,.057,0,36),he(e,0,i*.598,0),re(e,S.yellow,0,i*1.064,0,.085,.086,0,24),re(e,S.chrome,0,i*1.12,0,.057,.056,0,22);he(e),Ja(e,t,0,Vs,0,0,0,Ey)}function Dy(e){ge(e,S.brass,0,Vs,0,1.064,1.002,.099,.009,Re,128),ge(e,S.enamel,0,Vs,.053,1.057,1.014,.014,.003,Re,128);for(let t=0;t<120;t++){let i=t*mt/120,r=t%10===0;U(e,r?S.yellow:S.polar,1.037*dt(i),Vs+1.037*_t(i),.07,r?.02:.009,r?.065:.024,.007,0,-i)}he(e,0,0,-.357),ge(e,S.titanium,0,Vs,-.063,1.054,1.021,.038,.008,Re,112),he(e),re(e,S.steel,0,-.255,0,.089,.146,0,24),U(e,S.polar,0,-.271,0,.323,.137,.21,.036)}function Ny(e){ge(e,S.alum,0,-.413,0,.242,.147,.163,.012,0,48),ge(e,S.yellow,0,-.379,0,.253,.241,.041,.005,0,48);for(let t of[-1,1])wi(e,S.brass,[t*.149,-.412,-.062],[t*.049,-.405,-Yr],.04,10);wi(e,S.steel,[0,-.399,.085],[0,-.4,.74],.049),re(e,S.titanium,0,-.397,.778,.154,.152,0,28),re(e,S.alum,0,-.312,.778,.135,.029,0,28),he(e,0,.252,0),re(e,S.brass,0,-.397,-Yr,.111,.172,0,28),Rr(e,0,.066,-Yr,.029,.977,S.alum),ge(e,S.yellow,0,-.306,-Yr,.125,.052,.037,.005,0,32),U(e,S.yellow,0,-.376,-Yr-.162,.078,.039,.199,.013),he(e,0,.469,0),re(e,S.steel,0,.529,-Yr,.068,.131,0,24),re(e,S.brass,0,.588,-Yr,.107,.039,0,28),he(e,0,.84,0),Fh(e,Ay(),0,.804,-Yr,.241),he(e,0,1.103,0),re(e,S.titanium,0,1.052,-Yr,.046,.036,0,26),re(e,S.yellow,0,1.087,-Yr,.029,.043,0,20),he(e)}function Uy(){let e=new zt,t=xt(e,0,-1,0),i=xt(e,0,-.605,0),r=xt(e,.587,-.611,.341),a=xt(e,0,-.251,0),o=xt(e,-.386,.067,-.052),s=xt(e,0,.819,.202),n=xt(e,0,.791,-.695);Ry(t),Jf(i,0,-.88,0,Zf),Jf(r,qo.x,-.88,qo.z,wy),Py(a),Ny(o),Ly(s),Dy(n);let l=kf(r,qo.x,0,qo.z);return i.userData.moving=r.userData.moving=o.userData.moving=!0,e.userData.pose=(u,h,c)=>{let d=h??Bf(u),f=Sy(d);i.rotation.y=f.ring,l(0,f.pinion,0);let g=Math.atan2(dt(f.angle-Re),_t(f.angle-Re));return o.rotation.y=Re+g*(1-c),d},o.rotation.y=Re,Ho(e)}function Iy(e){let t=8281,i=()=>(t=1664525*t+1013904223>>>0)/4294967296,r=[],a=0,o=new O,s=new O,n=new O,l=new O,u=new O;for(let h of e.children){let c=new Map;for(let d of h.children){if(!d.isMesh||d.material.userData.flat&&d.material.alphaTest)continue;let f=d.userData.travel,g=f?.toArray().join(",")||"";c.has(g)||c.set(g,{part:h,travel:f,area:0,spans:[]});let v=c.get(g),m=v.area,p=d.geometry,x=p.index?.array;d.updateMatrix();let b=d.userData.zero?d.matrix.clone().setPosition(d.userData.zero):d.matrix,y=p.attributes.position.clone().applyMatrix4(b),w=(x?.length||y.count)/3,A=new Float32Array(w),M=N=>{let P=N*3;o.fromBufferAttribute(y,x?x[P]:P),s.fromBufferAttribute(y,x?x[P+1]:P+1),n.fromBufferAttribute(y,x?x[P+2]:P+2),u.crossVectors(l.subVectors(s,o),n.sub(o))},E=d.material,R=E.transparent?.49:E.name==="yellow"?1.8:1;for(let N=0;N<w;N++)M(N),m+=u.length()*.5*R,A[N]=m;v.spans.push({triangle:M,ends:A,material:E}),v.area=m}for(let d of c.values())d.area>0&&(r.push(d),a+=d.area)}for(let{part:h,area:c,spans:d,travel:f}of r){let g=Math.round(122e3*c/a),v=new Float32Array(g*3),m=new Float32Array(g*3),p=new Float32Array(g*2),x=0,b=0;for(let A=0;A<g;A++){let M=(A+i())*c/g;for(;M>=d[x].ends[b];)if(++b===d[x].ends.length){if(x+1>=d.length){b--;break}x++,b=0}let{triangle:E,material:R}=d[x];E(b);let N=i(),P=i();N+P>1&&(N=1-N,P=1-P),o.addScaledVector(l,N).addScaledVector(n,P).toArray(v,A*3),u.normalize().toArray(m,A*3);let I=["yellow","light","accent","brass"].includes(R.name);p[2*A]=I?1:0,p[2*A+1]=.38+.58*i()+.17*Math.sqrt(R.color.r)}let y=new Gt;y.setAttribute("position",new Li(v,3)),$f(y,e.children.indexOf(h)),y.setAttribute("normal",new Li(m,3)),y.setAttribute("tint",new Li(p,2));let w=new Cm(y,e.userData.particleShader);w.renderOrder=3,f&&(w.userData.travel=f,w.userData.zero=new O),h.add(w)}e.userData.sampled=!0}function $f(e,t){let i=new Uint8Array(e.attributes.position.count).fill(t);e.setAttribute("assemblyId",new Li(i,1))}function Fy(e,t,i){e.children.forEach((r,a)=>{for(let o of r.children){if(!o.isMesh)continue;let s=o.geometry;if(s.attributes.assemblyId&&s.attributes.assemblyId.getX(0)!==a){let n=new Gt;for(let[l,u]of Object.entries(s.attributes))n.setAttribute(l,u);n.setIndex(s.index),o.geometry=n}(!o.geometry.attributes.assemblyId||o.geometry.attributes.assemblyId.getX(0)!==a)&&$f(o.geometry,a),Oy(o.material,t,i)}})}var e1="attribute float assemblyId; uniform float fades[8];";function Oy(e,t,i){if(e.userData.scan)return;e.userData.scan=!0;let r=e.onBeforeCompile,a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+"/scan",e.onBeforeCompile=function(o,s){r.call(this,o,s),o.uniforms.threshold=t,o.uniforms.fades=i,o.vertexShader=e1+` varying float scanHeight; varying float vapor; varying float rim;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
scanHeight=(modelMatrix*vec4(transformed,1.0)).y;vapor=fades[int(assemblyId)]; rim=pow(1.-min(1.,abs(normalize(normalMatrix*normal).z)),4.);`),o.fragmentShader=`uniform float threshold; varying float scanHeight; varying float vapor; varying float rim;
`+o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vapor>.001 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<vapor)discard;`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
if(scanHeight>threshold+.026){float v=dot(gl_FragColor.rgb,vec3(.22,.71,.07));gl_FragColor.rgb=vec3(.049,.077,.103)+vec3(.178,.206,.236)*v+vec3(.064,.116,.156)*rim;}`).replace("#include <tonemapping_fragment>",`if(abs(scanHeight-threshold)<0.027)gl_FragColor=vec4(1.6,1.2,0.02,1.);
#include <tonemapping_fragment>`)}}function zy(e,t,i,r){return new Tr({uniforms:{threshold:e,dotSize:t,fades:i,burst:r},depthWrite:!1,transparent:!0,blending:$r,vertexShader:e1+`
      uniform float threshold,dotSize,burst;
      attribute vec2 tint;
      varying vec4 shade;
      varying float split;
      void main(){
        float fade=fades[int(assemblyId)];
        vec3 world=(modelMatrix*vec4(position,1.)).xyz;
        vec3 N=normalize(normalMatrix*normal);
        float delta=world.y-threshold;
        float glow=smoothstep(0.,.10,abs(delta));
        float wake=burst*exp(-abs(delta)*4.);
        float view=clamp(.28+.49*N.z+.26*N.y,.08,1.);
        float edge=pow(1.-min(abs(N.z),1.),4.);
        float brightness=(view+.54*edge)*(.24+tint.y*1.12);
        vec3 col=mix(vec3(.73,.901,1.),vec3(1.39,1.025,.02),tint.x);
        col=mix(vec3(1.42,1.31,.09),col,glow);
        float scatter=sin(dot(position,vec3(28.91,98.162,43.238))*27.);
        world+=N*wake*(.24+.22*scatter);
        world.x+=wake*scatter*.176;
        split=scatter*wake;
        col=mix(col,scatter<0.?vec3(.09,.99,1.):vec3(1.,.17,.05),abs(split)*.84);
        shade=vec4(mix(col,vec3(.38,.58,.79),fade),brightness*mix(1.18,.173,fade));
        gl_PointSize=max(1.1,dotSize*(.58+tint.y*.68+edge*.29+wake*.95))*(1.-fade*.24);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
        gl_Position.z-=.0012;
        if(delta<0.)shade.a*=fade;
      }`,fragmentShader:`
      varying vec4 shade;
      varying float split;
      void main(){
        vec2 d=gl_PointCoord-vec2(.5);
        d.y*=1.+abs(split)*.98;
        float falloff=1.-smoothstep(.24,.50,length(d));
        gl_FragColor=vec4(shade.rgb,shade.a*falloff);
      }`})}var ml=[[{label:"\u63E1\u67C4",code:"GRIP",groups:[1],tip:[-1.68,.16,.469],pose:[.278,-.77],text:"\u4ECE\u5185\u5411\u5916\u662F\u56FA\u5B9A\u677F\u3001\u5E26\u7EB9\u6A61\u80F6\u3001\u9EC4\u6761\u548C\u9501\u7247\u3002\u7F29\u77ED\u884C\u7A0B\uFF0C\u770B\u87BA\u9489\u600E\u6837\u7A7F\u8FC7\u9501\u7247\u3002"},{label:"\u9876\u76D6",code:"BRIDGE",groups:[2],tip:[1.519,.982,.178],pose:[.492,.44],text:"\u5206\u5F00\u5E95\u677F\u3001\u63A5\u70B9\u6392\u3001\u5916\u58F3\u4E0E\u673A\u9876\u70ED\u9774\u3002\u4E24\u679A\u65CB\u94AE\u7684\u6EDA\u82B1\u73AF\u548C\u9876\u7247\u5404\u6709\u4E00\u5C42\u3002"},{label:"\u524D\u955C\u7EC4",code:"LENS",groups:[6],tip:[1.115,-.426,1.638],pose:[.265,.93],text:"\u6CBF\u5149\u8F74\u770B\u4E09\u7247\u9540\u819C\u73BB\u7483\u3001\u4E5D\u7247\u5149\u5708\u53F6\u7247\u548C\u524D\u538B\u5708\u3002\u5149\u5708\u503C\u4E0E\u300C\u5149\u5708\u53F6\u7247\u300D\u6D77\u62A5\u8054\u52A8\u3002"}],[{label:"\u5377\u76D8",code:"REELS",groups:[4,5],tip:[-1.18,-.058,.19],pose:[.419,-.654],text:"\u4E24\u76D8\u7684\u5377\u5F84\u4E0D\u540C\u3002\u6CBF\u8F74\u62C9\u51FA\u8F6E\u82AF\u3001\u6B62\u63A8\u5708\u548C\u652F\u627F\u7247\uFF0C\u5C31\u80FD\u770B\u89C1\u8F74\u5B54\u5185\u58C1\u3002"},{label:"\u524D\u58F3",code:"COVER",groups:[1],tip:[1.746,.67,.32],pose:[.49,.662],text:"\u900F\u660E\u9762\u677F\u4E0E\u9632\u522E\u5708\u5206\u79BB\u3002\u7EE7\u7EED\u62C9\u5F00\uFF0C\u53EF\u4EE5\u770B\u89C1\u8BFB\u6570\u7A97\u3001\u4E0A\u6807\u8D34\u4E0E\u56DB\u9897\u89D2\u87BA\u9489\u3002"},{label:"\u5BFC\u8F6E",code:"GUIDE",groups:[3],tip:[1.914,-1.014,.154],pose:[.471,-.54],text:"\u4ECE\u4FA7\u9762\u770B\u6EDA\u7B52\u3001\u8F74\u5FC3\u3001\u57AB\u5708\u548C\u9EC4\u8272\u8F74\u5E3D\u3002\u5408\u62E2\u65F6\uFF0C\u78C1\u5E26\u6CBF\u7740\u5BFC\u8F6E\u8D34\u4F4F\u4E0B\u6CBF\u538B\u5E26\u57AB\u3002"}],[{label:"\u8C03\u8282\u65CB\u94AE",code:"DIAL",groups:[2],tip:[1.034,2.013,.103],pose:[.581,.45],text:"\u6EDA\u82B1\u7B52\u3001\u538B\u73AF\u3001\u523B\u5EA6\u6307\u9488\u6CBF\u540C\u4E00\u6839\u8F74\u5347\u8D77\u3002\u53E6\u4E00\u4FA7\u5929\u7EBF\u548C\u7AEF\u76D6\u4E4B\u95F4\u7559\u6709\u7EDD\u7F18\u5708\u3002"},{label:"\u663E\u793A\u5C4F",code:"DISPLAY",groups:[3],tip:[.94,-.375,.687],pose:[.346,.79],text:"\u62C9\u5F00\u4FDD\u62A4\u73BB\u7483\u548C\u6DB2\u6676\u677F\uFF0C\u770B\u540E\u9762\u7684\u9A71\u52A8\u677F\u4E0E\u63A5\u70B9\u3002\u5C4F\u5E55\u8BFB\u6570\u4E0E\u300C\u4FE1\u53F7\u91C7\u96C6\u300D\u8054\u52A8\u3002"},{label:"\u7535\u6E90\u6A21\u5757",code:"POWER",groups:[4],tip:[-.534,-.69,-.91],pose:[.327,-2.32],text:"\u5206\u79BB\u80CC\u76D6\u548C\u5BFC\u8F68\u3002\u7535\u6C60\u5185\u4FA7\u7684\u4E03\u5757\u89E6\u70B9\u4E0E\u673A\u80CC\u7684\u5F39\u7247\u4E00\u4E00\u5BF9\u9F50\u3002"}],[{label:"\u524D\u8F6E",code:"HUB",groups:[1],tip:[-1.795,-.91,1.108],pose:[.24,.81],text:"\u4EA4\u53C9\u8F6E\u8F90\u8FDE\u7740\u7F51\u80CE\u548C\u8F74\u5957\u3002\u5C55\u5F00\u524D\u8F6E\uFF0C\u6CBF\u8F74\u627E\u51FA\u6B62\u63A8\u73AF\u3001\u8F6E\u6BC2\u548C\u9EC4\u8272\u8F74\u5E3D\u3002"},{label:"\u6845\u6746",code:"MAST",groups:[5],tip:[.19,1.782,1.205],pose:[.214,.687],text:"\u4EEA\u5668\u6845\u6746\u4ECE\u5BFC\u5957\u4F38\u51FA\uFF0C\u53CC\u76EE\u955C\u5EA7\u5206\u5F00\u3002\u4E24\u679A\u955C\u7247\u548C\u538B\u5708\u90FD\u6CBF\u5149\u8F74\u5411\u524D\u3002"},{label:"\u592A\u9633\u7FFC",code:"WING",groups:[6],tip:[-1.115,.536,-.412],pose:[.764,-.409],text:"\u4E24\u7247\u7FFC\u7ED5\u4E2D\u592E\u94F0\u70B9\u5C55\u5F00\u3002\u6BCF\u7247\u6709\u56DB\u5341\u4E8C\u5757\u7535\u6C60\uFF0C\u5E95\u67B6\u3001\u53CD\u5149\u80CC\u677F\u548C\u538B\u6761\u5404\u8D70\u4E00\u5C42\u3002"}],[{label:"\u4F20\u52A8\u8F6E\u7CFB",code:"DRIVE",groups:[1,2],tip:[.824,-.85,.379],pose:[.923,-.267],text:"\u56DB\u5341\u9F7F\u4E3B\u8F6E\u4E0E\u4E8C\u5341\u9F7F\u5C0F\u8F6E\u9006\u5411\u65CB\u8F6C\u3002\u62C6\u4E0B\u8F74\u5E3D\u548C\u538B\u5708\uFF0C\u770B\u770B\u8F6E\u4E0E\u8F74\u5957\u600E\u6837\u5B9A\u4F4D\u3002"},{label:"\u5730\u8F74",code:"AXIS",groups:[5,6],tip:[.413,1.73,0],pose:[.348,-.65],text:"\u4E24\u7AEF\u7684\u8F74\u5E3D\u6CBF\u5730\u8F74\u5206\u5F00\uFF0C\u9EC4\u94DC\u5B50\u5348\u5708\u7559\u5728\u5E95\u5EA7\u4E0A\u3002\u7403\u9762\u753B\u7684\u662F\u7B80\u5316\u7684\u9646\u6D77\u8F6E\u5ED3\u3002"},{label:"\u6708\u7403\u81C2",code:"ARM",groups:[4],tip:[-.176,.883,-1.332],pose:[.342,-.681],text:"\u957F\u81C2\u6258\u7740\u6708\u7403\uFF0C\u77ED\u81C2\u4E0B\u662F\u914D\u91CD\u3002\u6CBF\u652F\u67F1\u5206\u5F00\u7403\u5EA7\u3001\u6708\u7403\u548C\u9876\u9488\uFF0C\u5408\u62E2\u540E\u4E0E\u300C\u6708\u76F8\u63A8\u6F14\u300D\u8054\u52A8\u3002"}]];function By(e,t){let i=new O(...t),r=new O,a=new O,o=new Mo,s=new ir,n=new ft,l=null,u=1/0;for(let h of e.children){if(!h.isMesh||h.material.userData.flat)continue;let{geometry:c}=h,d=c.index?.array,f=c.attributes.position;if(h.updateMatrix(),c.boundingBox||c.computeBoundingBox(),s.copy(c.boundingBox).applyMatrix4(h.matrix),s.distanceToPoint(i)**2>=u)continue;let g=d?.length??f.count;for(let v=0;v<g;v+=3){o.a.fromBufferAttribute(f,d?d[v]:v).applyMatrix4(h.matrix),o.b.fromBufferAttribute(f,d?d[v+1]:v+1).applyMatrix4(h.matrix),o.c.fromBufferAttribute(f,d?d[v+2]:v+2).applyMatrix4(h.matrix),o.closestPointToPoint(i,r);let m=r.distanceToSquared(i);if(m<u&&(l=h,u=m,a.copy(r),m<1e-12))break}}if(!l)throw Error("\u56FE\u7B7E\u7F3A\u5C11\u53EF\u9644\u7740\u7684\u5B9E\u4F53");return a.applyMatrix4(n.copy(l.matrix).invert()),{mesh:l,point:a}}var ky=[{build:w4,extent:6.13,unfolded:8.14,x:.308,y:.43,z:-.03,open:[.433,.82]},{build:D4,extent:5.95,unfolded:7.86,x:.22,y:-.48,z:-.135,open:[.474,-.763]},{build:oy,extent:6.19,unfolded:8.22,x:.17,y:.51,z:-.18,open:[.272,.822]},{build:_y,extent:6.24,unfolded:8.44,x:.37,y:.593,z:-.037,open:[.448,.621]},{build:Uy,extent:5.61,unfolded:7.86,x:.402,y:-.34,z:-.052,open:[.513,-.625]}],t1=2*Math.PI;function Hy(e,t){let i=e.children.map(a=>new ir().setFromObject(a)),r=(a,o,s)=>a.union(i[s].clone().translate(o.userData.axis));e.userData.bounds=i.reduce((a,o)=>a.union(o),new ir),e.userData.spread=e.children.reduce(r,new ir),e.userData.contacts=ml[t].map(({groups:a,tip:o})=>By(e.children[a[0]],o)),e.userData.pick=ml[t].map(({groups:a})=>{let o=new ir;for(let n of a){let l=e.children[n];o.union(i[n].clone().translate(l.userData.axis));for(let u of l.children){if(!u.userData.travel)continue;let h=new ir().setFromObject(u);o.union(h.translate(u.userData.travel).translate(l.userData.axis))}}let s=o.getBoundingSphere(new Wa);return{box:o,center:s.center,extent:Math.max(3.04,s.radius*2.51)}})}function Gy(e,t,i){let r=e.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(!r)throw new Error("WebGL 2");let a=new Ph({canvas:e,context:r,alpha:!0,antialias:!0});a.toneMapping=on,a.toneMappingExposure=.91,a.setClearColor(0,0);let o=!1,s=new Sn,n=new No(-3,3,3,-3,.1,50);n.position.set(0,0,12);let l=cf(a,s,i),u=new zt;s.add(u);let h={value:4},c={value:2},d={value:new Float32Array(8)},f={value:0},g=zy(h,c,d,f),v=[],m=-1,p,x,b=!1,y=!1,w=0,A=!1,M=!1,E=!1,R=!1,N=-1,P=2.8,I=1/0,z=0,D=0,B=null,K=null,G=null,te=2,Y=.44,W=1/0,ee=0,me=0,J=0,se=0,be=!1,Ie=new O,ke=new ir,ve=new ir,Ze=new Vt(0,3.55,.748),Fe=new Vt(0,3.81,.77),_e=new Vt(0,3.81,.77),Xe=new Vt(1,3.72,.77),oe=new Vt,ce=new Vt,le=new Vt(1,2.32,.72),ye=new Vt(0,2.13,.688),we=Array.from({length:8},(X,ae)=>new Vt(0,2.09+ae%3*.231,.576+ae%2*.055)),Ne=Array.from({length:3},()=>new Vt(0,2.424,.796)),Oe=new Vt(1,3.27,.766,3e-4),$e=new Vt(0,1.94,1,3e-4),nt=0,ut=new Vt(0,1.21,.91,2e-4),k=[Fe,_e,Ze,Xe,oe,ce,le,ye,ut,Oe,$e,...we,...Ne],Lt=new O;function Ye(){!b||y||w||!p||(w=requestAnimationFrame(Ce))}function wt(X,ae,F=x.z){Ze.target=F,Fe.target=Bh(Fe.value,X,t1),_e.target=Bh(_e.value,ae,t1),Fe.velocity=_e.velocity=0,se=0}function Te(){if(!p)return;let X=ml[m][N]?.pose,[ae,F]=X||(R?x.open:[x.x,x.y]);wt(ae,F)}function Mt(){if(p){if(m===0){let X=p.userData;if(X.aperture(P),X.fNumber!==P&&(X.fNumber=P,X.reading(P),X.sampled)){for(let ae of p.children)for(let F of[...ae.children])F.isPoints&&(F.removeFromParent(),F.geometry.dispose());X.sampled=!1}}m===2&&p.userData.tune(te,Y),(E||N>=0)&&!p.userData.sampled&&Iy(p),ye.target=+R;for(let X of we)X.target=ye.target;ut.target=+E,Ne.forEach((X,ae)=>X.target=+(N===ae))}}function We(X){if(!(y||m===X)){p&&u.remove(p),m=X,x=ky[X],v[X]||(p=x.build(),Hy(p,m),p.userData.particleShader=g,l.install(p),Fy(p,h,d),v[X]=p),p=v[X],u.add(p),N=-1,be=!1,I=1/0,z=0,D=0,G=null,$e.snap(0),W=X===2&&!M&&!R&&!E?0:1/0,Mt(),Te();for(let ae of k)ae.snap();if(!M&&o&&(le.snap(0),le.target=1,R))for(let ae of we)ae.snap(.19),ae.target=1;Ye()}}function Ke(X,ae,F){if(!(X&&ae))return;ee=X,me=ae;let Z=Math.min(2,F,1550/Math.max(X,ae));a.getPixelRatio()!==Z&&a.setPixelRatio(Z),a.setSize(X,ae,!1),c.value=Math.max(1.22,Math.min(X,ae)/352*Z),Ye()}function Wt(X){if(y)return;Number.isFinite(X.travel)&&(Oe.target=bt(X.travel,0,1),X.tracking&&Oe.snap());let ae=X.parts?X.focus??-1:-1,F=R!==X.parts||ae!==N;Number.isFinite(X.fNumber)&&(P=bt(X.fNumber,1.4,22)),X.reduced||X.cloud||m!==0||ae!==2?I=1/0:F&&(I=0);let Z=m===3?B:m===4?K:null;B=Number.isFinite(X.turn)?X.turn:null,K=Number.isFinite(X.phase)?X.phase:null;let ne=m===3?B:K;Z!=null&&ne==null?(nt=Z,$e.snap(1),$e.target=0):ne!=null&&$e.snap(0);let ue=X.signal,fe=ue&&(te!==ue.station||Y!==ue.level);fe&&(te=ue.station,Y=ue.level),X.reduced||X.cloud||m!==2||X.parts&&ae!==1?W=1/0:(fe||F)&&(W=0),!A&&X.auto&&(se=0),A=X.auto,M=X.reduced,E=X.cloud,R=X.parts,N=ae,F&&(be=!1,Te()),Mt(),Ye()}function L(X,ae){m!==0||y||(p.userData.review(X,ae),Ye())}function T(X){y||X===b||(b=X,X?(J=0,Ye()):(cancelAnimationFrame(w),w=0,be=!1,I=1/0,m===0&&p.userData.aperture(P)))}function q(X,ae,F,Z=!1){Xe.target=X,oe.target=ae,ce.target=F,(Z||M)&&(Xe.snap(),oe.snap(),ce.snap()),Ye()}function de(X,ae){p&&(be=!1,wt(X,ae,0),Ye())}function ie(){be=!1,wt(x.x,x.y),Ye()}function xe(X){let ae=p.userData.contacts.map(({mesh:Z,point:ne})=>(Lt.copy(ne).applyMatrix4(Z.matrixWorld).project(n),[.5+.5*Lt.x,.5-.5*Lt.y,Lt.z])),F=[];for(let Z=0;Z<8;Z++){let{min:ne,max:ue}=ke;Lt.set(Z&1?ue.x:ne.x,Z&2?ue.y:ne.y,Z&4?ue.z:ne.z),Lt.applyMatrix4(p.matrixWorld).project(n),F.push([.5+.5*Lt.x,.5-.5*Lt.y,Lt.z])}t({model:m,marks:ae,guide:F,angle:u.rotation.y,elevation:u.rotation.x,roll:u.rotation.z,level:(n.top-h.value)/(n.top-n.bottom),scan:ut.value,spacing:X,focus:N,travel:Oe.value,steer:B,orbit:K,drive:G})}function Ce(X){if(w=0,!(ee&&me&&b&&p)||y||l.develop(n,Ye))return;let ae=J?bt((X-J)*.001,.001,.074):1/60;if(J=X,I<1.36){I+=ae;let fe=fi((I-.31)/.375)*(1-fi((I-.805)/.55)),Me=P<2.4?5.6:1.4;p.userData.aperture(1/He(1/P,1/Me,fe))}m===2&&(W<Nf&&(W+=ae),p.userData.sweep(W,!R)),A&&!be&&(se+=ae,_e.target-=ae*.222*fi((se-.91)*1.07)),Fe.hz=_e.hz=be?9.51:3.81,Fe.damping=_e.damping=be?.91:.77;for(let fe of k)M?fe.snap():fe.step(ae);u.rotation.set(Fe.value,_e.value-(1-le.value)*.76,Ze.value,"ZXY");let F=He(x.extent,x.unfolded,ye.value);Ie.set(0,0,0),ke.copy(p.userData.bounds),ke.min.lerp(p.userData.spread.min,ye.value),ke.max.lerp(p.userData.spread.max,ye.value),ve.copy(ke);let Z=F;for(let fe=0;fe<Ne.length;fe++){let Me=Ne[fe].value;if(!Me)continue;let Ve=p.userData.pick[fe];Ie.addScaledVector(Ve.center,Me);for(let pe of["min","max"])Lt.subVectors(Ve.box[pe],ve[pe]),ke[pe].addScaledVector(Lt,Me);F+=Me*(Ve.extent-Z)}p.position.copy(Ie).multiplyScalar(-1);let ne=ml[m];if(p.children.forEach((fe,Me)=>{fe.position.copy(fe.userData.axis).multiplyScalar(we[Me].value);let Ve=0;for(let qe=0;qe<3;qe++)ne[qe].groups.includes(Me)||(Ve+=Ne[qe].value);let pe=d.value[Me]=bt(Ve,0,1),ot=bt(Ne[0].value+Ne[1].value+Ne[2].value-Ve,0,1);d4(fe,ot*Oe.value*bt((ye.value-.26)/.74,0,1));for(let qe of fe.children)qe.visible=qe.isPoints?ut.value>4e-4||pe>4e-4:pe<.999}),m===1&&(A&&!M&&!be&&!R&&!E&&ye.value<1e-4&&ut.value<1e-4&&(z=Math.min(yf,z+ae)),p.userData.wind(z)),p.userData.pose){A&&!be&&!M&&!R&&!E&&ye.value<1e-4&&ut.value<1e-4&&(D+=ae);let fe=m===3?B:K;if(fe==null&&$e.value>0){let Me=m===3?zf(D):Bf(D);fe=He(Me,m===3?nt:Bh(Me,nt,1),$e.value),m===4&&(fe=(fe+1)%1)}G=p.userData.pose(D,fe,bt(ye.value,0,1))}F*=1.23-le.value*.23,F/=Xe.value;let ue=F/Math.min(ee,me);c.value=Math.max(1.38,Math.min(ee,me)/340*a.getPixelRatio())*bt(Math.sqrt(x.extent/F),.94,1.48),n.left=-ee*(.5+oe.value)*ue,n.right=n.left+ee*ue,n.top=me*(.5+ce.value)*ue,n.bottom=n.top-me*ue,n.updateProjectionMatrix(),h.value=(1-2*ut.value)*4.17,f.value=M?0:Math.min(1,Math.abs(ut.velocity)*.58),l.expose(p,1-fi(ye.value*1.9)),a.render(s,n),o||(o=!0,t("ready")),xe(ye.value),(A||I<1.36||W<Nf||k.some(fe=>fe.moving))&&Ye()}function V(X,ae,F){be=F,_e.target+=X,Fe.target+=ae,se=0,Ye()}return e.addEventListener("webglcontextlost",()=>{y=!0,cancelAnimationFrame(w),t("lost")}),{setState:Wt,show:We,activate:T,review:L,reset:ie,resize:Ke,rotate:V,align:de,dolly:q}}var Ki=128,Ws=Ki+1,ec=new Map,Vy=[[[.24,-.24,.27,.44,.74],[-.43,-.58,.59,.24,.64],[-.56,-.02,.22,.43,.36],[.05,.26,.4,.21,.51],[.63,.08,.22,.52,.75],[-.59,.55,.44,.22,.48],[.29,.59,.31,.22,.31]],[[-.61,-.41,.28,.53,.71],[.18,-.48,.66,.24,.56],[.75,-.31,.19,.44,.62],[.41,.03,.29,.35,.73],[.64,.64,.24,.41,.64],[-.78,.56,.26,.32,.44],[-.17,.28,.31,.12,.26]],[[.41,.15,.27,.65,.88],[-.42,-.38,.41,.32,1.05],[.27,-.36,.5,.22,.72],[-.23,.64,.61,.21,.74],[-.53,.18,.29,.19,.38],[.8,-.69,.25,.22,.51]]];function Wy(e){let t=new Float32Array(4225);for(let i=0;i<t.length;i++)e=Math.imul(1664525,e)+1013904223>>>0,t[i]=e/4294967296-.5;return(i,r)=>{let a=Math.floor(i),o=Math.floor(r),s=fi(i-a),n=fi(r-o),l=(a&63)+(o&63)*65;return He(He(t[l],t[l+1],s),He(t[l+65],t[l+66],s),n)}}function Xy(e){if(ec.has(e))return ec.get(e);let t=Wy([6127,1533,7162][e]),i=Vy[e],r=new Float32Array(Ws*Ws);for(let o=0,s=0;o<=Ki;o++)for(let n=0;n<=Ki;n++){let l=n*2/Ki-1,u=o*2/Ki-1,h=l+.165*t(8+u*4,l*3)+.05*t(l*9,u*7),c=u+.19*t(6+l*4,u*2)+.06*t(l*6,u*6),d=0;for(let v=0;v<i.length;v++){let[m,p,x,b,y]=i[v],w=(h-m)/x,A=(c-p)/b;d+=y*Math.exp(-(w*w+A*A))}let f=t(h*6+4,c*6+9)*.31+t(h*13,c*14)*.158+t(l*25,u*25)*.061+t(l*52,u*48)*.024;e===0?(d=(d+f)*(.91+.1*Math.cos((h+c)*12)),d+=.1*Math.max(0,1-Math.abs(t(h*4,u*3))*3)):e===1?d=Math.max(.036,d*1.11-.176+f*.9):d=fi(d*.97+f*.58)*.58+d*.21+f*.27+.03*Math.sin(c*39+h*13);let g=fi((1-Math.max(Math.abs(l),Math.abs(u)))*9);r[s++]=.032+bt((d+.027)*(.34+.66*g),.007,1.08)}let a={heights:r};return ec.set(e,a),a}var qy=(e,t,i)=>i1(Xy(e).heights,t,i);function i1(e,t,i){let r=bt((t+1)*.5,0,1)*Ki,a=bt((i+1)*.5,0,1)*Ki,o=Math.min(Ki-1,Math.floor(r)),s=Math.min(Ki-1,Math.floor(a)),n=o+Ws*s,l=r-o;return He(He(e[n],e[n+1],l),He(e[n+Ws],e[n+Ws+1],l),a-s)}var _a=-2.3,jy=3.34,Yy=.174,tc=.998,ic=[.174,.128,.161],Ia=(e,t)=>_a+t*ic[e],r1=.794,Ue={peak:Ia(0,43),deck:Ia(0,43)+.282,railbed:Ia(0,17),rail:Ia(0,17)+.267,line:2.777+r1,reach:r1,portal:-5.149,span:1.063,bays:6,trainScale:.625,shaft:1.791,dome:-.955,depth:-.462,mast:{x:5.318,z:-1.147,bay:-1.154,scale:.626},firstSupport:-6.789,pierPitch:1.843,west:-19.381,tunnel:6.371},it=(e,t=1)=>fi(bt(e/t,0,1)),Ky=(e,t)=>{let i=e-t*.892,r=e+t*.426,a=Math.sin(i*3.776+.67*Math.cos(r*2.14))*.14+Math.sin(i*9.3+r*.8)*.055,o=Math.abs(Math.sin(i*1.375+.244*Math.cos(r*1.19)));return a-.622*o*o+.372*Math.cos(.734*e-.2*t)};function rc(e,t){let i=Ue,r=Rf(e,t),a=Ct(.446*e-.43*t,.187*t+17.6),o=Ct(.24*e+.591*t,.615*t-.316*e),s=t-.307*e+.513*a+.138*r,n=Math.max(0,-e-3.162+.37*o),l=Math.max(0,e-3.428),u=Math.max(0,-t-1.282),h=.622*Math.max(0,s-.43)+u*(.415+.123*a),c=Math.abs(Ct(.29*e-.087*t+.141*a,.189*t-.276*e)),d=i.peak+Math.min(2.434,.38*l)-.538*n-.044*n*n,f=.462*it(1-c,.9)+.687*a-.262*o,g=d-h+(.742*r+.183*o)*(.401+.711*it(l+n+u,1.43))-f,v=Math.abs(e-.018)-3.204,m=t-.961,p=-t-1.743,x=Math.max(0,v,m,p,(v+Math.max(m,p)+.334)*.672);g=He(i.peak,g,it(x,1.171+.251*a));let b=1-it(e-1.496,2.96+.539*r+.369*o),y=Ct(e*.711-.513*t,.147*e+t*.428),w=Ct(e*1.312+t*.355-.127*r,.341*e-1.74*t),A=.126*r+.043*o+.043*w+.047*y,M=it(t-.748-A,2.224+.072*a-.089*r),E=t-i.line-.602+Math.min(.042,.344*o)+.095*r+.071*w,R=i.railbed-(1.104+.428*r)*it(-e-5.361,2.86)-it(E,1.456)*(.317+.64*E-.852*r+.436*a-.322*o-.161*w),N=4*M*(1-M),P=He(g,R,M)+N*(.936*r-.482*o+.241*w+.47*y-.142*e-.191);g=He(g,P,b),g-=it(-e-5.61,3.427)*it(t-1.341,1.54)*(1.418+.434*a-.249*r);let I=Math.hypot(e-i.mast.x,t-i.mast.z);return I<1.329&&(g=He(i.peak,g,it(I-.669,.66))),g<-2.667?-2.667-Math.tanh(-g-2.667):g>7.911?7.911+Math.tanh(g-7.911):g}var Kr=(e,t,i,r)=>({x:e,z:t,k:i,y:Ia(2,r),tier:r}),Xs=e=>e?[Kr(1.196,.253,.977,19),Kr(-4.597,-1.481,.62,19),Kr(-6.942,-4.842,.354,19),Kr(-2.844,-5.097,.359,19),Kr(.681,-4.993,.37,19)]:[Kr(1.583,.15,1.075,19),Kr(-12.033,-8.16,.628,17),Kr(-26.238,-25.033,.415,19),Kr(-11.719,-24.74,.424,19),Kr(-6.668,-25.357,.436,19)];function a1(e){let[t,i,...r]=Xs(e),a=y=>y.x+y.k*2.624,o=e?5.916:26.77,s=e?3.063:3.984,n=e?2.986:4.482,l=a(i)+.154,u=l+n,h=s-n,c=e?-3.011:-21.72,d=[o-u,Math.PI*.5*n,h-c],f=d[0]+d[1]+d[2],g=y=>He(t.y,i.y,it(h-y,h-i.z-.272))+(Ia(2,19)-i.y)*it(i.z-y-.126,i.z-c-.126)+.053,v=(y,w=0)=>{let A=y-d[0],M=bt(A/n,0,Math.PI/2),E=n+w,R=u-E*Math.sin(M)-Math.min(0,A),N=h+E*Math.cos(M)-Math.max(0,A-d[1]);return[R,g(N),N]},m=(y,w,A,M)=>({length:Math.hypot(y-A,w-M),x:y,z:w,dx:A-y,dz:M-w}),p=[m(a(t),t.z+t.k*.813,a(t),s),m(a(r[0]),c,a(r[2]),c),...r.map(y=>m(a(y),c,a(y),y.z+.813*y.k))];function x(y,w,A=0){let M=y.x+y.dx*w-A*y.dz/y.length,E=y.z+y.dz*w+A*y.dx/y.length,R=y===p[0]?t.y:y===p[1]?Ia(2,19):He(Ia(2,19),r[p.indexOf(y)-2].y,w);return[M,R+.053,E]}function b(y,w,A){let M=w<u&&A>h?Math.abs(Math.hypot(w-u,A-h)-n):Math.min(Math.hypot(w-bt(w,u,o),A-s),Math.hypot(w-l,A-bt(A,c,h))),E=g(bt(A,c,s));M<1.479&&(y=He(y,E-(e?0:.045),it(1.479-M,.796)));for(let R of p){let N=bt(((w-R.x)*R.dx+(A-R.z)*R.dz)/R.length**2,0,1),[P,I,z]=x(R,N),D=Math.hypot(w-P,A-z);D<1.139&&(y=He(y,I-(e?0:.045),it(1.139-D,.598)))}return y}return{middle:v,runs:d,links:p,live:x,carve:b,length:f,near:h,west:l,line:s,r:n,far:c,start:u}}var Qy=[a1(!1),a1(!0)],ac=e=>Qy[e?1:0];function oc(e=!1){let t=Xs(e),i=ac(e);return(r,a)=>{let o=qy(2,r/14+.02,a/11-.05),s=Ky(.814*r+.195*a,.675*a),n=.375*Math.sin(r*1.71+a*.379)+.166*Math.sin(a*3.59-.47*r),l=.44+.381*o+.272*s+.056*n+.121*Math.sin(.6*a+.246*r),u=i.line+.933+.624*Math.sin(r*.596+.29)+.271*Math.cos(r*1.096)+.526*s,h=a-u+it(-r-3,4)*Math.min(5.4,-r*.827)+.274*n,c=it(h,1.326+.402*n),d=it(h-2.52-.607*s,1.183),f=bt(1-Math.abs(r+10.681+2.406*Math.sin(a*.683))*.532,0,1),g=it(Math.abs(r+9.66)-16.12,.918)*it(-a-1.375,4.36),v=l-c*(1.06-.37*s)-.831*d+g*(.589+.327*s);if(v+=.734*it(1.652-a,4.236)*it(r-4.644,2.076)*it(11.166-r,2.124),v-=.791*f*f,!e){let m=Ct(.246*r+.042*a,.386*a+4.52),p=Ct(.408*r-.044*a,.111*r+1.13*a),x=.044*Ct(.931*r,2.318*a-.463*r)+.028*Ct(1.64*r,3.22*a),b=6.74+.593*Math.sin(.488*r+.319)+.317*m+.089*p,y=Math.abs(a-b),w=Math.abs(r+7.384+.518*a+1.52*Math.sin(.431*a)+.33*m),A=1-it(y,1.361+.161*m),M=(1-it(w,1.282))*it(a-5.678,2.71),E=Math.max(A*.616,M*.434);v=.653+(.188*m+.074*p+x+.291*Ct(.086*r,.101*a))-.145*it(a+12,10)-E-.615*it(a-4.951-.227*(m+p*.4),1.692),v+=it(Math.abs(r-3)-11.4,6.381)*(.42+.35*m)+.38*it(a-8.631,1.397)}v=i.carve(v,r,a);for(let m of t){let p=(r-m.x)/m.k,x=(a-m.z)/m.k,b=Math.hypot(p,x)-1.844,y=Math.max(Math.abs(x-.814)-.614,Math.abs(p-1.89)-.823),w=Math.min(b,y);v=He(v,m.y+(e?.053:0),it(1.321-w,e?.911:.625))}return Math.max(_a+.218,v)}}var Pr;function o1(){if(Pr)return Pr;let e=256,t=new Uint8Array(e*e*4),i=5631;for(let r=0;r<t.length;r++)i=Math.imul(i,1103515245)+12345>>>0,t[r]=i>>>24;return Pr=new sh(t,e,e),Pr.minFilter=Ji,Pr.magFilter=ti,Pr.generateMipmaps=!0,Pr.wrapS=Pr.wrapT=uo,Pr.anisotropy=4,Pr.needsUpdate=!0,Pr}var Zy=`
uniform sampler2D aggregateField;
uniform float surveyTime,climate,interval,contourKey;
varying vec3 outcrop;
varying vec3 slopeNormal;

vec4 sampleSlab(vec2 p){
  return texture2D(aggregateField,(p+.5)/256.)-.5;
}
float iso(float q,float weight){
  float width=max(.00001,fwidth(q));
  float d=abs(fract(q+.5)-.5)/width;
  return (1.-smoothstep(max(0.,weight-.4),weight+.51,d))*(1.-smoothstep(.231,.637,width));
}
`,Jy=`
    vec3 rock=outcrop;
    vec3 slope=normalize(slopeNormal);
    vec3 flatN=normalize(cross(dFdx(rock),dFdy(rock)));
    // \u4E0D\u7528\u5E73\u94FA\u7684\u9876\u89C6\u7EB9\u7406\u3002\u91C7\u6837\u5E73\u9762\u7565\u659C\uFF0C\u7ACB\u9762\u4E0A\u4E5F\u80FD\u8BFB\u51FA\u6210\u7EC4\u7684\u65AD\u5C42\u3002
    vec2 grid=vec2(.934*rock.x-.373*rock.z,.311*rock.x+.926*rock.z)+vec2(.118,-.93)*rock.y;
    vec2 seam=vec2(rock.x+.403*rock.y-.253*rock.z,rock.y-.438*rock.x+.367*rock.z);
    vec4 vein=sampleSlab(grid*.763);
    vec4 lobe=sampleSlab(grid*2.98+vein.rg*1.633);
    vec2 slate=mat2(.761,-.648,.648,.761)*grid;
    slate.y+=.427*vein.g+.206*lobe.r;
    vec4 grit=sampleSlab(grid*13.44+vein.rg*3.3);
    vec4 shale=sampleSlab(slate*vec2(7.134,44.1));
    vec4 coarseStone=sampleSlab(grid*54.13+grit.rg*1.33);
    vec4 dust=sampleSlab(grid*149.2);
    float broken=.41*vein.g+.26*lobe.r+.16*grit.r+.1*shale.g+.11*dust.r;
    float ledges=abs(vein.r+.64*lobe.b+.47*grit.g+.147*shale.g);
    float crack=1.-smoothstep(.009,.047+fwidth(ledges)*.081,ledges);
    float steep=clamp(1.-slope.y*.74-.26*flatN.y,.0,1.);
    float detail=1.-smoothstep(10.,43.,length(rock.xz));
    float hatch=shale.b+.81*coarseStone.g+.37*dust.g;
    float local=1.-smoothstep(42.,128.,length(rock.xz));
    float textureStrength=dot(vec4(lobe.r,grit.g,coarseStone.r,dust.r),vec4(.164,.197,.232,.306));
    float strata=seam.y-.139*lobe.b+.16*vein.a-.044*shale.r;
    vec4 quartz=sampleSlab(vec2(seam.x*3.173,strata*19.884));
    float chipped=abs(quartz.b+.786*shale.r+.171*coarseStone.g);
    float beds=1.-smoothstep(.044,.263,chipped);
    // \u9762\u5C42\u7EDF\u4E00\u4E3A\u7D20\u767D\uFF0C\u5DEE\u5F02\u6765\u81EA\u6750\u6599\u9897\u7C92\u3001\u906E\u853D\u4E0E\u7C97\u7CD9\u5EA6\u3002\u96EA\u6258\u4F4F\u9633\u5149\uFF0C\u5CA9\u58C1\u5438\u5149\uFF0C
    // \u5E73\u539F\u6309\u98CE\u5411\u7559\u4E0B\u7EC6\u5FAE\u8D77\u4F0F\u3002\u4FDD\u7559\u77FF\u8109\u7684\u7ED3\u6784\uFF0C\u4E0D\u628A\u56FA\u6709\u8272\u76F4\u63A5\u6D82\u5728\u6A21\u578B\u4E0A\u3002
    float powder=1.-smoothstep(.28,.861,steep);
    float colorValue=.786;
    float relief=.352;
    if(climate<.5){
      float frost=smoothstep(.32,.79,.422*slope.y+.537*flatN.y+.51*broken+.168*quartz.b-.08);
      float layer=smoothstep(-.53,.83,quartz.r-.359*crack);
      colorValue=.608+.091*powder+.183*frost+.043*broken+.052*layer;
      colorValue*=1.+detail*((.127*hatch+.18*textureStrength-.114*crack-.068*beds)*(1.-.59*frost));
      relief=.52-.321*frost;
    }else if(climate<1.5){
      float stipple=.307*broken+.132*grit.b+.13*coarseStone.b+.082*dust.b;
      colorValue=.675+.072*powder+.143*stipple-.103*crack+.061*grit.x;
      float tide=1.-smoothstep(-.668,-.234,rock.y+.104*broken);
      colorValue*=1.-.48*tide;
      colorValue+=.087*(1.-smoothstep(.011,.086,abs(rock.y+.514+.051*grit.b)));
    }else{
      float channel=smoothstep(.016,.613,rock.y+.169*broken+.134*grit.b);
      float stripe=sin((rock.y-.037*rock.x+.016*rock.z+.077*vein.x+.034*lobe.r)*44.);
      colorValue=.598+.146*channel+.079*powder+detail*(.086*textureStrength+.046*hatch+(.019*stripe-.053*crack)*steep);
      relief=.207;
    }
    diffuseColor.rgb=vec3(.99,.998,1.)*clamp(colorValue,.231,.946);
    float surfaceRelief=relief*((textureStrength+.28*shale.x-.184*crack)*.00301*detail+.014*broken+(.0136*quartz.b-.00464*beds)*(.256+.863*steep));
`,$y=`
    vec3 dxs=dFdx(-vViewPosition),dys=dFdy(-vViewPosition);
    vec3 uGrad=cross(dys,normal),vGrad=cross(normal,dxs);
    float detS=dot(dxs,uGrad);
    vec3 grad=sign(detS)*(dFdx(surfaceRelief)*uGrad+dFdy(surfaceRelief)*vGrad);
    vec3 stoneNormal=normalize(max(abs(detS),1e-8)*normal-grad);
    normal=normalize(mix(stoneNormal,mat3(viewMatrix)*flatN,(.212+.195*steep)*local));
`,eM=`
    // \u7EC6\u7EBF\u662F\u540C\u4E00\u5730\u9762\u7684\u771F\u5B9E\u7B49\u9AD8\u7EBF\u3002\u8FCE\u5411\u753B\u9762\u7684\u5761\u9762\u63A5\u6536\u66F4\u591A\u523B\u5EA6\uFF0C
    // \u89C6\u7EBF\u63A5\u8FD1\u5E73\u884C\u65F6\u5408\u5E76\u6B21\u7EBF\uFF0C\u907F\u514D\u8FDC\u5904\u5C71\u810A\u53D8\u6210\u5BC6\u5B9E\u7684\u6761\u7EB9\u3002
    float q=(rock.y-SAMPLE_BASE)/interval;
    float slopeMask=smoothstep(.022,.241,steep+.039);
    float contour=max(.476*iso(q,.373),iso(q*.2,.588));
    float sl=1.-smoothstep(.149,.882,fwidth(q*.2));
    float march=fract(q/19.-surveyTime*.047);
    float hot=1.-smoothstep(.014,.037,abs(march-.5));
    float mark=1.-smoothstep(.37,.642,abs(q-contourKey)/max(.114,fwidth(q)));
    vec3 lineColor=mix(vec3(.874,.9,.909),vec3(.141,.176,.203),smoothstep(.183,.468,outgoingLight.g));
    float useInk=(.469+.266*hot)*contour*(1.-.286*crack);
    outgoingLight=mix(outgoingLight,lineColor,useInk*detail*(.143+.837*slopeMask));
    outgoingLight=mix(outgoingLight,vec3(1.,.796,.009),.784*sl*mark*detail*slopeMask);
`;function tM(e){let t=new ji({side:sr,color:16777215,roughness:.94,metalness:.003}),i={value:0};return t.customProgramCacheKey=()=>"field-rock",t.onBeforeCompile=r=>{r.uniforms.aggregateField={value:o1()},r.uniforms.surveyTime=i,r.uniforms.climate={value:e},r.uniforms.interval={value:ic[e]},r.uniforms.contourKey={value:[14.38,17.74,15.913][e]},r.vertexShader=`varying vec3 outcrop;varying vec3 slopeNormal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outcrop=position;slopeNormal=normal;`),r.fragmentShader=Zy+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Jy).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+$y).replace("#include <opaque_fragment>",eM.replace("SAMPLE_BASE","("+_a+")")+`
#include <opaque_fragment>`)},{material:t,move:r=>{i.value=r}}}var iM=()=>({filmToField:{value:new ft},eyepiece:{value:new O},vaporField:{value:o1()}});function rM(e,t){t.updateMatrixWorld(!0),e.eyepiece.value.copy(t.position),e.filmToField.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse)}var aM=`
uniform mat4 filmToField;
uniform vec3 eyepiece;
uniform sampler2D vaporField;

float milky(vec3 p,float time){
  // \u5C71\u8C37\u91CC\u7684\u96FE\u6CBF\u6A2A\u98CE\u5BF9\u6D41\uFF0C\u7528\u76F8\u90BB\u9AD8\u5EA6\u7684\u566A\u58F0\u5207\u7247\u505A\u4F53\u79EF\u63D2\u503C\u3002
  vec3 q=p*vec3(.136,.236,.128);
  q.x-=time*.046;
  vec2 corner=floor(q.z)*vec2(17.,29.);
  vec2 uv=(q.xy+corner)*.00390625;
  float level=fract(q.z);
  float wide=mix(textureLod(vaporField,uv,0.).r,textureLod(vaporField,uv+vec2(17.,29.)*.00390625,0.).r,level);
  vec2 sheet=vec2(p.x+.523*p.z-time*.421,p.y-.41*p.x+.647*p.z+time*.062);
  float billow=textureLod(vaporField,sheet*.00217,0.).g;
  float lace=textureLod(vaporField,sheet*.00674,0.).b;
  float vapor=wide*.63+billow*.253+lace*.117;
  return smoothstep(.374,.713,vapor+.04-p.y*.061);
}

vec3 skyLight(vec3 rgb,float eyeRange,float km,float site,vec3 p,float time){
  bool polar=site<.5,sea=site<1.5&&!polar;
  float farBand=smoothstep(46.,153.,km);
  float a=1.-exp(-km*(polar?.0134:sea?.0158:.01372));
  float airDepth=1.-smoothstep(-3.,12.,p.y);
  vec3 distanceBlue=vec3(.512,.559,.618);
  vec3 airColor=mix(distanceBlue,vec3(.886,.909,.921),farBand*.838);
  a=clamp(a+(1.-a)*smoothstep(3.7,68.,km)*airDepth*.271,0.,1.);
  rgb=mix(rgb,airColor,a);
  if(polar&&eyeRange>34.1){
    vec3 along=(p-eyepiece)/eyeRange;
    float density=0.;
    for(int j=0;j<7;j++){
      float u=35.2+float(j)*4.37;
      vec3 pos=eyepiece+along*u;
      float opacity=smoothstep(-6.3,-1.84,pos.y)*(1.-smoothstep(2.63,6.344,pos.y));
      opacity*=smoothstep(-1.1,3.147,eyeRange-u);
      density+=opacity*milky(pos,time);
    }
    vec3 frost=mix(vec3(.629,.71,.762),vec3(.958,.949,.92),smoothstep(-.44,.79,along.x*-.719));
    rgb=mix(rgb,frost,(1.-exp(-density*.692))*.88);
  }
  return rgb;
}`,oM=[[15725823,7963023,1.198,16775145,3.194,[-16.1,11.012,5.35],15200255,.405],[15397631,7898003,1.229,16775663,3.369,[-2.926,12.47,16.46],15791359,.512],[15594239,8816790,1.287,16774630,3.215,[15.2,10.6,-4.961],15003135,.584],[15398143,9608616,1.335,16773855,2.366,[-12.7,13.4,6.2],14478591,.581]];function sM(e,t,i,r,a){let[o,s,n,l,u,h,c,d]=oM[a?3:r];e.color.setHex(o),e.groundColor.setHex(s),e.intensity=n,t.color.setHex(l),t.intensity=u,t.position.set(...h),i.color.setHex(c),i.intensity=d,i.position.set(...r===2&&!a?[-8.23,7.87,8.12]:[9,8,-8]);let f=a?r===1?26.6:13:r===0?14.64:r===1?24.22:19.62;Object.assign(t.shadow.camera,{top:f,bottom:-f,left:-f,right:f,near:.5,far:f+31.3}),t.shadow.camera.updateProjectionMatrix()}var nM=`
    vec3 grainPos=sampleCoord*133.;
    vec3 g=fract(floor(grainPos)*.1031);
    g+=dot(g,g.yxz+33.33);
    float fleck=fract((g.x+g.y)*g.z)-.5;
    float sizeOnFilm=max(length(dFdx(grainPos)),length(dFdy(grainPos)));
    fleck*=min(1.,3.61/max(.01,sizeOnFilm));
    float level=dot(diffuseColor.rgb,vec3(.279,.6,.121));
    float trim=1.-smoothstep(.045,.156,level);
    float frame=smoothstep(.07,.37,level)*(1.-smoothstep(.4,.65,level));
    float paint=smoothstep(.16,.48,min(diffuseColor.g,diffuseColor.r)-diffuseColor.b);
    float windowPane=smoothstep(.009,.034,diffuseColor.b-diffuseColor.r)*trim;
    float soil=LOCAL_PAPER;
    float gloss=(1.-soil)*smoothstep(.004,.01,level)*clamp(trim*.73+frame*.56+paint*.36+windowPane*.22,0.,1.);
    diffuseColor.rgb*=1.+fleck*mix(.072,.123,soil);
    metalnessFactor=.013+(1.-soil)*(.29*frame+.18*trim);
    roughnessFactor=clamp(.785-gloss*.56+fleck*.12,.21,.91);
`,lM=`
    vec3 localNormal=transformDirectionByInverseViewMatrix(normal,viewMatrix);
    vec3 worldRay=transformDirectionByInverseViewMatrix(-geometryViewDir,viewMatrix);
    vec3 horizon=reflect(worldRay,localNormal);
    // \u659C\u7A97\u4E0A\u7AEF\u6620\u4EAE\u5929\u7A7A\uFF0C\u8FD1\u6C34\u5E73\u9762\u4FDD\u7559\u5730\u5E73\u7EBF\u7684\u6DF1\u84DD\u8272\u3002
    float skyline=smoothstep(-.15,.09,horizon.y+.054*sin(horizon.x*16.2)+.032*cos(horizon.z*34.));
    float sheen=pow(1.-clamp(dot(normal,geometryViewDir),0.,1.),3.);
    vec3 skyTint=mix(vec3(.053,.072,.088),vec3(.51,.677,.852),skyline);
    skyTint+=vec3(.45,.49,.516)*exp(-16.*abs(horizon.y-.148));
    float reflectionStrength=(.056+.37*sheen)*gloss+windowPane*.095*(1.-soil);
    reflectedLight.indirectSpecular+=reflectionStrength*skyTint;
`;function uM(e=!1){let t=new ji({vertexColors:!0,side:ht,roughness:.7});return t.customProgramCacheKey=()=>e?"surface-topography":"surface-architecture",t.onBeforeCompile=i=>{let r=`varying vec3 sampleCoord;
`;i.vertexShader=r+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sampleCoord=position;`),i.fragmentShader=r+i.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+nM.replace("LOCAL_PAPER",e?"1.":"0.")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+lM)},t}function sc(e,t){let i=t.map(({x:a,z:o,dx:s,dz:n})=>new Ft(a,o,s,n));for(;i.length<2;)i.push(i[0]);let r=new Set;e.traverse(({material:a})=>{if(!a||r.has(a))return;r.add(a);let o=a.onBeforeCompile;a.customProgramCacheKey=()=>(a.isMeshStandardMaterial?"rail-body-":"rail-outline-")+i.length,a.onBeforeCompile=(s,n)=>{o.call(a,s,n);let l=`varying vec2 railWestEast;
`;s.vertexShader=l+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
railWestEast=(modelMatrix*vec4(position,1.)).xz;`),s.uniforms.portalPlane={value:i},s.fragmentShader=l+"uniform vec4 portalPlane["+i.length+`];
`+s.fragmentShader.replace("#include <opaque_fragment>",`
        float along=-1.;
        for(int j=0;j<${i.length};j++){
          vec2 t=railWestEast-portalPlane[j].xy,axis=portalPlane[j].zw;
          float offset=abs(dot(t,vec2(axis.y,-axis.x)));
          float u=dot(t,axis);
          if(offset<1.361&&u<9.11)along=max(along,u);
        }
        outgoingLight*=mix(1.,.00071,smoothstep(-.32,1.418,along));
        #include <opaque_fragment>
        `)}})}var _={snow:16776951,white:16053487,fog:14541021,chalk:15462121,silver:11976387,grey:8951198,steel:5398637,graphite:3159611,ink:1120030,coal:2303273,window:1256251,zinc:11319488,panel:15855076,yellow:16767488,lemon:16576562,ochre:13081858,blue:4628398,coral:16732983},jt=Math.PI*2,Qr=(e=0,t=0,i=0)=>new O(e,t,i);function gl(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}var nc=new Map;function lc(e){return nc.has(e)||nc.set(e,new ct(e)),nc.get(e)}var s1=new Ao(1,1,1),uc=new Map,hc=(e,t)=>(uc.has(e)||uc.set(e,t()),uc.get(e)),hM=Qr(0,1,0),jo=Qr(),cc=Qr(),Fa=Qr(),Oa=new ia,vl=Qr(),$a=new ft,cM=new ft,H6=new ft,dc=new Hr,fc=Qr(),_l=e=>Array.isArray(e)?e:[e.x,e.y,e.z],Ot=class{constructor(){this.xyz=[],this.rgb=[],this.ink=[],this.stroke=[],this.origin=new ft}frame(e,t,i,r,a,o,s){let n=this.origin,l=new ft().makeRotationFromEuler(new Hr(r,a,o,"YXZ"));return l.setPosition(e,t,i),this.origin=n.clone().multiply(l),s(),this.origin=n,this}geometry(e,t,i){let r=lc(i),a=e.index?.array,o=e.attributes.position.array,s=a?a.length:o.length/3,n=cM.multiplyMatrices(this.origin,t),l=n.elements;for(let u=0;u<s;u++){let h=(a?a[u]:u)*3,c=o[h],d=o[h+1],f=o[h+2];this.xyz.push(l[0]*c+l[4]*d+l[8]*f+l[12],l[1]*c+l[5]*d+l[9]*f+l[13],l[2]*c+l[6]*d+l[10]*f+l[14]),this.rgb.push(r.r,r.g,r.b)}return this}box(e,t,i,r,a,o,s=_.white,n=0,l=0,u=0){return Oa.setFromEuler(dc.set(n,l,u,"YXZ")),$a.compose(jo.set(e,t,i),Oa,vl.set(r,a,o)),this.geometry(s1,$a,s)}column(e,t,i,r,a,o=_.white,s=20,n=1,l=0,u=0,h=0){let c=hc("col"+s+"/"+n,()=>new uh(n,1,1,s));return Oa.setFromEuler(dc.set(l,u,h,"YXZ")),$a.compose(jo.set(e,t,i),Oa,vl.set(r,a,r)),this.geometry(c,$a,o)}ring(e,t,i,r,a,o,s=0,n=0,l=0,u=jt,h=104){let c="arc"+a/r+"/"+h+"/"+u,d=hc(c,()=>new fg(1,a/r,6,h,u));return Oa.setFromEuler(dc.set(s,n,l,"YXZ")),this.geometry(d,$a.compose(jo.set(e,t,i),Oa,vl.set(r,r,r)),o)}beam(e,t,i,r=_.white,a=i,o=!1){jo.fromArray(_l(e)),cc.fromArray(_l(t)),fc.subVectors(cc,jo);let s=fc.length();if(s<1e-5)return this;Oa.setFromUnitVectors(hM,fc.normalize()),$a.compose(jo.lerp(cc,.5),Oa,vl.set(i,s,a));let n=o?hc("rod",()=>new uh(.5,.5,1,8)):s1;return this.geometry(n,$a,r)}face(e,t,i=!1){let r=lc(t);for(let a=1;a<e.length-1;a++){let o=i?[0,a+1,a]:[0,a,a+1];for(let s of o)Fa.fromArray(_l(e[s])).applyMatrix4(this.origin),this.xyz.push(Fa.x,Fa.y,Fa.z),this.rgb.push(r.r,r.g,r.b)}return this}line(e,t,i=_.ink){let r=lc(i);for(let a of[e,t])Fa.fromArray(_l(a)).applyMatrix4(this.origin),this.ink.push(Fa.x,Fa.y,Fa.z),this.stroke.push(r.r,r.g,r.b);return this}path(e,t,i=0){for(let r=1;r<e.length;r++)i?this.beam(e[r-1],e[r],i,t):this.line(e[r-1],e[r],t);return this}solid(e,t,i=_.white,r=i){this.face(t,i),this.face(e,i,!0);for(let a=0;a<t.length;a++){let o=(a+1)%t.length;this.face([e[a],e[o],t[o],t[a]],Array.isArray(r)?r[a%r.length]:r)}return this}finish({shade:e=!0,cast:t=!0,ink:i=.67,ground:r=!1}={}){let a=new zt,o=(s,n)=>{let l=new Gt;return l.setAttribute("position",new st(s,3)),l.setAttribute("color",new st(n,3)),l};if(this.xyz.length){let s=o(this.xyz,this.rgb);s.computeVertexNormals();let n=e?uM(r):new ah({vertexColors:!0,side:ht}),l=new Di(s,n);l.castShadow=t,l.receiveShadow=e,a.add(l)}if(this.ink.length){let s=o(this.ink,this.stroke),n=new zd({vertexColors:!0,transparent:i<1,opacity:i,depthWrite:!1}),l=new Tm(s,n);a.add(l)}return this.xyz=this.ink=this.rgb=this.stroke=null,a}};function ar(e,t,i,r,a,o=0){let s=e-r*.5,n=e+r*.5,l=i-a*.5,u=i+a*.5,h=o;return o?[[s+h,t,l],[s,t,l+h],[s,t,u-h],[s+h,t,u],[n-h,t,u],[n,t,u-h],[n,t,l+h],[n-h,t,l]]:[[s,t,l],[s,t,u],[n,t,u],[n,t,l]]}var dM=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];function xl(e,t,i,r,a,o,s=_.graphite){let n=o*.72,l=o*.116,u=i-n*(t.length-1)*.5;for(let h of String(t)){let c=dM[Number(h)]||"";for(let d of c){let f=d==="a"||d==="d"||d==="g",g=f?0:d==="e"||d==="f"?-.238:.238,v=d==="a"?.46:d==="d"?-.46:d==="g"?0:d==="f"||d==="b"?.222:-.222;e.box(u+g*o,r+v*o,a,f?.55*o:l,f?l:.43*o,o*.022,s)}u+=n}}function gr(e,t,i,r,a,o,s,n=_.silver){e.box(t,i,r,a,o,.045,_.graphite);for(let l=0;l<s;l++)e.box(t-a*.5+(l+.5)*a/s,i,r+.028,a/s*.55,o,.067,n)}function Ei(e,t,i,r=.19,a=_.ink,o=.37){let s=Math.ceil(Qr(...t).distanceTo(Qr(...i))/o),n=(l,u)=>[l[0],l[1]+u,l[2]];e.beam(n(t,r),n(i,r),.021,a),e.line(n(t,r*.52),n(i,r*.52),a);for(let l=0;l<=s;l++){let u=Qr(...t).lerp(Qr(...i),l/s).toArray();e.beam(u,n(u,r),.015,a)}}var pc=new Map,Yo=[{x:-.721,z:.59,w:12.522,d:7.583,low:-3.744,span:12.02,read:rc},{x:-14.487,z:-10.724,w:33.492,d:23.946,low:-2.051,span:12.18,read:Xh},{x:-2.237,z:1.37,w:18.819,d:14.876,low:-2.222,span:4.453,read:oc()}],G6=(tt.water-Yo[1].low)/Yo[1].span;function fM(e,t=Yo[e]){if(pc.has(t))return pc.get(t);let{x:i,z:r,w:a,d:o,low:s,span:n,read:l}=t,u=new Float32Array((Ki+1)**2);for(let c=0,d=0;c<=Ki;c++)for(let f=0;f<=Ki;f++){let g=l(i+(f*2/Ki-1)*a,r+(c*2/Ki-1)*o);u[d++]=bt((g-s)/n,.004,1.069)}let h={heights:u,site:e,lines:new Map};return pc.set(t,h),h}var pM=(e,t,i)=>i1(fM(e).heights,t,i);function mM(e,t,i,r=!1){let a=t+1,o=r?-i:i;if(e.lines.has(o))return e.lines.get(o);let s=r?e.aperture:null,n=s?new Float64Array(e.heights.length):r?e.heights.slice():e.heights,l=[];if(r&&!s)for(let u=0;u<a;u++)n[u]=n[t*a+u]=n[u*a]=n[u*a+t]=0;for(let u=1;u<=i;u++){let h=function(m){let p=m,x=null,b=[];for(;d.has(p);){let y=d.get(p);b.push(g(p)),d.delete(p);let w=x;x=p,p=y[0]===w?y[1]:y[0]}p===m&&b.push(b[0]),b.length>1&&v.push(b)},c=e.levels?e.levels[u-1]:u/i,d=new Map;if(s)for(let m=0;m<n.length;m++)n[m]=Math.min(e.heights[m],c+s[m]);let f=(m,p)=>{d.has(m)||d.set(m,[]),d.has(p)||d.set(p,[]),d.get(m).push(p),d.get(p).push(m)};for(let m=0;m<t;m++)for(let p=0;p<t;p++){let x=m*a+p,b=n[x],y=n[x+1],w=n[x+a+1],A=n[x+a],M=b>c,E=y>c,R=w>c,N=A>c;if(M===E&&E===R&&R===N)continue;let P=x*2,I=P+3,z=P+2*a,D=P+1;if(M!==E&&E!==R&&R!==N)(b+y+w+A)*.25>c===M?(f(P,I),f(z,D)):(f(P,D),f(I,z));else{let B;if(M!==E&&(B=P),E!==R)if(B===void 0)B=I;else{f(P,I);continue}if(R!==N)if(B===void 0)B=z;else{f(B,z);continue}M!==N&&f(B,D)}}let g=m=>{let p=m>>>1,x=m&1,b=p+(x?a:1),y;if(s){let w=n[p]>c?p:b,A=w===p?b:p,M=e.heights[w],E=e.heights[A],R=E>c?1:(c-M)/(E-M),N=s[A]>0?1:s[w]/(s[w]-s[A]),P=Math.min(R,N);y=w===p?P:1-P}else y=(c-n[p])/(n[b]-n[p]);return[(p%a+(x?0:y))*2/t-1,(Math.floor(p/a)+(x?y:0))*2/t-1]},v=[];for(let[m,p]of d)p.length===1&&h(m);for(;d.size;)h(d.keys().next().value);l.push({h:c,paths:v})}return e.lines.set(o,l),l}var{abs:eo,max:Ko,min:n1,hypot:gM,exp:vM}=Math,l1=e=>e*e,_M=[{a:-.18,eye:6.41,offset:29,scale:1.11,far:[25,29,32,36,35,38,37,53,44,40,44,55,52,65,58,64,53,56,51,54,47,41,45,47,40],mid:[-23,-17,-26,-31,-28,-29,-36,-24,-31,-23,-14,-15,-24,-3,12,15,23,17,9,12,13,5,14,7,3],lower:[-79,-73,-83,-98,-103,-115,-94,-84,-77,-62,-72,-55,-63,-65,-76,-56,-53,-82,-96,-71,-66,-72,-90,-83,-89]},{a:.865,eye:4.77,offset:14,scale:1.68,far:[109,121,125,111,104,117,93,87,76,64,70,72,67,58,77,104,102,113,131,142,151,130,138,132,124],mid:[71,72,61,47,38,28,13,37,23,18,25,2,1,8,3,23,29,56,61,53,66,59,68,63,66],lower:[28,54,57,36,29,17,-35,-41,-62,-82,-95,-101,-105,-95,-79,-76,-49,-33,-26,9,17,25,6,28,17]},{a:0,eye:5.4,offset:18.4,scale:1.45,far:[-7,-2,11,2,13,15,39,55,52,66,85,64,51,47,31,12,21,8,12,-2,3,4,-2,14,30],mid:[-16,-31,-29,-38,-37,-29,-22,-14,-5,7,6,4,-6,-5,-14,-25,-26,-29,-25,-29,-23,-18,-32,-23,-21],lower:[-55,-48,-61,-59,-55,-51,-52,-43,-45,-47,-51,-43,-47,-53,-46,-54,-41,-44,-56,-53,-55,-43,-48,-46,-44]}].map(e=>({...e,sin:Math.sin(e.a),cos:Math.cos(e.a)}));function mc(e,t){let i=bt(12+t*12,.001,23.999),r=Math.floor(i);return He(e[r],e[r+1],i-r)*.001}function xM(e,t,i,r){let a=_M[r],o=e*a.cos-t*a.sin,s=a.offset-t*a.cos-e*a.sin,n=o/(Math.max(18,s)*a.scale),l=Ct(o*.013,s*.017),u=o+3.41*Ct(e*.018,t*.02)+.81*Ct(t*.062,e*.063),h=s+5.17*l+1.76*Ct(t*.043,e*.03),c=eo(Ct(.056*u+.018*h,.019*h)),d=Ct(u*.027,h*.022)*.896-c*.44+.257*Ct(u*.102,h*.058)+.139*Ct(e*.211,t*.195),f=mc(a.far,n),g=mc(a.mid,n),v=mc(a.lower,n),m=r===0,p=r===1,x=m?-11.46:p?-2.5:.081,b=(A,M,E,R)=>a.eye+A*s-eo(h-M+2.59*d)*E+d*R,y=Ko(x+.62*d,b(f,143+11*l,m?.498:.357,m?2.13:1.64),b(g,94-12*l-.038*u,m?.398:.247,1.304),b(v,58+6.73*l+.06*u,m?.345:.242,1.07));if(p){let A=it(Math.abs(n+.087)-.126,.371),M=b(v,43.25+5.044*l-.037*u,.217,1.32);y=Ko(y,He(x,M,A))}let w=x+(.71+.432*d+.176*l)*(m?12.73:p?8.29:5.28)*it(i-19,46.225);return He(w,y,it(s-6,24.24))}function u1(e){let t=e===0?rc:e===1?Xh:oc(),{x:i,z:r,w:a,d:o}=Yo[e];return(s,n)=>{let l=eo(s-i)-a,u=eo(n-r)-o,h=Ko(l,u);if(h<=0)return t(s,n);let c=gM(s,n),d=xM(s,n,c,e);if(!e){let g=14.11*vM(-l1((s-11.48+.245*n)/7.19)-l1((n+5.91)/11.3))+1.948*Ct(s*.085,n*.075)+.943*Ct(.246*s,.152*n),v=He(d,d+g,1-it(c-15,18.244)),m=He(t(s,n),v,it(h,9.254));if(s>-13.531)return m;let p=-s+Ue.west,x=eo(n-Ue.line);if(p>18.2||x>14.47)return m;let b=Ct(.481*s-.314*n,.247*n+.114*s),y=it(p+.74+.593*x+.136*b,1.916),w=it(12.832-x+1.162*b,11.63)*it(16.564-p,8.917),A=2.911+.484*b+.353*Ct(s*.171,n*.136)+n1(1.94,Ko(0,p)*.381),M=Ue.railbed-.403+.117*b,E=He(m,M,it(5.325+p,4)*it(4.447-x,3.316)),R=He(E,Ko(E,A),y*w);return x<.799&&p<.237?n1(R,M):R}if(e===1){let g=h>16?-4:t(s,n);return He(g,d,it(h-3.21,12.31))}let f=Ko(0,eo(s+1)-29.68,eo(n+8.2)-22);return f>11.71?d:He(t(s,n),d,it(f,11.71))}}var yM=[[-.875,13.75,229,.56,9.24,193],[-15.663,31.91,311,-12.4,22.83,212],[-2.56,25.877,254,-6.4,22.768,213]];function h1(e,t,i,r){let a=Array.from({length:i+1},(o,s)=>e+t*(s*2/i-1));for(let o of[-1,1]){let s=2*t/i,n=e+o*t,l=r&&o>0?55:198;for(;o*n<l;)s=Math.min(1.43+.006*Math.abs(n),s*1.143),n+=s*o,o<0?a.unshift(n):a.push(n)}return a}function MM(e){let[t,i,r,a,o,s]=yM[e],n=h1(t,i,r,!1);if(!e){let u=Ue.west,h=n.findIndex(d=>d>u-3.16),c=n.findIndex(d=>d>u+3.11);n.splice(h,c-h,...Array.from({length:57},(d,f)=>u-3.1+f*.11))}let l=h1(a,o,s,!0);if(!e)for(let u=0;u<l.length;u++){let h=l[u]-1.86;l[u]-=.72*h*Math.exp(-h*h/2.04)}return{east:n,south:l}}var gc=[0,1,2].map(MM),SM=e=>gc[e],yl=new Map;function c1(e,t){if(yl.has(e)||!Number.isInteger(e)||e<0||e>2||!(t instanceof Float32Array))return;let{east:i,south:r}=gc[e];t.length===i.length*r.length&&yl.set(e,t)}function bM(e){if(yl.has(e))return yl.get(e);let t=u1(e),{east:i,south:r}=gc[e],a=new Float32Array(i.length*r.length);for(let o=0,s=0;o<r.length;o++)for(let n=0;n<i.length;n++)a[s++]=t(i[n],r[o]);return c1(e,a),a}function wM(e,t){let i=gl(70082),r=p=>p[Math.floor(i()*p.length)],a=tt.water,o=[12896718,14934751,13488854,12502213,13225683,14869733,14344163],s=[],n=[],l=[],u=[],h=[],c=new ct,d=[];for(let p=0;p<t.length;p+=3)d.push([t[p],t[p+2],.711]);function f(p,x,b,y){let w=e(p,x);if(p<-2.894&&p>-16.781&&w>5.2||w<a+.117||d.some(z=>Math.hypot(p-z[0],x-z[1])<z[2]+b*.865)||Wh(p,x)<1.981||Ua.some(z=>Math.hypot(p-z.x,x-z.z)<z.w*.72+b)||Math.hypot(p-1,x+12)<5.26)return;for(let z of Na){let D=z.inside(p,x);if(D<.733&&z.across(p,x)<1.94&&D>-8.7)return}let A=i()*jt,M=6,E=jt/M,R=b*(.876+.138*i()),N=b*(.781+.136*i()),P=n.length/3;c.setHex(r(o));function I(z,D,B,K,G,te,Y){n.push(z,D,B),l.push(K,G,te),u.push(c.r*Y,c.g*Y,c.b*Y)}I(p-.176*b,w+y,x+.078*b,0,1,0,1.184),I(p,w-b*.991,x,0,-1,0,.168);for(let z=0;z<M;z++){let D=A+z*E,B=Math.sin(D),K=Math.cos(D),G=P+2+z*2,te=P+2+(z+1)%M*2;I(p+R*B*.782-b*.084,w+y*(.61+.215*i()),x+N*K*.775,B,.878,K,.812+.176*i()),I(p+R*B,w+y*(.016+.154*i()),x+N*K,B,-.121,K,.318),h.push(G,te,P,G+1,te+1,te,G+1,te,G,G+1,P+1,te+1)}s.push(p,w,x)}for(let p=0;p<10344;p++){let x=i()*58.09-38.112,b=2.9-i()*33.24,y=.117+.128*i();if(Ct(.132*x,.178*b)+.214*i()<-.084)continue;let w=e(x,b);if(w<a+.117||w>7.49||Math.abs(e(x+y,b)-e(x-y,b))>y*1.783||Math.abs(e(x,b+y)-e(x,b-y))>y*1.712)continue;let A=y*(1.071+.698*i());f(x,b,y,A),p%3===0&&f(x+y*.96,b+y*.71,.75*y,.832*A)}let g=new zt,v=new Gt;v.setAttribute("position",new st(n,3)),v.setAttribute("color",new st(u,3)),v.setAttribute("normal",new st(l,3)),v.setIndex(h);let m=new Di(v,new _g({vertexColors:!0}));return m.receiveShadow=!0,g.add(m),g.userData.anchors=new Float32Array(s),g.userData.houses=d,g}function vc(e,t,i,r,a,o,s){let n=(u,h=0)=>ar(t,u,i,o+h,s+h,Math.min(.214,o*.134,s*.157)),l=Math.min(r-.117,a-.318);e.solid(n(l,.057),n(a-.204),_.fog,_.zinc),e.solid(n(a-.222,.019),n(a-.131,.016),_.steel,_.graphite),e.solid(n(a-.142,.137),n(a,.112),_.white,_.fog);for(let u of[-1,1])e.box(t+u*o*.321,a-.069,i+s*.5+.063,o*.117,.051,.026,_.yellow),e.box(t+u*(o*.5+.054),a-.072,i,.044,.035,s*.384,_.steel)}function d1(e=!0,t="02"){let i=new Ot,r=(a,o,s,n,l,u,h,c=l,d=u,f=.086)=>{let g=(v,m,p)=>ar(a,v,o,m,p,Math.min(m*.24,p*.24,f));i.solid(g(s,l,u),g(n,c,d),h,h===_.white?[_.zinc,_.chalk,_.fog,_.white,_.snow,_.chalk,_.zinc,_.fog]:h)};r(0,0,0,1.12,1.713,1.738,_.zinc,1.51,1.578,.139),r(0,0,.23,.986,1.864,1.871,_.white,1.745,1.784),r(0,0,1.124,1.17,1.783,1.784,_.yellow),r(0,0,1.04,6.097,1.469,1.473,_.white,1.238,1.283),r(0,0,6.061,6.167,1.298,1.386,_.steel),r(0,0,6.163,7.045,1.306,1.382,_.white,1.224,1.256),r(0,0,6.739,6.955,1.28,1.337,_.yellow),r(0,0,6.953,7.516,1.219,1.279,_.fog),r(0,0,7.44,7.732,1.011,1.013,_.zinc);for(let a=0;a<4;a++)i.frame(0,0,0,0,a*jt/4,0,()=>{i.box(-.18,4.027,.695,.219,5.835,.071,_.graphite),i.box(-.152,4.184,.739,.063,5.731,.028,_.zinc);for(let o of[-1,1]){let s=o*.541;r(s,.674,1.084,a%2===0?7.416:6.091,.267,.221,_.white,.187,.166,.031),r(s,.677,.114,2.193,.363,.654,_.fog,.287,.196,.044),i.box(s,1.429,.899,.048,.6,.022,_.zinc),i.box(s,2.346,.786,.158,.063,.02,_.steel),e&&(i.box(s,4.31,.774,.032,2.873,.021,_.zinc),i.box(s,5.972,.77,.077,.051,.016,_.yellow))}if(i.box(.201,.681,.951,.298,.725,.033,_.window),i.box(.201,.681,.978,.202,.686,.034,_.yellow),r(.207,.627,1.398,5.992,.394,.177,_.white,.421,.183,.031),(a===0||a===1)&&(i.box(.212,5.621,.744,.384,.423,.025,_.fog),xl(i,t,.212,5.636,.766,.263,_.graphite)),e){for(let o=1;o<10;o++){let s=1.186+o*.496;i.line([.05,s,.736],[.39,s,.736],_.grey),i.box(-.172,s,.743,.148,.018,.015,o===8?_.yellow:_.zinc)}gr(i,.183,7.178,.678,.298,.283,5,_.graphite)}});for(let a of[-1,1]){r(a*.426,0,7.459,8.732,.26,.766,_.white,.158,.521,.055),i.box(a*.424,8.123,.372,.174,.113,.052,_.yellow),i.column(a*.426,9.046,0,.037,.711,_.zinc,9,.683),i.column(a*.426,9.42,0,.018,.133,_.graphite,8);for(let o of[-1,1])i.box(a*.346,7.708,o*.492,.089,.394,.088,_.silver)}i.column(0,8.437,0,.153,1.66,_.white,12,.704),i.column(0,9.516,0,.062,.765,_.grey,12,.697),i.column(0,10.095,0,.037,.828,_.fog,10,.5);for(let a of[8.47,9.205,9.738,10.017]){let o=a<9.3?.162:.073;i.column(0,a,0,o,.068,_.yellow,12),i.column(0,a-.074,0,o,.083,_.steel,12)}if(e)for(let a of[-1,1]){let o=a===1?4.908:3.345,s=1.493*a;i.box(s,o-.213,0,1.916,.165,.849,_.zinc),i.box(s,o-.098,0,2.006,.092,1.074,_.yellow),i.box(s,o-.03,0,2.01,.074,1.095,_.chalk);for(let n of[-1,1])Ei(i,[.781*a,o,n*.503],[2.453*a,o,n*.503],.164,_.steel,.34),i.beam([a*.619,o-1.284,n*.35],[2.297*a,o-.249,n*.35],.095,_.silver),i.beam([a*.619,o-.974,n*.35],[1.471*a,o-.25,n*.35],.078,_.white);i.column(2.181*a,o+.42,0,.027,.821,_.fog,8),i.column(2.181*a,o+.805,0,.029,.069,_.yellow,8)}return i.finish({ink:.64})}function _c(e,t,i,r=.484,a=!0){let o=i[0]-t[0],s=i[2]-t[2],n=Math.hypot(o,s),l=-s/n,u=o/n,h=(g,v=0,m=0)=>[t[0]+g*o+l*v,t[1]+g*(i[1]-t[1])+m,t[2]+g*s+u*v],c=r*.481,d=Math.max(2,Math.ceil(n/.421)),f=(g,v,m,p)=>{let x=b=>[h(0,-v/2,b),h(0,v/2,b),h(1,v/2,b),h(1,-v/2,b)];e.solid(x(g-m/2),x(g+m/2),p,_.zinc)};f(0,r,.137,_.silver),a&&f(.439,r+.074,.1,_.white);for(let g of[-c,c]){e.beam(h(0,g,.048),h(1,g,.048),.062,_.white),e.beam(h(0,g,.179),h(1,g,.179),.036,_.yellow),e.beam(h(0,g,-.193),h(1,g,-.193),.047,_.steel);for(let v=0;v<=d;v++)(a||v%2===0)&&e.beam(h(v/d,g,.052),h(v/d,g,a?.44:.18),.032,_.zinc),v<d&&e.beam(h(v/d,g,v%2?-.193:-.02),h((v+1)/d,g,v%2?-.02:-.193),.042,_.steel)}}function EM(e){let{y:t}=Pf,i=-2*tt.bend,r=tt.water-.746;for(let f of[-1,1]){for(let g=0;g<4;g++){let v=.042+g*.954;e.box(v,(t+r)/2,i+f*1.608,.381,t-r,.423,_.silver),e.box(v,t-.428,i+f*1.628,.484,.313,.551,_.fog),e.box(v,tt.deck+.661,i+f*1.608,.389,.113,.454,_.ochre)}e.box(1.323,t-.394,i+f*1.586,4.09,.377,.48,_.zinc),e.box(1.322,t-.311,i+f*1.847,4.163,.051,.066,_.yellow),e.box(1.511,t-.126,i+f*1.972,4.071,.174,.074,_.fog)}e.box(1.391,t-.162,i,4.352,.316,3.986,_.white);for(let[f,g]of[[-.683,1.245],[2.96,3.51]])Ei(e,[f,t,i+1.95],[g,t,i+1.95],.242,_.steel,.34);let a=2.823,o=9.424,s=-14.098;e.box(a,o+.688,s-1.018,3.26,4.42,1.677,_.fog),e.box(a,o+1.107,s-.085,2.47,2.377,.409,_.window);for(let f=0;f<3;f++){let g=1.377-.186*f,v=2.726-.207*f,m=f*.112+s,p=[_.white,_.zinc,_.yellow][f],x=f===2?.092:.258;for(let b of[-1,1])e.box(a+g*b,o+v/2,m,x,v,.587-f*.163,p);e.box(a,o+v,m,g*2+x,x,.587-f*.163,p)}for(let f of[-1,1]){e.box(a+f*1.574,o+.796,s-.107,.329,4.062,.762,_.chalk),e.box(a+f*1.594,o+1.738,s+.282,.137,.771,.043,_.steel);for(let g of[0,1,2])e.box(a+f*1.594,o+.217+.116*g,s+.279,.227,.078,.037,_.yellow);e.box(a+f*.476,o+.624,s+.213,.744,1.344,.443,_.silver),e.box(a+f*.476,o+.688,s+.452,.517,1.33,.045,_.graphite)}e.box(a,o+2.89,s-.717,3.614,.171,2.241,_.chalk),e.box(a,o+3.149,s-.719,1.851,.466,1.381,_.zinc),e.box(a,o+3.423,s-.718,1.912,.089,1.484,_.white),gr(e,a,o+3.161,s-.015,1.554,.353,16,_.silver);for(let f=0;f<6;f++)e.box(a-.57+.206*f,o+2.77,s+.328,.091,.186,.062,f===5?_.ink:_.yellow);let n=[1.969,t+.076,i+1.127],l=[a,o,s+.277],u=l.map((f,g)=>f-n[g]),h=Math.hypot(...u),c=Math.atan2(u[1],Math.hypot(u[0],u[2])),d=Math.atan2(-u[0],-u[2]);e.frame(...n,c,d,0,()=>{e.box(0,-.22,-h*.5,2.114,.37,h+.132,_.white);for(let f of[-1,1]){e.box(.443*f,-.016,-h/2,.712,.066,h,_.graphite),e.box(.964*f,.067,-h/2,.211,.299,h,_.chalk),e.box(.988*f,.227,-h/2,.07,.036,h,_.yellow);for(let g of[-1,1])e.box(.443*f+g*.224,.051,-h/2,.045,.085,h,_.silver)}e.box(0,.071,-h*.5,.186,.253,h,_.silver),e.box(0,.208,-h*.5,.164,.048,h,_.white)});for(let f of[.19,-1.127])e.box(f,7.653,-12.635,1.164,1.543,2.245,_.chalk),e.box(f,7.963,-11.487,1.018,.337,.065,_.graphite),e.box(f,8.473,-12.615,1.224,.126,2.378,_.white),e.box(f,8.061,-11.431,.34,.042,.034,_.ochre);return e.box(-.44,7.427,-11.12,2.704,.834,.473,_.fog),e.box(-.438,7.476,-10.865,2.49,.554,.073,_.zinc),e.box(-.438,7.471,-10.801,1.234,.774,.048,_.yellow),xl(e,"02",-.438,7.477,-10.763,.564,_.graphite),{bottom:n,top:l,grade:c,bearing:d,len:h}}function TM(e){return[-1,1].map(t=>{let i=new Ot;for(let o of[-1,1])for(let s of[-1,1])i.box(o*.224,.116,s*.298,.042,.045,.198,_.zinc);i.box(0,.203,0,.508,.158,.892,_.steel),i.box(0,.314,0,.556,.193,.742,_.window),i.box(0,.445,0,.527,.094,.713,_.chalk),i.box(0,.503,0,.356,.037,.424,_.ochre),i.box(0,.319,.379,.367,.054,.025,_.yellow);let r=i.finish(),a=new zt;return a.rotation.order="YXZ",a.rotation.set(e.grade,e.bearing,0),a.position.set(...e.bottom),a.add(r),r.position.x=t*.443,{rig:a,panel:r,move:o=>r.position.z=-e.len*.5+t*(e.len*.5-.921)*Math.tanh(2.736*Math.sin(o*.53+.215))}})}function AM(e,t=!1){let i=new zt,r=new Ot,a=t?Ua.slice(0,3):Ua,o=EM(r),s=a.map((h,c)=>{let d=h.y+.23,f=e(h.x,h.z);vc(r,h.x,h.z,f-.62,d,h.w*.953,h.d*.939);let g=d1(c===0);return g.position.set(h.x,d,h.z),g.scale.setScalar(h.k),g.rotation.y=.347-c*.116,i.add(g),g});for(let h of[-1.089,.721])r.box(h,9.387,-15.013,.47,1.236,1.46,_.white),gr(r,h,9.563,-14.264,.413,.563,6,_.silver);let n=(h,c,d,f)=>{let g=Ua[h],v=Ua[c];_c(r,[g.x,g.y+g.k*d,g.z],[v.x,v.y+v.k*f,v.z],.494,!0)};n(1,0,6.042,2.247),n(0,2,3.218,7.141);let l=r.finish({ink:.617}),u=TM(o);return i.add(l,...u.map(h=>h.rig)),{group:i,towers:s,pods:u,rig:l,slope:o,move:h=>u.forEach(c=>c.move(h))}}function CM(e){let t=gl(8614),i=new Ot,r=[],a=[];for(let s=0;s<4182;s++){let n=s<1734,l=n?t()*23.38-15.7:t()*52.65-36.01,u=n?-3.364-t()*6.22:t()*29.51-29.34,h=e(l,u);if(l<-3.27&&l>-16.3&&h>5.25||h<tt.water+.263||h>8.53||Wh(l,u)<(n?1.545:1.996)||Ct(l*.143,u*.134)<(n?-.53:-.34)||l>11.916&&u>-.581)continue;let c=.487+t()*.973,d=.441+t()*.483,f=Math.hypot(c,d)*.545;if(Ua.some(x=>Math.hypot(l-x.x,u-x.z)<x.w*.632+f)||Math.abs(l-.71)<5.31&&Math.abs(u+12.98)<5.038||r.some(x=>Math.hypot(l-x[0],u-x[2])<f+x[3]+.097))continue;let g=h,v=h;for(let x of[-1,1])for(let b of[-1,1]){let y=e(l+x*c*.5,u+b*d*.5);g=Math.min(g,y),v=Math.max(v,y)}if(v-g>(n?1.161:.923)||g<tt.water+.02)continue;let m=v+.174+t()*.47,p=m-g+.264;r.push([l,h,u,f]);for(let x of[-1,1])for(let b of[-1,1])a.push(l+x*c*.5,m-p,u+b*d*.5,m);i.box(l,m-p/2,u,c,p,d,t()>.467?_.fog:_.chalk),i.box(l,m,u,c+.026,.084,d+.032,_.white),t()<.47&&i.box(l,m+.068,u,.244,.131,.283,t()<.912?_.silver:_.yellow);for(let x of[-1,1])i.box(l,m-.147,u+x*(d*.5+.005),c*.694,.124,.04,_.steel);if(i.box(l+c*.5,m-.154,u,.039,.15,d*.581,t()<.163?_.ochre:_.grey),n&&(i.box(l,m-.261,u+d*.54,c*1.047,.053,.172,_.zinc),i.box(l+c*.256,m-.137,u+d*.51,.061,.222,.056,_.chalk),i.box(l-c*.252,m-.137,u+d*.51,.061,.222,.056,_.white),i.box(l+c*.481,m-.417,u+d*.404,.136,.736,.126,_.silver),i.box(l-c*.211,m+.116,u,.247,.157,.244,_.fog)),r.length===193)break}let o=i.finish();return o.userData.feet=new Float32Array(a),o.userData.anchors=new Float32Array(r.flatMap(s=>s.slice(0,3))),o}function RM(e,t,i){let r=[],a=[],o=gl(972533+e*942);function s(v,m,p){r.push(...v,...m,...p)}let n=(v,m,p,x)=>{s(v,m,p),s(v,p,x)};function l(v,m){let p=t(v,m);return a.push(v,p,m),p}function u(){for(let v=0;v<103;v++){let m=o()*6.96-5.799,p=1.082+o()*1.461,x=l(m,p);if(x<2.119||x>4.856)continue;let b=Math.min(1.294-m,.113+o()**1.57*1.483),y=.114+o()*.312,w=.281+o()*.29,A=.107+.173*o(),M=null,E=3+Math.floor(o()*3);for(let R=0;R<=E;R++){let N=R/E,P=m+b*N,I=x+b*N*w+.071*(o()-.5);if(I>4.994)break;let z=2.682;for(;z>.954&&t(P,z)<I;)z-=.045;if(z<1.027||z>2.568)break;let D=.313+.666*Math.sin(N*Math.PI),B=z+A*D,K=[P,I-.14,z-.364],G=[P,I,B-.041],te=[P,I-y*.31,B],Y=[P,I-y*D,z-.122];if(M){let[W,ee,me,J]=M;n(W,ee,G,K),n(ee,me,te,G),n(me,J,Y,te),R===1&&n(W,J,me,ee)}M=[K,G,te,Y]}M&&n(...M)}}function h(v,m,p,x){let b=l(v,m),y=5+Math.floor(o()*3),w=o()*jt,A=.526+o()*.423,M=p*(.281+o()*.524),E=[v+.173*p,b+M,m+.098*p],R=(t(v+p,m)-t(v-p,m))*.335,N=(t(v,m+p)-t(v,m-p))*.335;if(Math.hypot(R,N)>p*x)return;let P,I;for(let z=0;z<=y;z++){let D=w+jt*z/y,B=Math.cos(D),K=Math.sin(D)*A,G=R*B+N*K,te=p*(.749+o()*.463),Y=.458+o()*.371,W=[v+te*B,b+G-p*.733,m+te*K],ee=[v+te*B*Y,b+G*.67+M*(.412+.57*o()),m+te*K*Y],me=z===y?I:[W,ee];P?(n(P[0],P[1],me[1],me[0]),s(P[1],E,me[1])):I=me,P=me}}e||u();let c=ac(!1),d=Xs(!1);for(let v=0;v<(e===1?469:914);v++){let m=(o()-.5)*(e===1?39.1:30.72),p=e===1?o()*17.5-10.283:o()*6.661+4.813,x=.067+Math.pow(o(),4.72)*[.449,.384,.341][e];if(!(Ct(m*.316,p*.411)+o()*.69<.184)){if(e===0){if(m<2&&p<5.14)continue}else if(e===1){if(p<-6.6||Math.abs(t(m,p)-tt.water)>.399)continue}else if(p<c.line+.83+x||d.some(b=>Math.hypot(b.x-m,b.z-p)<2.51*b.k))continue;if(h(m,p,x,e===2?.548:.911),x>.219)for(let b=0;b<2;b++)h(m+(o()-.5)*x*3.249,p+o()*x,.029+o()*.11,.97)}}let f=new Gt;f.setAttribute("position",new st(r,3)),f.computeVertexNormals();let g=new Di(f,i);return g.castShadow=g.receiveShadow=!0,g.userData.anchors=new Float32Array(a),g}function f1(e,t){let i=0,r=e.length-1;for(;r-i>1;){let a=i+r>>1;t<e[a]?r=a:i=a}return i}function PM(e,t,i){let r=e.length;return(a,o)=>{let s=f1(e,a),n=f1(t,o),l=(a-e[s])/(e[s+1]-e[s]),u=(o-t[n])/(t[n+1]-t[n]),h=3*(n*r+s)+1,c=i[h],d=i[h+3],f=i[h+3*r],g=i[h+3*r+3];return Math.abs(c-g)<Math.abs(d-f)?l>u?c+(d-c)*l+(g-d)*u:c+(g-f)*l+(f-c)*u:l+u<=1?c+(d-c)*l+(f-c)*u:g+(f-g)*(1-l)+(d-g)*(1-u)}}function LM(e,t,i,r,a){let o=(r[3*e]+r[3*t]+r[3*i])/3,s=(r[3*e+2]+r[3*t+2]+r[3*i+2])/3;if(!a)return o<Ue.west+.095&&o>Ue.west-Ue.tunnel&&Math.abs(s-Ue.line)<.731&&(r[3*e+1]+r[3*t+1]+r[3*i+1])/3<Ue.rail+1.313;let n=Na[o<-24?0:1],l=n.inside(o,s);if(l<-.171||l>tt.tunnel||n.across(o,s)>1.078)return!1;let u=(r[3*e+1]+r[3*t+1]+r[3*i+1])/3;return u>tt.deck-1.474&&u<tt.deck+2.406}function DM(e){let t=u1(e),{east:i,south:r}=SM(e),a=bM(e),o=i.length,s=r.length,n=new Float32Array(o*s*3);for(let y=0,w=0;y<s;y++)for(let A=0;A<o;A++){let M=i[A],E=r[y];n[w++]=M,n[w++]=a[y*o+A],n[w++]=E}let l=new Uint32Array((o-1)*(s-1)*6),u=0,h=(y,w,A)=>{e!==2&&LM(y,w,A,n,e)||(l[u++]=y,l[u++]=w,l[u++]=A)};for(let y=1;y<s;y++)for(let w=1;w<o;w++){let A=w+y*o,M=A-o-1,E=M+1,R=A-1;Math.abs(n[3*M+1]-n[3*A+1])<Math.abs(n[3*E+1]-n[3*R+1])?(h(M,R,A),h(M,A,E)):(h(M,R,E),h(E,R,A))}let c=new Gt;c.setAttribute("position",new Li(n,3)),c.setIndex(new Li(l.subarray(0,u),1)),c.computeVertexNormals();let{material:d,move:f}=tM(e),g=new Di(c,d);g.castShadow=g.receiveShadow=!0;let v=new zt;v.add(g);let m=PM(i,r,n),p=RM(e,m,d);v.add(p);let x=e===1?CM(m):null;x&&v.add(x);let b=e===1?wM(m,x.userData.anchors):null;return b&&v.add(b),{height:t,layers:[v],move:f,at:m,pieces:p,wood:b}}var Qo=[{x:-.783,z:.288,w:16.43,d:11.971,c:1.683},{x:-1.68,z:-7.321,w:31.371,d:29.453,c:2.431},{x:-.958,z:-.988,w:18.424,d:13.736,c:1.806}];function NM(e,t,i){let r=Qo[e],a=Math.abs(t-r.x)-.5*r.w,o=Math.abs(i-r.z)-.5*r.d;return Math.max(a,o,(a+o+r.c)*.707107)}function UM(e){let t=new Ot,i=new Ot,{x:r,z:a,w:o,d:s,c:n}=Qo[e],l=(f,g=0)=>ar(r,f,a,o+2*g,s+2*g,n+.5*g),u=(f,g,v,m,p)=>t.solid(l(f,v),l(f+g,v),m,p);u(-2.561,.194,.122,_.white,[_.fog,_.grey,_.white,_.chalk]),u(-2.625,.068,.094,_.ink,_.graphite),u(-2.728,.106,-.093,_.steel,_.silver),u(-2.867,.125,.002,_.silver,_.graphite),u(-2.936,.074,-.003,_.yellow,_.yellow),u(-3.042,.112,-.116,_.steel,_.coal);let h=a+s*.5;for(let f=0;f<29;f++){let g=r-o*.5+n+(o-2*n)*f/28;t.box(g,-2.754,h+.029,.046,.243,.062,f%5?_.white:_.yellow),i.line([g,-2.91,h+.5],[g,-2.91,h+(f%5?.594:.794)],f%5?_.steel:_.coal)}for(let[f,g]of[.256,.312,.475,.912].entries()){let v=l(-2.434-(f===3?.892:0),g);for(let m=0;m<8;m++){let p=v[m],x=v[(m+1)%8];if(f!==2)i.line(p,x,[_.steel,_.grey,_.silver,_.grey][f]);else for(let b=0;b<32;b+=2)i.line(p.map((y,w)=>y+(x[w]-y)*b/32),p.map((y,w)=>y+(x[w]-y)*(b+1)/32),_.grey);f===3&&(i.line(p,[p[0],-2.14,p[2]],_.steel),t.box(...p,.094,.051,.094,_.ink),t.box(p[0],-2.14,p[2],.068,.061,.068,_.yellow))}}let c=gl(572+e);for(let f=0;f<2;f++)for(let g=0;g<88;g++){let v=c()-.5,m=c(),p=g%13===0,x=f?r+o*.5+.39+m*.88:r+(o-n*2)*v,b=f?a+(s-2*n)*v:h+.43+m*.832,y=(c()+.17)*(p?1.28:.53),w=p?_.graphite:g%4?_.grey:_.silver;i.line([x,-2.48,b],[x,-2.48-y,b],w),g%3===0&&t.box(x,-2.54-y,b,.045,.069,.045,p?_.yellow:_.grey)}let d=t.finish({cast:!1});return d.add(i.finish({cast:!1,ink:.73})),d}function IM(e,t,i,r,a,o){let s=Qo[e],{x:n,z:l,w:u,d:h}=s,c=i===1?_.yellow:_.steel,d=i===2?_.fog:i===1?_.silver:_.grey,f=(g,v,m,p,x=d)=>{let b=(g+m)/2,y=(v+p)/2;o(b,y)<a||o(g,v)<a||o(m,p)<a||t.line([g,r,v],[m,r,p],x)};for(let g=-6;g<=6;g++)for(let v=-9;v<=9;v++){let m=n+v*u/20,p=l+g*h/14;if(i===1)f(m-.229,p-.139,m+.229,p+.139,d),g%3===0&&f(m-.221,p-.226,m+.238,p+.052,d);else{let x=g%4===1||!v?.122:.05;f(m-x,p,m+x,p),f(m,p-x,m,p+x)}}for(let g of[-1,1]){let v=l+(h/2-1.236)*g;for(let m=-23;m<=23;m++){let p=n+m*(u-2*s.c)/51,x=m%4===0?.285:.159;f(p,v,p,v-x*g,m%4===0?c:d)}}for(let g=-6;g<6;g++)for(let v=-12;v<12;v++){let m=n+v*u/29,p=l+g*.24+Math.sin(v*.39+g*.38)*.38+Math.sin(v*.66-g*.14)*.604,x=n+(v+1)*u/29,b=l+g*.24+Math.sin((v+1)*.39+g*.38)*.38+Math.sin((v+1)*.66-g*.14)*.604;f(m,p,x,b,g?d:c)}}function FM(e,t=!1){if(!t)return DM(e);let i=e===1?.251:ic[e],r=e===0?rc:e===1?Xh:oc(!0),a=e===1?[2,5,8]:[3,7,11],o=Array.from({length:a.length+1},()=>({d:new Ot,l:new Ot})),s=e===1?132:95,n=e===1?111:71;function l(v,m){let p=r(v,m),x=NM(e,v,m),b=(e===0?1.42:2.504)+.295*Math.sin(v*1.25+m*.86)+.331*Math.sin(v*.642-m*1.271)+.104*Math.cos(v*2.4+m*1.54),y=1-fi((x+b)/(b+.035));return Math.min(p,_a+y*(e===1?13.21:e===0?8.31:7.9)-.273)}let u=(v,m)=>[v,(l(v,m)-_a)/i,m],h=(v,m)=>Math.floor(u(v,m)[1])*i+_a,c=[];for(let v=0;v<=n;v++)for(let m=0;m<=s;m++){let p=m/s,x=v/n;e===0&&(x+=.233*Math.sin(6.283185*x)/6.283185);let b=Qo[e],y=b.x+(p-.5)*(b.w+1.6),w=b.z+(x-.5)*(b.d+1.68);c.push(u(y,w))}function d(v,m,p){let x=(p-v[1])/(m[1]-v[1]);return[v[0]+(m[0]-v[0])*x,p,v[2]+(m[2]-v[2])*x]}function f(v,m,p){let x=[],b=v[v.length-1],y=b[1]>=m===p;for(let w of v){let A=w[1]>=m===p;A!==y&&x.push(d(b,w,m)),A&&x.push(w),b=w,y=A}return x}function g(v,m,p){let x=Math.floor(Math.min(v[1],m[1],p[1])),b=Math.floor(Math.max(v[1],m[1],p[1])),y=[v,m,p];for(let w=0;w<a.length;w++){let A=a[w];if(b<A)break;let M=(A<=x?y:f(y,A,!0)).map(E=>[E[0],_a+(A-1)*i,E[2]]);o[w].d.face(M,[_.chalk,4743277,10531513][w]),o[w+1].d.face(M,_.steel,!0)}for(let w=Math.max(0,x);w<=b;w++){let A=w<=x?y:f(y,w,!0);if(w<b&&(A=f(A,w+1,!1)),A.length<3)continue;let M=0;for(;M<a.length&&w>=a[M];)M++;let{d:E,l:R}=o[M],N=_a+w*i,P=A.map(Ie=>[Ie[0],N,Ie[2]]),I=M===1?4743277:M===2?10531513:e===1&&w<12?_.silver:w<=7?_.fog:e===0&&w>16?_.snow:e===2?w>16?15001317:14541026:_.chalk;if(E.face(P,I),w===x)continue;let z=A.filter(Ie=>Ie[1]===w);if(z.length!==2)continue;let[[D,,B],[K,,G]]=z,te=[D,N,B],Y=[K,N,G],W=[D,N-i,B],ee=[K,N-i,G],me=y.find(Ie=>Ie[1]>w),J=me&&(G-B)*(me[0]-D)-(K-D)*(me[2]-B)>0,se=[14,22,13][e],be=w===se?_.yellow:M<3?M===0?_.fog:M===1?w===a[1]-1?_.yellow:_.graphite:w%3?_.grey:_.steel:e===2?w%5===0?8753050:11844288:w%6===0?_.grey:13028559;E.face([te,Y,ee,W],be,J),R.line([D,N+.0034,B],[K,N+.0034,G],w%6===0?_.graphite:_.steel)}}for(let v=0;v<n;v++)for(let m=0;m<s;m++){let p=v*(s+1)+m,x=c[p],b=c[p+1],y=c[p+s+1],w=c[p+s+2];Math.abs(x[1]-w[1])<Math.abs(y[1]-b[1])?(g(x,y,w),g(x,w,b)):(g(x,y,b),g(b,y,w))}if(e===1){let{d:v}=o.at(-1),m=Qo[e],p=x=>ar(m.x,x,m.z,m.w-.266,m.d-.286,m.c);v.solid(p(tt.water-.272),p(tt.water-.015),5401463,4216938)}for(let[v,m]of a.entries()){let p=_a+m*i;IM(e,o[v].l,v,p-i+.009,p+.08,h)}return{layers:o.map(({d:v,l:m})=>{let p=v.finish({ground:!0});return p.add(m.finish({ink:.571})),p}),height:h}}function Ml(e,t,i,r){let a=(l,u)=>Math.hypot(l[0]-u[0],l[1]-u[1],l[2]-u[2]),o=(l,u,h)=>l.map((c,d)=>c+(u[d]-c)*h),s=(l,u)=>e.beam(l,u,i,r,i,!0),n=t[0];for(let l=1;l<t.length-1;l++){let u=t[l-1],h=t[l],c=t[l+1],d=a(u,h),f=a(h,c),g=Math.min(.42*Math.min(d,f),i*1.96),v=o(h,u,g/d),m=o(h,c,g/f);if(s(n,v),a(n,v)>4.36*i)for(let p=0;p<2;p++){let x=.29+p*.423;e.beam(o(n,v,x),o(n,v,x+.57*i/a(n,v)),i*1.337,_.steel,i*1.337,!0)}n=v;for(let p=1;p<=5;p++){let x=p*.2,b=o(o(v,h,x),o(h,m,x),x);s(n,b),n=b}}s(n,t.at(-1))}function OM(e,t){let{x:i,z:r,bay:a,scale:o}=Ue.mast,s=Ue.deck;vc(e,i,r,t(i,r)-.741,s,1.156,1.172);let n=[3.397,s+.466,a],l=[i,s+.498,r];_c(e,n,l,.43);let u=Math.hypot(i-n[0],r-a);e.frame((n[0]+i)/2,s+.691,(r+a)/2,0,Math.atan2(a-r,i-n[0]),0,()=>{e.box(0,0,0,u,.336,.379,_.window);for(let c=0;c<8;c++)for(let d of[-1,1])e.box((c/8-.5)*u,0,d*.197,.028,.332,.021,_.silver)});for(let c=0;c<2;c++){let d=s-.446-.114*c,f=1.613+.11*c;Ml(e,[[-2.491-c*.126,s-.139,1.261],[-2.491-c*.126,d,1.261],[-.922-c*.156,d,1.261],[-.922-c*.156,d-.196,1.261],[.966-c*.109,d-.196,1.261],[.966-c*.109,d-.196,f],[.966-c*.109,d-.61,f],[1.518,d-.61,f]],c?.086:.061,c?_.silver:_.zinc),Ml(e,[[3.246,s-.147,1.147],[3.246,d,1.147],[2.473,d,1.147],[2.473,d,f],[2.117,d,f]],.059,_.silver)}let h=d1(!0,"01");return h.position.set(i,s,r),h.scale.set(.427,o,.417),h.rotation.y=-.169,h}function zM(e=!0){let t=new Ot,i=34;for(let a=0;a<i;a++){let o=a*Math.PI*2/i;Math.cos(o)>.841||Math.abs(Math.sin(o))>.916||t.frame(0,0,0,0,o,0,()=>{t.box(0,.783,1.146,.192,.675,.068,a%3?_.fog:_.silver,-.123),t.box(0,1.075,1.168,.171,.043,.077,a%6===1?_.yellow:_.silver)})}let r=1.135;for(let a=0;a<3;a++){let o=.384+a*.091;Ml(t,[[-1.711,o,r],[-.862+a*.095,o,r],[-.862+a*.095,1.132,r],[-.862+a*.095,1.132,.754]],.062,a===0?_.steel:_.zinc)}t.box(-1.735,.432,.796,.884,.742,.879,_.silver),t.box(-1.735,.82,.796,.926,.103,.923,_.chalk),gr(t,-1.729,.452,1.241,.69,.394,10,_.steel),t.box(-1.414,.707,1.248,.172,.059,.05,_.yellow),t.box(.964,.452,1.134,.556,.482,.379,_.white),gr(t,.967,.473,1.337,.421,.291,7,_.grey);for(let a of[1.199,1.266])t.beam([-1.367,a,1.439],[1.376,a,1.439],.043,a>1.24?_.yellow:_.steel);if(!e)return t.finish();for(let a=0;a<9;a++){let o=-1.287+a*.319;t.beam([o,.992,1.062],[o,1.237,1.407],.043,_.zinc)}return t.finish()}function BM(e,t,i){let r=t===0,a=new Ot,o=(c,d)=>(i(e.x+c*e.k,e.z+d*e.k)-e.y)/e.k,s=o(4.56,-.726),n=.264+Math.max(s,.006);vc(a,4.56,-.726,s-.414,n,.873,1.023);let l=r?3.76:2.986,u=(c,d)=>ar(4.56,n+c,-.726,d,d*.961,.046);a.solid(u(-.032,.519),u(l,.334),_.chalk,[_.silver,_.fog,_.fog,_.white,_.silver,_.chalk,_.zinc,_.silver]),a.box(4.46,n+l*.536,-.519,.104,l*.675,.054,_.steel),a.box(4.46,n+l*.78,-.482,.041,.405,.026,_.graphite),a.box(4.46,n+l*.22,-.475,.076,.127,.035,_.yellow);let h=n+l-.631;a.box(4.984,h,-.726,.611,.066,.571,_.chalk),a.box(4.984,h-.031,-.43,.593,.048,.024,_.yellow);for(let c of[-1,1]){let d=-.726+c*.236;Ei(a,[4.709,h+.031,d],[5.238,h+.031,d],.286,_.grey,.236),a.beam([4.686,h-.404,d],[5.068,h-.031,d],.039,_.silver)}Ei(a,[5.241,h+.031,-.962],[5.241,h+.031,-.49],.273,_.silver,.281);for(let c of[-1,1])a.column(4.56+c*.282,l+n-.027,-.726,.077,.062,_.zinc,12,1,Math.PI/2),a.beam([4.56+c*.077,l+n-.214,-.726],[4.56+c*.276,l+n-.031,-.726],.035,_.grey);if(a.column(4.56,l+n+.236,-.726,.034,.572,_.steel,10),a.column(4.56,l+n+.51,-.726,.037,.108,_.yellow,8),r){let c=o(5.625,-.442);a.box(5.625,c-.112,-.442,.528,.453,.438,_.fog),a.column(5.625,c+1.172,-.442,.049,2.267,_.silver,10);for(let d=0;d<3;d++)a.box(5.625,c+1.291+d*.467,-.442,.219,.174,.112,d===2?_.white:_.zinc);a.column(5.625,c+2.37,-.442,.023,.237,_.graphite,8),_c(a,[1.28,1.282,-.504],[4.56,1.081,-.735],.431,!1),a.box(4.466,.913,-.741,.689,.517,.574,_.fog);for(let d of[2.25,3.833]){let f=-.56-(d-2.25)*.074,g=o(d,f)-.115;a.box(d,(g+1.091)*.5,f,.089,1.091-g,.131,_.silver)}for(let d=0;d<2;d++)Ml(a,[[1.204,1.156,-.374+d*.091],[1.836,1.156,-.374+d*.091],[1.836,.918,-.374+d*.091],[4.34,.918,-.611+d*.091],[4.34,.438,-.611+d*.091],[4.499,.438,-.611+d*.091]],.066,_.steel)}return a.finish({ink:.584})}var xc=.421,yc=.338,kM=.967,p1=.132,m1=kM-yc;function HM(){let e=new _h(yc,40,8,0,jt,0,Math.asin(p1/yc)),t={value:0},i={value:0},r=new Tr({uniforms:{gap:t,slope:i},vertexShader:`
      varying vec3 sight,local,surface;
      void main(){
        local=position;
        surface=normal;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 view=isOrthographic?vec3(0.,0.,1.):normalize(-eye.xyz);
        sight=(vec4(view,0.)*modelViewMatrix).xyz;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 sight,local,surface;
      uniform float gap,slope;
      void main(){
        vec3 n=normalize(surface);
        vec3 ray=reflect(-normalize(sight),n);
        vec3 offset=local+vec3(0.,${m1},0.);
        vec3 dome=offset+vec3(0.,cos(slope),-sin(slope))*${xc};
        float crossTerm=dot(ray,dome);
        float reach=sqrt(max(0.,crossTerm*crossTerm+1.438*1.438-dot(dome,dome)))-crossTerm;
        vec3 opening=dome+ray*reach;
        float dy=opening.y*cos(slope)-opening.z*sin(slope);
        float dz=opening.y*sin(slope)+opening.z*cos(slope);
        float frame=1.-smoothstep(gap-.014,gap+.008,abs(opening.x));
        frame*=smoothstep(.46,.54,dy)*smoothstep(-.38,-.32,dz);
        float edge=length(local.xz)/${p1};
        vec3 inside=refract(-normalize(sight),n,1./1.51);
        float r=length(offset.xz+inside.xz*(offset.y-.864)/max(.1,-inside.y))/.13;
        float sheen=smoothstep(.85,1.,edge);
        float inner=1.-smoothstep(.64,.69,r);
        float incidence=clamp(dot(n,normalize(sight)),0.,1.);
        vec3 coat=mix(vec3(.097,.05,.151),vec3(.02,.154,.172),.5+.5*cos(incidence*53.));
        vec3 glass=mix(vec3(.009,.012,.021),vec3(.002,.003,.008),inner);
        glass+=.54*coat*exp(-32.*abs(r-.71))+.2*coat*exp(-50.*abs(r-.86));
        float sky=smoothstep(.69,1.1,dy);
        glass+=coat*(.025+frame*(.054+sky*.36));
        float rim=exp(-64.*abs(abs(opening.x)-gap))*smoothstep(.51,.78,dy);
        glass+=vec3(.25,.31,.40)*rim;
        float gleam=length((vec2(opening.x,dy)-vec2(-.109,1.148))*vec2(25.,15.));
        glass+=vec3(.66,.785,.845)*exp(-gleam*gleam)*frame;
        gl_FragColor=vec4(glass*(1.-.81*sheen),1.);
        #include <colorspace_fragment>
      }`}),a=new Di(e,r);return a.position.y=m1,{lens:a,gap:t,slope:i}}function GM(){let e=new Ot,t=new Ot;e.column(0,.109,0,.349,.049,_.ink,48);for(let l of[-1,1])e.box(l*.214,.264,0,.076,.319,.254,_.graphite),e.column(l*.214,xc,0,.127,.078,_.steel,32,1,0,0,Math.PI/2);t.column(0,0,0,.062,.392,_.silver,24,1,0,0,Math.PI/2),t.column(0,.341,0,.145,1.084,_.ink,40),t.column(0,-.158,0,.154,.084,_.steel,40),t.column(0,.308,0,.149,.423,_.graphite,40),t.column(0,.581,0,.153,.059,_.zinc,40),t.column(0,.759,0,.158,.216,_.graphite,40),t.column(0,.867,0,.166,.053,_.zinc,40);let i=(l,u,h)=>[l*Math.sin(h),u,l*Math.cos(h)],r=[[.14,.884,_.ink],[.163,.884,_.steel],[.163,.975,_.silver],[.158,.982,_.fog],[.148,.982,_.steel],[.142,.974,_.ink],[.14,.884,_.ink]];for(let l=0;l<40;l++){let u=jt*l/40,h=jt*(l+1)/40;for(let c=1;c<r.length;c++){let[d,f,g]=r[c-1],[v,m]=r[c];t.face([i(d,f,u),i(d,f,h),i(v,m,h),i(v,m,u)],g)}}for(let l of[.917,.939])t.ring(0,l,0,.136,.005,_.coal,Math.PI/2,0,0,jt,40);let{lens:a,gap:o,slope:s}=HM(),n=t.finish();return n.position.y=xc,n.add(a),{mount:e.finish(),barrel:n,lens:a,aim(l,u){o.value=Math.min(.229,Math.max(0,u-.014)),n.rotation.x=s.value=.94+.095*Math.sin(.195*l+.64)}}}var{sin:Qi,cos:vr,PI:qs,asin:VM}=Math,WM=1.814,Bi=1.392,Mc=.537;function XM(){let e=new Ot,t=[],i=new zt,r=(u,h,c=Bi)=>[c*Qi(u),c*vr(u)*Qi(h),c*vr(u)*vr(h)],a=VM(Mc*.5/Bi),o=(u,h,c,d,f,g,v,m=!1)=>{for(let p=0;p<v;p++){let x=h*(c+(d-c)*p/v),b=h*(c+(d-c)*(p+1)/v);for(let y=0;y<42;y++){if(m&&y>=5&&y<25)continue;let w=qs*y/42,A=qs*(y+1)/42;u.face([r(x,w,f),r(b,w,f),r(b,A,f),r(x,A,f)],g,h<0)}}};function s(u,h,c,d,f){let g=Array.from({length:31},(v,m)=>r(h,qs*m/30,c));u.path(g,f,d)}for(let u of[-1,1]){o(e,u,a,qs/2,Bi,_.white,26),o(e,u,0,a+.026,Bi-.045,_.ink,4,!0),s(e,u*a,Bi+.003,.044,_.zinc),s(e,u*a,Bi-.085,.15,_.steel);let h=new Ot;o(h,u,0,a+.063,Bi+.047,_.zinc,5),u<0&&o(h,u,-.0045,.018,Bi+.055,_.ink,2),s(h,u*.018,Bi+.068,.034,_.ink),s(h,u*(a+.054),Bi+.064,.029,_.snow);for(let d=0;d<14;d++){let f=d*qs/14+.083;h.line(r(0,f,Bi+.052),r(u*(a+.041),f,Bi+.052),_.steel)}let c=h.finish({ink:.616});i.add(c),t.push({panel:c,s:u})}for(let u=0;u<28;u++){let h=(u+.5)*jt/28,c=(Mc*.5+.063)/(Bi*Math.abs(Qi(h)));if(c>=1)continue;let d=Bi+.003,f=Math.acos(c),g=Array.from({length:18},(v,m)=>{let p=f*m/17;return[d*Qi(h)*vr(p),d*Qi(p),d*vr(h)*vr(p)]});e.path(g,u%4===2?_.steel:_.silver,u%4===2?.022:.014)}for(let u of[.249,.717]){let h=Bi+.006,c=Array.from({length:145},(d,f)=>{let g=jt*f/144,v=h*vr(u);return[v*Qi(g),h*Qi(u),v*vr(g)]});for(let d=1;d<c.length;d++)Math.abs(c[d][0])>Mc*.5+.084&&e.line(c[d-1],c[d],_.grey)}let n=GM();i.add(n.mount,n.barrel),e.column(0,.016,0,1.412,.127,_.zinc,88),e.column(0,.063,0,1.433,.063,_.fog,88);for(let u=0;u<68;u++){let h=jt*u/68;Math.abs(Qi(h))<.222||e.box(1.42*Qi(h),.017,1.42*vr(h),.019,.073,.021,u%5?_.grey:_.graphite,0,h)}let l=e.finish({ink:.684});return i.add(l),i.position.y=WM,{ring:i,leaves:t,scope:n,frame:l}}function qM(e,t,i,r){let{ring:a,leaves:o,scope:s,frame:n}=XM();a.position.x=t,a.position.y+=i,a.position.z=r,e.frame(t,i,r,0,0,0,()=>{e.column(0,.096,0,1.443,.192,_.steel,72),e.column(0,.219,0,1.391,.099,_.silver,72),e.column(0,.683,0,1.317,1.018,_.panel,72);for(let u=0;u<4;u++)e.column(0,.338+u*.196,0,1.324,.015,_.zinc,72);for(let u=0;u<48;u++){let h=jt*u/48;e.box(1.323*Qi(h),.678,1.323*vr(h),u%3?.009:.022,.951,.019,u%3?_.fog:_.zinc,0,h)}e.column(0,1.126,0,1.352,.114,_.zinc,72),e.column(0,1.206,0,1.362,.066,_.ink,72),e.column(0,1.447,0,1.324,.468,_.window,72);for(let u=0;u<24;u++){let h=jt*u/24;e.box(1.33*Qi(h),1.457,1.33*vr(h),.049,.476,.053,_.coal,0,h),u%3===0&&e.box(1.369*Qi(h),1.457,1.369*vr(h),.026,.504,.034,_.zinc,0,h)}e.column(0,1.685,0,1.387,.073,_.graphite,72),e.column(0,1.744,0,1.416,.065,_.fog,72),e.frame(0,0,0,0,-.49,0,()=>{e.box(0,.623,1.34,.516,.712,.033,_.fog),e.box(0,.623,1.365,.441,.646,.032,_.zinc),e.box(.157,.599,1.395,.029,.14,.061,_.ink);for(let u=0;u<6;u++)e.box(-.035,.752+u*.028,1.389,.279,.017,.012,_.steel)})});function l(u,h){a.rotation.y=-.274+.337*Qi(.175*u-.494)-.68*(1-h);let c=.306*fi(.54+.687*Qi(.218*u-1.212));for(let{s:d,panel:f}of o)f.position.x=d*c;s.aim(u,c)}return{ring:a,move:l,frame:n,scope:s,leaves:o}}var g1=.398;function jM(){let e=new Ot,t=.427,i=(n,l,u,h,c=.103)=>[[n,u,-l+c],[n,u+c,-l],[n,h-c,-l],[n,h,-l+c],[n,h,l-c],[n,h-c,l],[n,u+c,l],[n,u,l-c]],r=i(-1.67,t,.19,.962),a=i(1.276,t,.19,.962),o=i(1.543,.394,.196,.882),s=i(1.67,.318,.236,.608,.061);e.solid(r,a,_.chalk),e.solid(a,o,_.white,[_.white,_.window,_.white,_.white,_.white,_.window,_.white,_.white]),e.solid(o,s,_.graphite,[_.chalk,_.window,_.window,_.window,_.window,_.window,_.chalk,_.ink]),e.box(1.666,.417,0,.041,.222,.607,_.ink),e.box(1.689,.507,0,.026,.071,.509,_.yellow),e.box(1.702,.391,0,.019,.037,.177,_.silver),e.box(-1.722,.533,0,.117,.622,.609,_.coal),e.box(-.063,.209,0,2.974,.139,.728,_.graphite),e.box(-.082,.136,0,.938,.137,.576,_.steel);for(let n of[-1,1]){e.box(-.181,.633,n*.426,2.961,.344,.024,_.window),e.box(-.181,.394,n*.428,2.963,.147,.023,_.yellow),e.box(-.18,.307,n*.429,2.973,.043,.023,_.coal);for(let l=0;l<9;l++){let u=-1.64+l*.36;e.box(u,.631,n*.444,.024,.325,.016,_.grey),l%3===2&&e.box(u+.108,.773,n*.446,.121,.012,.01,_.fog)}for(let l of[-1.266,.866])e.box(l,.563,n*.439,.387,.709,.018,_.graphite),e.box(l,.565,n*.45,.354,.664,.019,_.silver),e.box(l,.638,n*.465,.289,.252,.016,_.window),e.box(l,.395,n*.467,.347,.142,.024,_.yellow),e.box(l,.542,n*.48,.014,.647,.014,_.steel);e.beam([1.299,.391,n*.426],[1.53,.417,n*.406],.148,_.yellow,.04),e.beam([1.53,.417,n*.406],[1.679,.469,n*.298],.129,_.yellow,.027),e.box(1.694,.399,n*.214,.031,.068,.089,_.white),e.line([1.553,.788,n*.346],[1.629,.615,n*.274],_.fog)}e.box(1.54,.927,0,.08,.098,.243,_.ink),e.box(1.582,.931,0,.007,.052,.177,_.lemon);for(let n of[-.871,.429]){e.box(n,.982,0,.89,.103,.599,_.fog),e.box(n,1.031,0,.757,.045,.452,_.steel);for(let l=0;l<9;l++)e.box(n-.303+.076*l,1.062,0,.034,.024,.438,_.silver)}return e.finish()}function YM(){let e=new Ot;e.box(0,.159,0,.657,.149,.654,_.coal);for(let t of[-1,1])for(let i of[-1,1])e.column(t*.186,.104,i*g1/2,.104,.093,_.ink,14,1,Math.PI/2),e.column(t*.186,.104,i*.255,.077,.056,_.grey,12,1,Math.PI/2);return e.finish()}function v1(e,t,i=!1){let r=jM(),a=r.clone(),o=new zt;if(i){let d=new Ot;d.box(-.216,1.021,0,.345,.083,.412,_.silver);for(let f of[-1,1]){let g=f*.143;d.beam([-.136,1.038,g],[-.569,1.287,g],.038,_.steel),d.beam([-.569,1.287,g],[-.133,1.464,g],.029,_.graphite)}d.box(-.133,1.484,0,.084,.04,.61,_.coal),r.add(d.finish())}let s=YM(),n=[s,s.clone(),s.clone(),s.clone()];o.add(r,a,...n);let l;function u(d){let f=d!==l;l=d;let g=0;for(let v of[-1,1]){let m=d+v*(jy+Yy)*e*.5,[p,x,b]=t(m+v*tc*e),[y,w,A]=t(m-v*tc*e),M=v>0?r:a;M.scale.setScalar(e),M.position.set((p+y)/2,(x+w)/2,(b+A)/2),M.rotation.y=Math.atan2(A-b,p-y);for(let E of[-1,1]){let R=m+E*tc*e,[N,P,I]=t(R-.186*e),[z,D,B]=t(R+.186*e),K=n[g++];K.scale.setScalar(e),K.position.set((N+z)/2,(P+D)/2,(I+B)/2),K.rotation.y=Math.atan2(I-B,z-N)}}return f}let h=new Wa;function c(d){return h.center.lerpVectors(r.position,a.position,.5),h.center.y+=.52*e,h.radius=3.67*e,d.intersectsSphere(h.applyMatrix4(o.matrixWorld))}return{group:o,move:u,trucks:n,inView:c}}var Sc=e=>e*g1/2,Zo=Ue.portal,js=Zo+Ue.span*Ue.bays,_1=Ue.trainScale,KM=-7.64,{sin:x1,cos:V6,PI:Sl}=Math;function QM(e,t,i){let r=i?KM:Ue.west-Ue.tunnel,a=js+.028,o=a-r,s=(r+a)/2,{line:n,rail:l}=Ue;e.box(s,l-.302,n,o,.278,1.238,_.fog),e.box(s,l-.176,n,o,.082,1.291,_.silver),e.box(s,l-.133,n,o,.062,.813,_.graphite);let u=Math.ceil(o/.163);for(let c=0;c<u;c++){let d=r+(c+.5)*o/u;e.box(d,l-.085,n,.063,.051,.587,_.zinc)}let h=Sc(_1);for(let c of[-1,1])e.box(s,l-.034,n+c*h,o,.068,.038,_.steel),e.box(s,l-.012,n+c*h,o,.021,.051,_.silver),e.box(s,l-.113,n+c*.594,o,.146,.095,_.chalk),e.box(s,l-.243,n+c*.626,o,.046,.025,_.yellow);if(Ei(e,[r,l-.035,n+.607],[a,l-.035,n+.607],.266,_.steel,.449),i){e.box(r,l-.208,n,.055,.452,1.313,_.graphite),e.box(r-.037,l-.161,n,.028,.07,1.346,_.yellow);for(let c of[-1,1]){let d=n+.401*c;e.beam([r+.063,l-.395,d],[r+.762,l-.717,d],.061,_.steel)}}for(let c=Ue.firstSupport;c>=Math.max(Ue.west,r)-.01;c-=Ue.pierPitch){let d=t(c,n),f=l-.443;if(d>=f+.012)continue;let g=Math.min(f-.073,d-.106);e.box(c,(f+g)*.5,n,.455,f-g+.01,.93,_.zinc),e.box(c,g+.024,n,.746,.22,1.02,_.steel),e.box(c,f-.039,n,.764,.136,1.135,_.white)}}function ZM(e){let{west:t,line:i,rail:r,tunnel:a}=Ue,o=t-a*.5;e.box(o,r+1.224,i,a+.851,.153,1.862,_.graphite),e.box(o,r-.446,i,a+.829,.188,1.864,_.steel),e.box(t-a,r+.488,i,.182,1.692,1.817,_.coal);for(let s of[-1,1]){e.box(o,r+.416,i+s*.803,a+.659,1.681,.182,_.steel),e.box(t-.359,r+.52,i+s*.889,1.98,2.617,.438,_.fog),e.box(t+.608,r+.518,i+s*.871,.181,1.902,.383,_.white),e.box(t+.721,r+.696,i+s*.818,.084,.451,.169,_.yellow),e.beam([t+.597,r+.923,i+.69*s],[t+.566,r+1.228,i+.423*s],.114,_.graphite);for(let n=0;n<6;n++)e.box(t-.887*n,r+.713,i+s*.704,.076,.221,.034,_.zinc),e.line([t-.863*n,r+1.008,i+s*.686],[t-.848-.863*n,r+1.008,i+s*.686],_.silver)}e.box(t-.233,r+1.514,i,1.859,.499,2.346,_.chalk),e.box(t+.704,r+1.47,i,.046,.172,2.277,_.steel),e.box(t+.736,r+1.48,i,.048,.091,.964,_.yellow)}function JM(e){let{rail:t,line:i}=Ue,r=1.029,a=t+r,o=(Zo+js)*.5,s=js-Zo,n=i-.716,l=i+.629;e.box(o,t+.279,n-.198,s+.26,1.696,.516,_.steel),e.box(o,t+.407,n+.066,s+.024,1.296,.111,_.ink),e.box(o,a-.052,i+.058,s,.062,1.186,_.graphite),e.box(o,t-.091,n+.206,s+.028,.584,.257,_.zinc),e.box(o,t+.167,n+.329,s,.063,.041,_.yellow);for(let u=0;u<=Ue.bays;u++){let h=Zo+u*Ue.span;if(e.box(h,t+.384,l,.134,1.312,.182,_.fog),e.box(h,t-.055,l,.186,.239,.22,_.zinc),e.box(h,t+.974,l-.065,.23,.113,.324,_.zinc),e.box(h,a-.058,i-.014,.121,.116,1.234,_.silver),e.box(h,t+.537,n+.073,.116,1.095,.19,_.silver),u===Ue.bays)break;let c=h+Ue.span/2;e.box(c,a+.087,i-.157,Ue.span-.017,.182,1.853,_.fog),e.box(c,a+.099,l+.092,Ue.span-.013,.147,.102,_.silver),e.box(c,a-.025,l,Ue.span-.037,.055,.165,_.steel),e.box(c,a-.039,n+.432,.443,.038,.063,_.lemon),e.line([c-.276,t+.302,n+.131],[c+.276,t+.302,n+.131],_.silver);for(let d of[-1,1])e.beam([h+.066,t+.751,i+d*.534],[h+.226,a-.03,i+d*.534],.033,_.graphite)}Ei(e,[Zo-.018,a+.184,l-.029],[js,a+.184,l-.029],.177,_.steel,.532),e.box(o,a+.177,i-.16,s+.088,.058,1.451,_.snow);for(let u of[Zo-.12,js-.164]){e.box(u,t+.483,l+.114,.124,.53,.062,_.yellow);for(let h=0;h<3;h++)e.box(u,t+.343+h*.136,l+.148,.124,.036,.009,_.ink,0,0,-.296)}}function $M(e){let{deck:t,rail:i,line:r,shaft:a}=Ue,o=t-.04,s=i-.456,n=2.384+Ue.reach,l=3.479+Ue.reach,u=1.002,h=ar(a,s,n,u,2.148,.066);e.solid(h,h.map(([g,,v])=>[g,o,v]),_.chalk,[_.zinc,_.white,_.chalk,_.fog]),e.box(a,(s+o)*.5,l-.009,u-.11,o-s,.041,_.zinc),e.box(a,o-.112,n,u+.147,.214,2.349,_.white),e.box(a,s+.164,l-.53,u+.143,.369,1.21,_.silver),e.box(a,(o+i)/2,l+.01,.309,o-i-.646,.055,_.ink);for(let g of[-1,1]){e.box(a+.199*g,(s+o)*.5,l+.049,.097,o-s-.314,.162,_.fog),e.box(a+.136*g,(o+i)*.5,l+.091,.015,o-i-.608,.042,_.steel);for(let v=0;v<6;v++)e.box(a+g*.336,i+.298+v*.639,l+.019,.119,.023,.028,_.silver)}for(let g=0;g<5;g++)e.box(a,i+.549+g*.813,l+.151,.377,.038,.049,_.graphite);e.box(a-.448,i+.551,l+.078,.135,.592,.136,_.yellow);let c=2.672+Ue.reach;e.frame(a,t,c,0,0,0,()=>{e.box(0,.474,0,.836,.947,1.063,_.fog);for(let g of[-1,1])e.box(.417*g,.589,0,.029,.412,.732,_.window),e.box(.435*g,.589,0,.025,.444,.027,_.zinc),e.box(.439*g,.786,0,.051,.034,.79,_.silver);e.box(0,.68,.537,.597,.28,.046,_.graphite),e.box(0,.68,.574,.527,.289,.044,_.yellow),xl(e,"01",0,.679,.602,.227,_.coal),e.box(0,.427,-.542,.611,.886,.034,_.ink);for(let g of[-1,1])e.box(g*.141,.427,-.569,.257,.834,.043,_.zinc);e.box(0,.971,-.047,.946,.087,1.252,_.zinc),e.box(0,1.014,-.047,.889,.018,1.156,_.snow),e.box(.024,1.053,.051,.438,.072,.581,_.grey);for(let g=0;g<5;g++)e.box(.024,1.092,.074*g-.096,.366,.036,.046,_.silver)});for(let g of[-1,1])e.frame(a+u*.5*g,i+.53,n,0,g*Sl/2,0,()=>{for(let v=0;v<5;v++)e.box(0,v*.682,0,1.985,.018,.026,_.grey),e.box(-.462,v*.682+.341,0,.354,.437,.032,_.steel),e.box(-.462,v*.682+.341,.017,.316,.363,.021,_.window);e.box(.142,1.634,.043,.041,3.959,.051,_.steel)});let d=new Ot;d.box(0,0,0,.245,.558,.063,_.yellow),d.box(0,.076,.036,.198,.228,.015,_.window),d.box(0,-.125,.035,.24,.036,.015,_.ink);let f=d.finish({cast:!1});return f.position.set(a,i+.656,l+.077),f}function e5(e,t){let i=Ue.deck,r=(o,s,n,l,u,h)=>{let c=d=>ar(-.018,d,-.412,n,l,.428);e.solid(c(o-s),c(o),u,h)};r(i-.118,.266,7.14,3.074,_.silver,_.zinc),r(i-.049,.072,7.854,3.391,_.silver,_.steel),r(i,.059,7.884,3.438,_.chalk,_.white);let a=ar(-.018,i,-.414,7.698,3.248,.414);for(let o=0;o<8;o++){let s=a[o],n=a[(o+1)%8];o===3?(Ei(e,s,[1.177,i,n[2]],.358,_.steel),Ei(e,[2.401,i,n[2]],n,.358,_.steel)):Ei(e,s,n,.358,_.steel)}e.box(Ue.shaft,i-.117,1.351+Ue.reach*.5,1.165,.241,.562+Ue.reach,_.zinc);for(let o of[-1,1]){let s=Ue.shaft+o*.575;Ei(e,[s,i,1.144],[s,i,3.371+Ue.reach],.358,_.steel,.362)}Ei(e,[Ue.shaft-.575,i,3.371+Ue.reach],[Ue.shaft+.575,i,3.371+Ue.reach],.358,_.steel,.371),e.box(Ue.shaft,i-.015,2.396+Ue.reach*.5,1.16,.043,2.229+Ue.reach,_.panel);for(let o of[-1,1])for(let s of[-1.546,-.627,.372,.868]){let n=o*3.087,l=t(n,s),u=Math.min(l-.281,i-.723);e.box(n,(u+i-.182)/2,s,.27,i-.152-u,.284,_.grey),e.beam([n,u+.106,s],[o*3.716,i-.087,s],.083,_.steel)}for(let o=-5;o<=6;o++){let s=o*.56;s>1.12&&s<2.4||(e.box(s,i-.287,1.086,.164,.496,.356,_.silver),e.beam([s,i-.61,.956],[s,i-.14,1.24],.091,_.graphite))}for(let o=0;o<4;o++)e.line([-3.271,i+.006,o*.582-1.317],[3.26,i+.006,o*.582-1.317],_.silver);e.box(-1.093,i-.154,1.329,.942,.093,.051,_.yellow);for(let o=0;o<5;o++)e.box(-1.438+o*.134,i-.154,1.362,.042,.092,.023,_.coal,0,0,-.277)}function t5(e){let t=Ue.deck,i=.253;e.box(.653,t+.573,-.591,1.167,1.146,1.202,_.white),e.box(.653,t+1.191,-.591,1.229,.121,1.309,_.zinc),gr(e,.683,t+.727,.043,.548,.258,7),e.box(2.125,t+.133,-.752,2.676,.266,1.985,_.steel),e.box(2.125,t+.841,-.752,2.592,1.472,1.919,_.panel),e.box(2.125,t+1.573,-.752,2.685,.083,2.032,_.silver),e.box(2.125,t+1.638,-.752,2.723,.066,2.074,_.snow),e.box(2.125,t+1.682,-.752,2.463,.029,1.822,_.zinc);for(let a=0;a<38;a++){let o=.896+a*.066;e.box(o,t+.821,i-.032,.023,1.388,.042,a%5?_.fog:_.zinc)}for(let a=0;a<26;a++){let o=-1.666+a*.072;for(let s of[-1,1])e.box(2.125+s*1.304,t+.816,o,.048,1.378,.02,_.fog)}for(let[a,o]of[[1.386,.539],[2.104,.652],[2.907,.619]])e.box(a,t+1.101,i,o+.057,.454,.061,_.steel),e.box(a,t+1.101,i+.046,o,.355,.035,_.window),e.box(a,t+1.315,i+.084,o+.094,.048,.147,_.fog),e.box(a,t+1.101,i+.074,.031,.391,.044,_.zinc);e.box(2.876,t+.435,i+.038,.489,.869,.047,_.graphite),e.box(2.876,t+.411,i+.079,.397,.821,.056,_.yellow),e.box(2.876,t+.656,i+.121,.274,.132,.015,_.window),e.box(3.011,t+.347,i+.14,.031,.129,.064,_.graphite),e.box(2.876,t+.027,i+.266,.554,.076,.391,_.zinc),gr(e,1.432,t+.312,i+.041,.836,.408,12,_.zinc),gr(e,2.225,t+.333,i+.041,.349,.425,5,_.zinc),e.frame(3.435,t,-.765,0,Sl/2,0,()=>{e.box(0,1.017,0,1.136,.547,.088,_.zinc);for(let a=-1;a<=1;a++)e.box(a*.327,1.024,.071,.247,.417,.051,_.window);e.box(.586,.311,.083,.279,.517,.199,_.grey),gr(e,-.211,.414,.032,.561,.277,8,_.silver)});for(let a of[-1,1]){let o=1.043+.11*a;e.column(o,t+1.034,.384,.021,2.033,_.steel,8);for(let s of[.194,1.387])e.box(o,t+s,.31,.042,.059,.156,_.steel)}for(let a=0;a<14;a++)e.box(1.043,t+.135+.143*a,.391,.235,.02,.022,_.grey);let r=ar(2.125,t+1.684,-.75,2.516,1.851);for(let a=0;a<4;a++)Ei(e,r[a],r[(a+1)%4],.256,_.steel,.368);e.box(2.534,t+1.836,-1.189,.509,.291,.465,_.silver),gr(e,2.534,t+1.84,-.956,.419,.186,7,_.graphite);for(let a of[1.242,1.343])e.box(a,t+1.796,-1.26,.093,.203,.418,_.white);return qM(e,Ue.dome,t,Ue.depth)}function y1(e,t,i,r,a,o){let s=new Ot;e.column(t,i+.092,r,.123,.184,_.graphite,12),e.column(t,i+.226,r,.086,.146,_.yellow,12),e.column(t,i+a*.484,r,.039,a*.967,_.steel,12,.69),e.column(t,i+a-.132,r,.077,.183,_.zinc,12),s.column(0,0,0,.049,.126,_.steel,10);for(let l=0;l<3;l++)s.frame(0,0,0,0,l*jt/3,0,()=>{s.box(o*.523,0,0,o,.021,.021,_.graphite),s.column(o,0,0,o*.273,o*.3,_.graphite,12,.562,Sl/2),s.column(o,0,-o*.151,o*.216,.016,_.steel,12,1,Sl/2)});let n=s.finish({cast:!1});return n.position.set(t,i+a,r),n}function i5(e){let t=Ue.deck,i=y1(e,1.705,t+1.685,-.809,1.393,.347),r=y1(e,-3.039,t,.238,1.744,.259);for(let[a,o,s,n]of[[3.036,t+1.68,-.682,1.486],[-3.221,t,-.722,1.972],[3.274,t+1.68,-1.514,1.056]]){e.column(a,o+.206,s,.082,.421,_.silver,10),e.column(a,o+n*.49,s,.026,n*.984,_.steel,8),e.column(a,o+n,s,.043,.123,_.yellow,8),e.column(a,o+n+.163,s,.017,.273,_.ink,8);for(let l of[-1,1])e.beam([a,o+n*.422,s],[a-.131*l,o,s+.138],.021,_.zinc)}for(let a of[-1.261,-.291])e.box(-2.65,t+.298,a,.523,.627,.407,_.fog),gr(e,-2.65,t+.35,a+.219,.407,.278,6,_.steel),e.box(-2.65,t+.601,a,.574,.082,.469,_.zinc);return{west:r,high:i}}function r5(e,t){let i=(e+(t?3.603:5.828))%24,r=it(i,8.63)-it(i-12.06,8.63),a=t?-5.354:Ue.west-3.24,o=-1.181,s=it(i-8.882,3.036)-it(i-17.94,3.304);return{center:a+(o-a)*r,lift:s}}function a5(e,t=!1){let i=new zt,r=new Ot;e5(r,e),QM(r,e,t),JM(r);let a=$M(r),o=t5(r),{high:s,west:n}=i5(r),l=v1(_1,c=>[c,Ue.rail,Ue.line]),u=OM(r,e);t||(ZM(r),sc(l.group,[{x:Ue.west,z:Ue.line,dx:-1,dz:0}]));let h=r.finish({ink:.61});return h.add(u),i.add(h,a,o.ring,s,n,l.group),{group:i,structure:h,tower:u,elevator:a,roof:o,high:s,west:n,coach:l,anchors:[[Ue.portal+Ue.span*.5,Ue.rail+1.178,3.423+Ue.reach],[Ue.dome,Ue.deck+3.217,Ue.depth],[Ue.shaft,Ue.deck-1.472,3.497+Ue.reach]],update(c,d){s.rotation.y=c*1.873+.328*x1(.639*c),n.rotation.y=c*1.092-.253*x1(.91*c),o.move(c,d);let f=r5(c,t);return a.position.y=Ue.rail+.792+f.lift*(Ue.deck-Ue.rail-1.589),l.move(f.center)}}}var M1=class Ep extends Di{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=i.color!==void 0?new ct(i.color):new ct(8355711),o=i.textureWidth||512,s=i.textureHeight||512,n=i.clipBias||0,l=i.shader||Ep.ReflectorShader,u=i.multisample!==void 0?i.multisample:4,h=new la,c=new O,d=new O,f=new O,g=new ft,v=new O(0,0,-1),m=new Ft,p=new O,x=new O,b=new Ft,y=new ft,w=new ur(o,s,{samples:u,type:lr}),A=new Tr({name:l.name!==void 0?l.name:"unspecified",uniforms:yh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=w.texture,A.uniforms.color.value=a,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(M,E,R){let N=this.getReflectionCamera(R);if(d.setFromMatrixPosition(r.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),g.extractRotation(r.matrixWorld),c.set(0,0,1),c.applyMatrix4(g),p.subVectors(d,f),p.dot(c)>0&&this.forceUpdate===!1)return;p.reflect(c).negate(),p.add(d),g.extractRotation(R.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(d,v),x.reflect(c).negate(),x.add(d),N.position.copy(p),N.up.set(0,1,0),N.up.applyMatrix4(g),N.up.reflect(c),N.lookAt(x),N.far=R.far,N.updateMatrixWorld(),N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrix.elements[8]*=-1,N.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(N.projectionMatrix),y.multiply(N.matrixWorldInverse),y.multiply(r.matrixWorld),h.setFromNormalAndCoplanarPoint(c,d),h.applyMatrix4(N.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let P=N.projectionMatrix;N.isOrthographicCamera?(b.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],b.z=-R.far,b.w=1):(b.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],b.z=-1,b.w=(1+P.elements[10])/P.elements[14]),m.multiplyScalar(2/m.dot(b)),P.elements[2]=m.x,P.elements[6]=m.y,N.isOrthographicCamera?(P.elements[10]=m.z-n,P.elements[14]=m.w-1):(P.elements[10]=m.z+1-n,P.elements[14]=m.w),r.visible=!1;let I=M.getRenderTarget(),z=M.xr.enabled,D=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(w),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(E,N),M.xr.enabled=z,M.shadowMap.autoUpdate=D,M.setRenderTarget(I);let B=R.viewport;B!==void 0&&M.state.viewport(B),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this.getReflectionCamera=function(M){let E=this._reflectionCameras.get(M);return E===void 0&&(E=M.clone(),this._reflectionCameras.set(M,E)),E}}};M1.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var o5={name:"Tide",uniforms:yh.merge([Le.lights,{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},time:{value:0},feet:{value:new O(...tt.main,tt.line)}}]),vertexShader:`
    #include <common>
    #include <shadowmap_pars_vertex>
    uniform mat4 textureMatrix;
    varying vec4 glass;
    varying vec3 bank;
    varying vec2 tide;
    void main(){
      vec4 worldPosition=modelMatrix*vec4(position,1.);
      vec4 mvPosition=viewMatrix*worldPosition;
      vec3 transformedNormal=normalMatrix*normal;
      #include <shadowmap_vertex>
      gl_Position=projectionMatrix*mvPosition;
      glass=textureMatrix*vec4(position,1.);
      bank=worldPosition.xyz;
      tide=vec2(position.x,-position.y);
    }
  `,fragmentShader:`
    #include <common>
    #include <packing>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform vec3 feet;
    varying vec4 glass;
    varying vec3 bank;
    varying vec2 tide;
    float waterSeed(vec2 p){
      vec3 v=fract(p.xyx*vec3(.11369,.13787,.15991));
      v+=dot(v,v.yzx+19.19);
      return fract((v.x+v.y)*v.z);
    }
    float ripple(vec2 p){
      vec2 q=floor(p),t=fract(p);
      t=t*t*(3.-2.*t);
      return mix(mix(waterSeed(q),waterSeed(q+vec2(1.,0.)),t.x),
        mix(waterSeed(q+vec2(0.,1.)),waterSeed(q+1.),t.x),t.y);
    }
    void main(){
      vec3 view=normalize(cameraPosition-bank);
      float near=1.-smoothstep(31.,55.,length(cameraPosition-bank));
      vec2 p=mat2(.817,.575,-.575,.817)*tide;
      float swell=ripple(p*vec2(.463,.76)+vec2(0.,time*.25));
      float a=ripple(p*vec2(2.66,11.64)+vec2(time*.36,-time*.59)+swell);
      float b=ripple(p*vec2(6.66,22.6)+vec2(time*.61,time*.88)-swell*.21);
      float peak=a*.626+b*.374;
      float fresnel=pow(1.-clamp(abs(view.y),0.,1.),2.);
      float atmosphere=smoothstep(.24,.83,swell)*.471+peak*.414;
      vec3 ink=mix(vec3(.392,.443,.487),vec3(.664,.702,.719),atmosphere);
      ink+=vec3(.189,.19,.198)*smoothstep(.235,.816,fresnel);
      vec2 q=glass.xy/glass.w+(vec2(a,b)-.5)*vec2(.007,.012)*(.55+.45*near);
      vec4 reflection=texture2D(tDiffuse,q);
      float mirrored=reflection.a;
      vec3 tint=reflection.rgb/max(.02,mirrored);
      ink=mix(ink,tint*vec3(.749,.79,.832),mirrored*(.499+.264*fresnel));
      float sheen=smoothstep(.694,.926,peak)*(.14+.286*swell);
      // \u6D41\u6C34\u9047\u5230\u516B\u89D2\u627F\u53F0\u5206\u5F00\u3002\u8FB9\u7F18\u4E00\u5708\u6E7F\u75D5\uFF0C\u5916\u9762\u53EA\u6709\u6CE2\u5CF0\u63A5\u8FD1\u65F6\u624D\u51FA\u73B0\u65AD\u7EBF\u3002
      vec2 offset=vec2(min(abs(tide.x-feet.x),abs(tide.x-feet.y)),tide.y-feet.z);
      vec2 qf=abs(offset)-vec2(.777,1.7885);
      float d=max(max(qf.x,qf.y),.7071*(qf.x+qf.y+.222));
      float foam=sin(54.*d+5.*b+1.6*a-time*2.4);
      float approach=1.-smoothstep(.076,.407+peak*.26,d);
      float trail=approach*smoothstep(.53,.915,foam)*smoothstep(.34,.79,peak);
      ink*=.694+.306*smoothstep(.01,.146,d);
      ink+=vec3(.474,.51,.532)*(trail*.758+.61*(1.-smoothstep(.0,.048,d))*(.467+peak));
      float shadow=getShadowMask();
      ink=(ink+vec3(.46,.576,.671)*sheen)*(.636+.364*shadow);
      gl_FragColor=vec4(ink,1.);
      #include <colorspace_fragment>
    }
  `};function s5(e){let t=Qo[1],i=ar(t.x,0,t.z,t.w-.266,t.d-.286,t.c),r=e?new cg(new Co(i.map(([o,,s])=>new Se(o,-s)))):new Po(374,374),a=new M1(r,{color:6915466,textureWidth:e?512:880,textureHeight:e?416:516,clipBias:16e-5,multisample:0,shader:o5});return a.getRenderTarget().texture.type=Ii,a.rotation.x=-Math.PI/2,a.position.y=tt.water,a.material.lights=!0,a.receiveShadow=!0,a.name="bay",{model:a,move:o=>{a.material.uniforms.time.value=o}}}var S1=Math.PI,bc=tt.size*1.504;function n5(e){let[t,i]=e?tt.cut:tt.portals,r=[],a=[[t,Math.min(tt.west,i),.214],[Math.max(t,tt.west),Math.min(tt.east,i),1.144],[Math.max(tt.east,t),Math.min(tt.back,i),.131],[Math.max(t,tt.back),i,1.29]];for(let[o,s,n]of a){if(o>=s)continue;let l=Math.ceil((s-o)/n);for(let u=0;u<l;u++)r.push(o+(s-o)*u/l)}return r.push(i),r}function l5(e,t){let i=n5(t),r=i[0],a=i.at(-1),o=(n,l,u,h,c,d=c)=>{let f=v=>[kt(v,l-h,n-u*.5),kt(v,l,n-u*.5),kt(v,l,n+u*.5),kt(v,l-h,n+u*.5)],g=f(r);e.face(g,d,!0);for(let v=1;v<i.length;v++){let m=f(i[v]);for(let p=0;p<4;p++){let x=(p+1)%4;e.face([g[p],g[x],m[x],m[p]],p===1||p===3?c:d)}g=m}e.face(g,d)};o(0,-.238,1.408,.295,_.silver,_.chalk),o(0,-.517,1.471,.073,_.grey,_.zinc),o(0,-.165,2.102,.149,_.panel,_.snow),o(0,-.075,1.041,.091,_.graphite),o(-.437,.079,.056,.063,_.zinc,_.ink),o(-.437,.083,.032,.012,_.yellow);let s=(a-r)/Math.ceil((a-r)/.188);for(let n=r+s/2;n<a;n+=s)e.box(...kt(n,-.069),.066,.044,.726,_.zinc,0,da(n));for(let n of[-1,1]){o(n*Sc(tt.size),0,.047,.062,_.silver,_.steel),o(n*.523,-.069,.078,.11,_.white),o(n*.967,-.096,.129,.074,_.zinc),o(n*1.039,-.241,.051,.047,_.grey,_.steel),o(n*1.049,-.159,.04,.051,_.white);let l=Math.ceil((a-r)/.389);for(let u=0;u<=l;u++){let h=r+u*(a-r)/l,c=r+(u+1)*(a-r)/l;e.box(...kt(h,-.01,n*.839),.023,.344,.024,_.graphite,0,da(h)),u<l&&(e.beam(kt(h,.15,n*.839),kt(c,.15,n*.839),.022,_.ochre),e.line(kt(h,.044,n*.839),kt(c,.044,n*.839),_.grey),u%2===0&&(e.beam(kt(h,-.493,n*.684),kt(h,-.317,n*.938),.056,_.silver),e.line(kt(h,-.299,n*1.056),kt(h,-.17,n*1.056),_.steel)),u%3===0&&e.line(kt(h,-.321,n*.712),kt(h,-.505,n*.712),_.grey))}}for(let n of[-1,1]){let l=n<0?r:a;t&&(e.box(...kt(l,-.392),.083,.587,2.1,_.grey,0,da(l)),e.box(...kt(l+n*.057,-.232),.056,.094,2.056,_.yellow,0,da(l)))}}function u5(e,t,i,r){let a=tt.water-tt.deck,o=(n,l,u)=>ar(0,n,0,l,u,Math.min(.222,l*.17)),s=-Math.max(tt.deck-t+.116,1.032);if(s<a+.11){e.solid(o(a-.265,i,r),o(a+.146,i,r),_.steel,_.graphite),e.solid(o(a+.122,i,r),o(a+.381,i-.058,r-.068),_.silver,_.grey),e.solid(o(a+.328,i-.052,r-.062),o(a+.389,i-.052,r-.062),_.silver,_.fog);for(let n of[-1,1])if(e.box(0,a+.289,n*(r*.5-.032),i*.412,.056,.029,_.yellow),r>2.2)for(let l=0;l<6;l++)e.box(.426*n,a+.048+.052*l,n*(r*.5-(l<2?0:.034)),l%3===0?.105:.057,.016,.027,_.ink)}return Math.max(a+.306,s)}function h5(e,t,i){let[r,a,o]=kt(t);e.frame(r,a,o,0,da(t),0,()=>{let s=i(r,o),n=tt.water-tt.deck,l=Math.min(-2.652,u5(e,s,1.278,1.765)),u=(f,g,v,m=.102)=>ar(0,f,0,g,v,m),h=[_.zinc,_.fog,_.chalk,_.fog,_.silver,_.chalk,_.panel,_.fog];e.solid(u(Math.min(s-a-.224,l-.116),1.167,1.621),u(l+.103,1.137,1.542),_.fog,_.grey);let c=l+.524;e.solid(u(l-.031,1.055,1.467),u(c,.838,1.315),_.fog,h),e.solid(u(c-.043,.838,1.315),u(-1.628,.701,1.134),_.white,h);for(let f of[-1,1])e.box(0,(c-1.65)*.5,f*.605,.127,-1.599-c,.102,_.silver),e.beam([f*.404,c,.18],[f*.347,-1.547,.17],.034,_.silver),e.beam([f*.404,c,-.18],[f*.347,-1.547,-.17],.034,_.silver),e.box(0,-1.619,.579*f,.098,.434,.062,_.white),e.box(0,c-.036,.662*f,.167,.068,.042,_.yellow);let d;for(let f=0;f<=6;f++){let g=f/6,v=g**2.67,m=u(-1.671+.819*g,.7+.877*v,1.135+.74*v,.086+.046*v);if(d)for(let p=0;p<8;p++)e.face([d[p],d[(p+1)%8],m[(p+1)%8],m[p]],h[p]);d=m}e.solid(u(-.853,1.583,1.873,.131),u(-.696,1.562,1.842,.088),_.chalk,_.zinc);for(let f of[-1,1])if(e.box(0,-.65,f*.498,1.007,.139,.366,_.graphite),e.box(0,-.769,f*.923,.41,.078,.043,_.ochre),s-a<=n+.104){let g=n+.224;e.box(f*.637,g,0,.034,.143,.34,_.ink),e.box(f*.661,g,0,.022,.087,.129,_.yellow)}})}function c5(e,t,i,r){let[a,o,s]=kt(i),n=da(i)+(r>0?0:S1);t.frame(a,o,s,0,n,0,()=>{let l=tt.tunnel,u=l/2;t.box(l,.596,0,.105,2.902,2.347,66053),t.box(u,1.791,0,l+.631,.092,2.313,856085),t.box(u,-.756,0,l+.341,.262,2.261,1316895),t.box(u,-.324,0,l,.555,1.134,1120030),t.beam([0,bc+.0095,0],[l,bc+.0095,0],.019,2172459);for(let h=1;h<=6;h++)t.box(1.273*h,bc+.172,0,.057,.311,.041,_.steel);for(let h of[-1,1]){t.box(u,.617,h*1.064,l+.323,2.807,.149,1251099),t.box(u,-.033,h*Sc(tt.size),l,.066,.046,_.steel),t.box(u,-.263,h*.79,l,.352,.471,_.graphite);for(let c=1;c<29;c++)t.box(c*.291,-.069,h*.291,.068,.042,.568,_.zinc)}}),e.frame(a,o,s,0,n,0,()=>{for(let l of[-1,1]){e.box(.627,.356,l*1.193,1.819,3.328,.348,_.zinc);for(let u=0;u<6;u++){let h=-.137+1.264*u;e.box(h,1.557,l*.994,.109,.06,.079,_.graphite),e.box(h,1.552,l*.952,.083,.038,.013,u?16768135:_.lemon)}e.box(-.282,.207,l*1.198,.097,3.267,.361,_.fog),e.box(-.329,.428,l*1.202,.064,.887,.157,_.yellow),e.box(-.339,.329,l*1.207,.078,.185,.169,_.graphite)}e.box(.591,2.13,0,1.906,.587,2.739,_.zinc),e.box(-.357,2.341,0,.147,.127,2.881,_.snow),e.box(-.367,2.069,0,.146,.257,.81,_.ink),e.box(-.451,2.069,0,.044,.087,.714,_.yellow)})}function d5(){let e=new Ot;e.column(0,.015,0,.203,.207,_.ink,18,.84),e.column(0,.097,0,.194,.144,_.yellow,18,.814),e.column(0,.182,0,.151,.058,_.fog,18),e.column(0,.228,0,.104,.076,_.steel,12),e.column(0,.381,0,.03,.341,_.silver,10),e.column(0,.541,0,.08,.061,_.yellow,12),e.column(0,.602,0,.054,.083,_.ink,12),e.column(0,.662,0,.041,.045,_.white,10);for(let i=0;i<4;i++)e.frame(0,0,0,0,i*S1/2,0,()=>{e.beam([.094,.247,0],[.053,.548,0],.019,_.yellow),e.box(.109,.178,0,.019,.066,.048,_.yellow)});let t=e.finish();return(i,r,a)=>{let o=t.clone();return o.position.set(i,tt.water,r),{unit:o,update:s=>{let n=s*1.728+a,l=s*.893-a;o.position.y=tt.water+.033*Math.sin(n)+.012*Math.cos(l),o.rotation.set(.094*Math.cos(n+.703),0,.142*Math.sin(l))}}}}function f5(e,t){if(t)return-2.718+10.19*Math.sin(.287*e+.579);let[i,r]=tt.portals,a=i-tt.tail,o=r+tt.tail-a;return(e*2.792+3.123-a)%o+a}function p5(e,t=!1){let i=new zt,r=new Ot;l5(r,t);for(let c of G4(t))h5(r,c,e);let a=v1(tt.size,kt),o=new Ot;if(t){let c=tt.cut[1];r.frame(...kt(c),0,da(c),0,()=>{r.box(-.201,.503,0,.066,2.379,2.087,_.graphite);for(let d of[-1,1])r.box(-.174,.48,1.159*d,.327,2.968,.254,_.fog),r.box(-.367,.684,1.113*d,.07,.653,.116,_.yellow);r.box(-.177,1.889,0,.352,.346,2.713,_.chalk)})}else for(let{station:c,side:d}of Na)c5(r,o,c,d);let s=r.finish({ink:.771}),n=AM(e,t);if(s.add(n.group),!t){let c=o.finish();sc(c,Na),sc(a.group,Na),s.add(c)}let l=s5(t),u=d5(),h=tt.buoys.map(c=>u(...c));for(let c of h)i.add(c.unit);return i.add(s,l.model,a.group),{group:i,structure:s,train:a,floats:h,town:n,anchors:[kt(tt.main[0],-.678,.88),[.327,17.4,-15.649],kt(tt.east,-.881,.677)],update(c,d){n.move(c),l.move(c);for(let f of h)f.update(c);return a.move(f5(c,t))}}}var bl=3.704,ei=1.337,wc=.219,Ec=(e,t,i)=>[e*Math.sin(i),t,e*Math.cos(i)];function m5(e){let t=(ei-.163)/10,i=1.213,r=.813;for(let a=0;a<10;a++){let o=i+(a+.5)*.135,s=ei-t*a;e.box(o,s-.028,r,.159,.054,.532,_.silver),e.box(o+.058,s-.012,r,.029,.026,.542,_.yellow),e.line([o-.027,s+.002,r-.238],[o-.027,s+.002,r+.238],_.grey)}for(let a of[-1,1]){let o=r+a*.285,s=(n,l)=>[i+n*.135,ei-n*t+l,o];e.beam(s(-.086,-.056),s(10.47,-.056),.091,_.zinc,.078);for(let n of[0,3,6,9,10])e.beam(s(n,-.072),s(n,.501),.028,_.yellow);e.beam(s(0,.505),s(10,.505),.031,_.yellow),e.beam(s(0,.281),s(10,.281),.022,_.ochre),e.beam(s(-.379,.498),s(0,.505),.031,_.yellow),e.column(i+1.35,.166,o,.052,.152,_.grey,10)}e.box(2.103,.026,r,1.413,.239,.984,_.fog),e.box(2.547,.128,r,.544,.081,.801,_.zinc)}function b1(e=!1,t=!0){let i=new Ot;i.column(0,-.031,0,1.842,.421,_.silver,t?56:24),i.column(0,.148,0,1.857,.177,_.chalk,t?56:24),i.column(0,.266,0,1.368,.107,_.graphite,32),i.column(0,.669,0,1.19,.734,_.chalk,32,.917),i.column(0,1.043,0,1.192,.084,_.grey,32),i.column(0,1.147,0,1.237,.166,_.silver,36);let r=ar(0,ei-.119,0,2.814,2.831,.213);if(i.solid(r,r.map(([a,,o])=>[a,ei,o]),_.white,_.silver),i.column(0,ei+.018,0,.984,.128,_.ink,36),i.column(0,ei+.121,0,1.048,.104,_.grey,36),i.column(0,ei+.166,0,1.019,.087,_.chalk,36),i.column(0,ei+.291,0,.937,wc,_.zinc,36),i.column(0,ei+.344,0,.952,.053,_.graphite,36),i.box(0,.679,1.16,.952,.66,.122,_.fog),i.box(0,.392,1.239,.951,.062,.041,_.yellow),e?xl(i,"03",0,.742,1.227,.392,_.graphite):i.box(0,.756,1.234,.487,.127,.067,_.zinc),i.box(-1.178,.543,.566,.512,.642,.652,_.silver),i.box(-1.177,.863,.562,.57,.054,.693,_.chalk),i.box(-1.146,.548,.898,.353,.455,.05,_.fog),t){gr(i,-1.136,.634,.933,.317,.174,7,_.zinc),i.box(-1.004,.431,.931,.034,.086,.039,_.ink),i.box(-1.257,.46,.929,.086,.056,.041,_.yellow);for(let a=0;a<3;a++){let o=-.891+a*.091;i.column(o,.699,.974,.031,.923,_.steel,8),i.box(o,.718,.876,.044,.122,.197,_.silver)}for(let a=0;a<32;a++){let o=a*jt/32;i.column(...Ec(1.58,.255,o),.043,.046,_.steel,6),i.box(...Ec(1.844,.063,o),.032,.191,.024,a%8===0?_.yellow:_.grey,0,o),i.box(...Ec(1.042,ei+.102,o),.048,.092,.026,a%4?_.silver:_.ochre,0,o)}for(let a of[-1,1])Ei(i,[-1.153,ei,a*1.39],[1.149,ei,a*1.39],.358,_.grey,.388),i.beam([a*1.223,.368,0],[a*1.35,ei-.118,0],.095,_.zinc);Ei(i,[-1.38,ei,-1.171],[-1.38,ei,1.17],.358,_.grey,.393),e?(Ei(i,[1.38,ei,-1.171],[1.38,ei,-.773],.358,_.grey,.387),Ei(i,[1.38,ei,-.236],[1.38,ei,.427],.358,_.grey,.387)):Ei(i,[1.38,ei,-1.171],[1.38,ei,.427],.358,_.grey,.387),m5(i)}else i.beam([1.207,ei,.81],[2.614,.06,.81],.166,_.ochre,.504),i.box(2.459,.033,.81,.528,.124,.781,_.silver);return i.finish({ink:.63})}var w1=1.607,E1=.15,T1=w1*Math.sin(.395),A1=bl-w1*Math.cos(.395),g5=e=>-1.4545*e/E1;function v5(){let e=new Ot;for(let i of[-1,1])e.column(0,0,i*.651,E1,.099,_.ink,28,1,Math.PI/2),e.column(0,0,i*.701,.121,.022,_.silver,24,1,Math.PI/2),e.box(.081,0,i*.714,.075,.042,.009,_.yellow),e.column(0,0,i*.717,.045,.022,_.graphite,10,1,Math.PI/2);let t=e.finish();return t.position.set(T1,A1,0),t}function C1(e=!0){let t=new Ot,i=bl;t.column(0,1.597,0,.922,.152,_.steel,36),t.column(0,1.677,0,1.178,.109,_.fog,36),t.box(.089,1.818,0,2.323,.212,2.19,_.fog),t.box(0,1.737,0,2.241,.051,2.232,_.grey),t.box(.681,2.099,0,.684,.42,1.069,_.zinc),t.box(.681,2.329,0,.689,.073,1.113,_.white);for(let r of[-1,1]){let a=r*1.028;if(t.box(.147,1.908,a,2.526,.241,.276,_.chalk),t.beam([-1.018,1.899,a],[-.095,i-.086,a],.333,_.fog,.274),t.beam([1.318,1.886,a],[.127,i-.083,a],.351,_.chalk,.282),t.beam([1.214,1.839,a],[.012,i-.196,a],.342,_.silver,.188),t.box(.356,2.519,a,.139,1.24,.143,_.grey),t.box(.071,i-.38,a,.728,.269,.33,_.white),t.column(0,i,a,.466,.379,_.silver,36,1,Math.PI/2),t.column(0,i,1.246*r,.414,.127,_.chalk,36,1,Math.PI/2),t.column(0,i,1.319*r,.344,.068,_.fog,36,1,Math.PI/2),t.column(0,i,1.361*r,.13,.038,_.silver,24,1,Math.PI/2),!e)continue;t.column(T1,A1,r*.557,.067,.192,_.steel,16,1,Math.PI/2);for(let s=0;s<12;s++){let n=s*jt/12;t.column(Math.cos(n)*.294,i+.294*Math.sin(n),r*1.362,.024,.035,_.grey,6,1,Math.PI/2)}for(let s=0;s<6;s++){let n=(s+.5)/6;t.box(1.333-1.218*n,1.896+1.736*n,r*1.172,.083,.042,.03,s===1?_.yellow:_.zinc,0,0,.525)}let o=[[.198,i-.074,1.234*r],[.482,i-.307,1.246*r],[.672,i-.85,1.238*r],[1.076,2.22,1.221*r],[1.163,1.887,1.157*r]];t.path(o,_.steel,.033),t.path(o.map(([s,n,l])=>[s+.073,n,l]),_.grey,.024),t.box(1.063,1.881,1.191*r,.478,.149,.052,_.yellow),t.box(1.175,1.881,1.223*r,.105,.083,.029,_.ink)}return t.finish()}var _5=3.538,Zr=3.121,Jr=1.127,Tc=(e,t,i)=>[e*Math.cos(i),t,e*Math.sin(i)],si=(e,t,i=0)=>{let r=_5*e;return Tc(r,r*r/(4*Zr)+i,t)};function x5(e,t){let i=t?72:36,r=t?12:7,a=[14804196,15132903,15592936,15724778,15132640,15264231],o=s=>.095+.905*s/r;for(let s=0;s<i;s++){let n=s*jt/i,l=(s+1)*jt/i;for(let f=0;f<r;f++){let g=o(f),v=o(f+1),m=a[(Math.floor(s/(f<5?4:2))+Math.floor(f/2)*5)%a.length];if(e.face([si(g,n),si(g,l),si(v,l),si(v,n)],f===0?_.silver:m),!t)continue;let p=f<5?6:f<9?4:2;s%p===0&&e.line(si(g,n,.005),si(v,n,.005),f%5?_.silver:_.grey),f%2===1&&e.line(si(g,n,.007),si(g,l,.007),_.zinc)}let u=si(1,n),h=si(1,l),c=si(1,n,-.079),d=si(1,l,-.079);e.face([u,h,d,c],_.grey),t&&(e.beam(u,h,.041,_.white),e.beam(c,d,.049,s%18<4?_.yellow:_.graphite),s%6===1&&e.box(...c,.071,.092,.079,_.zinc))}e.column(0,-.008,0,.365,.111,_.ink,32),e.column(0,.096,0,.193,.201,_.steel,24,.854),e.column(0,.224,0,.173,.094,_.silver,24,.783),e.column(0,.308,0,.135,.125,_.chalk,24),e.column(0,.389,0,.098,.067,_.ink,16)}function y5(e,t){let i=t?18:9,r=t?4:2,a=(o,s)=>si(o,s,-.809+.604*o);for(let o=0;o<i;o++){let s=o*jt/i,n=(o+1)*jt/i;for(let l=0;l<r;l++){let u=.203+.797*l/r,h=.203+.797*(l+1)/r,c=si(u,s,-.043),d=si(h,s,-.043),f=a(u,s),g=a(h,s);e.beam(c,d,.065,_.silver),e.beam(f,g,.056,_.steel),e.beam(f,c,.052,_.grey),e.beam(f,a(u,n),.057,_.zinc),e.beam(l%2?c:f,l%2?g:d,.036,_.zinc),t&&(e.beam(g,a(u,n),.026,_.grey),e.beam(f,si(u,n),.03,_.silver))}e.beam(si(1,s,-.061),a(1,s),.054,_.grey),e.beam(a(1,s),a(1,n),.039,_.zinc)}if(e.column(0,-.316,0,.778,.679,_.zinc,36,1.067),e.column(0,-.58,0,.839,.085,_.graphite,36),e.column(0,-.698,0,.696,.166,_.fog,24),e.box(0,-Jr+.091,0,.984,.627,1.219,_.steel),e.column(0,-Jr,0,.311,2.141,_.graphite,32,1,Math.PI/2),e.box(.793,-Jr-.103,0,.662,.557,1.018,_.fog,0,0,.095),!!t){for(let o=0;o<6;o++)e.box(.614+.084*o,-Jr-.104,.515,.039,.39,.035,_.zinc,0,0,.095);for(let o of[-1,1]){e.beam([1.133,-Jr-.074,o*.431],a(.572,o*.234),.143,_.grey),e.box(1.029,-Jr-.177,o*.52,.092,.251,.042,_.yellow);let s=l=>[1.41*Math.sin(l),-Jr-1.41*Math.cos(l),o*.651],n=2.034/36;for(let l=0;l<36;l++){let u=-.906+l*n;e.box(...s(u+n/2),.083,.089,.078,l%6===0?_.grey:_.steel,0,0,u+n/2),l%6===0&&e.beam(s(u),[0,-Jr,o*.646],.063,_.silver)}e.beam(s(1.128),[0,-Jr,o*.646],.064,_.zinc)}}}function M5(e,t){for(let i=0;i<3;i++){let r=i*jt/3+.258,a=Tc(.148,Zr+.036,r),o=si(.837,r-.054),s=si(.837,r+.054);if(e.beam(o,s,.072,_.grey),e.beam(o,a,.044,_.silver),e.beam(s,a,.046,_.zinc),!!t){for(let n=0;n<5;n++){let l=n%2?o:s,u=n%2?s:o,h=(c,d)=>c.map((f,g)=>f+(a[g]-f)*d);e.beam(h(l,n*.179),h(u,(n+1)*.179),.022,_.grey)}e.line(si(.906,r+.235),a,_.steel),e.line(si(.906,r-.235),a,_.steel);for(let n of[o,s])e.column(...n,.055,.129,_.graphite,8)}}if(e.column(0,Zr-.177,0,.151,.203,_.ink,14,.844),e.column(0,Zr-.097,0,.213,.071,_.yellow,14),e.column(0,Zr+.026,0,.24,.199,_.silver,14),e.column(0,Zr+.136,0,.255,.061,_.white,14),e.column(0,Zr+.193,0,.129,.088,_.steel,14),t){e.column(0,Zr+.265,0,.042,.144,_.ink,8);for(let i=0;i<6;i++)e.box(...Tc(.215,Zr+.027,i*jt/6),.072,.232,.065,_.zinc);e.box(-.13,Zr-.013,.222,.147,.078,.131,_.graphite)}}function R1(e=!0){let t=new Ot;return x5(t,e),y5(t,e),M5(t,e),t.finish({ink:.468})}function S5(e){let t=new Ot,i=ac(e);function r(a,o,s,n){let l=Math.ceil(a/.267),u=(h,c,d=0)=>{let[f,g,v]=o(h/l*a,c*s);return[f,g+n-d,v]};for(let h=0;h<l;h++){let c=h+1;t.face([u(h,-1),u(c,-1),u(c,1),u(h,1)],15330282);for(let d of[-1,1])t.face([u(h,d),u(c,d),u(c,d,.244),u(h,d,.244)],10200237,d>0),t.face([u(h,d*.406,-.003),u(c,d*.406,-.003),u(c,d*.629,-.003),u(h,d*.629,-.003)],12633799,d<0),t.face([u(h,d*.848,-.002),u(c,d*.848,-.002),u(c,d,-.002),u(h,d,-.002)],11647937,d<0)}for(let h of[0,l])t.face([u(h,-1),u(h,1),u(h,1,.244),u(h,-1,.244)],11773596,h===l)}r(i.length,i.middle,.373,.026),i.links.forEach((a,o)=>r(a.length,(s,n)=>i.live(a,s/a.length,n),.257,o===1?.017:.011));for(let a=1;a<i.length-.63;a+=1.492){let[o,s,n]=i.middle(a,.438);a>i.length-1||o<i.west&&n<=i.near||(t.box(o,s-.017,n,.069,.385,.069,_.chalk),t.box(o,s+.173,n,.071,.043,.071,_.coal),t.box(o,s+.226,n,.072,.064,.072,_.yellow))}return t.finish()}function b5(e,t,i=1){let r=t-e*.102,a=it((r+32)%32-5,3.6)-it((r+32)%32-20,4.4);return{angle:.697+.172*a+.052*Math.sin(r*.284)+(1-i)*.191,tilt:.491-.115*a+.036*Math.sin(r*.346)+(1-i)*.115}}function w5(e,t=!1){let i=new zt,r=R1(),a=R1(!1),o=C1(),s=C1(!1),n=b1(!1,!1),l=v5(),u=Xs(t).map((h,c)=>{let{x:d,z:f,k:g}=h,v=new zt,m=new zt,p=new zt,x=c<2?b1(!c):n.clone(),b=(c<2?r:a).clone(),y=e(d,f);v.position.set(d,y,f),v.scale.setScalar(g),m.position.y=wc,p.position.y=bl,b.position.y=Jr,p.add(b),m.add((c<2?o:s).clone(),p);let w=c<2?l.clone():null;w&&m.add(w);let A=c<2?BM(h,c,e):null;A&&v.add(A,zM(!c)),v.add(x,m),i.add(v);let M=[d,y+(bl+wc)*g,f];return{fixed:v,pan:m,tilt:p,dish:b,axis:M,drive:w,annex:A,base:x}});return i.add(S5(t)),{group:i,units:u,anchors:[u[1].axis,u[0].axis,u[0].fixed.position.toArray()],update(h,c){for(let[d,{pan:f,tilt:g,drive:v}]of u.entries()){let m=b5(d,h,c);f.rotation.y=m.angle,g.rotation.z=m.tilt,v&&(v.rotation.z=g5(m.tilt))}}}}var P1=[{yaw:-.206,up:.073,height:22.811,focus:4.14,depth:32.161},{yaw:.799,up:-.19,height:25.382,focus:6.538,depth:33.732},{yaw:.013,up:.073,height:25.645,focus:4.298,depth:18.315}],Jo={x:.553,y:.338,height:39.36,width:2976,lines:1488},E5=e=>e===1?1:Math.cos(P1[e].up),T5=1.39,A5=[{yaw:.364,up:.282,height:27.45,focus:3.43},{yaw:.18,up:.329,height:48.457,focus:6.014},{yaw:-.335,up:.31,height:26.876,focus:3.238}],C5=[[0,4.2,.37,20.8],[-2.291,7.622,-7.973,38.4],[-2.414,4.1,-3.761,32.24]],pi=160,L1=pi*pi,R5=`
  vec3 atWorld=(modelSpot-volumePos.xyz)*volumePos.w+.5;
  vec3 faceUp=normalize(transformDirectionByInverseViewMatrix(nonPerturbedNormal,viewMatrix));
  vec3 voxel=faceUp/160.;
  vec3 lateral=normalize(cross(faceUp,abs(faceUp.y)>.91?vec3(1.,0.,0.):vec3(0.,1.,0.)))/160.;
  vec3 across=cross(lateral,faceUp);
  float lip=textureLod(shadeField,atWorld+voxel*1.82,1.09).r;
  float niche=textureLod(shadeField,atWorld+voxel*3.76,2.32).r;
  vec3 seat=atWorld+voxel*2.8;
  float bed=textureLod(shadeField,seat+lateral*3.17,2.21).r+
            textureLod(shadeField,seat-lateral*3.17,2.21).r+
            textureLod(shadeField,seat+across*3.17,2.21).r+
            textureLod(shadeField,seat-across*3.17,2.21).r;
  vec3 insetEdge=abs(atWorld-.5);
  float w=1.-smoothstep(.374,.478,max(insetEdge.x,max(insetEdge.y,insetEdge.z)));
  float contactTint=w*min(.749,max(0.,lip-.026)*.658+max(0.,niche-.022)*1.138+max(0.,bed-.253)*.393);
  reflectedLight.indirectDiffuse*=vec3(1.)-vec3(1.071,1.,.925)*contactTint;
  reflectedLight.indirectSpecular*=1.-contactTint*.819;
  reflectedLight.directDiffuse*=1.-contactTint*.448;
  reflectedLight.directSpecular*=1.-contactTint*.193;
`;function P5(e,t,i){let r=new Uint8Array(pi*L1),a=new ft().makeScale(pi*i.w,pi*i.w,pi*i.w);a.setPosition(pi*(.5-i.x*i.w),pi*(.5-i.y*i.w),pi*(.5-i.z*i.w));let o=new ft,s=new O,n=new O,l=new O;function u(d){if(!d.isMesh||!d.material?.isMeshStandardMaterial||d.material.transparent||d.isReflector)return;let f=d.geometry.attributes.position,g=d.geometry.index?.array;o.multiplyMatrices(a,d.matrixWorld);let v=g?.length??f.count;for(let m=0;m<v;m+=3){if(s.fromBufferAttribute(f,g?g[m]:m).applyMatrix4(o),n.fromBufferAttribute(f,g?g[m+1]:m+1).applyMatrix4(o),l.fromBufferAttribute(f,g?g[m+2]:m+2).applyMatrix4(o),Math.max(s.x,n.x,l.x)<0||Math.min(s.x,n.x,l.x)>=pi||Math.max(s.y,n.y,l.y)<0||Math.min(s.y,n.y,l.y)>=pi||Math.max(s.z,n.z,l.z)<0||Math.min(s.z,n.z,l.z)>=pi)continue;n.sub(s),l.sub(s);let p=Math.ceil(1.71*n.length())||1,x=1.71*l.length();for(let b=0;b<=p;b++){let y=b/p,w=s.x+n.x*y,A=s.y+n.y*y,M=s.z+n.z*y,E=Math.ceil((1-y)*x)||1,R=(1-y)/E;for(let N=0;N<=E;N++){let P=N*R,I=Math.floor(w+P*l.x),z=Math.floor(A+P*l.y),D=Math.floor(M+P*l.z);I>=0&&I<pi&&z>=0&&z<pi&&D>=0&&D<pi&&(r[I+z*pi+D*L1]=255)}}}}let h=d=>{t.has(d)||(d.isMesh&&u(d),d.children.forEach(h))};e.updateMatrixWorld(!0),h(e);let c=new Hu(r,pi,pi,pi);return c.format=nn,c.minFilter=Ji,c.magFilter=ti,c.generateMipmaps=!0,c.needsUpdate=!0,c}function L5(e,t,i){let[r,a,o,s]=C5[t],n=new Ft(r,a,o,1/s),l=new Set(t===0?[i.roof.ring,i.high,i.west,i.coach.group,i.elevator]:t===1?[i.train.group,...i.floats.map(c=>c.unit),...i.town.pods.map(c=>c.rig)]:i.units.map(c=>c.pan)),u=P5(e,l,n),h=new Set;return e.traverse(c=>{let d=c.material;if(!d?.isMeshStandardMaterial||h.has(d))return;let f=d.onBeforeCompile,g=d.customProgramCacheKey();h.add(d),d.customProgramCacheKey=()=>g+"-occluded",d.onBeforeCompile=(v,m)=>{f.call(d,v,m),v.uniforms.shadeField={value:u},v.uniforms.volumePos={value:n};let p=`varying vec3 modelSpot;
`;v.vertexShader=p+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
modelSpot=(modelMatrix*vec4(position,1.)).xyz;`),v.fragmentShader=p+`uniform highp sampler3D shadeField;uniform vec4 volumePos;
`+v.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+R5)}}),u}var D5=[a5,p5,w5],N5=`
uniform sampler2D plate;
uniform sampler2D depthPlate;
uniform vec4 printingArea;
uniform vec2 pixel;
uniform float registerShift,weight,trace,drift,optic,horizon;
varying vec2 page;
${aM}
float metric(float d){return 136./(340.-339.6*d);}
float z(vec2 delta){
  float d=texture2D(depthPlate,page+delta*pixel).r;
  if(optic<=0.)return d;
  float range=metric(d)-optic;
  return clamp(.36+.01*range/(1.+.012*max(range,0.)),0.,1.);
}
float contact(float d,float other){
  float h=100.*(d-other);
  return smoothstep(.027,.22,h)*(1.-smoothstep(.24,1.2,h));
}
void main(){
  vec4 film=texture2D(plate,page);
  float center=z(vec2(0.));
  vec2 u=vec2(.94,.34),v=vec2(-.34,.94);
  float reach=mix(.84,1.3,smoothstep(.36,.86,page.y))*registerShift;
  float slip=smoothstep(.84,2.78,registerShift/weight);
  float right=z(u*reach),left=z(-u*(reach+.06+slip*.28));
  float warm=smoothstep(.005,.034,center-left);
  float cold=smoothstep(.005,.034,center-right);
  warm=warm*.48+.26*(smoothstep(.004,.022,center-z(-u*reach-v*.56))+smoothstep(.004,.022,center-z(-u*reach+v*.56)));
  cold=cold*.48+.26*(smoothstep(.004,.022,center-z(u*(reach+.17)-v*.56))+smoothstep(.004,.022,center-z(u*(reach+.17)+v*.56)));
  float ink=max(warm,cold);
  if(film.a<=.01 && ink<=.01)discard;
  vec3 rgb=film.rgb/max(.01,film.a);
  float width=weight*.89;
  float a=z(vec2(width,0)),b=z(vec2(0,width));
  float c=z(vec2(-width,0)),e=z(vec2(0,-width));
  float rough=abs(a+c-2.*center)+abs(b+e-2.*center);
  float detail=smoothstep(.0009,.004,rough);
  // \u6210\u5BF9\u53D6\u6837\u6D88\u6389\u659C\u5761\u81EA\u8EAB\u7684\u6DF1\u5EA6\u68AF\u5EA6\u3002\u843D\u5DEE\u5904\u7684 occlusion \u624D\u662F\u771F\u6B63\u7684\u63A5\u89E6\u6697\u9762\u3002
  float ao=0.;
  for(int i=0;i<3;i++){
    float radius=weight*(2.71+float(i*i)*2.72);
    vec2 axis=i==0?u:i==1?vec2(.071,.997):vec2(.739,.674);
    vec2 d=axis*radius,h=vec2(-d.y,d.x);
    float r=1./(.47+radius*.181);
    vec4 heights=100.*r*(vec4(center)-vec4(z(d),z(-d),z(h),z(-h)));
    vec4 slope=heights+clamp(heights.yxwz,-.097,.0);
    vec4 mass=smoothstep(vec4(.012),vec4(.125),slope)*(1.-smoothstep(vec4(.26),vec4(1.72),heights));
    ao+=dot(mass,vec4(i==0?.119:i==1?.077:.048));
  }
  rgb*=1.-clamp(ao,0.,.55);
  rgb=mix(rgb,vec3(.016,.021,.029),detail*.141);
  float strength=mix(.172,.68,slip)*mix(.78,1.26,step(.936,fract(gl_FragCoord.y*.018)));
  rgb=mix(rgb,vec3(.023,.59,.74),cold*strength);
  rgb=mix(rgb,vec3(1.,.124,.043),warm*strength);
  // \u7528\u6DF1\u5EA6\u7684\u4E8C\u9636\u5DEE\u503C\u627E\u5230\u786C\u8FB9\uFF0C\u6750\u6599\u7684\u68AF\u5EA6\u4FDD\u7559\u7A97\u6846\u3001\u523B\u5B57\u548C\u8868\u9762\u7684\u7EBF\u6761\u3002
  // \u8D1F\u7247\u6309\u4E24\u6761\u5206\u5F00\u843D\u4E0B\u7684\u7248\u8FB9\u5C55\u5F00\uFF0C\u8FDC\u5C71\u7528\u70B9\u9635\uFF0C\u8FD1\u5904\u4FDD\u7559\u9EC4\u8272\u5B9E\u4F53\u3002
  vec3 material=film.rgb/max(.02,film.a);
  float luminance=dot(material,vec3(.26,.66,.08));
  float edge=length(vec2(dFdx(luminance),dFdy(luminance)));
  float alpha=max(film.a,mix(.164,.82,max(slip,trace))*ink);
  if(trace>.0001){
    float f=page.x-.104*page.y+.137-trace*1.166;
    float mark=1.-smoothstep(.0011,.003,abs(f));
    float traceWeight=1.-smoothstep(-.024,.003,f);
    vec2 sp=gl_FragCoord.xy;
    float row=fract(.016*sp.y+.012*sp.x+drift*.16);
    float stagger=step(.933,row);
    float field=1.-smoothstep(.419,.53,center);
    float weave=1.-smoothstep(.12,.236,length(fract(sp*.198)-.5));
    float structural=smoothstep(.000112,.00138,rough);
    vec3 l=texture2D(plate,page-vec2(pixel.x*width,0.)).rgb;
    vec3 r=texture2D(plate,page+vec2(pixel.x*width,0.)).rgb;
    vec3 t=texture2D(plate,page+vec2(0.,pixel.y*width)).rgb;
    vec3 btm=texture2D(plate,page-vec2(0.,pixel.y*width)).rgb;
    float etch=length(2.*material-l-r)+length(2.*material-t-btm);
    float local=smoothstep(.081,.95,etch)*(.225+.26*stagger)+smoothstep(.061,.53,edge)*.147;
    float bright=(max(local,structural*.74)+.272*detail)*(.5+.5*field);
    vec3 base=vec3(.008,.012,.015)+vec3(.045,.054,.06)*luminance*field;
    vec3 contour=mix(vec3(.242,.308,.366),vec3(.79,.874,.874),field);
    vec3 lines=mix(base,contour,min(1.,bright));
    float gold=smoothstep(.128,.36,min(material.g-material.b,material.r-material.b));
    lines+=vec3(.053,.074,.086)*weave*max(0.,1.-field*.95);
    lines=mix(lines,vec3(.005,.574,1.),cold*(.48+field*.361));
    lines=mix(lines,vec3(1.,.093,.027),warm*(.48+field*.361));
    lines=mix(lines,vec3(1.,.823,.005),gold);
    lines+=vec3(.14,.191,.143)*smoothstep(.983,1.,row)*structural;
    rgb=mix(rgb,lines,traceWeight)+mark*vec3(.81,.72,.075);
  }
  if(optic>0.){
    float path=metric(texture2D(depthPlate,page).r);
    float km=max(0.,path-optic+2.3);
    vec4 point=filmToField*vec4(page*2.-1.,texture2D(depthPlate,page).r*2.-1.,1.);
    vec3 airColor=skyLight(rgb,path,km,horizon,point.xyz/point.w,drift);
    rgb=mix(airColor,rgb,trace*.938);
    alpha*=1.-smoothstep(153.,227.,path);
    // \u5370\u6837\u4E0E\u5B9E\u65F6\u76F8\u673A\u5171\u7528\u4E00\u4E2A\u5BBD\u5E45\u5E95\u7248\u3002\u53EA\u5728\u6700\u5916\u4E00\u5708\u6536\u8FB9\uFF0C\u8D85\u5BBD\u7A97\u53E3\u4E5F\u4E0D\u4F1A\u770B\u5230\u76F4\u5207\u8FB9\u3002
    vec2 paper=(vec2(page.x,1.-page.y)-printingArea.xy)*printingArea.zw+vec2(${Jo.x},${Jo.y});
    vec2 cutoff=smoothstep(vec2(.0),vec2(.071,.089),min(paper,1.-paper));
    alpha*=cutoff.x*cutoff.y;
  }
  gl_FragColor=vec4(rgb,alpha);
  #include <colorspace_fragment>
}`;function U5(e){let t=new ur(16,16,{minFilter:ti,magFilter:ti,depthBuffer:!0,samples:Math.min(e.capabilities.maxSamples,4),depthTexture:new ja(16,16)}),i=new No(-1,1,1,-1,0,1),r=new Sn,a={...iM(),printingArea:{value:new Ft},plate:{value:t.texture},depthPlate:{value:t.depthTexture},optic:{value:0},horizon:{value:0},pixel:{value:new Se(1/16,1/16)},registerShift:{value:2.1},weight:{value:1},trace:{value:0},drift:{value:0}},o=new Tr({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 page; void main(){ page=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:N5}),s=new Di(new Po(2,2),o);return s.frustumCulled=!1,r.add(s),{resize(n,l,u=1){t.setSize(n,l),a.pixel.value.set(1/n,1/l),a.weight.value=bt(l*u/987,.76,1.68)},render(n,l,u,h,c){rM(a,l),a.optic.value=l.userData.distance||0,l.userData.print&&a.printingArea.value.copy(l.userData.print),a.horizon.value=l.userData.horizon||0,a.trace.value=h,a.drift.value=c,a.registerShift.value=u*a.weight.value,e.setRenderTarget(t),e.render(n,l),e.setRenderTarget(null),e.render(r,i)}}}function I5(e,t=!1){let i=FM(e,t),r=D5[e](i.height,t),a=new zt,{layers:o}=i,s=o.at(-1);s.add(r.group),t&&o.unshift(UM(e)),a.add(...o);function n(h){if(t)for(let[c,d]of o.entries()){let f=c-2.31;d.position.y=f*h,d.position.x=(c-4)*h*.423,d.position.z=(c-4)*h*-.18}}let l=r.anchors.map(h=>new O(...h)),u=t?null:L5(a,e,r);return{group:a,anchors:l,parts:r,separate:n,top:s,cut:t,lightSweep:i.move,shadowField:u}}function F5(e,t){let i=e.getContext("webgl2",{antialias:!1,alpha:!0,preserveDrawingBuffer:!0,premultipliedAlpha:!1});if(!i)throw Error("\u65E0\u4E09\u7EF4\u7ED8\u5236\u4E0A\u4E0B\u6587");let r=new Ph({canvas:e,context:i,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=or,r.shadowMap.autoUpdate=!1;let a=U5(r),o=new Sn,s=new No(-12,8,8,-6,.1,100),n=new Ar(39,1,.4,340),l=new Ug(15398143,9608616,1.335),u=new Sh(16773855,2.366);u.position.set(-12.7,13.4,6.2),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{top:13,bottom:-13,left:-13,right:13,near:.5,far:48}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-26e-5,u.shadow.normalBias=.008,u.shadow.radius=2.26;let h=new Sh(14478591,.581);h.position.set(9,8,-8),o.add(l,u,h);let c=new Map,d=new O,f=new To,g=new ft,v=!1,m=new Vt(1,1.42,.78,.001),p=new Vt(0,1.13,.92,7e-4),x=new Vt(0,2.81,.641,.001),b=[new Vt(1,3.21,.853),new Vt(0,3.21,.853,59e-6),new Vt(0,3.21,.853,59e-6)];function y(Fe,_e,Xe,oe=!1){for(let[ce,le]of b.entries())le.target=[Fe,_e,Xe][ce],(N||oe)&&le.snap();I=!0,ee()}let w=new Vt(0,2.67,.73),A=new Vt(0,2.86,.79),M=-1,E,R=!1,N=!1,P=!1,I=!1,z=0,D=0,B={},K=0,G=0,te=0,Y=0,W=!1;function ee(){!K&&R&&!P&&E&&z&&D&&(K=requestAnimationFrame(Ze))}let me=0;function J(Fe,_e=1,Xe=!1,oe=0){let ce=!!B.cut;if(M===Fe&&E?.cut===ce)return;let le=M===-1;E&&o.remove(E.group),M=Fe,sM(l,u,h,M,ce);let ye=M+(ce?3:0);if(!c.has(ye)&&c.size>=3){let we=c.keys().next().value,Ne=c.get(we);Ne.shadowField?.dispose(),Ne.group.traverse(Oe=>{Oe.isReflector?Oe.dispose():Oe.material?.dispose(),Oe.geometry?.dispose()}),c.delete(we)}E=c.get(ye)||I5(M,ce),c.delete(ye),c.set(ye,E),x.snap(0),x.target=ce?B.split??.89:0,(le||Xe||N)&&x.snap(),o.add(E.group),le||Xe||N?m.snap(1):(m.snap(0),m.target=1),me=le||Xe||N?0:oe,B.direction=_e,r.shadowMap.needsUpdate=!0,W=!1,G=0,te=0,I=!0,v=!1,w.snap(0),A.snap(0),b.forEach((we,Ne)=>we.snap(Ne===0?1:0)),ee()}function se(Fe,_e,Xe,oe){if(!Fe||!_e)return;z=Fe,D=_e,B={...B,...oe};let ce=oe.proof?1:Math.min(Xe,2,Math.sqrt(27e5/z/D)),le=Math.round(Fe*ce),ye=Math.round(_e*ce);r.setSize(le,ye,!1),a.resize(le,ye,oe.proof&&!oe.cut?.704:1),I=!0,ee()}function be(Fe){if(N=!!Fe.reduced,p.target=Fe.trace?1:0,N){let _e=Fe.exposure??0;(te!==_e||Y!==_e)&&(r.shadowMap.needsUpdate=!0),m.snap(1),p.snap(),w.snap(),A.snap(),x.snap(),te=_e,Y=_e,b.forEach(Xe=>Xe.snap())}I=!0,ee()}function Ie(Fe){P||R===Fe||(R=Fe,G=0,Fe?(I=!0,ee()):(cancelAnimationFrame(K),K=0))}function ke(Fe,_e,Xe=!1){P||(w.hz=Xe?6.4:2.9,A.hz=Xe?6.1:2.94,w.target=Fe,A.target=_e,N&&(w.snap(),A.snap(),I=!0),ee())}function ve(Fe,_e=!1){E?.cut&&(x.target=Fe,x.hz=_e?6.78:2.975,N&&(x.snap(),I=!0),ee())}function Ze(Fe){if(K=0,!R||P||!E)return;let _e=x.moving||m.moving||w.moving||A.moving||p.moving||b.some(xe=>xe.moving);if(!I&&G&&Fe-G<(_e||v?12:29)){ee();return}let Xe=G?Math.min(.08,(Fe-G)*.001):1/60;if(!N&&G&&(te+=Xe),G=Fe,me){let xe=bt((Date.now()-me)*.001-Xe,0,1.37);xe>.035&&(m.step(xe),x.step(xe)),me=0}let oe=m.step(Xe),ce=w.step(Xe),le=A.step(Xe),ye=p.step(Xe),we=E.cut?A5[M]:P1[M],Ne=we.yaw+ce+(B.direction||1)*.38*(1-oe)+(N?0:.014*Math.sin(te*.204)),Oe=M===1&&!E.cut&&B.depth!==0,$e=bt((Oe?0:we.up)+le+.14*(1-oe),Oe?-.013:.045,1.05),nt=x.step(Xe),ut=E.cut?1+(nt-T5)*.1297:1,[k,Lt,Ye]=b.map(xe=>xe.step(Xe)),wt=(B.height||we.height)*(1+(1-oe)*.125)*ut/k,Te=(B.x??.69)+Lt-(Oe?.122*Math.max(0,ce)*k:0),Mt=(B.y??.52)+Ye,We=B.focus??we.focus,Ke=B.depth??we.depth??0,Wt=Math.cos($e),L=Ke||36,T=Ke?n:s,q=Oe?we.focus+L*Math.sin(we.up):Ke?we.focus:We,de=Ke?Mt+(We-q)*Wt/wt:Mt;if(T.position.set(L*Wt*Math.sin(Ne),L*Math.sin($e)+q,L*Wt*Math.cos(Ne)),T.lookAt(0,q,0),Ke){let xe=wt*T.near/Ke,Ce=xe*z/D;T.projectionMatrix.makePerspective(-Te*Ce,(1-Te)*Ce,de*xe,(de-1)*xe,T.near,T.far),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.userData.distance=Ke,T.userData.horizon=M,T.userData.print??=new Ft,T.userData.print.set(Te,Mt+(We-we.focus)*E5(M)/wt,wt*z/D*Jo.lines/(Jo.width*Jo.height),wt/Jo.height)}else T.left=-Te*wt*z/D,T.right=T.left+wt*z/D,T.top=Mt*wt,T.bottom=T.top-wt,T.updateProjectionMatrix();let ie=E.parts.update(te,oe)===!0;if(E.lightSweep?.(te),E.separate(nt),E.cut&&(_e||I)&&(r.shadowMap.needsUpdate=!0),(ie||!N&&(te<Y||te-Y>.107||m.moving))&&(r.shadowMap.needsUpdate=!0,Y=te),a.render(o,T,.996+Math.max(0,1-oe)*6.4+Math.min(3.2,Math.abs(w.velocity)*1.67)+.714*ye,ye,te),v=!N&&ie&&(E.parts.coach??E.parts.train).inView(f.setFromProjectionMatrix(g.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse))),I||_e||!W||!N&&Fe%100<34){let xe=E.anchors.map(Ce=>(d.copy(Ce).add(E.top.position).project(T),[(1+d.x)*.5,(1-d.y)*.5]));t({frame:!0,site:M,zoom:k,cut:E.cut,split:x.value,anchors:xe,ready:!W,angle:Ne,elevation:$e,layer:ye})}I=!1,W=!0,(!N||_e)&&ee()}return e.addEventListener("webglcontextlost",()=>{P=!0,cancelAnimationFrame(K),t({lost:!0})}),{resize:se,activate:Ie,setState:be,show:J,rotate:ke,separate:ve,dolly:y,samples:c1}}var ki={y:.688,z:.288,r:1.088/(Math.PI*2)},mi={y:1.053,z:-.627,r:.484},Lr={y:.892,z:ki.z+ki.r},Dr=e=>.111*(e-15*.5),O5=20;function z5(e,t,i){let r=0;for(let a of t){let o=Math.abs(e-a.x),s=i-a.start-o*.047;if(s<=0||s>=.235)continue;let n=(1-s/.235)**2*Math.exp(-s*6.52)/(1+o*o*.74);r-=.125*n*Math.sin(43*s)}return r}var B5=.727,$o=2.08,[D1,N1]=[mi.y+mi.r*Math.sin($o),mi.z+mi.r*Math.cos($o)],Ys=8,Ac=4,wl=36,Cc=16,es=Ys+Ac,Ks=es+wl*2,to=Ks+Cc+1,El=(e,t,i,r,a)=>e*(1-a)**3+3*t*a*(1-a)**2+3*i*a*a*(1-a)+r*a**3;function k5(){let e=new Float64Array(to),t=new Float64Array(to),i=new Float64Array(to);for(let l=0;l<=Ys;l++){let u=B5*(l/Ys-1);e[l]=ki.y+Math.sin(u)*ki.r,t[l]=ki.z+Math.cos(u)*ki.r}for(let l=1;l<=Ac;l++)e[Ys+l]=ki.y+(Lr.y-ki.y)*l/Ac,t[Ys+l]=Lr.z;for(let l=1;l<=Cc;l++){let u=$o+(Math.PI-$o)*l/Cc;e[Ks+l]=mi.y+Math.sin(u)*mi.r,t[Ks+l]=mi.z+Math.cos(u)*mi.r}function r(l,u){for(;l<=u;l++)i[l]=i[l-1]+Math.hypot(e[l]-e[l-1],t[l]-t[l-1]);return i[u]}let a=r(1,es);function o(l,u){let h=1.938+l,c=-.071+u*.54;for(let d=1;d<=wl;d++){let f=d/wl;e[es+d]=El(Lr.y,1.674+l,h,h,f),t[es+d]=El(Lr.z,Lr.z,.371+u,c,f);let g=es+wl+d;e[g]=El(h,h,D1-.321*Math.cos($o),D1,f),t[g]=El(c,-.459+u*.37,N1+.321*Math.sin($o),N1,f)}return r(es+1,Ks)-a}let s=o(0,0);function n(l=0,u=0){let h=s+l,c=.592*l;for(let d=0;d<5;d++){let f=h-o(c,u);if(Math.abs(f)<1e-7)break;c+=f*.628}r(Ks+1,to-1)}return n(),{y:e,z:t,s:i,at:a,length:s,place:n}}var W6=Y4.map(e=>e.berth),Rc=2048,U1=new Float64Array(Rc+1),Tl=2*pl/Rc;for(let e=1;e<=Rc;e++){let t=e*Tl-pl,i=(Wo(t)-Wo(t-Tl))*Lf;U1[e]=U1[e-1]+Math.hypot(Tl,pa(t)-pa(t-Tl),i)}var xa=new Float32Array(257*257),I1=5827;for(let e=0;e<256;e++){for(let t=0;t<256;t++)xa[e*257+t]=(I1=Math.imul(I1,1664525)+1013904223>>>0)/2147483648-1;xa[e*257+256]=xa[e*257]}xa.set(xa.subarray(0,257),65792);var{abs:Ni,sin:ts,cos:H5,max:io,min:Qs,floor:F1,exp:O1}=Math,ri=(e,t,i)=>fi((i-e)/(t-e)),z1=e=>e*e;function Ti(e,t){let i=F1(e),r=F1(t),a=(i&255)+(r&255)*257,o=e-i,s=t-r,n=o*o*(3-2*o),l=s*s*(3-2*s);return He(He(xa[a],xa[a+1],n),He(xa[a+257],xa[a+258],n),l)}var is=(e,t)=>io(0,1-Ni(e)/t);function B1(e,t){let i=Ti(e*2.44+18,t*3.2-7),r=Ti(t*6.4+77-e*4.1,e*6.8+48+t*2.8);return i*.085+r*.031+.011*Ti(24*e,19*t+10)}function G5(e,t){let i=e+B1(e,t)*.71,r=t+B1(t+.39,-e-.765)*.67,a=i+.41*r,o=r-.3*i,s=Ni(Ti(3.7*a+67,2.71*o+45)),n=Ni(Ti(7.36*i-11,8.9*r-28)),l=Ni(Ti(15.132*a-7,11.6*o+51)),u=Ni(Ti(32.6*i+29,20.7*r+11)),h=.132*(.52-s)+.074*(.5-n)+.044*(.58-l)+.023*(.5-u),c=ri(.26,-.649,r),d=.154+.163*c+.121*Ti(1.9*i+72,2.4*r+39)+.247*is(r+.711-.154*ts(i*5.7),.298)+.128*is(i+.955+r*.36,.18)+.127*is(r+.411+.204*i,.271)+.141*is(i+.36+.101*ts(3.4*r),.257)+h*(1.11+.282*c)-.088*is(r+.496-i*.132,.087),f=Ti(i*3.79,r*2.065),g=Ni(Ti(2.415*i+6.98,2.168*r+86)+.068*Ti(21*i,18*r)),v=.201+.036*f+.152*c+.084*ri(.106,.146,g)+.064*ri(.312,.351,g)+.053*ri(.48,.526,g)+.271*h+.103*is(i-.983-.156*r,.148),m=He(d,v,ri(-.148,.228,i));m+=.038*Ti(i*11+19,r*4+17)+.014*Ti(53*i+8,42*r);let p=io(.054,.126+.099*r),x=Ni(i-.097*ts(3.48*r)+.027*ts(12*r))-.041*u,b=(1-ri(p-.021,p+.193,x))*ri(-.89,.14,r);m=He(m,mr-.058,b);let y=Ni(i)-.13*u-.035*Ti(47*i,28*r),w=.097+.198*ri(.24,.521,y)+.232*ri(.585,1.266,y)+.054*ts(15*i+6*r)+.034*Ti(9*i,14*r)+.163*O1(-z1((i-.492)/.092))+.157*O1(-z1((i+.64)/.172))-r;return m=He(mr-.026,m,ri(-.065,.196,w)),m+=.092*ri(.016,.113,w)*(1-ri(.11,.248,w)),bt(m,mr,1.115)}function k1(e,t){let i=t+1,r=i*i,a=new Int32Array(r),o=new Uint8Array(r),s=new Float32Array(r),n=new Float32Array(r),l=new Float32Array(r),u=new Uint32Array(r),h=[-i-1,-i,-i+1,-1,1,i-1,i,i+1];a.fill(-1);for(let f=1;f<t;f++)for(let g=1;g<t;g++){let v=f*i+g,m=e[v];if(m<=mr+.001)continue;let p=0,x=-1;for(let b=0;b<8;b++){let y=v+h[b],w=(m-e[y])*(b===0||b===2||b===5||b===7?.70710678:1);w>p&&(p=w,x=y)}s[v]=1,x>=0&&(a[v]=x,o[x]++,l[v]=p)}let c=0,d=0;for(let f=0;f<r;f++)!o[f]&&a[f]>=0&&(u[d++]=f);for(;c<d;){let f=u[c++],g=a[f],v=ri(32e-5,.0231,l[f]);n[f]=Qs(.048,.0086*(Math.sqrt(s[f])-.81))*(.25+.75*v),g>=0&&(s[g]+=s[f],--o[g]||(u[d++]=g))}for(let f=2;f<t-1;f++){let g=f*2/t-1,v=pa(g);for(let m=2;m<t-1;m++){let p=m*i+f,x=m*2/t-1,b=ri(.042,.113,Ni(x-v))*ri(.1,.21,e[p])*(1-ri(.85,1,io(Ni(g),Ni(x)))),y=(n[p-1]+n[p+1]+n[p-i]+n[p+i])*.25;e[p]=io(mr,e[p]-(.64*n[p]+.83*y)*b)}}}function V5(e,t,i,r){let a=ri(.79,1,io(Ni(e),Ni(t)));return a?He(i,r,a):i}function W5(e,t){let i=t+1,r=new Float32Array(e.length),a=new Float32Array(e.length),o=a.slice(),s=a.slice(),n=l=>l*l;for(let l of[27,13,7]){let u=Math.ceil(l*.28);for(let c=0;c<=t;c+=l)for(let d=0;d<=t;d+=l){let f=d+c*i,g=e[f+Qs(t-d,u)]-e[f-Qs(d,u)],v=e[f+Qs(t-c,u)*i]-e[f-Qs(c,u)*i],m=Math.hypot(g,v);if(m<1e-5){a[f]=o[f]=0;continue}let p=(9.7+Ti(11+d,19+c)*3.046)/l;a[f]=-v*p/m,o[f]=g*p/m,s[f]=12.712*Ti(d-7.31,c+11.7)}r.set(e);let h=t-t%l;for(let c=2;c<h-2;c++){let d=2*c/t-1,f=pa(d),g=c-c%l,v=(c-g)/l,m=fi(v),p=1-.55*ri(.053,.633,d);for(let x=2;x<h-2;x++){let b=2*x/t-1,y=c+x*i,w=e[y],A=Ni(b-f);if(A<.065||w<.117)continue;let M=e[y+1]-e[y-1],E=e[y+i]-e[y-i],R=ri(.004,.042,Math.sqrt(n(M)+n(E)))*p*ri(.081,.173,w)*ri(.065,.161,A)*(1-ri(.785,.963,io(Ni(d),Ni(b))));if(R<.01)continue;let N=x-x%l,P=(x-N)/l,I=fi(P),z=g+N*i,D=0,B=0;for(let G=0;G<4;G++){let te=(G&1)*l,Y=(G>>1)*l,W=z+te+Y*i,ee=(te?m:1-m)*(Y?I:1-I),me=a[W]*(c-g-te)+o[W]*(x-N-Y)+s[W];D+=H5(me)*ee,B+=ts(me)*ee}let K=D/Math.sqrt(.089+D*D+B*B);r[y]=io(mr,w+R*(.00117*l)*(.545-Math.sqrt(.5+.5*K)))}}e.set(r)}}var H1=400,{sin:Zs,cos:Pc,exp:X6,hypot:Lc,abs:Hi}=Math,Nt=(e,t,i)=>fi((i-e)/(t-e)),Al=e=>e*e,Cl;function Dc(e,t,i){let{x:r,z:a,w:o,d:s,span:n,low:l}=Yo[e];return pM(e,(t-r)/o,(i-a)/s)*n+l}var Nr=Yh,Nc=Xs(!1)[0],X5=dl.flatMap(e=>e.slice(1).map(([t,i],r)=>{let[a,o]=e[r];return[a,o,t-a,i-o,1/(Al(t-a)+Al(i-o))]}));function q5(e,t){let i=1;for(let[r,a,o,s,n]of X5){let l=bt(((e-r)*o+(t-a)*s)*n,0,1);i=Math.min(i,Al(e-r-o*l)+Al(t-a-s*l))}return Math.sqrt(i)}function j5(e,t,i){let r=e-Nr.x,a=t-Nr.z,o=r/Nr.k,s=a/Nr.k,n=Math.hypot(o/14.4,s/10.84);if(n<1){let u=Dc(0,o,s),h=Nr.top-.046+(u-Ue.peak)*.018;i=He(i,h,(1-Nt(.365,.994,n))*.939)}let l=Math.max(Math.abs(o)/3.75,Math.abs(s+.391)/1.697);return He(i,Nr.top-.008,1-Nt(.978,1.66,l))}function Y5(e,t,i){let r=(e-yi.gate)/yi.scale,a=(t-yi.line)/yi.scale+tt.line,o=Yo[1],s=Math.max(Hi(r-o.x)/o.w,Hi(a-o.z)/o.d);if(s<1){let h=mr+(Dc(1,r,a)-tt.water)*.038,c=(1-Nt(.538,1,s))*(1-Nt(.266,.383,Hi(e)));i=He(i,h,c)}let n=Math.abs(e+.019*Zs(29*t)+.008*Zs(52*t)),l=.062+.072*Nt(-.032,.319,t),u=1-Nt(l-.044,l+.043,n);return He(i,mr-.077,u*Nt(-.048,.084,t))}function K5(e,t,i){let{x:r,z:a,k:o}=ma[0],s=(e-r)/o+Nc.x,n=(t-a)/o+Nc.z,l=Math.max(Math.abs(s+1.16)/18.32,Math.abs(n-.832)/14.31);if(l<1){let u=Dc(2,s,n);i=He(i,ul+(u-Nc.y)*.091,1-Nt(.45,1,l))}return i}var G1=dl[0][0],V1=dl[0][1],Q5=Wo(G1[0])+.005;function Z5(e,t,i){if(t<.062&&t>-.239&&e>-.284&&e<.231)for(let s of ll){let n=Math.max(Hi(e-s.x),Hi(t-s.z));i=He(i,s.y,1-Nt(1.324*s.k+.012,3.126*s.k+.033,n))}if(t>-.055&&t<.074&&e>.029&&e<.141){let[s,n]=X4,l=bt((t-s[2])/(n[2]-s[2]),0,1),u=Hi(e-He(s[0],n[0],l)),h=(1-Nt(.018,.04,u))*Nt(-.055,-.036,t)*(1-Nt(.037,.069,t));i=He(i,Math.min(i,He(s[1],n[1],l)-.041),h)}if(e<-.309&&e>-.474&&t<-.162&&t>-.324){let s=Lc(e-Nr.x-Ue.mast.x*Nr.k,t-Nr.z-Ue.mast.z*Nr.k);i=He(i,Nr.top-.005,1-Nt(.018,.048,s))}if(t<=-.582||t>=-.15||e<=.241||e>=.829)return i;let r=bt((t-V1[1])/(G1[1]-V1[1]),0,1),a=He(ul,Q5,r),o=(1-Nt(.014,.037,q5(e,t)))*(1-Nt(-.161,-.15,t));i=He(i,a,o);for(let s of ma){let n=(e-s.x)/s.k,l=(t-s.z)/s.k,u=Math.min(Lc(n,l),Math.max(Hi(l-.815)+1.416,Hi(n-1.907)+.923));i=He(i,ul,1-Nt(2.47,3.731,u))}for(let s=0;s<2;s++){let n=ma[s],l=Lc(e-n.x-4.56*n.k,t-n.z+.726*n.k);i=He(i,ul,1-Nt(.014,.028,l))}return i}function J5(e,t,i,r,a){let o=G5(e,t),s=o;e<-.137&&(s=j5(e,t,s)),e>-.392&&e<.388&&(s=Y5(e,t,s)),e>.08&&(s=K5(e,t,s));let n=Hi(e),l=(t-r)*i,u=Nt(.152,.225,n),h=He(mr-.021,a,u),c=Nt(-.039,.04,l),d=He(.139,.118,c),f=Nt(.816,.896,n),g=Zs(113*e+19*t+Zs(59*t))*.0068+Zs(54*e-48*t)*.015+Pc(188*t+33*e)*.004,v=Nt(.052,.194,l)*(1-Nt(.24,.446,n));return s=He(h,s,Nt(.025,d+.034,Hi(l)+v*g)),n>.786&&(s=He(s,Math.max(s,.455-.134*Nt(.044,.132,Hi(l))),f*(1-Nt(.047,.157,Hi(l))))),l>0&&(s=Math.min(s,h+.059+.669*l+3.645*l*l),s-=.077*Nt(.166,.476,l),s+=v*(g*1.282-.014)*Nt(.074,.128,s)),s>.798&&(s=.798+.173*Math.tanh((s-.798)/.229)),V5(e,t,bt(s,mr,.942),o)}function Rl(e,t){return Math.sign(e)*Math.max(0,Math.abs(e)-t)}function $5(){if(Cl)return Cl;let e=H1,t=e+1,i=new Float32Array(t*t);for(let s=0;s<=e;s++){let n=2*s/e-1,l=pa(n),u=Wo(n)-.012,h=Pc(Df(n));for(let c=0;c<=e;c++)i[c*t+s]=J5(n,2*c/e-1,h,l,u)}let r=(s,n,l)=>{for(let u=2;u<e-1;u++)for(let h=2;h<e-1;h++){let c=u*t+h;n[c]=(6*s[c]+4*(s[c-l]+s[c+l])+s[c-2*l]+s[c+2*l])/16}};k1(i,e);let a=i.slice();r(i,a,1),r(a,i,t);let o=i.slice();for(let s=0;s<9;s++){for(let n=2;n<e-1;n++)for(let l=2;l<e-1;l++){let u=n*t+l,h=i[u],c=l>e*.664?.0231:.0106,d=Rl(i[u+1]-h,c)+Rl(i[u-1]-h,c)+Rl(i[u+t]-h,c)+Rl(i[u-t]-h,c);o[u]=h+.207*d}i.set(o)}W5(i,e),k1(i,e);for(let s=0;s<=e;s++){let n=2*s/e-1,l=pa(n),u=Pc(Df(n)),h=He(mr,Wo(n)-.012,Nt(.152,.225,Hi(n))),c=1-Nt(.782,.862,Hi(n));for(let d=0,f=s;d<=e;d++,f+=t){let g=2*d/e-1,v=Hi((g-l)*u),m=He(i[f],h,(1-Nt(.0215,.047,v))*c);i[f]=Z5(n,g,Math.max(mr,m))}}return Cl={heights:i,lines:new Map},Cl}var e6=(e=18)=>mM($5(),H1,e),{cos:q6,sin:j6,PI:t6}=Math,Y6=t6*2;function i6(e,t,{width:i=1050,height:r=405,ink:a="#13191c",accent:o="#ffe900",line:s=!0,weight:n=1}={}){if(!e)return;let l=e.getContext("2d");if(!l)return;e.width=i,e.height=r,l.translate(i*.5,r*.49);let u=i*.544;if(l.lineCap="round",l.lineJoin="round",l.strokeStyle=a,e6(18).forEach(({h,paths:c},d)=>{l.lineWidth=i*n*(d%4===3?.00128:75e-5),l.globalAlpha=d%4===3?.58:.33,l.beginPath();for(let f of c)f.forEach(([g,v],m)=>{m?l.lineTo(g*u,v*u):l.moveTo(g*u,v*u)});l.stroke()}),s){l.beginPath();for(let h=-100;h<=100;h++){let c=.0076*h;l.lineTo(c*u,pa(c)*u)}l.globalAlpha=1,l.lineWidth=i*.006*Math.sqrt(n),l.stroke(),l.strokeStyle=o,l.lineWidth=i*.003*Math.sqrt(n),l.stroke(),Yi.forEach(({x:h,z:c},d)=>{l.save(),l.translate(h*u,c*u),l.rotate(Math.PI/4);let f=i*Math.sqrt(n)*(d===t?.0118:.0072);l.fillStyle=a,l.fillRect(-f,-f,2*f,2*f),d===t&&(l.fillStyle=o,l.fillRect(-f*.56,-f*.56,1.12*f,1.12*f),l.strokeStyle=a,l.lineWidth=i*.0015,l.strokeRect(-f*1.52,-f*1.52,f*3.04,f*3.04)),l.restore()})}l.globalAlpha=1}var ro=32,W1=.136*ro,Pl="#15191e",Uc="#ffdb00",r6=e=>e-ro*Math.floor(e/ro),a6=(e,t)=>typeof document>"u"?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t});function X1(e,t,i){let r=zi(e,t,i),a=r.map;return a.wrapT=uo,r.dispose(),a}function o6(){return X1(1024,2048,(e,t,i)=>{e.fillStyle="#f9f7eb",e.fillRect(0,0,t,i);let r=1063,a=()=>((r=Math.imul(1664525,r)+1013904223>>>0)>>>8)/16777216;e.fillStyle="#6044211c";for(let s=0;s<28500;s++)e.fillRect(a()*t,a()*i,1+6*a(),1.4);e.fillStyle="#ffffffd1";for(let s=0;s<12e3;s++)e.fillRect(a()*t,a()*i,1+4*a(),1);let o=e.createLinearGradient(0,0,t,0);o.addColorStop(0,"#6d665223"),o.addColorStop(.06,"#75653c00"),o.addColorStop(.94,"#75653c00"),o.addColorStop(1,"#6d665223"),e.fillStyle=o,e.fillRect(0,0,t,i);for(let s of[56,965])e.fillStyle="#5d646869",e.fillRect(s,0,2,i),e.fillStyle="#ffffff",e.fillRect(s+2,0,2,i);e.fillStyle="#5368782b";for(let s=0;s<16;s++)e.fillRect(t*(.5+Dr(s)/2.12),0,1.4,i);for(let s=0;s<i;s+=i/ro){for(let n=75;n<t-70;n+=17)e.fillRect(n,s,8,1.5);e.fillStyle="#6c859934"}for(let s=0;s<ro;s++){let n=(s+.5)*i/ro;for(let l of[28,t-28])e.fillStyle="#251f137a",e.beginPath(),e.arc(l,n+1,14.3,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(l,n-1,13.7,0,7),e.fill(),e.save(),e.beginPath(),e.arc(l,n,12.6,0,7),e.clip(),e.clearRect(l-15,n-15,30,30),e.restore()}})}function s6(){let e=X1(640,1280,()=>{}),t=[];e.generateMipmaps=!1,e.minFilter=ti,e.anisotropy=1;let{width:i,height:r}=e.image,a=r/ro,o=e.image.getContext("2d"),s=0,n=1;function l(g,v){let m=(r6(g)+.5)*a;for(let p of m<a*2?[m,m+r]:m>r-a*6?[m,m-r]:[m])o.save(),o.translate(0,p),v(o),o.restore();e.needsUpdate=!0}function u(g,v){if(g.beginPath(),g.rect(42,-49,(i-84)*v,a*7),g.clip(),g.fillStyle="#faf8ed",g.fillRect(42,-49,i-84,98),v===1){g.drawImage(t[s],45,54,i-90,126),g.fillStyle=Pl,g.fillRect(42,184,i-84,2.7),g.font="800 17px monospace",g.fillText(Yi[s].en,43,203);for(let m=0;m<53;m++)g.fillRect(204+m*7.4,194,m%5?1.45:2.7,m%5?11:18)}g.fillStyle=Pl,g.fillRect(42,-48,i-84,3.5),g.fillRect(42,43,i-84,4.5),g.font="1000 72px Arial",g.fillText(zo.name,43,2),g.fillStyle=Uc,g.fillRect(485,-41,113,81),g.fillStyle=Pl,g.font="900 64px monospace",g.fillText(Yi[s].code,503,1),g.transform(1,0,-.44,1,0,0);for(let m=0;m<12;m++)g.fillRect(309+12.55*m,-29,6.4,56)}function h(g,v,m){for(let p=v;p<v+m;p++){let x=Math.round(i*(.5+Dr(p)/2.12));g.fillStyle=Uc,g.fillRect(x-16,-16,33,32),g.fillStyle=Pl;for(let b=0;b<4;b++)for(let y=0;y<5;y++)y!==(b+p)%6&&g.fillRect(x-13+b*6.6,-13+y*5.54,5.3,4.9)}}function c(g,v,m,p=1){g==="issue"?l(v,x=>u(x,m)):l(v,x=>h(x,m,p))}function d(g){s=g,n=1,t[s]||(t[s]=a6(1,1),i6(t[s],g,{width:1180,height:338,ink:"#142430",accent:Uc,weight:5})),o.clearRect(0,0,i,r);for(let v=1;v<=2;v++)c("issue",2-v*8,1)}function f(g){let v=Math.floor(g/.136);for(;n<=v;)l(n+9,m=>m.clearRect(0,-a*.5,i,a)),n++}return{map:e,advance:f,mark:c,reset:d}}function n6(e){let t=k5(),i=s6(),r=new ji({roughness:.89,side:ht,alphaTest:.47});r.onBeforeCompile=v=>{v.uniforms.pressInk={value:i.map},v.fragmentShader=v.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform sampler2D pressInk;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec4 dotInk=texture2D(pressInk,vMapUv);
        diffuseColor.rgb=mix(diffuseColor.rgb,dotInk.rgb,dotInk.a*(gl_FrontFacing?1.0:0.06));`)},r.customProgramCacheKey=()=>"tape-with-ink";let a=O5,o=new Po(2.12,1,a,to-1),s=o.getAttribute("position"),n=o.getAttribute("uv"),l=new Di(o,r);l.frustumCulled=!1,l.userData.moving=!0,e.add(l);let u=-1,h=-1,c=-1,d=!1;function f(v=0,m=0,p=0,x=[],b=0){let y=x.length>0;if(!y&&!d&&v===u&&m===h&&p===c)return;u=v,h=m,c=p,d=y,i.advance(v);let{at:w,y:A,z:M,s:E}=t,R=v%W1+.136*.5;for(let N=0;N<=a;N++){let P=(N/a-.5)*2.12;(!N||y)&&t.place(m,p+z5(P,x,b));for(let I=0;I<to;I++){let z=to-1-I,D=I*(a+1)+N;s.setY(D,A[z]),s.setZ(D,M[z]),n.setY(D,(E[z]-w-R)/W1)}}s.needsUpdate=!0,n.needsUpdate=!0,o.computeVertexNormals()}function g(v){r.map??=o6(),i.reset(v),f()}return g(0),{feed:f,setSite:g,mark:i.mark}}var l6=Math.PI*1.18,q1=Dr(0),u6=Dr(15)-q1,j1=e=>Math.max(0,Math.min(1,(e-q1)/u6)),Y1=e=>(j1(e)-.5)*l6;function h6(e,t,i){let r=xt(e);r.userData.moving=!0,r.position.set(1.207,-.051,1.176),ge(t,S.titanium,1.207,-.051,1.122,.357,.264,.075,.009),ge(t,S.black,1.207,-.051,1.171,.352,.272,.028,.006),ge(t,S.steel,1.207,-.051,1.182,.354,.347,.011,.002),ge(t,S.rubber,1.207,-.051,1.119,.281,.206,.105,.008),ge(t,S.titanium,1.207,-.051,1.186,.223,.193,.052,.005),ge(t,S.chrome,1.207,-.051,1.211,.206,.191,.016,.003);for(let a=0;a<16;a++){let o=Y1(Dr(a)),s=a%5===0,n=s?.311:.322;U(t,s?S.ceramic:S.ivory,1.207+Math.sin(o)*n,-.051+Math.cos(o)*n,1.186,s?.022:.015,s?.061:.037,.004,.001,-o)}ge(r,S.alum,0,0,.014,.268,.23,.024,.004,Re),ge(r,S.dark,0,0,.023,.261,.242,.014,.001,Re),U(r,S.black,0,.28,.023,.052,.1,.014,.003),U(r,S.light,0,.289,.032,.031,.067,.006,.002),re(i,S.yellow,0,0,0,.18,.118),ge(i,S.rubber,0,0,.021,.183,.178,.009,.001);for(let a=0;a<48;a++){let o=2*Math.PI*a/48;U(i,S.yellow,Math.sin(o)*.18,Math.cos(o)*.18,.041,.014,.007,.027,.002,-o)}return re(i,S.light,0,0,.061,.144,.012),U(i,S.dark,0,0,.071,.171,.021,.01),U(i,S.dark,0,0,.071,.021,.171,.01),i.position.set(1.207,-.051,1.278),(a,o)=>{r.rotation.z=-Y1(a),i.position.z=1.278-.058*o}}var c6="#15191d",Ic="#ffe518";function d6(e){U(e,S.black,-.36,-.053,1.083,1.945,.753,.125,.083),U(e,S.titanium,-.36,-.053,1.144,1.857,.665,.035,.055),U(e,S.glass,-.36,-.053,1.167,1.792,.603,.026,.038);let t=zi(840,270,()=>{},!1);fr(e,t,-.36,-.053,1.182,1.678,.513);let i=t.map.image.getContext("2d");function r(a,{x:o,hit:s,lag:n,press:l,response:u}){let h=j1(o),c=Math.max(s,Math.abs(u),Math.min(1,5*n),l),d=i;d.fillStyle="#12191c",d.fillRect(0,0,840,270),d.fillStyle="#404845";for(let v=295;v<838;v+=18)for(let m=22;m<265;m+=18)d.fillRect(v,m,3,3);d.fillStyle=Ic,d.textAlign="left",d.font="bold 165px monospace",d.fillText(Yi[a].code,21,103),d.font="bold 43px monospace",d.fillText("LINE",32,221),d.fillRect(238,14,5,244);let f=v=>132-85*Af(a,v*mt*2),g=284+512*h;d.strokeStyle=Ic,d.lineWidth=9,d.lineJoin="round",d.beginPath();for(let v=0;v<=216;v++)d.lineTo(284+512*v/216,f(v/216));d.stroke(),c>.001&&(d.globalAlpha=c,d.fillStyle="#ffe43348",d.fillRect(g-13,21,26,220),d.fillStyle=Ic,d.fillRect(g-2,29,4,205),d.fillStyle="#fffbe4",d.beginPath(),d.arc(g,f(h),14,0,mt),d.fill(),d.globalAlpha=1),d.fillStyle="#121a22a1";for(let v=0;v<270;v+=5)d.fillRect(0,v,840,1);t.map.needsUpdate=!0}return r}function f6(e){re(e,S.ceramic,0,0,0,mi.r-.002,2.161,Re,80);for(let t of[-1,1]){for(let i=0;i<12;i++)ge(e,S.ivory,0,0,t*1.081,.45-i*.025,.446-i*.025,.008,.001,Re,54);ge(e,S.charcoal,0,0,t*1.106,.514,.429,.053),re(e,S.rubber,0,0,t*1.148,.28,.106),ge(e,S.alum,0,0,t*1.189,.222,.15,.038);for(let i=0;i<5;i++){let r=i*mt/5;U(e,S.charcoal,Math.sin(r)*.356,Math.cos(r)*.356,t*1.124,.072,.232,.038,.012,-r)}re(e,S.alum,0,0,t*1.303,.114,.253),re(e,S.yellow,0,0,t*1.431,.218,.135),U(e,S.black,0,.165,t*1.502,.047,.101,.01,.004);for(let i of[-1,1])U(e,S.steel,i*.038,0,t*1.535,.021,.088,.018,.004,.64);U(e,S.yellow,0,.469,t*1.133,.088,.061,.018,.004),re(e,S.dark,0,0,t*1.5,.111,.035),re(e,S.alum,0,0,t*1.519,.076,.018);for(let i=0;i<32;i++){let r=i*mt/32;U(e,S.yellow,Math.sin(r)*.211,Math.cos(r)*.211,t*1.427,.032,.029,.108,0,-r)}}}function p6(e){for(let t of[-1.24,1.24])for(let i of[-.746,.746])U(e,S.rubber,t,-.925,i,.59,.166,.49,.068),U(e,S.steel,t,-.849,i,.61,.055,.49,.023);U(e,S.dark,0,-.708,-.044,3.492,.321,2.159,.114),U(e,S.steel,0,-.55,-.036,3.475,.114,2.154,.038),U(e,S.polar,0,-.068,-.04,3.476,.885,2.159,.151),U(e,S.black,0,.321,-.045,3.444,.119,2.13,.042),U(e,S.ceramic,0,.424,-.05,3.464,.181,2.13,.057),U(e,S.charcoal,0,-.055,1.001,3.262,.842,.171,.081);for(let t of[-1.528,1.528])for(let i of[-.345,.235])di(e,t,i,1.089,.045);for(let t=0;t<3;t++)re(e,S.black,.716,-.24+t*.184,1.106,.067,.062);re(e,S.light,.716,.128,1.142,.043,.015),li(e,"FIELD RECORDER   /   "+zo.name,"#eff1ec",-.74,-.694,1.041,1.191,.114),Bo(e,.996,-.694,1.041,.681,.114,"#f5f4e7");for(let t of[-1,1]){let i=t*1.734;U(e,S.titanium,i,-.077,-.04,.058,.614,1.552,.024),U(e,S.dark,i+t*.041,-.082,-.04,.038,.56,1.503,.018);for(let r=0;r<13;r++)U(e,S.steel,i+t*.071,-.086,-.672+r*.106,.047,.466,.052,.016);for(let r=0;r<5;r++)U(e,S.rubber,i+t*.022,-.699,-.79+r*.377,.041,.188,.229,.015);for(let r of[-.714,.637])U(e,S.rubber,t*1.68,-.092,r,.245,1.099,.159,.062),U(e,S.yellow,t*1.718,.403,r,.202,.203,.174,.035);U(e,S.dark,t*1.53,.52,-.115,.214,.092,1.833,.038);for(let r of[-.918,.726])re(e,S.alum,t*1.53,.572,r,.064,.038,0);U(e,S.charcoal,t*1.312,.79,mi.z,.163,.627,.673,.068),re(e,S.titanium,t*1.305,mi.y,mi.z,.335,.176).rotation.set(0,0,-Re),re(e,S.dark,t*1.374,mi.y,mi.z,.303,.06,0,48).rotation.z=Re;for(let r=0;r<12;r++){let a=r*mt/12;U(e,r?S.steel:S.light,t*1.406,mi.y+.274*Math.cos(a),mi.z+.274*Math.sin(a),.009,.042,.014).rotation.x=a}U(e,S.alum,t*1.307,.584,-.627,.226,.127,.756,.042)}for(let t of[-.66,.576])re(e,S.steel,1.81,.025,t,.127,.262).rotation.set(0,0,-Re);Is(e,S.chrome,[[1.875,.025,-.66],[2.06,.025,-.66],[2.124,.025,-.532],[2.124,.025,.455],[2.06,.025,.576],[1.875,.025,.576]],.053),U(e,S.yellow,2.129,.025,-.034,.162,.183,.724,.037),li(e,zo.name,c6,2.212,.025,-.035,.53,.117,Re),ko(e,-1.569,.431,1.018,.136)}function m6(e){re(e,S.rubber,0,0,0,ki.r-.003,2.165,Re,56);for(let t of[-1,1]){let i=t*1.002;re(e,S.steel,0,0,i,ki.r-.001,.093,Re,40),re(e,S.alum,0,0,t*1.139,.11,.245,Re,32),re(e,S.charcoal,0,0,t*1.265,.181,.103,Re,48),ge(e,S.brass,0,0,t*1.319,.151,.103,.02,.005,Re,40),re(e,S.steel,0,0,t*1.328,.083,.046,Re,24);for(let r=0;r<8;r++){let a=(r+.5)*mt/8;re(e,S.ceramic,-ki.r*Math.cos(a),ki.r*Math.sin(a),i,.014,.034,0,10,.018).rotation.z=Re-a}for(let r=0;r<24;r++){let a=r*mt/24;U(e,r===1?S.yellow:S.steel,.179*Math.sin(a),.179*Math.cos(a),t*1.265,.02,.019,.095,0,-a)}U(e,S.yellow,0,.113,t*1.339,.04,.116,.024,.004)}}function g6(e,t){U(e,S.steel,0,.524,.535,2.796,.081,.835,.043),U(e,S.black,0,.555,.51,2.59,.047,.766,.013),U(e,S.charcoal,0,.889,Lr.z-.024,2.182,.115,.041,.01),U(e,S.charcoal,0,.669,.494,2.139,.181,.033,.009),U(e,S.alum,0,.749,.517,2.116,.024,.035,.006),U(t,S.rubber,0,0,Lr.z+.016,2.237,.076,.015,.004),U(t,S.red,0,-.032,Lr.z+.023,2.16,.01,.003);for(let i of[-1,1])U(t,S.alum,i*1.097,0,Lr.z+.031,.062,.104,.022,.006);for(let[i,r,a]of[[.68,.65,.034],[.802,.65,.024],[.591,.816,.016]])re(e,S.chrome,0,i,r,a,2.46,0,32).rotation.z=-Re;for(let i of[-1,1]){let r=i*1.16;U(e,S.charcoal,r,.682,.341,.106,.34,.38,.03),U(e,S.titanium,r,.72,.652,.171,.335,.346,.04),U(e,S.rubber,i*1.126,.862,.495,.103,.161,.156,.015),U(e,S.alum,i*1.115,.951,.489,.117,.028,.173,.011),U(e,S.yellow,r,.879,.708,.145,.061,.156,.016);for(let a of[.68,.802])re(e,S.black,i*1.078,a,.65,.049,.069,0,20).rotation.z=Re,di(e,r,a,.827,.029);for(let a=0;a<4;a++)U(e,S.steel,r-.046+a*.031,.91,.731,.011,.006,.067)}U(e,S.charcoal,0,.571,.912,2.53,.102,.145,.018),U(e,S.alum,0,.625,.91,2.331,.009,.108,.003);for(let i=0;i<31;i++){let r=Dr(i*.5);U(e,S.dark,r,.632,.908,.009,.004,i%2?.027:i%8?.051:.09)}for(let i of[-1,1]){U(e,S.yellow,i*1.013,.634,.91,.238,.016,.116,.004);for(let r=-1;r<2;r++)U(e,S.black,i*1.013+r*.06,.644,.91,.03,.006,.116).rotation.y=-.39}}function v6(e,t){for(let i of[.68,.802]){re(e,S.titanium,0,i,.65,.059,.313,0,32).rotation.z=Re;for(let r of[-.143,.143])re(e,S.alum,r,i,.65,.061,.02,0,32).rotation.z=Re}U(e,S.black,0,.755,.718,.219,.214,.145,.017),U(e,S.yellow,0,.736,.804,.214,.155,.062,.023);for(let i of[-.08,.08])di(e,i,.733,.837,.018);U(e,S.black,0,.729,.836,.09,.04,.005,.003),U(e,S.light,0,.729,.84,.054,.015,.005),U(e,S.charcoal,0,.89,.76,.214,.116,.233,.026);for(let i of[-.099,.099])U(e,S.steel,i,.904,.704,.02,.116,.144,.006),U(e,S.yellow,i,.941,.704,.026,.019,.123,.004);U(t,S.brass,0,0,-.076,.081,.071,.162,.017),U(t,S.black,0,0,-.161,.071,.079,.025,.006),U(t,S.alum,0,.012,.024,.131,.119,.122,.012),U(t,S.yellow,0,.095,-.021,.141,.079,.214,.011),U(t,S.dark,0,.136,.004,.021,.004,.131),U(t,S.yellow,0,.032,.203,.105,.136,.071,.014),U(t,S.steel,0,.032,.155,.047,.075,.095,.012),U(t,S.rubber,0,.029,.24,.039,.082,.006)}function _6(){let e=new zt,t=xt(e),i=xt(e),r=xt(e),a=xt(e),o=xt(e),s=xt(e),n=xt(e);for(let v of[r,o,s,n])v.userData.moving=!0;p6(t),g6(t,n),m6(a),f6(i),v6(o,s),i.position.set(0,mi.y,mi.z),i.rotation.y=Re,a.position.set(0,ki.y,ki.z),a.rotation.y=Re;let l=d6(t),u=h6(e,t,r),h=(v,m,p)=>{let x=S.enamel.clone();return x.color.setHex(m),x.emissive.setHex(p),re(t,x,.716,v,1.142,.043,.015)},c=h(-.24,8857604,16739332),d=h(-.056,1585969,8716252);Ho(e);let f=n6(e);function g({x:v=Dr(0),feed:m=0,lag:p=0,flick:x=0,press:b=0,hit:y=0,impacts:w,time:A,driveAngle:M=0,reelAngle:E=0}={}){a.rotation.z=M,i.rotation.z=E,o.position.x=v,n.position.y=Lr.y-.096*(1-Math.min(1,y*1.55)),s.position.set(v,Lr.y+.014*(1-y),.748-.092*y),u(v,b),c.material.emissiveIntensity=.04+2.5*Math.max(b,Math.min(1,p*5)),d.material.emissiveIntensity=.015+1.64*y,f.feed(m,p,x,w,A)}return g(),{model:e,screen:l,sheet:f,pose:g}}var Fc={strike:.109,back:.115,line:.356,issue:1.41},Oc=.052,Ur=(e,t,i)=>fi((e-t)/i),ao=(e,t,i)=>e<t||e>t+i?0:Math.sin((e-t)/i*Math.PI)**2,x6=e=>2*Ur(e,.105,.244)+6*Ur(e,.698,.464),y6=e=>Ur(e,.365,.308),K1=(e,t)=>e==="issue"?x6(t):e==="line"?Ur(t,.026,.201):0,Q1=()=>{},M6=class{constructor(e=Q1,t=Q1){this.mark=e,this.sound=t,this.queue=[],this.reset()}reset(){this.queue.length=0,this.action=null,this.col=this.feed=this.take=this.driveAngle=this.reelAngle=this.lag=0,this.flick=this.hit=this.press=this.response=this.beam=0,this.x=Dr(0),this.time=0,this.impacts=[],this.tail=1}get moving(){return!!this.action||this.queue.length>0||this.tail<.27}push(e,t=1){if(e==="proof"){if(this.moving)return;this.queue.push(...Array.from({length:7},()=>({kind:"strike",steps:1,demo:!0})),{kind:"issue",steps:1,demo:!0});return}if(Object.hasOwn(Fc,e)){if(this.queue=this.queue.filter(i=>!i.demo),e==="strike"||e==="back"){let i=Math.max(1,Math.min(6,Math.round(t)||1)),r=this.queue.at(-1);if(r?.kind===e&&this.queue.length>=2){r.steps=Math.min(16,r.steps+i);return}i>1&&this.queue.length<2&&(this.queue.push({kind:e,steps:1}),i--),this.queue.push({kind:e,steps:i})}else this.queue.push({kind:e,steps:1});if(this.queue.length>6){let i=this.queue.findIndex(r=>r.kind!=="issue");this.queue.splice(i<0?0:i,1)}}}begin(){let e=this.queue.shift();if(e.time=0,e.row=Math.round(this.feed/.136),e.start=this.x,e.print=-1,e.at=this.time,e.kind==="strike"){let t=e.steps-(16-this.col);t>0&&this.queue.unshift({kind:"strike",steps:t,demo:e.demo}),e.steps=Math.min(e.steps,16-this.col),e.from=this.col,this.col+=e.steps,this.col>=16&&this.queue.unshift({kind:"line",steps:1,demo:e.demo})}else e.kind==="back"?this.col=Math.max(0,this.col-e.steps):this.col=0;e.end=Dr(Math.min(this.col,15)),this.action=e,this.sound(e.kind)}frame(e){let{kind:t,time:i,row:r,start:a,end:o}=e,s=t==="issue",n=t==="line",l=t==="strike",u=K1(t,i),h=K1(t,i-(s?.069:.052));if(this.feed=(r+u)*.136,this.take=(r+h)*.136,this.lag=this.feed-this.take,this.driveAngle=-this.feed/ki.r,this.reelAngle=-this.take/mi.r,this.press=s?ao(i,0,.208):0,this.beam=0,s){let c=y6(i);this.x=He(a,o,Ur(i,.052,.234))+S6*(c-Ur(i,.727,.274)),this.beam=Ur(i,.335,.056)*(1-Ur(i,.667,.053)),this.hit=this.beam*(.8+.19*Math.cos(c*Math.PI*30)),i>=.36&&e.print!==1&&(this.mark("issue",r+2,c),e.print<0&&this.sound("scan"),e.print=c),i>=.7&&!e.exit&&(e.exit=!0,this.sound("out")),i>=1.175&&!e.brake&&(e.brake=!0,this.sound("brake")),this.response=Math.max(this.beam,this.press,ao(i,.656,.615))}else this.x=He(a,o,n?Ur(i,.01,.237):l?Ur(i,Oc+.003,.054):Ur(i,0,.077)),this.hit=l?ao(i,.001,.102):0,l&&i>=Oc&&e.print<0&&(this.impacts.push({x:a,start:e.at+Oc}),this.mark("strike",r,e.from,e.steps),e.print=1),this.response=Math.max(this.hit,n?ao(i,0,.313):ao(i,0,.107)*.71);this.flick=s?.046*Math.sin(17*i)*ao(i,0,1.4):n?.043*Math.sin(21*i)*ao(i,0,.356):(l?0:.017)*Math.sin(i*40)*Math.sin(i*Math.PI/Fc[t]),this.tail=0,this.lastImpulse=n||s?.22:l?1:.36}step(e){let t=Math.max(0,e);for(;t>0&&(this.action||this.queue.length);){this.action||this.begin();let i=this.action,r=Fc[i.kind],a=Math.min(r-i.time,t);i.time+=a,this.time+=a,t-=a,r-i.time<1e-8&&(i.time=r,this.action=null),this.frame(i)}for(this.time+=t;this.impacts.length&&this.time-this.impacts[0].start>.336;)this.impacts.shift();if(!this.action&&t>0&&this.tail<.27){this.tail=Math.min(.27,this.tail+t),this.tail===.27&&(this.impacts.length=0);let i=this.lastImpulse*(1-this.tail/.27)**2;this.flick=this.lastImpulse===1?0:.023*Math.sin(45*this.tail)*i,this.response=.32*Math.sin(15*this.tail)*i}return this.moving}},S6=Dr(15)-Dr(0);function b6(e,t,i){let r=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!r)throw new Error("WebGL 2");let a=new Ph({canvas:e,context:r,alpha:!0,antialias:!0});a.toneMapping=on,a.toneMappingExposure=.956,a.setClearColor(0,0);let o=new No(-3,3,3,-3,.1,40);o.position.set(0,0,12);let s=new Sn,n=new zt,l=cf(a,s,i,!0),{model:u,screen:h,sheet:c,pose:d}=_6();l.install(u),u.position.set(-.071,-.406,0),s.add(n),n.add(u);let f=!1,g=!1,v=!1,m=!1,p=0,x=!0,b=!1,y=!1,w=!1,A=new M6(c.mark,W=>{W==="issue"&&(b=!0),W==="brake"&&(b=!1),f&&!g&&t({sound:W})}),M=new Vt(0,2.16,.79),E=new Vt(0,2.28,.86),R=new Vt(0,2.19,.85),N=[M,E,R];function P(){A.reset(),c.setSite(p),R.snap(0),b=!1,x=!0,w&&(t({busy:!1}),w=!1)}let I=z4(W=>{if(!f||m||l.develop(o,z))return;let ee=A.moving;if(g)for(let se of N)se.snap(0);else{ee&&A.step(W),A.moving||(b=!1),R.target=b?1:0;for(let se of N)se.step(W)}let me=R.value;n.rotation.set(.349+E.value*.105+me*.064,-.479+M.value*.174+me*.152,-.073-M.value*.017+me*.04,"ZXY"),n.scale.setScalar(1+me*(y?.006:.066)),n.position.y=-me*(y?.043:.092),(x||ee)&&(d(A),h(p,A),x=!1),l.expose(u),a.render(s,o),v||(v=!0,t("ready"));let J=A.moving||N.some(se=>se.moving);return w&&!A.moving&&(w=!1,t({busy:!1})),J}),z=()=>{f&&!m&&I()};function D(W,ee,me){if(!W||!ee)return;y=ee<240;let J=Math.max(4.81/W,4.07/ee);o.left=-W*.5*J,o.right=-o.left,o.top=ee*.5*J,o.bottom=-o.top,o.updateProjectionMatrix(),a.setPixelRatio(Math.min(2.4,Math.max(me,y?2.1:W>=1040?1:1.27),1580/Math.max(W,ee))),a.setSize(W,ee,!1),z()}function B({reduced:W}){g=W,g&&P(),z()}function K(W){W!==p&&(p=W,P()),z()}function G(W,ee){g||(M.target=W,E.target=ee,z())}function te(W,ee=1){if(!(g||!f||m)){if(W==="proof"){if(A.moving)return;b=!0}A.push(W,ee),w||(w=!0,t({busy:!0})),z()}}function Y(W){f=W,W?z():(I.stop(),(A.moving||b)&&P())}return e.addEventListener("webglcontextlost",()=>{m=!0,I.stop(),t("lost")}),{resize:D,setState:B,activate:Y,show:K,point:G,tap:te}}return Ci(gi)})();return gt}function R6(gt,Mi){let Zi;self.onmessage=({data:_r})=>{try{_r.op==="init"?Zi=gt[Mi](_r.canvas,oi=>self.postMessage(oi),_r.sky):Zi&&Zi[_r.op](..._r.args)}catch(oi){self.postMessage({error:oi.message})}}}function Tp(){let gt=document.createElement("canvas");return gt.setAttribute("aria-hidden","true"),gt.style.visibility="hidden",gt}var Ap;function Hc(gt,Mi,Zi,_r){let oi=Tp(),at,Wi,Ci,gi=!1,Qt=!1,Fr=Mi==="createDiorama"?void 0:window.fieldLights,Or=new Map;function or(){at?.terminate(),at=null,Wi&&URL.revokeObjectURL(Wi),Wi=null}function zr(){gi||(gi=!0,or(),oi.remove(),gt.dataset.renderer="still",Zi())}function xr(ht){if(!gi){if(ht==="lost"||ht.lost){zr();return}if(ht.error){Zt();return}!Qt&&(ht==="ready"||ht.frame)&&(Wi&&URL.revokeObjectURL(Wi),Wi=null,Qt=!0,oi.style.visibility="visible",gt.dataset.renderer=at?"worker":"main"),_r(ht)}}function sr(ht,...Rt){if(!gi){if(["resize","setState","show","activate"].includes(ht)&&Or.set(ht,Rt),at)at.postMessage({op:ht,args:Rt},ht==="samples"?[Rt[1].buffer]:[]);else if(Ci)try{Ci[ht](...Rt)}catch{zr()}}}function Zt(){if(gi)return;if(Ci||Qt){zr();return}or();let ht=oi;oi=Tp(),ht.replaceWith(oi);try{Ap??=kc(),Ci=Ap[Mi](oi,xr,Fr);for(let Rt of["resize","setState","show","activate"])Or.has(Rt)&&Ci[Rt](...Or.get(Rt))}catch{zr()}}if(gt.append(oi),gt.dataset.renderer="starting",typeof Worker=="function"&&typeof OffscreenCanvas=="function"&&oi.transferControlToOffscreen)try{let ht=["(",R6.toString(),")((",kc.toString(),")(),",JSON.stringify(Mi),");"];Wi=URL.createObjectURL(new Blob(ht,{type:"text/javascript"}));let Rt=new Worker(Wi,{name:Mi==="createDiorama"?"\u5EFA\u7B51\u603B\u56FE":Mi==="createRecorder"?"\u7EB8\u5E26\u8BB0\u5F55\u4EEA":"\u4E09\u7EF4\u5C55\u53F0"});at=Rt,at.onmessage=$r=>{Rt===at&&xr($r.data)},at.onerror=$r=>{$r.preventDefault(),Rt===at&&Zt()};let yr=oi.transferControlToOffscreen();at.postMessage({op:"init",canvas:yr,sky:Fr},[yr])}catch{Zt()}else Zt();return{send:sr,get dead(){return gi}}}function P6(gt,Mi,Zi,_r){let oi=!1,at=null,Wi,Ci=null,gi=new Map,Qt={scale:1,x:0,y:0},Fr=()=>Or(1,0,0);function Or(Ae,et,vi,Xi=!1){(!gt.clientWidth||!gt.clientHeight)&&(Ae=1);let qi=gt.clientWidth||1,nr=gt.clientHeight||1,tn=.485*(Ae-1)*Math.min(qi,nr),rn=(an,ss)=>Math.max(-ss,Math.min(ss,an));Qt.scale=Ae,Qt.x=rn(et,tn/qi),Qt.y=rn(vi,tn/nr),ht.send("dolly",Ae,Qt.x,Qt.y,Xi),gt.dispatchEvent(new CustomEvent("modelzoom",{detail:Ae}))}let or=(Ae,et)=>{let vi=gt.getBoundingClientRect();return[(Ae-vi.x)/vi.width-.5,(et-vi.y)/vi.height-.5]},zr=(Ae,et,vi=[0,0],Xi=vi,qi=!1)=>{let nr=Math.max(1,Math.min(2.8,Ae.scale*et));nr>1&&os(),Or(nr,Xi[0]-(vi[0]-Ae.x)*nr/Ae.scale,Xi[1]-(vi[1]-Ae.y)*nr/Ae.scale,qi)},xr=()=>{let[Ae,et]=gi.values();return{center:or((Ae.x+et.x)*.5,(Ae.y+et.y)*.5),gap:Math.max(7,Math.hypot(Ae.x-et.x,Ae.y-et.y))}},sr=(Ae,et=!1)=>({x:Ae.clientX,y:Ae.clientY,id:Ae.pointerId,t:Ae.timeStamp,vx:0,vy:0,pending:et,moved:et}),Zt={auto:!1,reduced:!1,parts:!1,cloud:!1},ht=Hc(gt,"createRenderer",()=>{Wi?.disconnect(),Mi()},Ae=>{Ae==="ready"?Zi():_r?.(Ae)}),{send:Rt}=ht;function yr(){let Ae=gt.clientWidth,et=gt.clientHeight;Ae&&et&&(Rt("resize",Ae,et,devicePixelRatio||1),Qt.scale!==1&&Or(Qt.scale,Qt.x,Qt.y,!0))}let $r=Ae=>{Zt=Ae,Rt("setState",Ae)},$s=Ae=>Rt("show",Ae);function en(Ae){ht.dead||oi===Ae||(oi=Ae,Ae?yr():(at=Ci=null,gi.clear()),Rt("activate",Ae))}function os(){Zt.auto&&gt.dispatchEvent(new Event("manualrotate"))}gt.addEventListener("pointerdown",Ae=>{if(Ae.button||!oi||ht.dead||gi.size>1)return;let et=sr(Ae);if(gi.set(Ae.pointerId,et),gt.setPointerCapture(Ae.pointerId),gi.size===2){Ci={...xr(),start:{...Qt}},at=null,Rt("rotate",0,0,!1);return}at=et}),gt.addEventListener("pointermove",Ae=>{let et=gi.get(Ae.pointerId);if(!et)return;let vi=Ae.clientX-et.x,Xi=Ae.clientY-et.y;if(Ci){et.x=Ae.clientX,et.y=Ae.clientY,et.moved=!0;let qi=xr();zr(Ci.start,qi.gap/Ci.gap,Ci.center,qi.center,!0);return}if(!(et!==at||Math.abs(vi)+Math.abs(Xi)<(at.moved?1:3))){if(at.moved=!0,os(),Qt.scale>1&&(Ae.shiftKey||at.pending))Or(Qt.scale,Qt.x+vi/gt.clientWidth,Qt.y+Xi/gt.clientHeight,!0),at.vx=at.vy=0;else{let qi=Math.PI*1.8/Math.min(gt.clientWidth,gt.clientHeight)/Math.sqrt(Qt.scale);Rt("rotate",vi*qi,Xi*qi,!0);let nr=Math.max(7,Ae.timeStamp-at.t);at.vx=.44*at.vx+.56*vi*qi/nr,at.vy=.44*at.vy+.56*Xi*qi/nr}at.x=Ae.clientX,at.y=Ae.clientY,at.t=Ae.timeStamp}});let Ma=Ae=>{if(!gi.delete(Ae.pointerId))return;if(Ci){Ci=null,at=gi.values().next().value,at&&(at.pending=at.moved=!0,at.vx=at.vy=0);return}if(!at||at.id!==Ae.pointerId)return;let et=Math.hypot(at.vx,at.vy),Xi=!Zt.reduced&&Ae.type==="pointerup"&&Ae.timeStamp-at.t<88?Math.min(115,1.12/(et+1e-4)):0;Rt("rotate",at.vx*Xi,at.vy*Xi,!1),!at.moved&&Ae.type==="pointerup"&&document.body.classList.contains("clean")&&window.dispatchEvent(new Event("showcontrols")),at=null};for(let Ae of["pointerup","pointercancel","lostpointercapture"])gt.addEventListener(Ae,Ma);return gt.addEventListener("wheel",Ae=>{if(!oi||ht.dead||Ae.metaKey||Ae.ctrlKey||!Ae.deltaY)return;Ae.preventDefault();let et=Math.min(180,Math.max(-180,Ae.deltaY*(Ae.deltaMode?30:1)));zr(Qt,Math.exp(-et*.00222),or(Ae.clientX,Ae.clientY))},{passive:!1}),gt.addEventListener("keydown",Ae=>{if(!oi||ht.dead||Ae.metaKey||Ae.altKey||Ae.ctrlKey)return;let et=Ae.key.toLowerCase();if(et==="+"||et==="="||et==="-"||et==="0"){Ae.preventDefault(),et==="0"?Fr():zr(Qt,et==="-"?1/1.2:1.2);return}["w","a","s","d"].includes(et)&&(os(),Ae.preventDefault(),Rt("rotate",et==="a"?-.23:et==="d"?.23:0,et==="w"?-.23:et==="s"?.23:0,!1))}),ht.dead||(Wi=new ResizeObserver(yr),Wi.observe(gt)),{setState:$r,show:$s,activate:en,restore:Fr,review:(Ae,et)=>Rt("review",Ae,et),reset:()=>{Fr(),Rt("reset")},align:(Ae,et)=>{Fr(),Rt("align",Ae,et)}}}window.FieldStudio=P6;window.FieldArchitecture=(gt,Mi,Zi)=>Hc(gt,"createDiorama",Mi,Zi);window.FieldRecorder=(gt,Mi,Zi)=>Hc(gt,"createRecorder",Mi,Zi);})();
