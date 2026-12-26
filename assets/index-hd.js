var Jr,$r,Qr,ea,ur,ta;(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(let r of i)if(r.type==="childList")for(let a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function t(i){var r;if(i.ep)return;i.ep=!0;let a=(r={},i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),r.credentials=i.crossOrigin==="use-credentials"?"include":i.crossOrigin==="anonymous"?"omit":"same-origin",r);fetch(i.href,a).catch(()=>{})}})();var Sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},br={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ei=1e3,wi=1001,Kn=1002,Nt=1003,lo=1004,uc=1005,Kt=1006,dc=1007,Wa=1008,zi=1009,pc=1010,fc=1011,ho=1012,mc=1013,Zi=1014,pa=1015,ki=1016,co=1017,uo=1018,Zn=1020,gc=35902,vc=35899,_c=1021,xc=1022,Xa=1023,fa=1026,ja=1027,po=1028,fo=1029,qa=1030,mo=1031,go=1033,Mc=33776,yc=33777,Sc=33778,bc=33779,Tc=35840,Ec=35841,wc=35842,Ac=35843,Rc=36196,Cc=37492,Pc=37496,Lc=37488,Nc=37489,Ic=37490,Dc=37491,Uc=37808,Oc=37809,Fc=37810,Bc=37811,zc=37812,kc=37813,Gc=37814,Hc=37815,Vc=37816,Wc=37817,Xc=37818,jc=37819,qc=37820,Yc=37821,Kc=36492,Zc=36494,Jc=36495,$c=36283,Qc=36284,eu=36285,tu=36286,Ya=2300,Jn=2301,$n=2302,vo=2303,_o=2400,xo=2401,Mo=2402,iu=3200,Mt="srgb",Qn="srgb-linear",Ka="linear",Za="srgb",es=7680,ru=35044,Ji=2e3;function Ja(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var yo={};function So(...e){let t="THREE."+e.shift();console.log(t,...e)}function bo(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Fe(...e){e=bo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ue(...e){e=bo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ti(...e){let t=e.join(" ");t in yo||(yo[t]=!0,Fe(...e))}var au={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},It="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),To=1234567,ma=Math.PI/180,ga=180/Math.PI;function $i(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(It[e&255]+It[e>>8&255]+It[e>>16&255]+It[e>>24&255]+"-"+It[t&255]+It[t>>8&255]+"-"+It[t>>16&15|64]+It[t>>24&255]+"-"+It[i&63|128]+It[i>>8&255]+"-"+It[i>>16&255]+It[i>>24&255]+It[r&255]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]).toLowerCase()}function qe(e,t,i){return Math.max(t,Math.min(i,e))}function ts(e,t){return(e%t+t)%t}function va(e,t,i){return(1-i)*e+i*t}function $a(e){return 2**Math.floor(Math.log2(e))}function is(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127}}function Eo(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=is(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function wo(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=is(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var nu={DEG2RAD:ma,RAD2DEG:ga,generateUUID:$i,clamp:qe,euclideanModulo:ts,mapLinear:function(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)},inverseLerp:function(e,t,i){return e===t?0:(i-e)/(t-e)},lerp:va,damp:function(e,t,i,r){return va(e,t,1-Math.exp(-i*r))},pingpong:function(e,t=1){return t-Math.abs(ts(e,t*2)-t)},smoothstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*(3-2*e)},smootherstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(To=e);let t=To+=1831565813;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ma},radToDeg:function(e){return e*ga},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:$a,setQuaternionFromProperEuler:function(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),p=s((t-r)/2),f=n((r-t)/2),d=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*p,o*h);break;case"YZY":e.set(l*p,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*p,o*c,o*h);break;case"XZX":e.set(o*c,l*d,l*f,o*h);break;case"YXY":e.set(l*f,o*c,l*d,o*h);break;case"ZYZ":e.set(l*d,l*f,o*c,o*h);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}},normalize:wo,denormalize:Eo},le=(Jr=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jr.prototype.isVector2=!0,Jr),Ai=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],p=a[n+1],f=a[n+2],d=a[n+3];if(c!==d||o!==u||l!==p||h!==f){let m=o*u+l*p+h*f+c*d;m<0&&(u=-u,p=-p,f=-f,d=-d,m=-m);let E=1-s;if(m<.9995){let S=Math.acos(m),M=Math.sin(S);E=Math.sin(E*S)/M,s=Math.sin(s*S)/M,o=o*E+u*s,l=l*E+p*s,h=h*E+f*s,c=c*E+d*s}else{o=o*E+u*s,l=l*E+p*s,h=h*E+f*s,c=c*E+d*s;let S=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=S,l*=S,h*=S,c*=S}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],p=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*p-l*u,e[t+1]=o*f+h*u+l*c-s*p,e[t+2]=l*f+h*p+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),p=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c-u*p*f;break;case"YXZ":this._x=u*h*c+l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c+u*p*f;break;case"ZXY":this._x=u*h*c-l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c-u*p*f;break;case"ZYX":this._x=u*h*c-l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c+u*p*f;break;case"YZX":this._x=u*h*c+l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c-u*p*f;break;case"XZY":this._x=u*h*c-l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c+u*p*f;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-l)*p,this._z=(n-r)*p}else if(i>s&&i>c){let p=2*Math.sqrt(1+i-s-c);this._w=(h-o)/p,this._x=.25*p,this._y=(r+n)/p,this._z=(a+l)/p}else if(s>c){let p=2*Math.sqrt(1+s-i-c);this._w=(a-l)/p,this._x=(r+n)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+c-i-s);this._w=(n-r)/p,this._x=(a+l)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=i,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=($r=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ao.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ao.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this.z=qe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this.z=qe(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return rs.copy(this).projectOnVector(t),this.sub(rs)}reflect(t){return this.sub(rs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$r.prototype.isVector3=!0,$r),rs=new U,Ao=new Ai,We=(Qr=class{constructor(t,i,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],p=r[2],f=r[5],d=r[8],m=a[0],E=a[3],S=a[6],M=a[1],_=a[4],T=a[7],x=a[2],b=a[5],P=a[8];return n[0]=s*m+o*M+l*x,n[3]=s*E+o*_+l*b,n[6]=s*S+o*T+l*P,n[1]=h*m+c*M+u*x,n[4]=h*E+c*_+u*b,n[7]=h*S+c*T+u*P,n[2]=p*m+f*M+d*x,n[5]=p*E+f*_+d*b,n[8]=p*S+f*T+d*P,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,p=o*l-c*n,f=h*n-s*l,d=i*u+r*p+a*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(a*h-c*r)*m,t[2]=(o*r-a*s)*m,t[3]=p*m,t[4]=(c*i-a*l)*m,t[5]=(a*n-o*i)*m,t[6]=f*m,t[7]=(r*l-h*i)*m,t[8]=(s*i-r*n)*m,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(as.makeScale(t,i)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(as.makeRotation(-t)),this}translate(t,i){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(as.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qr.prototype.isMatrix3=!0,Qr),as=new We,Ro=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rt=(function(){let e={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer==="srgb"&&(a.r=Ri(a.r),a.g=Ri(a.g),a.b=Ri(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(a.r=Tr(a.r),a.g=Tr(a.g),a.b=Tr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?Ka:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Qn]:{primaries:t,whitePoint:r,transfer:Ka,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:t,whitePoint:r,transfer:Za,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),e})();function Ri(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Er,su=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=Ja("canvas")),Er.width=e.width,Er.height=e.height;let r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ri(a[n]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ou=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ss(r[n].image)):a.push(ss(r[n]))}else a=ss(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ss(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?su.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var lu=0,os=new U,Zt=class Hn extends Gi{constructor(t=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=wi,a=wi,n=Kt,s=Wa,o=Xa,l=zi,h=Hn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=$i(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];a===void 0?Fe(`Texture.setValues(): property '${i}' does not exist.`):a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x-=Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Kn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y-=Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Kn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=300,Zt.DEFAULT_ANISOTROPY=1;var gt=(ea=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=qe(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],p=s[9],f=s[2],d=s[6],m=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(p-d)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(p+d)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let S=(o+1)/2,M=(u+1)/2,_=(m+1)/2,T=(l+c)/4,x=(h+f)/4,b=(p+d)/4;return S>M&&S>_?S<.01?(r=0,n=a=.707106781):(r=Math.sqrt(S),a=T/r,n=x/r):M>_?M<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(M),r=T/a,n=b/a):_<.01?(a=r=.707106781,n=0):(n=Math.sqrt(_),r=x/n,a=b/n),this.set(r,a,n,i),this}let E=Math.sqrt((d-p)*(d-p)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(E)<.001&&(E=1),this.x=(d-p)/E,this.y=(h-f)/E,this.z=(c-l)/E,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this.z=qe(this.z,t.z,i.z),this.w=qe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this.z=qe(this.z,t,i),this.w=qe(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea.prototype.isVector4=!0,ea),hu=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Zt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cu=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=(ur=class{constructor(t,i,r,a,n,s,o,l,h,c,u,p,f,d,m,E){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,p,f,d,m,E)}set(t,i,r,a,n,s,o,l,h,c,u,p,f,d,m,E){let S=this.elements;return S[0]=t,S[4]=i,S[8]=r,S[12]=a,S[1]=n,S[5]=s,S[9]=o,S[13]=l,S[2]=h,S[6]=c,S[10]=u,S[14]=p,S[3]=f,S[7]=d,S[11]=m,S[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ur().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1)):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2)),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/wr.setFromMatrixColumn(t,0).length(),n=1/wr.setFromMatrixColumn(t,1).length(),s=1/wr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let p=s*c,f=s*u,d=o*c,m=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=f+d*h,i[5]=p-m*h,i[9]=-o*l,i[2]=m-p*h,i[6]=d+f*h,i[10]=s*l}else if(t.order==="YXZ"){let p=l*c,f=l*u,d=h*c,m=h*u;i[0]=p+m*o,i[4]=d*o-f,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=f*o-d,i[6]=m+p*o,i[10]=s*l}else if(t.order==="ZXY"){let p=l*c,f=l*u,d=h*c,m=h*u;i[0]=p-m*o,i[4]=-s*u,i[8]=d+f*o,i[1]=f+d*o,i[5]=s*c,i[9]=m-p*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let p=s*c,f=s*u,d=o*c,m=o*u;i[0]=l*c,i[4]=d*h-f,i[8]=p*h+m,i[1]=l*u,i[5]=m*h+p,i[9]=f*h-d,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let p=s*l,f=s*h,d=o*l,m=o*h;i[0]=l*c,i[4]=m-p*u,i[8]=d*u+f,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*u+d,i[10]=p-m*u}else if(t.order==="XZY"){let p=s*l,f=s*h,d=o*l,m=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=p*u+m,i[5]=s*c,i[9]=f*u-d,i[2]=d*u-f,i[6]=o*c,i[10]=m*u+p}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,du)}lookAt(t,i,r){let a=this.elements;return Vt.subVectors(t,i),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Hi.crossVectors(r,Vt),Hi.lengthSq()===0&&(Math.abs(r.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Hi.crossVectors(r,Vt)),Hi.normalize(),Qa.crossVectors(Vt,Hi),a[0]=Hi.x,a[4]=Qa.x,a[8]=Vt.x,a[1]=Hi.y,a[5]=Qa.y,a[9]=Vt.y,a[2]=Hi.z,a[6]=Qa.z,a[10]=Vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],p=r[9],f=r[13],d=r[2],m=r[6],E=r[10],S=r[14],M=r[3],_=r[7],T=r[11],x=r[15],b=a[0],P=a[4],N=a[8],D=a[12],k=a[1],L=a[5],H=a[9],q=a[13],X=a[2],W=a[6],G=a[10],O=a[14],te=a[3],ye=a[7],pe=a[11],ie=a[15];return n[0]=s*b+o*k+l*X+h*te,n[4]=s*P+o*L+l*W+h*ye,n[8]=s*N+o*H+l*G+h*pe,n[12]=s*D+o*q+l*O+h*ie,n[1]=c*b+u*k+p*X+f*te,n[5]=c*P+u*L+p*W+f*ye,n[9]=c*N+u*H+p*G+f*pe,n[13]=c*D+u*q+p*O+f*ie,n[2]=d*b+m*k+E*X+S*te,n[6]=d*P+m*L+E*W+S*ye,n[10]=d*N+m*H+E*G+S*pe,n[14]=d*D+m*q+E*O+S*ie,n[3]=M*b+_*k+T*X+x*te,n[7]=M*P+_*L+T*W+x*ye,n[11]=M*N+_*H+T*G+x*pe,n[15]=M*D+_*q+T*O+x*ie,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],f=t[14],d=t[3],m=t[7],E=t[11],S=t[15],M=l*f-h*p,_=o*f-h*u,T=o*p-l*u,x=s*f-h*c,b=s*p-l*c,P=s*u-o*c;return i*(m*M-E*_+S*T)-r*(d*M-E*x+S*b)+a*(d*_-m*x+S*P)-n*(d*T-m*b+E*P)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],f=t[11],d=t[12],m=t[13],E=t[14],S=t[15],M=i*o-r*s,_=i*l-a*s,T=i*h-n*s,x=r*l-a*o,b=r*h-n*o,P=a*h-n*l,N=c*m-u*d,D=c*E-p*d,k=c*S-f*d,L=u*E-p*m,H=u*S-f*m,q=p*S-f*E,X=M*q-_*H+T*L+x*k-b*D+P*N;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/X;return t[0]=(o*q-l*H+h*L)*W,t[1]=(a*H-r*q-n*L)*W,t[2]=(m*P-E*b+S*x)*W,t[3]=(p*b-u*P-f*x)*W,t[4]=(l*k-s*q-h*D)*W,t[5]=(i*q-a*k+n*D)*W,t[6]=(E*T-d*P-S*_)*W,t[7]=(c*P-p*T+f*_)*W,t[8]=(s*H-o*k+h*N)*W,t[9]=(r*k-i*H-n*N)*W,t[10]=(d*b-m*T+S*M)*W,t[11]=(u*T-c*b-f*M)*W,t[12]=(o*D-s*L-l*N)*W,t[13]=(i*L-r*D+a*N)*W,t[14]=(m*_-d*x-E*M)*W,t[15]=(c*x-u*_+p*M)*W,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,p=n*h,f=n*c,d=n*u,m=s*c,E=s*u,S=o*u,M=l*h,_=l*c,T=l*u,x=r.x,b=r.y,P=r.z;return a[0]=(1-(m+S))*x,a[1]=(f+T)*x,a[2]=(d-_)*x,a[3]=0,a[4]=(f-T)*b,a[5]=(1-(p+S))*b,a[6]=(E+M)*b,a[7]=0,a[8]=(d+_)*P,a[9]=(E-M)*P,a[10]=(1-(p+m))*P,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=wr.set(a[0],a[1],a[2]).length(),o=wr.set(a[4],a[5],a[6]).length(),l=wr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ii.copy(this);let h=1/s,c=1/o,u=1/l;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,i.setFromRotationMatrix(ii),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Ji,l=!1){let h=this.elements,c=2*n/(i-t),u=2*n/(r-a),p=(i+t)/(i-t),f=(r+a)/(r-a),d,m;if(l)d=n/(s-n),m=s*n/(s-n);else if(o===2e3)d=-(s+n)/(s-n),m=-2*s*n/(s-n);else if(o===2001)d=-s/(s-n),m=-s*n/(s-n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ji,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-a),p=-(i+t)/(i-t),f=-(r+a)/(r-a),d,m;if(l)d=1/(s-n),m=s/(s-n);else if(o===2e3)d=-2/(s-n),m=-(s+n)/(s-n);else if(o===2001)d=-1/(s-n),m=-n/(s-n);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=d,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ur.prototype.isMatrix4=!0,ur),wr=new U,ii=new ht,uu=new U(0,0,0),du=new U(1,1,1),Hi=new U,Qa=new U,Vt=new U,Lo=new ht,No=new Ai,Qi=class jh{constructor(t=0,i=0,r=0,a=jh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],p=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Lo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lo,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return No.setFromEuler(this),this.setFromQuaternion(No,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pu=0,Io=new U,Ar=new Ai,Ci=new ht,en=new U,_a=new U,fu=new U,mu=new Ai,Do=new U(1,0,0),Uo=new U(0,1,0),Oo=new U(0,0,1),Fo={type:"added"},gu={type:"removed"},Rr={type:"childadded",child:null},hs={type:"childremoved",child:null},cs=!0,us=!0,Wt=class qh extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qh.DEFAULT_UP.clone();let t=new U,i=new Qi,r=new Ai,a=new U(1,1,1);i._onChange(function(){r.setFromEuler(i,!1)}),r._onChange(function(){i.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=cs,this.matrixWorldAutoUpdate=us,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ar.setFromAxisAngle(t,i),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,i){return Ar.setFromAxisAngle(t,i),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Do,t)}rotateY(t){return this.rotateOnAxis(Uo,t)}rotateZ(t){return this.rotateOnAxis(Oo,t)}translateOnAxis(t,i){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Do,t)}translateY(t){return this.translateOnAxis(Uo,t)}translateZ(t){return this.translateOnAxis(Oo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?en.copy(t):en.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(_a,en,this.up):Ci.lookAt(en,_a,this.up),this.quaternion.setFromRotationMatrix(Ci),a&&(Ci.extractRotation(a.matrixWorld),Ar.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?Ue("Object3D.add: object can't be added as a child of itself.",t):t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fo),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gu),hs.child=t,this.dispatchEvent(hs),hs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fo),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),p=s(t.skeletons),f=s(t.animations),d=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),p.length>0&&(r.skeletons=p),f.length>0&&(r.animations=f),d.length>0&&(r.nodes=d)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cs}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cs=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),us}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),us=t}};Wt.DEFAULT_UP=new U(0,1,0);var lt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vu={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let p of e.hand.values()){let f=t.getJointPose(p,i),d=this._getHandJoint(l,p);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position);l.inputState.pinching&&u>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i))!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this}));s!==null&&((r=t.getPose(e.targetRaySpace,i))===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},er={h:0,s:0,l:0};function ps(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){return t===void 0&&i===void 0?e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e):this.setRGB(e,t,i),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=ts(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ps(n,a,e+1/3),this.g=ps(n,a,e),this.b=ps(n,a,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function i(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=Bo[e.toLowerCase()];return i===void 0?Fe("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return rt.workingToColorSpace(Dt.copy(this),e),Math.round(qe(Dt.r*255,0,255))*65536+Math.round(qe(Dt.g*255,0,255))*256+Math.round(qe(Dt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Dt.copy(this),t);let i=Dt.r,r=Dt.g,a=Dt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)l=o=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Mt){rt.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,r=Dt.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(er),ri.s===0&&(ri.h=er.h),er.s===0&&(er.h=ri.h);let i=va(ri.h,er.h,t),r=va(ri.s,er.s,t),a=va(ri.l,er.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ze;Ze.NAMES=Bo;var zo=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new U,Pi=new U,fs=new U,Li=new U,Cr=new U,Pr=new U,ko=new U,ms=new U,gs=new U,vs=new U,_s=new gt,xs=new gt,Ms=new gt,Go=class Kr{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ai.subVectors(t,i),a.cross(ai);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){ai.subVectors(a,i),Pi.subVectors(r,i),fs.subVectors(t,i);let s=ai.dot(ai),o=ai.dot(Pi),l=ai.dot(fs),h=Pi.dot(Pi),c=Pi.dot(fs),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let p=1/u,f=(h*l-o*c)*p,d=(s*c-o*l)*p;return n.set(1-f-d,d,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Li)!==null&&Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Li.x),l.addScaledVector(s,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _s.setScalar(0),xs.setScalar(0),Ms.setScalar(0),_s.fromBufferAttribute(t,i),xs.fromBufferAttribute(t,r),Ms.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_s,n.x),s.addScaledVector(xs,n.y),s.addScaledVector(Ms,n.z),s}static isFrontFacing(t,i,r,a){return ai.subVectors(r,i),Pi.subVectors(t,i),ai.cross(Pi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ai.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Kr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Kr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Kr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Cr.subVectors(a,r),Pr.subVectors(n,r),ms.subVectors(t,r);let l=Cr.dot(ms),h=Pr.dot(ms);if(l<=0&&h<=0)return i.copy(r);gs.subVectors(t,a);let c=Cr.dot(gs),u=Pr.dot(gs);if(c>=0&&u<=c)return i.copy(a);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(Cr,s);vs.subVectors(t,n);let f=Cr.dot(vs),d=Pr.dot(vs);if(d>=0&&f<=d)return i.copy(n);let m=f*h-l*d;if(m<=0&&h>=0&&d<=0)return o=h/(h-d),i.copy(r).addScaledVector(Pr,o);let E=c*d-f*u;if(E<=0&&u-c>=0&&f-d>=0)return ko.subVectors(n,a),o=(u-c)/(u-c+(f-d)),i.copy(a).addScaledVector(ko,o);let S=1/(E+m+p);return s=m*S,o=p*S,i.copy(r).addScaledVector(Cr,s).addScaledVector(Pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ni):ni.fromBufferAttribute(a,n),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),tn.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tn.copy(e.boundingBox)),tn.applyMatrix4(e.matrixWorld),this.union(tn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),rn.subVectors(this.max,xa),Lr.subVectors(e.a,xa),Nr.subVectors(e.b,xa),Ir.subVectors(e.c,xa),!ys(_u,Lr,Nr,Ir,rn)))return!1;Vi.subVectors(Nr,Lr),Wi.subVectors(Ir,Nr),ir.subVectors(Lr,Ir);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ir.z,ir.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ir.z,0,-ir.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ir.y,ir.x,0];return ys(t,Lr,Nr,Ir,rn)?(an.crossVectors(Vi,Wi),t=[an.x,an.y,an.z],ys(t,Lr,Nr,Ir,rn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],ni=new U,tn=new tr,Lr=new U,Nr=new U,Ir=new U,Vi=new U,Wi=new U,ir=new U,xa=new U,rn=new U,an=new U,rr=new U,_u=[1,0,0,0,1,0,0,0,1];function ys(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){rr.fromArray(e,n);let o=a.x*Math.abs(rr.x)+a.y*Math.abs(rr.y)+a.z*Math.abs(rr.z),l=t.dot(rr),h=i.dot(rr),c=r.dot(rr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Tt=new U,nn=new le,xu=0,Ii=class extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=pa,this.version=0,this._normalizationScale=e===void 0?void 0:is(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXY(t,nn.x,nn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Eo(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wo(e,this.array):Math.round(e*t)}},Ho=class extends Ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Vo=class extends Ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}},at=class extends Ii{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mu=new tr,Ma=new U,Ss=new U,Dr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Mu.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Ss)),this.expandByPoint(Ma.copy(e.center).sub(Ss)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yu=0,Jt=new ht,bs=new Wt,Ur=new U,Xt=new tr,ya=new tr,di=new U,sn=new U,on=new U,Ot=class Yh extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new((function(i){for(let r=i.length-1;r>=0;--r)if(i[r]>=65535)return!0;return!1})(t)?Vo:Ho)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new We().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jt.makeRotationFromQuaternion(t),this.applyMatrix4(Jt),this}rotateX(t){return Jt.makeRotationX(t),this.applyMatrix4(Jt),this}rotateY(t){return Jt.makeRotationY(t),this.applyMatrix4(Jt),this}rotateZ(t){return Jt.makeRotationZ(t),this.applyMatrix4(Jt),this}translate(t,i,r){return Jt.makeTranslation(t,i,r),this.applyMatrix4(Jt),this}scale(t,i,r){return Jt.makeScale(t,i,r),this.applyMatrix4(Jt),this}lookAt(t){return bs.lookAt(t),bs.updateMatrix(),this.applyMatrix4(bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new at(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Xt.setFromBufferAttribute(n),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Xt.min),on.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(sn),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);else if(t){let r=this.boundingSphere.center;if(Xt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Xt.min,ya.min),on.addVectors(Xt.max,ya.max),Xt.expandByPoint(sn),Xt.expandByPoint(on)):(Xt.expandByPoint(ya.min),Xt.expandByPoint(ya.max))}Xt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)di.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(di));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)di.fromBufferAttribute(o,h),l&&(Ur.fromBufferAttribute(t,h),di.add(Ur)),a=Math.max(a,r.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ii(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let D=0;D<r.count;D++)o[D]=new U,l[D]=new U;let c=new U,u=new U,p=new U,f=new le,d=new le,m=new le,E=new U,S=new U;function M(D,k,L){h[D]=h[k]=h[L]=1,c.fromBufferAttribute(r,D),u.fromBufferAttribute(r,k),p.fromBufferAttribute(r,L),f.fromBufferAttribute(n,D),d.fromBufferAttribute(n,k),m.fromBufferAttribute(n,L),u.sub(c),p.sub(c),d.sub(f),m.sub(f);let H=1/(d.x*m.y-m.x*d.y);isFinite(H)&&(E.copy(u).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(H),S.copy(p).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(H),o[D].add(E),o[k].add(E),o[L].add(E),l[D].add(S),l[k].add(S),l[L].add(S))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,k=_.length;D<k;++D){let L=_[D],H=L.start,q=L.count;for(let X=H,W=Math.min(t.count,H+q);X<W;X+=3)M(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let T=new U,x=new U,b=new U,P=new U;function N(D){b.fromBufferAttribute(a,D),P.copy(b);let k=o[D];T.copy(k),T.sub(b.multiplyScalar(b.dot(k))).normalize(),T.lengthSq()===0&&(Math.abs(P.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(P,T).normalize()),x.crossVectors(P,k);let L=x.dot(l[D])<0?-1:1;s.setXYZW(D,T.x,T.y,T.z,L)}for(let D=0,k=r.count;D<k;++D)h[D]&&N(D);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ii(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let p=0,f=r.count;p<f;p++)r.setXYZ(p,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,h=new U,c=new U,u=new U;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),m=t.getX(p+1),E=t.getX(p+2);a.fromBufferAttribute(i,d),n.fromBufferAttribute(i,m),s.fromBufferAttribute(i,E),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,d),l.fromBufferAttribute(r,m),h.fromBufferAttribute(r,E),o.add(c),l.add(c),h.add(c),r.setXYZ(d,o.x,o.y,o.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(E,h.x,h.y,h.z)}else for(let p=0,f=i.count;p<f;p+=3)a.fromBufferAttribute(i,p+0),n.fromBufferAttribute(i,p+1),s.fromBufferAttribute(i,p+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(p+0,c.x,c.y,c.z),r.setXYZ(p+1,c.x,c.y,c.z),r.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)di.fromBufferAttribute(t,i),di.normalize(),t.setXYZ(i,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,p=new h.constructor(l.length*c),f=0,d=0;for(let m=0,E=l.length;m<E;m++){f=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*c;for(let S=0;S<c;S++)p[d++]=h[f++]}return new Ii(p,c,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Yh,r=this.index.array,a=this.attributes;for(let o in a){let l=t(a[o],r);i.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let p=t(h[c],r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let p=0,f=u.length;p<f;p++)c.push(u[p].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ts=new U,Su=new U,bu=new We,Di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ts.subVectors(i,t).cross(Su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ts),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bu.getNormalMatrix(e),r=this.coplanarPoint(Ts).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tu=0,ar=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Fe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=new U,Es=new U,ln=new U,hn=new U,cn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Es.copy(e).add(t).multiplyScalar(.5),ln.copy(t).sub(e).normalize(),hn.copy(this.origin).sub(Es);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ln),s=hn.dot(this.direction),o=-hn.dot(ln),l=hn.lengthSq(),h=Math.abs(1-n*n),c,u,p,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let d=1/h;c*=d,u*=d,p=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),p=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),p=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),p=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Es).addScaledVector(ln,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,u=e.y-n.y,p=e.z-n.z,f=t.x-n.x,d=t.y-n.y,m=t.z-n.z,E=i.x-n.x,S=i.y-n.y,M=i.z-n.z,_=Math.abs(o),T=Math.abs(l),x=Math.abs(h),b,P,N,D,k,L,H,q,X,W,G,O;if(_>=T&&_>=x?(N=o,L=c,X=f,O=E,o>=0?(b=l,P=h,D=u,k=p,H=d,q=m,W=S,G=M):(b=h,P=l,D=p,k=u,H=m,q=d,W=M,G=S)):T>=x?(N=l,L=u,X=d,O=S,l>=0?(b=h,P=o,D=p,k=c,H=m,q=f,W=M,G=E):(b=o,P=h,D=c,k=p,H=f,q=m,W=E,G=M)):(N=h,L=p,X=m,O=M,h>=0?(b=o,P=l,D=c,k=u,H=f,q=d,W=E,G=S):(b=l,P=o,D=u,k=c,H=d,q=f,W=S,G=E)),N===0)return null;let te=b/N,ye=P/N,pe=1/N,ie=D-te*L,se=k-ye*L,be=H-te*X,Me=q-ye*X,fe=W-te*O,re=G-ye*O,Ce=fe*Me-re*be,Le=ie*re-se*fe,Ne=be*se-Me*ie;if(r){if(Ce<0||Le<0||Ne<0)return null}else if((Ce<0||Le<0||Ne<0)&&(Ce>0||Le>0||Ne>0))return null;let He=Ce+Le+Ne;if(He===0)return null;let ne=pe*(Ce*L+Le*X+Ne*O);return(He>0?ne<0:ne>0)?null:this.at(ne/He,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wo=new ht,nr=new cn,un=new Dr,Xo=new U,dn=new U,pn=new U,fn=new U,jo=new U,qo=new U,Yo=new U,mn=new le,gn=new le,vn=new le,ws=new gt,_n=new gt,Ko=new U,xn=new U,Z=class extends Wt{constructor(e=new Ot,t=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){_n.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(ws.fromBufferAttribute(n[l],t),s?_n.addScaledVector(ws,c):_n.addScaledVector(ws.sub(i),c))}i.add(_n)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),un.copy(i.boundingSphere),un.applyMatrix4(a),nr.copy(e.ray).recast(e.near),un.containsPoint(nr.origin)===!1&&(nr.intersectSphere(un,Xo)===null||nr.origin.distanceToSquared(Xo)>(e.far-e.near)**2)||(Wo.copy(a).invert(),nr.copy(e.ray).applyMatrix4(Wo),(i.boundingBox===null||nr.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,d=u.length;f<d;f++){let m=u[f],E=n[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,T=M;_<T;_+=3){let x=s.getX(_),b=s.getX(_+1),P=s.getX(_+2);(r=Mn(this,E,e,i,l,h,c,x,b,P))&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),d=Math.min(s.count,p.start+p.count);for(let m=f,E=d;m<E;m+=3){let S=s.getX(m),M=s.getX(m+1),_=s.getX(m+2);(r=Mn(this,n,e,i,l,h,c,S,M,_))&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,d=u.length;f<d;f++){let m=u[f],E=n[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,T=M;_<T;_+=3){let x=_,b=_+1,P=_+2;(r=Mn(this,E,e,i,l,h,c,x,b,P))&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);for(let m=f,E=d;m<E;m+=3){let S=m,M=m+1,_=m+2;(r=Mn(this,n,e,i,l,h,c,S,M,_))&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Mn(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,dn),e.getVertexAttribute("position",l,pn),e.getVertexAttribute("position",h,fn);let c=(function(u,p,f,d,m,E,S,M){if((p.side===1?d.intersectTriangle(S,E,m,!0,M):d.intersectTriangle(m,E,S,p.side===0,M))===null)return null;xn.copy(M),xn.applyMatrix4(u.matrixWorld);let _=f.ray.origin.distanceTo(xn);return _<f.near||_>f.far?null:{distance:_,point:xn.clone(),object:u}})(e,t,i,r,dn,pn,fn,Ko);if(c){let u=new U;Go.getBarycoord(Ko,dn,pn,fn,u),a&&(e.getVertexAttribute("uv",o,mn),e.getVertexAttribute("uv",l,gn),e.getVertexAttribute("uv",h,vn),c.uv=new le().addScaledVector(mn,u.x).addScaledVector(gn,u.y).addScaledVector(vn,u.z)),n&&(e.getVertexAttribute("uv1",o,mn),e.getVertexAttribute("uv1",l,gn),e.getVertexAttribute("uv1",h,vn),c.uv1=new le().addScaledVector(mn,u.x).addScaledVector(gn,u.y).addScaledVector(vn,u.z)),s&&(e.getVertexAttribute("normal",o,jo),e.getVertexAttribute("normal",l,qo),e.getVertexAttribute("normal",h,Yo),c.normal=new U().addScaledVector(jo,u.x).addScaledVector(qo,u.y).addScaledVector(Yo,u.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new U,materialIndex:0};Go.getNormal(dn,pn,fn,p.normal),c.face=p,c.barycoord=u}return c}var Zo=class extends Zt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Nt,h=Nt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jo=class extends Ii{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new ht,$o=new ht,yn=[],Qo=new tr,Eu=new ht,ba=new Z,Ta=new Dr,wu=class extends Z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Eu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),Qo.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Qo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),Ta.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let n=0;n<i.length;n++)i[n]=r[a+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Or),$o.multiplyMatrices(i,Or),ba.matrixWorld=$o,ba.raycast(e,yn);for(let n=0,s=yn.length;n<s;n++){let o=yn[n];o.instanceId=a,o.object=this,t.push(o)}yn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zo(new Float32Array(r*this.count),r,this.count,po,pa));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new Dr,Au=new le(.5,.5),Sn=new U,Ea=class{constructor(e=new Di,t=new Di,i=new Di,r=new Di,a=new Di,n=new Di){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],u=a[6],p=a[7],f=a[8],d=a[9],m=a[10],E=a[11],S=a[12],M=a[13],_=a[14],T=a[15];if(r[0].setComponents(l-n,p-h,E-f,T-S).normalize(),r[1].setComponents(l+n,p+h,E+f,T+S).normalize(),r[2].setComponents(l+s,p+c,E+d,T+M).normalize(),r[3].setComponents(l-s,p-c,E-d,T-M).normalize(),i)r[4].setComponents(o,u,m,_).normalize(),r[5].setComponents(l-o,p-u,E-m,T-_).normalize();else if(r[4].setComponents(l-o,p-u,E-m,T-_).normalize(),t===2e3)r[5].setComponents(l+o,p+u,E+m,T+_).normalize();else if(t===2001)r[5].setComponents(o,u,m,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476+Au.distanceTo(e.center),sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sn.x=r.normal.x>0?e.max.x:e.min.x,Sn.y=r.normal.y>0?e.max.y:e.min.y,Sn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new ht,Ru=class Kh{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];el.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Ea),r[a].setFromProjectionMatrix(el,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Ea),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Kh().copy(this)}},tl=class extends ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},il=new ht,As=new cn,bn=new Dr,Tn=new U,Cu=class extends Wt{constructor(e=new Ot,t=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bn.copy(i.boundingSphere),bn.applyMatrix4(r),bn.radius+=a,e.ray.intersectsSphere(bn)===!1)return;il.copy(r).invert(),As.copy(e.ray).applyMatrix4(il);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let p=c,f=u;p<f;p++){let d=l.getX(p);Tn.fromBufferAttribute(h,d),rl(Tn,d,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let p=c,f=u;p<f;p++)Tn.fromBufferAttribute(h,p),rl(Tn,p,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function rl(e,t,i,r,a,n,s){let o=As.distanceSqToPoint(e);if(o<i){let l=new U;As.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var al=class extends Zt{constructor(e=[],t=301,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pi=class extends Zt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends Zt{constructor(e,t,i=Zi,r,a,n,s=Nt,o=Nt,l,h=fa,c=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:c},r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends Fr{constructor(e,t=Zi,i=301,r,a,n=Nt,s=Nt,o,l=fa){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ge=class Zh extends Ot{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],p=0,f=0;d("z","y","x",-1,-1,r,i,t,s,n,0),d("z","y","x",1,-1,r,i,-t,s,n,1),d("x","z","y",1,1,t,r,i,a,s,2),d("x","z","y",1,-1,t,r,-i,a,s,3),d("x","y","z",1,-1,t,i,r,a,n,4),d("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2));function d(m,E,S,M,_,T,x,b,P,N,D){let k=T/P,L=x/N,H=T/2,q=x/2,X=b/2,W=P+1,G=N+1,O=0,te=0,ye=new U;for(let pe=0;pe<G;pe++){let ie=pe*L-q;for(let se=0;se<W;se++)ye[m]=(se*k-H)*M,ye[E]=ie*_,ye[S]=X,h.push(ye.x,ye.y,ye.z),ye[m]=0,ye[E]=0,ye[S]=b>0?1:-1,c.push(ye.x,ye.y,ye.z),u.push(se/P),u.push(1-pe/N),O+=1}for(let pe=0;pe<N;pe++)for(let ie=0;ie<P;ie++){let se=p+ie+W*pe,be=p+ie+W*(pe+1),Me=p+(ie+1)+W*(pe+1),fe=p+(ie+1)+W*pe;l.push(se,be,fe),l.push(be,Me,fe),te+=6}o.addGroup(f,te,D),f+=te,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ol=class Jh extends Ot{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,u=Math.PI/2*t,p=i,f=2*u+p,d=r*2+n,m=a+1,E=new U,S=new U;for(let M=0;M<=d;M++){let _=0,T=0,x=0,b=0;if(M<=r){let D=M/r,k=D*Math.PI/2;T=-c-t*Math.cos(k),x=t*Math.sin(k),b=-t*Math.cos(k),_=D*u}else if(M<=r+n){let D=(M-r)/n;T=-c+D*i,x=t,b=0,_=u+D*p}else{let D=(M-r-n)/r,k=D*Math.PI/2;T=c+t*Math.sin(k),x=t*Math.cos(k),b=t*Math.sin(k),_=u+p+D*u}let P=Math.max(0,Math.min(1,_/f)),N=0;M===0?N=-.5/a:M===d&&(N=.5/a);for(let D=0;D<=a;D++){let k=D/a,L=k*Math.PI*2,H=Math.sin(L),q=Math.cos(L);S.x=-x*q,S.y=T,S.z=x*H,o.push(S.x,S.y,S.z),E.set(-x*q,b,x*H),E.normalize(),l.push(E.x,E.y,E.z),h.push(k+N,P)}if(M>0){let D=(M-1)*m;for(let k=0;k<a;k++){let L=D+k,H=D+k+1,q=M*m+k,X=M*m+k+1;s.push(L,H,q),s.push(H,X,q)}}}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jh(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ll=class $h extends Ot{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new U,c=new le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=i;u++,p+=3){let f=r+u/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[p]/t+1)/2,c.y=(s[p+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $h(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rt=class Qh extends Ot{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],p=[],f=[],d=0,m=[],E=r/2,S=0;(function(){let _=new U,T=new U,x=0,b=(i-t)/r;for(let P=0;P<=n;P++){let N=[],D=P/n,k=D*(i-t)+t;for(let L=0;L<=a;L++){let H=L/a,q=H*l+o,X=Math.sin(q),W=Math.cos(q);T.x=k*X,T.y=-D*r+E,T.z=k*W,u.push(T.x,T.y,T.z),_.set(X,b,W).normalize(),p.push(_.x,_.y,_.z),f.push(H,1-D),N.push(d++)}m.push(N)}for(let P=0;P<a;P++)for(let N=0;N<n;N++){let D=m[N][P],k=m[N+1][P],L=m[N+1][P+1],H=m[N][P+1];(t>0||N!==0)&&(c.push(D,k,H),x+=3),(i>0||N!==n-1)&&(c.push(k,L,H),x+=3)}h.addGroup(S,x,0),S+=x})(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(f,2));function M(_){let T=d,x=new le,b=new U,P=0,N=_===!0?t:i,D=_===!0?1:-1;for(let L=1;L<=a;L++)u.push(0,E*D,0),p.push(0,D,0),f.push(.5,.5),d++;let k=d;for(let L=0;L<=a;L++){let H=L/a*l+o,q=Math.cos(H),X=Math.sin(H);b.x=N*X,b.y=E*D,b.z=N*q,u.push(b.x,b.y,b.z),p.push(0,D,0),x.x=q*.5+.5,x.y=X*.5*D+.5,f.push(x.x,x.y),d++}for(let L=0;L<a;L++){let H=T+L,q=k+L;_===!0?c.push(q,q+1,H):c.push(q+1,q,H),P+=3}h.addGroup(S,P,_===!0?1:2),S+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class ec extends Rt{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new ec(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;n=t||e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),(l=i[r]-n)<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new le:new U);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],a=[],n=[],s=new U,o=new ht;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),n[p]=n[p-1].clone(),s.crossVectors(r[p-1],r[p]),s.length()>2**-52){s.normalize();let f=Math.acos(qe(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(s,f))}n[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(qe(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],p*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends fi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new le){let i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<2**-52;for(;r<0;)r+=i;for(;r>i;)r-=i;r<2**-52&&(r=a?0:i),this.aClockwise===!0&&!a&&(r===i?r=-i:r-=i);let n=this.aStartAngle+e*r,s=this.aX+this.xRadius*Math.cos(n),o=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=s-this.aX,u=o-this.aY;s=c*l-u*h+this.aX,o=c*h+u*l+this.aY}return t.set(s,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pu=class extends Cs{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Ps(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let p=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;p*=c,f*=c,a(s,o,p,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var hl=new U,cl=new U,Ls=new Ps,Ns=new Ps,Is=new Ps,Lu=class extends fi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=this.points,r=i.length,a=(r-+!this.closed)*e,n=Math.floor(a),s=a-n,o,l;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/r)+1)*r:s===0&&n===r-1&&(n=r-2,s=1),this.closed||n>0?o=i[(n-1)%r]:(cl.subVectors(i[0],i[1]).add(i[0]),o=cl);let h=i[n%r],c=i[(n+1)%r];if(this.closed||n+2<r?l=i[(n+2)%r]:(hl.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=hl),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=o.distanceToSquared(h)**+u,f=h.distanceToSquared(c)**+u,d=c.distanceToSquared(l)**+u;f<1e-4&&(f=1),p<1e-4&&(p=f),d<1e-4&&(d=f),Ls.initNonuniformCatmullRom(o.x,h.x,c.x,l.x,p,f,d),Ns.initNonuniformCatmullRom(o.y,h.y,c.y,l.y,p,f,d),Is.initNonuniformCatmullRom(o.z,h.z,c.z,l.z,p,f,d)}else this.curveType==="catmullrom"&&(Ls.initCatmullRom(o.x,h.x,c.x,l.x,this.tension),Ns.initCatmullRom(o.y,h.y,c.y,l.y,this.tension),Is.initCatmullRom(o.z,h.z,c.z,l.z,this.tension));return t.set(Ls.calc(s),Ns.calc(s),Is.calc(s)),t}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ul(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function wa(e,t,i,r){return(function(a,n){let s=1-a;return s*s*n})(e,t)+2*(1-e)*e*i+e*e*r}function Aa(e,t,i,r,a){return(function(n,s){let o=1-n;return o*o*o*s})(e,t)+(function(n,s){let o=1-n;return 3*o*o*n*s})(e,i)+3*(1-e)*e*e*r+e*e*e*a}var dl=class extends fi{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=this.v0,r=this.v1,a=this.v2,n=this.v3;return t.set(Aa(e,i.x,r.x,a.x,n.x),Aa(e,i.y,r.y,a.y,n.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nu=class extends fi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=this.v0,r=this.v1,a=this.v2,n=this.v3;return t.set(Aa(e,i.x,r.x,a.x,n.x),Aa(e,i.y,r.y,a.y,n.y),Aa(e,i.z,r.z,a.z,n.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends fi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends fi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends fi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=this.v0,r=this.v1,a=this.v2;return t.set(wa(e,i.x,r.x,a.x),wa(e,i.y,r.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends fi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=this.v0,r=this.v1,a=this.v2;return t.set(wa(e,i.x,r.x,a.x),wa(e,i.y,r.y,a.y),wa(e,i.z,r.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=this.points,r=(i.length-1)*e,a=Math.floor(r),n=r-a,s=i[a===0?a:a-1],o=i[a],l=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return t.set(ul(n,s.x,o.x,l.x,h.x),ul(n,s.y,o.y,l.y,h.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},Ds=Object.freeze({__proto__:null,ArcCurve:Pu,CatmullRomCurve3:Lu,CubicBezierCurve:dl,CubicBezierCurve3:Nu,EllipseCurve:Cs,LineCurve:pl,LineCurve3:Iu,QuadraticBezierCurve:fl,QuadraticBezierCurve3:Du,SplineCurve:ml}),Uu=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ds[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ds[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},gl=class extends Uu{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pl(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new fl(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new dl(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=new ml([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Cs(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class extends gl{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new gl().fromJSON(r))}return this}};function Ou(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=vl(e,0,a,i,!0),s=[],o,l,h;if(!n||n.next===n.prev)return s;if(r&&(n=(function(c,u,p,f){let d=[];for(let m=0,E=u.length;m<E;m++){let S=vl(c,u[m]*f,m<E-1?u[m+1]*f:c.length,f,!1);S===S.next&&(S.steiner=!0),d.push(Wu(S))}d.sort(Gu);for(let m=0;m<d.length;m++)p=Hu(d[m],p);return p})(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,u=l;for(let p=i;p<a;p+=i){let f=e[p],d=e[p+1];f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d)}h=Math.max(c-o,u-l),h=h===0?0:32767/h}return Ra(n,s,i,o,l,h,0),s}function vl(e,t,i,r,a){let n;if(a===(function(s,o,l,h){let c=0;for(let u=o,p=l-h;u<l;u+=h)c+=(s[p]-s[u])*(s[u+1]+s[p+1]),p=u;return c})(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=yl(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=yl(s/r|0,e[s],e[s+1],n);return n&&zr(n,n.next)&&(La(n),n=n.next),n}function or(e,t){if(!e)return e;t||=e;let i=e,r;do if(r=!1,!i.steiner&&(zr(i,i.next)||vt(i.prev,i,i.next)===0)){if(La(i),(i=t=i.prev)===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Ra(e,t,i,r,a,n,s){if(!e)return;!s&&n&&(function(l,h,c,u){let p=l;do p.z===0&&(p.z=Us(p.x,p.y,h,c,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(f){let d,m=1;do{let E=f,S;f=null;let M=null;for(d=0;E;){d++;let _=E,T=0;for(let b=0;b<m&&(T++,_=_.nextZ);b++);let x=m;for(;T>0||x>0&&_;)T!==0&&(x===0||!_||E.z<=_.z)?(S=E,E=E.nextZ,T--):(S=_,_=_.nextZ,x--),M?M.nextZ=S:f=S,S.prevZ=M,M=S;E=_}M.nextZ=null,m*=2}while(d>1);return f})(p)})(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?Bu(e,r,a,n):Fu(e))t.push(l.i,e.i,h.i),La(e),e=h.next,o=h.next;else if((e=h)===o){s?s===1?(e=zu(or(e),t),Ra(e,t,i,r,a,n,2)):s===2&&ku(e,t,i,r,a,n):Ra(or(e),t,i,r,a,n,1);break}}}function Fu(e){let t=e.prev,i=e.next;if(vt(t,e,i)>=0)return!1;let r=t.x,a=e.x,n=i.x,s=t.y,o=e.y,l=i.y,h=Math.min(r,a,n),c=Math.min(s,o,l),u=Math.max(r,a,n),p=Math.max(s,o,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=c&&f.y<=p&&Ca(r,s,a,o,n,l,f.x,f.y)&&vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Bu(e,t,i,r){let a=e.prev,n=e.next;if(vt(a,e,n)>=0)return!1;let s=a.x,o=e.x,l=n.x,h=a.y,c=e.y,u=n.y,p=Math.min(s,o,l),f=Math.min(h,c,u),d=Math.max(s,o,l),m=Math.max(h,c,u),E=Us(p,f,t,i,r),S=Us(d,m,t,i,r),M=e.prevZ,_=e.nextZ;for(;M&&M.z>=E&&_&&_.z<=S;){if(M.x>=p&&M.x<=d&&M.y>=f&&M.y<=m&&M!==a&&M!==n&&Ca(s,h,o,c,l,u,M.x,M.y)&&vt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=d&&_.y>=f&&_.y<=m&&_!==a&&_!==n&&Ca(s,h,o,c,l,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=E;){if(M.x>=p&&M.x<=d&&M.y>=f&&M.y<=m&&M!==a&&M!==n&&Ca(s,h,o,c,l,u,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=d&&_.y>=f&&_.y<=m&&_!==a&&_!==n&&Ca(s,h,o,c,l,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zu(e,t){let i=e;do{let r=i.prev,a=i.next.next;!zr(r,a)&&xl(r,i,i.next,a)&&Pa(r,a)&&Pa(a,r)&&(t.push(r.i,i.i,a.i),La(i),La(i.next),i=e=a),i=i.next}while(i!==e);return or(i)}function ku(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Xu(s,o)){let l=Ml(s,o);s=or(s,s.next),l=or(l,l.next),Ra(s,t,i,r,a,n,0),Ra(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Gu(e,t){let i=e.x-t.x;return i===0&&(i=e.y-t.y)===0&&(i=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),i}function Hu(e,t){let i=(function(a,n){let s=n,o=a.x,l=a.y,h=-1/0,c;if(zr(a,s))return s;do{if(zr(a,s.next))return s.next;if(l<=s.y&&l>=s.next.y&&s.next.y!==s.y){let m=s.x+(l-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(m<=o&&m>h&&(h=m,c=s.x<s.next.x?s:s.next,m===o))return c}s=s.next}while(s!==n);if(!c)return null;let u=c,p=c.x,f=c.y,d=1/0;s=c;do{if(o>=s.x&&s.x>=p&&o!==s.x&&_l(l<f?o:h,l,p,f,l<f?h:o,l,s.x,s.y)){let m=Math.abs(l-s.y)/(o-s.x);Pa(s,a)&&(m<d||m===d&&(s.x>c.x||s.x===c.x&&Vu(c,s)))&&(c=s,d=m)}s=s.next}while(s!==u);return c})(e,t);if(!i)return t;let r=Ml(i,e);return or(r,r.next),or(i,i.next)}function Vu(e,t){return vt(e.prev,e,t.prev)<0&&vt(t.next,e,e.next)<0}function Us(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Wu(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function _l(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Ca(e,t,i,r,a,n,s,o){return(e!==s||t!==o)&&_l(e,t,i,r,a,n,s,o)}function Xu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!(function(i,r){let a=i;do{if(a.i!==i.i&&a.next.i!==i.i&&a.i!==r.i&&a.next.i!==r.i&&xl(a,a.next,i,r))return!0;a=a.next}while(a!==i);return!1})(e,t)&&(Pa(e,t)&&Pa(t,e)&&(function(i,r){let a=i,n=!1,s=(i.x+r.x)/2,o=(i.y+r.y)/2;do a.y>o!=a.next.y>o&&a.next.y!==a.y&&s<(a.next.x-a.x)*(o-a.y)/(a.next.y-a.y)+a.x&&(n=!n),a=a.next;while(a!==i);return n})(e,t)&&(vt(e.prev,e,t.prev)||vt(e,t.prev,t))||zr(e,t)&&vt(e.prev,e,e.next)>0&&vt(t.prev,t,t.next)>0)}function vt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function zr(e,t){return e.x===t.x&&e.y===t.y}function xl(e,t,i,r){let a=wn(vt(e,t,i)),n=wn(vt(e,t,r)),s=wn(vt(i,r,e)),o=wn(vt(i,r,t));return!!(a!==n&&s!==o||a===0&&En(e,i,t)||n===0&&En(e,r,t)||s===0&&En(i,e,r)||o===0&&En(i,t,r))}function En(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function wn(e){return e>0?1:e<0?-1:0}function Pa(e,t){return vt(e.prev,e,e.next)<0?vt(e,t,e.next)>=0&&vt(e,e.prev,t)>=0:vt(e,t,e.prev)<0||vt(e,e.next,t)<0}function Ml(e,t){let i=Os(e.i,e.x,e.y),r=Os(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function yl(e,t,i,r){let a=Os(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function La(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Os(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ju=class{static triangulate(e,t,i=2){return Ou(e,t,i)}},lr=class tc{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return tc.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Sl(t),bl(r,t);let s=t.length;i.forEach(Sl);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,bl(r,i[l]);let o=ju.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Sl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var kr=class ic extends Ot{constructor(t=new Br([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++)s(t[o]);this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments===void 0?12:i.curveSegments,c=i.steps===void 0?1:i.steps,u=i.depth===void 0?1:i.depth,p=i.bevelEnabled===void 0||i.bevelEnabled,f=i.bevelThickness===void 0?.2:i.bevelThickness,d=i.bevelSize===void 0?f-.1:i.bevelSize,m=i.bevelOffset===void 0?0:i.bevelOffset,E=i.bevelSegments===void 0?3:i.bevelSegments,S=i.extrudePath,M=i.UVGenerator===void 0?qu:i.UVGenerator,_,T=!1,x,b,P,N;if(S){_=S.getSpacedPoints(c),T=!0,p=!1;let ne=S.isCatmullRomCurve3?S.closed:!1;x=S.computeFrenetFrames(c,ne),b=new U,P=new U,N=new U}p||(m=d=f=E=0);let D=o.extractPoints(h),k=D.shape,L=D.holes;lr.isClockWise(k)||(k=k.reverse());for(let ne=0,he=L.length;ne<he;ne++){let R=L[ne];lr.isClockWise(R)&&(L[ne]=R.reverse())}function H(ne){let he=ne[0];for(let R=1;R<=ne.length;R++){let J=R%ne.length,v=ne[J],g=v.x-he.x,A=v.y-he.y,z=g*g+A*A,F=Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(he.x),Math.abs(he.y));z<=10000000000000001e-36*F*F?(ne.splice(J,1),R--):he=v}}H(k),L.forEach(H);let q=L.length,X=k;for(let ne=0;ne<q;ne++){let he=L[ne];k=k.concat(he)}function W(ne,he,R){return he||Ue("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(he,R)}let G=k.length;function O(ne,he,R){let J,v,g,A=ne.x-he.x,z=ne.y-he.y,F=R.x-ne.x,K=R.y-ne.y,Q=A*A+z*z,C=A*K-z*F;if(Math.abs(C)>2**-52){let w=Math.sqrt(Q),Ee=Math.sqrt(F*F+K*K),Ae=he.x-z/w,me=he.y+A/w,oe=R.x-K/Ee,Ye=R.y+F/Ee,ge=((oe-Ae)*K-(Ye-me)*F)/(A*K-z*F);J=Ae+A*ge-ne.x,v=me+z*ge-ne.y;let we=J*J+v*v;if(we<=2)return new le(J,v);g=Math.sqrt(we/2)}else{let w=!1;A>2**-52?F>2**-52&&(w=!0):A<-(2**-52)?F<-(2**-52)&&(w=!0):Math.sign(z)===Math.sign(K)&&(w=!0),w?(J=-z,v=A,g=Math.sqrt(Q)):(J=A,v=z,g=Math.sqrt(Q/2))}return new le(J/g,v/g)}let te=[];for(let ne=0,he=X.length,R=he-1,J=ne+1;ne<he;ne++,R++,J++)R===he&&(R=0),J===he&&(J=0),te[ne]=O(X[ne],X[R],X[J]);let ye=[],pe,ie=te.concat();for(let ne=0,he=q;ne<he;ne++){let R=L[ne];pe=[];for(let J=0,v=R.length,g=v-1,A=J+1;J<v;J++,g++,A++)g===v&&(g=0),A===v&&(A=0),pe[J]=O(R[J],R[g],R[A]);ye.push(pe),ie=ie.concat(pe)}let se;if(E===0)se=lr.triangulateShape(X,L);else{let ne=[],he=[];for(let R=0;R<E;R++){let J=R/E,v=f*Math.cos(J*Math.PI/2),g=d*Math.sin(J*Math.PI/2)+m;for(let A=0,z=X.length;A<z;A++){let F=W(X[A],te[A],g);re(F.x,F.y,-v),J===0&&ne.push(F)}for(let A=0,z=q;A<z;A++){let F=L[A];pe=ye[A];let K=[];for(let Q=0,C=F.length;Q<C;Q++){let w=W(F[Q],pe[Q],g);re(w.x,w.y,-v),J===0&&K.push(w)}J===0&&he.push(K)}}se=lr.triangulateShape(ne,he)}let be=se.length,Me=d+m;for(let ne=0;ne<G;ne++){let he=p?W(k[ne],ie[ne],Me):k[ne];T?(P.copy(x.normals[0]).multiplyScalar(he.x),b.copy(x.binormals[0]).multiplyScalar(he.y),N.copy(_[0]).add(P).add(b),re(N.x,N.y,N.z)):re(he.x,he.y,0)}for(let ne=1;ne<=c;ne++)for(let he=0;he<G;he++){let R=p?W(k[he],ie[he],Me):k[he];T?(P.copy(x.normals[ne]).multiplyScalar(R.x),b.copy(x.binormals[ne]).multiplyScalar(R.y),N.copy(_[ne]).add(P).add(b),re(N.x,N.y,N.z)):re(R.x,R.y,u/c*ne)}for(let ne=E-1;ne>=0;ne--){let he=ne/E,R=f*Math.cos(he*Math.PI/2),J=d*Math.sin(he*Math.PI/2)+m;for(let v=0,g=X.length;v<g;v++){let A=W(X[v],te[v],J);re(A.x,A.y,u+R)}for(let v=0,g=L.length;v<g;v++){let A=L[v];pe=ye[v];for(let z=0,F=A.length;z<F;z++){let K=W(A[z],pe[z],J);T?re(K.x,K.y+_[c-1].y,_[c-1].x+R):re(K.x,K.y,u+R)}}}(function(){let ne=a.length/3;if(p){let he=0,R=G*he;for(let J=0;J<be;J++){let v=se[J];Ce(v[2]+R,v[1]+R,v[0]+R)}he=c+E*2,R=G*he;for(let J=0;J<be;J++){let v=se[J];Ce(v[0]+R,v[1]+R,v[2]+R)}}else{for(let he=0;he<be;he++){let R=se[he];Ce(R[2],R[1],R[0])}for(let he=0;he<be;he++){let R=se[he];Ce(R[0]+G*c,R[1]+G*c,R[2]+G*c)}}r.addGroup(ne,a.length/3-ne,0)})(),(function(){let ne=a.length/3,he=0;fe(X,he),he+=X.length;for(let R=0,J=L.length;R<J;R++){let v=L[R];fe(v,he),he+=v.length}r.addGroup(ne,a.length/3-ne,1)})();function fe(ne,he){let R=ne.length;for(;--R>=0;){let J=R,v=R-1;v<0&&(v=ne.length-1);for(let g=0,A=c+E*2;g<A;g++){let z=G*g,F=G*(g+1);Le(he+J+z,he+v+z,he+v+F,he+J+F)}}}function re(ne,he,R){l.push(ne),l.push(he),l.push(R)}function Ce(ne,he,R){Ne(ne),Ne(he),Ne(R);let J=a.length/3,v=M.generateTopUV(r,a,J-3,J-2,J-1);He(v[0]),He(v[1]),He(v[2])}function Le(ne,he,R,J){Ne(ne),Ne(he),Ne(J),Ne(he),Ne(R),Ne(J);let v=a.length/3,g=M.generateSideWallUV(r,a,v-6,v-3,v-2,v-1);He(g[0]),He(g[1]),He(g[3]),He(g[1]),He(g[2]),He(g[3])}function Ne(ne){a.push(l[ne*3+0]),a.push(l[ne*3+1]),a.push(l[ne*3+2])}function He(ne){n.push(ne.x),n.push(ne.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(i,r,a){if(a.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];a.shapes.push(o.uuid)}else a.shapes.push(i.uuid);return a.options=Object.assign({},r),r.extrudePath!==void 0&&(a.options.extrudePath=r.extrudePath.toJSON()),a})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Ds[a.type]().fromJSON(a)),new ic(r,t.options)}},qu={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new le(n,s),new le(o,l),new le(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],p=t[a*3],f=t[a*3+1],d=t[a*3+2],m=t[n*3],E=t[n*3+1],S=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new le(s,1-l),new le(h,1-u),new le(p,1-d),new le(m,1-S)]:[new le(o,1-l),new le(c,1-u),new le(f,1-d),new le(E,1-S)]}},mi=class rc extends Ot{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,p=i/l,f=[],d=[],m=[],E=[];for(let S=0;S<c;S++){let M=S*p-s;for(let _=0;_<h;_++){let T=_*u-n;d.push(T,-M,0),m.push(0,0,1),E.push(_/o),E.push(1-S/l)}}for(let S=0;S<l;S++)for(let M=0;M<o;M++){let _=M+h*S,T=M+h*(S+1),x=M+1+h*(S+1),b=M+1+h*S;f.push(_,T,b),f.push(T,x,b)}this.setIndex(f),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.width,t.height,t.widthSegments,t.heightSegments)}},Yu=class ac extends Ot{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,p=(i-t)/a,f=new U,d=new le;for(let m=0;m<=a;m++){for(let E=0;E<=r;E++){let S=n+E/r*s;f.x=u*Math.cos(S),f.y=u*Math.sin(S),l.push(f.x,f.y,f.z),h.push(0,0,1),d.x=(f.x/i+1)/2,d.y=(f.y/i+1)/2,c.push(d.x,d.y)}u+=p}for(let m=0;m<a;m++){let E=m*(r+1);for(let S=0;S<r;S++){let M=S+E,_=M+r+1,T=M+r+2,x=M+1;o.push(M,_,x),o.push(_,T,x)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ku=class nc extends Ot{constructor(t=new Br([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(n,3)),this.setAttribute("uv",new at(s,2));function h(c){let u=a.length/3,p=c.extractPoints(i),f=p.shape,d=p.holes;lr.isClockWise(f)===!1&&(f=f.reverse());for(let E=0,S=d.length;E<S;E++){let M=d[E];lr.isClockWise(M)===!0&&(d[E]=M.reverse())}let m=lr.triangulateShape(f,d);for(let E=0,S=d.length;E<S;E++){let M=d[E];f=f.concat(M)}for(let E=0,S=f.length;E<S;E++){let M=f[E];a.push(M.x,M.y,0),n.push(0,0,1),s.push(M.x,M.y)}for(let E=0,S=m.length;E<S;E++){let M=m[E],_=M[0]+u,T=M[1]+u,x=M[2]+u;r.push(_,T,x),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(i,r){if(r.shapes=[],Array.isArray(i))for(let a=0,n=i.length;a<n;a++){let s=i[a];r.shapes.push(s.uuid)}else r.shapes.push(i.uuid);return r})(this.parameters.shapes,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new nc(r,t.curveSegments)}},_t=class sc extends Ot{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new U,p=new U,f=[],d=[],m=[],E=[];for(let S=0;S<=r;S++){let M=[],_=S/r,T=s+_*o,x=t*Math.cos(T),b=Math.sqrt(t*t-x*x),P=0;S===0&&s===0?P=.5/i:S===r&&l===Math.PI&&(P=-.5/i);for(let N=0;N<=i;N++){let D=N/i,k=a+D*n;u.x=-b*Math.cos(k),u.y=x,u.z=b*Math.sin(k),d.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),E.push(D+P,1-_),M.push(h++)}c.push(M)}for(let S=0;S<r;S++)for(let M=0;M<i;M++){let _=c[S][M+1],T=c[S][M],x=c[S+1][M],b=c[S+1][M+1];(S!==0||s>0)&&f.push(_,T,b),(S!==r-1||l<Math.PI)&&f.push(T,x,b)}this.setIndex(f),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},An=class oc extends Ot{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],p=new U,f=new U,d=new U;for(let m=0;m<=r;m++){let E=s+m/r*o;for(let S=0;S<=a;S++){let M=S/a*n;f.x=(t+i*Math.cos(E))*Math.cos(M),f.y=(t+i*Math.cos(E))*Math.sin(M),f.z=i*Math.sin(E),h.push(f.x,f.y,f.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),d.subVectors(f,p).normalize(),c.push(d.x,d.y,d.z),u.push(S/a),u.push(m/r)}}for(let m=1;m<=r;m++)for(let E=1;E<=a;E++){let S=(a+1)*m+E-1,M=(a+1)*(m-1)+E-1,_=(a+1)*(m-1)+E,T=(a+1)*m+E;l.push(S,M,T),l.push(M,_,T)}this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Gr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Tl(a))a.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Tl(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Ft(e){let t={};for(let i=0;i<e.length;i++){let r=Gr(e[i]);for(let a in r)t[a]=r[a]}return t}function Tl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function El(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rt.workingColorSpace}var Zu={clone:Gr,merge:Ft},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hr=class extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qu=class extends hr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ed=class extends ar{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},td=class extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},id=class extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Rn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Na=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],(a=t[i-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rd=class extends Na{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_o,endingEnd:_o}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case xo:a=e,s=2*t-i;break;case Mo:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case xo:n=e,o=2*i-t;break;case Mo:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),d=f*f,m=d*f,E=-u*m+2*u*d-u*f,S=(1+u)*m+(-1.5-2*u)*d+(-.5+u)*f+1,M=(-1-p)*m+(1.5+p)*d+.5*f,_=p*m-p*d;for(let T=0;T!==s;++T)a[T]=E*n[h+T]+S*n[l+T]+M*n[o+T]+_*n[c+T];return a}},ad=class extends Na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},nd=class extends Na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sd=class extends Na{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let f=(i-t)/(r-t),d=1-f;for(let m=0;m!==s;++m)a[m]=n[l+m]*d+n[o+m]*f;return a}let u=s*2,p=e-1;for(let f=0;f!==s;++f){let d=n[l+f],m=n[o+f],E=p*u+f*2,S=c[E],M=c[E+1],_=e*u+f*2,T=h[_],x=h[_+1],b=ld(i,t,S,T,r);a[f]=Al(b,d,M,x,m)}return a}};function Al(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function od(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function ld(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Al(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=od(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var gi=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Rn(e.settings)&&(i.settings={inTangents:Hr(e.settings.inTangents,Array),outTangents:Hr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Jn:t=this.InterpolantFactoryMethodLinear;break;case $n:t=this.InterpolantFactoryMethodSmooth;break;case vo:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Jn;case this.InterpolantFactoryMethodSmooth:return $n;case this.InterpolantFactoryMethodBezier:return vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Rn(this.settings)&&(Rl(this.settings.inTangents,e),Rl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Rn(this.settings)&&(Cl(this.settings.inTangents,e),Cl(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ue("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ue("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===$n,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,c=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[c+p]||f!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,c=n*i;for(let u=0;u!==i;++u)t[c+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,n),this.values=t.slice(0,n*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Cl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}gi.prototype.ValueTypeName="",gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=Jn;var Ia=class extends gi{constructor(e,t,i){super(e,t,i)}};Ia.prototype.ValueTypeName="bool",Ia.prototype.ValueBufferType=Array,Ia.prototype.DefaultInterpolation=Ya,Ia.prototype.InterpolantFactoryMethodLinear=void 0,Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};hd.prototype.ValueTypeName="color";var cd=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};cd.prototype.ValueTypeName="number";var ud=class extends Na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Ai.slerpFlat(a,0,n,l-s,n,l,o);return a}},Pl=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName="quaternion",Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends gi{constructor(e,t,i){super(e,t,i)}};Da.prototype.ValueTypeName="string",Da.prototype.ValueBufferType=Array,Da.prototype.DefaultInterpolation=Ya,Da.prototype.InterpolantFactoryMethodLinear=void 0,Da.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};dd.prototype.ValueTypeName="vector";var Fs=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pd=class extends Fs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bs=new ht,Ll=new U,Nl=new U,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Bs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bs,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Bs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cn=new U,Pn=new Ai,vi=new U,Dl=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cn,Pn,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Pn,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Cn,Pn,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Pn,vi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xi=new U,Ul=new le,Ol=new le,$t=class extends Dl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Ol),t.subVectors(Ol,Ul)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fd=class extends Il{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Fl=class extends Fs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bl=class extends Dl{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},md=class extends Il{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zl=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new md}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Vr=-90,Wr=1,zs=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new $t(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let n=new $t(Vr,Wr,e,t);n.layers=this.layers,this.add(n);let s=new $t(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let o=new $t(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let l=new $t(Vr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let d=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=d,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},gd=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vd=RegExp("[\\[\\]\\.:\\/]","g"),ks="[^\\[\\]\\.:\\/]",_d="((?:WC+[\\/:])*)".replace("WC",ks),xd="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",ks),Md="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",ks),yd=RegExp("^"+_d+"([^\\[\\]:\\/]+)?"+xd+Md+"$"),Sd=["material","materials","bones","map"],Ln=["__proto__","constructor","prototype"],bd=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class Zr{constructor(t,i,r){this.path=i,this.parsedPath=r||Zr.parseTrackName(i),this.node=Zr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Zr.Composite(t,i,r):new Zr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vd,"")}static parseTrackName(t){let i=yd.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Sd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Zr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ln.includes(r)||Ln.includes(i.objectIndex)||Ln.includes(a)||Ln.includes(n)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){Ue("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=bd,xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray],xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kl=new ht,Td=class{constructor(e,t,i=0,r=1/0){this.ray=new cn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kl),this}intersectObject(e,t=!0,i=[]){return Gs(e,this,i,t),i.sort(Gl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Gs(e[r],this,i,t);return i.sort(Gl),i}};function Gl(e,t){return e.distance-t.distance}function Gs(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Gs(n[s],t,i,!0)}}var Hl=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};ta=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},ta.prototype.isMatrix2=!0;var Ed=class extends Gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vl(e,t,i,r){let a=(function(n){switch(n){case zi:case pc:return{byteLength:1,components:1};case ho:case fc:case ki:return{byteLength:2,components:1};case co:case uo:return{byteLength:2,components:4};case Zi:case mc:case pa:return{byteLength:4,components:1};case gc:case vc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${n}.`)})(r);switch(i){case _c:return e*t;case po:case fo:return e*t/a.components*a.byteLength;case qa:case mo:return e*t*2/a.components*a.byteLength;case xc:return e*t*3/a.components*a.byteLength;case Xa:case go:return e*t*4/a.components*a.byteLength;case Mc:case yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sc:case bc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Ac:return Math.max(e,16)*Math.max(t,8)/4;case Tc:case wc:return Math.max(e,8)*Math.max(t,8)/2;case Rc:case Cc:case Lc:case Nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pc:case Ic:case Dc:case Uc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kc:case Zc:case Jc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case $c:case Qc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case eu:case tu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wl(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function wd(e){let t=new WeakMap;function i(r,a){return r.start-a.start}return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=t.get(r);a&&(e.deleteBuffer(a.buffer),t.delete(r))},update:function(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let s=t.get(r);(!s||s.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,(function(s,o){let l=s.array,h=s.usage,c=l.byteLength,u=e.createBuffer(),p;if(e.bindBuffer(o,u),e.bufferData(o,l,h),s.onUploadCallback(),l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:c}})(r,a));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,l){let h=o.array,c=o.updateRanges;if(e.bindBuffer(l,s),c.length===0)e.bufferSubData(l,0,h);else{c.sort(i);let u=0;for(let p=1;p<c.length;p++){let f=c[u],d=c[p];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++u,c[u]=d)}c.length=u+1;for(let p=0,f=c.length;p<f;p++){let d=c[p];e.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}o.clearUpdateRanges()}o.onUploadCallback()})(n.buffer,r,a),n.version=r.version}}}}var $e={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Hs=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),a=new hr({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let n=new Z(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=Kt),new zs(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Xl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Z(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nn(e,t,i){return new Hs(e,{minFilter:Wa,generateMipmaps:t,type:ki,colorSpace:Qn,depthBuffer:i})}function Xr(e,t,i){return new hr({name:e,uniforms:t,vertexShader:$e.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function jl(e){return Xr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ql(e){return Xr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ad=256,Yl=256,Rd=512,Cd=class{constructor(e){this._cubeMapGenerator=new Xl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):2**r)/64,n=Math.min(Math.max($a(6/a),16),Ad),s=Math.min(2*n,Yl),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Nn(n,!1,!1),i.texture.minFilter=Kt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let u=this._blurMaterial.uniforms;return u.envMap.value=c.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(c.width/s),u.sourceSize.value=s,u.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($a(i),Yl),Rd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},_e={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_i={basic:{uniforms:Ft([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ft([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ft([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ft([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ft([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ft([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ft([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ft([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ft([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ft([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ft([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Ft([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Ft([_e.lights,_e.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};_i.physical={uniforms:Ft([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var In={r:0,b:0,g:0},Pd=new ht,Kl=new We;Kl.set(-1,0,0,0,1,0,0,0,1);function Ld(e,t,i,r,a,n){let s=new Ze(0),o=a===!0?0:1,l,h,c=null,u=0,p=null,f=new WeakMap,d=null;function m(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;M=(_===301||_===302||_===303||_===304)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?(function(T){let x=T.background,b=f.get(T);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(T,b));let P=T.backgroundBlurriness;if(b.texture!==x||b.version!==x.pmremVersion||b.blurriness!==P){let N=x.image;if(!(N&&(x.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;d===null&&(d=new Cd(e)),b.renderTarget=d.fromTexture(x,P,b.renderTarget),b.texture!==x&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),x.addEventListener("dispose",b.onTextureDispose),b.texture=x),b.version=x.pmremVersion,b.blurriness=P}return b.renderTarget.texture})(S):t.get(M)}return M}function E(S,M){S.getRGB(In,El(e)),i.buffers.color.setClear(In.r,In.g,In.b,M,n)}return{getClearColor:function(){return s},setClearColor:function(S,M=1){s.set(S),o=M,E(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,E(s,o)},render:function(S){let M=!1,_=m(S);_===null?E(s,o):_&&_.isColor&&(E(_,1),M=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,n):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(S,M){let _=m(M);_&&_.isCubeTexture?(h===void 0&&(h=new Z(new Ge(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:Gr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pd.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Kl),h.material.toneMapped=rt.getTransfer(_.colorSpace)!==Za,(c!==_||u!==_.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,p=e.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Z(new mi(2,2),new hr({name:"BackgroundMaterial",uniforms:Gr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=rt.getTransfer(_.colorSpace)!==Za,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,p=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}}}function Nd(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=h(null),n=a,s=!1;function o(S){return e.bindVertexArray(S)}function l(S){return e.deleteVertexArray(S)}function h(S){let M=[],_=[],T=[];for(let x=0;x<i;x++)M[x]=0,_[x]=0,T[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:_,attributeDivisors:T,object:S,attributes:{},index:null}}function c(){let S=n.newAttributes;for(let M=0,_=S.length;M<_;M++)S[M]=0}function u(S){p(S,0)}function p(S,M){let _=n.newAttributes,T=n.enabledAttributes,x=n.attributeDivisors;_[S]=1,T[S]===0&&(e.enableVertexAttribArray(S),T[S]=1),x[S]!==M&&(e.vertexAttribDivisor(S,M),x[S]=M)}function f(){let S=n.newAttributes,M=n.enabledAttributes;for(let _=0,T=M.length;_<T;_++)M[_]!==S[_]&&(e.disableVertexAttribArray(_),M[_]=0)}function d(S,M,_,T,x,b,P){P===!0?e.vertexAttribIPointer(S,M,_,x,b):e.vertexAttribPointer(S,M,_,T,x,b)}function m(){E(),s=!0,n!==a&&(n=a,o(n.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(S,M,_,T,x){let b=!1,P=(function(N,D,k,L){let H=L.wireframe===!0,q=r[D.id];q===void 0&&(q={},r[D.id]=q);let X=N.isInstancedMesh===!0?N.id:0,W=q[X];W===void 0&&(W={},q[X]=W);let G=W[k.id];G===void 0&&(G={},W[k.id]=G);let O=G[H];return O===void 0&&(O=h(e.createVertexArray()),G[H]=O),O})(S,T,_,M);n!==P&&(n=P,o(n.object)),(b=(function(N,D,k,L){let H=n.attributes,q=D.attributes,X=0,W=k.getAttributes();for(let G in W)if(W[G].location>=0){let O=H[G],te=q[G];if(te===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),O===void 0||O.attribute!==te||te&&O.data!==te.data)return!0;X++}return n.attributesNum!==X||n.index!==L})(S,T,_,x))&&(function(N,D,k,L){let H={},q=D.attributes,X=0,W=k.getAttributes();for(let G in W)if(W[G].location>=0){let O=q[G];O===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(O=N.instanceColor));let te={};te.attribute=O,O&&O.data&&(te.data=O.data),H[G]=te,X++}n.attributes=H,n.attributesNum=X,n.index=L})(S,T,_,x),x!==null&&t.update(x,e.ELEMENT_ARRAY_BUFFER),(b||s)&&(s=!1,(function(N,D,k,L){c();let H=L.attributes,q=k.getAttributes(),X=D.defaultAttributeValues;for(let W in q){let G=q[W];if(G.location>=0){let O=H[W];if(O===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){let te=O.normalized,ye=O.itemSize,pe=t.get(O);if(pe===void 0)continue;let ie=pe.buffer,se=pe.type,be=pe.bytesPerElement,Me=se===e.INT||se===e.UNSIGNED_INT||O.gpuType===1013;if(O.isInterleavedBufferAttribute){let fe=O.data,re=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ce=O.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le,fe.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Le=0;Le<G.locationSize;Le++)u(G.location+Le);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let Le=0;Le<G.locationSize;Le++)d(G.location+Le,ye/G.locationSize,se,te,re*be,(Ce+ye/G.locationSize*Le)*be,Me)}else{if(O.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe,O.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let fe=0;fe<G.locationSize;fe++)u(G.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let fe=0;fe<G.locationSize;fe++)d(G.location+fe,ye/G.locationSize,se,te,ye*be,ye/G.locationSize*fe*be,Me)}}else if(X!==void 0){let te=X[W];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(G.location,te);break;case 3:e.vertexAttrib3fv(G.location,te);break;case 4:e.vertexAttrib4fv(G.location,te);break;default:e.vertexAttrib1fv(G.location,te)}}}}f()})(S,M,_,T),x!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))},reset:m,resetDefaultState:E,dispose:function(){m();for(let S in r){let M=r[S];for(let _ in M){let T=M[_];for(let x in T){let b=T[x];for(let P in b)l(b[P].object),delete b[P];delete T[x]}}delete r[S]}},releaseStatesOfGeometry:function(S){if(r[S.id]===void 0)return;let M=r[S.id];for(let _ in M){let T=M[_];for(let x in T){let b=T[x];for(let P in b)l(b[P].object),delete b[P];delete T[x]}}delete r[S.id]},releaseStatesOfObject:function(S){for(let M in r){let _=r[M],T=S.isInstancedMesh===!0?S.id:0,x=_[T];if(x!==void 0){for(let b in x){let P=x[b];for(let N in P)l(P[N].object),delete P[N];delete x[b]}delete _[T],Object.keys(_).length===0&&delete r[M]}}},releaseStatesOfProgram:function(S){for(let M in r){let _=r[M];for(let T in _){let x=_[T];if(x[S.id]===void 0)continue;let b=x[S.id];for(let P in b)l(b[P].object),delete b[P];delete x[S.id]}}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:f}}function Id(e,t,i){let r;this.setMode=function(a){r=a},this.render=function(a,n){e.drawArrays(r,a,n),i.update(n,r,1)},this.renderInstances=function(a,n,s){s!==0&&(e.drawArraysInstanced(r,a,n,s),i.update(n,r,s))},this.renderMultiDraw=function(a,n,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,n,0,s);let o=0;for(let l=0;l<s;l++)o+=n[l];i.update(o,r,1)}}function Dd(e,t,i,r){let a;function n(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=i.precision===void 0?"highp":i.precision,o=n(s);o!==s&&(Fe("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.logarithmicDepthBuffer===!0&&l===!1;i.reversedDepthBuffer===!0&&l===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&l===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),_=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:n,textureFormatReadable:function(T){return T===1023||r.convert(T)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(T){let x=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&T!==1015&&!x&&r.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:h,reversedDepthBuffer:l,maxTextures:c,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:m,maxVaryings:E,maxFragmentUniforms:S,maxSamples:M,samples:_}}function Ud(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Di,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let p=c.length!==0||u||r!==0||a;return a=u,r=c.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(c,u){i=h(c,u,0)},this.setState=function(c,u,p){let f=c.clippingPlanes,d=c.clipIntersection,m=c.clipShadows,E=e.get(c);if(!a||f===null||f.length===0||n&&!m)n?h(null):(l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let S=n?0:r,M=S*4,_=E.clippingState||null;l.value=_,_=h(f,u,M,p);for(let T=0;T!==M;++T)_[T]=i[T];E.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=S}};function h(c,u,p,f){let d=c===null?0:c.length,m=null;if(d!==0){if(m=l.value,f!==!0||m===null){let E=p+d*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<E)&&(m=new Float32Array(E));for(let M=0,_=p;M!==d;++M,_+=4)s.copy(c[M]).applyMatrix4(S,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,m}}var Zl=256,Od=3,Fd=20,Jl=256,$l=16,Bd=3,zd=new U,kd=new Ze,Vs=class lc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=zd}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(kd));let E=new zs(r,a,c);return E.position.copy(o),E.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=m,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Zl,$a(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Zl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Nn(t,!1,!1),r=Math.log2(t)-Od;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Nn(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jl}u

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
	`),this._integrationMaterial=Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$l}},`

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
	`));let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/$l);for(let s=0;s<=r;s++){let o=lc.lodToRoughness(s,r);if(s>r-Bd)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Jl*o**4))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fd}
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
	`));let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function Gd(e){let t=new WeakMap,i=new WeakMap,r=null;function a(o,l){return l===303?o.mapping=301:l===304&&(o.mapping=302),o}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=i.get(l);h!==void 0&&(i.delete(l),h.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let c=h.mapping,u=c===303||c===304,p=c===301||c===302;if(u||p){let f=i.get(h),d=f===void 0?0:f.texture.pmremVersion;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return r===null&&(r=new Vs(e)),f=u?r.fromEquirectangular(h,f):r.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,i.set(h,f),f.texture;if(f!==void 0)return f.texture;{let m=h.image;return u&&m&&m.height>0||p&&m&&(function(E){let S=0;for(let M=0;M<6;M++)E[M]!==void 0&&S++;return S===6})(m)?(r===null&&(r=new Vs(e)),f=u?r.fromEquirectangular(h):r.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,i.set(h,f),h.addEventListener("dispose",s),f.texture):null}}}return h})(o):(function(h){if(h&&h.isTexture){let c=h.mapping;if(c===303||c===304){if(t.has(h))return a(t.get(h).texture,h.mapping);{let u=h.image;if(u&&u.height>0){let p=new Hs(u.height);return p.fromEquirectangularTexture(e,h),t.set(h,p),h.addEventListener("dispose",n),a(p.texture,h.mapping)}return null}}}return h})(o)},dispose:function(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Hd(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ti("WebGLRenderer: "+r+" extension not supported."),a}}}function Vd(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(c=>delete a[c]);function o(c){l(c.target)}function l(c){c.index!==null&&t.remove(c.index);for(let p in c.attributes)t.remove(c.attributes[p]);c.removeEventListener("dispose",o),delete a[c.id],s.unregister(c);let u=n.get(c);u&&(t.remove(u),n.delete(c)),r.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,i.memory.geometries--}function h(c){let u=c.index,p=c.attributes.position,f=0;if(p===void 0)return;let d=u===null?p.count-1:u.count,m=new(p.count>=65535?Vo:Ho)(Math.ceil(d/3)*6,1),E=m.array;if(u!==null){let M=u.array;f=u.version;for(let _=0,T=0;_<d;_+=3){let x=M[_+0],b=M[_+1],P=M[_+2];E[T++]=x,E[T++]=b,E[T++]=b,E[T++]=P,E[T++]=P,E[T++]=x}}else{f=p.version;for(let M=0,_=0;M<d;M+=3){let T=M+0,x=M+1,b=M+2;E[_++]=T,E[_++]=x,E[_++]=x,E[_++]=b,E[_++]=b,E[_++]=T}}m.version=f;let S=n.get(c);S&&t.remove(S),n.set(c,m)}return{get:function(c,u){return a[u.id]===void 0&&(u.addEventListener("dispose",o),a[u.id]=new WeakRef(u),s.register(u,u.id,u),i.memory.geometries++),u},update:function(c){let u=c.attributes;for(let p in u)t.update(u[p],e.ARRAY_BUFFER)},getWireframeAttribute:function(c){let u=n.get(c);if(u){let p=c.index;p!==null&&u.version<p.version&&h(c)}else h(c);return n.get(c)},dispose:function(){for(let c in a){let u=a[c].deref();u!==void 0&&l(u)}}}}function Wd(e,t,i){let r,a,n;this.setMode=function(s){r=s},this.setIndex=function(s){a=s.type,n=s.bytesPerElement},this.render=function(s,o){e.drawElements(r,o,a,s*n),i.update(o,r,1)},this.renderInstances=function(s,o,l){l!==0&&(e.drawElementsInstanced(r,o,a,s*n,l),i.update(o,r,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,o,0,a,s,0,l);let h=0;for(let c=0;c<l;c++)h+=o[c];i.update(h,r,1)}}function Xd(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:i,programs:null,autoReset:!0,reset:function(){i.calls=0,i.triangles=0,i.points=0,i.lines=0},update:function(r,a,n){switch(i.calls++,a){case e.TRIANGLES:i.triangles+=r/3*n;break;case e.LINES:i.lines+=r/2*n;break;case e.LINE_STRIP:i.lines+=n*(r-1);break;case e.LINE_LOOP:i.lines+=n*r;break;case e.POINTS:i.points+=n*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a)}}}}function jd(e,t,i){let r=new WeakMap,a=new gt;return{update:function(n,s,o){let l=n.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=h===void 0?0:h.length,u=r.get(s);if(u===void 0||u.count!==c){let D=function(){P.dispose(),r.delete(s),s.removeEventListener("dispose",D)};var p=D;u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,E=s.morphAttributes.position||[],S=s.morphAttributes.normal||[],M=s.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),m===!0&&(_=3);let T=s.attributes.position.count*_,x=1;T>t.maxTextureSize&&(x=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*x*4*c),P=new Po(b,T,x,c);P.type=pa,P.needsUpdate=!0;let N=_*4;for(let k=0;k<c;k++){let L=E[k],H=S[k],q=M[k],X=T*x*4*k;for(let W=0;W<L.count;W++){let G=W*N;f===!0&&(a.fromBufferAttribute(L,W),b[X+G+0]=a.x,b[X+G+1]=a.y,b[X+G+2]=a.z,b[X+G+3]=0),d===!0&&(a.fromBufferAttribute(H,W),b[X+G+4]=a.x,b[X+G+5]=a.y,b[X+G+6]=a.z,b[X+G+7]=0),m===!0&&(a.fromBufferAttribute(q,W),b[X+G+8]=a.x,b[X+G+9]=a.y,b[X+G+10]=a.z,b[X+G+11]=q.itemSize===4?a.w:1)}}u={count:c,texture:P,size:new le(T,x)},r.set(s,u),s.addEventListener("dispose",D)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let d=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(e,"morphTargetBaseInfluence",d),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}}}function qd(e,t,i,r,a){let n=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),r.releaseStatesOfObject(l),i.remove(l.instanceMatrix),l.instanceColor!==null&&i.remove(l.instanceColor)}return{update:function(o){let l=a.render.frame,h=o.geometry,c=t.get(o,h);if(n.get(c)!==l&&(t.update(c),n.set(c,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),n.get(o)!==l&&(i.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&i.update(o.instanceColor,e.ARRAY_BUFFER),n.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return c},dispose:function(){n=new WeakMap}}}var Yd={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Kd(e,t,i,r,a,n){let s=new ui(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ot;c.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new at([0,2,0,0,2,0],2));let u=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Z(c,u),f=new Bl(-1,1,1,-1,0,1),d=null,m=null,E=!1,S,M=null,_=[],T=!1,x=performance.now();this.setSize=function(b,P){s.setSize(b,P),o!==null&&o.setSize(b,P),l!==null&&l.setSize(b,P);for(let N=0;N<_.length;N++){let D=_[N];D.setSize&&D.setSize(b,P)}},this.setEffects=function(b){_=b,T=_.length>0&&_[0].isRenderPass===!0;let P=s.width,N=s.height;_.length>0&&o===null&&(o=new ui(P,N,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new ui(P,N,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let D=a===!0&&_.some(k=>k.needsDepthTexture===!0);D!==(s.depthTexture!==null)&&(D===!0&&h===null&&(h=new Fr(P,N),n===!0&&(h.format=ja,h.type=Zn)),s.dispose(),s.depthTexture=D?h:null,s.resolveDepthBuffer=D,s.storeMultisampledDepthBuffer=D);for(let k=0;k<_.length;k++){let L=_[k];L.setSize&&L.setSize(P,N),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(b,P){if(E||b.toneMapping===0&&_.length===0)return!1;if(M=P,P!==null){let N=P.width,D=P.height;(s.width!==N||s.height!==D)&&this.setSize(N,D)}return T===!1&&b.setRenderTarget(s),S=b.toneMapping,b.toneMapping=0,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=S,E=!0;let P=performance.now(),N=(P-x)/1e3;x=P;let D=s,k=o;for(let L=0;L<_.length;L++){let H=_[L];H.enabled!==!1&&(H.render(b,k,D,N),H.needsSwap!==!1&&(D=k,k=k===o?l:o))}if(d!==b.outputColorSpace||m!==b.toneMapping){d=b.outputColorSpace,m=b.toneMapping,u.defines={},rt.getTransfer(d)==="srgb"&&(u.defines.SRGB_TRANSFER="");let L=Yd[m];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(p,f),M=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Ql=new Zt,eh=new Fr(1,1),th=new nl(1),ih=new Po,rh=new cu,ah=new al,nh=[],sh=[],oh=new Float32Array(16),lh=new Float32Array(9),hh=new Float32Array(4);function jr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=nh[a];if(n===void 0&&(n=new Float32Array(a),nh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ct(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Pt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Dn(e,t){let i=sh[t];i===void 0&&(i=new Int32Array(t),sh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Zd(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Jd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2fv(this.addr,t),Pt(i,t)}}function $d(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ct(i,t))return;e.uniform3fv(this.addr,t),Pt(i,t)}}function Qd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4fv(this.addr,t),Pt(i,t)}}function ep(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;hh.set(r),e.uniformMatrix2fv(this.addr,!1,hh),Pt(i,r)}}function tp(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;lh.set(r),e.uniformMatrix3fv(this.addr,!1,lh),Pt(i,r)}}function ip(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;oh.set(r),e.uniformMatrix4fv(this.addr,!1,oh),Pt(i,r)}}function rp(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function ap(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2iv(this.addr,t),Pt(i,t)}}function np(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ct(i,t))return;e.uniform3iv(this.addr,t),Pt(i,t)}}function sp(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4iv(this.addr,t),Pt(i,t)}}function op(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function lp(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2uiv(this.addr,t),Pt(i,t)}}function hp(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ct(i,t))return;e.uniform3uiv(this.addr,t),Pt(i,t)}}function cp(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4uiv(this.addr,t),Pt(i,t)}}function Un(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function up(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),n;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),n=this.type===e.SAMPLER_2D_SHADOW?Un(eh):Ql,i.setTexture2D(t||n,a)}function dp(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||rh,a)}function pp(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),n;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),n=this.type===e.SAMPLER_CUBE_SHADOW?Un(th):ah,i.setTextureCube(t||n,a)}function fp(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||ih,a)}function mp(e,t){e.uniform1fv(this.addr,t)}function gp(e,t){let i=jr(t,this.size,2);e.uniform2fv(this.addr,i)}function vp(e,t){let i=jr(t,this.size,3);e.uniform3fv(this.addr,i)}function _p(e,t){let i=jr(t,this.size,4);e.uniform4fv(this.addr,i)}function xp(e,t){let i=jr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Mp(e,t){let i=jr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function yp(e,t){let i=jr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Sp(e,t){e.uniform1iv(this.addr,t)}function bp(e,t){e.uniform2iv(this.addr,t)}function Tp(e,t){e.uniform3iv(this.addr,t)}function Ep(e,t){e.uniform4iv(this.addr,t)}function wp(e,t){e.uniform1uiv(this.addr,t)}function Ap(e,t){e.uniform2uiv(this.addr,t)}function Rp(e,t){e.uniform3uiv(this.addr,t)}function Cp(e,t){e.uniform4uiv(this.addr,t)}function Pp(e,t,i){let r=this.cache,a=t.length,n=Dn(i,a),s;Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n)),s=this.type===e.SAMPLER_2D_SHADOW?Un(eh):Ql;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function Lp(e,t,i){let r=this.cache,a=t.length,n=Dn(i,a);Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||rh,n[s])}function Np(e,t,i){let r=this.cache,a=t.length,n=Dn(i,a),s;Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n)),s=this.type===e.SAMPLER_CUBE_SHADOW?Un(th):ah;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function Ip(e,t,i){let r=this.cache,a=t.length,n=Dn(i,a);Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||ih,n[s])}var Dp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Zd;case 35664:return Jd;case 35665:return $d;case 35666:return Qd;case 35674:return ep;case 35675:return tp;case 35676:return ip;case 5124:case 35670:return rp;case 35667:case 35671:return ap;case 35668:case 35672:return np;case 35669:case 35673:return sp;case 5125:return op;case 36294:return lp;case 36295:return hp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return fp}})(t.type)}},Up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return mp;case 35664:return gp;case 35665:return vp;case 35666:return _p;case 35674:return xp;case 35675:return Mp;case 35676:return yp;case 5124:case 35670:return Sp;case 35667:case 35671:return bp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return wp;case 36294:return Ap;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Ip}})(t.type)}},Op=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ws=/(\w+)(\])?(\[|\.)?/g;function ch(e,t){e.seq.push(t),e.map[t.id]=t}function Fp(e,t,i){let r=e.name,a=r.length;for(Ws.lastIndex=0;;){let n=Ws.exec(r),s=Ws.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o|=0),h===void 0||h==="["&&s+2===a){ch(i,h===void 0?new Dp(o,e,t):new Up(o,e,t));break}{let c=i.map[o];c===void 0&&(c=new Op(o),ch(i,c)),i=c}}}var On=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Fp(s,e.getUniformLocation(t,s.name),this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function uh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Bp=37297,zp=0,dh=new We;function ph(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+(function(o,l){let h=o.split(`
`),c=[],u=Math.max(l-6,0),p=Math.min(l+6,h.length);for(let f=u;f<p;f++){let d=f+1;c.push(`${d===l?">":" "} ${d}: ${h[f]}`)}return c.join(`
`)})(e.getShaderSource(t),s)}return a}var kp={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"},Fn=new U;function Ua(e){return e!==""}function fh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xs(e){return e.replace(Gp,Hp)}function Hp(e,t){let i=$e[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xs(i)}var Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(e){return e.replace(Vp,Wp)}function Wp(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function vh(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Xp={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"},jp={302:"ENVMAP_MODE_REFRACTION"},qp={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Yp(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=(function(k){return Xp[k.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=i.envMap===!1?"ENVMAP_MODE_REFLECTION":jp[i.envMapMode]||"ENVMAP_MODE_REFLECTION",u=i.envMap===!1?"ENVMAP_BLENDING_NONE":qp[i.combine]||"ENVMAP_BLENDING_NONE",p=[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`),f=(function(k){let L=[];for(let H in k){let q=k[H];q!==!1&&L.push("#define "+H+" "+q)}return L.join(`
`)})(n),d=a.createProgram(),m,E,S=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?((m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Ua).join(`
`)).length>0&&(m+=`
`),(E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Ua).join(`
`)).length>0&&(E+=`
`)):(m=[vh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),E=[vh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":$e.tonemapping_pars_fragment,i.toneMapping===0?"":(function(k,L){let H=kp[L];return H===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",L),"vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 toneMapping( vec3 color ) { return "+H+"ToneMapping( color ); }"})("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,(function(k,L){let H=(function(q){rt._getMatrix(dh,rt.workingColorSpace,q);let X=`mat3( ${dh.elements.map(W=>W.toFixed(4))} )`;switch(rt.getTransfer(q)){case Ka:return[X,"LinearTransferOETF"];case Za:return[X,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",q),[X,"LinearTransferOETF"]}})(L);return[`vec4 ${k}( vec4 value ) {`,`	return ${H[1]}( vec4( ${H[0]} * value.rgb, value.a ) );`,"}"].join(`
`)})("linearToOutputTexel",i.outputColorSpace),(rt.getLuminanceCoefficients(Fn),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fn.x.toFixed(4)}, ${Fn.y.toFixed(4)}, ${Fn.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ua).join(`
`)),s=Xs(s),s=fh(s,i),s=mh(s,i),o=Xs(o),o=fh(o,i),o=mh(o,i),s=gh(s),o=gh(o),i.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,E=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let M=S+m+s,_=S+E+o,T=uh(a,a.VERTEX_SHADER,M),x=uh(a,a.FRAGMENT_SHADER,_);a.attachShader(d,T),a.attachShader(d,x),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(d,0,"position"):a.bindAttribLocation(d,0,i.index0AttributeName),a.linkProgram(d);function b(k){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(d)||"",H=a.getShaderInfoLog(T)||"",q=a.getShaderInfoLog(x)||"",X=L.trim(),W=H.trim(),G=q.trim(),O=!0,te=!0;if(a.getProgramParameter(d,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,d,T,x);else{let ye=ph(a,T,"vertex"),pe=ph(a,x,"fragment");Ue("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(d,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+ye+`
`+pe)}else X===""?(W===""||G==="")&&(te=!1):Fe("WebGLProgram: Program Info Log:",X);te&&(k.diagnostics={runnable:O,programLog:X,vertexShader:{log:W,prefix:m},fragmentShader:{log:G,prefix:E}})}a.deleteShader(T),a.deleteShader(x),P=new On(a,d),N=(function(L,H){let q={},X=L.getProgramParameter(H,L.ACTIVE_ATTRIBUTES);for(let W=0;W<X;W++){let G=L.getActiveAttrib(H,W),O=G.name,te=1;G.type===L.FLOAT_MAT2&&(te=2),G.type===L.FLOAT_MAT3&&(te=3),G.type===L.FLOAT_MAT4&&(te=4),q[O]={type:G.type,location:L.getAttribLocation(H,O),locationSize:te}}return q})(a,d)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let N;this.getAttributes=function(){return N===void 0&&b(this),N};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(d,Bp)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(d),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=zp++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=x,this}var Kp=0,Zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jp(e),t.set(e,i)),i}},Jp=class{constructor(e){this.id=Kp++,this.code=e,this.usedTimes=0}};function $p(e,t,i,r,a,n){let s=new ls,o=new Zp,l=new Set,h=[],c=new Map,u=r.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,m,E,S,M,_){var T;let x=S.fog,b=M.geometry,P=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?S.environment:null,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,D=t.get(d.envMap||P,N),k=p[d.type],L=r.precision;d.precision!==null&&(L=r.getMaxPrecision(d.precision))!==d.precision&&Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",L,"instead.");let H=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,q=H===void 0?0:H.length,X=0,W,G,O,te;if(b.morphAttributes.position!==void 0&&(X=1),b.morphAttributes.normal!==void 0&&(X=2),b.morphAttributes.color!==void 0&&(X=3),k){let dt=_i[k];W=dt.vertexShader,G=dt.fragmentShader}else{W=d.vertexShader,G=d.fragmentShader;let dt=o.getVertexShaderStage(d),wt=o.getFragmentShaderStage(d);o.update(d,dt,wt),O=dt.id,te=wt.id}let ye=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),ie=M.isInstancedMesh===!0,se=M.isBatchedMesh===!0,be=!!d.map,Me=!!d.matcap,fe=!!D,re=fe&&D.isPMREMTexture===!0,Ce=!!d.aoMap,Le=!!d.lightMap,Ne=!!d.bumpMap&&d.wireframe===!1,He=!!d.normalMap,ne=!!d.displacementMap,he=!!d.emissiveMap,R=!!d.metalnessMap,J=!!d.roughnessMap,v=d.anisotropy>0,g=d.clearcoat>0,A=d.diffuseRoughness>0,z=d.dispersion>0,F=d.retroreflectivity>0,K=d.iridescence>0,Q=d.sheen>0,C=d.transmission>0,w=v&&!!d.anisotropyMap,Ee=g&&!!d.clearcoatMap,Ae=g&&!!d.clearcoatNormalMap,me=g&&!!d.clearcoatRoughnessMap,oe=A&&!!d.diffuseRoughnessMap,Ye=K&&!!d.iridescenceMap,ge=K&&!!d.iridescenceThicknessMap,we=Q&&!!d.sheenColorMap,Qe=Q&&!!d.sheenRoughnessMap,de=!!d.specularMap,Pe=!!d.specularColorMap,Xe=!!d.specularIntensityMap,st=C&&!!d.transmissionMap,nt=C&&!!d.thicknessMap,St=!!d.gradientMap,ct=!!d.alphaMap,Se=d.alphaTest>0,ke=!!d.alphaHash,Ie=!!d.extensions,Et=0;d.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Et=e.toneMapping);let bt=re?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ut={shaderID:k,shaderType:d.type,shaderName:d.name,vertexShader:W,fragmentShader:G,defines:d.defines,customVertexShaderID:O,customFragmentShaderID:te,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:L,batching:se,batchingColor:se&&M._colorsTexture!==null,instancing:ie,instancingColor:ie&&M.instanceColor!==null,instancingMorph:ie&&M.morphTexture!==null,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:be,matcap:Me,envMap:fe,envMapMode:fe&&D.mapping,envMapPMREM:re,envMapMaxLod:re?bt.length-1:null,envMapSize:re?bt[0].width:null,aoMap:Ce,lightMap:Le,bumpMap:Ne,normalMap:He,displacementMap:ne,emissiveMap:he,normalMapObjectSpace:He&&d.normalMapType===1,normalMapTangentSpace:He&&d.normalMapType===0,packedNormalMap:He&&d.normalMapType===0&&((T=d.normalMap.format)===1030||T===37490||T===36285),metalnessMap:R,roughnessMap:J,anisotropy:v,anisotropyMap:w,clearcoat:g,clearcoatMap:Ee,clearcoatNormalMap:Ae,clearcoatRoughnessMap:me,diffuseRoughness:A,diffuseRoughnessMap:oe,dispersion:z,retroreflection:F,iridescence:K,iridescenceMap:Ye,iridescenceThicknessMap:ge,sheen:Q,sheenColorMap:we,sheenRoughnessMap:Qe,specularMap:de,specularColorMap:Pe,specularIntensityMap:Xe,transmission:C,transmissionMap:st,thicknessMap:nt,gradientMap:St,opaque:d.transparent===!1&&d.blending===1&&d.alphaToCoverage===!1,alphaMap:ct,alphaTest:Se,alphaHash:ke,combine:d.combine,mapUv:be&&f(d.map.channel),aoMapUv:Ce&&f(d.aoMap.channel),lightMapUv:Le&&f(d.lightMap.channel),bumpMapUv:Ne&&f(d.bumpMap.channel),normalMapUv:He&&f(d.normalMap.channel),displacementMapUv:ne&&f(d.displacementMap.channel),emissiveMapUv:he&&f(d.emissiveMap.channel),metalnessMapUv:R&&f(d.metalnessMap.channel),roughnessMapUv:J&&f(d.roughnessMap.channel),anisotropyMapUv:w&&f(d.anisotropyMap.channel),clearcoatMapUv:Ee&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:Ye&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&f(d.sheenRoughnessMap.channel),specularMapUv:de&&f(d.specularMap.channel),specularColorMapUv:Pe&&f(d.specularColorMap.channel),specularIntensityMapUv:Xe&&f(d.specularIntensityMap.channel),transmissionMapUv:st&&f(d.transmissionMap.channel),thicknessMapUv:nt&&f(d.thicknessMap.channel),alphaMapUv:ct&&f(d.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(He||v),vertexNormals:!!b.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!b.attributes.uv&&(be||ct),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||b.attributes.normal===void 0&&He===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:X,numSunLights:m.sun.length,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numSunLightShadows:m.sunShadowMap.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbeGrids:_.filter(dt=>dt.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:Et,decodeVideoTexture:be&&d.map.isVideoTexture===!0&&rt.getTransfer(d.map.colorSpace)==="srgb",decodeVideoTextureEmissive:he&&d.emissiveMap.isVideoTexture===!0&&rt.getTransfer(d.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===2,flipSided:d.side===1,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ie&&d.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&d.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut},getProgramCacheKey:function(d){let m=[];if(d.shaderID?m.push(d.shaderID):(m.push(d.customVertexShaderID),m.push(d.customFragmentShaderID)),d.defines!==void 0)for(let E in d.defines)m.push(E),m.push(d.defines[E]);return d.isRawShaderMaterial===!1&&(m.push(d.precision),m.push(d.outputColorSpace),m.push(d.envMapMode),m.push(d.envMapPMREM),m.push(d.envMapMaxLod),m.push(d.envMapSize),m.push(d.mapUv),m.push(d.alphaMapUv),m.push(d.lightMapUv),m.push(d.aoMapUv),m.push(d.bumpMapUv),m.push(d.normalMapUv),m.push(d.displacementMapUv),m.push(d.emissiveMapUv),m.push(d.metalnessMapUv),m.push(d.roughnessMapUv),m.push(d.anisotropyMapUv),m.push(d.clearcoatMapUv),m.push(d.clearcoatNormalMapUv),m.push(d.clearcoatRoughnessMapUv),m.push(d.diffuseRoughnessMapUv),m.push(d.iridescenceMapUv),m.push(d.iridescenceThicknessMapUv),m.push(d.sheenColorMapUv),m.push(d.sheenRoughnessMapUv),m.push(d.specularMapUv),m.push(d.specularColorMapUv),m.push(d.specularIntensityMapUv),m.push(d.transmissionMapUv),m.push(d.thicknessMapUv),m.push(d.combine),m.push(d.fogExp2),m.push(d.sizeAttenuation),m.push(d.morphTargetsCount),m.push(d.numSunLights),m.push(d.numDirLights),m.push(d.numPointLights),m.push(d.numSpotLights),m.push(d.numSpotLightMaps),m.push(d.numHemiLights),m.push(d.numRectAreaLights),m.push(d.numSunLightShadows),m.push(d.numDirLightShadows),m.push(d.numPointLightShadows),m.push(d.numSpotLightShadows),m.push(d.numSpotLightShadowsWithMaps),m.push(d.numLightProbeGrids),m.push(d.shadowMapType),m.push(d.toneMapping),m.push(d.numClippingPlanes),m.push(d.numClipIntersection),m.push(d.depthPacking),s.disableAll(),d.instancing&&s.enable(0),d.instancingColor&&s.enable(1),d.instancingMorph&&s.enable(2),d.matcap&&s.enable(3),d.envMap&&s.enable(4),d.normalMapObjectSpace&&s.enable(5),d.normalMapTangentSpace&&s.enable(6),d.clearcoat&&s.enable(7),d.iridescence&&s.enable(8),d.alphaTest&&s.enable(9),d.vertexColors&&s.enable(10),d.vertexAlphas&&s.enable(11),d.vertexUv1s&&s.enable(12),d.vertexUv2s&&s.enable(13),d.vertexUv3s&&s.enable(14),d.vertexTangents&&s.enable(15),d.anisotropy&&s.enable(16),d.alphaHash&&s.enable(17),d.batching&&s.enable(18),d.dispersion&&s.enable(19),d.retroreflection&&s.enable(24),d.diffuseRoughness&&s.enable(25),d.batchingColor&&s.enable(20),d.gradientMap&&s.enable(21),d.packedNormalMap&&s.enable(22),d.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),d.fog&&s.enable(0),d.useFog&&s.enable(1),d.flatShading&&s.enable(2),d.logarithmicDepthBuffer&&s.enable(3),d.reversedDepthBuffer&&s.enable(4),d.skinning&&s.enable(5),d.morphTargets&&s.enable(6),d.morphNormals&&s.enable(7),d.morphColors&&s.enable(8),d.premultipliedAlpha&&s.enable(9),d.shadowMapEnabled&&s.enable(10),d.doubleSided&&s.enable(11),d.flipSided&&s.enable(12),d.useDepthPacking&&s.enable(13),d.dithering&&s.enable(14),d.transmission&&s.enable(15),d.sheen&&s.enable(16),d.opaque&&s.enable(17),d.pointsUvs&&s.enable(18),d.decodeVideoTexture&&s.enable(19),d.decodeVideoTextureEmissive&&s.enable(20),d.alphaToCoverage&&s.enable(21),d.numLightProbeGrids>0&&s.enable(22),d.hasPositionAttribute&&s.enable(23),m.push(s.mask)),m.push(d.customProgramCacheKey),m.join()},getUniforms:function(d){let m=p[d.type],E;if(m){let S=_i[m];E=Zu.clone(S.uniforms)}else E=d.uniforms;return E},acquireProgram:function(d,m){let E=c.get(m);return E===void 0?(E=new Yp(e,m,d,a),h.push(E),c.set(m,E)):++E.usedTimes,E},releaseProgram:function(d){if(--d.usedTimes===0){let m=h.indexOf(d);h[m]=h[h.length-1],h.pop(),c.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:h,dispose:function(){o.dispose()}}}function Qp(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i},remove:function(t){e.delete(t)},update:function(t,i,r){e.get(t)[i]=r},dispose:function(){e=new WeakMap}}}function ef(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _h(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xh(){let e=[],t=0,i=[],r=[],a=[];function n(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,h,c,u,p){let f=e[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:h,materialVariant:n(o),groupOrder:c,renderOrder:o.renderOrder,z:u,group:p},e[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=h,f.materialVariant=n(o),f.groupOrder=c,f.renderOrder=o.renderOrder,f.z=u,f.group=p),t++,f}return{opaque:i,transmissive:r,transparent:a,init:function(){t=0,i.length=0,r.length=0,a.length=0},push:function(o,l,h,c,u,p,f){f.reversedDepth===!0&&(u=-u);let d=s(o,l,h,c,u,p);h.transmission>0?r.push(d):h.transparent===!0?a.push(d):i.push(d)},unshift:function(o,l,h,c,u,p){let f=s(o,l,h,c,u,p);h.transmission>0?r.unshift(f):h.transparent===!0?a.unshift(f):i.unshift(f)},finish:function(){for(let o=t,l=e.length;o<l;o++){let h=e[o];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(o,l){i.length>1&&i.sort(o||ef),r.length>1&&r.sort(l||_h),a.length>1&&a.sort(l||_h)}}}function tf(){let e=new WeakMap;return{get:function(t,i){let r=e.get(t),a;return r===void 0?(a=new xh,e.set(t,[a])):i>=r.length?(a=new xh,r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function rf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new U,color:new Ze};break;case"SpotLight":i={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=i,i}}}var af=0;function nf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sf(e){let t=new rf,i=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"SunLight":case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new U,n=new ht,s=new ht;return{setup:function(o){let l=0,h=0,c=0,u=0,p=0,f=0,d=0,m=0,E=0,S=0,M=0,_=0,T=0,x=0,b=0,P=0;o.sort(nf);for(let D=0,k=o.length;D<k;D++){let L=o[D],H=L.color,q=L.intensity,X=L.distance,W=null;if(L.shadow&&L.shadow.map&&(W=L.shadow.map.texture.format===1030?L.shadow.map.texture:L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=H.r*q,h+=H.g*q,c+=H.b*q;else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,te=i.get(L);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),r.sunShadow[p]=te,r.sunShadowMap[p]=W;let ye=O.getViewportCount();for(let pe=0;pe<ye;pe++)r.sunShadowMatrix[f+pe]=O.getMatrix(pe),r.sunShadowCascade[f+pe]=O._cascadeData[pe];f+=ye,p++}r.sun[u]=G,u++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,te=i.get(L);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,r.directionalShadow[d]=te,r.directionalShadowMap[d]=W,r.directionalShadowMatrix[d]=L.shadow.matrix,_++}r.directional[d]=G,d++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(H).multiplyScalar(q),G.distance=X,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,r.spot[E]=G;let O=L.shadow;if(L.map&&(r.spotLightMap[b]=L.map,b++,O.updateMatrices(L),L.castShadow&&P++),r.spotLightMatrix[E]=O.matrix,L.castShadow){let te=i.get(L);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,r.spotShadow[E]=te,r.spotShadowMap[E]=W,x++}E++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(H).multiplyScalar(q),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=G,S++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let O=L.shadow,te=i.get(L);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,te.shadowCameraNear=O.camera.near,te.shadowCameraFar=O.camera.far,r.pointShadow[m]=te,r.pointShadowMap[m]=W,r.pointShadowMatrix[m]=L.shadow.matrix,T++}r.point[m]=G,m++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(q),G.groundColor.copy(L.groundColor).multiplyScalar(q),r.hemi[M]=G,M++}}S>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_FLOAT_1,r.rectAreaLTC2=_e.LTC_FLOAT_2):(r.rectAreaLTC1=_e.LTC_HALF_1,r.rectAreaLTC2=_e.LTC_HALF_2)),r.ambient[0]=l,r.ambient[1]=h,r.ambient[2]=c;let N=r.hash;(N.sunLength!==u||N.directionalLength!==d||N.pointLength!==m||N.spotLength!==E||N.rectAreaLength!==S||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==_||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==b)&&(r.sun.length=u,r.directional.length=d,r.spot.length=E,r.rectArea.length=S,r.point.length=m,r.hemi.length=M,r.sunShadow.length=p,r.sunShadowMap.length=p,r.sunShadowMatrix.length=f,r.sunShadowCascade.length=f,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.directionalShadowMatrix.length=_,r.pointShadow.length=T,r.pointShadowMap.length=T,r.pointShadowMatrix.length=T,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+b-P,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=P,N.sunLength=u,N.directionalLength=d,N.pointLength=m,N.spotLength=E,N.rectAreaLength=S,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=_,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=b,r.version=af++)},setupView:function(o,l){let h=0,c=0,u=0,p=0,f=0,d=0,m=l.matrixWorldInverse;for(let E=0,S=o.length;E<S;E++){let M=o[E];if(M.isSunLight){let _=r.sun[h];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let _=r.directional[c];_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),c++}else if(M.isSpotLight){let _=r.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=r.rectArea[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),f++}else if(M.isPointLight){let _=r.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=r.hemi[d];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),d++}}},state:r}}function Mh(e){let t=new sf(e),i=[],r=[],a=[],n={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){n.camera=s,i.length=0,r.length=0,a.length=0},state:n,setupLights:function(){t.setup(i),a.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){s.isLightProbeGrid?a.push(s):i.push(s)},pushShadow:function(s){r.push(s)}}}function of(e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),n;return a===void 0?(n=new Mh(e),t.set(i,[n])):r>=a.length?(n=new Mh(e),a.push(n)):n=a[r],n},dispose:function(){t=new WeakMap}}}var lf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hf=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cf=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],uf=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yh=new ht,Oa=new U,js=new U;function df(e,t,i){let r=new Ea,a=new le,n=new le,s=new gt,o=new td,l=new id,h={},c=i.maxTextureSize,u={0:1,1:0,2:2},p=new hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:lf,fragmentShader:hf}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ot;d.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Z(d,p),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(b,P,N){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||b.length===0)return;this.type===2&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let D=e.getRenderTarget(),k=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),H=e.state;H.setBlending(0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=S!==this.type;q&&P.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(W=>W.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,W=b.length;X<W;X++){let G=b[X],O=G.shadow;if(O===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let te=O.getFrameExtents();a.multiply(te),n.copy(O.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/te.x),a.x=n.x*te.x,O.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/te.y),a.y=n.y*te.y,O.mapSize.y=n.y));let ye=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=ye,O.map===null||q===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===3){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ui(a.x,a.y,{format:qa,type:ki,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Fr(a.x,a.y,pa),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=fa,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt}else G.isPointLight?(O.map=new Hs(a.x),O.map.depthTexture=new nl(a.x,Zi)):(O.map=new ui(a.x,a.y),O.map.depthTexture=new Fr(a.x,a.y,Zi)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=fa,this.type===1?(O.map.depthTexture.compareFunction=ye?518:515,O.map.depthTexture.minFilter=Kt,O.map.depthTexture.magFilter=Kt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let pe=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,N);let ie=O.camera.layers.mask&4294967294?O.camera.layers:N.layers;for(let se=0;se<pe;se++){let be=O.getCamera(se);if(G.isPointLight){let Me=O.camera,fe=O.matrix,re=G.distance||Me.far;re!==Me.far&&(Me.far=re,Me.updateProjectionMatrix()),Oa.setFromMatrixPosition(G.matrixWorld),Me.position.copy(Oa),js.copy(Me.position),js.add(cf[se]),Me.up.copy(uf[se]),Me.lookAt(js),Me.updateMatrixWorld(),fe.makeTranslation(-Oa.x,-Oa.y,-Oa.z),yh.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),O._frustum.setFromProjectionMatrix(yh,Me.coordinateSystem,Me.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,se),e.clear();else{se===0&&(e.setRenderTarget(O.map),e.clear());let Me=O.getViewport(se);s.set(n.x*Me.x,n.y*Me.y,n.x*Me.z,n.y*Me.w),H.viewport(s)}r=O.getFrustum(se),T(P,N,be,G,ie,this.type)}O.isPointLightShadow!==!0&&this.type===3&&M(O,N),O.needsUpdate=!1}S=this.type,E.needsUpdate=!1,e.setRenderTarget(D,k,L)};function M(b,P){let N=t.update(m);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ui(a.x,a.y,{format:qa,type:ki}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(P,null,N,p,m,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(P,null,N,f,m,null)}function _(b,P,N,D){let k=null,L=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)k=L;else if(k=N.isPointLight===!0?l:o,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let H=k.uuid,q=P.uuid,X=h[H];X===void 0&&(X={},h[H]=X);let W=X[q];W===void 0&&(W=k.clone(),X[q]=W,P.addEventListener("dispose",x)),k=W}if(k.visible=P.visible,k.wireframe=P.wireframe,D===3?k.side=P.shadowSide===null?P.side:P.shadowSide:k.side=P.shadowSide===null?u[P.side]:P.shadowSide,k.alphaMap=P.alphaMap,k.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,k.map=P.map,k.clipShadows=P.clipShadows,k.clippingPlanes=P.clippingPlanes,k.clipIntersection=P.clipIntersection,k.displacementMap=P.displacementMap,k.displacementScale=P.displacementScale,k.displacementBias=P.displacementBias,k.wireframeLinewidth=P.wireframeLinewidth,k.linewidth=P.linewidth,N.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let H=e.properties.get(k);H.light=N}return k}function T(b,P,N,D,k,L){if(b.visible===!1)return;if(b.layers.test(k)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===3)&&(!b.frustumCulled||b.intersectsFrustum(r))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);let q=t.update(b),X=b.material;if(Array.isArray(X)){let W=q.groups;for(let G=0,O=W.length;G<O;G++){let te=W[G],ye=X[te.materialIndex];if(ye&&ye.visible){let pe=_(b,ye,D,L);b.onBeforeShadow(e,b,P,N,q,pe,te),e.renderBufferDirect(N,null,q,pe,b,te),b.onAfterShadow(e,b,P,N,q,pe,te)}}}else if(X.visible){let W=_(b,X,D,L);b.onBeforeShadow(e,b,P,N,q,W,null),e.renderBufferDirect(N,null,q,W,b,null),b.onAfterShadow(e,b,P,N,q,W,null)}}let H=b.children;for(let q=0,X=H.length;q<X;q++)T(H[q],P,N,D,k,L)}function x(b){b.target.removeEventListener("dispose",x);for(let P in h){let N=h[P],D=b.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function pf(e,t){let i=new function(){let R=!1,J=new gt,v=null,g=new gt(0,0,0,0);return{setMask:function(A){v!==A&&!R&&(e.colorMask(A,A,A,A),v=A)},setLocked:function(A){R=A},setClear:function(A,z,F,K,Q){Q===!0&&(A*=K,z*=K,F*=K),J.set(A,z,F,K),g.equals(J)===!1&&(e.clearColor(A,z,F,K),g.copy(J))},reset:function(){R=!1,v=null,g.set(-1,0,0,0)}}},r=new function(){let R=!1,J=!1,v=null,g=null,A=null;return{setReversed:function(z){if(J!==z){let F=t.get("EXT_clip_control");z?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),J=z;let K=A;A=null,this.setClear(K)}},getReversed:function(){return J},setTest:function(z){z?fe(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(z){v!==z&&!R&&(e.depthMask(z),v=z)},setFunc:function(z){if(J&&(z=au[z]),g!==z){switch(z){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}g=z}},setLocked:function(z){R=z},setClear:function(z){A!==z&&(A=z,J&&(z=1-z),e.clearDepth(z))},reset:function(){R=!1,v=null,g=null,A=null,J=!1}}},a=new function(){let R=!1,J=null,v=null,g=null,A=null,z=null,F=null,K=null,Q=null;return{setTest:function(C){R||(C?fe(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(C){J!==C&&!R&&(e.stencilMask(C),J=C)},setFunc:function(C,w,Ee){(v!==C||g!==w||A!==Ee)&&(e.stencilFunc(C,w,Ee),v=C,g=w,A=Ee)},setOp:function(C,w,Ee){(z!==C||F!==w||K!==Ee)&&(e.stencilOp(C,w,Ee),z=C,F=w,K=Ee)},setLocked:function(C){R=C},setClear:function(C){Q!==C&&(e.clearStencil(C),Q=C)},reset:function(){R=!1,J=null,v=null,g=null,A=null,z=null,F=null,K=null,Q=null}}},n={},s=new WeakMap,o={},l={},h={},c=new WeakMap,u=[],p=null,f=!1,d=null,m=null,E=null,S=null,M=null,_=null,T=null,x=new Ze(0,0,0),b=0,P=!1,N=null,D=null,k=null,L=null,H=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")===-1?G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=W>=2):(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=W>=1);let O=null,te={},ye=e.getParameter(e.SCISSOR_BOX),pe=e.getParameter(e.VIEWPORT),ie=new gt().fromArray(ye),se=new gt().fromArray(pe);function be(R,J,v,g){let A=new Uint8Array(4),z=e.createTexture();e.bindTexture(R,z),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let F=0;F<v;F++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(J,0,e.RGBA,1,1,g,0,e.RGBA,e.UNSIGNED_BYTE,A):e.texImage2D(J+F,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,A);return z}let Me={};Me[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),fe(e.DEPTH_TEST),r.setFunc(3),He(!1),ne(1),fe(e.CULL_FACE),Ne(0);function fe(R){o[R]!==!0&&(e.enable(R),o[R]=!0)}function re(R){o[R]!==!1&&(e.disable(R),o[R]=!1)}let Ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};Ce[103]=e.MIN,Ce[104]=e.MAX;let Le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(R,J,v,g,A,z,F,K,Q,C){if(R===0)f===!0&&(re(e.BLEND),f=!1);else if(f===!1&&(fe(e.BLEND),f=!0),R!==5){if(R!==d||C!==P){if((m!==100||M!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,M=100),C)switch(R){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ue("WebGLState: Invalid blending: ",R)}else switch(R){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",R)}E=null,S=null,_=null,T=null,x.set(0,0,0),b=0,d=R,P=C}}else A||=J,z||=v,F||=g,(J!==m||A!==M)&&(e.blendEquationSeparate(Ce[J],Ce[A]),m=J,M=A),(v!==E||g!==S||z!==_||F!==T)&&(e.blendFuncSeparate(Le[v],Le[g],Le[z],Le[F]),E=v,S=g,_=z,T=F),(K.equals(x)===!1||Q!==b)&&(e.blendColor(K.r,K.g,K.b,Q),x.copy(K),b=Q),d=R,P=!1}function He(R){N!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),N=R)}function ne(R){R===0?re(e.CULL_FACE):(fe(e.CULL_FACE),R!==D&&(R===1?e.cullFace(e.BACK):R===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=R}function he(R,J,v){R?(fe(e.POLYGON_OFFSET_FILL),(L!==J||H!==v)&&(L=J,H=v,r.getReversed()&&(J=-J,v=-v),e.polygonOffset(J,v))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:fe,disable:re,bindFramebuffer:function(R,J){return R===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===J&&h[e.READ_FRAMEBUFFER]===J?!1:(e.bindFramebuffer(e.FRAMEBUFFER,J),h[e.DRAW_FRAMEBUFFER]=J,h[e.READ_FRAMEBUFFER]=J,!0):h[R]!==J&&(e.bindFramebuffer(R,J),h[R]=J,!0)},getBoundFramebuffer:function(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),h[R]||null},drawBuffers:function(R,J){let v=u,g=!1;if(R){(v=c.get(J))===void 0&&(v=[],c.set(J,v));let A=R.textures;if(v.length!==A.length||v[0]!==e.COLOR_ATTACHMENT0){for(let z=0,F=A.length;z<F;z++)v[z]=e.COLOR_ATTACHMENT0+z;v.length=A.length,g=!0}}else v[0]!==e.BACK&&(v[0]=e.BACK,g=!0);g&&e.drawBuffers(v)},useProgram:function(R){return p!==R&&(e.useProgram(R),p=R,!0)},setBlending:Ne,setMaterial:function(R,J){R.side===2?re(e.CULL_FACE):fe(e.CULL_FACE);let v=R.side===1;J&&(v=!v),He(v),R.blending===1&&R.transparent===!1?Ne(0):Ne(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),i.setMask(R.colorWrite);let g=R.stencilWrite;a.setTest(g),g&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),he(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:He,setCullFace:ne,setLineWidth:function(R){R!==k&&(X&&e.lineWidth(R),k=R)},setPolygonOffset:he,setScissorTest:function(R){R?fe(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(R){R===void 0&&(R=e.TEXTURE0+q-1),O!==R&&(e.activeTexture(R),O=R)},bindTexture:function(R,J,v){v===void 0&&(v=O===null?e.TEXTURE0+q-1:O);let g=te[v];g===void 0&&(g={type:void 0,texture:void 0},te[v]=g),(g.type!==R||g.texture!==J)&&(O!==v&&(e.activeTexture(v),O=v),e.bindTexture(R,J||Me[R]),g.type=R,g.texture=J)},unbindTexture:function(){let R=te[O];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}},pixelStorei:function(R,J){l[R]!==J&&(e.pixelStorei(R,J),l[R]=J)},getParameter:function(R){return l[R]===void 0?e.getParameter(R):l[R]},updateUBOMapping:function(R,J){let v=s.get(J);v===void 0&&(v=new WeakMap,s.set(J,v));let g=v.get(R);g===void 0&&(g=e.getUniformBlockIndex(J,R.name),e.uniformBlockBinding(J,g,g),v.set(R,g))},uniformBlockBinding:function(R,J,v){let g=s.get(J).get(R);n[g]!==v&&(e.bindBufferBase(e.UNIFORM_BUFFER,g,v),n[g]=v)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(R){Ue("WebGLState:",R)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(R){Ue("WebGLState:",R)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Ue("WebGLState:",R)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Ue("WebGLState:",R)}},scissor:function(R){ie.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),ie.copy(R))},viewport:function(R){se.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),se.copy(R))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),o={},l={},O=null,te={},h={},n={},c=new WeakMap,u=[],p=null,f=!1,d=null,m=null,E=null,S=null,M=null,_=null,T=null,x=new Ze(0,0,0),b=0,P=!1,N=null,D=null,k=null,L=null,H=null,ie.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),i.reset(),r.reset(),a.reset()}}}function ff(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,m=new FinalizationRegistry(v=>d.delete(v)),E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(v,g){return E?new OffscreenCanvas(v,g):Ja("canvas")}function M(v,g,A){let z=1,F=J(v);if((F.width>A||F.height>A)&&(z=A/Math.max(F.width,F.height)),z<1){if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let K=Math.floor(z*F.width),Q=Math.floor(z*F.height);p===void 0&&(p=S(K,Q));let C=g?S(K,Q):p;return C.width=K,C.height=Q,C.getContext("2d").drawImage(v,0,0,K,Q),Fe("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+K+"x"+Q+")."),C}return"data"in v&&Fe("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),v}return v}function _(v){return v.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function T(v){e.generateMipmap(v)}function x(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(v,g,A,z,F,K=!1){if(v!==null){if(e[v]!==void 0)return e[v];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let Q;z&&((Q=t.get("EXT_texture_norm16"))||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=g;if(g===e.RED&&(A===e.FLOAT&&(C=e.R32F),A===e.HALF_FLOAT&&(C=e.R16F),A===e.UNSIGNED_BYTE&&(C=e.R8),A===e.UNSIGNED_SHORT&&Q&&(C=Q.R16_EXT),A===e.SHORT&&Q&&(C=Q.R16_SNORM_EXT)),g===e.RED_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.R8UI),A===e.UNSIGNED_SHORT&&(C=e.R16UI),A===e.UNSIGNED_INT&&(C=e.R32UI),A===e.BYTE&&(C=e.R8I),A===e.SHORT&&(C=e.R16I),A===e.INT&&(C=e.R32I)),g===e.RG&&(A===e.FLOAT&&(C=e.RG32F),A===e.HALF_FLOAT&&(C=e.RG16F),A===e.UNSIGNED_BYTE&&(C=e.RG8),A===e.UNSIGNED_SHORT&&Q&&(C=Q.RG16_EXT),A===e.SHORT&&Q&&(C=Q.RG16_SNORM_EXT)),g===e.RG_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RG8UI),A===e.UNSIGNED_SHORT&&(C=e.RG16UI),A===e.UNSIGNED_INT&&(C=e.RG32UI),A===e.BYTE&&(C=e.RG8I),A===e.SHORT&&(C=e.RG16I),A===e.INT&&(C=e.RG32I)),g===e.RGB_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RGB8UI),A===e.UNSIGNED_SHORT&&(C=e.RGB16UI),A===e.UNSIGNED_INT&&(C=e.RGB32UI),A===e.BYTE&&(C=e.RGB8I),A===e.SHORT&&(C=e.RGB16I),A===e.INT&&(C=e.RGB32I)),g===e.RGBA_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RGBA8UI),A===e.UNSIGNED_SHORT&&(C=e.RGBA16UI),A===e.UNSIGNED_INT&&(C=e.RGBA32UI),A===e.BYTE&&(C=e.RGBA8I),A===e.SHORT&&(C=e.RGBA16I),A===e.INT&&(C=e.RGBA32I)),g===e.RGB&&(A===e.UNSIGNED_SHORT&&Q&&(C=Q.RGB16_EXT),A===e.SHORT&&Q&&(C=Q.RGB16_SNORM_EXT),A===e.UNSIGNED_INT_5_9_9_9_REV&&(C=e.RGB9_E5),A===e.UNSIGNED_INT_10F_11F_11F_REV&&(C=e.R11F_G11F_B10F)),g===e.RGBA){let w=K?Ka:rt.getTransfer(F);A===e.FLOAT&&(C=e.RGBA32F),A===e.HALF_FLOAT&&(C=e.RGBA16F),A===e.UNSIGNED_BYTE&&(C=w==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),A===e.UNSIGNED_SHORT&&Q&&(C=Q.RGBA16_EXT),A===e.SHORT&&Q&&(C=Q.RGBA16_SNORM_EXT),A===e.UNSIGNED_SHORT_4_4_4_4&&(C=e.RGBA4),A===e.UNSIGNED_SHORT_5_5_5_1&&(C=e.RGB5_A1)}return(C===e.R16F||C===e.R32F||C===e.RG16F||C===e.RG32F||C===e.RGBA16F||C===e.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function P(v,g){let A;return v?g===null||g===1014||g===1020?A=e.DEPTH24_STENCIL8:g===1015?A=e.DEPTH32F_STENCIL8:g===1012&&(A=e.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===1014||g===1020?A=e.DEPTH_COMPONENT24:g===1015?A=e.DEPTH_COMPONENT32F:g===1012&&(A=e.DEPTH_COMPONENT16),A}function N(v,g){return _(v)===!0||v.isFramebufferTexture&&v.minFilter!==1003&&v.minFilter!==1006?Math.log2(Math.max(g.width,g.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?g.mipmaps.length:1}function D(v){let g=new WeakRef(v);r.get(v).__ref=g,d.add(g),m.register(v,g,g)}function k(v){let g=r.get(v).__ref;g!==void 0&&(d.delete(g),m.unregister(g))}function L(v){q(v.target)}function H(v){X(v.target)}function q(v){v.removeEventListener("dispose",L),k(v),(function(g){let A=r.get(g);if(A.__webglInit===void 0)return;let z=g.source,F=f.get(z);if(F){let K=F[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(g),Object.keys(F).length===0&&f.delete(z)}r.remove(g)})(v),v.isVideoTexture&&c.delete(v),v.isHTMLTexture&&u.delete(v)}function X(v){v.removeEventListener("dispose",H),k(v),(function(g){let A=r.get(g);A.__depthDisposeCallback&&A.__depthDisposeCallback();let z=g.depthTexture;if(z&&z.renderTarget===g&&q(z),g.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let Q=0;Q<A.__webglFramebuffer[K].length;Q++)e.deleteFramebuffer(A.__webglFramebuffer[K][Q]);else e.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)e.deleteFramebuffer(A.__webglFramebuffer[K]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let F=g.textures;for(let K=0,Q=F.length;K<Q;K++){let C=r.get(F[K]);C.__webglTexture&&(e.deleteTexture(C.__webglTexture),s.memory.textures--),r.remove(F[K])}r.remove(g)})(v)}function W(v){let g=r.get(v);e.deleteTexture(g.__webglTexture);let A=v.source,z=f.get(A);delete z[g.__cacheKey],s.memory.textures--}let G=0;function O(v,g){let A=r.get(v);if(v.isVideoTexture&&(function(z){let F=s.render.frame;c.get(z)!==F&&(c.set(z,F),z.update())})(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&A.__version!==v.version){let z=v.image;if(z===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(A,v,g);return}}else v.isExternalTexture&&(A.__webglTexture=v.sourceTexture?v.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,A.__webglTexture,e.TEXTURE0+g)}function te(v,g){let A=r.get(v);v.version>0&&A.__version!==v.version?(function(z,F,K){if(F.image.length!==6)return;let Q=be(z,F),C=F.source;i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+K);let w=r.get(C);if(C.version!==w.__version||Q===!0){i.activeTexture(e.TEXTURE0+K);let Ee=rt.getPrimaries(rt.workingColorSpace),Ae=F.colorSpace===""?null:rt.getPrimaries(F.colorSpace),me=F.colorSpace===""||Ee===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let oe=F.isCompressedTexture||F.image[0].isCompressedTexture,Ye=F.image[0]&&F.image[0].isDataTexture,ge=[];for(let Se=0;Se<6;Se++)!oe&&!Ye?ge[Se]=M(F.image[Se],!0,a.maxCubemapSize):ge[Se]=Ye?F.image[Se].image:F.image[Se],ge[Se]=R(F,ge[Se]);let we=ge[0],Qe=n.convert(F.format,F.colorSpace),de=n.convert(F.type),Pe=b(F.internalFormat,Qe,de,F.normalized,F.colorSpace),Xe=F.isVideoTexture!==!0,st=w.__version===void 0||Q===!0,nt=C.dataReady,St=N(F,we),ct;if(se(e.TEXTURE_CUBE_MAP,F),F.isDepthTexture){if(Pe=P(F.format===ja,F.type),st)if(Xe)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Pe,we.width,we.height);else for(let Se=0;Se<6;Se++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Pe,we.width,we.height,0,Qe,de,null)}else if(oe){Xe&&st&&i.texStorage2D(e.TEXTURE_CUBE_MAP,St,Pe,we.width,we.height);for(let Se=0;Se<6;Se++){ct=ge[Se].mipmaps;for(let ke=0;ke<ct.length;ke++){let Ie=ct[ke];F.format===1023?Xe?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke,0,0,Ie.width,Ie.height,Qe,de,Ie.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke,Pe,Ie.width,Ie.height,0,Qe,de,Ie.data):Qe===null?Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?nt&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke,0,0,Ie.width,Ie.height,Qe,Ie.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke,Pe,Ie.width,Ie.height,0,Ie.data)}}}else{if(ct=F.mipmaps,Xe&&st){ct.length>0&&St++;let Se=J(ge[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,St,Pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ye){Xe?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge[Se].width,ge[Se].height,Qe,de,ge[Se].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Pe,ge[Se].width,ge[Se].height,0,Qe,de,ge[Se].data);for(let ke=0;ke<ct.length;ke++){let Ie=ct[ke].image[Se].image;Xe?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke+1,0,0,Ie.width,Ie.height,Qe,de,Ie.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke+1,Pe,Ie.width,Ie.height,0,Qe,de,Ie.data)}}else{Xe?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Qe,de,ge[Se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Pe,Qe,de,ge[Se]);for(let ke=0;ke<ct.length;ke++){let Ie=ct[ke];Xe?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke+1,0,0,Qe,de,Ie.image[Se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke+1,Pe,Qe,de,Ie.image[Se])}}}_(F)&&F.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),w.__version=C.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version})(A,v,g):i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+g)}let ye={[Ei]:e.REPEAT,[wi]:e.CLAMP_TO_EDGE,[Kn]:e.MIRRORED_REPEAT},pe={[Nt]:e.NEAREST,[lo]:e.NEAREST_MIPMAP_NEAREST,[uc]:e.NEAREST_MIPMAP_LINEAR,[Kt]:e.LINEAR,[dc]:e.LINEAR_MIPMAP_NEAREST,[Wa]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(v,g){let A=g.magFilter,z=g.minFilter;if(g.type===1015&&g.format!==1026&&g.format!==1027&&t.has("OES_texture_float_linear")===!1&&((A!==1003||z!==1003&&z!==1004)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=Nt,z=z!==1003&&z!==1006&&g.mipmaps.length>0?lo:Nt),e.texParameteri(v,e.TEXTURE_WRAP_S,ye[g.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,ye[g.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,ye[g.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,pe[A]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,pe[z]),g.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,ie[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===1003||g.minFilter!==1005&&g.minFilter!==1008||g.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||r.get(g).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(v,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),r.get(g).__currentAnisotropy=g.anisotropy}}}function be(v,g){let A=!1;v.__webglInit===void 0&&(v.__webglInit=!0,g.addEventListener("dispose",L),D(g));let z=g.source,F=f.get(z);F===void 0&&(F={},f.set(z,F));let K=(function(Q){let C=[];return C.push(Q.wrapS),C.push(Q.wrapT),C.push(Q.wrapR||0),C.push(Q.magFilter),C.push(Q.minFilter),C.push(Q.anisotropy),C.push(Q.internalFormat),C.push(Q.format),C.push(Q.type),C.push(Q.generateMipmaps),C.push(Q.mipmapsAutoUpdate),C.push(Q.premultiplyAlpha),C.push(Q.flipY),C.push(Q.unpackAlignment),C.push(Q.colorSpace),C.join()})(g);if(K!==v.__cacheKey){F[K]===void 0&&(F[K]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,A=!0),F[K].usedTimes++;let Q=F[v.__cacheKey];Q!==void 0&&(F[v.__cacheKey].usedTimes--,Q.usedTimes===0&&W(g)),v.__cacheKey=K,v.__webglTexture=F[K].texture}return A}function Me(v,g,A){return Math.floor(Math.floor(v/A)/g)}function fe(v,g,A){let z=e.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),g.isData3DTexture&&(z=e.TEXTURE_3D);let F=be(v,g),K=g.source;i.bindTexture(z,v.__webglTexture,e.TEXTURE0+A);let Q=r.get(K);if(K.version!==Q.__version||F===!0){if(i.activeTexture(e.TEXTURE0+A),!(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)){let de=rt.getPrimaries(rt.workingColorSpace),Pe=g.colorSpace===""?null:rt.getPrimaries(g.colorSpace),Xe=g.colorSpace===""||de===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}i.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let C=M(g.image,!1,a.maxTextureSize);C=R(g,C);let w=n.convert(g.format,g.colorSpace),Ee=n.convert(g.type),Ae=b(g.internalFormat,w,Ee,g.normalized,g.colorSpace,g.isVideoTexture);se(z,g);let me,oe=g.mipmaps,Ye=g.isVideoTexture!==!0,ge=Q.__version===void 0||F===!0,we=K.dataReady,Qe=N(g,C);if(g.isDepthTexture)Ae=P(g.format===ja,g.type),ge&&(Ye?i.texStorage2D(e.TEXTURE_2D,1,Ae,C.width,C.height):i.texImage2D(e.TEXTURE_2D,0,Ae,C.width,C.height,0,w,Ee,null));else if(g.isDataTexture)if(oe.length>0){Ye&&ge&&i.texStorage2D(e.TEXTURE_2D,Qe,Ae,oe[0].width,oe[0].height);for(let de=0,Pe=oe.length;de<Pe;de++)me=oe[de],Ye?we&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,me.width,me.height,w,Ee,me.data):i.texImage2D(e.TEXTURE_2D,de,Ae,me.width,me.height,0,w,Ee,me.data);g.generateMipmaps=!1}else Ye?(ge&&i.texStorage2D(e.TEXTURE_2D,Qe,Ae,C.width,C.height),we&&(function(de,Pe,Xe,st){let nt=de.updateRanges;if(nt.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,Pe.width,Pe.height,Xe,st,Pe.data);else{nt.sort((Ie,Et)=>Ie.start-Et.start);let St=0;for(let Ie=1;Ie<nt.length;Ie++){let Et=nt[St],bt=nt[Ie],Ut=Et.start+Et.count,dt=Me(bt.start,Pe.width,4),wt=Me(Et.start,Pe.width,4);bt.start<=Ut+1&&dt===wt&&Me(bt.start+bt.count-1,Pe.width,4)===dt?Et.count=Math.max(Et.count,bt.start+bt.count-Et.start):(++St,nt[St]=bt)}nt.length=St+1;let ct=i.getParameter(e.UNPACK_ROW_LENGTH),Se=i.getParameter(e.UNPACK_SKIP_PIXELS),ke=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,Pe.width);for(let Ie=0,Et=nt.length;Ie<Et;Ie++){let bt=nt[Ie],Ut=Math.floor(bt.start/4),dt=Math.ceil(bt.count/4),wt=Ut%Pe.width,At=Math.floor(Ut/Pe.width);i.pixelStorei(e.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(e.UNPACK_SKIP_ROWS,At),i.texSubImage2D(e.TEXTURE_2D,0,wt,At,dt,1,Xe,st,Pe.data)}de.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ct),i.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(e.UNPACK_SKIP_ROWS,ke)}})(g,C,w,Ee)):i.texImage2D(e.TEXTURE_2D,0,Ae,C.width,C.height,0,w,Ee,C.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ye&&ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,Ae,oe[0].width,oe[0].height,C.depth);for(let de=0,Pe=oe.length;de<Pe;de++)if(me=oe[de],g.format!==1023)if(w!==null)if(Ye){if(we)if(g.layerUpdates.size>0){let Xe=Vl(me.width,me.height,g.format,g.type);for(let st of g.layerUpdates){let nt=me.data.subarray(st*Xe/me.data.BYTES_PER_ELEMENT,(st+1)*Xe/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,st,me.width,me.height,1,w,nt)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,me.width,me.height,C.depth,w,me.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,Ae,me.width,me.height,C.depth,0,me.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?we&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,me.width,me.height,C.depth,w,Ee,me.data):i.texImage3D(e.TEXTURE_2D_ARRAY,de,Ae,me.width,me.height,C.depth,0,w,Ee,me.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ye&&ge&&i.texStorage2D(e.TEXTURE_2D,Qe,Ae,oe[0].width,oe[0].height);for(let de=0,Pe=oe.length;de<Pe;de++)me=oe[de],g.format===1023?Ye?we&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,me.width,me.height,w,Ee,me.data):i.texImage2D(e.TEXTURE_2D,de,Ae,me.width,me.height,0,w,Ee,me.data):w===null?Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?we&&i.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,me.width,me.height,w,me.data):i.compressedTexImage2D(e.TEXTURE_2D,de,Ae,me.width,me.height,0,me.data)}else if(g.isDataArrayTexture)if(Ye){if(ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,Ae,C.width,C.height,C.depth),we)if(g.layerUpdates.size>0){let de=Vl(C.width,C.height,g.format,g.type);for(let Pe of g.layerUpdates){let Xe=C.data.subarray(Pe*de/C.data.BYTES_PER_ELEMENT,(Pe+1)*de/C.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,C.width,C.height,1,w,Ee,Xe)}g.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,w,Ee,C.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,C.width,C.height,C.depth,0,w,Ee,C.data);else if(g.isData3DTexture)Ye?(ge&&i.texStorage3D(e.TEXTURE_3D,Qe,Ae,C.width,C.height,C.depth),we&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,w,Ee,C.data)):i.texImage3D(e.TEXTURE_3D,0,Ae,C.width,C.height,C.depth,0,w,Ee,C.data);else if(g.isFramebufferTexture){if(ge)if(Ye)i.texStorage2D(e.TEXTURE_2D,Qe,Ae,C.width,C.height);else{let de=C.width,Pe=C.height;for(let Xe=0;Xe<Qe;Xe++)i.texImage2D(e.TEXTURE_2D,Xe,Ae,de,Pe,0,w,Ee,null),de>>=1,Pe>>=1}}else if(g.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let de=e.canvas,Pe;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),C.hasAttribute("drawable")||C.setAttribute("drawable",""),C.parentNode!==de){de.appendChild(C),u.add(g),de.onpaint=nt=>{let St=nt.changedElements;for(let ct of u)St.includes(ct.image)&&(ct.needsUpdate=!0)},de.requestPaint();return}try{Pe=de.getElementImageDefaultSize(C)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;de.requestPaint();return}let Xe=Math.ceil(Pe.width),st=Math.ceil(Pe.height);if(Xe===0||st===0)return;(ge||v.__width!==Xe||v.__height!==st)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Xe,st,0,e.RGBA,e.UNSIGNED_BYTE,null),v.__width=Xe,v.__height=st),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,C,{width:Xe,height:st}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(Ye&&ge){let de=J(oe[0]);i.texStorage2D(e.TEXTURE_2D,Qe,Ae,de.width,de.height)}for(let de=0,Pe=oe.length;de<Pe;de++)me=oe[de],Ye?we&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,w,Ee,me):i.texImage2D(e.TEXTURE_2D,de,Ae,w,Ee,me);g.generateMipmaps=!1}else if(Ye){if(ge){let de=J(C);i.texStorage2D(e.TEXTURE_2D,Qe,Ae,de.width,de.height)}we&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,w,Ee,C)}else i.texImage2D(e.TEXTURE_2D,0,Ae,w,Ee,C);_(g)&&g.mipmapsAutoUpdate===!0&&T(z),Q.__version=K.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function re(v,g,A,z,F,K){let Q=n.convert(A.format,A.colorSpace),C=n.convert(A.type),w=b(A.internalFormat,Q,C,A.normalized,A.colorSpace),Ee=r.get(g),Ae=r.get(A);if(Ae.__renderTarget=g,!Ee.__hasExternalTextures){let me=Math.max(1,g.width>>K),oe=Math.max(1,g.height>>K);F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?i.texImage3D(F,K,w,me,oe,g.depth,0,Q,C,null):i.texImage2D(F,K,w,me,oe,0,Q,C,null)}i.bindFramebuffer(e.FRAMEBUFFER,v),he(g)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,F,Ae.__webglTexture,0,ne(g)):(F===e.TEXTURE_2D||F>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,F,Ae.__webglTexture,K),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(v,g,A){if(e.bindRenderbuffer(e.RENDERBUFFER,v),g.depthBuffer){let z=g.depthTexture,F=z&&z.isDepthTexture?z.type:null,K=P(g.stencilBuffer,F),Q=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(g)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne(g),K,g.width,g.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne(g),K,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,K,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,v)}else{let z=g.textures;for(let F=0;F<z.length;F++){let K=z[F],Q=n.convert(K.format,K.colorSpace),C=n.convert(K.type),w=b(K.internalFormat,Q,C,K.normalized,K.colorSpace);he(g)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne(g),w,g.width,g.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne(g),w,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,w,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Le(v,g,A){let z=g.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,v),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=r.get(g.depthTexture);F.__renderTarget=g;let K=z?g.depthTexture.image[0]:g.depthTexture.image;F.__webglTexture&&K.width===g.width&&K.height===g.height||(K.width=g.width,K.height=g.height,g.depthTexture.needsUpdate=!0),z?te(g.depthTexture,0):O(g.depthTexture,0);let Q=F.__webglTexture,C=ne(g),w=z?e.TEXTURE_CUBE_MAP_POSITIVE_X+A:e.TEXTURE_2D,Ee=g.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===1026)he(g)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,w,Q,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,w,Q,0);else if(g.depthTexture.format===1027)he(g)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,w,Q,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,w,Q,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(v){let g=r.get(v),A=v.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==v.depthTexture){let z=v.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),z){let F=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,z.removeEventListener("dispose",F)};z.addEventListener("dispose",F),g.__depthDisposeCallback=F}g.__boundDepthTexture=z}if(v.depthTexture&&!g.__autoAllocateDepthBuffer)if(A)for(let z=0;z<6;z++)Le(g.__webglFramebuffer[z],v,z);else v.texture.mipmaps.length>0?Le(g.__webglFramebuffer[0],v,0):Le(g.__webglFramebuffer,v,0);else if(A){g.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(i.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[z]),g.__webglDepthbuffer[z]===void 0)g.__webglDepthbuffer[z]=e.createRenderbuffer(),Ce(g.__webglDepthbuffer[z],v,!1);else{let F=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,F,e.RENDERBUFFER,K)}}else if(v.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ce(g.__webglDepthbuffer,v,!1);else{let z=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,F)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let He=[];function ne(v){return Math.min(a.maxSamples,v.samples)}function he(v){let g=r.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function R(v,g){let A=v.colorSpace,z=v.format,F=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||A!=="srgb-linear"&&A!==""&&(rt.getTransfer(A)==="srgb"?(z!==1023||F!==1009)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",A)),g}function J(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(h.width=v.naturalWidth||v.width,h.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(h.width=v.displayWidth,h.height=v.displayHeight):(h.width=v.width,h.height=v.height),h}this.allocateTextureUnit=function(){let v=G;return v>=a.maxTextures&&Fe("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,v},this.resetTextureUnits=function(){G=0},this.getTextureUnits=function(){return G},this.setTextureUnits=function(v){G=v},this.setTexture2D=O,this.setTexture2DArray=function(v,g){let A=r.get(v);v.isRenderTargetTexture===!1&&v.version>0&&A.__version!==v.version?fe(A,v,g):(v.isExternalTexture&&(A.__webglTexture=v.sourceTexture?v.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,A.__webglTexture,e.TEXTURE0+g))},this.setTexture3D=function(v,g){let A=r.get(v);v.isRenderTargetTexture===!1&&v.version>0&&A.__version!==v.version?fe(A,v,g):i.bindTexture(e.TEXTURE_3D,A.__webglTexture,e.TEXTURE0+g)},this.setTextureCube=te,this.rebindTextures=function(v,g,A){let z=r.get(v);g!==void 0&&re(z.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),A!==void 0&&Ne(v)},this.setupRenderTarget=function(v){let g=v.texture,A=r.get(v),z=r.get(g);v.addEventListener("dispose",H),D(v);let F=v.textures,K=v.isWebGLCubeRenderTarget===!0,Q=F.length>1;if(Q||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=g.version,s.memory.textures++),K){A.__webglFramebuffer=[];for(let C=0;C<6;C++)if(g.mipmaps.length>0){A.__webglFramebuffer[C]=[];for(let w=0;w<g.mipmaps.length;w++)A.__webglFramebuffer[C][w]=e.createFramebuffer()}else A.__webglFramebuffer[C]=e.createFramebuffer()}else{if(g.mipmaps.length>0){A.__webglFramebuffer=[];for(let C=0;C<g.mipmaps.length;C++)A.__webglFramebuffer[C]=e.createFramebuffer()}else A.__webglFramebuffer=e.createFramebuffer();if(Q)for(let C=0,w=F.length;C<w;C++){let Ee=r.get(F[C]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),s.memory.textures++)}if(v.samples>0&&he(v)===!1){A.__webglMultisampledFramebuffer=e.createFramebuffer(),A.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let C=0;C<F.length;C++){let w=F[C];A.__webglColorRenderbuffer[C]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,A.__webglColorRenderbuffer[C]);let Ee=n.convert(w.format,w.colorSpace),Ae=n.convert(w.type),me=b(w.internalFormat,Ee,Ae,w.normalized,w.colorSpace,v.isXRRenderTarget===!0),oe=ne(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,me,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+C,e.RENDERBUFFER,A.__webglColorRenderbuffer[C])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(A.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(A.__webglDepthRenderbuffer,v,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),se(e.TEXTURE_CUBE_MAP,g);for(let C=0;C<6;C++)if(g.mipmaps.length>0)for(let w=0;w<g.mipmaps.length;w++)re(A.__webglFramebuffer[C][w],v,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,w);else re(A.__webglFramebuffer[C],v,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);_(g)?T(e.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),i.unbindTexture()}else if(Q){for(let C=0,w=F.length;C<w;C++){let Ee=F[C],Ae=r.get(Ee),me=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(me=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(me,Ae.__webglTexture),se(me,Ee),re(A.__webglFramebuffer,v,Ee,e.COLOR_ATTACHMENT0+C,me,0),_(Ee)&&T(me)}i.unbindTexture()}else{let C=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(C=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(C,z.__webglTexture),se(C,g),g.mipmaps.length>0)for(let w=0;w<g.mipmaps.length;w++)re(A.__webglFramebuffer[w],v,g,e.COLOR_ATTACHMENT0,C,w);else re(A.__webglFramebuffer,v,g,e.COLOR_ATTACHMENT0,C,0);_(g)?T(C):g.mipmaps.length>0&&e.texParameteri(C,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),i.unbindTexture()}v.depthBuffer&&Ne(v)},this.updateRenderTargetMipmap=function(v){let g=v.textures;for(let A=0,z=g.length;A<z;A++){let F=g[A];if(_(F)&&F.mipmapsAutoUpdate===!0){let K=x(v),Q=r.get(F).__webglTexture;i.bindTexture(K,Q),T(K),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(v){if(v.samples>0){if(he(v)===!1){let g=v.textures,A=v.width,z=v.height,F=e.COLOR_BUFFER_BIT,K=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=r.get(v),C=g.length>1;if(C)for(let w=0;w<g.length;w++)i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+w,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+w,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let w=0;w<g.length;w++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(F|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(F|=e.STENCIL_BUFFER_BIT)),C){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Q.__webglColorRenderbuffer[w]);let Ee=r.get(g[w]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0)}e.blitFramebuffer(0,0,A,z,0,0,A,z,F,e.NEAREST),l===!0&&(He.length=0,He.push(e.COLOR_ATTACHMENT0+w),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&He.push(K),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),C)for(let w=0;w<g.length;w++){i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+w,e.RENDERBUFFER,Q.__webglColorRenderbuffer[w]);let Ee=r.get(g[w]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+w,e.TEXTURE_2D,Ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&l){let g=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}},this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=re,this.useMultisampledRTT=he,this.dispose=function(){for(let v of d){let g=v.deref();g!==void 0&&(g.isRenderTarget===!0?X(g):q(g))}d.clear(),u.clear()}}function mf(e,t){return{convert:function(i,r=""){let a,n=rt.getTransfer(r);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(n==="srgb")if((a=t.get("WEBGL_compressed_texture_s3tc_srgb"))!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if((a=t.get("WEBGL_compressed_texture_s3tc"))!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if((a=t.get("WEBGL_compressed_texture_pvrtc"))!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if((a=t.get("WEBGL_compressed_texture_etc"))!==null){if(i===36196||i===37492)return n==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if((a=t.get("WEBGL_compressed_texture_astc"))!==null){if(i===37808)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if((a=t.get("EXT_texture_compression_bptc"))!==null){if(i===36492)return n==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if((a=t.get("EXT_texture_compression_rgtc"))!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]===void 0?null:e[i]}}}var gf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vf=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hr({vertexShader:gf,fragmentShader:vf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Gi{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,p=null,f=null,d=typeof XRWebGLBinding<"u",m=new _f,E={},S=t.getContextAttributes(),M=null,_=null,T=[],x=[],b=new le,P=null,N=null,D=new $t;D.viewport=new gt;let k=new $t;k.viewport=new gt;let L=[D,k],H=new gd,q=null,X=null;function W(ie){let se=x.indexOf(ie.inputSource);if(se===-1)return;let be=T[se];be!==void 0&&(be.update(ie.inputSource,ie.frame,l||n),be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",O);for(let ie=0;ie<T.length;ie++){let se=x[ie];se!==null&&(x[ie]=null,T[ie].disconnect(se))}q=null,X=null,m.reset();for(let ie in E)delete E[ie];if(e.setRenderTarget(M),p=null,u=null,c=null,r=null,_=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),N!==null){let ie=N.camera;ie.fov=N.fov,ie.zoom=N.zoom,ie.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}function O(ie){for(let se=0;se<ie.removed.length;se++){let be=ie.removed[se],Me=x.indexOf(be);Me>=0&&(x[Me]=null,T[Me].disconnect(be))}for(let se=0;se<ie.added.length;se++){let be=ie.added[se],Me=x.indexOf(be);if(Me===-1){for(let re=0;re<T.length;re++)if(re>=x.length){x.push(be),Me=re;break}else if(x[re]===null){x[re]=be,Me=re;break}if(Me===-1)break}let fe=T[Me];fe&&fe.connect(be)}}function te(ie,se){se===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(se.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let se=T[ie];return se===void 0&&(se=new ds,T[ie]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ie){let se=T[ie];return se===void 0&&(se=new ds,T[ie]=se),se.getGripSpace()},this.getHand=function(ie){let se=T[ie];return se===void 0&&(se=new ds,T[ie]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){s=ie,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u===null?p:u},this.getBinding=function(){return c===null&&d&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ie){if((r=ie)!==null){if(M=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",G),r.addEventListener("inputsourceschange",O),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?ja:fa,be=S.stencil?Zn:Zi);let fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(fe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ui(u.textureWidth,u.textureHeight,{format:Xa,type:zi,depthTexture:new Fr(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ui(p.framebufferWidth,p.framebufferHeight,{format:Xa,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(ie){if(r===null)return;let se=ie.near,be=ie.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(be=m.depthFar)),H.near=k.near=D.near=se,H.far=k.far=D.far=be,(q!==H.near||X!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),q=H.near,X=H.far),H.layers.mask=ie.layers.mask|6,D.layers.mask=H.layers.mask&-5,k.layers.mask=H.layers.mask&-3;let Me=ie.parent,fe=H.cameras;te(H,Me);for(let re=0;re<fe.length;re++)te(fe[re],Me);H.projectionMatrix.copy(D.projectionMatrix),H.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&ie.isPerspectiveCamera&&(N={camera:ie,fov:ie.fov,zoom:ie.zoom}),(function(re,Ce,Le){Le===null?re.matrix.copy(Ce.matrixWorld):(re.matrix.copy(Le.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ce.projectionMatrix),re.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ga*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)})(ie,H,Me)},this.getCamera=function(){return H},this.getFoveation=function(){if(u!==null||p!==null)return o},this.setFoveation=function(ie){o=ie,u!==null&&(u.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(ie){return E[ie]};let ye=null,pe=new Wl;pe.setAnimationLoop(function(ie,se){if(h=se.getViewerPose(l||n),f=se,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Me=!1;be.length!==H.cameras.length&&(H.cameras.length=0,Me=!0);for(let re=0;re<be.length;re++){let Ce=be[re],Le=null;if(p!==null)Le=p.getViewport(Ce);else{let He=c.getViewSubImage(u,Ce);Le=He.viewport,re===0&&(e.setRenderTargetTextures(_,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(_))}let Ne=L[re];Ne===void 0&&(Ne=new $t,Ne.layers.enable(re),Ne.viewport=new gt,L[re]=Ne),Ne.matrix.fromArray(Ce.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ce.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Le.x,Le.y,Le.width,Le.height),re===0&&(H.matrix.copy(Ne.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Me===!0&&H.cameras.push(Ne)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){c=i.getBinding();let re=c.getDepthInformation(be[0]);re&&re.isValid&&re.texture&&m.init(re,r.renderState)}if(fe&&fe.includes("camera-access")&&d){e.state.unbindTexture(),c=i.getBinding();for(let re=0;re<be.length;re++){let Ce=be[re].camera;if(Ce){let Le=E[Ce];Le||(Le=new sl,E[Ce]=Le);let Ne=c.getCameraImage(Ce);Le.sourceTexture=Ne}}}}for(let be=0;be<T.length;be++){let Me=x[be],fe=T[be];Me!==null&&fe!==void 0&&fe.update(Me,se,l||n)}ye&&ye(ie,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(ie){ye=ie},this.dispose=function(){}}},Mf=new ht,Sh=new We;Sh.set(-1,0,0,0,1,0,0,0,1);function yf(e,t){function i(a,n){a.matrixAutoUpdate===!0&&a.updateMatrix(),n.value.copy(a.matrix)}function r(a,n){a.opacity.value=n.opacity,n.color&&a.diffuse.value.copy(n.color),n.emissive&&a.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(a.map.value=n.map,i(n.map,a.mapTransform)),n.alphaMap&&(a.alphaMap.value=n.alphaMap,i(n.alphaMap,a.alphaMapTransform)),n.bumpMap&&(a.bumpMap.value=n.bumpMap,i(n.bumpMap,a.bumpMapTransform),a.bumpScale.value=n.bumpScale,n.side===1&&(a.bumpScale.value*=-1)),n.normalMap&&(a.normalMap.value=n.normalMap,i(n.normalMap,a.normalMapTransform),a.normalScale.value.copy(n.normalScale),n.side===1&&a.normalScale.value.negate()),n.displacementMap&&(a.displacementMap.value=n.displacementMap,i(n.displacementMap,a.displacementMapTransform),a.displacementScale.value=n.displacementScale,a.displacementBias.value=n.displacementBias),n.emissiveMap&&(a.emissiveMap.value=n.emissiveMap,i(n.emissiveMap,a.emissiveMapTransform)),n.specularMap&&(a.specularMap.value=n.specularMap,i(n.specularMap,a.specularMapTransform)),n.alphaTest>0&&(a.alphaTest.value=n.alphaTest);let s=t.get(n),o=s.envMap,l=s.envMapRotation;o&&(a.envMap.value=o,a.envMapRotation.value.setFromMatrix4(Mf.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&a.envMapRotation.value.premultiply(Sh),a.reflectivity.value=n.reflectivity,a.ior.value=n.ior,a.refractionRatio.value=n.refractionRatio),n.lightMap&&(a.lightMap.value=n.lightMap,a.lightMapIntensity.value=n.lightMapIntensity,i(n.lightMap,a.lightMapTransform)),n.aoMap&&(a.aoMap.value=n.aoMap,a.aoMapIntensity.value=n.aoMapIntensity,i(n.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,n){n.color.getRGB(a.fogColor.value,El(e)),n.isFog?(a.fogNear.value=n.near,a.fogFar.value=n.far):n.isFogExp2&&(a.fogDensity.value=n.density)},refreshMaterialUniforms:function(a,n,s,o,l){n.isNodeMaterial?n.uniformsNeedUpdate=!1:n.isMeshBasicMaterial?r(a,n):n.isMeshLambertMaterial?(r(a,n),n.envMap&&(a.envMapIntensity.value=n.envMapIntensity)):n.isMeshToonMaterial?(r(a,n),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(a,n)):n.isMeshPhongMaterial?(r(a,n),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(a,n),n.envMap&&(a.envMapIntensity.value=n.envMapIntensity)):n.isMeshStandardMaterial?(r(a,n),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,i(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,i(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(a,n),n.isMeshPhysicalMaterial&&(function(h,c,u){h.ior.value=c.ior,c.diffuseRoughness>0&&(h.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=c.diffuseRoughnessMap,i(c.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,i(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,i(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,i(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,i(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,i(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===1&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.retroreflectivity>0&&(h.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,i(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,i(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,i(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,i(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,i(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,i(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,i(c.specularIntensityMap,h.specularIntensityMapTransform))})(a,n,l)):n.isMeshMatcapMaterial?(r(a,n),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(a,n)):n.isMeshDepthMaterial?r(a,n):n.isMeshDistanceMaterial?(r(a,n),(function(h,c){let u=t.get(c).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far})(a,n)):n.isMeshNormalMaterial?r(a,n):n.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,i(c.map,h.mapTransform))})(a,n),n.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(a,n)):n.isPointsMaterial?(function(h,c,u,p){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*u,h.scale.value=p*.5,c.map&&(h.map.value=c.map,i(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,i(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(a,n,s,o):n.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,i(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,i(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(a,n):n.isShadowMaterial?(a.color.value.copy(n.color),a.opacity.value=n.opacity):n.isShaderMaterial&&(n.uniformsNeedUpdate=!1)}}}function Sf(e,t,i,r){let a={},n={};function s(u,p,f,d){if((function(m,E,S,M){let _=m.value,T=E+"_"+S;if(Array.isArray(_)){M[T]===void 0&&(M[T]=[]);let x=M[T],b=!1;for(let P=0;P<_.length;P++)l(_[P],x,P)===!0&&(b=!0);return b}return l(_,M,T)})(u,p,f,d)===!0){let m=u.__offset,E=u.value;if(Array.isArray(E)){let S=0;for(let M=0;M<E.length;M++){let _=E[M],T=h(_,!0);o(_,u.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else o(E,u.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,u.__data)}}function o(u,p,f){typeof u=="number"||typeof u=="boolean"?p[f]=u:u.isMatrix3?(p[f]=u.elements[0],p[f+1]=u.elements[1],p[f+2]=u.elements[2],p[f+3]=0,p[f+4]=u.elements[3],p[f+5]=u.elements[4],p[f+6]=u.elements[5],p[f+7]=0,p[f+8]=u.elements[6],p[f+9]=u.elements[7],p[f+10]=u.elements[8],p[f+11]=0):ArrayBuffer.isView(u)?p.set(u.subarray(0,p.length-f),f):u.toArray(p,f)}function l(u,p,f){if(p[f]===void 0)return p[f]=typeof u=="number"||typeof u=="boolean"?u:ArrayBuffer.isView(u)?u.slice():u.clone(),!0;{let d=p[f];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return p[f]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function h(u,p){let f={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(f.boundary=4,f.storage=4):u.isVector2?(f.boundary=8,f.storage=8):u.isVector3||u.isColor?(f.boundary=16,f.storage=12):u.isVector4?(f.boundary=16,f.storage=16):u.isMatrix3?(f.boundary=16,f.storage=48):u.isMatrix4?(f.boundary=16,f.storage=64):u.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(f.boundary=16,f.storage=u.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",u),p===!0&&(f.boundary=16,f.storage=Math.ceil(f.storage/16)*16),f}function c(u){let p=u.target;p.removeEventListener("dispose",c),e.deleteBuffer(a[p.id]),delete a[p.id],delete n[p.id]}return{bind:function(u,p){let f=p.program;r.uniformBlockBinding(u,f,a[u.id])},update:function(u,p){let f=a[u.id];f===void 0&&((function(E){let S=E.uniforms,M=0;for(let T=0,x=S.length;T<x;T++){let b=Array.isArray(S[T])?S[T]:[S[T]];for(let P=0,N=b.length;P<N;P++){let D=b[P],k=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(S[T])||Array.isArray(D.value),H=M;for(let q=0,X=k.length;q<X;q++){let W=h(k[q],L),G=M%16,O=G%W.boundary,te=G+O;M+=O,te!==0&&16-te<W.storage&&(M+=16-te),q===0&&(H=M),M+=W.storage}D.__data=new(D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array)((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let _=M%16;return _>0&&(M+=16-_),E.__size=M,E.__cache={},this})(u),f=(function(E){let S=e.createBuffer(),M=E.__size,_=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,M,_),e.bindBuffer(e.UNIFORM_BUFFER,null),S})(u),a[u.id]=f,u.addEventListener("dispose",c));let d=p.program;r.updateUBOMapping(u,d);let m=t.render.frame;n[u.id]!==m&&((function(E){let S=a[E.id],M=E.uniforms,_=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let T=0,x=M.length;T<x;T++){let b=M[T];if(Array.isArray(b))for(let P=0,N=b.length;P<N;P++)s(b[P],T,P,_);else s(b,T,0,_)}e.bindBuffer(e.UNIFORM_BUFFER,null)})(u),n[u.id]=m)},dispose:function(){for(let u in a)e.deleteBuffer(a[u]);a={},n={}}}}var bf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null,Tf=class{constructor(e={}){let{canvas:t=(function(){let y=Ja("canvas");return y.style.display="block",y})(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let d=p,m=new Set([go,mo,fo]),E=new Set([zi,Zi,ho,Zn,co,uo]),S=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,x=null,b=[],P=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,L=null,H=null,q=null,X=null;this._outputColorSpace=Mt;let W=0,G=0,O=null,te=-1,ye=null,pe=new gt,ie=new gt,se=null,be=new Ze(0),Me=0,fe=t.width,re=t.height,Ce=1,Le=null,Ne=null,He=new gt(0,0,fe,re),ne=new gt(0,0,fe,re),he=!1,R=new Ea,J=new Ru,v=!1,g=!1,A=new ht,z=new U,F=new gt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function C(){return O===null?Ce:1}let w=i;function Ee(y,B){return t.getContext(y,B)}let Ae,me,oe,Ye,ge,we,Qe,de,Pe,Xe,st,nt,St,ct,Se,ke,Ie,Et,bt,Ut,dt,wt,At;try{let y={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",dr,!1),t.addEventListener("webglcontextrestored",pr,!1),t.addEventListener("webglcontextcreationerror",fr,!1),w===null){let B="webgl2";if((w=Ee(B,y))===null)throw Ee(B)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Va()}catch(y){throw t.removeEventListener("webglcontextlost",dr,!1),t.removeEventListener("webglcontextrestored",pr,!1),t.removeEventListener("webglcontextcreationerror",fr,!1),Ue("WebGLRenderer: "+y.message),y}function Va(){Ae=new Hd(w),Ae.init(),dt=new mf(w,Ae),me=new Dd(w,Ae,e,dt),oe=new pf(w,Ae),me.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),H=w.createFramebuffer(),q=w.createFramebuffer(),X=w.createFramebuffer(),Ye=new Xd(w),ge=new Qp,we=new ff(w,Ae,oe,ge,me,dt,Ye),Qe=new Gd(D),de=new wd(w),wt=new Nd(w,de),Pe=new Vd(w,de,Ye,wt),Xe=new qd(w,Pe,de,wt,Ye),Et=new jd(w,me,we),Se=new Ud(ge),st=new $p(D,Qe,Ae,me,wt,Se),nt=new yf(D,ge),St=new tf,ct=new of(Ae),Ie=new Ld(D,Qe,oe,Xe,f,o),ke=new df(D,Xe,me),At=new Sf(w,Ye,me,oe),bt=new Id(w,Ae,Ye),Ut=new Wd(w,Ae,Ye),Ye.programs=st.programs,D.capabilities=me,D.extensions=Ae,D.properties=ge,D.renderLists=St,D.shadowMap=ke,D.state=oe,D.info=Ye}d!==1009&&(N=new Kd(d,t.width,t.height,s,r,a));let ut=new xf(D,w);function dr(y){y.preventDefault(),So("WebGLRenderer: Context Lost."),k=!0}function pr(){So("WebGLRenderer: Context Restored."),k=!1;let y=Ye.autoReset,B=ke.enabled,j=ke.autoUpdate,$=ke.needsUpdate,Y=ke.type;Va(),Ye.autoReset=y,ke.enabled=B,ke.autoUpdate=j,ke.needsUpdate=$,ke.type=Y}function fr(y){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ia(y){let B=y.target;B.removeEventListener("dispose",ia),(function(j){(function($){let Y=ge.get($).programs;Y!==void 0&&(Y.forEach(function(ue){st.releaseProgram(ue)}),$.isShaderMaterial||$.isNodeMaterial)&&st.releaseShaderCache($)})(j),ge.remove(j)})(B)}function ra(y,B,j,$){L!==null&&y.isNodeMaterial&&L.setObject($,y),v===!0&&Se.setState(y,j,!1),y.transparent===!0&&y.side===2&&y.forceSinglePass===!1?(y.side=1,y.needsUpdate=!0,Si(y,B,$),y.side=0,y.needsUpdate=!0,Si(y,B,$),y.side=2):Si(y,B,$)}this.xr=ut,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=Ae.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ae.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(y){y!==void 0&&y!==Ce&&(Ce=y,this.setSize(fe,re,!1))},this.getSize=function(y){return y.set(fe,re)},this.setSize=function(y,B,j=!0){ut.isPresenting?Fe("WebGLRenderer: Can't change size while VR device is presenting."):(fe=y,re=B,t.width=Math.floor(y*Ce),t.height=Math.floor(B*Ce),j===!0&&(t.style.width=y+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,B))},this.getDrawingBufferSize=function(y){return y.set(fe*Ce,re*Ce).floor()},this.setDrawingBufferSize=function(y,B,j){fe=y,re=B,Ce=j,t.width=Math.floor(y*j),t.height=Math.floor(B*j),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,B)},this.setEffects=function(y){if(d===1009)Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(y){for(let B=0;B<y.length;B++)if(y[B].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])}},this.getCurrentViewport=function(y){return y.copy(pe)},this.getViewport=function(y){return y.copy(He)},this.setViewport=function(y,B,j,$){y.isVector4?He.set(y.x,y.y,y.z,y.w):He.set(y,B,j,$),oe.viewport(pe.copy(He).multiplyScalar(C()).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,B,j,$){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,B,j,$),oe.scissor(ie.copy(ne).multiplyScalar(C()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(y){oe.setScissorTest(he=y)},this.setOpaqueSort=function(y){Le=y},this.setTransparentSort=function(y){Ne=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,j=!0){let $=0;if(y){let Y=!1;if(O!==null){let ue=O.texture.format;Y=m.has(ue)}if(Y){let ue=O.texture.type,ve=E.has(ue),V=Ie.getClearColor(),I=Ie.getClearAlpha(),ae=V.r,ee=V.g,Re=V.b;ve?(S[0]=ae,S[1]=ee,S[2]=Re,S[3]=I,w.clearBufferuiv(w.COLOR,0,S)):(M[0]=ae,M[1]=ee,M[2]=Re,M[3]=I,w.clearBufferiv(w.COLOR,0,M))}else $|=w.COLOR_BUFFER_BIT}B&&($|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&w.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){t.removeEventListener("webglcontextlost",dr,!1),t.removeEventListener("webglcontextrestored",pr,!1),t.removeEventListener("webglcontextcreationerror",fr,!1),N!==null&&N.dispose(),Ie.dispose(),St.dispose(),ct.dispose(),we.dispose(),ge.dispose(),Qe.dispose(),Xe.dispose(),Pe.dispose(),wt.dispose(),At.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",aa),ut.removeEventListener("sessionend",mr),hi.stop()},this.renderBufferDirect=function(y,B,j,$,Y,ue){B===null&&(B=K);let ve=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,V=(function(Ve,it,pt,Oe,ze){it.isScene!==!0&&(it=K),we.resetTextureUnits();let ei=it.fog,Vn=Oe.isMeshStandardMaterial||Oe.isMeshLambertMaterial||Oe.isMeshPhongMaterial?it.environment:null,la=O===null?D.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:rt.workingColorSpace,ha=Oe.isMeshStandardMaterial||Oe.isMeshLambertMaterial&&!Oe.envMap||Oe.isMeshPhongMaterial&&!Oe.envMap,ci=Qe.get(Oe.envMap||Vn,ha),xr=Oe.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,bi=!!pt.attributes.tangent&&(!!Oe.normalMap||Oe.anisotropy>0),Wn=!!pt.morphAttributes.position,Mr=!!pt.morphAttributes.normal,hc=!!pt.morphAttributes.color,Xn=0;Oe.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Xn=D.toneMapping);let ao=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,cc=ao===void 0?0:ao.length,Ke=ge.get(Oe),Ti=x.state.lights;if(v===!0&&(g===!0||Ve!==ye)){let Je=Ve===ye&&Oe.id===te;Se.setState(Oe,Ve,Je)}let yr=!1,jn=!1;Oe.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Ti.state.version||ze.isBatchedMesh&&Ke.batching===!1||!ze.isBatchedMesh&&Ke.batching===!0||ze.isBatchedMesh&&Ke.batchingColor===!0&&ze._colorsTexture===null||ze.isBatchedMesh&&Ke.batchingColor===!1&&ze._colorsTexture!==null||ze.isInstancedMesh&&Ke.instancing===!1||!ze.isInstancedMesh&&Ke.instancing===!0||ze.isSkinnedMesh&&Ke.skinning===!1||!ze.isSkinnedMesh&&Ke.skinning===!0||ze.isInstancedMesh&&Ke.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Ke.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Ke.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Ke.instancingMorph===!1&&ze.morphTexture!==null?yr=!0:Ke.envMap===ci?Oe.fog===!0&&Ke.fog!==ei||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Se.numPlanes||Ke.numIntersection!==Se.numIntersection)?yr=!0:Ke.vertexAlphas===xr&&Ke.vertexTangents===bi&&Ke.morphTargets===Wn&&Ke.morphNormals===Mr&&Ke.morphColors===hc&&Ke.morphTargetsCount===cc&&Ke.numLightProbeGrids===vr(x.state.lightProbeGridArray)?(Ke.outputColorSpace!==la||Ke.toneMapping!==Xn)&&(jn=!0):yr=!0:yr=!0:(yr=!0,Ke.__version=Oe.version);let Bi=Ke.currentProgram;(yr===!0||jn===!0)&&(Bi=jn===!0?(function(Je,ft,Yt,ua,so){let Ki=ge.get(Je),oo=Ki.currentProgram.id+","+ua+","+so,da=Ki.programVariants.get(oo);return da===void 0?(da=Si(Je,ft,Yt),Ki.programVariants.set(oo,da)):(Ki.currentProgram=da,Ki.uniformsList=null,Ki.outputColorSpace=ua,Ki.toneMapping=so),da})(Oe,it,ze,la,Xn):Si(Oe,it,ze),L&&Oe.isNodeMaterial&&L.onUpdateProgram(Oe,Bi,Ke));let no=!1,ca=!1,qn=!1,mt=Bi.getUniforms(),Ht=Ke.uniforms;if(oe.useProgram(Bi.program)&&(qn=ca=no=!0),Oe.id!==te&&(te=Oe.id,ca=!0),no||ye!==Ve){oe.buffers.depth.getReversed()&&Ve.reversedDepth!==!0&&(Ve._reversedDepth=!0,Ve.updateProjectionMatrix()),mt.setValue(w,"projectionMatrix",Ve.projectionMatrix),mt.setValue(w,"viewMatrix",Ve.matrixWorldInverse);let Je=mt.map.cameraPosition;Je!==void 0&&Je.setValue(w,z.setFromMatrixPosition(Ve.matrixWorld)),me.logarithmicDepthBuffer&&mt.setValue(w,"logDepthBufFC",2/(Math.log(Ve.far+1)/Math.LN2)),(Oe.isMeshPhongMaterial||Oe.isMeshToonMaterial||Oe.isMeshLambertMaterial||Oe.isMeshBasicMaterial||Oe.isMeshStandardMaterial||Oe.isShaderMaterial)&&mt.setValue(w,"isOrthographic",Ve.isOrthographicCamera===!0),ye!==Ve&&(ye=Ve,qn=ca=!0)}if(Ke.needsLights&&(Ti.state.sunShadowMap.length>0&&mt.setValue(w,"sunShadowMap",Ti.state.sunShadowMap,we),Ti.state.directionalShadowMap.length>0&&mt.setValue(w,"directionalShadowMap",Ti.state.directionalShadowMap,we),Ti.state.spotShadowMap.length>0&&mt.setValue(w,"spotShadowMap",Ti.state.spotShadowMap,we),Ti.state.pointShadowMap.length>0&&mt.setValue(w,"pointShadowMap",Ti.state.pointShadowMap,we)),ze.isSkinnedMesh){mt.setOptional(w,ze,"bindMatrix"),mt.setOptional(w,ze,"bindMatrixInverse");let Je=ze.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),mt.setValue(w,"boneTexture",Je.boneTexture,we))}ze.isBatchedMesh&&(mt.setOptional(w,ze,"batchingTexture"),mt.setValue(w,"batchingTexture",ze._matricesTexture,we),mt.setOptional(w,ze,"batchingIdTexture"),mt.setValue(w,"batchingIdTexture",ze._indirectTexture,we),mt.setOptional(w,ze,"batchingColorTexture"),ze._colorsTexture!==null&&mt.setValue(w,"batchingColorTexture",ze._colorsTexture,we));let Yn=pt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&Et.update(ze,pt,Bi),(ca||Ke.receiveShadow!==ze.receiveShadow)&&(Ke.receiveShadow=ze.receiveShadow,mt.setValue(w,"receiveShadow",ze.receiveShadow)),(Oe.isMeshStandardMaterial||Oe.isMeshLambertMaterial||Oe.isMeshPhongMaterial)&&Oe.envMap===null&&it.environment!==null&&(Ht.envMapIntensity.value=it.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=(xi===null&&(xi=new Zo(bf,16,16,qa,ki),xi.name="DFG_LUT",xi.minFilter=Kt,xi.magFilter=Kt,xi.wrapS=wi,xi.wrapT=wi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi)),ca){if(mt.setValue(w,"toneMappingExposure",D.toneMappingExposure),Ke.needsLights&&(function(Je,ft){Je.ambientLightColor.needsUpdate=ft,Je.sunLights.needsUpdate=ft,Je.sunLightShadows.needsUpdate=ft,Je.directionalLights.needsUpdate=ft,Je.directionalLightShadows.needsUpdate=ft,Je.pointLights.needsUpdate=ft,Je.pointLightShadows.needsUpdate=ft,Je.spotLights.needsUpdate=ft,Je.spotLightShadows.needsUpdate=ft,Je.rectAreaLights.needsUpdate=ft,Je.hemisphereLights.needsUpdate=ft})(Ht,qn),ei&&Oe.fog===!0&&nt.refreshFogUniforms(Ht,ei),nt.refreshMaterialUniforms(Ht,Oe,Ce,re,x.state.transmissionRenderTarget[Ve.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Je=_,ft=0;for(let Yt of x.state.lightProbeGridArray)Yt.texture!==null&&(Je.textures[ft]=Yt.texture,Je.min[ft]=Yt.boundingBox.min,Je.max[ft]=Yt.boundingBox.max,Je.resolution[ft]=Yt.resolution,Je.intensity[ft]=Yt.intensity,ft++);for(let Yt in Je)Je[Yt].length=ft;Ht.probesSH.value=Je.textures,Ht.probesMin.value=Je.min,Ht.probesMax.value=Je.max,Ht.probesResolution.value=Je.resolution,Ht.probesIntensity.value=Je.intensity}On.upload(w,sa(Ke),Ht,we)}if(Oe.isShaderMaterial&&Oe.uniformsNeedUpdate===!0&&(On.upload(w,sa(Ke),Ht,we),Oe.uniformsNeedUpdate=!1),Oe.isSpriteMaterial&&mt.setValue(w,"center",ze.center),mt.setValue(w,"modelViewMatrix",ze.modelViewMatrix),mt.setValue(w,"normalMatrix",ze.normalMatrix),mt.setValue(w,"modelMatrix",ze.matrixWorld),Oe.uniformsGroups!==void 0){let Je=Oe.uniformsGroups;for(let ft=0,Yt=Je.length;ft<Yt;ft++){let ua=Je[ft];At.update(ua,Bi),At.bind(ua,Bi)}}return Bi})(y,B,j,$,Y);oe.setMaterial($,ve);let I=j.index,ae=1;if($.wireframe===!0){if((I=Pe.getWireframeAttribute(j))===void 0)return;ae=2}let ee=j.drawRange,Re=j.attributes.position,xe=ee.start*ae,Be=(ee.start+ee.count)*ae;ue!==null&&(xe=Math.max(xe,ue.start*ae),Be=Math.min(Be,(ue.start+ue.count)*ae)),I===null?Re!=null&&(xe=Math.max(xe,0),Be=Math.min(Be,Re.count)):(xe=Math.max(xe,0),Be=Math.min(Be,I.count));let tt=Be-xe;if(tt<0||tt===1/0)return;wt.setup(Y,$,V,j,I);let je,De=bt;if(I!==null&&(je=de.get(I),(De=Ut).setIndex(je)),Y.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*C()),De.setMode(w.LINES)):De.setMode(w.TRIANGLES);else if(Y.isLine){let Ve=$.linewidth;Ve===void 0&&(Ve=1),oe.setLineWidth(Ve*C()),Y.isLineSegments?De.setMode(w.LINES):Y.isLineLoop?De.setMode(w.LINE_LOOP):De.setMode(w.LINE_STRIP)}else Y.isPoints?De.setMode(w.POINTS):Y.isSprite&&De.setMode(w.TRIANGLES);if(Y.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ve=Y._multiDrawStarts,it=Y._multiDrawCounts,pt=Y._multiDrawCount,Oe=I?de.get(I).bytesPerElement:1,ze=ge.get($).currentProgram.getUniforms();for(let ei=0;ei<pt;ei++)ze.setValue(w,"_gl_DrawID",ei),De.render(Ve[ei]/Oe,it[ei])}else if(Y.isInstancedMesh)De.renderInstances(xe,tt,Y.count);else if(j.isInstancedBufferGeometry){let Ve=j._maxInstanceCount===void 0?1/0:j._maxInstanceCount,it=Math.min(j.instanceCount,Ve);De.renderInstances(xe,tt,it)}else De.render(xe,tt)},this.compile=function(y,B,j=null){j===null&&(j=y),L!==null&&L.renderStart(y,B,j),x=ct.get(j),x.init(B),P.push(x),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),y!==j&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights(),L!==null&&L.updateLights(x.state.lightsArray),g=this.localClippingEnabled,(v=Se.init(this.clippingPlanes,g))===!0&&Se.setGlobalState(this.clippingPlanes,B),L!==null&&ke.render(x.state.shadowsArray,j,B);let $=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ue=Y.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let V=ue[ve];ra(V,j,B,Y),$.add(V)}else ra(ue,j,B,Y),$.add(ue)}),x=P.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(y,B,j=null){let $=this.compile(y,B,j);return new Promise(Y=>{function ue(){$.forEach(function(ve){let V=ge.get(ve).currentProgram;(V===void 0||V.isReady())&&$.delete(ve)}),$.size===0?Y(y):setTimeout(ue,10)}Ae.get("KHR_parallel_shader_compile")===null?setTimeout(ue,10):ue()})};let qi=null;function aa(){hi.stop()}function mr(){hi.start()}let hi=new Wl;function Yi(y,B,j,$){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLight)x.pushLight(y),y.castShadow&&x.pushShadow(y);else if(y.isSprite){let ue=B.isArrayCamera?J:R;if(!y.frustumCulled||y.intersectsFrustum(ue)){$&&F.setFromMatrixPosition(y.matrixWorld).applyMatrix4(A);let ve=Xe.update(y),V=y.material;V.visible&&T.push(y,ve,V,j,F.z,null,B)}}else if(y.isMesh||y.isLine||y.isPoints){let ue=B.isArrayCamera?J:R;if(!y.frustumCulled||y.intersectsFrustum(ue)){let ve=Xe.update(y),V=y.material;if($&&(y.boundingSphere===void 0?(ve.boundingSphere===null&&ve.computeBoundingSphere(),F.copy(ve.boundingSphere.center)):(y.boundingSphere===null&&y.computeBoundingSphere(),F.copy(y.boundingSphere.center)),F.applyMatrix4(y.matrixWorld).applyMatrix4(A)),Array.isArray(V)){let I=ve.groups;for(let ae=0,ee=I.length;ae<ee;ae++){let Re=I[ae],xe=V[Re.materialIndex];xe&&xe.visible&&T.push(y,ve,xe,j,F.z,Re,B)}}else V.visible&&T.push(y,ve,V,j,F.z,null,B)}}}let Y=y.children;for(let ue=0,ve=Y.length;ue<ve;ue++)Yi(Y[ue],B,j,$)}function gr(y,B,j,$){let{opaque:Y,transmissive:ue,transparent:ve}=y;x.setupLightsView(j),v===!0&&Se.setGlobalState(D.clippingPlanes,j),$&&oe.viewport(pe.copy($)),Y.length>0&&Fi(Y,B,j),ue.length>0&&Fi(ue,B,j),ve.length>0&&Fi(ve,B,j),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function kt(y,B,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[$.id]===void 0){let Re=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[$.id]=new ui(1,1,{generateMipmaps:!0,type:Re?ki:zi,minFilter:Wa,samples:Math.max(4,me.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Y=x.state.transmissionRenderTarget[$.id],ue=$.viewport||pe;Y.setSize(ue.z*D.transmissionResolutionScale,ue.w*D.transmissionResolutionScale);let ve=D.getRenderTarget(),V=D.getActiveCubeFace(),I=D.getActiveMipmapLevel();D.setRenderTarget(Y),D.getClearColor(be),(Me=D.getClearAlpha())<1&&D.setClearColor(16777215,.5),D.clear(),Q&&Ie.render(j);let ae=D.toneMapping;D.toneMapping=0;let ee=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),x.setupLightsView($),v===!0&&Se.setGlobalState(D.clippingPlanes,$),Fi(y,j,$),we.updateMultisampleRenderTarget(Y),we.updateRenderTargetMipmap(Y),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let xe=0,Be=B.length;xe<Be;xe++){let{object:tt,geometry:je,material:De,group:Ve}=B[xe];if(De.side===2&&tt.layers.test($.layers)){let it=De.side;De.side=1,De.needsUpdate=!0,na(tt,j,$,je,De,Ve),De.side=it,De.needsUpdate=!0,Re=!0}}Re===!0&&(we.updateMultisampleRenderTarget(Y),we.updateRenderTargetMipmap(Y))}D.setRenderTarget(ve,V,I),D.setClearColor(be,Me),ee!==void 0&&($.viewport=ee),D.toneMapping=ae}function Fi(y,B,j){let $=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,ue=y.length;Y<ue;Y++){let ve=y[Y],{object:V,geometry:I,group:ae}=ve,ee=ve.material;ee.allowOverride===!0&&$!==null&&(ee=$),V.layers.test(j.layers)&&na(V,B,j,I,ee,ae)}}function na(y,B,j,$,Y,ue){L!==null&&Y.isNodeMaterial&&L.setObject(y,Y),y.onBeforeRender(D,B,j,$,Y,ue),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(D,B,j,$,y,ue),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,D.renderBufferDirect(j,B,$,Y,y,ue),Y.side=0,Y.needsUpdate=!0,D.renderBufferDirect(j,B,$,Y,y,ue),Y.side=2):D.renderBufferDirect(j,B,$,Y,y,ue),y.onAfterRender(D,B,j,$,Y,ue)}function vr(y){let B=0;for(let j of y)j.texture!==null&&B++;return B}function Si(y,B,j){B.isScene!==!0&&(B=K);let $=ge.get(y),Y=x.state.lights,ue=x.state.shadowsArray,ve=Y.state.version,V=st.getParameters(y,Y.state,ue,B,j,x.state.lightProbeGridArray),I=st.getProgramCacheKey(V),ae=$.programs;$.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;$.envMap=Qe.get(y.envMap||$.environment,ee),$.envMapRotation=$.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,ae===void 0&&(y.addEventListener("dispose",ia),ae=new Map,$.programs=ae,$.programVariants=new Map);let Re=ae.get(I);if(Re!==void 0){if($.currentProgram===Re&&$.lightsStateVersion===ve)return oa(y,V),Re}else V.uniforms=st.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,j,V),y.onBeforeCompile(V,D),Re=st.acquireProgram(V,I),ae.set(I,Re),$.uniforms=V.uniforms;let xe=$.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(xe.clippingPlanes=Se.uniform),oa(y,V),$.needsLights=y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0,$.lightsStateVersion=ve,$.needsLights&&(xe.ambientLightColor.value=Y.state.ambient,xe.sunLights.value=Y.state.sun,xe.sunLightShadows.value=Y.state.sunShadow,xe.directionalLights.value=Y.state.directional,xe.directionalLightShadows.value=Y.state.directionalShadow,xe.spotLights.value=Y.state.spot,xe.spotLightShadows.value=Y.state.spotShadow,xe.rectAreaLights.value=Y.state.rectArea,xe.ltc_1.value=Y.state.rectAreaLTC1,xe.ltc_2.value=Y.state.rectAreaLTC2,xe.pointLights.value=Y.state.point,xe.pointLightShadows.value=Y.state.pointShadow,xe.hemisphereLights.value=Y.state.hemi,xe.sunShadowMatrix.value=Y.state.sunShadowMatrix,xe.sunShadowCascade.value=Y.state.sunShadowCascade,xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,xe.spotLightMatrix.value=Y.state.spotLightMatrix,xe.spotLightMap.value=Y.state.spotLightMap,xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=vr(x.state.lightProbeGridArray),$.currentProgram=Re,$.uniformsList=null,Re}function sa(y){if(y.uniformsList===null){let B=y.currentProgram.getUniforms();y.uniformsList=On.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function oa(y,B){let j=ge.get(y);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function _r(y){let B=ge.get(y);return(B.__readFormat!==y.format||B.__readType!==y.type)&&(B.__readFormat=y.format,B.__readType=y.type,B.__formatReadable=me.textureFormatReadable(y.format),B.__typeReadable=me.textureTypeReadable(y.type)),B}hi.setAnimationLoop(function(y){qi&&qi(y)}),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(y){qi=y,ut.setAnimationLoop(y),y===null?hi.stop():hi.start()},ut.addEventListener("sessionstart",aa),ut.addEventListener("sessionend",mr),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;L!==null&&L.renderStart(y,B);let j=ut.enabled===!0&&ut.isPresenting===!0,$=N!==null&&(O===null||j)&&N.begin(D,O);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,B,O),x=ct.get(y,P.length),x.init(B),x.state.textureUnits=we.getTextureUnits(),P.push(x),A.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?J.setFromArrayCamera(B):R.setFromProjectionMatrix(A,Ji,B.reversedDepth),g=this.localClippingEnabled,v=Se.init(this.clippingPlanes,g),T=St.get(y,b.length),T.init(),b.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let ue=D.xr.getDepthSensingMesh();ue!==null&&Yi(ue,B,-1/0,D.sortObjects)}Yi(y,B,0,D.sortObjects),T.finish(),L!==null&&L.updateLights(x.state.lightsArray),D.sortObjects===!0&&T.sort(Le,Ne),(Q=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1)&&Ie.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),v===!0&&Se.beginShadows();let Y=x.state.shadowsArray;if(ke.render(Y,y,B),v===!0&&Se.endShadows(),($&&N.hasRenderPass())===!1){let ue=T.opaque,ve=T.transmissive;if(x.setupLights(),B.isArrayCamera){let V=B.cameras;if(ve.length>0)for(let I=0,ae=V.length;I<ae;I++)kt(ue,ve,y,V[I]);Q&&Ie.render(y);for(let I=0,ae=V.length;I<ae;I++){let ee=V[I];gr(T,y,ee,ee.viewport)}}else ve.length>0&&kt(ue,ve,y,B),Q&&Ie.render(y),gr(T,y,B)}O!==null&&G===0&&(we.updateMultisampleRenderTarget(O),we.updateRenderTargetMipmap(O)),$&&N.end(D),y.isScene===!0&&y.onAfterRender(D,y,B),wt.resetDefaultState(),te=-1,ye=null,P.pop(),P.length>0?(x=P[P.length-1],we.setTextureUnits(x.state.textureUnits),v===!0&&Se.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,b.pop(),T=b.length>0?b[b.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(y,B,j){let $=ge.get(y);$.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ge.get(y.texture).__webglTexture=B,ge.get(y.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){let j=ge.get(y);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(y,B=0,j=0){O=y,W=B,G=j;let $=null,Y=!1,ue=!1;if(y){let ve=ge.get(y);if(ve.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(w.FRAMEBUFFER,ve.__webglFramebuffer),pe.copy(y.viewport),ie.copy(y.scissor),se=y.scissorTest,oe.viewport(pe),oe.scissor(ie),oe.setScissorTest(se),te=-1;return}if(ve.__webglFramebuffer===void 0)we.setupRenderTarget(y);else if(ve.__hasExternalTextures)we.rebindTextures(y,ge.get(y.texture).__webglTexture,ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ae=y.depthTexture;if(ve.__boundDepthTexture!==ae){if(ae!==null&&ge.has(ae)&&(y.width!==ae.image.width||y.height!==ae.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(y)}}let V=y.texture;(V.isData3DTexture||V.isDataArrayTexture||V.isCompressedArrayTexture)&&(ue=!0);let I=ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?($=Array.isArray(I[B])?I[B][j]:I[B],Y=!0):$=y.samples>0&&we.useMultisampledRTT(y)===!1?ge.get(y).__webglMultisampledFramebuffer:Array.isArray(I)?I[j]:I,pe.copy(y.viewport),ie.copy(y.scissor),se=y.scissorTest}else pe.copy(He).multiplyScalar(Ce).round(),ie.copy(ne).multiplyScalar(Ce).round(),se=he;if(j!==0&&($=H),oe.bindFramebuffer(w.FRAMEBUFFER,$)&&oe.drawBuffers(y,$),oe.viewport(pe),oe.scissor(ie),oe.setScissorTest(se),Y){let ve=ge.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,j)}else if(ue)for(let ve=0;ve<y.textures.length;ve++){let V=ge.get(y.textures[ve]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+ve,V.__webglTexture,j,B)}else if(y!==null&&j!==0){let ve=ge.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ve.__webglTexture,j)}te=-1},this.readRenderTargetPixels=function(y,B,j,$,Y,ue,ve,V=0){if(!(y&&y.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(I=I[ve]),Array.isArray(I)&&(I=I[0]),I){let ae=oe.getBoundFramebuffer(w.READ_FRAMEBUFFER);oe.bindFramebuffer(w.READ_FRAMEBUFFER,I);try{let ee=y.textures[V],Re=ee.format,xe=ee.type;y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+V);let Be=_r(ee);if(Be.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-$&&j>=0&&j<=y.height-Y&&w.readPixels(B,j,$,Y,dt.convert(Re),dt.convert(xe),ue)}finally{oe.bindFramebuffer(w.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(y,B,j,$,Y,ue,ve,V=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(I=I[ve]),Array.isArray(I)&&(I=I[0]),I){if(B>=0&&B<=y.width-$&&j>=0&&j<=y.height-Y){let ae=oe.getBoundFramebuffer(w.READ_FRAMEBUFFER);oe.bindFramebuffer(w.READ_FRAMEBUFFER,I);let ee=y.textures[V],Re=ee.format,xe=ee.type;y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+V);let Be=_r(ee);if(Be.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.bufferData(w.PIXEL_PACK_BUFFER,ue.byteLength,w.STREAM_READ),w.readPixels(B,j,$,Y,dt.convert(Re),dt.convert(xe),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(w.READ_FRAMEBUFFER,ae);let je=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await(function(De,Ve,it){return new Promise(function(pt,Oe){function ze(){switch(De.clientWaitSync(Ve,De.SYNC_FLUSH_COMMANDS_BIT,0)){case De.WAIT_FAILED:Oe();break;case De.TIMEOUT_EXPIRED:setTimeout(ze,it);break;default:pt()}}setTimeout(ze,it)})})(w,je,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ue),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(tt),w.deleteSync(je),ue}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,B=null,j=0){let $=2**-j,Y=Math.floor(y.image.width*$),ue=Math.floor(y.image.height*$),ve=B===null?0:B.x,V=B===null?0:B.y;we.setTexture2D(y,0),oe.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,j,0,0,ve,V,Y,ue),oe.unbindTexture()},this.copyTextureToTexture=function(y,B,j=null,$=null,Y=0,ue=0){let ve,V,I,ae,ee,Re,xe,Be,tt,je=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(j!==null)ve=j.max.x-j.min.x,V=j.max.y-j.min.y,I=j.isBox3?j.max.z-j.min.z:1,ae=j.min.x,ee=j.min.y,Re=j.isBox3?j.min.z:0;else{let ci=2**-Y;ve=Math.floor(y.width*ci),V=Math.floor(y.height*ci),I=y.isDataArrayTexture?je.depth:y.isData3DTexture?Math.floor(je.depth*ci):1,Re=ee=ae=0}$===null?tt=Be=xe=0:(xe=$.x,Be=$.y,tt=$.z);let De=dt.convert(B.format),Ve=dt.convert(B.type),it;B.isData3DTexture?(we.setTexture3D(B,0),it=w.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(we.setTexture2DArray(B,0),it=w.TEXTURE_2D_ARRAY):(we.setTexture2D(B,0),it=w.TEXTURE_2D),oe.activeTexture(w.TEXTURE0),oe.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,B.flipY),oe.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),oe.pixelStorei(w.UNPACK_ALIGNMENT,B.unpackAlignment);let pt=oe.getParameter(w.UNPACK_ROW_LENGTH),Oe=oe.getParameter(w.UNPACK_IMAGE_HEIGHT),ze=oe.getParameter(w.UNPACK_SKIP_PIXELS),ei=oe.getParameter(w.UNPACK_SKIP_ROWS),Vn=oe.getParameter(w.UNPACK_SKIP_IMAGES);oe.pixelStorei(w.UNPACK_ROW_LENGTH,je.width),oe.pixelStorei(w.UNPACK_IMAGE_HEIGHT,je.height),oe.pixelStorei(w.UNPACK_SKIP_PIXELS,ae),oe.pixelStorei(w.UNPACK_SKIP_ROWS,ee),oe.pixelStorei(w.UNPACK_SKIP_IMAGES,Re);let la=y.isDataArrayTexture||y.isData3DTexture,ha=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){let ci=ge.get(y),xr=ge.get(B),bi=ge.get(ci.__renderTarget),Wn=ge.get(xr.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,bi.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Wn.__webglFramebuffer);for(let Mr=0;Mr<I;Mr++)la&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ge.get(y).__webglTexture,Y,Re+Mr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ge.get(B).__webglTexture,ue,tt+Mr)),w.blitFramebuffer(ae,ee,ae+ve,ee+V,xe,Be,xe+ve,Be+V,w.DEPTH_BUFFER_BIT,w.NEAREST);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||ge.has(y)){let ci=ge.get(y),xr=ge.get(B);oe.bindFramebuffer(w.READ_FRAMEBUFFER,q),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,X);for(let bi=0;bi<I;bi++)la?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ci.__webglTexture,Y,Re+bi):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ci.__webglTexture,Y),ha?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xr.__webglTexture,ue,tt+bi):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xr.__webglTexture,ue),Y===0?ha?w.copyTexSubImage3D(it,ue,xe,Be,tt+bi,ae,ee,ve,V):w.copyTexSubImage2D(it,ue,xe,Be,ae,ee,ve,V):w.blitFramebuffer(ae,ee,ae+ve,ee+V,xe,Be,xe+ve,Be+V,w.COLOR_BUFFER_BIT,w.NEAREST);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ha?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(it,ue,xe,Be,tt,ve,V,I,De,Ve,je.data):B.isCompressedArrayTexture?w.compressedTexSubImage3D(it,ue,xe,Be,tt,je.width,je.height,I,De,je.data):w.texSubImage3D(it,ue,xe,Be,tt,ve,V,I,De,Ve,je):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ue,xe,Be,ve,V,De,Ve,je.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ue,xe,Be,je.width,je.height,De,je.data):w.texSubImage2D(w.TEXTURE_2D,ue,xe,Be,ve,V,De,Ve,je);oe.pixelStorei(w.UNPACK_ROW_LENGTH,pt),oe.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe),oe.pixelStorei(w.UNPACK_SKIP_PIXELS,ze),oe.pixelStorei(w.UNPACK_SKIP_ROWS,ei),oe.pixelStorei(w.UNPACK_SKIP_IMAGES,Vn),ue===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&w.generateMipmap(it),oe.unbindTexture()},this.initRenderTarget=function(y){ge.get(y).__webglFramebuffer===void 0&&we.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?we.setTextureCube(y,0):y.isData3DTexture?we.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?we.setTexture2DArray(y,0):we.setTexture2D(y,0),oe.unbindTexture()},this.resetState=function(){W=0,G=0,O=null,oe.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},bh={type:"change"},qs={type:"start"},Th={type:"end"},Bn=new cn,Eh=new Di,Ef=Math.cos(70*nu.DEG2RAD),Lt=new U,Gt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ys=1e-6,wf=class extends Ed{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Sr.ROTATE,MIDDLE:Sr.DOLLY,RIGHT:Sr.PAN},this.touches={ONE:br.ROTATE,TWO:br.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ai,this._lastTargetPosition=new U,this._quat=new Ai().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hl,this._sphericalDelta=new Hl,this._scale=1,this._panOffset=new U,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new U,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rf.bind(this),this._onPointerDown=Af.bind(this),this._onPointerUp=Cf.bind(this),this._onContextMenu=Of.bind(this),this._onMouseWheel=Nf.bind(this),this._onKeyDown=If.bind(this),this._onTouchStart=Df.bind(this),this._onTouchMove=Uf.bind(this),this._onMouseDown=Pf.bind(this),this._onMouseMove=Lf.bind(this),this._interceptControlDown=Ff.bind(this),this._interceptControlUp=Bf.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bh),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Gt:i>Math.PI&&(i-=Gt),r<-Math.PI?r+=Gt:r>Math.PI&&(r-=Gt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=n!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let s=Lt.length();n=this._clampDistance(s*this._scale);let o=s-n;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let s=new U(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(s),this.object.updateMatrixWorld(),n=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(Bn.origin.copy(this.object.position),Bn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bn.direction))<Ef?this.object.lookAt(this.target):(Eh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bn.intersectPlane(Eh,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ys||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ys||this._lastTargetPosition.distanceToSquared(this.target)>Ys?(this.dispatchEvent(bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Gt/60/60*this.autoRotateSpeed:Gt/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Lt.copy(r).sub(this.target);let a=Lt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,n=i.width,s=i.height;this._mouse.x=r/n*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(n,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Af(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Rf(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Cf(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Th),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y})}}function Pf(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ot.DOLLY;break;case Sr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}break;case Sr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(qs)}function Lf(e){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Nf(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===ot.NONE&&(e.preventDefault(),this.dispatchEvent(qs),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Th))}function If(e){this.enabled!==!1&&this._handleKeyDown(e)}function Df(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case br.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(e),this.state=ot.TOUCH_ROTATE;break;case br.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(e),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case br.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ot.TOUCH_DOLLY_PAN;break;case br.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(qs)}function Uf(e){switch(this._trackPointer(e),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ot.NONE}}function Of(e){this.enabled!==!1&&e.preventDefault()}function Ff(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bf(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zf=class extends zo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ge;e.deleteAttribute("uv");let t=new ce({side:1}),i=new ce,r=new Fl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Z(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let n=new wu(e,i,6),s=new Wt;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),n.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),n.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),n.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),n.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),n.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),n.setMatrixAt(5,s.matrix),this.add(n);let o=new Z(e,qr(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new Z(e,qr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Z(e,qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let c=new Z(e,qr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let u=new Z(e,qr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new Z(e,qr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(e){return new ed({color:0,emissive:16777215,emissiveIntensity:e})}function Mi(e,t){let i=document.createElement("canvas");return i.width=e,i.height=t,i}function Ks(e="#e698ad",t="#d17c94"){let i=Mi(256,256),r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,256,256);for(let n=0;n<256;n+=12){let s=r.createLinearGradient(n,0,n+12,0);s.addColorStop(0,t),s.addColorStop(.45,e),s.addColorStop(.85,e),s.addColorStop(1,t),r.fillStyle=s,r.fillRect(n,0,12,256)}let a=new pi(i);return a.wrapS=Ei,a.wrapT=Ei,a.colorSpace=Mt,a}function zn(e,t="#fff7e8",i="#473021"){let r=Mi(256,80),a=r.getContext("2d");a.fillStyle="#c8a35a",a.fillRect(0,0,256,80),a.fillStyle=t,a.beginPath(),a.roundRect(8,8,240,64,14),a.fill(),a.strokeStyle="#a37b36",a.lineWidth=3,a.stroke(),a.fillStyle=i,a.font='800 36px "Segoe UI", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,128,42);let n=new pi(r);return n.colorSpace=Mt,n}function kn(e="seo"){let t=Mi(256,160),i=t.getContext("2d");if(i.fillStyle=e==="it"?"#1c2436":"#f8fbff",i.fillRect(0,0,256,160),e==="seo")i.fillStyle="#e8f4ea",i.fillRect(14,14,228,22),[42,68,56,92,108,120].forEach((a,n)=>{i.fillStyle=n%2==0?"#68b672":"#96d49c",i.fillRect(28+n*34,142-a*.72,22,a*.72)});else{let a=["#7dd3fc","#f9a8d4","#86efac","#fde68a","#c4b5fd"];for(let n=0;n<8;n++)i.fillStyle=a[n%a.length],i.fillRect(20+n%3*18,20+n*16,85+n*37%100,8)}let r=new pi(t);return r.colorSpace=Mt,r}function Bt(e,t=!0,i=!0){return e.traverse(r=>{r.isMesh&&(r.castShadow=t,r.receiveShadow=i)}),e}function Fa(e=1,t=16051942){let i=new lt,r=new ce({color:t,roughness:.72}),a=new ce({color:6112050,roughness:.95}),n=[new ce({color:6203469,roughness:.65}),new ce({color:4952383,roughness:.65}),new ce({color:7781470,roughness:.62})],s=new Z(new Rt(.28,.2,.42,18),r);s.position.y=.21,i.add(s);let o=new Z(new An(.28,.035,10,20),r);o.rotation.x=Math.PI/2,o.position.y=.41,i.add(o);let l=new Z(new Rt(.25,.25,.04,16),a);l.position.y=.39,i.add(l);for(let h=0;h<9;h++){let c=h/9*Math.PI*2+h%2*.25,u=.32+h%3*.2,p=.38+h%3*.1,f=new Z(new _t(.14,10,10),n[h%n.length]);f.scale.set(.75,1.9,.32),f.position.set(Math.cos(c)*(.14+u*.2),.56+(p-.35)*.5,Math.sin(c)*(.14+u*.2)),f.rotation.order="YXZ",f.rotation.y=-c+Math.PI/2,f.rotation.x=u,i.add(f)}return i.scale.setScalar(e),Bt(i)}function Ba(e=10184261,t=8737590){let i=new lt,r=new ce({color:3880242,metalness:.55,roughness:.4}),a=new ce({color:e,roughness:.85}),n=new ce({color:t,roughness:.88});for(let c=0;c<5;c++){let u=c/5*Math.PI*2,p=new Z(new Ge(.055,.04,.42),r);p.position.set(Math.sin(u)*.2,.1,Math.cos(u)*.2),p.rotation.y=u,i.add(p);let f=new Z(new _t(.048,10,8),r);f.position.set(Math.sin(u)*.38,.048,Math.cos(u)*.38),i.add(f)}let s=new Z(new Rt(.05,.06,.38,12),r);s.position.y=.29,i.add(s);let o=new Z(new Rt(.42,.4,.13,20),n);o.position.y=.5,i.add(o);let l=new Z(new Ge(.76,.72,.14),a);l.position.set(0,.92,-.34),l.rotation.x=-.1,i.add(l);let h=new Z(new Rt(.38,.38,.14,20),a);return h.rotation.x=Math.PI/2,h.position.set(0,1.24,-.37),h.scale.set(1,1,.55),i.add(h),Bt(i)}function za(e=14078670,t=2503240,i=null){let r=new lt,a=new ce({color:e,metalness:.35,roughness:.42}),n=new Z(new Ge(.56,.032,.38),a);n.position.y=.016,r.add(n);let s=new lt;s.position.set(0,.032,-.18),s.rotation.x=-.28;let o=new Z(new Ge(.56,.36,.025),a);o.position.set(0,.18,0),s.add(o);let l=new ce(i?{map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.25,roughness:.2}:{color:t,emissive:t,emissiveIntensity:.18,roughness:.25}),h=new Z(new mi(.49,.3),l);return h.position.set(0,.18,.014),s.add(h),r.add(s),Bt(r)}function wh(e=16030640){let t=new lt,i=new Z(new Rt(.055,.09,.24,14),new ce({color:16774120,roughness:.5}));i.position.y=.12,t.add(i);let r=new Z(new _t(.18,16,12,0,Math.PI*2,0,Math.PI*.55),new ce({color:e,emissive:e,emissiveIntensity:.35,roughness:.35}));return r.position.y=.22,t.add(r),Bt(t)}function Yr(e=15901107){let t=new lt,i=new ce({color:e,roughness:.4}),r=new Z(new Rt(.072,.064,.14,14),i);r.position.y=.07,t.add(r);let a=new Z(new An(.04,.012,8,12,Math.PI),i);a.rotation.z=-Math.PI/2,a.position.set(.068,.07,0),t.add(a);let n=new Z(new ll(.06,12),new ce({color:4927264,roughness:.3}));return n.rotation.x=-Math.PI/2,n.position.y=.135,t.add(n),Bt(t)}function Ah(e,t=3.2,i=2.45){let r=new lt,a=new ce({color:12157520,roughness:.6}),n=new Br;n.moveTo(-t/2,0),n.lineTo(-t/2,i*.42),n.absarc(0,i*.42,t/2,Math.PI,0,!0),n.lineTo(t/2,0),n.closePath();let s=new Ku(n,28),o=s.attributes.position,l=[];for(let d=0;d<o.count;d++){let m=o.getX(d),E=o.getY(d);l.push((m+t/2)/t,E/(i*.42+t/2))}s.setAttribute("uv",new at(l,2));let h=new Z(s,new Sa({map:e}));h.position.z=.04,r.add(h);let c=new Z(s,new wl({color:16777215,transparent:!0,opacity:.12,roughness:.08}));c.position.z=.08,r.add(c);let u=new Z(new Ge(t+.34,.14,.36),a);u.position.set(0,.02,.14),r.add(u);let p=n.getPoints(36);for(let d=0;d<p.length-1;d++){let m=p[d],E=p[d+1],S=E.x-m.x,M=E.y-m.y,_=new Z(new Ge(Math.hypot(S,M)+.08,.12,.2),a);_.position.set((m.x+E.x)/2,(m.y+E.y)/2,.08),_.rotation.z=Math.atan2(M,S),r.add(_)}for(let d of[-t*.18,t*.18]){let m=Math.sqrt(Math.max(.1,(t/2)**2-d**2))+i*.42,E=new Z(new Ge(.065,m,.12),a);E.position.set(d,m/2,.07),r.add(E)}let f=new Z(new Ge(t,.065,.12),a);return f.position.set(0,i*.42,.07),r.add(f),r}function kf(){let e=new lt,t=new Z(new Rt(.02,.02,2.2,8),new ce({color:3879210,roughness:.7}));t.position.y=1.1,e.add(t);let i=new Z(new _t(.38,18,12,0,Math.PI*2,0,Math.PI*.56),new ce({color:16245148,emissive:16770208,emissiveIntensity:.38,roughness:.4,side:2}));i.position.y=0,e.add(i);let r=new Z(new _t(.12,12,10),new Sa({color:16775388}));return r.position.y=-.1,e.add(r),e}var Gf=[{id:"boss",name:"Boss",role:"Quản lý · điều phối nhóm",emoji:"🕶️",furColor:7030068,earColor:5649702,outfit:"suit",avatarBg:"#6b4534",hasGlasses:!0,deskPos:{x:0,z:-3.55,rotY:0},standPos:{x:0,z:-3.55,rotY:0}},{id:"seo",name:"SEO",role:"SEO Website & Từ khóa",emoji:"🐼",furColor:16051427,earColor:6045232,outfit:"scarf",avatarBg:"#f4e8dc",hasGlasses:!1,deskPos:{x:-3.22,z:1.12,rotY:0},standPos:{x:-3.22,z:1.12,rotY:0}},{id:"it",name:"IT",role:"IT Technical & Hệ thống",emoji:"🐻",furColor:12157528,earColor:10053186,outfit:"tee",avatarBg:"#d8ae8b",hasGlasses:!1,deskPos:{x:-1.68,z:1.12,rotY:0},standPos:{x:-1.68,z:1.12,rotY:0}},{id:"content",name:"Content",role:"Viết nội dung & Kịch bản",emoji:"🐨",furColor:12759716,earColor:10916997,outfit:"overalls",avatarBg:"#d9cbc0",hasGlasses:!1,deskPos:{x:-4.75,z:-2.05,rotY:0},standPos:{x:-4.75,z:-2.05,rotY:0}},{id:"social",name:"Social",role:"Mạng xã hội & Sáng tạo",emoji:"🎀",furColor:14929806,earColor:13744499,outfit:"dress",avatarBg:"#f5e6b3",hasGlasses:!1,deskPos:{x:3.98,z:-.35,rotY:1.18},standPos:{x:3.98,z:-.35,rotY:1.18}}];function Hf(e){let t=new lt;t.userData.bearId=e.id;let i=new ce({color:e.furColor,roughness:.85,metalness:.02}),r=new ce({color:e.earColor,roughness:.88}),a=new ce({color:15246770,roughness:.9}),n=new lt;t.add(n);let s=new Z(new _t(.42,20,16),i);if(s.scale.set(1.06,1.05,.92),s.position.y=.68,n.add(s),e.outfit==="suit"){let T=new ce({color:3882306,roughness:.72}),x=new Z(new _t(.44,20,16),T);x.scale.set(1.06,.95,.94),x.position.y=.66,n.add(x);let b=new Z(new Rs(.16,.36,4),new ce({color:16513268}));b.rotation.x=Math.PI,b.rotation.y=Math.PI/4,b.position.set(0,.78,.35),n.add(b);let P=new Z(new Ge(.06,.24,.04),new ce({color:2237224}));P.position.set(0,.72,.41),n.add(P)}else if(e.outfit==="scarf"){let T=new Z(new An(.32,.085,10,22),new ce({color:9395006,roughness:.85}));T.rotation.x=Math.PI/2,T.position.y=.96,n.add(T)}else if(e.outfit==="tee"){let T=new Z(new _t(.435,18,14),new ce({color:4078394,roughness:.82}));T.scale.set(1.05,.88,.94),T.position.y=.66,n.add(T)}else if(e.outfit==="overalls"){let T=new Z(new _t(.435,18,14,0,Math.PI*2,Math.PI*.36,Math.PI*.64),new ce({color:3104670,roughness:.8}));T.scale.set(1.07,.98,.95),T.position.y=.62,n.add(T);let x=new Z(new Ge(.14,.08,.04),new ce({color:16042060,metalness:.6,roughness:.3}));x.position.set(0,.66,.42),n.add(x)}else if(e.outfit==="dress"){let T=new ce({color:15966390,roughness:.78}),x=new Z(new Rs(.56,.5,22),T);x.position.y=.52,n.add(x);for(let P=0;P<12;P++){let N=P/12*Math.PI*2,D=new Z(new _t(.1,8,8),T);D.position.set(Math.cos(N)*.48,.29,Math.sin(N)*.48),n.add(D)}let b=new Z(new _t(.4,16,12),T);b.scale.set(1.02,.75,.92),b.position.y=.76,n.add(b)}let o=T=>{let x=new lt;x.position.set(T*.4,.82,.05);let b=e.outfit==="suit"?new ce({color:3882306,roughness:.72}):i,P=new Z(new ol(.1,.24,6,10),b);P.position.set(T*.06,-.14,.08),P.rotation.z=T*.35,x.add(P);let N=new Z(new _t(.095,10,8),i);return N.position.set(T*.12,-.27,.11),x.add(N),x},l=o(-1),h=o(1);n.add(l,h);let c=T=>{let x=new lt;x.position.set(T*.18,.32,0);let b=new Z(new ol(.11,.18,6,10),i);return b.position.y=-.12,x.add(b),x},u=c(-1),p=c(1);n.add(u,p);let f=new lt;f.position.set(0,1.38,.03),n.add(f);let d=new Z(new _t(.56,26,22),i);d.scale.set(1.08,.94,.96),f.add(d);for(let T of[-1,1]){let x=new Z(new _t(.165,14,12),r);x.position.set(T*.44,.42,-.02),x.scale.set(1,.95,.65),f.add(x);let b=new Z(new _t(.09,10,8),a);b.position.set(T*.44,.42,.06),b.scale.set(1,.95,.4),f.add(b)}if(e.outfit==="dress"){let T=new ce({color:15495059,roughness:.55}),x=new lt;x.position.set(.24,.49,.16),x.rotation.z=-.28;for(let P of[-1,1]){let N=new Z(new _t(.1,10,8),T);N.scale.set(1.3,.85,.55),N.position.x=P*.1,x.add(N)}let b=new Z(new _t(.055,8,8),T);x.add(b),f.add(x)}let m=(function(){let T=Mi(256,192),x=T.getContext("2d"),b=new pi(T);b.colorSpace=Mt;let P=({expression:N="calm",blink:D=!1,cheekCol:k="#f49cb2",hasGlasses:L=!1})=>{if(x.clearRect(0,0,256,192),x.fillStyle=k,x.globalAlpha=N==="happy"||N==="cute"?.68:.48,x.beginPath(),x.ellipse(58,118,28,16,0,0,Math.PI*2),x.ellipse(198,118,28,16,0,0,Math.PI*2),x.fill(),x.globalAlpha=1,!L){x.strokeStyle="#2d1c15",x.fillStyle="#2d1c15",x.lineCap="round",x.lineWidth=8;let H=(q,X)=>{D||N==="sleepy"?(x.beginPath(),x.arc(q,X+2,13,.2,Math.PI-.2),x.stroke()):N==="happy"||N==="excited"?(x.beginPath(),x.arc(q,X+8,14,Math.PI+.3,-.3),x.stroke()):N==="surprised"?(x.beginPath(),x.arc(q,X,14,0,Math.PI*2),x.fill(),x.fillStyle="#fff",x.beginPath(),x.arc(q+4,X-4,5,0,Math.PI*2),x.fill(),x.fillStyle="#2d1c15"):N==="focused"?(x.beginPath(),x.arc(q,X+2,11,0,Math.PI*2),x.fill(),x.beginPath(),x.moveTo(q-14,X-14),x.lineTo(q+12,X-10),x.stroke()):(x.beginPath(),x.ellipse(q,X,11,13,0,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.beginPath(),x.arc(q+3.5,X-4,4,0,Math.PI*2),x.fill(),x.fillStyle="#2d1c15")};H(86,84),H(170,84)}x.fillStyle="#3d271f",x.beginPath(),x.ellipse(128,108,11,8,0,0,Math.PI*2),x.fill(),x.strokeStyle="#3d271f",x.lineWidth=5.5,x.lineCap="round",N==="happy"||N==="excited"||N==="cute"?(x.fillStyle="#b94158",x.beginPath(),x.arc(128,128,17,.08,Math.PI-.08),x.closePath(),x.fill(),x.fillStyle="#ff8ca2",x.beginPath(),x.ellipse(128,139,10,6,0,0,Math.PI*2),x.fill(),x.beginPath(),x.moveTo(111,128),x.quadraticCurveTo(120,134,128,122),x.quadraticCurveTo(136,134,145,128),x.stroke()):N==="surprised"?(x.fillStyle="#70343a",x.beginPath(),x.ellipse(128,134,10,13,0,0,Math.PI*2),x.fill()):(N==="sleepy"?(x.beginPath(),x.arc(128,134,7,0,Math.PI*2)):N==="confused"?(x.beginPath(),x.moveTo(112,132),x.bezierCurveTo(122,122,134,142,144,130)):(x.beginPath(),x.moveTo(113,124),x.quadraticCurveTo(120,134,128,122),x.quadraticCurveTo(136,134,143,124)),x.stroke()),b.needsUpdate=!0};return P({}),{texture:b,draw:P}})();m.draw({expression:"calm",blink:!1,hasGlasses:e.hasGlasses});let E=new _t(.568,22,16,Math.PI*.5-.62,1.24,Math.PI*.5-.42,.92);E.scale(1.08,.94,.96);let S=new Z(E,new Sa({map:m.texture,transparent:!0,depthWrite:!1}));if(S.rotation.y=0,f.add(S),e.hasGlasses){let T=new wl({color:921364,roughness:.08,metalness:.35,clearcoat:1}),x=new ce({color:1973796,metalness:.6,roughness:.3});for(let P of[-1,1]){let N=new Z(new Ge(.32,.24,.055),T);N.position.set(P*.2,.04,.555),N.rotation.y=P*-.18,f.add(N);let D=new Z(new Ge(.035,.035,.52),x);D.position.set(P*.52,.08,.3),D.rotation.y=P*.32,f.add(D)}let b=new Z(new Ge(.14,.04,.05),x);b.position.set(0,.08,.56),f.add(b)}let M=new Z(new Rt(.08,.07,.14,12),new ce({color:16777215,roughness:.4}));M.position.set(.12,-.26,.2),M.visible=!1,h.add(M),t.traverse(T=>{T.userData.bearId=e.id,T.isMesh&&T!==S&&(T.castShadow=!0,T.receiveShadow=!0)});let _=new Z(new Yu(.62,.74,32),new Sa({color:16027046,transparent:!0,opacity:.85,side:2}));return _.rotation.x=-Math.PI/2,_.position.y=.025,_.visible=!1,t.add(_),{root:t,bodyGroup:n,headGroup:f,leftArm:l,rightArm:h,leftLeg:u,rightLeg:p,heldCup:M,ring:_,faceCanvas:m}}var jt={coffee:{x:3.1,z:-3.45,rotY:Math.PI},sofa:{x:3.45,z:1.55,rotY:-.4},sofaSleep:{x:1.45,z:3.55,rotY:.6},windowLeft:{x:-5.65,z:-.5,rotY:-Math.PI/2},windowRight:{x:5.5,z:-1.8,rotY:Math.PI/2},bossFront:{x:-.95,z:-1.55,rotY:Math.PI-.55},seoFront:{x:-3.15,z:.15,rotY:0},contentFront:{x:-3.65,z:-1.05,rotY:-Math.PI/2},socialFront:{x:3.15,z:-1.05,rotY:Math.PI/2},center:{x:0,z:.15,rotY:0}};function Vf(e,t,i){let{rig:r}=e;if(e.targetPos){let s=e.targetPos.x-r.root.position.x,o=e.targetPos.z-r.root.position.z,l=Math.hypot(s,o),h=e.running?4.2:2.15;if(l>.12){e.walking=!0;let c=Math.min(l,h*t);r.root.position.x+=s/l*c,r.root.position.z+=o/l*c;let u=Math.atan2(s,o);r.root.rotation.y=Rh(r.root.rotation.y,u,Math.min(1,t*8))}else e.walking=!1,r.root.position.x=e.targetPos.x,r.root.position.z=e.targetPos.z,e.targetPos=null,r.root.rotation.y=e.targetRotY??r.root.rotation.y}else e.walking=!1,r.root.rotation.y=Rh(r.root.rotation.y,e.targetRotY??r.root.rotation.y,Math.min(1,t*5));e.blinkTimer-=t,e.blinkTimer<=0&&(e.blinking?(e.blinking=!1,e.blinkTimer=2.4+Math.random()*3.4):(e.blinking=!0,e.blinkTimer=.14));let a=`${e.expression}_${+!!e.blinking}`;a!==e.lastFaceKey&&(e.lastFaceKey=a,r.faceCanvas.draw({expression:e.expression,blink:e.blinking,hasGlasses:e.hasGlasses})),r.heldCup.visible=!1,r.bodyGroup.rotation.set(0,0,0),r.bodyGroup.position.set(0,0,0),r.headGroup.rotation.set(0,0,0),r.leftArm.rotation.set(0,0,0),r.rightArm.rotation.set(0,0,0),r.leftLeg.rotation.set(0,0,0),r.rightLeg.rotation.set(0,0,0);let n=Math.sin(i*2.5+e.deskPos.x)*.025;if(r.bodyGroup.position.y=n,e.walking){let s=e.running?14:9,o=Math.abs(Math.sin(i*s))*(e.running?.18:.09),l=Math.sin(i*s)*(e.running?.78:.5);r.bodyGroup.position.y=o,r.bodyGroup.rotation.x=e.running?.18:.06,r.leftArm.rotation.x=-l,r.rightArm.rotation.x=l,r.leftLeg.rotation.x=l,r.rightLeg.rotation.x=-l,r.headGroup.rotation.z=Math.sin(i*s)*.05}else switch(e.action){case"typing":case"mouse":r.bodyGroup.position.y=.08+n*.4,r.leftArm.rotation.x=-.78+Math.sin(i*16)*.14,r.rightArm.rotation.x=e.action==="mouse"?-.72+Math.sin(i*4)*.05:-.78+Math.cos(i*18)*.14,r.headGroup.rotation.x=.12+Math.sin(i*3)*.04;break;case"screen":case"sit":r.bodyGroup.position.y=.08+n*.4,r.headGroup.rotation.x=.06,r.headGroup.rotation.y=Math.sin(i*1.1)*.16;break;case"chin":r.bodyGroup.position.y=.08,r.rightArm.rotation.set(-1.15,0,-.35),r.headGroup.rotation.set(.14,0,-.1);break;case"drink":case"coffee":r.heldCup.visible=!0,r.rightArm.rotation.x=-1.25+Math.sin(i*3.5)*.25,r.headGroup.rotation.x=-.12+Math.sin(i*3.5)*.1;break;case"stretch":r.leftArm.rotation.z=-2.45+Math.sin(i*3)*.1,r.rightArm.rotation.z=2.45-Math.sin(i*3)*.1,r.bodyGroup.position.y=.1+Math.sin(i*2)*.04,r.headGroup.rotation.x=-.18;break;case"scratch":r.rightArm.rotation.set(-2,0,.25+Math.sin(i*10)*.12),r.headGroup.rotation.z=.12;break;case"nap":r.headGroup.rotation.x=.34+Math.sin(i*1.8)*.08,r.bodyGroup.position.y=n*.8;break;case"wave":r.rightArm.rotation.set(-.2,0,2.25+Math.sin(i*11)*.32),r.headGroup.rotation.z=Math.sin(i*3.5)*.08;break;case"sofa_rest":r.bodyGroup.position.y=-.06,r.bodyGroup.rotation.x=-.16,r.headGroup.rotation.y=Math.sin(i*.8)*.22;break;case"sofa_sleep":r.bodyGroup.position.y=.24,r.bodyGroup.rotation.z=Math.PI/2-.1,r.headGroup.rotation.x=.08;break;default:r.headGroup.rotation.y=Math.sin(i*1.2+e.deskPos.x)*.1}e.bubbleTimer>0&&(e.bubbleTimer-=t,e.bubbleTimer<=0&&(e.bubbleText=""))}function Rh(e,t,i){return e+((t-e+Math.PI*3)%(Math.PI*2)-Math.PI)*i}var Ch=[{id:"sit",label:"Ngồi vào bàn",emoji:"🪑"},{id:"stand",label:"Đứng lên",emoji:"⬆️"},{id:"typing",label:"Gõ phím",emoji:"⌨️"},{id:"mouse",label:"Dùng chuột",emoji:"🖱️"},{id:"screen",label:"Nhìn màn hình",emoji:"💻"},{id:"chin",label:"Chống cằm",emoji:"🤔"},{id:"drink",label:"Uống nước",emoji:"🥤"},{id:"coffee",label:"Đi pha cà phê",emoji:"🫖"},{id:"stretch",label:"Vươn vai",emoji:"🙆"},{id:"scratch",label:"Gãi đầu",emoji:"😵"},{id:"nap",label:"Ngủ gật",emoji:"💤"},{id:"wave",label:"Vẫy tay",emoji:"👋"},{id:"sofa_rest",label:"Ra sofa nghỉ",emoji:"🛋️"},{id:"sofa_sleep",label:"Nằm ngủ sofa",emoji:"😴"},{id:"run",label:"Chạy (theo lệnh)",emoji:"🏃"},{id:"window",label:"Ngắm cửa sổ",emoji:"🪟"}],Ph=[{id:"calm",label:"Bình thản",emoji:"😌"},{id:"happy",label:"Vui vẻ",emoji:"😄"},{id:"focused",label:"Tập trung",emoji:"🧐"},{id:"surprised",label:"Ngạc nhiên",emoji:"😲"},{id:"sleepy",label:"Buồn ngủ",emoji:"😪"},{id:"excited",label:"Hào hứng",emoji:"🤩"},{id:"confused",label:"Bối rối",emoji:"😵‍💫"},{id:"cute",label:"Đáng yêu",emoji:"🥰"}],Wf={boss:["Mọi người tiến độ ổn cả chứ? ☕","Hôm nay chốt gọn KPI nhé!","Cần gì cứ nhắn anh nha!"],seo:["Dạ, để em xử lý nha!","Top 3 từ khóa lên rồi nè 📈","Đang kiểm tra intent bộ keyword..."],it:["Server mượt 100%, không lỗi gì!","Deploy xong rồi nha sếp 🚀","Đang tối ưu tốc độ tải trang..."],content:["Ý tưởng tiêu đề mới siêu cuốn!","Để em sửa lại đoạn mở bài nha ✍️","Xong outline 1.500 chữ rồi nè!"],social:["Đang mô phỏng xử lý...","Reel hôm nay viral quá trời 🎀","Lên lịch bài fanpage xong rồi ạ!"]};function Lh(){let e=document.getElementById("liveClock"),t=document.getElementById("dayPeriod");if(!e||!t)return;let i=new Date,r=["Chủ Nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"],a=String(i.getHours()).padStart(2,"0"),n=String(i.getMinutes()).padStart(2,"0"),s=String(i.getDate()).padStart(2,"0"),o=String(i.getMonth()+1).padStart(2,"0"),l=i.getFullYear();e.textContent=`${a}:${n} | ${r[i.getDay()]}, ${s}/${o}/${l}`;let h=i.getHours();t.textContent=h<12?"Buổi sáng ☀️":h<18?"Buổi chiều 🌤️":"Buổi tối 🌙"}function ji(e,t,i){let r=document.getElementById("inspectorCard");if(!e.selectedBearId||!t[e.selectedBearId]){r.classList.add("hidden");return}let a=t[e.selectedBearId];r.classList.remove("hidden");let n=e.followingBearId===a.id,s=e.inspectorTab==="actions"?Ch.map(l=>`
        <button class="act-tile ${a.action===l.id?"active":""}" data-action="${l.id}">
          <span class="em">${l.emoji}</span>
          <span>${l.label}</span>
        </button>`).join(""):Ph.map(l=>`
        <button class="act-tile ${a.expression===l.id?"active":""}" data-expr="${l.id}">
          <span class="em">${l.emoji}</span>
          <span>${l.label}</span>
        </button>`).join("");r.innerHTML=`
    <div class="ins-head">
      <div class="ins-avatar" style="background:${a.avatarBg}">${a.emoji}</div>
      <div>
        <div class="ins-name">${a.name}</div>
        <div class="ins-role">${a.role}</div>
      </div>
      <button class="icon-btn-sm" id="insClose" title="Đóng">×</button>
    </div>

    <div class="ins-meta">
      <span class="k">Trạng thái</span><span class="v">${a.status}</span>
      <span class="k">Lịch</span><span class="v">${a.schedule}</span>
      <span class="k">Hành động</span><span class="v">${a.actionLabel}</span>
      <span class="k">Tăng ca</span>
      <span class="v">
        <select id="insOvertime">
          <option ${a.overtime==="Không tăng ca"?"selected":""}>Không tăng ca</option>
          <option ${a.overtime==="Tăng ca 1 giờ"?"selected":""}>Tăng ca 1 giờ</option>
          <option ${a.overtime==="Chế độ deadline"?"selected":""}>Chế độ deadline</option>
        </select>
      </span>
      <span class="k">Biểu cảm</span><span class="v">${a.expressionLabel}</span>
      <span class="k">Nhiệm vụ AI</span><span class="v">${a.aiTask}</span>
    </div>

    <div class="ins-btn-row">
      <button class="ins-pill-btn" id="insViewTasks">📋 Xem công việc</button>
      <button class="ins-pill-btn" id="insAssignTask">✉️ Giao việc trực tiếp</button>
      <button class="ins-pill-btn ${n?"active-pink":""}" id="insFollow">
        ${n?"🎯 Đang theo dõi":"👁 Theo dõi gấu"}
      </button>
      <button class="ins-pill-btn" id="insGoDesk">🪑 Về bàn làm việc</button>
      ${a.id==="boss"?'<button class="ins-pill-btn active-pink full" id="insBossPanel">💬 Bảng điều khiển Boss</button>':""}
    </div>

    <div class="ins-tabs">
      <button class="ins-tab ${e.inspectorTab==="actions"?"active":""}" data-tab="actions">Hành động</button>
      <button class="ins-tab ${e.inspectorTab==="expressions"?"active":""}" data-tab="expressions">Biểu cảm</button>
    </div>

    <div class="action-grid">${s}</div>
  `,r.querySelector("#insClose").onclick=()=>i.selectBear(null),r.querySelector("#insOvertime").onchange=l=>{a.overtime=l.target.value,a.schedule=l.target.value==="Không tăng ca"?"Giờ làm việc":l.target.value,ji(e,t,i)},r.querySelector("#insViewTasks").onclick=()=>{e.chatOpen=!0,e.chatTab="tasks",Qt(e,t,i)},r.querySelector("#insAssignTask").onclick=()=>{e.chatOpen=!0,e.chatTab="chat",e.chatTarget=a.id,Qt(e,t,i),setTimeout(()=>document.getElementById("cpInput")?.focus(),50)},r.querySelector("#insFollow").onclick=()=>i.toggleFollow(a.id),r.querySelector("#insGoDesk").onclick=()=>i.triggerAction(a.id,"sit");let o=r.querySelector("#insBossPanel");o&&(o.onclick=()=>{e.chatOpen=!0,e.chatTab="chat",Qt(e,t,i)}),r.querySelectorAll(".ins-tab").forEach(l=>{l.onclick=()=>{e.inspectorTab=l.dataset.tab,ji(e,t,i)}}),r.querySelectorAll("[data-action]").forEach(l=>{l.onclick=()=>i.triggerAction(a.id,l.dataset.action)}),r.querySelectorAll("[data-expr]").forEach(l=>{l.onclick=()=>i.triggerExpression(a.id,l.dataset.expr)})}function Qt(e,t,i){let r=document.getElementById("chatPanel");if(!e.chatOpen){r.classList.add("hidden");return}r.classList.remove("hidden");let a=t[e.chatTarget]||t.boss,n=e.tasks.filter(u=>u.status==="running").length,s=e.tasks.filter(u=>u.status==="done").length,o="";if(e.chatTab==="chat")o=e.messages.map(u=>u.role==="user"?`<div class="msg-user">${ka(u.text)}</div>`:u.role==="task"?Nh(u.task):`<div class="msg-ai">${u.html}</div>`).join("");else if(e.chatTab==="tasks"||e.chatTab==="history"){let u=e.chatTab==="history"?e.tasks:e.tasks.slice().reverse();o=u.length?u.map(Nh).join(""):'<div class="msg-ai">Chưa có nhiệm vụ nào. Gõ yêu cầu bên dưới để giao việc cho đội gấu nhé!</div>'}else e.chatTab==="team"&&(o=Object.values(t).map(u=>`
      <div class="team-row">
        <div class="av">${u.emoji}</div>
        <div class="info">
          <div class="nm">${u.name}</div>
          <div class="rl">${u.role} · <i>${u.actionLabel}</i></div>
        </div>
        <button class="tc-btn" data-focus-bear="${u.id}">Xem 3D</button>
      </div>
    `).join(""));r.innerHTML=`
    <div class="cp-header">
      <div class="cp-avatar" style="background:${a.avatarBg}">${a.emoji}</div>
      <div class="cp-head-text">
        <div class="cp-title">${ka(e.activeThreadTitle)}</div>
        <div class="cp-sub">${a.name} · ${e.settings.aiMode==="claude"?e.settings.model:"Demo cục bộ"} · 50.1057</div>
      </div>
      <div class="cp-controls">
        <button class="icon-btn-sm" id="cpNewThread" title="Cuộc trò chuyện mới">+</button>
        <button class="icon-btn-sm" id="cpClose" title="Đóng">×</button>
      </div>
    </div>

    <div class="cp-tabs">
      <button class="cp-chip ${e.chatTab==="chat"?"active":""}" data-ctab="chat">💬 Trò chuyện</button>
      <button class="cp-chip ${e.chatTab==="tasks"?"active":""}" data-ctab="tasks">📋 Danh sách (${e.tasks.length})</button>
      <button class="cp-chip ${e.chatTab==="team"?"active":""}" data-ctab="team">👥 Nhân viên (5)</button>
      <span class="cp-chip">⏳ Đang chạy: ${n}</span>
      <span class="cp-chip">✅ Xong: ${s}</span>
    </div>

    <div class="cp-body" id="cpBody">${o}</div>

    <div class="cp-footer">
      <div class="cp-target-row">
        <select class="cp-select" id="cpTargetSelect">
          ${Object.values(t).map(u=>`<option value="${u.id}" ${e.chatTarget===u.id?"selected":""}>💬 Trò chuyện với: ${u.name}</option>`).join("")}
        </select>
        <span class="pill" style="padding:4px 9px;font-size:10.5px;">${e.settings.aiMode==="claude"?e.settings.model:"Local Sim"}</span>
      </div>
      <div class="cp-input-box">
        <textarea id="cpInput" rows="2" placeholder="Nhắn cho ${a.name}... (Enter gửi · Shift+Enter xuống dòng)"></textarea>
        <button class="cp-send" id="cpSend" title="Gửi">➤</button>
      </div>
      <div class="cp-note">
        ${e.settings.aiMode==="claude"?"Chế độ Claude API sẽ gọi trực tiếp nếu có CORS proxy; khi lỗi tự động chuyển về mô phỏng Bear Office.":"Chế độ Demo cục bộ: Boss sẽ tự điều phối các bé gấu chạy qua bàn nhau & xử lý nhiệm vụ trong 3D."}
      </div>
    </div>
  `;let l=r.querySelector("#cpBody");e.chatTab==="chat"&&(l.scrollTop=l.scrollHeight),r.querySelector("#cpClose").onclick=()=>{e.chatOpen=!1,Qt(e,t,i)},r.querySelector("#cpNewThread").onclick=()=>{e.messages=[e.messages[0]],e.activeThreadTitle="Cuộc trò chuyện mới · Bear Office",Qt(e,t,i)},r.querySelectorAll("[data-ctab]").forEach(u=>{u.onclick=()=>{e.chatTab=u.dataset.ctab,Qt(e,t,i)}}),r.querySelectorAll("[data-focus-bear]").forEach(u=>{u.onclick=()=>i.selectBear(u.dataset.focusBear,!0)}),r.querySelector("#cpTargetSelect").onchange=u=>{e.chatTarget=u.target.value,Qt(e,t,i)};let h=r.querySelector("#cpInput"),c=()=>{let u=h.value.trim();u&&(h.value="",i.sendMessage(u))};r.querySelector("#cpSend").onclick=c,h.onkeydown=u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),c())}}function Nh(e){let t=e.status==="done"?"done":e.status==="running"?"running":"cancel",i=e.status==="done"?"Hoàn thành":e.status==="running"?"Đang chạy":"Đã hủy";return`
    <div class="task-card">
      <div class="tc-top">
        <span>📌 ${e.id}</span>
        <span class="tc-badge ${t}">${i}</span>
        <span class="tc-cost">${e.cost}</span>
      </div>
      <div class="tc-desc">
        <div>🌐 ${ka(e.channel)}</div>
        <div><b>${ka(e.owner)}</b>: ${ka(e.title)}</div>
      </div>
      <div class="tc-actions">
        <button class="tc-btn" data-task-result="${e.id}">Chi tiết</button>
        
      </div>
    </div>
  `}function Zs(e,t,i){let r=document.getElementById("charPicker");e.mode==="chars"?(r.classList.remove("hidden"),r.innerHTML=Object.values(t).map(a=>`
    <button class="char-chip ${e.selectedBearId===a.id?"active":""}" data-pick="${a.id}">
      <span>${a.emoji}</span> ${a.name}
    </button>
  `).join(""),r.querySelectorAll("[data-pick]").forEach(a=>{a.onclick=()=>i.selectBear(a.dataset.pick,!0)})):r.classList.add("hidden")}function Js(e){let t=document.getElementById("taskToast"),i=document.getElementById("taskToastText"),r=e.tasks.filter(a=>a.status==="running");e.toastHidden||r.length===0?t.classList.add("hidden"):(t.classList.remove("hidden"),i.innerHTML=`<b>${r[0].owner}</b> · ${r.length} nhiệm vụ đang chạy`)}function ka(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Te={autoLife:!0,paused:!1,speed:1,mode:"office",selectedBearId:null,followingBearId:null,inspectorTab:"actions",chatOpen:!1,chatTab:"chat",chatTarget:"boss",activeThreadTitle:"Chào Boss! Giới thiệu đội ngũ ...",toastHidden:!1,settings:{aiMode:"demo",model:"Claude Sonnet 4",apiKey:"",dust:!0,shadows:!0,autoChat:!0},messages:[{role:"ai",sender:"Boss",html:`Chào sếp! Mình là <b>Boss</b>, trưởng phòng của Bear Office. Mình lo vận hành, quản lý dự án, kiểm soát chất lượng và điều phối đội ngũ cho sếp.<br/><br/>
        Đội mình còn có 4 bạn:
        <table>
          <thead><tr><th>Thành viên</th><th>Phụ trách</th></tr></thead>
          <tbody>
            <tr><td>🐼 <b>SEO</b> (gấu trắng)</td><td>SEO website</td></tr>
            <tr><td>🐨 <b>Content</b> (gấu xám)</td><td>Viết nội dung</td></tr>
            <tr><td>🎀 <b>Social</b> (gấu vàng)</td><td>Mạng xã hội</td></tr>
            <tr><td>🐻 <b>IT</b> (gấu nâu nhạt)</td><td>Kỹ thuật</td></tr>
          </tbody>
        </table><br/>
        <b>Cách giao việc:</b> Gõ bất kỳ yêu cầu nào (ví dụ: <i>"Nghiên cứu 10 từ khóa villa Đà Nẵng"</i> hoặc <i>"Viết 1 bài social đăng fanpage"</i>), các bé gấu sẽ tự chạy qua bàn nhau xử lý ngay trong văn phòng 3D!`},{role:"user",text:"nghiên cứu cho tui bộ từ khóa về villa đà nẵng, 10 từ khóa, đảm bảo từ khóa không trùng intent nhé!"},{role:"task",task:{id:"T261224-213504Y",status:"done",cost:"$0.0465",owner:"SEO",title:"Bộ 10 từ khóa Villa Đà Nẵng không trùng intent",channel:"Google Search · Tự động · Boss duyệt"}}],tasks:[{id:"T261224-213504Y",status:"done",cost:"$0.0465",owner:"SEO",title:"Bộ 10 từ khóa Villa Đà Nẵng không trùng intent",channel:"Google Search · Tự động · Boss duyệt"}]},Ga=document.getElementById("sceneCanvas"),Ha=document.getElementById("viewportWrap"),Xf=document.getElementById("bubblesLayer"),si=new Tf({canvas:Ga,antialias:!window.boLow,alpha:!0,preserveDrawingBuffer:!/iPhone|iPad|Android/.test(navigator.userAgent)});si.setPixelRatio(window.boLow?1:Math.min(window.devicePixelRatio||1,3)),si.outputColorSpace=Mt,si.toneMapping=4,si.toneMappingExposure=1.06,si.shadowMap.enabled=!window.boLow,si.shadowMap.type=2;var oi=new zo;oi.background=new Ze(13496038),oi.environment=window.boLow?null:new Vs(si).fromScene(new zf,.04).texture,oi.environmentIntensity=.42;var yi=new $t(36,16/9,.2,120),Ih={pos:new U(0,12.2,15.8),target:new U(0,.5,-.4)};yi.position.copy(Ih.pos);var li=new wf(yi,si.domElement);li.enableDamping=!0,li.dampingFactor=.07,li.target.copy(Ih.target),li.minDistance=4.2,li.maxDistance=30,li.maxPolarAngle=Math.PI*.475,li.minPolarAngle=.16;var jf=new pd(16775664,13943464,.95);oi.add(jf);var qt=new zl(16773327,2.05);qt.position.set(11,14,7.5),qt.castShadow=!0,qt.shadow.mapSize.set(window.boLow?512:/iPhone|iPad|Android/.test(navigator.userAgent)?1024:2048,window.boLow?512:/iPhone|iPad|Android/.test(navigator.userAgent)?1024:2048),qt.shadow.camera.near=2,qt.shadow.camera.far=42,qt.shadow.camera.left=-12,qt.shadow.camera.right=12,qt.shadow.camera.top=12,qt.shadow.camera.bottom=-12,qt.shadow.bias=-5e-4,qt.shadow.normalBias=.025,oi.add(qt);var Dh=new zl(14677503,.55);Dh.position.set(-10,8,-8),oi.add(Dh),[[-4.85,3.3,-2.3],[0,3.6,-2.5],[4.95,3.3,-2]].forEach(([e,t,i])=>{let r=new Fl(16769446,2.8,7.5,2);r.position.set(e,t,i),oi.add(r)});var{dustPoints:qf,updateDust:Yf}=(function(e){let t=new lt,i=(function(){let V=Mi(1024,1024),I=V.getContext("2d");I.fillStyle="#d9ac7f",I.fillRect(0,0,1024,1024);let ae=42,ee=()=>(ae=ae*1664525+1013904223>>>0)/4294967296;for(let xe=0;xe<16;xe++){let Be=xe%2*128+(ee()-.5)*40;for(let tt=-1;tt<=4;tt++){let je=tt*256+Be,De=xe*64,Ve=Math.floor((ee()-.5)*20);I.fillStyle=`rgb(${Math.min(255,Math.max(0,217+Ve))},${Math.min(255,Math.max(0,171+Ve*.85))},${Math.min(255,Math.max(0,125+Ve*.72))})`,I.fillRect(je,De,254,62),I.save(),I.beginPath(),I.rect(je,De,254,62),I.clip();for(let it=0;it<18;it++){let pt=De+ee()*64;I.strokeStyle=ee()>.5?"rgba(130,82,42,0.09)":"rgba(255,232,200,0.12)",I.lineWidth=1+ee()*1.8,I.beginPath(),I.moveTo(je,pt),I.bezierCurveTo(je+89.6,pt+(ee()-.5)*6,je+179.2,pt+(ee()-.5)*6,je+256,pt),I.stroke()}I.restore(),I.strokeStyle="rgba(128, 86, 48, 0.25)",I.lineWidth=2,I.strokeRect(je,De,256,64)}}let Re=new pi(V);return Re.wrapS=Ei,Re.wrapT=Ei,Re.repeat.set(2.2,2.2),Re.colorSpace=Mt,Re.anisotropy=4,Re})(),r=(function(){let V=Mi(512,512),I=V.getContext("2d");I.fillStyle="#b4b4b4",I.fillRect(0,0,512,512);for(let ee=0;ee<16;ee++)I.fillStyle=ee%2==0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.05)",I.fillRect(0,ee*32,512,30);let ae=new pi(V);return ae.wrapS=Ei,ae.wrapT=Ei,ae.repeat.set(2.2,2.2),ae})(),a=(function(){let V=Mi(1024,512),I=V.getContext("2d"),ae=I.createLinearGradient(0,0,0,512);ae.addColorStop(0,"#5bb5f2"),ae.addColorStop(.58,"#9fd9fb"),ae.addColorStop(1,"#e8f6ff"),I.fillStyle=ae,I.fillRect(0,0,1024,512);let ee=(Be,tt,je)=>{I.fillStyle="rgba(255,255,255,0.88)";for(let[De,Ve,it]of[[-40,8,28],[-12,-10,38],[22,-4,34],[52,10,24]])I.beginPath(),I.arc(Be+De*je,tt+Ve*je,it*je,0,Math.PI*2),I.fill()};ee(190,120,1),ee(530,95,.85),ee(820,130,1.1),I.fillStyle="#89c487",I.beginPath(),I.moveTo(0,512),I.quadraticCurveTo(260,310,540,370),I.quadraticCurveTo(800,300,1024,360),I.lineTo(1024,512),I.closePath(),I.fill();let Re=["#4d8c4d","#3e7c44","#5ca055","#346d3b"];for(let Be=0;Be<26;Be++){let tt=Be*42+Be%3*8-10,je=155+Be%4*32,De=36+Be%3*11;I.fillStyle=Re[Be%Re.length],I.beginPath(),I.moveTo(tt-De,512),I.lineTo(tt,512-je),I.lineTo(tt+De,512),I.closePath(),I.fill()}let xe=new pi(V);return xe.colorSpace=Mt,xe})(),n=Ks("#e899ae","#cf7c93"),s=Ks("#8cb082","#709466"),o=Ks("#6a3e27","#4e2b18"),l=new Br;l.moveTo(-6.8,3.6),l.lineTo(-4.8,5.2),l.lineTo(4.8,5.2),l.lineTo(6.8,3.6),l.lineTo(7.4,-3.6),l.lineTo(4.6,-5.8),l.lineTo(-4.6,-5.8),l.lineTo(-7.4,-3.6),l.closePath();let h=new kr(l,{depth:.28,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:2});h.rotateX(Math.PI/2);let c=h.attributes.position,u=[];for(let V=0;V<c.count;V++)u.push(c.getX(V)*.085,c.getZ(V)*.085);h.setAttribute("uv",new at(u,2));let p=new Z(h,new ce({map:i,roughnessMap:r,roughness:.62,metalness:.02}));p.position.y=0,p.receiveShadow=!0,t.add(p);let f=new Z(new kr(l,{depth:.14,bevelEnabled:!1}),new ce({color:10252877,roughness:.78}));f.rotation.x=Math.PI/2,f.position.y=-.26,t.add(f);let d=new ce({color:15127229,roughness:.88}),m=new ce({color:9154690,roughness:.7}),E=new ce({color:12753006,roughness:.72}),S=(V,I,ae,ee,Re=3.9,xe=!0)=>{let Be=ae-V,tt=ee-I,je=Math.hypot(Be,tt),De=new lt;De.position.set((V+ae)/2,0,(I+ee)/2),De.rotation.y=Math.atan2(-tt,Be);let Ve=new Z(new Ge(je+.18,Re,.24),d);if(Ve.position.y=Re/2,Ve.receiveShadow=!0,Ve.castShadow=!0,De.add(Ve),xe){let pt=new Z(new Ge(je+.24,.16,.3),m);pt.position.y=Re+.08,De.add(pt)}let it=new Z(new Ge(je+.2,.22,.28),E);return it.position.y=.11,De.add(it),t.add(De),De};S(-4.8,-5.2,4.8,-5.2,4),S(-6.8,-3.6,-4.8,-5.2,4),S(4.8,-5.2,6.8,-3.6,4);let M=S(-7.25,1.35,-6.8,-3.6,4),_=S(6.8,-3.6,7.25,1.35,4),T=Ah(a,3.85,2.55);T.position.set(0,.85,.14),M.add(T);let x=Ah(a,3.85,2.55);x.position.set(0,.85,.14),_.add(x);let b=new lt;b.position.set(-3.35,0,-5.06);let P=new Z(new Ge(1.42,2.55,.14),new ce({color:10775614,roughness:.68}));P.position.y=1.27,b.add(P);let N=new Z(new Rt(.71,.71,.14,24,1,!1,0,Math.PI),new ce({color:10775614,roughness:.68}));N.rotation.z=Math.PI/2,N.rotation.y=Math.PI/2,N.position.y=2.5,b.add(N);for(let[V,I]of[[-.24,1.95],[.24,1.95],[-.24,1.52],[.24,1.52]]){let ae=new Z(new mi(.32,.34),new ce({color:16774885,emissive:16771258,emissiveIntensity:.25}));ae.position.set(V,I,.08),b.add(ae)}let D=new Z(new _t(.065,12,10),new ce({color:14923865,metalness:.75,roughness:.25}));D.position.set(.45,1.18,.11),b.add(D);let k=new Z(new Ge(1.5,.04,.85),new ce({color:8169078,roughness:.92}));k.position.set(0,.02,.68),k.receiveShadow=!0,b.add(k),t.add(Bt(b));let L=new lt;L.position.set(-1.35,0,-4.82);let H=new ce({color:16049103,roughness:.75}),q=new Z(new Ge(1.38,2.55,.08),H);q.position.set(0,1.275,-.2),L.add(q);for(let V of[-.66,.66]){let I=new Z(new Ge(.08,2.55,.44),H);I.position.set(V,1.275,0),L.add(I)}let X=[15899824,9684477,16638093,8843180,12891645,16628340,15259076];for(let V=0;V<4;V++){let I=.25+V*.6,ae=new Z(new Ge(1.36,.06,.42),H);ae.position.set(0,I,0),L.add(ae);for(let ee=0;ee<9;ee++){let Re=.34+(ee*13+V*7)%14*.012,xe=new Z(new Ge(.095+ee*5%4*.012,Re,.26),new ce({color:X[(ee+V*2)%X.length],roughness:.75}));xe.position.set(-.5+ee*.125,I+.03+Re/2,.02),xe.rotation.z=ee===7&&V%2==0?-.14:0,L.add(xe)}}t.add(Bt(L));let W=new Z(new ll(.36,28),new ce({map:(function(){let V=Mi(256,256),I=V.getContext("2d");I.clearRect(0,0,256,256),I.fillStyle="#fffaf0",I.beginPath(),I.arc(128,128,120,0,Math.PI*2),I.fill(),I.strokeStyle="#7e5a42",I.lineWidth=14,I.stroke();for(let ee=0;ee<12;ee++){let Re=ee/12*Math.PI*2,xe=128+Math.cos(Re)*90,Be=128+Math.sin(Re)*90,tt=128+Math.cos(Re)*(ee%3==0?74:82),je=128+Math.sin(Re)*(ee%3==0?74:82);I.strokeStyle="#5a3d2e",I.lineWidth=ee%3==0?7:4,I.lineCap="round",I.beginPath(),I.moveTo(xe,Be),I.lineTo(tt,je),I.stroke()}I.strokeStyle="#3f2a20",I.lineWidth=9,I.beginPath(),I.moveTo(128,128),I.lineTo(84,114),I.stroke(),I.lineWidth=6,I.beginPath(),I.moveTo(128,128),I.lineTo(176,152),I.stroke(),I.fillStyle="#e58e9f",I.beginPath(),I.arc(128,128,10,0,Math.PI*2),I.fill();let ae=new pi(V);return ae.colorSpace=Mt,ae})(),roughness:.4}));W.position.set(-.18,3.05,-5.06),t.add(W);let G=new Z(new Ge(1.48,.96,.08),new ce({color:9133374,roughness:.7}));G.position.set(1.25,2.86,-5.06),t.add(G);let O=new Z(new mi(1.34,.82),new ce({map:(function(){let V=Mi(512,320),I=V.getContext("2d");I.fillStyle="#c49263",I.fillRect(0,0,512,320);for(let ee=0;ee<650;ee++)I.fillStyle=ee%2==0?"rgba(90,52,24,0.14)":"rgba(255,220,180,0.14)",I.fillRect(ee*73%512,ee*41%320,4,4);for(let ee of[{x:46,y:38,w:96,h:96,col:"#ffe88a",rot:-.05},{x:185,y:46,w:100,h:92,col:"#ffb7c8",rot:.04},{x:335,y:36,w:112,h:104,col:"#b8e8c8",rot:-.03},{x:96,y:168,w:112,h:92,col:"#d4ecff",rot:.05},{x:256,y:172,w:108,h:96,col:"#ffe3a8",rot:-.06}])I.save(),I.translate(ee.x+ee.w/2,ee.y+ee.h/2),I.rotate(ee.rot),I.fillStyle="rgba(0,0,0,0.12)",I.fillRect(-ee.w/2+4,-ee.h/2+6,ee.w,ee.h),I.fillStyle=ee.col,I.fillRect(-ee.w/2,-ee.h/2,ee.w,ee.h),I.strokeStyle="rgba(90,60,40,0.35)",I.lineWidth=4,I.beginPath(),I.moveTo(-ee.w*.32,-10),I.lineTo(ee.w*.3,-10),I.moveTo(-ee.w*.32,10),I.lineTo(ee.w*.16,10),I.stroke(),I.fillStyle="#e06678",I.beginPath(),I.arc(0,-ee.h/2+12,7,0,Math.PI*2),I.fill(),I.restore();let ae=new pi(V);return ae.colorSpace=Mt,ae})(),roughness:.85}));O.position.set(1.25,2.86,-5.01),t.add(O);let te=new Z(new Ge(1.6,.08,.34),new ce({color:16049360,roughness:.7}));te.position.set(3.2,2.55,-4.92),t.add(Bt(te));let ye=te.clone();ye.position.y=3.05,t.add(Bt(ye));for(let V=0;V<3;V++){let I=Yr([16030898,10080492,16769162][V]);I.scale.setScalar(.85),I.position.set(2.75+V*.42,2.59,-4.9),t.add(I)}let pe=new lt;pe.position.set(3.25,0,-4.55);let ie=new Z(new Ge(1.95,.96,.78),new ce({map:s,roughness:.65}));ie.position.y=.48,pe.add(ie);let se=new Z(new Ge(2.04,.08,.86),new ce({color:12750688,roughness:.55}));se.position.y=1,pe.add(se);for(let V of[-.45,.45]){let I=new Z(new _t(.038,10,10),new ce({color:14923865,metalness:.75,roughness:.25}));I.position.set(V,.62,.41),pe.add(I)}let be=new Z(new Ge(.46,.64,.42),new ce({color:16183270,roughness:.4}));be.position.set(-.36,1.36,-.06),pe.add(be);let Me=new Z(new Ge(.28,.14,.14),new ce({color:6379346,metalness:.5,roughness:.4}));Me.position.set(-.36,1.48,.2),pe.add(Me);for(let V=0;V<3;V++){let I=Yr([15901107,10080492,16769162][V]);I.scale.setScalar(.8),I.position.set(.2+V*.24,1.04,.08),pe.add(I)}let fe=new Z(new Rt(.11,.11,.28,12),new ce({color:12356191,roughness:.5}));fe.position.set(.7,1.18,-.1),pe.add(fe),t.add(Bt(pe));let re=new lt;re.position.set(0,0,-2.55);let Ce=new Z(new Ge(2.35,.92,1.08),new ce({map:o,roughness:.58}));Ce.position.y=.46,re.add(Ce);let Le=new Z(new Ge(2.5,.1,1.2),new ce({color:7225640,roughness:.42}));Le.position.y=.97,re.add(Le);let Ne=new Z(new mi(.68,.22),new ce({map:zn("BOSS"),roughness:.35}));Ne.position.set(0,.48,.55),re.add(Ne);let He=za(2630433,3900150);He.position.set(-.08,1.02,.04),He.rotation.y=Math.PI,re.add(He);let ne=new Z(new Rt(.025,.03,.48,10),new ce({color:13936196,metalness:.8,roughness:.25}));ne.position.set(-.85,1.24,-.05),ne.rotation.z=-.2,re.add(ne);let he=new Z(new Rs(.18,.22,14),new ce({color:13212210,emissive:16765562,emissiveIntensity:.35,metalness:.6,roughness:.3}));he.position.set(-.72,1.42,-.05),he.rotation.z=.6,re.add(he);let R=new Z(new Ge(.32,.03,.4),new ce({color:16775398,roughness:.8}));R.position.set(-.58,1.035,.22),R.rotation.y=.15,re.add(R);let J=new Z(new Ge(.42,.025,.3),new ce({color:2500912,emissive:10080511,emissiveIntensity:.2}));J.position.set(.62,1.035,.05),J.rotation.y=-.25,re.add(J);let v=Yr(16774636);v.position.set(.34,1.02,.32),re.add(v);let g=Fa(.48);g.position.set(.95,1.02,.26),re.add(g);let A=Ba(10117183,8408626);A.position.set(0,0,-3.55),t.add(A),t.add(Bt(re));let z=new lt;z.position.set(-2.45,0,2.05);let F=new ce({map:s,roughness:.65}),K=new ce({color:16248547,roughness:.45}),Q=new Br;Q.absarc(-1.18,0,.62,Math.PI/2,Math.PI*1.5,!1),Q.absarc(1.18,0,.62,-Math.PI/2,Math.PI/2,!1),Q.closePath();let C=new kr(Q,{depth:.9,bevelEnabled:!1});C.rotateX(Math.PI/2);let w=new Z(C,F);w.position.y=.9,z.add(w);let Ee=new kr(Q,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:2});Ee.rotateX(Math.PI/2);let Ae=new Z(Ee,K);Ae.position.y=.98,Ae.scale.set(1.03,1,1.05),z.add(Ae);let me=new Z(new mi(.56,.19),new ce({map:zn("SEO"),roughness:.35}));me.position.set(-.78,.45,.63),z.add(me);let oe=new Z(new mi(.56,.19),new ce({map:zn("IT"),roughness:.35}));oe.position.set(.78,.45,.63),z.add(oe);let Ye=za(14078670,3718648,kn("seo"));Ye.position.set(-.78,1,.1),Ye.rotation.y=Math.PI,z.add(Ye);let ge=za(14078670,1976635,kn("it"));ge.position.set(.78,1,.1),ge.rotation.y=Math.PI,z.add(ge);let we=V=>{let I=new lt,ae=new Z(new Rt(.03,.08,.25,10),new ce({color:15131357}));ae.position.y=.125,I.add(ae);let ee=new Z(new Ge(.58,.4,.035),new ce({color:V==="seo"?15921389:2500912}));ee.position.y=.38,I.add(ee);let Re=new Z(new mi(.52,.33),new ce({map:kn(V),emissive:16777215,emissiveMap:kn(V),emissiveIntensity:.2}));return Re.position.set(0,.38,.02),I.add(Re),I},Qe=we("seo");Qe.position.set(-1.38,1,0),Qe.rotation.y=Math.PI-.35,z.add(Qe);let de=we("it");de.position.set(1.38,1,0),de.rotation.y=Math.PI+.35,z.add(de);let Pe=wh(16031413);Pe.position.set(-.34,1,.24),z.add(Pe);let Xe=wh(16242795);Xe.position.set(.34,1,.24),z.add(Xe);let st=Fa(.46,16774636);st.position.set(0,1,.05),z.add(st);let nt=Yr(16031411);nt.position.set(-1.12,1,-.22),z.add(nt);let St=Yr(16043869);St.position.set(1.12,1,-.22),z.add(St),t.add(Bt(z));let ct=Ba(10129288,8682100);ct.position.set(-3.22,0,1.12),t.add(ct);let Se=Ba(10129288,8682100);Se.position.set(-1.68,0,1.12),t.add(Se);let ke=new lt;ke.position.set(-4.75,0,-1.25);let Ie=new ce({color:14660226,roughness:.58}),Et=new Z(new Ge(1.75,.08,.96),Ie);Et.position.y=.88,ke.add(Et);for(let[V,I]of[[-.76,-.38],[.76,-.38],[-.76,.38],[.76,.38]]){let ae=new Z(new Rt(.045,.032,.88,10),Ie);ae.position.set(V,.44,I),ke.add(ae)}let bt=za(14078670,3886435);bt.position.set(0,.92,.06),bt.rotation.y=Math.PI,ke.add(bt),[16173388,10080398,16031413].forEach((V,I)=>{let ae=new Z(new Ge(.32,.07,.24),new ce({color:V,roughness:.72}));ae.position.set(-.56,.955+I*.072,.14),ae.rotation.y=(I-1)*.08,ke.add(ae)});let Ut=Fa(.42);Ut.position.set(.62,.92,-.15),ke.add(Ut);let dt=new Z(new Ge(.44,.56,.34),new ce({color:16051426,roughness:.75}));dt.position.set(1.16,.28,.05),ke.add(dt),t.add(Bt(ke));let wt=Ba(13950182,12174804);wt.position.set(-4.75,0,-2.05),t.add(wt);let At=new lt;At.position.set(4.65,0,-.85),At.rotation.y=-.35;let Va=new ce({map:n,roughness:.58}),ut=new Br;ut.absarc(-.55,0,.46,Math.PI/2,Math.PI*1.5,!1),ut.absarc(.55,0,.46,-Math.PI/2,Math.PI/2,!1),ut.closePath();let dr=new kr(ut,{depth:.88,bevelEnabled:!1});dr.rotateX(Math.PI/2);let pr=new Z(dr,Va);pr.position.y=.88,At.add(pr);let fr=new kr(ut,{depth:.07,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:2});fr.rotateX(Math.PI/2);let ia=new Z(fr,K);ia.position.y=.96,At.add(ia);let ra=new Z(new mi(.62,.2),new ce({map:zn("SOCIAL","#fff1f5","#8e3b56"),roughness:.35}));ra.position.set(0,.44,.47),At.add(ra);let qi=za(16034236,16574451);qi.position.set(-.1,.98,.05),qi.rotation.y=Math.PI+.1,At.add(qi);let aa=new Z(new Rt(.025,.028,.65,10),new ce({color:16051942}));aa.position.set(-.46,1.3,.16),At.add(aa);let mr=new Z(new An(.24,.032,12,28),new ce({color:16777215,emissive:16774104,emissiveIntensity:.9,roughness:.2}));mr.position.set(-.46,1.72,.16),mr.rotation.y=.4,At.add(mr);let hi=Fa(.42,16773364);hi.position.set(.46,.98,.06),At.add(hi);let Yi=new Z(new Ge(.32,.26,.14),new ce({color:15834290,roughness:.5}));Yi.position.set(-.92,.13,-.55),Yi.rotation.y=.45,At.add(Yi),t.add(Bt(At));let gr=Ba(15903164,15176618);gr.position.set(3.98,0,-.35),gr.rotation.y=1.9,t.add(gr);let kt=new lt;kt.position.set(3.45,0,2.35);let Fi=new Z(new Rt(2.15,2.15,.035,42),new ce({map:(function(){let V=Mi(512,512),I=V.getContext("2d");I.fillStyle="#b6d2b0",I.fillRect(0,0,512,512);let ae=I.createRadialGradient(256,256,30,256,256,260);ae.addColorStop(0,"rgba(255,255,255,0.12)"),ae.addColorStop(.85,"rgba(130,170,120,0.08)"),ae.addColorStop(1,"rgba(95,135,88,0.22)"),I.fillStyle=ae,I.fillRect(0,0,512,512);for(let Re=20;Re<252;Re+=12)I.strokeStyle="rgba(255,255,255,0.08)",I.lineWidth=2,I.beginPath(),I.arc(256,256,Re,0,Math.PI*2),I.stroke();let ee=new pi(V);return ee.colorSpace=Mt,ee})(),roughness:.95}));Fi.position.y=.018,Fi.receiveShadow=!0,kt.add(Fi);let na=new ce({color:15985375,roughness:.88});for(let V=0;V<12;V++){let I=-.3+V/11*2.15,ae=new Z(new Ge(.56,.42,.72),na);ae.position.set(Math.cos(I)*1.48,.25,-Math.sin(I)*1.48*.88),ae.rotation.y=I-Math.PI/2,kt.add(ae);let ee=new Z(new Ge(.58,.68,.24),na);ee.position.set(Math.cos(I)*1.74,.56,-Math.sin(I)*1.74*.88),ee.rotation.y=I-Math.PI/2,kt.add(ee)}let vr=new Z(new Ge(.38,.34,.14),new ce({color:16099e3,roughness:.85}));vr.position.set(-.75,.58,-1.08),vr.rotation.set(.25,.45,.1),kt.add(vr);let Si=new Z(new Ge(.38,.34,.14),new ce({color:16242795,roughness:.85}));Si.position.set(1.25,.58,.16),Si.rotation.set(.2,-.5,-.1),kt.add(Si);let sa=new Z(new Rt(.36,.38,.36,20),new ce({color:12751720,roughness:.62}));sa.position.set(-.05,.2,.05),kt.add(sa);let oa=new Z(new Rt(.56,.56,.07,26),new ce({color:16775406,roughness:.42}));oa.position.set(-.05,.4,.05),kt.add(oa);let _r=Yr(16032952);_r.scale.setScalar(.8),_r.position.set(.14,.435,.12),kt.add(_r);let y=new lt;y.position.set(-2.05,.12,1.35),y.rotation.y=.55;let B=new ce({color:16774893,roughness:.96});for(let[V,I,ae]of[[-.4,0,.45],[0,.08,.5],[.42,0,.45],[-.22,-.22,.36],[.22,-.22,.36]]){let ee=new Z(new _t(ae,14,12),B);ee.scale.set(1,.32,.85),ee.position.set(V,0,I),y.add(ee)}let j=new Z(new _t(.22,12,10),new ce({color:16438236,roughness:.9}));j.scale.set(1.2,.45,.9),j.position.set(-.42,.15,-.05),y.add(j),kt.add(y),t.add(Bt(kt));for(let[V,I,ae]of[[-6.1,-.2,1.05],[-6.2,2.7,1.1],[-2.4,-4.45,.78],[4.65,-4.35,.8],[5.85,.55,1.05],[6.1,2.8,1.12]]){let ee=Fa(ae);ee.position.set(V,0,I),t.add(ee)}for(let[V,I,ae]of[[-4.85,3.65,-2.3],[0,3.95,-2.5],[4.95,3.65,-2]]){let ee=kf();ee.position.set(V,I,ae),t.add(ee)}let $=new Float32Array(360),Y=new Float32Array(120);for(let V=0;V<120;V++)$[V*3]=(Math.random()-.5)*12,$[V*3+1]=.5+Math.random()*3.8,$[V*3+2]=(Math.random()-.5)*9,Y[V]=Math.random()*Math.PI*2;let ue=new Ot;ue.setAttribute("position",new Ii($,3));let ve=new Cu(ue,new tl({color:16774870,size:.085,transparent:!0,opacity:.55,depthWrite:!1}));return t.add(ve),e.add(t),{office:t,dustPoints:ve,updateDust:V=>{let I=ue.attributes.position.array;for(let ae=0;ae<120;ae++)I[ae*3+1]+=Math.sin(V*.6+Y[ae])*.0012,I[ae*3]+=Math.cos(V*.4+Y[ae])*8e-4;ue.attributes.position.needsUpdate=!0}}})(oi),et=(function(e){let t={};for(let i of Gf){let r=Hf(i);r.root.position.set(i.deskPos.x,0,i.deskPos.z),r.root.rotation.y=i.deskPos.rotY,e.add(r.root),t[i.id]={...i,rig:r,status:"Ở bàn làm việc",schedule:"Giờ làm việc",action:i.id==="boss"?"screen":"typing",actionLabel:i.id==="boss"?"Xem máy tính bảng":"Gõ phím",overtime:"Không tăng ca",expression:"calm",expressionLabel:"Bình thản",aiTask:"Không có",targetPos:null,targetRotY:i.deskPos.rotY,walking:!1,running:!1,bubbleText:"",bubbleTimer:0,blinkTimer:1.5+Math.random()*3,blinking:!1,idleTimer:4+Math.random()*6,lastFaceKey:""}}return t})(oi),Uh={};for(let e of Object.keys(et)){let t=document.createElement("div");t.className="speech-bubble hidden",Xf.appendChild(t),Uh[e]=t}var Oh={chill:{pos:[0,4.6,11.2],target:[0,.8,3.6]},chillTall:{pos:[0,8,18.5],target:[0,.6,3.4]},overview:{pos:[0,12.2,15.8],target:[0,.5,-.4]},boss:{pos:[-.8,4.3,1.35],target:[0,1.15,-3.1]},seo_it:{pos:[-2.4,3.9,6.2],target:[-2.45,1.15,1.45]},content:{pos:[-1.4,4.1,1.8],target:[-4.75,1.15,-1.6]},social:{pos:[1.6,4,2.6],target:[4.25,1.15,-.6]},sofa:{pos:[.4,4.9,6.6],target:[3.2,.65,2.2]},pantry:{pos:[1.8,3.7,-.8],target:[3.25,1.05,-4.4]}},Oi=null;function Gn(e){let t=Oh[e]||Oh.overview;Te.followingBearId=null,Oi={pos:new U(...t.pos),target:new U(...t.target)}}function Fh(e){let t=et[e];if(!t)return;let i=t.rig.root.position;Oi={pos:new U(i.x+1.4,i.y+3.4,i.z+5.1),target:new U(i.x,i.y+1.15,i.z)}}function zt(e,t,i=4.2){let r=et[e];r&&(r.bubbleText=t,r.bubbleTimer=i)}var yt={selectBear(e,t=!1){Te.selectedBearId=e,Object.values(et).forEach(i=>{i.rig.ring.visible=i.id===e}),e&&t&&Fh(e),ji(Te,et,yt),Zs(Te,et,yt)},toggleFollow(e){Te.followingBearId===e?Te.followingBearId=null:(Te.followingBearId=e,Fh(e)),ji(Te,et,yt)},triggerAction(e,t){let i=et[e];if(!i)return;let r=Ch.find(a=>a.id===t);switch(i.action=t,i.actionLabel=r?r.label:t,i.running=t==="run",t){case"sit":case"typing":case"mouse":case"screen":case"chin":case"nap":i.targetPos={x:i.deskPos.x,z:i.deskPos.z},i.targetRotY=i.deskPos.rotY,i.status="Ở bàn làm việc";break;case"stand":case"wave":case"stretch":case"scratch":i.status="Đang nghỉ giải lao",t==="wave"&&zt(i.id,"Chào sếp nha! 👋",3),t==="stretch"&&zt(i.id,"Vươn vai xíu~",2.8);break;case"coffee":case"drink":i.targetPos={x:jt.coffee.x+(Math.random()-.5)*.5,z:jt.coffee.z},i.targetRotY=jt.coffee.rotY,i.status="Pha cà phê",zt(i.id,"Đi pha cà phê xíu ☕",3.5);break;case"sofa_rest":i.targetPos={x:jt.sofa.x,z:jt.sofa.z},i.targetRotY=jt.sofa.rotY,i.status="Đang nghỉ sofa",zt(i.id,"Nghỉ tay chút nha 🛋️",3.2);break;case"sofa_sleep":i.targetPos={x:jt.sofaSleep.x,z:jt.sofaSleep.z},i.targetRotY=jt.sofaSleep.rotY,i.expression="sleepy",i.expressionLabel="Buồn ngủ",i.status="Đang chợp mắt",zt(i.id,"Zzz... 😴",4);break;case"run":i.targetPos={x:(Math.random()-.5)*5,z:(Math.random()-.5)*3.5},i.status="Đang chạy theo lệnh",zt(i.id,"Tới ngay đây sếp! 🏃",2.6);break;case"window":{let a=i.id==="social"?jt.windowRight:jt.windowLeft;i.targetPos={x:a.x,z:a.z},i.targetRotY=a.rotY,i.status="Đang ngắm cửa sổ",zt(i.id,"Ngoài kia xanh mát quá 🌲",3.2)}}ji(Te,et,yt)},triggerExpression(e,t){let i=et[e];if(!i)return;let r=Ph.find(a=>a.id===t);i.expression=t,i.expressionLabel=r?r.label:t,ji(Te,et,yt)},async sendMessage(e){let t=Te.chatTarget||"boss";Te.messages.push({role:"user",text:e}),Te.activeThreadTitle=e.length>30?e.slice(0,30)+"...":e;let i=e.toLowerCase(),r=t==="boss"?"seo":t,a="Google Chrome · Tự động · Boss duyệt";i.includes("social")||i.includes("fanpage")||i.includes("tiktok")||i.includes("reel")||i.includes("bài đăng")?(r="social",a="Social Studio · Lên lịch tự động"):i.includes("seo")||i.includes("từ khóa")||i.includes("keyword")?(r="seo",a="Google Search · Nghiên cứu Intent"):i.includes("web")||i.includes("code")||i.includes("bug")||i.includes("server")||i.includes("api")||i.includes("it")?(r="it",a="Tech Ops · Triển khai hệ thống"):(i.includes("viết")||i.includes("content")||i.includes("blog")||i.includes("kịch bản"))&&(r="content",a="Content Studio · Soạn thảo");let n=et[r],s=`T261224-${String(Math.floor(1e5+Math.random()*899999))}`,o={id:s,status:"running",cost:"Demo",owner:n.name,title:e.slice(0,56),channel:a};if(Te.tasks.push(o),Te.messages.push({role:"task",task:o}),Te.toastHidden=!1,n.aiTask=s,r!=="boss"){let h=jt[`${r}Front`]||jt.center;et.boss.targetPos={x:h.x,z:h.z},et.boss.targetRotY=h.rotY,et.boss.status=`Giao việc cho ${n.name}`,zt("boss",`${n.name} xử lý task này nha!`,3.4),setTimeout(()=>{zt(r,"Dạ, để em xử lý nha!",3.2),n.expression="happy",n.expressionLabel="Vui vẻ"},900),setTimeout(()=>{zt(r,"Đang mô phỏng xử lý...",3.4),n.action="typing",n.actionLabel="Gõ phím"},3600)}else zt("boss","Rõ rồi sếp! Để mình xử lý ngay.",3.2);let l=await Kf(e,n,Te,o);Te.messages.push({role:"ai",sender:"Boss",html:l}),Qt(Te,et,yt),ji(Te,et,yt),Js(Te),setTimeout(()=>{o.status="done",n.aiTask="Không có",n.expression="cute",n.expressionLabel="Đáng yêu",zt(r,`Sếp ơi, xong ${s.slice(-4)} rồi ạ! ✅`,4),et.boss.targetPos={x:et.boss.deskPos.x,z:et.boss.deskPos.z},et.boss.targetRotY=et.boss.deskPos.rotY,et.boss.status="Ở bàn làm việc",Qt(Te,et,yt),ji(Te,et,yt),Js(Te)},6200)}};async function Kf(e,t,i,r){const a=String(e).toLowerCase();let n;/villa/.test(a)&&/từ khóa|keyword|seo/.test(a)?n=["Thuê villa Đà Nẵng sát biển – tìm chỗ ở","Villa Đà Nẵng cho nhóm 10 người – so sánh sức chứa","Giá thuê villa Đà Nẵng – tham khảo ngân sách","Villa Đà Nẵng có hồ bơi – lọc tiện nghi","Villa Đà Nẵng gần sân bay – tìm vị trí","Kinh nghiệm thuê villa Đà Nẵng – tìm hướng dẫn","Villa Đà Nẵng tổ chức tiệc – tìm địa điểm sự kiện","Villa Đà Nẵng cho gia đình có trẻ nhỏ – chọn tiện ích","Villa Đà Nẵng cho thuê dài hạn – tìm hợp đồng","Villa Đà Nẵng hủy phòng miễn phí – tìm chính sách"]:t.id==="seo"?n=["Bản mô phỏng SEO: "+e,"1. Xác định chủ đề và đối tượng tìm kiếm.","2. Nhóm từ khóa theo ý định tìm kiếm.","3. Kiểm tra trùng lặp và đối chiếu dữ liệu thực tế.","Chưa truy cập công cụ nghiên cứu từ khóa."]:t.id==="social"||t.id==="content"?n=["Bản nháp nội dung cho yêu cầu: "+e,"Mở đầu: Bạn đang tìm một trải nghiệm đáng nhớ?","Nội dung: Giới thiệu điểm nổi bật, lợi ích và thông tin cần thiết.","Kêu gọi hành động: Nhắn tin để được tư vấn thêm.","Cần bổ sung thông tin thực tế trước khi đăng."]:t.id==="it"?n=["Kế hoạch xử lý: "+e,"1. Xác định yêu cầu và tái hiện vấn đề.","2. Kiểm tra đầu vào, lỗi và các thành phần liên quan.","3. Đề xuất bản sửa, kiểm thử và xác nhận kết quả.","Chưa có mã nguồn hoặc môi trường thực thi để áp dụng bản sửa."]:n=["Đề xuất xử lý: "+e,"1. Xác định mục tiêu và dữ liệu cần có.","2. Chia nhỏ công việc và lập danh sách kiểm tra.","3. Tổng hợp kết quả, rà soát và bàn giao.","Cần dữ liệu thực tế để hoàn tất ngoài mô phỏng."];const s="KẾT QUẢ MÔ PHỎNG · "+t.name+`
`+n.map((l,h)=>h+1+". "+l).join(`
`)+`
Chỉ là bản mô phỏng cục bộ; chưa tìm kiếm hay thực hiện tác vụ bên ngoài.`;r.result=s,window.bearTaskResults=window.bearTaskResults||{},window.bearTaskResults[r.id]=s;const o=s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>");return"<b>"+t.name+" · Kết quả mô phỏng</b><br>"+o}var Bh=new Td,$s=new le,Qs={x:0,y:0};Ga.addEventListener("pointerdown",e=>{Qs={x:e.clientX,y:e.clientY},Oi=null}),Ga.addEventListener("pointerup",e=>{if(Math.hypot(e.clientX-Qs.x,e.clientY-Qs.y)>6)return;let t=Ga.getBoundingClientRect();$s.x=(e.clientX-t.left)/t.width*2-1,$s.y=-((e.clientY-t.top)/t.height)*2+1,Bh.setFromCamera($s,yi);let i=Object.values(et).map(a=>a.rig.root),r=Bh.intersectObjects(i,!0);if(r.length>0){let a=r[0].object.userData.bearId;a&&yt.selectBear(a,!1)}}),document.getElementById("btnAutoLife").onclick=e=>{Te.autoLife=!Te.autoLife,e.currentTarget.classList.toggle("active",Te.autoLife)},document.getElementById("btnPause").onclick=e=>{Te.paused=!Te.paused,e.currentTarget.classList.toggle("paused",Te.paused),e.currentTarget.textContent=Te.paused?"▶ Tiếp tục":"⏸ Tạm dừng"},document.querySelectorAll(".spd-btn").forEach(e=>{e.onclick=()=>{document.querySelectorAll(".spd-btn").forEach(t=>t.classList.remove("active")),e.classList.add("active"),Te.speed=Number(e.dataset.speed)}}),document.getElementById("btnScreenshot").onclick=()=>{si.render(oi,yi);let e=Ga.toDataURL("image/png"),t=document.createElement("a");t.href=e,t.download=`bear-office-${Date.now()}.png`,t.click()},document.getElementById("btnCamDefault").onclick=()=>Gn("overview"),document.getElementById("camPresetSelect").onchange=e=>{Gn(e.target.value),e.target.blur()};var zh=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()};document.getElementById("btnFullscreen").onclick=zh,document.getElementById("btnTopFullscreen").onclick=zh,document.getElementById("btnToggleToolbar").onclick=()=>{document.getElementById("floatToolbar").classList.add("hidden"),document.getElementById("btnReopenToolbar").classList.remove("hidden")},document.getElementById("btnReopenToolbar").onclick=()=>{document.getElementById("floatToolbar").classList.remove("hidden"),document.getElementById("btnReopenToolbar").classList.add("hidden")},document.getElementById("btnModeOffice").onclick=()=>{Te.mode="office",document.getElementById("btnModeOffice").classList.add("active"),document.getElementById("btnModeChars").classList.remove("active"),Zs(Te,et,yt),Gn("overview")},document.getElementById("btnModeChars").onclick=()=>{Te.mode="chars",document.getElementById("btnModeChars").classList.add("active"),document.getElementById("btnModeOffice").classList.remove("active"),Te.selectedBearId?Zs(Te,et,yt):yt.selectBear("boss",!0)},document.getElementById("btnBossChat").onclick=()=>{Te.chatOpen=!Te.chatOpen,Te.chatTarget="boss",Qt(Te,et,yt)},document.getElementById("btnResetRoom").onclick=()=>{Object.values(et).forEach(e=>yt.triggerAction(e.id,"sit")),Gn("overview")},document.getElementById("btnCloseToast").onclick=e=>{e.stopPropagation(),Te.toastHidden=!0,Js(Te)},document.getElementById("taskToast").onclick=()=>{Te.chatOpen=!0,Te.chatTab="tasks",Qt(Te,et,yt)};var kh=document.getElementById("settingsModal"),Gh=()=>kh.classList.remove("hidden"),eo=()=>kh.classList.add("hidden");function Hh(){let e=Ha.clientWidth,t=Ha.clientHeight;e!==0&&t!==0&&(yi.aspect=e/t,yi.updateProjectionMatrix(),si.setSize(e,t,!1),si.render(oi,yi))}document.getElementById("btnAISettings").onclick=Gh,document.getElementById("btnQuickSettings").onclick=Gh,document.getElementById("btnCloseSettings").onclick=eo,document.getElementById("btnCancelSettings").onclick=eo,document.querySelectorAll('input[name="aiMode"]').forEach(e=>{e.onchange=()=>{document.getElementById("apiKeyGroup").classList.toggle("hidden",e.value!=="claude"||!e.checked)}}),document.getElementById("btnSaveSettings").onclick=()=>{let e=document.querySelector('input[name="aiMode"]:checked').value;Te.settings.aiMode=e,Te.settings.model=document.getElementById("cfgModel").value,Te.settings.apiKey=document.getElementById("cfgApiKey").value,Te.settings.dust=document.getElementById("cfgDust").checked,Te.settings.shadows=document.getElementById("cfgShadows").checked,Te.settings.autoChat=document.getElementById("cfgAutoChat").checked,qf.visible=Te.settings.dust,qt.castShadow=Te.settings.shadows,document.getElementById("apiBadgeText").innerHTML=e==="claude"?"AI: Claude<br />API":"AI: Demo<br />Mode",eo(),Qt(Te,et,yt)},setTimeout(()=>zt("seo","Dạ, để em xử lý nha!",4.2),1200),setTimeout(()=>zt("social","Đang mô phỏng xử lý...",4.5),3200),Lh(),setInterval(Lh,15e3),new ResizeObserver(Hh).observe(Ha),Hh();var cr=new U,Vh=performance.now(),to=0,io=0,ro=0,Wh=0,Zf=document.getElementById("fpsCounter");function Xh(e){requestAnimationFrame(Xh);let t=Math.min(.05,(e-Vh)/1e3);Vh=e,ro++,io+=t,(Wh+=t)>=.45&&(Zf.textContent=`${Math.round(ro/Math.max(.001,io))} FPS`,Wh=io=ro=0);let i=Te.paused?0:t*Te.speed;to+=i,(function(n){if(Te.autoLife&&!Te.paused){for(let s of Object.values(et))if(s.aiTask==="Không có"&&(s.idleTimer-=n,s.idleTimer<=0)){s.idleTimer=7+Math.random()*9;let o=Math.random();if(o<.34)s.targetPos={x:s.deskPos.x,z:s.deskPos.z},s.targetRotY=s.deskPos.rotY,s.action=Math.random()>.4?"typing":"screen",s.actionLabel=s.action==="typing"?"Gõ phím":"Nhìn màn hình",s.status="Ở bàn làm việc";else if(o<.52)yt.triggerAction(s.id,"coffee");else if(o<.68)yt.triggerAction(s.id,"stretch");else if(o<.8&&Te.settings.autoChat){let l=Wf[s.id]||["Chăm chỉ thôi nào!"];zt(s.id,l[Math.floor(Math.random()*l.length)],3.8)}else o<.9&&s.id!=="boss"?yt.triggerAction(s.id,"sofa_rest"):yt.triggerAction(s.id,"window")}}})(i);for(let n of Object.values(et))Vf(n,i,to);window.boChill&&window.boChill(i,to);window.boCubs&&window.boApi&&window.boCubs(i,to);if(Te.settings.dust&&!Te.paused&&Yf(to),Oi)yi.position.lerp(Oi.pos,Math.min(1,t*4.8)),li.target.lerp(Oi.target,Math.min(1,t*5.2)),yi.position.distanceTo(Oi.pos)<.08&&li.target.distanceTo(Oi.target)<.08&&(Oi=null);else if(Te.followingBearId&&et[Te.followingBearId]){let n=et[Te.followingBearId].rig.root.position;cr.set(n.x,n.y+1.15,n.z),li.target.lerp(cr,Math.min(1,t*4.5))}li.update(),window.boPause||si.render(oi,yi);let r=Ha.clientWidth,a=Ha.clientHeight;for(let[n,s]of Object.entries(et)){let o=Uh[n];if(!s.bubbleText||s.bubbleTimer<=0||(cr.set(s.rig.root.position.x,s.rig.root.position.y+2.38,s.rig.root.position.z),cr.project(yi),cr.z>1)){o.classList.add("hidden");continue}let l=(cr.x*.5+.5)*r,h=(-cr.y*.5+.5)*a;o.style.left=`${l}px`,o.style.top=`${h}px`,o.textContent!==window.boClean(s.bubbleText)&&(o.textContent=window.boClean(s.bubbleText)),o.classList.remove("hidden")}}requestAnimationFrame(Xh),window.boApi={bears:et,state:Te,cam:Gn,camera:yi,vec:cr.clone()},window.boReady=!0;
