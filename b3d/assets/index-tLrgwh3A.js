(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var er=1e3,So=1001,dl=1002,fl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,te=33779,ne=35840,P=35841,F=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,ct=2303,I=2400,lt=2401,ut=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,R(...e))}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function nn(e,t,n){return(1-n)*e+n*t}function rn(e){return 2**Math.floor(Math.log2(e))}function an(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sn.copy(this).projectOnVector(e),this.sub(sn)}reflect(e){return this.sub(sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new H,cn=new on,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new U,un=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function pn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hn,gn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hn===void 0&&(hn=vt(`canvas`)),hn.width=e.width,hn.height=e.height;let t=hn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pn(t[e]/255)*255):t[e]=pn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_n=0,vn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yn(r[t].image)):e.push(yn(r[t]))}else e=yn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var bn=0,xn=new H,Sn=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=So,i=So,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=tn(),this.name=``,this.source=new vn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xn).x}get height(){return this.source.getSize(xn).y}get depth(){return this.source.getSize(xn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x-=Math.floor(e.x);break;case So:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y-=Math.floor(e.y);break;case So:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=300,Sn.DEFAULT_ANISOTROPY=1;var Cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wn=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cn(0,0,e,t),this.scissorTest=!1,this.viewport=new Cn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Sn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tn=class extends wn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},En=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fl,this.minFilter=fl,this.wrapR=So,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fl,this.minFilter=fl,this.wrapR=So,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new H,rr=new tr,ir=new H(0,0,0),ar=new H(1,1,1),or=new H,sr=new H,cr=new H,lr=new tr,ur=new on,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new H,hr=new on,gr=new tr,_r=new H,vr=new H,yr=new H,br=new on,xr=new H(1,0,0),Sr=new H(0,1,0),Cr=new H(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},ei={type:`childremoved`,child:null},ti=!0,ni=!0,ri=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new dr,r=new on,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tr},normalMatrix:{value:new U}}),this.matrix=new tr,this.matrixWorld=new tr,this.matrixAutoUpdate=ti,this.matrixWorldAutoUpdate=ni,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni=e}};ri.DEFAULT_UP=new H(0,1,0);var ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ai={type:`move`},oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ai)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ci={h:0,s:0,l:0},li={h:0,s:0,l:0};function ui(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,fn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ui(i,r,e+1/3),this.g=ui(i,r,e),this.b=ui(i,r,e-1/3)}return fn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=si[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return fn.workingToColorSpace(di.copy(this),e),Math.round(B(di.r*255,0,255))*65536+Math.round(B(di.g*255,0,255))*256+Math.round(B(di.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fn.workingColorSpace){fn.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fn.workingColorSpace){return fn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=ft){fn.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(li),ci.s===0&&(ci.h=li.h),li.s===0&&(li.h=ci.h);let n=nn(ci.h,li.h,t),r=nn(ci.s,li.s,t),i=nn(ci.l,li.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new W;W.NAMES=si;var fi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pi=class extends ri{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new H,hi=new H,gi=new H,_i=new H,vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new Cn,Ti=new Cn,Ei=new Cn,ea=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),!ga(ha,aa,oa,sa,fa)))return!1;ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return ga(t,aa,oa,sa,fa)?(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ga(t,aa,oa,sa,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new H,new H,new H,new H,new H,new H,new H,new H],ra=new H,ia=new ta,aa=new H,oa=new H,sa=new H,ca=new H,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=[1,0,0,0,1,0,0,0,1];function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=new H,va=new V,ya=0,ba=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ya++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:an(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},xa=class extends ba{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sa=class extends ba{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ca=class extends ba{constructor(e,t,n){super(new Float32Array(e),t,n)}},wa=new ta,Ta=new H,Ea=new H,eo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ta,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Ea)),this.expandByPoint(Ta.copy(e.center).sub(Ea)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=0,no=new tr,ro=new ri,io=new H,ao=new ta,oo=new ta,so=new H,co=new H,lo=new H,uo=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sa:xa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return no.makeRotationFromQuaternion(e),this.applyMatrix4(no),this}rotateX(e){return no.makeRotationX(e),this.applyMatrix4(no),this}rotateY(e){return no.makeRotationY(e),this.applyMatrix4(no),this}rotateZ(e){return no.makeRotationZ(e),this.applyMatrix4(no),this}translate(e,t,n){return no.makeTranslation(e,t,n),this.applyMatrix4(no),this}scale(e,t,n){return no.makeScale(e,t,n),this.applyMatrix4(no),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ca(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,ao.min),lo.addVectors(this.boundingBox.max,ao.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ao.min),this.boundingBox.expandByPoint(ao.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ao.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(ao.min,oo.min),lo.addVectors(ao.max,oo.max),ao.expandByPoint(co),ao.expandByPoint(lo)):(ao.expandByPoint(oo.min),ao.expandByPoint(oo.max))}ao.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)so.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(so));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)so.fromBufferAttribute(a,t),o&&(io.fromBufferAttribute(e,t),so.add(io)),r=Math.max(r,n.distanceToSquared(so))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ba(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ba(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)so.fromBufferAttribute(e,t),so.normalize(),e.setXYZ(t,so.x,so.y,so.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ba(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=new H,po=new H,mo=new U,ho=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fo.subVectors(n,t).cross(po.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mo.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},go=0,_o=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ho().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vo=new H,yo=new H,bo=new H,xo=new H,t=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vo.copy(this.origin).addScaledVector(this.direction,t),vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(yo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),s=-xo.dot(bo),c=xo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vo.subVectors(e.center,this.origin);let n=vo.dot(this.direction),r=vo.dot(vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,oe=ee-te*M,se=ae*ie-oe*re,ce=P*oe-F*ae,le=re*F-ie*P;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=new tr,To=new t,Eo=new eo,es=new H,ts=new H,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new V,cs=new V,ls=new V,us=new Cn,ds=new Cn,fs=new H,ps=new H,ms=class extends ri{constructor(e=new uo,t=new Co){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ds.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(us.fromBufferAttribute(a[e],t),o?ds.addScaledVector(us,r):ds.addScaledVector(us.sub(n),r))}n.add(ds)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),To.copy(e.ray).recast(e.near),Eo.containsPoint(To.origin)===!1&&(To.intersectSphere(Eo,es)===null||To.origin.distanceToSquared(es)>(e.far-e.near)**2)||(wo.copy(i).invert(),To.copy(e.ray).applyMatrix4(wo),(n.boundingBox===null||To.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ts),e.getVertexAttribute(`position`,c,ns),e.getVertexAttribute(`position`,l,rs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ps.copy(s),ps.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ps);return c<n.near||c>n.far?null:{distance:c,point:ps.clone(),object:e}}(e,t,n,r,ts,ns,rs,fs);if(u){let t=new H;ea.getBarycoord(fs,ts,ns,rs,t),i&&(e.getVertexAttribute(`uv`,s,ss),e.getVertexAttribute(`uv`,c,cs),e.getVertexAttribute(`uv`,l,ls),u.uv=new V().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ss),e.getVertexAttribute(`uv1`,c,cs),e.getVertexAttribute(`uv1`,l,ls),u.uv1=new V().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),o&&(e.getVertexAttribute(`normal`,s,is),e.getVertexAttribute(`normal`,c,as),e.getVertexAttribute(`normal`,l,os),u.normal=new H().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ea.getNormal(ts,ns,rs,n.normal),u.face=n,u.barycoord=t}return u}var gs=class extends Sn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fl,l=fl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_s=class extends ba{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new tr,ys=new tr,bs=[],xs=new ta,Ss=new tr,Cs=new ms,ws=new eo,Ts=class extends ms{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ss)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),xs.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(xs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),ws.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vs),ys.multiplyMatrices(n,vs),Cs.matrixWorld=ys,Cs.raycast(e,bs);for(let e=0,n=bs.length;e<n;e++){let n=bs[e];n.instanceId=i,n.object=this,t.push(n)}bs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new eo,ec=new V(.5,.5),tc=new H,nc=class{constructor(e=new ho,t=new ho,n=new ho,r=new ho,i=new ho,a=new ho){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476+ec.distanceTo(e.center),Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new tr,ic=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nc),n[e].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ac=class extends _o{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new H,sc=new H,cc=new tr,lc=new t,uc=new eo,dc=new H,fc=new H,pc=class extends ri{constructor(e=new uo,t=new ac){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)oc.fromBufferAttribute(t,e-1),sc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=oc.distanceTo(sc);e.setAttribute(`lineDistance`,new Ca(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),uc.radius+=i,e.ray.intersectsSphere(uc)===!1)return;cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=mc(this,e,lc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=mc(this,e,lc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=mc(this,e,lc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=mc(this,e,lc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(oc.fromBufferAttribute(s,i),sc.fromBufferAttribute(s,a),n.distanceSqToSegment(oc,sc,dc,fc)>r)return;dc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:fc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hc=new H,gc=new H,_c=class extends pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hc.distanceTo(gc);e.setAttribute(`lineDistance`,new Ca(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vc=class extends _o{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yc=new tr,bc=new t,xc=new eo,Sc=new H,Cc=class extends ri{constructor(e=new uo,t=new vc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=i,e.ray.intersectsSphere(xc)===!1)return;yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sc.fromBufferAttribute(l,n),wc(Sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sc.fromBufferAttribute(l,a),wc(Sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wc(e,t,n,r,i,a,o){let s=bc.distanceSqToPoint(e);if(s<n){let n=new H;bc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tc=class extends Sn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends Sn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},el=class extends Sn{constructor(e,t,n=m,r,i,a,o=fl,s=fl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends el{constructor(e,t=m,n=301,r,i,a=fl,o=fl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ca(c,3)),this.setAttribute(`normal`,new Ca(l,3)),this.setAttribute(`uv`,new Ca(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},il=class e extends uo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ca(a,3)),this.setAttribute(`normal`,new Ca(o,3)),this.setAttribute(`uv`,new Ca(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},al=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ca(u,3)),this.setAttribute(`normal`,new Ca(d,3)),this.setAttribute(`uv`,new Ca(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends al{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class e extends uo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Ca(i,3)),this.setAttribute(`normal`,new Ca(i.slice(),3)),this.setAttribute(`uv`,new Ca(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cl=class e extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ll=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ul=class extends ll{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends ul{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var pl=new H,ml=new H,hl=new r,gl=new r,_l=new r,vl=class extends ll{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ml.subVectors(n[0],n[1]).add(n[0]),s=ml);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(pl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=pl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),hl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),gl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),_l.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(hl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),gl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),_l.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(hl.calc(o),gl.calc(o),_l.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function bl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function xl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Sl=class extends ll{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(xl(e,n.x,r.x,i.x,a.x),xl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends ll{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(xl(e,n.x,r.x,i.x,a.x),xl(e,n.y,r.y,i.y,a.y),xl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends ll{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends ll{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ll{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(bl(e,n.x,r.x,i.x),bl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends ll{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(bl(e,n.x,r.x,i.x),bl(e,n.y,r.y,i.y),bl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:vl,CubicBezierCurve:Sl,CubicBezierCurve3:Cl,EllipseCurve:ul,LineCurve:wl,LineCurve3:Tl,QuadraticBezierCurve:El,QuadraticBezierCurve3:eu,SplineCurve:class extends ll{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(yl(a,o.x,s.x,c.x,l.x),yl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}}});function nu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ru(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ru(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mu(o))}i.sort(uu);for(let e=0;e<i.length;e++)n=du(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return au(a,o,n,s,c,l,0),o}function ru(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Tu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Tu(i/r|0,e[i],e[i+1],a);return a&&yu(a,a.next)&&(Eu(a),a=a.next),a}function iu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yu(n,n.next)||vu(n.prev,n,n.next)===0)){if(Eu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function au(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=pu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?su(e,r,i,a):ou(e))t.push(c.i,e.i,l.i),Eu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cu(iu(e),t),au(e,t,n,r,i,a,2)):o===2&&lu(e,t,n,r,i,a):au(iu(e),t,n,r,i,a,1);break}}}function ou(e){let t=e.prev,n=e.next;if(vu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&gu(r,o,i,s,a,c,p.x,p.y)&&vu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function su(e,t,n,r){let i=e.prev,a=e.next;if(vu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=pu(f,p,t,n,r),_=pu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gu(o,l,s,u,c,d,v.x,v.y)&&vu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gu(o,l,s,u,c,d,y.x,y.y)&&vu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gu(o,l,s,u,c,d,v.x,v.y)&&vu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gu(o,l,s,u,c,d,y.x,y.y)&&vu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yu(r,i)&&bu(r,n,n.next,i)&&Cu(r,i)&&Cu(i,r)&&(t.push(r.i,n.i,i.i),Eu(n),Eu(n.next),n=e=i),n=n.next}while(n!==e);return iu(n)}function lu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_u(o,e)){let s=wu(o,e);o=iu(o,o.next),s=iu(s,s.next),au(o,t,n,r,i,a,0),au(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function uu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function du(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yu(e,n))return n;do{if(yu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=wu(n,e);return iu(r,r.next),iu(n,n.next)}function fu(e,t){return vu(e.prev,e,t.prev)<0&&vu(t.next,e,e.next)<0}function pu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hu(e,t,n,r,i,a,o,s)}function _u(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Cu(e,t)&&Cu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(vu(e.prev,e,t.prev)||vu(e,t.prev,t))||yu(e,t)&&vu(e.prev,e,e.next)>0&&vu(t.prev,t,t.next)>0)}function vu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yu(e,t){return e.x===t.x&&e.y===t.y}function bu(e,t,n,r){let i=Su(vu(e,t,n)),a=Su(vu(e,t,r)),o=Su(vu(n,r,e)),s=Su(vu(n,r,t));return!!(i!==a&&o!==s||i===0&&xu(e,n,t)||a===0&&xu(e,r,t)||o===0&&xu(n,e,r)||s===0&&xu(n,t,r))}function xu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Su(e){return e>0?1:e<0?-1:0}function Cu(e,t){return vu(e.prev,e,e.next)<0?vu(e,t,e.next)>=0&&vu(e,e.prev,t)>=0:vu(e,t,e.prev)<0||vu(e,e.next,t)<0}function wu(e,t){let n=ed(e.i,e.x,e.y),r=ed(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Tu(e,t,n,r){let i=ed(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Eu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ed(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var td=class{static triangulate(e,t,n=2){return nu(e,t,n)}},nd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rd(e),id(n,e);let a=e.length;t.forEach(rd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,id(n,t[e]);let o=td.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function id(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ad=class e extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},od=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sd=class e extends uo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Ca(s,3)),this.setAttribute(`normal`,new Ca(c,3)),this.setAttribute(`uv`,new Ca(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cd=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ld=class e extends uo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Ca(c,3)),this.setAttribute(`normal`,new Ca(l,3)),this.setAttribute(`uv`,new Ca(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ud=class e extends uo{constructor(e=new eu(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Ca(u,3)),this.setAttribute(`normal`,new Ca(d,3)),this.setAttribute(`uv`,new Ca(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pd(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fd(e){let t={};for(let n=0;n<e.length;n++){let r=dd(e[n]);for(let e in r)t[e]=r[e]}return t}function pd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function md(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fn.workingColorSpace}var hd={clone:dd,merge:fd},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vd=class extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yd=class extends vd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bd=class extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xd=class extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sd=class extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Td=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ed=class extends Td{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ef=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nf=class extends Td{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=of(n,t,g,y,r);i[p]=rf(x,o,_,b,m)}return i}};function rf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function af(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function of(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=af(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cd(t,this.TimeBufferType),this.values=Cd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cd(e.times,Array),values:Cd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wd(e.settings)&&(n.settings={inTangents:Cd(e.settings.inTangents,Array),outTangents:Cd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wd(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wd(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sf.prototype.ValueTypeName=``,sf.prototype.TimeBufferType=Float32Array,sf.prototype.ValueBufferType=Float32Array,sf.prototype.DefaultInterpolation=ot;var uf=class extends sf{constructor(e,t,n){super(e,t,n)}};uf.prototype.ValueTypeName=`bool`,uf.prototype.ValueBufferType=Array,uf.prototype.DefaultInterpolation=at,uf.prototype.InterpolantFactoryMethodLinear=void 0,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`color`;var ff=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`number`;var pf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)on.slerpFlat(i,0,a,c-o,a,c,s);return i}},mf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}};mf.prototype.ValueTypeName=`quaternion`,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends sf{constructor(e,t,n){super(e,t,n)}};hf.prototype.ValueTypeName=`string`,hf.prototype.ValueBufferType=Array,hf.prototype.DefaultInterpolation=at,hf.prototype.InterpolantFactoryMethodLinear=void 0,hf.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName=`vector`;var _f=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vf=class extends _f{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yf=new tr,bf=new H,xf=new H,Sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cf=new H,wf=new on,Tf=new H,Ef=class extends ri{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tr,this.projectionMatrix=new tr,this.projectionMatrixInverse=new tr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cf,wf,Tf),Tf.x===1&&Tf.y===1&&Tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cf,wf,Tf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cf,wf,Tf),Tf.x===1&&Tf.y===1&&Tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cf,wf,Tf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ep=new H,tp=new V,np=new V,rp=class extends Ef{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ep.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ep.x,ep.y).multiplyScalar(-e/ep.z),ep.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ep.x,ep.y).multiplyScalar(-e/ep.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ip=class extends Ef{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ap=class extends Sf{constructor(){super(new ip(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},op=class extends _f{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new ap}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sp=-90,cp=1,lp=class extends ri{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rp(sp,cp,e,t);r.layers=this.layers,this.add(r);let i=new rp(sp,cp,e,t);i.layers=this.layers,this.add(i);let a=new rp(sp,cp,e,t);a.layers=this.layers,this.add(a);let o=new rp(sp,cp,e,t);o.layers=this.layers,this.add(o);let s=new rp(sp,cp,e,t);s.layers=this.layers,this.add(s);let c=new rp(sp,cp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},up=class extends rp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dp=RegExp(`[\\[\\]\\.:\\/]`,`g`),fp=`[^\\[\\]\\.:\\/]`,pp=`((?:WC+[\\/:])*)`.replace(`WC`,fp),mp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fp),hp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fp),gp=RegExp(`^`+pp+`([^\\[\\]:\\/]+)?`+mp+hp+`$`),_p=[`material`,`materials`,`bones`,`map`],vp=[`__proto__`,`constructor`,`prototype`],yp=class{constructor(e,t,n){let r=n||bp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dp,``)}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_p.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vp.includes(r)||vp.includes(n.objectIndex)||vp.includes(i)||vp.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function xp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case re:return Math.max(e,16)*Math.max(t,8)/4;case ne:case F:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}bp.Composite=yp,bp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bp.prototype.GetterByBindingType=[bp.prototype._getValue_direct,bp.prototype._getValue_array,bp.prototype._getValue_arrayElement,bp.prototype._getValue_toArray],bp.prototype.SetterByBindingTypeAndVersioning=[[bp.prototype._setValue_direct,bp.prototype._setValue_direct_setNeedsUpdate,bp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_array,bp.prototype._setValue_array_setNeedsUpdate,bp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_arrayElement,bp.prototype._setValue_arrayElement_setNeedsUpdate,bp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_fromArray,bp.prototype._setValue_fromArray_setNeedsUpdate,bp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var wp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
}`},Tp=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rl(5,5,5),i=new vd({name:`CubemapFromEquirect`,uniforms:dd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ms(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new lp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ep=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lp(1,10,null),this._boxMesh=new ms(new rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function em(e,t,n){return new Tp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function tm(e,t,n){return new vd({name:e,uniforms:t,vertexShader:wp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function nm(e){return tm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rm(e){return tm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var im=256,am=256,om=512,sm=class{constructor(e){this._cubeMapGenerator=new Ep(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(rn(6/i),16),im),s=Math.min(2*a,am),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=em(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rn(n),am),om);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=em(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},cm={basic:{uniforms:fd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:wp.meshbasic_vert,fragmentShader:wp.meshbasic_frag},lambert:{uniforms:fd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:wp.meshlambert_vert,fragmentShader:wp.meshlambert_frag},phong:{uniforms:fd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wp.meshphong_vert,fragmentShader:wp.meshphong_frag},standard:{uniforms:fd([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wp.meshphysical_vert,fragmentShader:wp.meshphysical_frag},toon:{uniforms:fd([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:wp.meshtoon_vert,fragmentShader:wp.meshtoon_frag},matcap:{uniforms:fd([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:wp.meshmatcap_vert,fragmentShader:wp.meshmatcap_frag},points:{uniforms:fd([G.points,G.fog]),vertexShader:wp.points_vert,fragmentShader:wp.points_frag},dashed:{uniforms:fd([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wp.linedashed_vert,fragmentShader:wp.linedashed_frag},depth:{uniforms:fd([G.common,G.displacementmap]),vertexShader:wp.depth_vert,fragmentShader:wp.depth_frag},normal:{uniforms:fd([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:wp.meshnormal_vert,fragmentShader:wp.meshnormal_frag},sprite:{uniforms:fd([G.sprite,G.fog]),vertexShader:wp.sprite_vert,fragmentShader:wp.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wp.background_vert,fragmentShader:wp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:wp.backgroundCube_vert,fragmentShader:wp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wp.cube_vert,fragmentShader:wp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wp.equirect_vert,fragmentShader:wp.equirect_frag},distance:{uniforms:fd([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wp.distance_vert,fragmentShader:wp.distance_frag},shadow:{uniforms:fd([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:wp.shadow_vert,fragmentShader:wp.shadow_frag}};cm.physical={uniforms:fd([cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:wp.meshphysical_vert,fragmentShader:wp.meshphysical_frag};var lm={r:0,b:0,g:0},um=new tr,dm=new U;dm.set(-1,0,0,0,1,0,0,0,1);function fm(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new sm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(lm,md(e)),n.buffers.color.setClear(lm.r,lm.g,lm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ms(new rl(1,1,1),new vd({name:`BackgroundCubeMaterial`,uniforms:dd(cm.backgroundCube.uniforms),vertexShader:cm.backgroundCube.vertexShader,fragmentShader:cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dm),l.material.toneMapped=fn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ms(new od(2,2),new vd({name:`BackgroundMaterial`,uniforms:dd(cm.background.uniforms),vertexShader:cm.background.vertexShader,fragmentShader:cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ho,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _m=256,vm=3,ym=20,bm=256,xm=16,Sm=3,Cm=new H,wm=new W,Tm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ep(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wm));let h=new lp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_m,rn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_m:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=em(e,!1,!1),n=Math.log2(e)-vm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=em(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`),this._integrationMaterial=tm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Em(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Tm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Tm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Tp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function eh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function th(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sa:xa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function ih(e,t,n){let r=new WeakMap,i=new Cn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new En(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ah(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var oh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sh(e,t,n,r,i,a){let o=new Tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uo;u.setAttribute(`position`,new Ca([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ca([0,2,0,0,2,0],2));let d=new yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ms(u,d),p=new ip(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new el(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=oh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ch=new Sn,lh=new el(1,1),uh=new tl(1),dh=new En,fh=new e,ph=new Tc,mh=[],hh=[],gh=new Float32Array(16),_h=new Float32Array(9),vh=new Float32Array(4);function yh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mh[i];if(a===void 0&&(a=new Float32Array(i),mh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sh(e,t){let n=hh[t];n===void 0&&(n=new Int32Array(t),hh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2fv(this.addr,t),xh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bh(n,t))return;e.uniform3fv(this.addr,t),xh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4fv(this.addr,t),xh(n,t)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;vh.set(r),e.uniformMatrix2fv(this.addr,!1,vh),xh(n,r)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;_h.set(r),e.uniformMatrix3fv(this.addr,!1,_h),xh(n,r)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;gh.set(r),e.uniformMatrix4fv(this.addr,!1,gh),xh(n,r)}}function rg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2iv(this.addr,t),xh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3iv(this.addr,t),xh(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4iv(this.addr,t),xh(n,t)}}function sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2uiv(this.addr,t),xh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3uiv(this.addr,t),xh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4uiv(this.addr,t),xh(n,t)}}function dg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch,n.setTexture2D(t||a,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fh,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph,n.setTextureCube(t||a,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dh,i)}function gg(e,t){e.uniform1fv(this.addr,t)}function _g(e,t){let n=yh(t,this.size,2);e.uniform2fv(this.addr,n)}function vg(e,t){let n=yh(t,this.size,3);e.uniform3fv(this.addr,n)}function yg(e,t){let n=yh(t,this.size,4);e.uniform4fv(this.addr,n)}function bg(e,t){let n=yh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xg(e,t){let n=yh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sg(e,t){let n=yh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cg(e,t){e.uniform1iv(this.addr,t)}function wg(e,t){e.uniform2iv(this.addr,t)}function Tg(e,t){e.uniform3iv(this.addr,t)}function Eg(e,t){e.uniform4iv(this.addr,t)}function e_(e,t){e.uniform1uiv(this.addr,t)}function t_(e,t){e.uniform2uiv(this.addr,t)}function n_(e,t){e.uniform3uiv(this.addr,t)}function r_(e,t){e.uniform4uiv(this.addr,t)}function i_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fh,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dh,a[e])}var c_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}(t.type)}},l_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gg;case 35664:return _g;case 35665:return vg;case 35666:return yg;case 35674:return bg;case 35675:return xg;case 35676:return Sg;case 5124:case 35670:return Cg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return s_}}(t.type)}},u_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},d_=/(\w+)(\])?(\[|\.)?/g;function f_(e,t){e.seq.push(t),e.map[t.id]=t}function p_(e,t,n){let r=e.name,i=r.length;for(d_.lastIndex=0;;){let a=d_.exec(r),o=d_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){f_(n,l===void 0?new c_(s,e,t):new l_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new u_(s),f_(n,e)),n=e}}}var m_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);p_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function h_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var g_=37297,__=0,v_=new U;function y_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var b_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x_=new H;function S_(e){return e!==``}function C_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function E_(e){return e.replace(T_,e1)}function e1(e,t){let n=wp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return E_(n)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n1(e){return e.replace(t1,r1)}function r1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i1(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var a1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o1={302:`ENVMAP_MODE_REFRACTION`},s1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S_).join(`
`)).length>0&&(g+=`
`)):(h=[i1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S_).join(`
`),g=[i1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b_[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wp.colorspace_pars_fragment,function(e,t){let n=function(e){fn._getMatrix(v_,fn.workingColorSpace,e);let t=`mat3( ${v_.elements.map(e=>e.toFixed(4))} )`;switch(fn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fn.getLuminanceCoefficients(x_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x_.x.toFixed(4)}, ${x_.y.toFixed(4)}, ${x_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S_).join(`
`)),o=E_(o),o=C_(o,n),o=w_(o,n),s=E_(s),s=C_(s,n),s=w_(s,n),o=n1(o),s=n1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=h_(i,i.VERTEX_SHADER,v),x=h_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y_(i,b,`vertex`),n=y_(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new m_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,g_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l1=0,u1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d1(e),t.set(e,n)),n}},d1=class{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}};function f1(e,t,n,r,i,a){let o=new fr,s=new u1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?dt.length-1:null,envMapSize:F?dt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&fn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&fn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cm[t];n=hd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m1),r.length>1&&r.sort(t||h1),i.length>1&&i.sort(t||h1)}}}function _1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g1,e.set(t,[i])):n>=r.length?(i=new g1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var y1=0;function b1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function x1(e){let t=new v1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new tr,o=new tr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(b1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=y1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function S1(e){let t=new x1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function C1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new S1(e),t.set(n,[a])):r>=i.length?(a=new S1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,E1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],e0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],t0=new tr,n0=new H,r0=new H;function i0(e,t,n){let r=new nc,i=new V,a=new V,s=new Cn,c=new xd,l=new Sd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new vd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new uo;v.setAttribute(`position`,new ba(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ms(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Tn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new el(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=fl,f.map.depthTexture.magFilter=fl}else u.isPointLight?(f.map=new Tp(i.x),f.map.depthTexture=new tl(i.x,m)):(f.map=new Tn(i.x,i.y),f.map.depthTexture=new el(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=fl,f.map.depthTexture.magFilter=fl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),n0.setFromMatrixPosition(u.matrixWorld),e.position.copy(n0),r0.copy(e.position),r0.add(E1[t]),e.up.copy(e0[t]),e.lookAt(r0),e.updateMatrixWorld(),n.makeTranslation(-n0.x,-n0.y,-n0.z),t0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(t0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new Tn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a0(e,t){let n=new function(){let t=!1,n=new Cn,r=null,i=new Cn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new Cn().fromArray(te),F=new Cn().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new V,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):vt(`canvas`)}function C(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:fn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){te(e.target)}function N(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ne(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[er]:e.REPEAT,[So]:e.CLAMP_TO_EDGE,[dl]:e.MIRRORED_REPEAT},oe={[fl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=fl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:fl),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=ye(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=xp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=xp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(l.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}y.clear(),g.clear()}}function s0(e,t){return{convert:function(n,r=``){let i,a=fn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`,u0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vd({vertexShader:c0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ms(new od(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d0=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new u0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,j=new rp;j.viewport=new Cn;let ee=new rp;ee.viewport=new Cn;let M=[j,ee],N=new up,te=null,ne=null;function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new el(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new Sp;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new rp,o.layers.enable(n),o.viewport=new Cn,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},f0=new tr,p0=new U;p0.set(-1,0,0,0,1,0,0,0,1);function m0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(f0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(p0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,md(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function h0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var g0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_0=null,v0=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ft;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new Cn,me=new Cn,he=null,ge=new W(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Cn(0,0,ve,ye),we=new Cn(0,0,ve,ye),Te=!1,Ee=new nc,et=new ic,tt=!1,nt=!1,rt=new tr,it=new H,at=new Cn,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,pt,mt,ht,gt,yt,xt,St,Ct,wt,Tt,Et,en,tn,B,nn,rn,an,V,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){ut=new eh(I),ut.init(),V=new s0(I,ut),dt=new hm(I,ut,e,V),L=new a0(I,ut),dt.reversedDepthBuffer&&b&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),pt=new rh(I),mt=new p1,ht=new o0(I,ut,L,mt,dt,V,pt),gt=new Em(F),yt=new Cp(I),on=new pm(I,yt),xt=new th(I,yt,pt,on),St=new ah(I,xt,yt,on,pt),nn=new ih(I,dt,ht),en=new gm(mt),Ct=new f1(F,gt,ut,dt,on,en),wt=new m0(F,mt),Tt=new _1,Et=new C1(ut),B=new fm(F,gt,L,St,S,u),tn=new i0(F,St,dt),sn=new h0(I,pt,dt,L),rn=new mm(I,ut,pt),an=new nh(I,ut,pt),pt.programs=Ct.programs,F.capabilities=dt,F.extensions=ut,F.properties=mt,F.renderLists=Tt,F.shadowMap=tn,F.state=L,F.info=pt}C!==1009&&(P=new sh(C,t.width,t.height,s,r,i));let U=new d0(F,I);function ln(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),re=!0}function un(){bt(`WebGLRenderer: Context Restored.`),re=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;cn(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function mn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=U,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){U.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=B.getClearColor(),r=B.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),B.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),St.dispose(),xt.dispose(),on.dispose(),sn.dispose(),Ct.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,gn),U.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:fn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=N.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):er(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ht),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&nn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(_0===null&&(_0=new gs(g0,16,16,k,g),_0.name=`DFG_LUT`,_0.minFilter=o,_0.magFilter=o,_0.wrapS=So,_0.wrapT=So,_0.generateMipmaps=!1,_0.needsUpdate=!0),_0)),E){if(O.setValue(I,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,be,ye,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}m_.upload(I,nr(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(m_.upload(I,nr(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let _,v=rn;if(l!==null&&(_=yt.get(l),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),N=Et.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),ie!==null&&ie.updateLights(N.state.lightsArray),nt=this.localClippingEnabled,(tt=en.init(this.clippingPlanes,nt))===!0&&en.setGlobalState(this.clippingPlanes,t),ie!==null&&tn.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),N=ne.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new Sp;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=St.update(e),a=e.material;a.visible&&M.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,at.z,s,t)}}else a.visible&&M.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),tt===!0&&en.setGlobalState(F.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new Tn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&B.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),tt===!0&&en.setGlobalState(F.clippingPlanes,r),Sn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),F.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=mt.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Ct.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,F),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=m_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,U.setAnimationLoop(e),e===null?vn.stop():vn.start()},U.addEventListener(`sessionstart`,gn),U.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=U.enabled===!0&&U.isPresenting===!0,r=P!==null&&(ue===null||n)&&P.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),N=Et.get(e,ne.length),N.init(t),N.state.textureUnits=ht.getTextureUnits(),ne.push(N),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,_t,t.reversedDepth),nt=this.localClippingEnabled,tt=en.init(this.clippingPlanes,nt),M=Tt.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,F.sortObjects)}yn(e,t,0,F.sortObjects),M.finish(),ie!==null&&ie.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(xe,Se),(st=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1)&&B.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&en.beginShadows();let i=N.state.shadowsArray;if(tn.render(i,e,t),tt===!0&&en.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);st&&B.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(M,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),st&&B.render(e),bn(M,e,t)}ue!==null&&le===0&&(ht.updateMultisampleRenderTarget(ue),ht.updateRenderTargetMipmap(ue)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),de=-1,fe=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],ht.setTextureUnits(N.state.textureUnits),tt===!0&&en.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,V.convert(c),V.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,V.convert(u),V.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=V.convert(t.format),_=V.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=fn._getUnpackColorSpace()}},y0=9.81,b0=1.2,x0=e=>b0*Math.exp(-Math.max(0,e)/8500),K=(e,t,n)=>e<t?t:e>n?n:e,q=(e,t,n)=>e+(t-e)*n,J=(e,t,n)=>{let r=K((n-e)/(t-e),0,1);return r*r*(3-2*r)};function S0(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t<=r){let[a,o]=e[n-1];return o+(i-o)*(t-a)/(r-a)}}return e[e.length-1][1]}var C0=[[0,0,2],[0,-160,2],[0,-320,4],[30,-450,7],[130,-520,11],[250,-500,15],[330,-420,18],[430,-400,21],[510,-460,24],[600,-540,27],[700,-520,28],[730,-420,25],[680,-330,20],[560,-290,15],[505,-245,13],[500,-195,12],[545,-155,11],[640,-110,10],[720,-20,11],[690,90,13],[570,120,12],[450,60,8],[340,60,5],[270,150,3],[170,230,1],[60,210,1],[0,120,1.5]],w0=2.4,T0=24,E0=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),ev=function(){let e=C0.length,t=[];for(let n=0;n<e;n++){let[r,i,a,o]=[-1,0,1,2].map(t=>C0[(n+t+e)%e]);for(let e=0;e<60;e++)t.push([0,1,2].map(t=>E0(r[t],i[t],a[t],o[t],e/60)))}let n=[0];for(let e=1;e<=t.length;e++){let r=t[e%t.length],i=t[e-1];n.push(n[e-1]+Math.hypot(r[0]-i[0],r[1]-i[1]))}let r=n[t.length],i=Math.round(r/2),a=r/i,o=[],s=0;for(let e=0;e<i;e++){let r=e*a;for(;n[s+1]<r;)s++;let i=(r-n[s])/(n[s+1]-n[s]),c=t[s],l=t[(s+1)%t.length];o.push({x:q(c[0],l[0],i),z:q(c[1],l[1],i),y:q(c[2],l[2],i),tx:0,tz:0,courbure:0,devers:0,s:r})}let c=e=>o[(e+i)%i];o.forEach((e,t)=>{let n=c(t+1).x-c(t-1).x,r=c(t+1).z-c(t-1).z,i=Math.hypot(n,r);e.tx=n/i,e.tz=r/i}),o.forEach((e,t)=>{e.courbure=(c(t-2).tx*c(t+2).tz-c(t-2).tz*c(t+2).tx)/(4*a)});let l=o.map(e=>K(-e.courbure*3.2,-.07,.07));return o.forEach((e,t)=>{let n=0;for(let e=-12;e<=12;e++)n+=l[(t+e+i)%i];e.devers=n/25}),o}(),tv=ev.length*(ev[1].s-ev[0].s),nv=ev[1].s,rv=new Map;ev.forEach((e,t)=>{let n=`${Math.floor(e.x/T0)},${Math.floor(e.z/T0)}`,r=rv.get(n);r?r.push(t):rv.set(n,[t])});function iv(e,t){let n=Math.floor(e/T0),r=Math.floor(t/T0),i=-1,a=1/0;for(let o=n-2;o<=n+2;o++)for(let n=r-2;n<=r+2;n++){let r=rv.get(`${o},${n}`);if(r)for(let n of r){let r=(ev[n].x-e)**2+(ev[n].z-t)**2;r<a&&(a=r,i=n)}}if(i<0)return null;let o=ev.length,s=ev[i],c=(e-s.x)*s.tx+(t-s.z)*s.tz,l=i;c<0&&(l=(i-1+o)%o,s=ev[l]);let u=ev[(l+1)%o],d=u.x-s.x,f=u.z-s.z,p=d*d+f*f,m=K(((e-s.x)*d+(t-s.z)*f)/p,0,1),h=q(s.tx,u.tx,m),g=q(s.tz,u.tz,m),_=Math.hypot(h,g),v=e-(s.x+d*m),y=t-(s.z+f*m),b=(v*-g+y*h)/_;return{s:s.s+m*nv,d:b,y:q(s.y,u.y,m),devers:q(s.devers,u.devers,m),index:l}}var av=(e,t)=>12+9*Math.sin(e*.0065+1.3)*Math.cos(t*.0057)+4*Math.sin(e*.017+t*.013)+60*J(180,900,Math.hypot(e-360,t+170)-380),ov={id:`piste-paddock`,nom:`Station du Paddock`,x:-12.5,z:-28,cap:0,marque:`Relais Piste`,prixEssence:1.89},sv={id:`garage-paddock`,nom:`Atelier du Paddock`,x:13.5,z:-28,cap:0,specialite:`Circuit & Prépa`},cv=[{id:`rel-paddock`,nom:`Dépôt Paddock`,zone:`Paddock`,x:7.2,z:-60,cap:0,difficulte:1},{id:`rel-nord`,nom:`Relais Nord`,zone:`Virage Nord`,x:332,z:-412,cap:1,difficulte:1.1},{id:`rel-sud`,nom:`Relais Sud`,zone:`Épingle Sud`,x:265,z:142,cap:2.3,difficulte:1.1}],lv={xMin:-18.5,xMax:-4.5,zMin:-48,zMax:-8},uv={xMin:4.5,xMax:19.5,zMin:-48,zMax:-8};function dv(e,t,n=iv(e,t)){if(!n)return av(e,t);let r=Math.abs(n.d),i=n.y+n.devers*K(n.d,-6,6),a=r<=6?i:q(i,av(e,t),J(6,46,r));if(e>=lv.xMin-8&&e<=lv.xMax&&t>=lv.zMin-8&&t<=lv.zMax+8){let n=J(lv.xMin-8,lv.xMin,e),r=Math.min(J(lv.zMin-8,lv.zMin,t),1-J(lv.zMax,lv.zMax+8,t));a=q(a,2,n*r)}if(e>=uv.xMin&&e<=uv.xMax+8&&t>=uv.zMin-8&&t<=uv.zMax+8){let n=1-J(uv.xMax,uv.xMax+8,e),r=Math.min(J(uv.zMin-8,uv.zMin,t),1-J(uv.zMax,uv.zMax+8,t));a=q(a,2,n*r)}return a}var fv=!1,pv=e=>{fv=e};function mv(e,t){let n=iv(e,t),r=n?Math.abs(n.d):99,i=dv(e,t,n);if(r<4.5){let e=.0012*Math.sin(n.s*3.1+n.d)+.0025*Math.sin(n.s*.9),t=r>4.15&&r<4.3;return{hauteur:i+e,mu:(fv?.65:1)*(t?fv?.7:.9:1),roulement:.015}}return e>=lv.xMin&&e<=lv.xMax&&t>=lv.zMin&&t<=lv.zMax||e>=uv.xMin&&e<=uv.xMax&&t>=uv.zMin&&t<=uv.zMax?{hauteur:i,mu:fv?.65:1,roulement:.015}:r<5.4&&Math.abs(ev[n.index].courbure)>.006?{hauteur:i+.012+.01*Math.sin(n.s*5),mu:fv?.56:.9,roulement:.02}:r<6.9?{hauteur:i+.006*Math.sin(e*2.3)*Math.sin(t*2.1),mu:fv?.5:.74,roulement:.03}:{hauteur:i+.02*Math.sin(e*1.7)*Math.sin(t*1.9)-.02,mu:fv?.35:.52,roulement:.075}}var hv=e=>Math.atan2(ev[e].tx,-ev[e].tz);function gv(e,t){let n=ev.length,r=(e%tv+tv)%tv/nv,i=Math.floor(r)%n,a=r-Math.floor(r),o=ev[i],s=ev[(i+1)%n],c=q(o.tx,s.tx,a),l=q(o.tz,s.tz,a);return{x:q(o.x,s.x,a)-l*t,z:q(o.z,s.z,a)+c*t,cap:Math.atan2(c,-l),courbure:q(o.courbure,s.courbure,a)}}var _v={moto:[`poursuite`,`proche`,`casque`,`guidon`],voiture:[`poursuite`,`proche`,`intérieure`,`capot`]},vv=class{cam=new rp(60,16/9,.12,7e3);vue=0;cap=0;y=0;recul=0;roulis=0;neuf=!0;secousse=0;suivante(e){return this.vue=(this.vue+1)%4,this.neuf=!0,_v[e][this.vue]}recaler(){this.neuf=!0}secouer(e){this.secousse=Math.max(this.secousse,K(e/16,.08,.95))}get interieure(){return this.vue>=2}suivre(e,t,n,r=dv){let i=e.genre===`voiture`,a=this.cam,o=e.vitesse,s=innerWidth/innerHeight;Math.abs(a.aspect-s)>.001&&(a.aspect=s);let c=e=>this.neuf?1:1-Math.exp(-e*n),l=o>3?Math.atan2(e.v,Math.max(3,Math.abs(e.u))):0,u=e.cap+(e.u<-1.5?0:K(l,-.6,.6))*+!e.chute+K(e.lacet*.22,-.3,.3)-this.cap;u=Math.atan2(Math.sin(u),Math.cos(u)),this.cap+=u*c(5.5),this.recul+=(K(e.accelLong,-9,9)-this.recul)*c(3),this.roulis+=(e.roulis-this.roulis)*c(9);let d=e.y-e.fiche.cgHauteur;if(this.y+=(d-this.y)*c(12),this.interieure){let n=this.vue===2,r=i?new H(n?-.36:0,n?1.1:1.12,n?.3:-.55):new H(0,n?1.55:1.24,n?.1:-.02);t.localToWorld(r),a.position.copy(r);let s=i?1:n?.45:.85,c=e.roulis*s;a.up.set(0,1,0),a.rotation.order=`YXZ`,a.rotation.set(e.tangage*(n?.6:1)-(i?.07:n?.24:.11),-(e.cap+K(e.lacet*(n?i?.2:.32:0),-.45,.45)),-c),a.fov=68+o*.16}else{let t=this.vue===1,n=(t?2.7:4.1)+(i?1.7:0)+this.recul*.045+o*.008,s=(t?1.25:1.85)+(i?.2:0),c=Math.sin(this.cap),l=Math.cos(this.cap),u=e.x-c*n,d=e.z+l*n;a.position.set(u,Math.max(this.y+s,r(u,d)+.5),d),a.up.set(l*Math.sin(this.roulis*.12),1,c*Math.sin(this.roulis*.12)).normalize(),a.lookAt(e.x+c*5,this.y+(t?.95:1),e.z-l*5),a.fov=58+o*.22}if(this.neuf=!1,this.secousse>.005){let e=this.secousse*.24;a.position.x+=(Math.random()-.5)*e,a.position.y+=(Math.random()-.5)*e,a.position.z+=(Math.random()-.5)*e,this.secousse*=Math.exp(-9*n)}else this.secousse=0;a.updateProjectionMatrix(),a.updateMatrixWorld()}},yv=`balade3d.mondes.v1`,bv=20,xv=40,Sv=new Set([`azur`,`cretes`,`sauvage`]);function Cv(){try{if(typeof localStorage<`u`)return localStorage}catch{}return null}var wv=class{storage;cle;etat={mondes:[],pile:[],index:-1};constructor(e=Cv(),t=yv){this.storage=e,this.cle=t,this.charger()}charger(){if(this.storage)try{let e=this.storage.getItem(this.cle);if(!e)return;let t=JSON.parse(e);Array.isArray(t.mondes)&&(this.etat.mondes=t.mondes.filter(e=>e&&typeof e.id==`string`&&Number.isFinite(e.graine))),Array.isArray(t.pile)&&(this.etat.pile=t.pile.filter(e=>typeof e==`string`)),typeof t.index==`number`&&Number.isFinite(t.index)&&(this.etat.index=Math.max(-1,Math.min(this.etat.pile.length-1,Math.floor(t.index))))}catch{}}sauver(){if(this.storage)try{this.storage.setItem(this.cle,JSON.stringify(this.etat))}catch{}}purgerSiBesoin(){if(this.etat.mondes.length<=bv)return;let e=[...this.etat.mondes].sort((e,t)=>e.dernierAcces-t.dernierAcces);for(let t of e){if(this.etat.mondes.length<=bv)break;t.favori||Sv.has(t.id)||(this.etat.mondes=this.etat.mondes.filter(e=>e.id!==t.id))}}parId(e){return this.etat.mondes.find(t=>t.id===e)??null}parGraine(e){return this.etat.mondes.find(t=>t.graine===e)??null}enregistrer(e,t=!1){let n=Date.now(),r=this.parGraine(e.graine);return r?(r.id=e.id,r.nom=e.nom,r.longueurKm=e.longueurKm,r.nbRoutes=e.nbRoutes,r.nbCarrefours=e.nbCarrefours,r.dernierAcces=n,e.dernierePos&&(r.dernierePos=e.dernierePos)):(r={...e,creeLe:n,dernierAcces:n},this.etat.mondes.push(r),this.purgerSiBesoin()),t||this.etat.pile[this.etat.index]!==r.id&&(this.etat.index<this.etat.pile.length-1&&(this.etat.pile=this.etat.pile.slice(0,this.etat.index+1)),this.etat.pile.push(r.id),this.etat.pile.length>xv&&this.etat.pile.shift(),this.etat.index=this.etat.pile.length-1),this.sauver(),r}sauverPosition(e,t){let n=this.parId(e);n&&(n.dernierePos={x:t.x,z:t.z,cap:t.cap,zone:t.zone},n.dernierAcces=Date.now(),this.sauver())}peutPrecedent(){return this.etat.index>0}peutSuivant(){return this.etat.index>=0&&this.etat.index<this.etat.pile.length-1}precedent(){if(!this.peutPrecedent())return null;this.etat.index--;let e=this.parId(this.etat.pile[this.etat.index]);return this.sauver(),e}suivant(){if(!this.peutSuivant())return null;this.etat.index++;let e=this.parId(this.etat.pile[this.etat.index]);return this.sauver(),e}basculerFavori(e){let t=this.parId(e);t&&(t.favori=!t.favori,this.sauver())}supprimer(e){this.etat.mondes=this.etat.mondes.filter(t=>t.id!==e);let t=this.etat.pile.filter(t=>t!==e);this.etat.pile=t,this.etat.index>=t.length&&(this.etat.index=t.length-1),this.sauver()}liste(){return[...this.etat.mondes].sort((e,t)=>!!e.favori==!!t.favori?t.dernierAcces-e.dernierAcces:e.favori?-1:1)}dernier(){if(this.etat.index>=0&&this.etat.index<this.etat.pile.length){let e=this.parId(this.etat.pile[this.etat.index]);if(e)return e}return this.liste()[0]??null}},Tv=e=>{let t=Math.sin(e.cap),n=Math.cos(e.cap);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([r,i])=>[e.x+t*r*e.dL+n*i*e.dl,e.z-n*r*e.dL+t*i*e.dl])},Ev=(e,t,n)=>{let r=Math.sin(e.cap),i=Math.cos(e.cap),a=t-e.x,o=n-e.z;return Math.abs(a*r-o*i)<=e.dL+.02&&Math.abs(a*i+o*r)<=e.dl+.02};function ey(e,t,n,r,i,a,o,s){let c=n-e,l=r-t,u=o-i,d=s-a,f=c*d-l*u;if(Math.abs(f)<1e-9)return null;let p=i-e,m=a-t,h=(p*d-m*u)/f,g=(p*l-m*c)/f;return h>=0&&h<=1&&g>=0&&g<=1?[e+h*c,t+h*l]:null}function ty(e,t){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(e.dl,e.dL)+Math.hypot(t.dl,t.dL);if(n*n+r*r>i*i)return null;let a=1/0,o=0,s=0;for(let i of[e.cap,e.cap+Math.PI/2,t.cap,t.cap+Math.PI/2]){let c=Math.sin(i),l=-Math.cos(i),u=e=>e.dL*Math.abs(Math.sin(e.cap)*c-Math.cos(e.cap)*l)+e.dl*Math.abs(Math.cos(e.cap)*c+Math.sin(e.cap)*l),d=n*c+r*l,f=u(e)+u(t)-Math.abs(d);if(f<=0)return null;if(f<a){a=f;let e=d<0?-1:1;o=c*e,s=l*e}}let c=Tv(e),l=Tv(t),u=[...c.filter(([e,n])=>Ev(t,e,n)),...l.filter(([t,n])=>Ev(e,t,n))];if(u.length===0)for(let e=0;e<4;e++){let[t,n]=c[e],[r,i]=c[(e+1)%4];for(let e=0;e<4;e++){let[a,o]=l[e],[s,c]=l[(e+1)%4],d=ey(t,n,r,i,a,o,s,c);d&&u.push(d)}}let d=u.length||1,f=u.length?u.reduce((e,t)=>e+t[0],0)/d:(e.x+t.x)/2,p=u.length?u.reduce((e,t)=>e+t[1],0)/d:(e.z+t.z)/2;return{nx:o,nz:s,prof:a,px:f,pz:p}}function ny(e,t,n,r){let i=Math.sin(e.cap),a=Math.cos(e.cap),o=t-e.x,s=n-e.z,c=o*i-s*a,l=o*a+s*i,u=Math.max(-e.dL,Math.min(e.dL,c)),d=Math.max(-e.dl,Math.min(e.dl,l)),f=e.x+i*u+a*d,p=e.z-a*u+i*d,m=f-t,h=p-n,g=Math.hypot(m,h);if(g>r)return null;if(g<1e-6){let t=Math.hypot(o,s)||1;return{nx:-o/t,nz:-s/t,prof:r+e.dl,px:f,pz:p}}return{nx:m/g,nz:h/g,prof:r-g,px:f,pz:p}}function ry(e,t,n,r=.2,i=.35){let a=1/e.m,o=t?1/t.m:0,s=n.px-e.x,c=n.pz-e.z,l=t?n.px-t.x:0,u=t?n.pz-t.z:0,d=t?a/(a+o):1;e.x+=n.nx*n.prof*d,e.z+=n.nz*n.prof*d,t&&(t.x-=n.nx*n.prof*(1-d),t.z-=n.nz*n.prof*(1-d));let f=e.vx-e.w*c-(t?t.vx-t.w*u:0),p=e.vz+e.w*s-(t?t.vz+t.w*l:0),m=f*n.nx+p*n.nz;if(m>=0)return 0;let h=m>-.5?0:m<-7?Math.min(r,.06):r,g=(n,r)=>1/(a+o+(s*r-c*n)**2/e.I+(t?(l*r-u*n)**2/t.I:0)),_=(n,r)=>{e.vx+=n*a,e.vz+=r*a,e.w+=(s*r-c*n)/e.I,t&&(t.vx-=n*o,t.vz-=r*o,t.w-=(l*r-u*n)/t.I)},v=-(1+h)*m*g(n.nx,n.nz);_(v*n.nx,v*n.nz);let y=-n.nz,b=n.nx,x=f*y+p*b,S=Math.max(-i*v,Math.min(i*v,-x*g(y,b)));return _(S*y,S*b),-m}var iy=[{nom:`une citadine`,L:3.8,l:1.7,h:1.5,m:1080,vmax:23,accel:1.6},{nom:`une berline`,L:4.6,l:1.82,h:1.45,m:1480,vmax:25,accel:1.9},{nom:`un utilitaire`,L:5.2,l:1.98,h:2.3,m:2100,vmax:22,accel:1.2},{nom:`un camion`,L:7.6,l:2.35,h:3.1,m:8500,vmax:19,accel:.7}],ay=2.25,oy=e=>(e%tv+tv)%tv,sy=(e,t,n)=>oy((t-e)*n),cy=[1,-1].map(e=>{let t=ev.length,n=ev.map(e=>Math.sqrt(2.6/Math.max(1e-4,Math.abs(e.courbure)))),r=ev[1].s;for(let i=0;i<2*t;i++){let a=e>0?2*t-1-i:i,o=(a+t)%t,s=((a+e)%t+t)%t;n[o]=Math.min(n[o],Math.sqrt(n[s]**2+2.8*r))}return n}),ly=class{usagers=[];graine=11;alea(){return this.graine=this.graine*16807%0x7fffffff,this.graine/0x7fffffff}regler(e,t){this.usagers=[];for(let n=0;n<e;n++){let r=this.alea(),i=r<.42?0:r<.76?1:r<.92?2:3,a=iy[i],o=n%2?-1:1,s={type:i,teinte:Math.floor(this.alea()*6),sens:o,s:0,d:ay,vit:0,freine:!1,klaxon:0,bloque:0,deport:!1,libre:0,tour:0,biais:0,x:0,z:0,cap:0,vx:0,vz:0,w:0,m:a.m,I:a.m*(a.L**2+a.l**2)/12,dl:a.l/2,dL:a.L/2};this.usagers.push(s),this.poser(s,oy(t+90+(n+this.alea()*.4)/e*(tv-180)),t)}}poser(e,t,n){for(let r=0;r<80;r++){let i=oy(t+r*25),a=e=>Math.min(oy(e-i),oy(i-e));if(a(n)>80&&this.usagers.every(t=>t===e||t.sens!==e.sens||a(t.s)>22)){t=i;break}}Object.assign(e,{s:t,d:ay,libre:0,bloque:0,deport:!1,klaxon:0,w:0,biais:0}),e.vit=Math.min(iy[e.type].vmax,this.limite(e))*.9,this.situer(e)}limite(e){return cy[e.sens>0?0:1][Math.floor(e.s/ev[1].s)%ev.length]}situer(e){let t=gv(e.s,e.d*e.sens);e.x=t.x,e.z=t.z,e.cap=(e.sens>0?t.cap:t.cap+Math.PI)+e.biais,e.vx=Math.sin(e.cap)*e.vit,e.vz=-Math.cos(e.cap)*e.vit}degager(e){for(let t of this.usagers)Math.min(oy(t.s-e),oy(e-t.s))<45&&this.poser(t,oy(e+tv/2),e)}pas(e,t,n){let r=iv(t.x,t.z),i=r?gv(r.s,0).cap:0,a=Math.cos(t.cap-i)*t.u-Math.sin(t.cap-i)*t.v;for(let n of this.usagers){if(n.libre>0){this.glisser(n,e,t,r?.s??0);continue}let i=iy[n.type],o=200,s=40,c=!1,l=!1,u=(e,t,r,i,a,u)=>{let d=sy(n.s,e,n.sens);if(d>150||Math.abs(t*n.sens-n.d)>n.dl+i+.3)return;let f=d-n.dL-r;f<o&&(o=f,s=a*n.sens,c=Math.abs(a)<.8,l=u)};r&&Math.abs(r.d)<7&&u(r.s,r.d,t.gabarit.demiLongueur,t.gabarit.demiLargeur,a,!0);for(let e of this.usagers)e!==n&&u(e.s,e.d*e.sens,e.dL,e.dl,e.libre>0?0:e.vit*e.sens,!1);let d=Math.max(2,Math.min(i.vmax,this.limite(n))),f=3+Math.max(0,n.vit*1.4+n.vit*(n.vit-s)/(2*Math.sqrt(i.accel*2.5))),p=K(i.accel*(1-(n.vit/d)**4-(f/Math.max(.5,o))**2),n.type===3?-5.5:-7.5,i.accel);if(n.freine=p<-.7||n.vit<.3&&o<8,n.vit=Math.max(0,n.vit+p*e),n.bloque=c&&o<9&&n.vit<1?n.bloque+e:Math.max(0,n.bloque-e*.5),n.klaxon>0&&(n.klaxon-=e),l&&n.bloque>2.5&&n.klaxon<=-4?n.klaxon=.7:n.klaxon<=0&&(n.klaxon=Math.max(-5,n.klaxon-e)),!n.deport&&n.bloque>4.5&&(n.deport=this.voieVide(n,r,t)),n.deport){let e=(e,t)=>{let r=sy(n.s,e,n.sens);return(r<14||r>tv-9)&&t*n.sens>0};!(r&&Math.abs(r.d)<7&&e(r.s,r.d))&&!this.usagers.some(t=>t!==n&&e(t.s,t.d*t.sens))?(n.deport=!1,n.bloque=0):n.vit=o<9?o>.9?.6:0:Math.max(n.vit,.6)}let m=K((n.deport?-1.9:ay)-n.d,-1.3*e,1.3*e)*(n.deport?1:Math.min(1,n.vit/1.5));n.d+=m,n.biais+=(Math.atan2(m/e,Math.max(4,n.vit))-n.biais)*Math.min(1,3*e),n.s=oy(n.s+n.vit*n.sens*e),n.tour+=n.vit/.32*e,this.situer(n)}for(let e=0;e<this.usagers.length;e++)for(let t=e+1;t<this.usagers.length;t++){let r=this.usagers[e],i=this.usagers[t];if(Math.hypot(r.x-i.x,r.z-i.z)>r.dL+i.dL+r.dl+i.dl+.5)continue;let a=ty(r,i);if(!a)continue;let o=ry(r,i,a);o>.4||r.libre>0||i.libre>0?(this.liberer(r),this.liberer(i),o>1.2&&n?.(r,i,a,o)):(r.vit=Math.min(r.vit,.4),i.vit=Math.min(i.vit,.4))}}voieVide(e,t,n){let r=(t,n)=>{let r=sy(e.s,t,e.sens);return n*e.sens>0||r>75&&r<tv-12};return!(t&&Math.abs(t.d)<7&&!r(t.s,t.d)&&n.vitesse>1)&&this.usagers.every(t=>t===e||r(t.s,t.d*t.sens))}liberer(e){e.libre||=.001}glisser(e,t,n,r){e.libre+=t,e.freine=!0,e.klaxon=0;let i=Math.hypot(e.vx,e.vz),a=Math.min(i,.62*y0*t);i>1e-6&&(e.vx-=e.vx/i*a,e.vz-=e.vz/i*a),e.w-=K(e.w,-4*t,4*t),e.x+=e.vx*t,e.z+=e.vz*t,e.cap+=e.w*t;let o=iv(e.x,e.z);o&&(e.s=o.s,e.d=o.d*e.sens);let s=Math.hypot(e.x-n.x,e.z-n.z);(e.libre>8&&s>130||e.libre>25)&&this.poser(e,oy(r+tv/2),r)}},uy=class{usagers=[];etats=[];routes;adjacence=new Map;graine=29;alea(){return this.graine=this.graine*16807%0x7fffffff,this.graine/0x7fffffff}constructor(e){this.routes=e.filter(e=>e.points.length>=3&&e.largeur>=4.5&&e.surface!==`terre`),this.routes.forEach((e,t)=>{if(e.noeudDepart!==void 0){let n=this.adjacence.get(e.noeudDepart);n?n.push({route:t,sens:1}):this.adjacence.set(e.noeudDepart,[{route:t,sens:1}])}if(e.noeudArrivee!==void 0&&!e.sensUnique){let n=this.adjacence.get(e.noeudArrivee);n?n.push({route:t,sens:-1}):this.adjacence.set(e.noeudArrivee,[{route:t,sens:-1}])}})}regler(e,t,n){if(this.usagers=[],this.etats=[],this.routes.length)for(let r=0;r<e;r++){let e=this.alea(),i=e<.45?0:e<.8?1:e<.94?2:3,a=iy[i],o={type:i,teinte:Math.floor(this.alea()*6),sens:r%2?-1:1,s:0,d:1.4,vit:0,freine:!1,klaxon:0,bloque:0,deport:!1,libre:0,tour:0,biais:0,x:0,z:0,cap:0,vx:0,vz:0,w:0,m:a.m,I:a.m*(a.L**2+a.l**2)/12,dl:a.l/2,dL:a.L/2};this.usagers.push(o),this.etats.push({route:0,seg:0,t:0}),this.repositionner(r,t,n)}}repositionner(e,t,n){if(!this.routes.length)return;let r=this.usagers[e],i=this.etats[e],a=[],o=[];for(let e=0;e<this.routes.length;e++){let r=this.routes[e].points;for(let i=0;i<r.length-1;i+=4){let s=r[i],c=Math.hypot(s.x-t,s.z-n);c>=110&&c<=620?a.push({ri:e,si:i}):c>=65&&c<=1400&&o.push({ri:e,si:i})}}let s=0,c=0;if(a.length>0){let e=a[Math.floor(this.alea()*a.length)];s=e.ri,c=e.si}else if(o.length>0){let e=o[Math.floor(this.alea()*o.length)];s=e.ri,c=e.si}else s=Math.floor(this.alea()*this.routes.length),c=Math.floor(this.alea()*(this.routes[s].points.length-1));let l=this.routes[s];i.route=s,i.seg=c,i.t=0,r.sens=l.sensUnique||this.alea()<.5?1:-1,r.d=l.sensUnique?0:Math.min(2.2,l.largeur*.24),r.vit=Math.min(iy[r.type].vmax,l.vitesseMax/3.6)*.72,r.libre=0,r.bloque=0,r.w=0;let u=()=>this.usagers.every((t,n)=>n===e||Math.hypot(t.x-r.x,t.z-r.z)>=22);if(this.placerSurSegment(r,i),!u()){let e=a.length>0?a:o;for(let t=0;t<25&&e.length>0;t++){let t=e[Math.floor(this.alea()*e.length)];i.route=t.ri,i.seg=t.si,i.t=0;let n=this.routes[t.ri];if(r.sens=n.sensUnique||this.alea()<.5?1:-1,r.d=n.sensUnique?0:Math.min(2.2,n.largeur*.24),this.placerSurSegment(r,i),u())break}}}enchainerNoeud(e,t,n,r,i){if(n===void 0)return!1;let a=this.adjacence.get(n);if(!a||a.length===0)return!1;let o=a.filter(n=>n.route!==t.route||n.sens!==-e.sens),s=o.length>0?o:a,c=s[Math.floor(this.alea()*s.length)],l=this.routes[c.route];return t.route=c.route,e.sens=c.sens,t.seg=e.sens>0?0:l.points.length-2,t.t=e.sens>0?0:1,e.d=l.sensUnique?0:Math.min(2.2,l.largeur*.24),!(Math.hypot(e.x-r,e.z-i)>700)}placerSurSegment(e,t){let n=this.routes[t.route],r=n.points[t.seg],i=n.points[t.seg+1],a=r.tx+(i.tx-r.tx)*t.t,o=r.tz+(i.tz-r.tz)*t.t,s=Math.hypot(a,o)||1,c=a/s,l=o/s;e.x=r.x+(i.x-r.x)*t.t-l*e.d*e.sens,e.z=r.z+(i.z-r.z)*t.t+c*e.d*e.sens,e.cap=e.sens>0?Math.atan2(c,-l):Math.atan2(-c,l),e.vx=Math.sin(e.cap)*e.vit,e.vz=-Math.cos(e.cap)*e.vit}degager(e,t){for(let n=0;n<this.usagers.length;n++)Math.hypot(this.usagers[n].x-e,this.usagers[n].z-t)<35&&this.repositionner(n,e,t)}liberer(e){e.libre||=.001}pas(e,t,n){for(let n=0;n<this.usagers.length;n++){let r=this.usagers[n],i=this.etats[n];if(r.libre>0){r.libre+=e,r.freine=!0;let i=Math.hypot(r.vx,r.vz),a=Math.min(i,.62*y0*e);i>1e-6&&(r.vx-=r.vx/i*a,r.vz-=r.vz/i*a),r.w-=K(r.w,-4*e,4*e),r.x+=r.vx*e,r.z+=r.vz*e,r.cap+=r.w*e,(r.libre>15||Math.hypot(r.x-t.x,r.z-t.z)>220)&&this.repositionner(n,t.x,t.z);continue}let a=this.routes[i.route],o=iy[r.type],s=a.points[i.seg],c=Math.sqrt(3.2/Math.max(1e-4,Math.abs(s.courbure))),l=Math.max(3,Math.min(o.vmax,a.vitesseMax/3.6,c)*.88),u=i.seg<=2||i.seg>=a.points.length-4,d=!1,f=Math.sin(r.cap),p=-Math.cos(r.cap),m=(e,t,i,a,o,s)=>{let c=e-r.x,l=t-r.z,d=c*f+l*p,m=Math.abs(c*-p+l*f);return d>0&&d<18+i+r.dL&&m<r.dl+a+.65?!0:u&&d>-1&&d<20+i+r.dL&&m<r.dl+a+3.5?!(r.vit<.6&&s<.6&&o>=0&&n>o):!1};if(m(t.x,t.z,t.gabarit.demiLongueur,t.gabarit.demiLargeur,-1,t.vitesse)&&(d=!0),!d)for(let e=0;e<this.usagers.length;e++){if(e===n)continue;let t=this.usagers[e];if(m(t.x,t.z,t.dL,t.dl,e,t.vit)){d=!0;break}}r.freine=d||r.vit>l+1.5,r.vit=K(r.vit+(d?-6.5:r.vit>l?-3.5:o.accel)*e,0,Math.max(r.vit,l)),r.tour+=r.vit/.32*e;let h=a.points[i.seg],g=a.points[i.seg+1],_=Math.max(.5,Math.hypot(g.x-h.x,g.z-h.z));i.t+=r.vit*e*r.sens/_,i.t>=1?(--i.t,i.seg<a.points.length-2?i.seg++:this.enchainerNoeud(r,i,a.noeudArrivee,t.x,t.z)||this.repositionner(n,t.x,t.z)):i.t<0&&(i.t+=1,i.seg>0?i.seg--:this.enchainerNoeud(r,i,a.noeudDepart,t.x,t.z)||this.repositionner(n,t.x,t.z)),this.placerSurSegment(r,i),Math.hypot(r.x-t.x,r.z-t.z)>650&&this.repositionner(n,t.x,t.z)}for(let e=0;e<this.usagers.length;e++)for(let t=e+1;t<this.usagers.length;t++){let r=this.usagers[e],i=this.usagers[t];if(Math.hypot(r.x-i.x,r.z-i.z)>r.dL+i.dL+r.dl+i.dl+.5)continue;let a=ty(r,i);if(!a)continue;let o=ry(r,i,a);o>.4||r.libre>0||i.libre>0?(this.liberer(r),this.liberer(i),o>1.2&&n?.(r,i,a,o)):(r.vit=Math.min(r.vit,.4),i.vit=Math.min(i.vit,.4))}}};function dy(e){return e.forme===`segment`?{x:(e.x1+e.x2)/2,z:(e.z1+e.z2)/2,demi:Math.hypot(e.x2-e.x1,e.z2-e.z1)/2+e.r}:e.forme===`boite`?{x:e.x,z:e.z,demi:Math.hypot(e.dl,e.dL)}:{x:e.x,z:e.z,demi:e.r}}function fy(e,t,n){return n!==void 0&&(t.yMin!==void 0&&n<t.yMin||t.yMax!==void 0&&n>t.yMax)?null:t.forme===`segment`?function(e,t,n,r,i,a){let o=Math.sin(e.cap),s=Math.cos(e.cap),c=(t,n)=>{let r=t-e.x,i=n-e.z;return[r*o-i*s,r*s+i*o]},l=(t,n)=>[e.x+o*t+s*n,e.z-s*t+o*n],u=(e,t)=>[o*e+s*t,-s*e+o*t],[d,f]=c(t,n),[p,m]=c(r,i),h=p-d,g=m-f,_=h*h+g*g;if(_<1e-9)return ny(e,t,n,a);let v=0,y=1,b=(e,t)=>{if(Math.abs(e)<1e-9)return t>=0;let n=t/e;if(e<0){if(n>y)return!1;n>v&&(v=n)}else{if(n<v)return!1;n<y&&(y=n)}return!0};if(b(-h,d+e.dL)&&b(h,e.dL-d)&&b(-g,f+e.dl)&&b(g,e.dl-f)){let t=Math.sqrt(_),n=-g/t,r=h/t,i=-(d*n+f*r);i<0&&(n=-n,r=-r,i=-i);let o=a+e.dL*Math.abs(n)+e.dl*Math.abs(r)-i,s=Math.max(0,Math.min(1,-(d*h+f*g)/_)),[c,p]=u(n,r),[m,v]=l(d+s*h,f+s*g);return{nx:c,nz:p,prof:o,px:m,pz:v}}let x=1/0,S=0,C=0,w=0,T=0,E=(e,t,n,r)=>{let i=(e-n)**2+(t-r)**2;i<x&&(x=i,S=e,C=t,w=n,T=r)};for(let[t,n]of[[d,f],[p,m]])E(Math.max(-e.dL,Math.min(e.dL,t)),Math.max(-e.dl,Math.min(e.dl,n)),t,n);for(let[t,n]of[[e.dL,e.dl],[e.dL,-e.dl],[-e.dL,-e.dl],[-e.dL,e.dl]]){let e=Math.max(0,Math.min(1,((t-d)*h+(n-f)*g)/_));E(t,n,d+e*h,f+e*g)}let D=Math.sqrt(x);if(D>a)return null;let O=S-w,k=C-T;if(D<1e-6){let e=Math.sqrt(_);O=-g/e,k=h/e,-(d*O+f*k)<0&&(O=-O,k=-k)}else O/=D,k/=D;let[A,j]=u(O,k),[ee,M]=l(S,C);return{nx:A,nz:j,prof:a-D,px:ee,pz:M}}(e,t.x1,t.z1,t.x2,t.z2,t.r):t.forme===`boite`?function(e,t,n,r,i,a){return ty(e,{x:t,z:n,cap:r,vx:0,vz:0,w:0,m:1e9,I:1e12,dl:i,dL:a})}(e,t.x,t.z,t.cap,t.dl,t.dL):ny(e,t.x,t.z,t.r)}function py(e,t,n,r){var i=Math.sin(e.cap),a=Math.cos(e.cap),o=e.gabarit;let s={x:e.x,z:e.z,cap:e.cap,vx:e.u*i+e.v*a,vz:-e.u*a+e.v*i,w:e.lacet,m:e.masse,I:o.inertie,dl:o.demiLargeur,dL:o.demiLongueur},c=0,l=``,u=!1,d=e.x,f=e.z,p=0,m=1,h,g=(e,t,n,r)=>{u=!0,e>c&&(c=e,l=t,d=n.px,f=n.pz,p=n.nx,m=n.nz,h=r)};for(let e of t.usagers){let n=ty(s,e);if(!n)continue;let r=ry(s,e,n);g(r,iy[e.type].nom,n,e),r>1&&t.liberer(e)}for(let t of n(s.x,s.z)){let n=fy(s,t,e.y);n&&g(ry(s,null,n,t.forme===`segment`?.12:.2,t.forme===`segment`?.18:.35),t.nom,n)}for(let e of t.usagers)if(e.libre)for(let t of n(e.x,e.z)){let n=fy(e,t);n&&ry(e,null,n,t.forme===`segment`?.12:.2,t.forme===`segment`?.2:.35)}if(!u)return 0;let _=e.u,v=e.v,y=e.lacet;return function(e,t){let n=Math.sin(e.cap),r=Math.cos(e.cap);e.x=t.x,e.z=t.z,e.u=t.vx*n-t.vz*r,e.v=t.vx*r+t.vz*n,e.lacet=t.w}(e,s),e.subirChoc(e.u-_,e.v-v,e.lacet-y,c),c>.3&&r?.({px:d,pz:f,nx:p,nz:m,vn:c,nom:l,usager:h}),e.genre===`moto`&&c>e.aides.chocs&&e.tomber(`choc contre ${l}`),c}function my(e,t,n){if(!n.length)return null;let r=n[0],i=1/0;for(let a of n){let n=Math.hypot(a.x-e,a.z-t);n<i&&(i=n,r=a)}return{garage:r,dist:i,angle:Math.atan2(r.x-e,-(r.z-t))}}function hy(e){let t=Math.sin(e.cap),n=Math.cos(e.cap),r=(r,i)=>({x:e.x+t*r+n*i,z:e.z-n*r+t*i}),i=r(0,5.2),a=r(4.8,-3.4),o=r(-4.8,-3.4);return[{forme:`boite`,x:i.x,z:i.z,cap:e.cap,dl:1.9,dL:5.2,nom:`l'atelier du garage`},{forme:`boite`,x:a.x,z:a.z,cap:e.cap,dl:.3,dL:.3,nom:`le pilier du garage`},{forme:`boite`,x:o.x,z:o.z,cap:e.cap,dl:.3,dL:.3,nom:`le pilier du garage`}]}var gy=[`Origine`,`Sport`,`Compétition`,`Course`],_y=[{id:`moteur`,nom:`Moteur / Carto`,description:`Couple, puissance & rupteur`,prix:[0,1200,3200,7500]},{id:`turbo`,nom:`Turbo / Admission`,description:`Suralimentation & réponse`,prix:[0,1500,3800,8500]},{id:`poids`,nom:`Allègement`,description:`Carbone, titane & inerties`,prix:[0,900,2400,5500]},{id:`pneus`,nom:`Pneus`,description:`Grip latéral & motricité`,prix:[0,750,1900,4200]},{id:`freins`,nom:`Freins`,description:`Étriers & disques céramique`,prix:[0,700,1800,4e3]},{id:`chassis`,nom:`Châssis & Aéro`,description:`Suspensions, appui & angle`,prix:[0,850,2200,4800]},{id:`emport`,nom:`Emport / Bagagerie`,description:`Sacoches, coffre+, galerie (taille & poids)`,prix:[0,550,1500,3400]}],vy=.7;function yy(e,t){return e<.05?0:Math.round(Math.max(0,Math.min(1,e))*(t===`moto`?450:750)/10)*10}var by=[{nom:`Rouge Corsa`,hex:0xc92a2a},{nom:`Bleu Alpine`,hex:1924031},{nom:`Vert Anglais`,hex:2055230},{nom:`Jaune Soleil`,hex:0xe6b422},{nom:`Orange Papaye`,hex:0xf26419},{nom:`Blanc Glacier`,hex:0xf0f4f8},{nom:`Noir Obsidienne`,hex:1843240},{nom:`Gris Nardo`,hex:8094606},{nom:`Violet Nuit`,hex:5782154},{nom:`Turquoise`,hex:1744806},{nom:`Bordeaux`,hex:7216943},{nom:`Or Champagne`,hex:0xb89c68}],xy=[{nom:`Alu clair`,hex:0xc8ced6},{nom:`Anthracite`,hex:3883340},{nom:`Noir mat`,hex:1842982},{nom:`Or racing`,hex:0xd9a12b},{nom:`Bronze`,hex:9399108},{nom:`Rouge`,hex:0xc9322c}],Sy=[{nom:`Blanc`,hex:0xf4efe2},{nom:`Noir`,hex:1843240},{nom:`Or`,hex:0xf2b53c},{nom:`Rouge`,hex:0xd8372f},{nom:`Cyan`,hex:4113604},{nom:`Bleu`,hex:2845872}],Cy=[1,1.08,1.17,1.28],wy=[1,1.1,1.2,1.32],Ty=[0,300,600,1e3],Ey=[0,.25,.55,.9],e2=[1,1.05,1.11,1.18],t2=[1,.92,.85,.78],n2=[1,.94,.88,.82],r2=[1,1.05,1.11,1.17],i2=[1,1.04,1.08,1.12],a2=[1,1.1,1.22,1.35],o2=[1,1.1,1.22,1.35],s2=[0,.05,.12,.22],c2=[0,.25,.6,1.05],l2=[0,.03,.05,.07],u2=e=>Math.max(0,Math.min(3,Math.floor(e??0))),d2=`balade3d.garage.v1`;function f2(){try{if(typeof localStorage<`u`)return localStorage}catch{}return null}var p2=class{storage;cle;etat={credits:1500,preparations:{}};constructor(e=f2(),t=d2){this.storage=e,this.cle=t,this.charger()}charger(){if(this.storage)try{let e=this.storage.getItem(this.cle);if(!e)return;let t=JSON.parse(e);typeof t.credits==`number`&&Number.isFinite(t.credits)&&(this.etat.credits=Math.max(0,Math.round(t.credits))),t.preparations&&typeof t.preparations==`object`&&(this.etat.preparations=t.preparations)}catch{}}sauver(){if(this.storage)try{this.storage.setItem(this.cle,JSON.stringify(this.etat))}catch{}}cleVeh(e,t){return`${e}:${t}`}get credits(){return this.etat.credits}ajouterCredits(e){!Number.isFinite(e)||e<=0||(this.etat.credits=Math.round(this.etat.credits+e),this.sauver())}depenser(e){let t=Math.max(0,Math.round(e));return this.etat.credits<t?!1:(this.etat.credits-=t,this.sauver(),!0)}preparation(e,t){let n=this.cleVeh(e,t);if(!this.etat.preparations[n])this.etat.preparations[n]={pieces:{moteur:0,turbo:0,poids:0,pneus:0,freins:0,chassis:0,emport:0},debloque:{moteur:0,turbo:0,poids:0,pneus:0,freins:0,chassis:0,emport:0},couleur:null,jantes:null,accent:null,aileron:null,couleursAchetees:[],jantesAchetees:[],accentsAchetes:[],aileronAchete:!1};else{let e=this.etat.preparations[n];e.pieces.emport===void 0&&(e.pieces.emport=0),e.debloque.emport===void 0&&(e.debloque.emport=0)}return this.etat.preparations[n]}prixPiece(e,t,n,r){let i=this.preparation(e,t),a=u2(r);if(a<=(i.debloque[n]??0))return 0;let o=_y.find(e=>e.id===n);if(!o)return 0;let s=o.prix[a];return e===`moto`?Math.round(s*vy/50)*50:s}acheterPiece(e,t,n,r){let i=this.preparation(e,t),a=u2(r),o=this.prixPiece(e,t,n,a);return o>0&&!this.depenser(o)?{ok:!1,raison:`Crédits insuffisants (${o.toLocaleString(`fr-FR`)} € requis)`}:(i.pieces[n]=a,a>(i.debloque[n]??0)&&(i.debloque[n]=a),this.sauver(),{ok:!0})}acheterVisuel(e,t,n,r){let i=this.preparation(e,t);if(n===`couleur`){if(r===null)return i.couleur=null,this.sauver(),{ok:!0};if(typeof r!=`number`)return{ok:!1,raison:`Couleur invalide`};if(!i.couleursAchetees.includes(r)){if(!this.depenser(450))return{ok:!1,raison:`Crédits insuffisants (450 €)`};i.couleursAchetees.push(r)}i.couleur=r}else if(n===`jantes`){if(r===null)return i.jantes=null,this.sauver(),{ok:!0};if(typeof r!=`number`)return{ok:!1,raison:`Teinte invalide`};if(!i.jantesAchetees.includes(r)){if(!this.depenser(300))return{ok:!1,raison:`Crédits insuffisants (300 €)`};i.jantesAchetees.push(r)}i.jantes=r}else if(n===`accent`){if(r===null||r===`aucun`)return i.accent=r,this.sauver(),{ok:!0};if(typeof r!=`number`)return{ok:!1,raison:`Teinte invalide`};if(!i.accentsAchetes.includes(r)){if(!this.depenser(200))return{ok:!1,raison:`Crédits insuffisants (200 €)`};i.accentsAchetes.push(r)}i.accent=r}else if(n===`aileron`){if(r===!0&&!i.aileronAchete){if(!this.depenser(600))return{ok:!1,raison:`Crédits insuffisants (600 €)`};i.aileronAchete=!0}i.aileron=r===null?null:!!r}return this.sauver(),{ok:!0}}reinitialiserVehicule(e,t){let n=this.preparation(e,t);n.pieces={moteur:0,turbo:0,poids:0,pneus:0,freins:0,chassis:0,emport:0},n.couleur=null,n.jantes=null,n.accent=null,n.aileron=null,this.sauver()}};function m2(e,t,n){if(!n.length)return null;let r=n[0],i=1/0;for(let a of n){let n=Math.hypot(a.x-e,a.z-t);n<i&&(i=n,r=a)}return{station:r,dist:i,angle:Math.atan2(r.x-e,-(r.z-t))}}function h2(e){let t=Math.sin(e.cap),n=Math.cos(e.cap),r=(r,i)=>({x:e.x+t*r+n*i,z:e.z-n*r+t*i}),i=r(0,-3.1),a=r(4.2,-3.1),o=r(-4.2,-3.1),s=r(4.2,3.2),c=r(-4.2,3.2);return[{forme:`boite`,x:i.x,z:i.z,cap:e.cap,dl:.45,dL:2.3,nom:`la pompe à essence`},{forme:`boite`,x:a.x,z:a.z,cap:e.cap,dl:.25,dL:.25,nom:`le pilier de la station`},{forme:`boite`,x:o.x,z:o.z,cap:e.cap,dl:.25,dL:.25,nom:`le pilier de la station`},{forme:`boite`,x:s.x,z:s.z,cap:e.cap,dl:.25,dL:.25,nom:`le pilier de la station`},{forme:`boite`,x:c.x,z:c.z,cap:e.cap,dl:.25,dL:.25,nom:`le pilier de la station`}]}var g2=[{id:`azur`,nom:`Grande Île d'Azur`,graine:42},{id:`cretes`,nom:`Archipel des Cimes`,graine:137},{id:`sauvage`,nom:`Côte Sauvage`,graine:777}],_2=5500;function v2(e){let t=e.noeuds[0],n=e.noeuds[8];return!t||!n?{xMin:-660,xMax:660,zMin:560,zMax:1840}:{xMin:Math.min(t.x,n.x)-95,xMax:Math.max(t.x,n.x)+95,zMin:Math.min(t.z,n.z)-95,zMax:Math.max(t.z,n.z)+95}}function y2(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function b2(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*a+(3*t-e-3*n+r)*o)}function x2(e,t,n,r,i=5.5){let a=[[t.x,t.z],...e.controle,[n.x,n.z]],o=[],s=a.length-1;for(let e=0;e<s;e++){let t=a[Math.max(0,e-1)],n=a[e],r=a[e+1],i=a[Math.min(s,e+2)],c=Math.hypot(r[0]-n[0],r[1]-n[1]),l=Math.max(8,Math.ceil(c/14));for(let e=0;e<l;e++){let a=e/l;o.push([b2(t[0],n[0],r[0],i[0],a),b2(t[1],n[1],r[1],i[1],a)])}}o.push([n.x,n.z]);let c=[0];for(let e=1;e<o.length;e++)c.push(c[e-1]+Math.hypot(o[e][0]-o[e-1][0],o[e][1]-o[e-1][1]));let l=c[c.length-1],u=Math.max(8,Math.round(l/i)),d=l/u,f=[],p=0;for(let e=0;e<=u;e++){let t=e*d;for(;p<c.length-2&&c[p+1]<t;)p++;let n=c[p+1]-c[p]||1,r=K((t-c[p])/n,0,1),i=q(o[p][0],o[p+1][0],r),a=q(o[p][1],o[p+1][1],r);f.push({x:i,z:a,y:0,tx:0,tz:-1,courbure:0,devers:0,s:t})}let m=f.length,h=new Float64Array(m),g=e.niveau??0,_=e.id.startsWith(`ville-`);if(_)h.fill(20);else if(g>0){let r=e.hauteurViaduc??30;for(let e=0;e<m;e++){let i=e/(m-1),a=q(t.y,n.y,i);h[e]=a+Math.sin(i*Math.PI)*Math.max(0,r-a)}}else if(g<0)for(let e=0;e<m;e++)h[e]=q(t.y,n.y,e/(m-1));else{h[0]=t.y,h[m-1]=n.y;let e=t.id<=8,i=n.id<=8;for(let a=1;a<m-1;a++){let o=Math.max(5.5,r(f[a].x,f[a].z)),s=e?J(105,220,f[a].s):J(16,130,f[a].s),c=i?J(105,220,l-f[a].s):J(16,130,l-f[a].s),u=q(t.y,n.y,a/(m-1));h[a]=q(u,o,Math.min(s,c))}let a=d*Math.max(.105,Math.abs(n.y-t.y)/Math.max(1,l)*1.35);for(let e=0;e<6;e++){h[0]=t.y;for(let e=1;e<m-1;e++)h[e]>h[e-1]+a&&(h[e]=h[e-1]+a),h[e]<h[e-1]-a&&(h[e]=h[e-1]-a);h[m-1]=n.y;for(let e=m-2;e>=1;e--)h[e]>h[e+1]+a&&(h[e]=h[e+1]+a),h[e]<h[e+1]-a&&(h[e]=h[e+1]-a)}let o=new Float64Array(m);for(let e=0;e<10;e++){o.set(h);for(let e=1;e<m-1;e++){let t=o[Math.max(0,e-2)],n=o[e-1],r=o[e],i=o[e+1],a=o[Math.min(m-1,e+2)];h[e]=(t+4*n+6*r+4*i+a)/16}h[0]=t.y,h[m-1]=n.y}}for(let e=0;e<m;e++){f[e].y=h[e];let t=f[Math.max(0,e-1)],n=f[Math.min(m-1,e+1)],r=n.x-t.x,i=n.z-t.z,a=Math.hypot(r,i)||1;f[e].tx=r/a,f[e].tz=i/a}for(let e=0;e<m;e++){let t=f[Math.max(0,e-3)],n=f[Math.min(m-1,e+3)],r=Math.max(2,n.s-t.s);f[e].courbure=(t.tx*n.tz-t.tz*n.tx)/r}if(_)for(let e=0;e<m;e++)f[e].devers=0;else{let e=f.map(e=>K(-e.courbure*2.2,-.045,.045));for(let t=0;t<m;t++){let n=0,r=0;for(let i=-8;i<=8;i++){let a=t+i;a>=0&&a<m&&(n+=e[a],r++)}let i=Math.min(J(0,48,f[t].s),J(0,48,l-f[t].s));f[t].devers=n/r*i}}return{id:e.id,nom:e.nom,zone:e.zone,points:f,largeur:e.largeur,voies:e.voies,sensUnique:!1,vitesseMax:e.vmax,surface:e.surface,niveau:g,importance:e.importance,noeudDepart:e.noeudDepart,noeudArrivee:e.noeudArrivee}}function S2(e,t=`ile-${e}`,n=`Île #${e}`){let r=y2(e+101),i=e=>(r()-.5)*2*e,{hauteurNaturelle:a,lireBiome:o}=function(e){let{fbm:t,bruit2:n}=function(e){let t=y2(e),n=new Uint8Array(512),r=new Float32Array(256);for(let e=0;e<256;e++)n[e]=e,r[e]=t()*2-1;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<256;e++)n[e+256]=n[e];let i=(e,t)=>r[n[n[e&255]+(t&255)&255]],a=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),a=e-n,o=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=i(n,r),c=i(n+1,r),l=i(n,r+1),u=i(n+1,r+1);return q(q(s,c,a),q(l,u,a),o)};return{fbm:(e,t,n=4)=>{let r=0,i=.5,o=1,s=0;for(let c=0;c<n;c++)r+=i*a(e*o,t*o),s+=i,i*=.5,o*=2.02;return r/s},bruit2:a}}(e),r=e%17*1.3,i=e*7%19*1.1,a=(e,a)=>{let o=Math.hypot(e,a),s=t(e*32e-5+r,a*32e-5+i,3)*440,c=1-J(4450,5150,o+s);if(c<=0)return-16;let l=24+28*t(e*55e-5+r,a*55e-5-i,4),u=(1-J(380,2750,Math.hypot(e-2200,a+2550)+s*.35))**1.35,d=.68+.56*Math.abs(t(e*95e-5-i,a*95e-5+r,4)),f=u*490*d,p=1-J(420,2050,Math.hypot(e+2650,a+1650)+s*.3),m=148+56*t(e*.0012+3,a*.0012-2,3),h=p*(m+Math.sin(m*.14)*5),g=(1-J(350,2100,Math.hypot(e-3100,a+150)))*(92+48*n(e*.0011+5,a*.0011+1)),_=1-J(820,1450,Math.hypot(e*.92,(a-1200)*.95)),v=1-J(620,1050,Math.hypot((e-2150)*.9,(a-2350)*1.1)),y=1-J(320,920,Math.hypot((e- -1900)*.85,(a-2850)*1.15)),b=l+f+h+g*(1-u*.52);return b=q(b,24+9*n(e*.0018,a*.0018),v*.9),b=q(b,20,_*.98),b=q(-14,b,c),b-=y*(b+12)};return{hauteurNaturelle:a,lireBiome:(e,t,n=a(e,t))=>n<=.4?`mer`:n<16?`cote`:n>375?`neige`:n>230?`montagne`:e<-900&&t<450&&n>85?`canyon`:e>950&&n>48?`foret`:`plaine`}}(e),s=i(35),c=i(35),l=[[`Quartier Nord-Ouest`,-560+s,660+c],[`Place de la Mairie`,0+s,660+c],[`Quartier Nord-Est`,560+s,660+c],[`Carrefour de l'Ouest`,-560+s,1200+c],[`Centre-Ville (Port-Azur)`,0+s,1200+c],[`Avenue des Pins`,560+s,1200+c],[`Porte du Port`,-560+s,1740+c],[`Boulevard Maritime`,0+s,1740+c],[`Porte de l'Autodrome`,560+s,1740+c],[`Paddock Autodrome`,1550+i(25),2100+i(25)],[`Virage Est (Autodrome)`,2750+i(25),2050+i(25)],[`Épingle Sud (Autodrome)`,2250+i(25),2950+i(25)],[`Échangeur Port`,-650+i(40),3150+i(35)],[`Échangeur Sud A1`,450+i(40),3500+i(35)],[`Plage Sud-Est (A1)`,3350+i(40),3450+i(35)],[`Cap des Dunes (A1)`,4150+i(45),1350+i(40)],[`Corniche des Sapins (A1)`,4050+i(45),-1050+i(45)],[`Cap des Glaciers (A1)`,3500+i(45),-3100+i(40)],[`Belvédère Nord (A1)`,650+i(45),-3800+i(40)],[`Canyon Nord (A1)`,-2450+i(45),-3450+i(40)],[`Porte Ouest (A1)`,-4050+i(45),-550+i(45)],[`Cap du Phare (A1)`,-3450+i(45),1950+i(40)],[`Culée Viaduc Ouest`,-2550+i(20),2750+i(20)],[`Culée Viaduc Est`,-1250+i(20),3050+i(20)],[`Collines Ouest`,-1950+i(45),1150+i(45)],[`Roc-Rouge (Canyon)`,-2650+i(45),-1450+i(45)],[`Pied du Col`,-350+i(45),-1750+i(45)],[`Col des Cimes`,2100+i(40),-2350+i(40)],[`Entrée Galerie`,2650+i(20),-1500+i(20)],[`Sortie Galerie`,2800+i(20),-900+i(20)],[`Clairière de Val-Pin`,2950+i(40),150+i(40)]].map(([e,t,n],r)=>{let i=Math.max(7,a(t,n));return r<=8?i=20:r>=9&&r<=11?i=q(25,i,.45):r>=12&&r<=21?i=Math.max(10,Math.min(28,i)):r===22||r===23?i=24:r===27&&(i=K(i,380,465)),{id:r,x:t,z:n,y:i,nom:e}}),u=l[27].y*.58+l[30].y*.42;l[28].y=u+18,l[29].y=u-10;let d=l,f=(e,t,n,r)=>{let a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o)||1,c=a/s,l=o/s,u=-l,d=[];for(let t=1;t<=n;t++){let a=t/(n+1),o=t%2==0?1:-1,f=(r+i(24))*Math.sin(a*Math.PI);d.push([e.x+c*s*a+u*o*f,e.z+l*s*a+c*o*f])}return d},p=f(d[26],d[27],10,260),m=f(d[27],d[17],4,150),h=[[1050+i(25),1350+i(25)],[1480+i(25),820+i(25)],[1920+i(25),1320+i(25)],[2320+i(25),760+i(25)],[2680+i(20),620+i(20)]],g=[[2450+i(20),-100+i(20)],[1850+i(20),-400+i(20)],[2250+i(20),-800+i(20)],[1680+i(20),-1200+i(20)],[2180+i(20),-1600+i(20)],[1820+i(20),-1820+i(20)],[2080+i(18),-2150+i(18)]],_=[{id:`ville-n1`,nom:`Boulevard du Nord`,zone:`Port-Azur — Nord`,noeudDepart:0,noeudArrivee:1,controle:[],largeur:11,voies:2,vmax:70,surface:`bitume`,importance:2},{id:`ville-n2`,nom:`Boulevard du Nord`,zone:`Port-Azur — Nord`,noeudDepart:1,noeudArrivee:2,controle:[],largeur:11,voies:2,vmax:70,surface:`bitume`,importance:2},{id:`ville-c1`,nom:`Rue de la Mairie`,zone:`Vieux Port-Azur (Dalles)`,noeudDepart:3,noeudArrivee:4,controle:[],largeur:8.8,voies:2,vmax:50,surface:`paves`,importance:3},{id:`ville-c2`,nom:`Rue de l'Église`,zone:`Vieux Port-Azur (Dalles)`,noeudDepart:4,noeudArrivee:5,controle:[],largeur:8.8,voies:2,vmax:50,surface:`paves`,importance:3},{id:`ville-s1`,nom:`Avenue Maritime`,zone:`Port-Azur — Front de mer`,noeudDepart:6,noeudArrivee:7,controle:[],largeur:11.4,voies:2,vmax:70,surface:`bitume`,importance:2},{id:`ville-s2`,nom:`Avenue Maritime`,zone:`Port-Azur — Front de mer`,noeudDepart:7,noeudArrivee:8,controle:[],largeur:11.4,voies:2,vmax:70,surface:`bitume`,importance:2},{id:`ville-o1`,nom:`Avenue de l'Ouest`,zone:`Port-Azur — Ouest`,noeudDepart:0,noeudArrivee:3,controle:[],largeur:10.4,voies:2,vmax:60,surface:`bitume`,importance:2},{id:`ville-o2`,nom:`Avenue de l'Ouest`,zone:`Port-Azur — Ouest`,noeudDepart:3,noeudArrivee:6,controle:[],largeur:10.4,voies:2,vmax:60,surface:`bitume`,importance:2},{id:`ville-m1`,nom:`Cours Central`,zone:`Centre-Ville (Port-Azur)`,noeudDepart:1,noeudArrivee:4,controle:[],largeur:11,voies:2,vmax:60,surface:`bitume`,importance:2},{id:`ville-m2`,nom:`Cours Central (Dalles)`,zone:`Vieux Port-Azur (Dalles)`,noeudDepart:4,noeudArrivee:7,controle:[],largeur:9,voies:2,vmax:50,surface:`paves`,importance:3},{id:`ville-e1`,nom:`Avenue des Pins`,zone:`Port-Azur — Est`,noeudDepart:2,noeudArrivee:5,controle:[],largeur:10.4,voies:2,vmax:60,surface:`bitume`,importance:2},{id:`ville-e2`,nom:`Avenue des Pins`,zone:`Port-Azur — Est`,noeudDepart:5,noeudArrivee:8,controle:[],largeur:10.4,voies:2,vmax:60,surface:`bitume`,importance:2},{id:`circuit-stands`,nom:`Ligne droite des Stands`,zone:`Autodrome d'Azur (Circuit)`,noeudDepart:9,noeudArrivee:10,controle:[[2150+i(15),1920+i(15)]],largeur:11.5,voies:2,vmax:220,surface:`bitume`,importance:1},{id:`circuit-esses`,nom:`S Rapides de l'Est`,zone:`Autodrome d'Azur (Circuit)`,noeudDepart:10,noeudArrivee:11,controle:[[2980+i(15),2450+i(15)],[2680+i(15),2820+i(15)]],largeur:11.5,voies:2,vmax:220,surface:`bitume`,importance:1},{id:`circuit-chicane`,nom:`Chicane du Paddock`,zone:`Autodrome d'Azur (Circuit)`,noeudDepart:11,noeudArrivee:9,controle:[[1750+i(15),2920+i(15)],[1500+i(15),2550+i(15)]],largeur:11.5,voies:2,vmax:220,surface:`bitume`,importance:1},{id:`a1-port`,nom:`Autoroute A1 (Port)`,zone:`Autoroute A1`,noeudDepart:12,noeudArrivee:13,controle:[[-100,3420+i(25)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-droite`,nom:`Autoroute A1 (Ligne Droite)`,zone:`Autoroute A1 — Ligne Droite`,noeudDepart:13,noeudArrivee:14,controle:[],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-est-sud`,nom:`Autoroute A1 (Plage Est)`,zone:`Autoroute A1 — Littoral`,noeudDepart:14,noeudArrivee:15,controle:[[3980+i(30),2520+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-est`,nom:`Autoroute A1 (Côte Est)`,zone:`Autoroute A1 — Forêt`,noeudDepart:15,noeudArrivee:16,controle:[[4320+i(30),180+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-glaciers`,nom:`Autoroute A1 (Glaciers)`,zone:`Autoroute A1 — Nord-Est`,noeudDepart:16,noeudArrivee:17,controle:[[3980+i(30),-2180+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-nord-est`,nom:`Autoroute A1 (Belvédère)`,zone:`Autoroute A1 — Nord`,noeudDepart:17,noeudArrivee:18,controle:[[2280+i(30),-3680+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-nord-ouest`,nom:`Autoroute A1 (Canyon Nord)`,zone:`Autoroute A1 — Canyon`,noeudDepart:18,noeudArrivee:19,controle:[[-920+i(30),-3820+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-canyon`,nom:`Autoroute A1 (Rocade Ouest)`,zone:`Autoroute A1 — Canyon`,noeudDepart:19,noeudArrivee:20,controle:[[-3620+i(35),-2250+i(35)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-phare`,nom:`Autoroute A1 (Cap du Phare)`,zone:`Autoroute A1 — Cap`,noeudDepart:20,noeudArrivee:21,controle:[[-3980+i(30),820+i(30)]],largeur:14.8,voies:4,vmax:130,surface:`bitume`,importance:1},{id:`a1-viaduc-o`,nom:`Autoroute A1 (Accès Viaduc O)`,zone:`Cap du Phare`,noeudDepart:21,noeudArrivee:22,controle:[],largeur:14.2,voies:4,vmax:120,surface:`bitume`,importance:1},{id:`grand-viaduc`,nom:`Grand Viaduc de la Baie`,zone:`Grand Viaduc (A1)`,noeudDepart:22,noeudArrivee:23,controle:[[q(d[22].x,d[23].x,.35),q(d[22].z,d[23].z,.35)+55],[q(d[22].x,d[23].x,.65),q(d[22].z,d[23].z,.65)+45]],largeur:13.8,voies:4,vmax:130,surface:`bitume`,importance:1,niveau:1,hauteurViaduc:30},{id:`a1-viaduc-e`,nom:`Autoroute A1 (Accès Viaduc E)`,zone:`Échangeur Port`,noeudDepart:23,noeudArrivee:12,controle:[],largeur:14.2,voies:4,vmax:120,surface:`bitume`,importance:1},{id:`bretelle-port`,nom:`Voie Express du Port`,zone:`Échangeur Port`,noeudDepart:6,noeudArrivee:12,controle:[[-640,2450]],largeur:10.6,voies:2,vmax:100,surface:`bitume`,importance:1},{id:`bretelle-sud`,nom:`Avenue de l'Échangeur Sud`,zone:`Échangeur Sud A1`,noeudDepart:7,noeudArrivee:13,controle:[[220,2600]],largeur:10.6,voies:2,vmax:100,surface:`bitume`,importance:1},{id:`acces-autodrome`,nom:`Avenue de l'Autodrome`,zone:`Accès Autodrome`,noeudDepart:8,noeudArrivee:9,controle:[[1050,1920]],largeur:10.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`autodrome-sud`,nom:`Route du Sud (Circuit)`,zone:`Sud Autodrome`,noeudDepart:11,noeudArrivee:13,controle:[[1350,3260]],largeur:9.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`autodrome-plage`,nom:`Route de la Plage`,zone:`Plage Sud-Est`,noeudDepart:11,noeudArrivee:14,controle:[[2820,3220]],largeur:9.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`autodrome-dunes`,nom:`Route des Dunes`,zone:`Cap des Dunes`,noeudDepart:10,noeudArrivee:15,controle:[[3480,1720]],largeur:9.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`valpin-autodrome`,nom:`Nationale des Pins`,zone:`Forêt des Pins`,noeudDepart:30,noeudArrivee:10,controle:[[2880,1120]],largeur:9.4,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`bretelle-ouest`,nom:`Chemin des Oliviers`,zone:`Collines Ouest`,noeudDepart:3,noeudArrivee:24,controle:[[-1250,1180+i(25)]],largeur:9,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`corniche-phare`,nom:`Corniche du Phare`,zone:`Cap du Phare`,noeudDepart:24,noeudArrivee:21,controle:[[-2720,1520+i(25)]],largeur:8.8,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`collines-ouest`,nom:`Route de l'Ouest`,zone:`Collines Ouest`,noeudDepart:24,noeudArrivee:20,controle:[[-3050,350+i(25)]],largeur:8.6,voies:2,vmax:90,surface:`bitume`,importance:3},{id:`route-canyon-est`,nom:`Route du Canyon`,zone:`Canyon Ocre`,noeudDepart:24,noeudArrivee:25,controle:[[-2280+i(25),-150+i(25)]],largeur:8.8,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`canyon-ouest`,nom:`Gorges de Roc-Rouge`,zone:`Canyon Ocre`,noeudDepart:25,noeudArrivee:20,controle:[[-3400,-1020+i(25)]],largeur:8.4,voies:2,vmax:85,surface:`bitume`,importance:3},{id:`canyon-nord`,nom:`Route du Plateau Ocre`,zone:`Canyon Ocre`,noeudDepart:25,noeudArrivee:19,controle:[[-2620+i(25),-2480+i(25)]],largeur:8.8,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`coteaux-no`,nom:`Route des Coteaux`,zone:`Coteaux Nord-Ouest`,noeudDepart:0,noeudArrivee:25,controle:[[-1550+i(25),-350+i(25)]],largeur:8.4,voies:2,vmax:90,surface:`bitume`,importance:3},{id:`liaison-canyon-col`,nom:`Route des Crêtes Ouest`,zone:`Canyon Ocre`,noeudDepart:25,noeudArrivee:26,controle:[[-1520+i(30),-1680+i(25)]],largeur:9.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`vallee-no-a1`,nom:`Route du Belvédère Ouest`,zone:`Massif Nord-Ouest`,noeudDepart:26,noeudArrivee:19,controle:[[-1380+i(30),-2650+i(25)]],largeur:8.8,voies:2,vmax:90,surface:`bitume`,importance:3},{id:`vallee-nord`,nom:`Nationale du Nord`,zone:`Vallée du Nord`,noeudDepart:1,noeudArrivee:26,controle:[[-180+i(25),-520]],largeur:9.6,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`vallee-verte`,nom:`Route de la Vallée Verte`,zone:`Vallée Verte`,noeudDepart:2,noeudArrivee:26,controle:[[400+i(25),-450]],largeur:8.8,voies:2,vmax:90,surface:`bitume`,importance:3},{id:`acces-belvedere`,nom:`Route du Belvédère`,zone:`Vallée du Nord`,noeudDepart:26,noeudArrivee:18,controle:[[160+i(25),-2780]],largeur:9.2,voies:2,vmax:100,surface:`bitume`,importance:2},{id:`col-alpin`,nom:`Col des Cimes (10 Lacets)`,zone:`Col des Cimes`,noeudDepart:26,noeudArrivee:27,controle:p,largeur:8.4,voies:2,vmax:80,surface:`bitume`,importance:2},{id:`crete-nord`,nom:`Route des Sommets Nord`,zone:`Massif Alpin`,noeudDepart:27,noeudArrivee:18,controle:[[1380+i(25),-3120+i(25)]],largeur:8.6,voies:2,vmax:85,surface:`bitume`,importance:3},{id:`descente-glaciers`,nom:`Lacets des Glaciers`,zone:`Massif Alpin`,noeudDepart:27,noeudArrivee:17,controle:m,largeur:8.4,voies:2,vmax:80,surface:`bitume`,importance:2},{id:`col-est-haut`,nom:`Balcon des Cimes`,zone:`Massif Alpin`,noeudDepart:27,noeudArrivee:28,controle:[[q(d[27].x,d[28].x,.5)+45,q(d[27].z,d[28].z,.5)]],largeur:8.6,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`galerie-alps`,nom:`Galerie des Roches`,zone:`Galerie des Roches`,noeudDepart:28,noeudArrivee:29,controle:[[q(d[28].x,d[29].x,.5)+18,q(d[28].z,d[29].z,.5)]],largeur:8.6,voies:2,vmax:80,surface:`bitume`,importance:2,niveau:-1},{id:`descente-foret`,nom:`Descente des Sapins`,zone:`Forêt des Pins`,noeudDepart:29,noeudArrivee:30,controle:[[2920+i(20),-380]],largeur:9,voies:2,vmax:90,surface:`bitume`,importance:2},{id:`corniche-est`,nom:`Route des Sapins Est`,zone:`Forêt des Pins`,noeudDepart:29,noeudArrivee:16,controle:[[3460+i(20),-980+i(20)]],largeur:8.8,voies:2,vmax:95,surface:`bitume`,importance:2},{id:`route-valpin`,nom:`Route de Val-Pin`,zone:`Vallée des Pins`,noeudDepart:2,noeudArrivee:30,controle:[[1400+i(25),320+i(25)],[2200+i(25),220+i(25)]],largeur:9,voies:2,vmax:95,surface:`bitume`,importance:2},{id:`valpin-dunes`,nom:`Traversée des Dunes`,zone:`Forêt — Littoral`,noeudDepart:30,noeudArrivee:15,controle:[[3580+i(25),760+i(25)]],largeur:9,voies:2,vmax:95,surface:`bitume`,importance:2},{id:`rallye-gravier`,nom:`Spéciale Rallye Forêt`,zone:`Spéciale Rallye (Gravier)`,noeudDepart:5,noeudArrivee:30,controle:h,largeur:7,voies:2,vmax:90,surface:`gravier`,importance:4},{id:`piste-terre`,nom:`Piste des Crêtes 4×4`,zone:`Piste Tout-Terrain (Terre)`,noeudDepart:30,noeudArrivee:27,controle:g,largeur:6,voies:1,vmax:65,surface:`terre`,importance:5}].map(e=>x2(e,d[e.noeudDepart],d[e.noeudArrivee],a)),v=_.reduce((e,t)=>e+t.points[t.points.length-1].s,0),y=new Map;for(let e of _){let t=e.largeur/2;for(let n=0;n<e.points.length;n+=2){let r=e.points[n],i=`${Math.floor(r.x/60)},${Math.floor(r.z/60)}`,a=y.get(i);a?a.push({x:r.x,z:r.z,demi:t}):y.set(i,[{x:r.x,z:r.z,demi:t}])}}let b=(e,t)=>{let n=Math.floor(e/60),r=Math.floor(t/60),i=1/0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=y.get(`${n+a},${r+o}`);if(s)for(let n of s){let r=Math.hypot(e-n.x,t-n.z)-n.demi;r<i&&(i=r)}}return i},x=(e,t,n,r,i,a=1)=>{let o=_.find(e=>e.id===n)??_[0],s=o.points[Math.floor(o.points.length*r)],c=o.largeur/2+6.4;return{id:e,nom:t,x:s.x-s.tz*c*a,z:s.z+s.tx*c*a,cap:Math.atan2(s.tx,-s.tz),marque:`Relais`,prixEssence:i}},S=[x(`st-ville`,`Station Port-Azur`,`ville-m1`,.55,1.84,1),x(`st-auto`,`Station Paddock Autodrome`,`acces-autodrome`,.72,1.94,1),x(`st-droite`,`Aire A1 Ligne Droite`,`a1-droite`,.5,1.98,1),x(`st-port`,`Relais du Port`,`bretelle-port`,.58,1.87,1),x(`st-phare`,`Aire du Phare`,`a1-phare`,.52,1.93,1),x(`st-canyon`,`Station Roc-Rouge`,`a1-canyon`,.5,1.96,1),x(`st-belv`,`Aire du Belvédère`,`a1-nord-ouest`,.45,2.01,-1),x(`st-col`,`Relais du Col`,`col-alpin`,.88,2.06,1),x(`st-glaciers`,`Aire des Glaciers`,`a1-glaciers`,.48,2.02,-1),x(`st-foret`,`Relais de Val-Pin`,`valpin-autodrome`,.35,1.91,-1)],C=(e,t,n,r,i,a=-1)=>{let o=_.find(e=>e.id===n)??_[0],s=o.points[Math.floor(o.points.length*r)],c=o.largeur/2+6.8;return{id:e,nom:t,specialite:i,x:s.x-s.tz*c*a,z:s.z+s.tx*c*a,cap:Math.atan2(s.tx,-s.tz)}},w=[C(`gar-ville`,`Atelier Port-Azur`,`ville-s1`,.48,`Ville & Sport`,-1),C(`gar-auto`,`Box Prépa Autodrome`,`circuit-stands`,.25,`Circuit & Chrono`,1),C(`gar-port`,`Garage du Port & A1`,`bretelle-sud`,.48,`Vitesse & Turbo`,-1),C(`gar-canyon`,`Atelier Roc-Rouge`,`route-canyon-est`,.55,`Raid & 4×4`,1),C(`gar-cimes`,`Atelier des Cimes`,`vallee-nord`,.65,`Col & Rallye`,-1)],T=(e,t,n,r,i,a=1)=>{let o=_.find(e=>e.id===n)??_[0],s=o.points[Math.floor(o.points.length*r)],c=o.largeur/2+3.4;return{id:e,nom:t,zone:o.zone,x:s.x-s.tz*c*a,z:s.z+s.tx*c*a,cap:Math.atan2(s.tx,-s.tz),difficulte:i}},E=[T(`rel-ville`,`Dépôt Port-Azur`,`ville-n1`,.55,1,-1),T(`rel-port`,`Entrepôt du Port`,`bretelle-port`,.3,1,-1),T(`rel-auto`,`Logistique Autodrome`,`acces-autodrome`,.45,1.05,-1),T(`rel-a1`,`Hub A1 Sud`,`a1-port`,.55,1,-1),T(`rel-plage`,`Relais Plage Sud-Est`,`a1-est-sud`,.45,1.1,1),T(`rel-dunes`,`Comptoir des Dunes`,`a1-est`,.55,1.15,-1),T(`rel-phare`,`Comptoir du Phare`,`corniche-phare`,.72,1.15,-1),T(`rel-canyon`,`Relais Roc-Rouge`,`route-canyon-est`,.3,1.25,-1),T(`rel-belv`,`Relais du Belvédère`,`a1-nord-est`,.55,1.3,1),T(`rel-foret`,`Scierie de la Forêt`,`rallye-gravier`,.52,1.35,-1),T(`rel-col`,`Refuge du Col`,`col-alpin`,.8,1.45,-1),T(`rel-glaciers`,`Base des Glaciers`,`a1-glaciers`,.72,1.4,1)],D=[],O=[0xe9dcc2,0xdccbb0,0xd2d7da,0xe8d5b8,0xdfc4a8],k=[0xdde1e6,0xcfd5dc,0xe4ddd1,0xc8cfd8,0xdad0c5],A=[0xb5533c,0x9c4a38,5661812,8015419],j=(e,t,n,r=7.5)=>!(b(e,t)<n+r||S.some(r=>Math.hypot(e-r.x,t-r.z)<n+16)||w.some(r=>Math.hypot(e-r.x,t-r.z)<n+18)||E.some(r=>Math.hypot(e-r.x,t-r.z)<n+13)||D.some(r=>Math.hypot(e-r.x,t-r.z)<n+Math.hypot(r.largeur,r.profondeur)/2+4.5)||a(e,t)<3),ee=[[(d[0].x+d[4].x)/2,(d[0].z+d[4].z)/2],[(d[1].x+d[5].x)/2,(d[1].z+d[5].z)/2],[(d[3].x+d[7].x)/2,(d[3].z+d[7].z)/2],[(d[4].x+d[8].x)/2,(d[4].z+d[8].z)/2]];for(let[e,t]of ee)for(let n=-200;n<=200;n+=58)for(let i=-190;i<=190;i+=58){let a=Math.abs(n)>=170||Math.abs(i)>=160,o=e+n,s=t+i,c=Math.hypot(o-d[4].x,s-d[4].z)<420&&(a||r()<.72);if(!a&&r()<.25)continue;let l=c?24+r()*10:14+r()*6,u=c?18+r()*8:13+r()*5,f=Math.abs(n)>=170&&Math.abs(i)<160?Math.PI/2:0;j(o,s,Math.hypot(l,u)/2,9.5)&&D.push({x:o,z:s,cap:f,largeur:l,profondeur:u,hauteur:c?13+r()*18:5.2+r()*3.8,mur:c?k[Math.floor(r()*k.length)]:O[Math.floor(r()*O.length)],toit:c?4674145:A[Math.floor(r()*A.length)],style:c?`immeuble`:`maison`})}j(d[1].x+38,d[1].z-38,6,8)&&D.push({x:d[1].x+38,z:d[1].z-38,cap:0,largeur:9,profondeur:9,hauteur:22,mur:0xebe0ca,toit:4937832,style:`clocher`});let M=(e,t,n,i,a,o=!1)=>{let s=i;for(let c=0;c<i*8&&s>0;c++){let i=r()*Math.PI*2,c=32+r()*n,l=e+Math.cos(i)*c,u=t+Math.sin(i)*c,d=a===`hangar`?16+r()*10:9+r()*5,f=a===`hangar`?22+r()*12:10+r()*5;j(l,u,Math.hypot(d,f)/2,8.5)&&(D.push({x:l,z:u,cap:o?Math.floor(r()*2)*Math.PI/2:r()*Math.PI*2,largeur:d,profondeur:f,hauteur:a===`hangar`?7.5:4.5+r()*3.8,mur:a===`hangar`?0xcfd6d8:O[Math.floor(r()*O.length)],toit:a===`hangar`?5661812:A[Math.floor(r()*A.length)],style:a}),s--)}};M(d[12].x,d[12].z-120,260,10,`hangar`,!0),M(d[9].x+120,d[9].z+180,220,6,`hangar`,!0),M(d[25].x,d[25].z,260,10,`maison`,!1),M(d[30].x,d[30].z,260,10,`maison`,!1),D.push({x:d[21].x-105,z:d[21].z+90,cap:0,largeur:6,profondeur:6,hauteur:28,mur:0xf4efe2,toit:0xd8372f,style:`phare`}),j(d[27].x-42,d[27].z-32,9,8)&&D.push({x:d[27].x-42,z:d[27].z-32,cap:.35,largeur:14,profondeur:10,hauteur:5.8,mur:0x9c7f5e,toit:4936542,style:`refuge`});let N=(e,t,n,r,i)=>{let a=_.find(e=>e.id===n)??_[0],o=a.points[Math.floor(a.points.length*r)],s=a.voies>=4?3.4:a.voies>1?Math.min(2.4,a.largeur*.24):0;return{id:e,nom:t,zone:i,x:o.x-o.tz*s,z:o.z+o.tx*s,cap:Math.atan2(o.tx,-o.tz)}};return{id:t,nom:n,graine:e,rayon:_2,altitudeBase:0,routes:_,batiments:D,stations:S,garages:w,relais:E,departs:[N(`ville`,`Port-Azur (Centre)`,`ville-m1`,.72,`Centre-Ville (Port-Azur)`),N(`autodrome`,`Autodrome (Circuit)`,`circuit-stands`,.12,`Autodrome d'Azur (Circuit)`),N(`autoroute`,`Ligne droite A1`,`a1-droite`,.1,`Autoroute A1 — Ligne Droite`),N(`viaduc`,`Grand Viaduc`,`grand-viaduc`,.12,`Grand Viaduc (A1)`),N(`col`,`Col des Cimes`,`col-alpin`,.08,`Col des Cimes`),N(`canyon`,`Canyon Roc-Rouge`,`a1-canyon`,.45,`Autoroute A1 — Canyon`),N(`foret`,`Forêt Val-Pin`,`descente-foret`,.7,`Forêt des Pins`),N(`rallye`,`Spéciale Rallye`,`rallye-gravier`,.08,`Spéciale Rallye (Gravier)`),N(`terre`,`Piste 4×4 / Trail`,`piste-terre`,.08,`Piste Tout-Terrain (Terre)`)],noeuds:l,longueurTotale:v,hauteurNaturelle:a,lireBiome:o}}var C2={bitume:{sec:1,pluie:.65,roul:.015},paves:{sec:.88,pluie:.56,roul:.02},gravier:{sec:.72,pluie:.5,roul:.036},terre:{sec:.58,pluie:.38,roul:.052}};function w2(e,t=()=>!1){let n=new Map;e.routes.forEach((e,t)=>{for(let r=0;r<e.points.length-1;r++){let i=e.points[r],a=e.points[r+1],o=Math.floor(Math.min(i.x,a.x)/45),s=Math.floor(Math.max(i.x,a.x)/45),c=Math.floor(Math.min(i.z,a.z)/45),l=Math.floor(Math.max(i.z,a.z)/45);for(let e=o;e<=s;e++)for(let i=c;i<=l;i++){let a=`${e},${i}`,o=n.get(a);o?o.push({rIdx:t,sIdx:r}):n.set(a,[{rIdx:t,sIdx:r}])}}});let r=[];for(let t of e.routes){let e=t.largeur/2;if(t.niveau>0)for(let n=0;n<t.points.length-1;n+=2){let i=t.points[n],a=t.points[Math.min(t.points.length-1,n+2)];for(let t of[-1,1])r.push({forme:`segment`,x1:i.x-i.tz*(e+.5)*t,z1:i.z+i.tx*(e+.5)*t,x2:a.x-a.tz*(e+.5)*t,z2:a.z+a.tx*(e+.5)*t,r:.28,nom:`le parapet du viaduc`})}else if(t.surface===`bitume`&&!t.id.startsWith(`ville-`)){let n=t.id.startsWith(`circuit-`)?.0065:.011,i=t.id.startsWith(`circuit-`)?e+4.2:e+2.1;for(let e=0;e<t.points.length-3;e+=3){let a=t.points[e],o=t.points[e+3];if(Math.abs(a.courbure)<n)continue;let s=a.courbure>0?-1:1;r.push({forme:`segment`,x1:a.x-a.tz*i*s,z1:a.z+a.tx*i*s,x2:o.x-o.tz*i*s,z2:o.z+o.tx*i*s,r:.22,nom:`le rail de sécurité`})}}}for(let t of e.batiments)r.push({forme:`boite`,x:t.x,z:t.z,cap:t.cap,dl:t.largeur/2,dL:t.profondeur/2,nom:t.style===`phare`?`le phare`:t.style===`refuge`?`le refuge`:t.style===`immeuble`?`un immeuble`:`un bâtiment`});for(let t of e.stations)r.push(...h2(t));for(let t of e.garages)r.push(...hy(t));let i=new Map;for(let e of r){let{x:t,z:n,demi:r}=dy(e),a=Math.floor((t-r)/24),o=Math.floor((t+r)/24),s=Math.floor((n-r)/24),c=Math.floor((n+r)/24);for(let t=a;t<=o;t++)for(let n=s;n<=c;n++){let r=`${t},${n}`,a=i.get(r);a?a.push(e):i.set(r,[e])}}let a=(t,r)=>{let i=Math.floor(t/45),a=Math.floor(r/45),o=new Map;for(let s=i-1;s<=i+1;s++)for(let i=a-1;i<=a+1;i++){let a=n.get(`${s},${i}`);if(a)for(let{rIdx:n,sIdx:i}of a){let a=e.routes[n],s=a.points[i],c=a.points[i+1],l=c.x-s.x,u=c.z-s.z,d=l*l+u*u||1,f=K(((t-s.x)*l+(r-s.z)*u)/d,0,1),p=s.x+l*f,m=s.z+u*f,h=Math.hypot(t-p,r-m)-a.largeur/2,g=o.get(n);if(!g||h<g.distBord){let e=q(s.tx,c.tx,f),i=q(s.tz,c.tz,f),l=Math.hypot(e,i)||1,u=((t-p)*-i+(r-m)*e)/l;o.set(n,{route:a,d:u,distBord:h,y:q(s.y,c.y,f),devers:q(s.devers,c.devers,f),tx:e/l,tz:i/l})}}}let s=[],c=null;for(let e of o.values())e.distBord<24&&s.push(e),(!c||e.distBord<c.distBord)&&(c=e);return{best:c,near:s}},o=(t,n)=>{for(let r of e.stations){let i=Math.hypot(t-r.x,n-r.z);if(i<16){let t=a(r.x,r.z).best?.y??e.hauteurNaturelle(r.x,r.z);return{s:r,blend:1-J(7.5,16,i),y:t}}}return null},s=(t,n)=>{for(let r of e.garages){let i=Math.hypot(t-r.x,n-r.z);if(i<18){let t=a(r.x,r.z).best?.y??e.hauteurNaturelle(r.x,r.z);return{g:r,blend:1-J(9,18,i),y:t}}}return null},c=v2(e),l=(e,t)=>e>=c.xMin&&e<=c.xMax&&t>=c.zMin&&t<=c.zMax,u=(e,t)=>{let n=Math.max(c.xMin-e,0,e-c.xMax),r=Math.max(c.zMin-t,0,t-c.zMax);return 1-J(0,30,Math.hypot(n,r))},d=(t,n,r=a(t,n))=>{let i=q(e.hauteurNaturelle(t,n),20,u(t,n)),{best:c,near:l}=r;if(!c)return i;if(c.route.niveau>0&&Math.abs(c.d)<=c.route.largeur/2+1.4)return c.y+c.devers*K(c.d,-c.route.largeur/2,c.route.largeur/2);let d=0,f=0,p=1/0;for(let e of l){if(e.route.niveau>0)continue;e.distBord<p&&(p=e.distBord);let t=1/Math.max(.25,e.distBord+e.route.largeur/2+.5)**3,n=e.y+e.devers*K(e.d,-e.route.largeur/2,e.route.largeur/2);d+=t,f+=t*n}if(d===0)return i;let m=f/d,h=p<=4?m:q(m,i,J(4,24,p)),g=o(t,n);g&&(h=q(h,g.y,g.blend*.88));let _=s(t,n);return _&&(h=q(h,_.y,_.blend*.9)),h};return{id:e.id,nom:e.nom,rayon:e.rayon,altitudeBase:e.altitudeBase,longueurTotale:e.longueurTotale,estPiste:!1,stations:e.stations,garages:e.garages,relais:e.relais,routes:e.routes,departs:e.departs,noeuds:e.noeuds,hauteurSol:(e,t)=>d(e,t),lireSol:(n,r)=>{let i=a(n,r),c=t(),u=d(n,r,i),f=i.best;if(f&&Math.abs(f.d)<=f.route.largeur/2){let e=C2[f.route.surface];return{hauteur:u+(f.route.surface===`bitume`?.001*Math.sin(n*1.9+r*1.3):f.route.surface===`paves`?.002*Math.sin(n*2.2)*Math.cos(r*2.2):.009*Math.sin(n*2.4)*Math.cos(r*2.1)),mu:c?e.pluie:e.sec,roulement:e.roul}}let p=o(n,r);if(p&&Math.hypot(n-p.s.x,r-p.s.z)<8.5)return{hauteur:u,mu:c?.65:1,roulement:.015};let m=s(n,r);if(m&&Math.hypot(n-m.g.x,r-m.g.z)<9.8)return{hauteur:u,mu:c?.65:1,roulement:.015};if(l(n,r))return{hauteur:u,mu:c?.62:.9,roulement:.019};if(f&&f.distBord<=2.4&&f.route.niveau===0)return{hauteur:u,mu:c?.5:.72,roulement:.032};let h=e.lireBiome(n,r,u);return h===`neige`?{hauteur:u,mu:.34,roulement:.09}:h===`cote`?{hauteur:u,mu:.46,roulement:.11}:h===`canyon`||h===`montagne`?{hauteur:u,mu:c?.42:.6,roulement:.065}:{hauteur:u,mu:c?.35:.52,roulement:.075}},depart:()=>e.departs[0],recaler:(t,n)=>{let r=a(t,n).best;if(!r)return e.departs[0];let i=r.route.voies>=4?3.4:r.route.voies>1?Math.min(2.4,r.route.largeur*.24):0,o=r.d>=0?i:-i;return{x:t+(r.tx*0-r.tz*(o-r.d)),z:n+(r.tz*0+r.tx*(o-r.d)),cap:Math.atan2(r.tx,-r.tz)}},autour:(e,t)=>{let n=Math.floor(e/24),r=Math.floor(t/24),a=new Set,o=[];for(let s=n-1;s<=n+1;s++)for(let n=r-1;n<=r+1;n++){let r=i.get(`${s},${n}`);if(r)for(let n of r){if(a.has(n))continue;a.add(n);let{x:r,z:i,demi:s}=dy(n);Math.hypot(r-e,i-t)<s+6&&o.push(n)}}return o},zoneEn:(t,n)=>{let r=a(t,n);return r.best&&r.best.distBord<20?r.best.route.zone:l(t,n)?`Port-Azur`:{mer:`Large / Mer`,cote:`Littoral`,plaine:`Vallée`,foret:`Forêt des Pins`,canyon:`Canyon Ocre`,montagne:`Massif Alpin`,neige:`Sommets Enneigés`}[e.lireBiome(t,n)]},estDansEau:(e,t)=>{let n=a(e,t);return n.best&&n.best.route.niveau>0&&n.best.distBord<1.2?!1:d(e,t,n)<-.3},lireBiome:(t,n)=>e.lireBiome(t,n)}}function T2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new uo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=E2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=E2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function E2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ba(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var e4=(e={})=>new bd({roughness:.56,metalness:.14,...e}),t4=e4({vertexColors:!0}),n4=class{parts=[];ajouter(e,t,n){let r=e.index?e.toNonIndexed():e;n&&(r=r.applyMatrix4(n));let i=r.getAttribute(`position`).count,a=new W(t),o=new Float32Array(i*3);for(let e=0;e<i;e++)a.toArray(o,e*3);let s=new uo;return s.setAttribute(`position`,r.getAttribute(`position`)),s.setAttribute(`normal`,r.getAttribute(`normal`)),s.setAttribute(`color`,new ba(o,3)),this.parts.push(s),this}boite(e,t,n,r=[0,0,0]){return this.ajouter(new rl(...e),n,a4(t,r))}bille(e,t,n,r=[1,1,1],i=[0,0,0]){return this.ajouter(new cd(e,14,10),n,a4(t,i,r))}tube(e,t,n,r,i=n,a=8){let o=new H(...e),s=new H(...t),c=o.distanceTo(s),l=new tr().compose(o.clone().add(s).multiplyScalar(.5),new on().setFromUnitVectors(r4,s.clone().sub(o).normalize()),i4);return this.ajouter(new al(i,n,c,a),r,l)}courbe(e,t,n,r=20){let i=new vl(e.map(e=>new H(...e)));return this.ajouter(new ud(i,r,t,8),n)}rouleau(e,t,n,r,i=24){return this.ajouter(new al(e,e,t,i),r,a4(n,[0,0,Math.PI/2]))}tore(e,t,n,r,i=32){return this.ajouter(new ld(e,t,8,i),r,a4(n,[0,Math.PI/2,0]))}carene(e,t){let n=[],r=[];for(let[t,r,i,a,o]of e)for(let e=0;e<16;e++){let s=e/16*Math.PI*2,c=Math.cos(s),l=Math.sin(s);n.push(i*Math.sign(c)*Math.abs(c)**(2/o),r+a*Math.sign(l)*Math.abs(l)**(2/o),t)}for(let t=0;t<e.length-1;t++)for(let e=0;e<16;e++){let n=t*16+e,i=t*16+(e+1)%16;r.push(n,i,n+16,i,i+16,n+16)}for(let[t,i]of[[0,1],[e.length-1,-1]]){let a=n.length/3;n.push(0,e[t][1],e[t][0]);for(let e=0;e<16;e++){let n=t*16+e,o=t*16+(e+1)%16;i>0?r.push(a,o,n):r.push(a,n,o)}}let i=new uo;return i.setAttribute(`position`,new Ca(n,3)),i.setIndex(r),i.computeVertexNormals(),this.ajouter(i,t)}geometrie(){return T2(this.parts)}maillage(){let e=new ms(this.geometrie(),t4);return e.castShadow=e.receiveShadow=!0,e}},r4=new H(0,1,0),i4=new H(1,1,1),a4=(e,t=[0,0,0],n=[1,1,1])=>new tr().compose(new H(...e),new on().setFromEuler(new dr(...t)),new H(...n));function o4(e,t,n){let r=n.clone().sub(t),i=r.length();e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.setFromUnitVectors(r4,r.divideScalar(i)),e.scale.set(1,i,1)}function s4(e,t){let n=new ii,r=t(e.x,e.z);n.position.set(e.x,r,e.z),n.rotation.y=-e.cap;let i=new n4;i.boite([15.2,.36,13],[1.4,-.14,0],9278878),i.boite([4.2,.02,.18],[0,.05,-3.2],2383008),i.boite([4.2,.02,.18],[0,.05,3.2],2383008),i.boite([.18,.02,6.6],[-2.1,.05,0],0xf26419),i.boite([.18,.02,6.6],[2.1,.05,0],0xf26419),i.boite([3.8,5.2,10.4],[5.2,2.6,0],0xdce2e8);for(let e of[-2.4,2.4]){i.boite([.14,3.3,3.4],[3.28,1.65,e],2964043);for(let t=.6;t<=2.9;t+=.55)i.boite([.18,.06,3.3],[3.27,t,e],1910323)}i.boite([.85,1,2.4],[2.85,.5,-4.4],0xc9322c);for(let e=0;e<4;e++)i.rouleau(.36,.24,[2.75,.25+e*.25,4.5],2369068,14);i.boite([.32,3.6,.32],[2.5,1.8,-1.6],0xf26419),i.boite([.32,3.6,.32],[2.5,1.8,1.6],0xf26419);for(let e of[-4.8,4.8])i.boite([.46,4.8,.46],[-3.4,2.4,e],2372679),i.boite([.56,.65,.56],[-3.4,.35,e],0xf26419);i.boite([11.8,.48,11.4],[1.9,5.05,0],1979730),i.boite([12,.28,11.6],[1.9,4.78,0],0xf26419);for(let e of[-2.4,2.4])i.boite([4,.08,.36],[0,4.76,e],0xfff6d8);n.add(i.maillage());let a=new Co({map:function(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#162436`,n.fillRect(0,0,512,128),n.fillStyle=`#f26419`,n.fillRect(0,108,512,20),n.fillStyle=`#f5f7fa`,n.font=`800 44px system-ui, -apple-system, sans-serif`,n.textAlign=`center`,n.fillText(`GARAGE • TUNING`,256,56),n.fillStyle=`#f5b83d`,n.font=`600 26px system-ui, -apple-system, sans-serif`,n.fillText(e.nom.toUpperCase(),256,94);let r=new Ec(t);return r.colorSpace=ft,r.magFilter=o,r.minFilter=c,r.anisotropy=4,r}(e)}),s=new ms(new od(5.6,1.4),a);s.position.set(1.2,5.85,5.55);let l=s.clone();l.position.z=-5.55,l.rotation.y=Math.PI,n.add(s,l);let u=new ms(new rl(5.8,1.56,.14),e4({color:1451062}));u.position.set(1.2,5.85,5.46);let d=u.clone();return d.position.z=-5.46,n.add(u,d),n}var c4={S:0,M:1,L:2,XL:3},l4={S:1,M:2,L:4,XL:6},u4=[`S`,`M`,`L`,`XL`],d4=7.5,f4={sportive:{tailleMax:`S`,emplacements:1,poidsMaxKg:10},trail:{tailleMax:`M`,emplacements:3,poidsMaxKg:55},gt:{tailleMax:`M`,emplacements:3,poidsMaxKg:55}},p4={supercar:{tailleMax:`M`,emplacements:2,poidsMaxKg:45},berline_l6:{tailleMax:`L`,emplacements:5,poidsMaxKg:240},muscle_v8:{tailleMax:`L`,emplacements:5,poidsMaxKg:240},electrique:{tailleMax:`L`,emplacements:5,poidsMaxKg:240},"4x4":{tailleMax:`XL`,emplacements:8,poidsMaxKg:480}},m4=[1,1.35,1.75,2.25];function h4(e,t,n=0){let r=Math.max(0,Math.min(3,Math.floor(n))),i=e===`moto`?f4[t]??{tailleMax:`S`,emplacements:2,poidsMaxKg:18}:p4[t]??{tailleMax:`L`,emplacements:4,poidsMaxKg:165},a=c4[i.tailleMax];r>=2&&(a=Math.min(3,a+1));let o=+(e===`voiture`&&r===3);return{tailleMax:u4[a],emplacements:i.emplacements+r+o,poidsMaxKg:Math.round(i.poidsMaxKg*m4[r])}}function g4(e,t,n){if(c4[e.taille]>c4[n.tailleMax])return{ok:!1,raison:`Colis ${e.taille} trop gros (max ${n.tailleMax})`};let r=t.reduce((e,t)=>e+t.emplacements,0);if(r+e.emplacements>n.emplacements)return{ok:!1,raison:`Pas assez de place (${r+e.emplacements}/${n.emplacements})`};let i=t.reduce((e,t)=>e+t.poidsKg,0);return i+e.poidsKg>n.poidsMaxKg?{ok:!1,raison:`Surcharge (${i+e.poidsKg}/${n.poidsMaxKg} kg)`}:{ok:!0}}var _4={S:{titres:[`Pli express`,`Pièce injection`,`Boîtier électronique`,`Médicaments frais`,`Clés & documents`],poids:[2,8],mult:1},M:{titres:[`Équipement moto`,`Caisse outils`,`Outillage atelier`,`Colis fragile`,`Caisse vins`],poids:[14,34],mult:1.45},L:{titres:[`Jeu de pneus`,`Kit échappement`,`Pièces carrosserie`,`Caisses marché`,`Matériel son`],poids:[55,115],mult:2.05},XL:{titres:[`Palette moteur`,`Châssis tubulaire`,`Groupe électrogène`,`Chargement bois`,`Matériel chantier`],poids:[180,320],mult:2.85}},v4=class{offres=[];actives=[];livrees=0;relais=[];seq=1;graine=1337;alea(){return this.graine=this.graine*16807%0x7fffffff,this.graine/0x7fffffff}definirRelais(e){this.relais=e,this.actives=[],this.rafraichirOffres()}creerOffre(e){if(this.relais.length<2)return null;let t=Math.floor(this.alea()*this.relais.length),n=Math.floor(this.alea()*(this.relais.length-1));n>=t&&n++;let r=this.relais[t],i=this.relais[n],a=Math.max(220,Math.hypot(i.x-r.x,i.z-r.z)),o=this.alea(),s=e??(o<.34?`S`:o<.64?`M`:o<.86?`L`:`XL`),c=_4[s],l=c.titres[Math.floor(this.alea()*c.titres.length)],u=Math.round(c.poids[0]+this.alea()*(c.poids[1]-c.poids[0])),d=this.alea()<.35,f=(r.difficulte+i.difficulte)*.5,p=(120+a*.14)*c.mult*f*(d?1.25:1),m=Math.round(K(p,250,4500)/10)*10,h=Math.round(a/(s===`XL`?13:s===`L`?16:20)+18);return{id:`colis-${this.seq++}`,titre:l,taille:s,emplacements:l4[s],poidsKg:u,depart:r,arrivee:i,distanceM:Math.round(a),recompenseBase:m,tempsCible:h,fragile:d,statut:`disponible`,integrite:100,tempsEcoule:0}}rafraichirOffres(){if(this.offres=[],!(this.relais.length<2))for(let e of[`S`,`S`,`M`,`M`,`L`,`XL`]){let t=this.creerOffre(e);t&&this.offres.push(t)}}completerOffres(){for(;this.offres.length<6&&this.relais.length>=2;){let e=this.creerOffre();if(!e)break;this.offres.push(e)}}accepter(e,t){let n=this.offres.findIndex(t=>t.id===e);if(n<0)return{ok:!1,raison:`Contrat introuvable`};let r=this.offres[n],i=g4(r,this.actives,t);return i.ok?(this.offres.splice(n,1),r.statut=`a_recuperer`,r.integrite=100,r.tempsEcoule=0,this.actives.push(r),this.completerOffres(),{ok:!0}):i}abandonner(e){let t=this.actives.findIndex(t=>t.id===e);return t<0?!1:(this.actives.splice(t,1),this.completerOffres(),!0)}verifierCapacite(e){let t=[],n=[];for(let r of this.actives)g4(r,t,e).ok?t.push(r):n.push(r);return this.actives=t,n.length>0&&this.completerOffres(),n}masseTotaleEnCours(){return this.actives.reduce((e,t)=>e+(t.statut===`en_cours`?t.poidsKg:0),0)}emplacementsUtilises(){return this.actives.reduce((e,t)=>e+t.emplacements,0)}poidsReserveTotal(){return this.actives.reduce((e,t)=>e+t.poidsKg,0)}subirChocCargaison(e){if(e<=3.5)return[];let t=[];for(let n of this.actives){if(n.statut!==`en_cours`)continue;let r=n.fragile?2.2:1,i=K((e-3)*3.8*r,1,55);n.integrite=Math.max(0,Math.round(n.integrite-i)),n.fragile&&i>=8&&t.push(`Colis fragile abîmé (${n.integrite} %)`)}return t}mettreAJour(e,t,n,r){let i=[],a=[];for(let o=0;o<this.actives.length;o++){let s=this.actives[o];if(s.statut===`en_cours`&&(s.tempsEcoule+=r),s.statut===`a_recuperer`)Math.hypot(e-s.depart.x,t-s.depart.z)<=7.5&&n<2.2&&(s.statut=`en_cours`,s.tempsEcoule=0,i.push({type:`prise`,mission:s}));else if(s.statut===`en_cours`&&Math.hypot(e-s.arrivee.x,t-s.arrivee.z)<=7.5&&n<2.2){let e=Math.max(.25,s.integrite/100),t=Math.round(s.recompenseBase*e),n=s.recompenseBase-t,r=s.tempsEcoule<=s.tempsCible?Math.round(s.recompenseBase*.2):0,c=s.fragile&&s.integrite>=98?Math.round(s.recompenseBase*.15):0,l=Math.max(50,t+r+c);a.push(o),this.livrees++,i.push({type:`livree`,mission:s,gain:l,bonusRapide:r,bonusIntact:c,penaliteCasse:n})}}for(let e=a.length-1;e>=0;e--)this.actives.splice(a[e],1);return a.length>0&&this.completerOffres(),i}};function y4(e,t){let n=new ii;n.position.set(e.x,t(e.x,e.z),e.z),n.rotation.y=-e.cap;let r=new n4;r.boite([3.8,.03,.16],[0,.03,-2.8],3917513),r.boite([3.8,.03,.16],[0,.03,2.8],3917513),r.boite([.16,.03,5.7],[-1.9,.03,0],3917513),r.boite([.16,.03,5.7],[1.9,.03,0],3917513),r.boite([1.8,.18,2.6],[3.3,.09,0],0x9c7444),r.boite([.95,.85,.95],[3.1,.6,-.55],0xc89d66),r.boite([.8,.65,.85],[3.5,.5,.6],0xb88b52),r.boite([.65,.55,.65],[3.2,1.25,-.5],0xd4ae78),r.boite([.14,2.9,.14],[3.4,1.45,-1.85],2897477),n.add(r.maillage());let i=new Co({map:function(e){let t=document.createElement(`canvas`);t.width=256,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#102838`,n.fillRect(0,0,256,96),n.fillStyle=`#3bc6c9`,n.fillRect(0,76,256,20),n.fillStyle=`#ffffff`,n.font=`800 30px system-ui, -apple-system, sans-serif`,n.textAlign=`center`,n.fillText(`RELAIS COLIS`,128,38),n.fillStyle=`#f5b83d`,n.font=`600 18px system-ui, -apple-system, sans-serif`,n.fillText(e.slice(0,22),128,64);let r=new Ec(t);return r.colorSpace=ft,r.magFilter=o,r.minFilter=c,r}(e.nom)}),a=new ms(new od(2.1,.78),i);a.position.set(3.4,3.05,-1.76);let s=a.clone();return s.position.z=-1.94,s.rotation.y=Math.PI,n.add(a,s),n}var b4=10,x4=class{slots=[];constructor(e){let t=new sd(d4*.68,d4*.82,32).rotateX(-Math.PI/2),n=new al(d4*.68,d4*.74,34,24,1,!0),r=new ol(1.9,4.2,4).rotateX(Math.PI);for(let i=0;i<b4;i++){let i=new Co({color:3917513,transparent:!0,opacity:.78,side:2,depthWrite:!1}),a=new Co({color:3917513,transparent:!0,opacity:.16,side:2,depthWrite:!1}),o=new Co({color:3917513}),s=new ms(t,i),c=new ms(n,a);c.position.y=17;let l=new ms(r,o);l.position.y=11;let u=new ii;u.add(s,c,l),u.visible=!1,e.add(u),this.slots.push({groupe:u,anneau:s,colonne:c,fleche:l,matAnneau:i,matColonne:a,matFleche:o})}}suivre(e,t,n){let r=0;for(let i of e){if(r>=b4)break;let e=this.slots[r++],a=i.statut===`a_recuperer`,o=a?i.depart:i.arrivee,s=a?3917513:0xf5b83d;e.matAnneau.color.setHex(s),e.matColonne.color.setHex(s),e.matFleche.color.setHex(s),e.groupe.position.set(o.x,t(o.x,o.z)+.12,o.z),e.fleche.position.y=9.5+Math.sin(n*3.4+r)*1.4,e.fleche.rotation.y=n*1.8;let c=1+Math.sin(n*4.2+r)*.06;e.anneau.scale.setScalar(c),e.groupe.visible=!0}for(let e=r;e<b4;e++)this.slots[e].groupe.visible=!1}};function S4(e,t){let n=new ii,r=t(e.x,e.z);n.position.set(e.x,r,e.z),n.rotation.y=-e.cap;let i=new n4;i.boite([8.4,.06,12.2],[0,.01,0],0x9fa3a8),i.boite([3.2,.015,.14],[0,.045,-2.5],0xf2b53c),i.boite([3.2,.015,.14],[0,.045,2.5],0xf2b53c),i.boite([.14,.015,5.1],[-1.6,.045,0],0xf2b53c),i.boite([.14,.015,5.1],[1.6,.045,0],0xf2b53c);for(let e of[-3.1,3.2])for(let t of[-4.2,4.2])i.boite([.38,4.1,.38],[e,2.05,t],0xd8dce2),i.boite([.46,.45,.46],[e,.25,t],0xf2b53c);i.boite([8.4,.36,10.6],[.05,4.25,0],0xf4efe2),i.boite([8.54,.32,10.74],[.05,4.55,0],0xd8372f),i.boite([8.6,.14,10.8],[.05,4.32,0],2969471),i.boite([1.8,.05,3.4],[0,4.06,0],0xfff6d0),i.boite([.9,.18,4.6],[-3.1,.09,0],8093832);for(let e of[-1.25,1.25])i.boite([.52,1.65,.62],[-3.1,1,e],0xf4efe2),i.boite([.54,.34,.64],[-3.1,1.68,e],0xd8372f),i.boite([.56,.12,.66],[-3.1,1.44,e],2969471),i.boite([.56,.24,.36],[-3.1,1.18,e],1451056),i.boite([.1,.45,.08],[-2.78,1.05,e+.12],1908776),i.courbe([[-2.8,1.22,e+.22],[-2.68,.78,e+.28],[-2.82,.62,e+.05]],.025,1908776,8);i.boite([.18,1.8,.18],[3.5,.9,5.2],3752014),i.boite([1.28,1.88,.22],[3.5,2.35,5.2],1908784),i.boite([.6,.6,.6],[3.5,.32,5.2],3752014);let a=i.maillage();n.add(a);let s=new Co({map:function(e){let t=document.createElement(`canvas`);t.width=48,t.height=72;let n=t.getContext(`2d`);n.fillStyle=`#1d2030`,n.fillRect(0,0,48,72),n.fillStyle=`#d8372f`,n.fillRect(2,2,44,16),n.fillStyle=`#f4efe2`,n.font=`bold 9px monospace`,n.textAlign=`center`,n.fillText(`ESSENCE`,24,13),n.fillStyle=`#0e151d`,n.fillRect(4,24,40,20),n.fillStyle=`#7fc97a`,n.font=`bold 11px monospace`;let r=e.prixEssence?`${e.prixEssence.toFixed(2).replace(`.`,`,`)}€`:`SP95`;n.fillText(r,24,38),n.fillStyle=`#f2b53c`,n.fillRect(4,50,40,14),n.fillStyle=`#1d2030`,n.font=`bold 8px monospace`,n.fillText(`24H/24`,24,60);let i=new Ec(t);return i.colorSpace=ft,i.magFilter=i.minFilter=o,i.generateMipmaps=!1,i}(e)}),c=new ms(new od(1.18,1.78),s);c.position.set(3.5,2.35,5.32);let l=c.clone();l.position.z=5.08,l.rotation.y=Math.PI,n.add(c,l);let u=new ms(new rl(2.2,.12,.06),e4({color:0xfff4c2}));return u.position.set(0,4.35,5.4),n.add(u),n}var C4=240,w4=24,T4=4,E4=110,e3=3,t3=700,n3={mer:[.16,.34,.42],cote:[.86,.8,.6],plaine:[.49,.65,.31],foret:[.3,.49,.25],canyon:[.76,.48,.3],montagne:[.54,.53,.5],neige:[.94,.96,.99]};function r3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function i3(e){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`);if(e===`bitume`){n.fillStyle=`#444952`,n.fillRect(0,0,256,256);for(let e=0;e<6500;e++){let e=56+Math.floor(Math.random()*28);n.fillStyle=`rgb(${e},${e+2},${e+6})`,n.fillRect(Math.random()*256,Math.random()*256,2,2)}n.fillStyle=`rgba(244,242,235,0.90)`,n.fillRect(8,0,6,256),n.fillRect(242,0,6,256),n.fillRect(125,22,6,92),n.fillRect(125,150,6,92)}else if(e===`paves`){n.fillStyle=`#aba598`,n.fillRect(0,0,256,256);for(let e=0;e<256;e+=32){let t=e/32%2==0?0:24;for(let r=-24;r<256;r+=48){let i=166+Math.floor(Math.random()*18);n.fillStyle=`rgb(${i+4},${i+1},${i-7})`,n.fillRect(r+t+1,e+1,46,30)}}n.fillStyle=`rgba(110,104,95,0.22)`;for(let e=0;e<256;e+=32)n.fillRect(0,e,256,1);n.fillStyle=`rgba(246,244,238,0.65)`,n.fillRect(10,0,5,256),n.fillRect(241,0,5,256)}else if(e===`gravier`){n.fillStyle=`#b2a186`,n.fillRect(0,0,256,256);for(let e=0;e<5500;e++){let e=140+Math.floor(Math.random()*52);n.fillStyle=`rgb(${e+12},${e+2},${e-16})`,n.fillRect(Math.random()*256,Math.random()*256,3,2)}n.fillStyle=`rgba(120,104,84,0.26)`,n.fillRect(48,0,34,256),n.fillRect(174,0,34,256)}else{n.fillStyle=`#8a6846`,n.fillRect(0,0,256,256);for(let e=0;e<4800;e++){let e=92+Math.floor(Math.random()*48);n.fillStyle=`rgb(${e+26},${e+6},${e-18})`,n.fillRect(Math.random()*256,Math.random()*256,3,3)}n.fillStyle=`rgba(68,46,26,0.30)`,n.fillRect(52,0,38,256),n.fillRect(166,0,38,256)}let r=new Ec(t);return r.colorSpace=ft,r.wrapS=er,r.wrapT=er,r.magFilter=o,r.minFilter=c,r.anisotropy=8,r}function a3(e,t){let n=new ii;n.position.set(e.x,t,e.z),n.rotation.y=-e.cap;let r=new n4;if(e.style===`phare`){r.rouleau(4.4,1.2,[0,.5,0],8420986,14);for(let e=0;e<6;e++){let t=q(2.8,1.8,e/6),n=q(2.8,1.8,(e+1)/6),i=1+e*3.8;r.tube([0,i,0],[0,i+3.8,0],t,e%2==0?0xf4efe2:0xc93b2f,n,16)}r.tube([0,23.8,0],[0,24.5,0],2.3,2500916,2.3,16),r.bille(1.75,[0,26.8,0],0xc93b2f,[1,.72,1]),n.add(r.maillage());let e=new ms(new al(1.45,1.45,2.2,14),new Co({color:0xfff3b0}));return e.position.y=25.5,n.add(e),n}if(e.style===`clocher`){r.boite([e.largeur,e.hauteur,e.profondeur],[0,e.hauteur/2-.5,0],e.mur),r.boite([e.largeur*1.12,.55,e.profondeur*1.12],[0,e.hauteur-.3,0],3883340);let t=new ol(e.largeur*.62,8.2,4).rotateY(Math.PI/4);return r.ajouter(t,e.toit,new tr().makeTranslation(0,e.hauteur+3.8,0)),r.boite([2.4,2.4,.15],[0,e.hauteur-2.8,e.profondeur/2+.08],0xf4efe2),r.boite([2.4,2.4,.15],[0,e.hauteur-2.8,-e.profondeur/2-.08],0xf4efe2),n.add(r.maillage()),n}if(e.style===`immeuble`){r.boite([e.largeur,e.hauteur+2.5,e.profondeur],[0,(e.hauteur-2.5)/2,0],e.mur),r.boite([e.largeur+.25,3.2,e.profondeur+.25],[0,1.6,0],5397094),r.boite([e.largeur+.7,.8,e.profondeur+.7],[0,e.hauteur+.28,0],e.toit),r.boite([e.largeur*.42,1.8,e.profondeur*.36],[e.largeur*.14,e.hauteur+1.35,-e.profondeur*.12],6055282);let t=Math.max(2,Math.floor((e.hauteur-3.6)/3.1)),i=Math.max(2,Math.floor(e.largeur/3.4));for(let n=0;n<t;n++){let t=4.5+n*3;if(t>e.hauteur-1.2)break;for(let a=0;a<i;a++){let o=-e.largeur*.38+(i>1?a/(i-1)*e.largeur*.76:0),s=(n+a)%5==0?6456742:2899796;r.boite([1.45,1.6,.16],[o,t,e.profondeur/2+.04],s),r.boite([1.45,1.6,.16],[o,t,-e.profondeur/2-.04],s)}}let a=Math.max(2,Math.floor(e.profondeur/3.4));for(let n=0;n<t;n++){let t=4.5+n*3;if(t>e.hauteur-1.2)break;for(let i=0;i<a;i++){let o=-e.profondeur*.38+(a>1?i/(a-1)*e.profondeur*.76:0),s=(n+i)%4==0?6456742:2899796;r.boite([.16,1.6,1.45],[e.largeur/2+.04,t,o],s),r.boite([.16,1.6,1.45],[-e.largeur/2-.04,t,o],s)}}return n.add(r.maillage()),n}r.boite([e.largeur,e.hauteur+2.6,e.profondeur],[0,(e.hauteur-2.6)/2,0],e.mur);let i=e.largeur*.56,a=e.profondeur*.56,o=e.style===`hangar`?1.6:2.8,s=new al(.1,i,a*2,4).rotateX(Math.PI/2).scale(1.42,o/i,1);r.ajouter(s,e.toit,new tr().makeTranslation(0,e.hauteur+o*.42,0));let c=Math.max(1,Math.floor(e.largeur/3.4));for(let t=0;t<c;t++){let n=-e.largeur*.32+(c>1?t/(c-1)*e.largeur*.64:0);r.boite([1.1,1.25,.14],[n,e.hauteur*.55,e.profondeur/2+.04],3492448),r.boite([1.1,1.25,.14],[n,e.hauteur*.55,-e.profondeur/2-.04],3492448)}return n.add(r.maillage()),n}var o3=class{groupe=new ii;donnees;carte;zoneVille;matTerrain;matRoutes;matAutoroute;matAccotement;matVibreur;matEsplanade;matTalus;matVeg;geoPin;geoArbre;geoCypres;geoRoc;textures=[];eau;chunks=new Map;grilleRouteSeg=new Map;grilleObjets=new Map;tick=0;geometriesDispose=[];materiauxDispose=[];constructor(e,t){this.donnees=e,this.carte=t,this.zoneVille=v2(e);for(let t of e.routes){if(t.niveau>0)continue;let e=t.largeur/2,n=e+24;for(let r=0;r<t.points.length-1;r++){let i=t.points[r],a=t.points[r+1],o=Math.floor((Math.min(i.x,a.x)-n)/40),s=Math.floor((Math.max(i.x,a.x)+n)/40),c=Math.floor((Math.min(i.z,a.z)-n)/40),l=Math.floor((Math.max(i.z,a.z)+n)/40),u={x1:i.x,z1:i.z,y1:i.y,x2:a.x,z2:a.z,y2:a.y,demi:e};for(let e=o;e<=s;e++)for(let t=c;t<=l;t++){let n=`${e},${t}`,r=this.grilleRouteSeg.get(n);r?r.push(u):this.grilleRouteSeg.set(n,[u])}}}let n=(e,t,n)=>{let r=`${Math.floor(e/80)},${Math.floor(t/80)}`,i=this.grilleObjets.get(r);i?i.push({x:e,z:t,r:n}):this.grilleObjets.set(r,[{x:e,z:t,r:n}])};for(let t of e.stations)n(t.x,t.z,20);for(let t of e.garages)n(t.x,t.z,22);for(let t of e.relais)n(t.x,t.z,15);for(let t of e.batiments)n(t.x,t.z,Math.hypot(t.largeur,t.profondeur)/2+8);this.matTerrain=new bd({vertexColors:!0,roughness:.94,metalness:.01,side:0}),this.matTalus=new bd({vertexColors:!0,roughness:.94,metalness:.01,side:2}),this.materiauxDispose.push(this.matTerrain,this.matTalus);let r=[`bitume`,`paves`,`gravier`,`terre`];this.matRoutes={};for(let e of r){let t=i3(e);this.textures.push(t);let n=new bd({map:t,roughness:e===`bitume`?.72:.88,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.matRoutes[e]=n,this.materiauxDispose.push(n)}let i=function(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#3e434d`,t.fillRect(0,0,512,256);for(let e=0;e<9e3;e++){let e=50+Math.floor(Math.random()*26);t.fillStyle=`rgb(${e},${e+2},${e+6})`,t.fillRect(Math.random()*512,Math.random()*256,2,2)}t.fillStyle=`rgba(244,242,235,0.92)`,t.fillRect(18,0,8,256),t.fillRect(486,0,8,256);for(let e of[136,372])t.fillRect(e,18,6,86),t.fillRect(e,148,6,86);t.fillStyle=`#525864`,t.fillRect(244,0,24,256),t.fillStyle=`#f2c94c`,t.fillRect(240,0,5,256),t.fillRect(267,0,5,256);let n=new Ec(e);return n.colorSpace=ft,n.wrapS=er,n.wrapT=er,n.magFilter=o,n.minFilter=c,n.anisotropy=8,n}(),a=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#b5a589`,t.fillRect(0,0,128,128);for(let e=0;e<2400;e++){let e=148+Math.floor(Math.random()*44);t.fillStyle=`rgb(${e+12},${e+2},${e-18})`,t.fillRect(Math.random()*128,Math.random()*128,2,2)}let n=new Ec(e);return n.colorSpace=ft,n.wrapS=er,n.wrapT=er,n.magFilter=o,n.minFilter=c,n.anisotropy=4,n}(),s=function(){let e=document.createElement(`canvas`);e.width=32,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#d23b32`,t.fillRect(0,0,32,32),t.fillStyle=`#f4f1ea`,t.fillRect(0,32,32,32);let n=new Ec(e);return n.colorSpace=ft,n.wrapS=er,n.wrapT=er,n.magFilter=o,n.minFilter=c,n}(),l=function(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c0bdb4`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=64)for(let n=0;n<256;n+=64){let r=185+Math.floor(Math.random()*14);t.fillStyle=`rgb(${r+3},${r+1},${r-5})`,t.fillRect(n+1,e+1,62,62)}t.fillStyle=`rgba(110,108,100,0.20)`;for(let e=0;e<256;e+=64)t.fillRect(e,0,2,256),t.fillRect(0,e,256,2);let n=new Ec(e);return n.colorSpace=ft,n.wrapS=er,n.wrapT=er,n.magFilter=o,n.minFilter=c,n.anisotropy=4,n}();this.textures.push(i,a,s,l),l.repeat.set((this.zoneVille.xMax-this.zoneVille.xMin)/24,(this.zoneVille.zMax-this.zoneVille.zMin)/24),this.matAutoroute=new bd({map:i,roughness:.7,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.matAccotement=new bd({map:a,roughness:.94,metalness:.01}),this.matVibreur=new bd({map:s,roughness:.65,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.matEsplanade=new bd({map:l,roughness:.9,metalness:.02,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),this.materiauxDispose.push(this.matAutoroute,this.matAccotement,this.matVibreur,this.matEsplanade);let u=new n4().tube([0,0,0],[0,1.8,0],.28,7031349,.2,6);for(let e=0;e<4;e++)u.ajouter(new ol(2.6-e*.52,3.3-e*.22,8),e%2?4158536:3367485,a4([0,2.8+e*1.9,0],[0,e*.6,0]));this.geoPin=u.geometrie();let d=new n4().tube([0,0,0],[.1,3.2,0],.34,7295296,.22,6);[[0,5,0,2.3,6263878],[1.3,4.3,.6,1.55,5408064],[-1.3,4.4,-.4,1.6,7053900],[.2,6.4,-.3,1.55,7908948]].forEach(([e,t,n,r,i])=>d.ajouter(new ad(r,1),i,a4([e,t,n],[r,e,0],[1,.86,1]))),this.geoArbre=d.geometrie(),this.geoCypres=new n4().tube([0,0,0],[0,1.8,0],.24,6045222,.18,6).ajouter(new ol(1.15,9.2,7).translate(0,6,0),2509614).geometrie();let f=new cl(2.1,0);f.scale(1.25,.78,1.05);let p=f.getAttribute(`position`),m=new Float32Array(p.count*3);for(let e=0;e<p.count;e++)m[e*3]=.56,m[e*3+1]=.51,m[e*3+2]=.47;f.setAttribute(`color`,new ba(m,3)),this.geoRoc=f,this.matVeg=e4({vertexColors:!0,roughness:.88,metalness:.02}),this.geometriesDispose.push(this.geoPin,this.geoArbre,this.geoCypres,this.geoRoc),this.materiauxDispose.push(this.matVeg);let h=new od(26e3,26e3,64,64).rotateX(-Math.PI/2),g=new vd({uniforms:{uTemps:{value:0},uSoleil:{value:new H(.55,.72,.42).normalize()},uPluie:{value:0}},vertexShader:`
      uniform float uTemps;
      varying vec3 vMonde;
      varying float vVague;
      void main() {
        vec4 m = modelMatrix * vec4(position, 1.0);
        float w = sin(m.x * 0.028 + uTemps * 1.1) * 0.4 + cos(m.z * 0.034 - uTemps * 0.85) * 0.35;
        m.y += w;
        vMonde = m.xyz;
        vVague = w;
        gl_Position = projectionMatrix * viewMatrix * m;
      }
    `,fragmentShader:`
      uniform float uTemps;
      uniform vec3 uSoleil;
      uniform float uPluie;
      varying vec3 vMonde;
      varying float vVague;
      void main() {
        float dist = length(vMonde.xz);
        vec3 n = normalize(vec3(
          cos(vMonde.x * 0.052 + uTemps * 1.3) * 0.14 + sin(vMonde.z * 0.09 - uTemps * 1.9) * 0.06,
          1.0,
          sin(vMonde.z * 0.058 - uTemps * 1.1) * 0.14 + cos(vMonde.x * 0.075 + uTemps * 1.6) * 0.06
        ));
        vec3 vue = normalize(cameraPosition - vMonde);
        float fresnel = pow(1.0 - max(dot(n, vue), 0.0), 3.0);
        vec3 profond = mix(vec3(0.06, 0.28, 0.44), vec3(0.08, 0.19, 0.28), uPluie);
        vec3 ciel = mix(vec3(0.46, 0.72, 0.90), vec3(0.42, 0.48, 0.54), uPluie);
        vec3 eau = mix(profond, ciel, clamp(fresnel * 0.85 + 0.1, 0.0, 1.0));
        float spec = pow(max(dot(reflect(-uSoleil, n), vue), 0.0), 48.0) * (1.0 - uPluie * 0.75);
        float ecume = smoothstep(0.38, 0.65, vVague) * 0.12 + smoothstep(4400.0, 5200.0, dist) * 0.04;
        vec3 col = eau + vec3(1.0, 0.96, 0.86) * spec * 0.85 + vec3(0.88, 0.94, 0.98) * ecume;
        float brume = smoothstep(2400.0, 6200.0, length(cameraPosition.xz - vMonde.xz));
        col = mix(col, mix(vec3(0.68, 0.81, 0.92), vec3(0.50, 0.55, 0.60), uPluie), brume * 0.88);
        gl_FragColor = vec4(col, 0.94);
      }
    `,transparent:!0,depthWrite:!0});this.eau=new ms(h,g),this.eau.position.y=0,this.groupe.add(this.eau),this.geometriesDispose.push(h),this.materiauxDispose.push(g),this.construireHorizon(),this.construireEsplanadeVille(),this.construireRoutesEtOuvrages(),this.construireBatiments(),this.construireStations(),this.construireGarages(),this.construireRelais();let _=t.depart();this.suivre(new H(_.x,0,_.z),0,!0)}routeProche(e,t){let n=this.grilleRouteSeg.get(`${Math.floor(e/40)},${Math.floor(t/40)}`);if(!n)return{dBord:1/0,yRoute:0};let r=1/0,i=0;for(let a of n){let n=a.x2-a.x1,o=a.z2-a.z1,s=n*n+o*o||1,c=K(((e-a.x1)*n+(t-a.z1)*o)/s,0,1),l=Math.hypot(e-(a.x1+n*c),t-(a.z1+o*c))-a.demi;l<r&&(r=l,i=q(a.y1,a.y2,c))}return{dBord:r,yRoute:i}}procheObjet(e,t){let n=Math.floor(e/80),r=Math.floor(t/80);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=this.grilleObjets.get(`${n+i},${r+a}`);if(o){for(let n of o)if(Math.hypot(e-n.x,t-n.z)<n.r)return!0}}return!1}dansZoneVille(e,t,n=0){return e>=this.zoneVille.xMin-n&&e<=this.zoneVille.xMax+n&&t>=this.zoneVille.zMin-n&&t<=this.zoneVille.zMax+n}couleurTerrain(e,t,n,r){let i=this.donnees.lireBiome(e,t,n),a=n3[i],o=(r3(e*.03,t*.03)-.5)*.055,s=a[0]+o,c=a[1]+o,l=a[2]+o*.8;if(n>16&&r>.44){let e=J(.44,.76,r),t=i===`canyon`?[.6,.36,.24]:[.49,.48,.46];s=q(s,t[0],e),c=q(c,t[1],e),l=q(l,t[2],e)}if(n>.5&&n<19){let e=J(8,19,n);s=q(n3.cote[0],s,e),c=q(n3.cote[1],c,e),l=q(n3.cote[2],l,e)}return[K(s,0,1),K(c,0,1),K(l,0,1)]}construireHorizon(){let e=new od(13500,13500,96,96).rotateX(-Math.PI/2),t=e.getAttribute(`position`),n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getZ(e),a=this.donnees.hauteurNaturelle(r,i),o=this.carte.hauteurSol(r,i);t.setY(e,Math.min(a,o)-12);let[s,c,l]=this.couleurTerrain(r,i,a,.14);n[e*3]=s,n[e*3+1]=c,n[e*3+2]=l}e.setAttribute(`color`,new ba(n,3)),e.computeVertexNormals();let r=new ms(e,this.matTerrain);r.receiveShadow=!1,this.groupe.add(r),this.geometriesDispose.push(e)}construireEsplanadeVille(){let e=this.zoneVille.xMax-this.zoneVille.xMin,t=this.zoneVille.zMax-this.zoneVille.zMin,n=(this.zoneVille.xMin+this.zoneVille.xMax)/2,r=(this.zoneVille.zMin+this.zoneVille.zMax)/2,i=new od(e,t).rotateX(-Math.PI/2),a=new ms(i,this.matEsplanade);a.position.set(n,20.004,r),a.receiveShadow=!0,this.groupe.add(a),this.geometriesDispose.push(i);let o=new n4;o.boite([e+2.8,1.6,1.4],[n,19.2+.15,this.zoneVille.zMin-.7],0x9b9890),o.boite([e+2.8,1.6,1.4],[n,19.2+.15,this.zoneVille.zMax+.7],0x9b9890),o.boite([1.4,1.6,t],[this.zoneVille.xMin-.7,19.2+.15,r],0x9b9890),o.boite([1.4,1.6,t],[this.zoneVille.xMax+.7,19.2+.15,r],0x9b9890);let s=o.geometrie();if(s){let e=new ms(s,e4({vertexColors:!0,roughness:.88}));e.receiveShadow=!0,this.groupe.add(e),this.geometriesDispose.push(s),this.materiauxDispose.push(e.material)}}creerChunk(e,t){let n=new ii,r=e*C4,i=t*C4,a=new od(C4,C4,w4,w4).rotateX(-Math.PI/2);a.translate(r+C4/2,0,i+C4/2);let o=a.getAttribute(`position`),s=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),r=this.carte.hauteurSol(t,n),i=this.carte.hauteurSol(t+4,n),a=this.carte.hauteurSol(t,n+4),c=Math.hypot((i-r)/4,(a-r)/4),{dBord:l,yRoute:u}=this.routeProche(t,n),d=r;if(l<24){let e=1-J(15,24,l);d=q(r,Math.min(r-1.8,u-1.8),e)}this.dansZoneVille(t,n,-2)&&(d=Math.min(d,r-.65)),o.setY(e,d);let[f,p,m]=this.couleurTerrain(t,n,r,c);s[e*3]=f,s[e*3+1]=p,s[e*3+2]=m}a.setAttribute(`color`,new ba(s,3)),a.computeVertexNormals();let c=new ms(a,this.matTerrain);c.receiveShadow=!0,n.add(c);let l=[],u=[],d=[],f=[],p=new ri;for(let e=24;e<C4;e+=48)for(let t=24;t<C4;t+=48){let n=r+e,a=i+t,o=n+(r3(n,a)-.5)*48*.8,s=a+(r3(a+17,n-13)-.5)*48*.8;if(this.dansZoneVille(o,s,18))continue;let c=this.donnees.hauteurNaturelle(o,s);if(c<3.8||this.routeProche(o,s).dBord<10.5||this.procheObjet(o,s))continue;let m=this.donnees.lireBiome(o,s,c),h=r3(o*.71,s*.71),g=.78+h*.78;p.position.set(o,this.carte.hauteurSol(o,s)-.25,s),p.rotation.set(0,h*Math.PI*2,0),p.scale.setScalar(g),p.updateMatrix(),m===`foret`?h>.25?l.push(p.matrix.clone()):u.push(p.matrix.clone()):m===`plaine`?h>.64?u.push(p.matrix.clone()):h>.46&&d.push(p.matrix.clone()):m===`canyon`||m===`montagne`?h>.58?f.push(p.matrix.clone()):m===`montagne`&&c<310&&h<.28&&l.push(p.matrix.clone()):m===`cote`&&h>.78?d.push(p.matrix.clone()):m===`neige`&&h>.74&&f.push(p.matrix.clone())}let m=[],h=(e,t)=>{if(t.length===0)return;let r=new Ts(e,this.matVeg,t.length);r.castShadow=!0,r.receiveShadow=!0;for(let e=0;e<t.length;e++)r.setMatrixAt(e,t[e]);r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),n.add(r),m.push(r)};return h(this.geoPin,l),h(this.geoArbre,u),h(this.geoCypres,d),h(this.geoRoc,f),this.groupe.add(n),{groupe:n,geoTerrain:a,ims:m,vu:this.tick}}construireRoutesEtOuvrages(){let e=new Map,t=(t,n,r,i)=>{let a=`${t}:${Math.floor(n/t3)},${Math.floor(r/t3)}`,o=e.get(a);o?o.push(i):e.set(a,[i])},n=new n4,r=new n4,i=new n4,a=new n4,o=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=1)=>{let h=new uo;return h.setAttribute(`position`,new Ca([e,t,n,r,i,a,o,s,c,r,i,a,l,u,d,o,s,c],3)),h.setAttribute(`uv`,new Ca([0,f,m,f,0,p,m,f,m,p,0,p],2)),h.computeVertexNormals(),h},s=(e,t,n,r,i,a,o,s,c,l,u,d,f,p)=>{let m=new uo;return m.setAttribute(`position`,new Ca([e,t,n,r,i,a,o,s,c,r,i,a,l,u,d,o,s,c],3)),m.setAttribute(`color`,new Ca([...f,...f,...p,...f,...p,...p],3)),m.computeVertexNormals(),m},c=e=>{let c=e.largeur/2,d=e.id.startsWith(`ville-`),f=e.id.startsWith(`circuit-`),p=e.surface===`bitume`&&e.voies>=4?`autoroute`:e.surface,m=f?2.2:e.surface===`bitume`?1.5:.9,h=e.points.length;for(let g=0;g<h-1;g+=2){let _=Math.min(h-1,g+2),v=e.points[g],y=e.points[_],b=e.niveau>0?.04:.018,x=v.x+v.tz*c,S=v.z-v.tx*c,C=v.y-v.devers*c+b,w=v.x-v.tz*c,T=v.z+v.tx*c,E=v.y+v.devers*c+b,D=y.x+y.tz*c,O=y.z-y.tx*c,k=y.y-y.devers*c+b,A=y.x-y.tz*c,j=y.z+y.tx*c,ee=y.y+y.devers*c+b,M=v.s/14,N=y.s/14,te=(v.x+y.x)/2,ne=(v.z+y.z)/2,P=(v.y+y.y)/2,F=Math.atan2(y.x-v.x,-(y.z-v.z)),re=Math.hypot(y.x-v.x,y.z-v.z)+.3;if(t(p,te,ne,o(x,C,S,w,E,T,D,k,O,A,ee,j,M,N)),d&&e.niveau===0){for(let e of[-1,1]){let t=te-v.tz*(c+1.3)*e,n=ne+v.tx*(c+1.3)*e;i.boite([2.6,.24,re],[t,P+.08,n],0xd2cec5,[0,-F,0]);let r=te-v.tz*(c+.14)*e,a=ne+v.tx*(c+.14)*e;i.boite([.28,.26,re],[r,P+.09,a],0xb2aea4,[0,-F,0])}if(g===4||_>=h-6&&g<h-4){let t=Math.max(4,Math.floor(e.largeur/1.4));for(let n=0;n<t;n++){let r=-c+1+n/(t-1)*(e.largeur-2),i=te-v.tz*r,o=ne+v.tx*r;a.boite([.55,.02,3],[i,P+.026,o],0xf4f2ec,[0,-F,0])}}if(g>4&&g<h-5&&g%9==0)for(let e of[-1,1]){let t=v.x-v.tz*(c+1.8)*e,n=v.z+v.tx*(c+1.8)*e;a.boite([.16,6.2,.16],[t,v.y+3.1,n],3883597);let r=t+v.tz*.75*e,i=n-v.tx*.75*e;a.boite([1.4,.14,.24],[r,v.y+6.15,i],3883597,[0,-F,0]),a.boite([.6,.1,.3],[r+v.tz*.35*e,v.y+6.06,i-v.tx*.35*e],0xfff0b8,[0,-F,0])}}else if(e.niveau===0){let n=c+m,r=n+15,i=this.couleurTerrain(v.x,v.z,v.y,.12),l=this.couleurTerrain(y.x,y.z,y.y,.12);for(let e of[-1,1]){let a=e,u=v.x-v.tz*c*a,d=v.z+v.tx*c*a,f=(a>0?E:C)-.025,p=y.x-y.tz*c*a,m=y.z+y.tx*c*a,h=(a>0?ee:k)-.025,g=v.x-v.tz*n*a,_=v.z+v.tx*n*a,b=f-.06,x=y.x-y.tz*n*a,S=y.z+y.tx*n*a,w=h-.06;t(`accotement`,te,ne,o(u,f,d,g,b,_,p,h,m,x,w,S,v.s/6,y.s/6));let T=v.x-v.tz*r*a,D=v.z+v.tx*r*a,O=y.x-y.tz*r*a,A=y.z+y.tx*r*a,j=Math.min(b-.5,this.carte.hauteurSol(T,D)-.15),M=Math.min(w-.5,this.carte.hauteurSol(O,A)-.15);t(`talus`,te,ne,s(g,b,_,T,j,D,x,w,S,O,M,A,i,l))}if(f&&Math.abs(v.courbure)>.005)for(let e of[-1,1]){let n=v.x-v.tz*c*e,r=v.z+v.tx*c*e,i=(e>0?E:C)+.006,a=y.x-y.tz*c*e,s=y.z+y.tx*c*e,l=(e>0?ee:k)+.006,u=v.x-v.tz*(c+.95)*e,d=v.z+v.tx*(c+.95)*e,f=y.x-y.tz*(c+.95)*e,p=y.z+y.tx*(c+.95)*e;t(`vibreur`,te,ne,o(n,i,r,u,i,d,a,l,s,f,l,p,v.s/4,y.s/4))}if(e.surface===`bitume`&&g%10==0)for(let e of[-1,1]){let t=v.x-v.tz*(c+m+.3)*e,n=v.z+v.tx*(c+m+.3)*e;a.boite([.14,.95,.08],[t,v.y+.42,n],0xf0efe8,[0,-F,0]),a.boite([.15,.16,.09],[t,v.y+.72,n],0xd23b32,[0,-F,0])}}if(e.niveau>0){n.boite([e.largeur+1.8,1.4,re],[te,P-.68,ne],0x9aa2aa,[0,-F,0]);for(let e of[-1,1]){let t=l(v,y)-v.tz*(c+.65)*e,r=u(v,y)+v.tx*(c+.65)*e;n.boite([.48,1.15,re],[t,P+.56,r],0xd8dce2,[0,-F,0])}if(g%12==0){let e=Math.min(-12,this.donnees.hauteurNaturelle(te,ne)-4),t=P-1.2-e;for(let r of[-1,1]){let i=te-v.tz*(c*.68)*r,a=ne+v.tx*(c*.68)*r;n.boite([2,t,2.4],[i,e+t/2,a],0x9aa2aa,[0,-F,0])}}}else if(e.niveau<0&&g%4==0){n.boite([e.largeur+3.4,1,22.5],[v.x,v.y+6.5,v.z],7304316,[0,-F,0]);for(let e of[-1,1]){let t=v.x-v.tz*(c+1.3)*e,r=v.z+v.tx*(c+1.3)*e;n.boite([1.2,7,1.4],[t,v.y+3,r],9080726,[0,-F,0])}}else if(e.surface===`bitume`&&!d){let e=f?.0065:.011,t=f?c+4.2:c+2.1;if(Math.abs(v.courbure)>e&&g%2==0){let e=v.courbure>0?-1:1,i=te-v.tz*t*e,a=ne+v.tx*t*e;for(let[e,t,r]of[[.72,0xd5dae0,.13],[.6,0x9ba4b0,.07],[.48,0xd5dae0,.13]])n.boite([.07,r,re],[i,P+e,a],t,[0,-F,0]);if(n.boite([.12,.85,.14],[i,P+.36,a],7173506),Math.abs(v.courbure)>.009&&g%8==0){let t=i-v.tz*e*.7,n=a+v.tx*e*.7;r.boite([.09,1.35,.09],[t,P+.65,n],7370626),r.boite([1.35,.88,.06],[t,P+1.55,n],2306140,[0,-F,0]);for(let e of[-.28,.24])r.boite([.42,.12,.08],[t+e*Math.cos(F),P+1.69,n+e*Math.sin(F)],0xf4f1ea,[0,-F,-.72]),r.boite([.42,.12,.08],[t+e*Math.cos(F),P+1.41,n+e*Math.sin(F)],0xf4f1ea,[0,-F,.72])}}}}},l=(e,t)=>(e.x+t.x)/2,u=(e,t)=>(e.z+t.z)/2;for(let e of this.donnees.routes)c(e);for(let[t,n]of e){let e=t.split(`:`)[0],r=T2(n),i;for(let e of n)e.dispose();if(!r)continue;i=e===`autoroute`?this.matAutoroute:e===`accotement`?this.matAccotement:e===`vibreur`?this.matVibreur:e===`talus`?this.matTalus:this.matRoutes[e];let a=new ms(r,i);a.receiveShadow=!0,this.groupe.add(a),this.geometriesDispose.push(r)}let d=e4({color:4475218,roughness:.76,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),f=e4({color:0xaba598,roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.materiauxDispose.push(d,f);for(let e of this.donnees.noeuds){let t=this.donnees.routes.filter(t=>t.niveau===0&&(t.noeudDepart===e.id||t.noeudArrivee===e.id));if(t.length<2)continue;let n=Math.max(...t.map(e=>e.largeur))*.64,r=t.every(e=>e.surface===`paves`),i=new il(n,24).rotateX(-Math.PI/2),a=new ms(i,r?f:d);a.position.set(e.x,e.y+.014,e.z),a.receiveShadow=!0,this.groupe.add(a),this.geometriesDispose.push(i)}for(let e of[n,r,i,a]){let t=e.geometrie();if(!t)continue;let n=new ms(t,e4({vertexColors:!0,roughness:.76,metalness:.08}));n.castShadow=e!==i,n.receiveShadow=!0,this.groupe.add(n),this.geometriesDispose.push(t),this.materiauxDispose.push(n.material)}}construireBatiments(){for(let e of this.donnees.batiments){let t=this.carte.hauteurSol(e.x,e.z);this.groupe.add(a3(e,t))}}construireStations(){for(let e of this.donnees.stations)this.groupe.add(S4(e,(e,t)=>this.carte.hauteurSol(e,t)))}construireGarages(){for(let e of this.donnees.garages)this.groupe.add(s4(e,(e,t)=>this.carte.hauteurSol(e,t)))}construireRelais(){for(let e of this.donnees.relais)this.groupe.add(y4(e,(e,t)=>this.carte.hauteurSol(e,t)))}suivre(e,t,n=!1){this.tick++,this.eau.material.uniforms.uTemps.value=t;let r=Math.floor(e.x/C4),i=Math.floor(e.z/C4),a=0,o=[];for(let e=-4;e<=T4;e++)for(let t=-4;t<=T4;t++){let n=r+e,a=i+t,s=`${n},${a}`,c=this.chunks.get(s);c?c.vu=this.tick:o.push({cx:n,cz:a,d2:e*e+t*t,k:s})}o.sort((e,t)=>e.d2-t.d2);for(let e of o){if(!n&&a>=e3)break;this.chunks.set(e.k,this.creerChunk(e.cx,e.cz)),a++}if(this.chunks.size>E4){let e=[...this.chunks.entries()].sort((e,t)=>e[1].vu-t[1].vu);for(;this.chunks.size>E4&&e.length>0;){let[t,n]=e.shift();this.groupe.remove(n.groupe),n.geoTerrain.dispose();for(let e of n.ims)e.dispose();this.chunks.delete(t)}}}mettrePluie(e){this.eau.material.uniforms.uPluie.value=e}dispose(){for(let e of this.chunks.values()){this.groupe.remove(e.groupe),e.geoTerrain.dispose();for(let t of e.ims)t.dispose()}this.chunks.clear();for(let e of this.geometriesDispose)e.dispose();for(let e of this.materiauxDispose)e.dispose();for(let e of this.textures)e.dispose();this.geometriesDispose=[],this.materiauxDispose=[],this.textures=[]}},s3=112,c3=class{pool=[];cursor=0;cursorGros=0;cursorRoue=0;constructor(e){let t=new rl(.3,.055,.24),n=new rl(.82,.16,.14),r=new rl(.12,.028,.12),i=new al(.29,.29,.19,12).rotateZ(Math.PI/2);for(let a=0;a<s3;a++){let o=a<10?n:a<16?i:a%3==0?r:t,s=e4({color:0xffffff}),c=new ms(o,s);c.castShadow=!0,c.visible=!1,e.add(c),this.pool.push({mesh:c,mat:s,vx:0,vy:0,vz:0,vrx:0,vry:0,vrz:0,vie:0,auSol:!1})}}lancer(e,t,n,r,i,a,o,s,c=1){e.mesh.position.set(t,n,r),e.mesh.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),e.mesh.scale.setScalar(c),e.mat.color.setHex(s),e.mesh.visible=!0,e.vx=i,e.vy=a,e.vz=o,e.vrx=(Math.random()-.5)*16,e.vry=(Math.random()-.5)*16,e.vrz=(Math.random()-.5)*16,e.vie=7+Math.random()*5,e.auSol=!1}projeter(e,t,n,r,i,a,o,s){let c=Math.min(28,Math.max(4,Math.floor(a*1.3)));for(let l=0;l<c;l++){let c=16+this.cursor++%96,u=this.pool[c],d=s&&a>6&&l%3==0?0x9fc4d8:l%4==0?2500916:l%5==0?0xb4bcc8:o,f=2.5+Math.min(14,a*.65)*(.4+Math.random()*.9),p=Math.random()*Math.PI*2;this.lancer(u,e+(Math.random()-.5)*.6,t+.35+Math.random()*.45,n+(Math.random()-.5)*.6,r*.35+Math.cos(p)*f,2.6+Math.random()*Math.min(8.5,a*.42),i*.35+Math.sin(p)*f,d,.7+Math.random()*.85)}if(a>10.5){let a=this.cursorGros++%10,c=Math.random()*Math.PI*2;this.lancer(this.pool[a],e,t+.65,n,r*.3+Math.cos(c)*5,4.5+Math.random()*3.5,i*.3+Math.sin(c)*5,s?o:2500916,s?1.15:.75)}}pulveriser(e,t,n,r,i,a,o,s){let c=Math.min(28,10+a*.42);for(let a=0;a<38;a++){let l=16+this.cursor++%96,u=s&&a%3==0?0xaad0e4:a%4==0?1974570:a%5==0?0xc0c8d2:a%7==0?0xff7b29:o,d=Math.random()*Math.PI*2,f=c*(.35+Math.random()*.85);this.lancer(this.pool[l],e+(Math.random()-.5)*1.1,t+.3+Math.random()*.9,n+(Math.random()-.5)*1.1,r*.45+Math.cos(d)*f,4.2+c*.55*Math.random(),i*.45+Math.sin(d)*f,u,.85+Math.random()*1.25)}for(let a=0;a<5;a++){let l=this.cursorGros++%10,u=Math.random()*Math.PI*2,d=c*(.35+Math.random()*.55);this.lancer(this.pool[l],e+(Math.random()-.5)*.8,t+.7+Math.random()*.6,n+(Math.random()-.5)*.8,r*.4+Math.cos(u)*d,5.5+Math.random()*6.5,i*.4+Math.sin(u)*d,a%2==0?o:2500916,s?1.35+Math.random()*.45:.85)}if(s){let o=a>=44?4:2;for(let a=0;a<o;a++)this.projeterRoue(e+(Math.random()-.5)*.9,t+.4,n+(Math.random()-.5)*.9,r*.55,i*.55,c*.65)}}projeterAileron(e,t,n,r,i,a){this.lancer(this.pool[this.cursorGros++%10],e,t+1,n,r*.25+(Math.random()-.5)*4,6,i*.25+(Math.random()-.5)*4,a,1.6)}projeterRoue(e,t,n,r,i,a=4.6){let o=this.pool[10+this.cursorRoue++%6],s=Math.random()*Math.PI*2;this.lancer(o,e,t+.35,n,r*.45+Math.cos(s)*a,4+Math.random()*(2.5+a*.25),i*.45+Math.sin(s)*a,2500140,1.12)}avancer(e,t){for(let n of this.pool){if(n.vie<=0)continue;if(n.vie-=e,n.vie<=0){n.mesh.visible=!1;continue}let r=n.mesh;if(!n.auSol){n.vy-=9.81*e,r.position.x+=n.vx*e,r.position.y+=n.vy*e,r.position.z+=n.vz*e,r.rotation.x+=n.vrx*e,r.rotation.y+=n.vry*e,r.rotation.z+=n.vrz*e;let i=t(r.position.x,r.position.z)+.08;r.position.y<=i&&(r.position.y=i,Math.abs(n.vy)>1.2?(n.vy=-n.vy*.42,n.vx*=.62,n.vz*=.62,n.vrx*=.65,n.vry*=.65,n.vrz*=.65):(n.vy=0,n.vx=0,n.vz=0,n.vrx=n.vry=n.vrz=0,n.auSol=!0))}n.vie<1.2&&r.scale.setScalar(Math.max(.05,n.vie/1.2))}}vider(){for(let e of this.pool)e.vie=0,e.mesh.visible=!1,e.auSol=!1}},l3=()=>({total:0,avant:0,arriere:0,gauche:0,droite:0,roues:[0,0,0,0],tirage:0,moteurCasse:!1,capotPlie:!1,pareChocsAvPerdu:!1,pareChocsArPerdu:!1,aileronPerdu:!1,phareCasse:!1});function u3(e){e.total=e.avant=e.arriere=e.gauche=e.droite=0,e.roues[0]=e.roues[1]=e.roues[2]=e.roues[3]=0,e.tirage=0,e.moteurCasse=!1,e.capotPlie=!1,e.pareChocsAvPerdu=!1,e.pareChocsArPerdu=!1,e.aileronPerdu=!1,e.phareCasse=!1}function d3(e,t,n,r,i){let a=Math.abs(n)>=Math.abs(t)*1.1?n<=0?`avant`:`arriere`:t>=0?`droite`:`gauche`,o=i?2.2:2.6;if(r<o)return{delta:0,zone:a,roueTouchee:-1,rouePerdue:-1,rouesPerdues:[],aileronArrache:!1,phareBrise:!1,pareChocsAvArrache:!1,pareChocsArArrache:!1,capotPlie:!1,moteurCasse:!1,pulverise:!1};let s=i?21:26.5,c=K(Math.max(0,(r-o)/(s-o))**1.85,.015,1);e[a]=K(e[a]+c*1.35,0,1),e.total=K(e.total+c,0,1);let l=-1,u=-1,d=[],f=!1,p=!1,m=!1,h=!1,g=!1,_=!1,v=!1;if(i)r>5.5&&(e.tirage=K(e.tirage+(t>=0?1:-1)*c*.55,-1,1)),!e.phareCasse&&(r>7.5||e.avant>.45)&&(e.phareCasse=!0,f=!0),!e.moteurCasse&&(r>22||e.total>.92)&&(e.moteurCasse=!0,_=!0),r>=30&&(v=!0,e.total=1,e.avant=e.arriere=e.gauche=e.droite=1,e.moteurCasse||(e.moteurCasse=!0,_=!0));else{let i=+(t>=0),o=n<=0,s=o?i:2+i;if(r>7.5){l=s;let t=K(((r-7)/15)**1.6,.06,.95);if(e.roues[s]=K(e.roues[s]+t,0,1),o){let n=i===0?-1:1;e.tirage=K(e.tirage+n*t*.65,-1,1)}e.roues[s]>.88&&r>17.5&&(u=s,d.push(s))}if(a===`avant`&&(!e.phareCasse&&(r>8.5||e.avant>.4)&&(e.phareCasse=!0,f=!0),!e.capotPlie&&(r>10.5||e.avant>.38)&&(e.capotPlie=!0,g=!0),!e.pareChocsAvPerdu&&(r>13.5||e.avant>.65)&&(e.pareChocsAvPerdu=!0,m=!0),!e.moteurCasse&&(r>20||e.avant>.88)&&(e.moteurCasse=!0,_=!0)),a===`arriere`&&!e.pareChocsArPerdu&&(r>12.5||e.arriere>.58)&&(e.pareChocsArPerdu=!0,h=!0),!e.aileronPerdu&&(a===`arriere`&&r>12.5||e.arriere>.58||e.total>.8)&&(e.aileronPerdu=!0,p=!0),r>=32){v=!0,e.total=1,e.avant=Math.max(e.avant,.96),e.arriere=Math.max(e.arriere,.88),e.gauche=Math.max(e.gauche,.9),e.droite=Math.max(e.droite,.9),r>=44&&(e.avant=e.arriere=e.gauche=e.droite=1);for(let t=0;t<4;t++)e.roues[t]=Math.max(e.roues[t],.92);let t=r>=44?[0,1,2,3]:o?[0,1]:[2,3];for(let n of t)e.roues[n]=1,d.includes(n)||d.push(n);u<0&&d.length>0&&(u=d[0]),e.moteurCasse||(e.moteurCasse=!0,_=!0),e.capotPlie||(e.capotPlie=!0,g=!0),e.pareChocsAvPerdu||(e.pareChocsAvPerdu=!0,m=!0),e.pareChocsArPerdu||(e.pareChocsArPerdu=!0,h=!0),e.aileronPerdu||(e.aileronPerdu=!0,p=!0),e.phareCasse||(e.phareCasse=!0,f=!0)}}return{delta:c,zone:a,roueTouchee:l,rouePerdue:u,rouesPerdues:d,aileronArrache:p,phareBrise:f,pareChocsAvArrache:m,pareChocsArArrache:h,capotPlie:g,moteurCasse:_,pulverise:v}}var f3=`balade3d.mobile.1`,p3=class{mode=`auto`;sensibilite=32;inverser=!1;supportTactile;capteurEtat=`inactif`;angleBrut=0;angleNeutre=0;angleFiltre=0;recuOrientation=!1;ecoute=!1;timerFallback;wakeLock=null;gaz=0;frein=0;freinAr=0;dirBouton=0;actions=[];elZone=null;elGaz=null;elFrein=null;elFreinAr=null;elDir=null;elCalibrer=null;elRapports=null;elJaugeGaz=null;elJaugeFrein=null;ptrGaz=new Map;ptrFrein=new Map;ptrFreinAr=new Set;ptrGauche=new Set;ptrDroite=new Set;constructor(){this.supportTactile=typeof window<`u`&&(window.matchMedia?.(`(pointer: coarse)`).matches||`ontouchstart`in window||navigator.maxTouchPoints>0);try{let e=JSON.parse(localStorage.getItem(f3)??`{}`);e.mode&&[`auto`,`accelero`,`tactile`,`off`].includes(e.mode)&&(this.mode=e.mode),typeof e.sensibilite==`number`&&Number.isFinite(e.sensibilite)&&(this.sensibilite=K(e.sensibilite,18,50)),typeof e.inverser==`boolean`&&(this.inverser=e.inverser)}catch{}}sauvegarder(){try{localStorage.setItem(f3,JSON.stringify({mode:this.mode,sensibilite:this.sensibilite,inverser:this.inverser}))}catch{}}get actif(){return this.mode===`off`?!1:this.mode!==`auto`||this.supportTactile}get utiliseAccelero(){return!this.actif||this.mode===`tactile`?!1:(this.mode,this.capteurEtat===`actif`)}prendreActions(){if(!this.actions.length)return[];let e=this.actions;return this.actions=[],e}orientationAngle(){let e=screen.orientation;if(e&&typeof e.angle==`number`)return e.angle;let t=window.orientation;return typeof t==`number`?t:0}surOrientation=e=>{if(e.gamma===null&&e.beta===null)return;this.recuOrientation=!0;let t=e.gamma??0,n=e.beta??0,r=this.orientationAngle();this.angleBrut=r===90?n:r===-90||r===270?-n:r===180?-t:t};surMotion=e=>{if(this.recuOrientation)return;let t=e.accelerationIncludingGravity;if(!t||t.x===null||t.y===null)return;let n=this.orientationAngle(),r=t.x,i=t.y,a=0;a=n===90?180/Math.PI*Math.atan2(i,Math.max(.5,Math.abs(r))):n===-90||n===270?Math.atan2(-i,Math.max(.5,Math.abs(r)))*(180/Math.PI):n===180?180/Math.PI*Math.atan2(r,Math.max(.5,Math.abs(i))):Math.atan2(-r,Math.max(.5,Math.abs(i)))*(180/Math.PI),this.angleBrut=a};async activerCapteurs(){if(typeof window>`u`||!(`DeviceOrientationEvent`in window))return this.capteurEtat=`indispo`,`indispo`;let e=DeviceOrientationEvent;if(typeof e.requestPermission==`function`)try{if(await e.requestPermission()!==`granted`)return this.capteurEtat=`refuse`,`refuse`}catch{return this.capteurEtat=`refuse`,`refuse`}return this.ecoute||(this.ecoute=!0,window.addEventListener(`deviceorientation`,this.surOrientation,!0),window.addEventListener(`devicemotion`,this.surMotion,!0)),this.capteurEtat=`actif`,this.calibrer(),this.timerFallback&&clearTimeout(this.timerFallback),this.timerFallback=window.setTimeout(()=>{!this.recuOrientation&&Math.abs(this.angleBrut)<1e-4&&(this.capteurEtat=`indispo`)},1500),`ok`}calibrer(){this.angleNeutre=this.angleBrut,this.angleFiltre=0}directionAccelero(e){if(!this.utiliseAccelero)return 0;let t=this.angleBrut-this.angleNeutre;this.inverser&&(t=-t);let n=Math.abs(t)<3?0:K((Math.abs(t)-3)/(this.sensibilite-3),0,1)*Math.sign(t),r=Math.sign(n)*Math.abs(n)**1.35,i=1-Math.exp(-16*e);return this.angleFiltre+=(r-this.angleFiltre)*i,this.angleFiltre}async garderEcranAllume(e){let t=navigator.wakeLock;if(t){if(e&&!this.wakeLock&&this.actif)try{this.wakeLock=await t.request(`screen`)}catch{}else if(!e&&this.wakeLock){try{await this.wakeLock.release()}catch{}this.wakeLock=null}}}monter(e){this.elZone=e,e.innerHTML=`
      <div class="tactile-haut">
        <button type="button" data-act="menu" aria-label="Réglages">☰</button>
        <button type="button" data-act="camera" aria-label="Changer de vue">Vue</button>
        <button type="button" data-act="calibrer" id="btn-calibrer" aria-label="Calibrer l'inclinaison" hidden>Calibrer</button>
        <button type="button" data-act="repartir" aria-label="Repartir">↺</button>
      </div>
      <div class="tactile-gauche">
        <div class="tactile-dir" id="tactile-dir">
          <button type="button" class="pedale-dir" data-dir="-1" aria-label="Tourner à gauche">◀</button>
          <button type="button" class="pedale-dir" data-dir="1" aria-label="Tourner à droite">▶</button>
        </div>
        <div class="tactile-freins">
          <button type="button" class="pedale pedale-frein" id="pedale-frein" aria-label="Freiner">
            <span class="jauge" id="jauge-frein"></span>
            <span class="libelle">FREIN</span>
          </button>
          <button type="button" class="pedale-mini" id="pedale-ar" aria-label="Frein arrière ou frein à main">AR</button>
        </div>
      </div>
      <div class="tactile-droite">
        <div class="tactile-rapports" id="tactile-rapports" hidden>
          <button type="button" data-act="monter" aria-label="Rapport supérieur">+</button>
          <button type="button" data-act="descendre" aria-label="Rapport inférieur">−</button>
        </div>
        <button type="button" class="pedale pedale-gaz" id="pedale-gaz" aria-label="Accélérer">
          <span class="jauge" id="jauge-gaz"></span>
          <span class="libelle">GAZ</span>
        </button>
      </div>
    `,this.elGaz=e.querySelector(`#pedale-gaz`),this.elFrein=e.querySelector(`#pedale-frein`),this.elFreinAr=e.querySelector(`#pedale-ar`),this.elDir=e.querySelector(`#tactile-dir`),this.elCalibrer=e.querySelector(`#btn-calibrer`),this.elRapports=e.querySelector(`#tactile-rapports`),this.elJaugeGaz=e.querySelector(`#jauge-gaz`),this.elJaugeFrein=e.querySelector(`#jauge-frein`);let t=(e,t)=>{let n=e.getBoundingClientRect();return K(1-(t-n.top)/Math.max(1,n.height),.25,1)},n=()=>{this.gaz=this.ptrGaz.size?Math.max(...this.ptrGaz.values()):0,this.frein=this.ptrFrein.size?Math.max(...this.ptrFrein.values()):0,this.freinAr=+!!this.ptrFreinAr.size,this.dirBouton=+!!this.ptrDroite.size-!!this.ptrGauche.size,this.elGaz?.classList.toggle(`actif`,this.gaz>0),this.elFrein?.classList.toggle(`actif`,this.frein>0),this.elFreinAr?.classList.toggle(`actif`,this.freinAr>0),this.elJaugeGaz&&(this.elJaugeGaz.style.height=`${Math.round(this.gaz*100)}%`),this.elJaugeFrein&&(this.elJaugeFrein.style.height=`${Math.round(this.frein*100)}%`)},r=(e,r)=>{if(!e)return;e.addEventListener(`pointerdown`,i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),r.set(i.pointerId,t(e,i.clientY)),n()}),e.addEventListener(`pointermove`,i=>{r.has(i.pointerId)&&(r.set(i.pointerId,t(e,i.clientY)),n())});let i=e=>{r.delete(e.pointerId),n()};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i)};r(this.elGaz,this.ptrGaz),r(this.elFrein,this.ptrFrein);let i=(e,t)=>{if(!e)return;e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.setPointerCapture(r.pointerId),e.classList.add(`actif`),t.add(r.pointerId),n()});let r=r=>{t.delete(r.pointerId),e.classList.toggle(`actif`,t.size>0),n()};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)};i(this.elFreinAr,this.ptrFreinAr),i(e.querySelector(`[data-dir="-1"]`),this.ptrGauche),i(e.querySelector(`[data-dir="1"]`),this.ptrDroite),e.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`pointerdown`,t=>{t.preventDefault();let n=e.dataset.act;n===`calibrer`?this.calibrer():n&&this.actions.push(n)})}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(this.ptrGaz.clear(),this.ptrFrein.clear(),this.ptrFreinAr.clear(),this.ptrGauche.clear(),this.ptrDroite.clear(),n(),this.garderEcranAllume(!1))})}synchroniserUi(e,t){if(!this.elZone)return;let n=this.actif&&!e;if(this.elZone.hidden=!n,!n)return;let r=this.utiliseAccelero;this.elDir&&(this.elDir.hidden=r),this.elCalibrer&&(this.elCalibrer.hidden=!r),this.elRapports&&(this.elRapports.hidden=t)}},m3={gaz:`Accélérer`,frein:`Freiner (avant et arrière)`,freinAr:`Frein arrière, ou frein à main`,gauche:`Tourner à gauche`,droite:`Tourner à droite`,monter:`Rapport supérieur`,descendre:`Rapport inférieur`,embrayage:`Embrayage`,avance:`Poids vers l'avant (stoppie)`,recule:`Poids vers l'arrière (wheeling)`,vehicule:`Moto ou voiture`,camera:`Changer de vue`,carte:`Grande carte`,garage:`Ouvrir le garage`,livraisons:`Missions de livraison`,repartir:`Repartir`,pluie:`Pluie`,style:`Qualité d'image`,son:`Couper le son`,mesures:`Mesures`,menu:`Réglages`},h3={gaz:[`ArrowUp`,`KeyW`],frein:[`ArrowDown`,`KeyS`],freinAr:[`Space`],gauche:[`ArrowLeft`,`KeyA`],droite:[`ArrowRight`,`KeyD`],monter:[`KeyE`],descendre:[`KeyQ`],embrayage:[`ShiftLeft`],avance:[`KeyF`,`KeyI`],recule:[`KeyR`,`KeyK`],vehicule:[`KeyV`],camera:[`KeyC`],carte:[`KeyM`],garage:[`KeyG`],livraisons:[`KeyL`],repartir:[`Backspace`],pluie:[`KeyO`],style:[`KeyP`],son:[`KeyN`],mesures:[`KeyT`],menu:[`Escape`]},g3={freinAr:0,embrayage:1,repartir:2,camera:3,descendre:4,monter:5,menu:9,pluie:12,style:13,vehicule:14,mesures:8},_3=`balade3d.touches`,v3=class{touches;commandes={gaz:0,freinAvant:0,freinArriere:0,freinMain:0,embrayage:0,direction:0,poids:0};mobile=new p3;manette=``;manetteStandard=!0;capture=null;bas=new Set;file=[];avant=[];vibre=0;constructor(){this.touches=structuredClone(h3);try{Object.assign(this.touches,JSON.parse(localStorage.getItem(_3)??`{}`))}catch{}addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault();let t=this.capture;this.capture=null,t(e.code);return}if(e.ctrlKey||e.metaKey||e.altKey)return;let t=this.action(e.code);t&&(e.target instanceof HTMLButtonElement&&(e.code===`Space`||e.code===`Enter`)||e.preventDefault(),e.repeat||this.file.push(t),this.bas.add(e.code))}),addEventListener(`keyup`,e=>this.bas.delete(e.code)),addEventListener(`blur`,()=>this.bas.clear())}action(e){return Object.keys(this.touches).find(t=>this.touches[t].includes(e))}changer(e,t){for(let e of Object.keys(this.touches))this.touches[e]=this.touches[e].filter(e=>e!==t);this.touches[e]=[t],localStorage.setItem(_3,JSON.stringify(this.touches))}origine(){this.touches=structuredClone(h3),localStorage.removeItem(_3)}appuis(){let e=this.file;this.file=[];for(let t of this.mobile.prendreActions())t in m3&&e.push(t);return e}tenu(e){return+!!this.touches[e].some(e=>this.bas.has(e))}pad(){for(let e of navigator.getGamepads?.()??[])if(e?.connected&&(e.mapping===`standard`||e.axes.length>=4&&e.buttons.length>=8)&&!/mouse|keyboard/i.test(e.id))return e;return null}lire(e,t=!1){let n=this.commandes,r=this.pad();this.manette=r?.id??``,this.manetteStandard=!r||r.mapping===`standard`;let i=e=>r?.buttons[e]?.value??0,a=(e=0,t=.1)=>Math.abs(e)<t?0:(e-Math.sign(e)*t)/(1-t);if(r)for(let[e,t]of Object.entries(g3)){let n=r.buttons[t]?.pressed??!1;n&&!this.avant[t]&&this.file.push(e),this.avant[t]=n}let o=(t,n,r,i)=>t+K(n-t,-i*e,r*e),s=(e,t,n,r,i)=>e>.03?e:o(n,t,r,i),c=this.tenu(`frein`),l=this.tenu(`freinAr`),u=this.mobile.actif?this.mobile.gaz:0,d=this.mobile.actif?this.mobile.frein:0,f=this.mobile.actif?this.mobile.freinAr:0;n.gaz=s(Math.max(i(7),u),this.tenu(`gaz`),n.gaz,2.6,7),n.freinAvant=s(Math.max(i(6),d*.94),c*.92,n.freinAvant,2.8,8),n.freinArriere=r&&i(0)>.03||f>.03?o(n.freinArriere,.85,3,9):o(n.freinArriere,Math.max(l*.85,c*.35,i(6)*.25,d*.35),3,9),n.freinMain=o(n.freinMain,Math.max(l,i(0),f),6,9),n.embrayage=Math.max(i(1),this.tenu(`embrayage`))>.5?1:o(n.embrayage,0,1,6);let p=a(r?.axes[0]),m=this.tenu(`droite`)-this.tenu(`gauche`);n.direction=p===0?m===0?this.mobile.utiliseAccelero?this.mobile.directionAccelero(e):this.mobile.actif&&this.mobile.dirBouton!==0?t?o(n.direction,this.mobile.dirBouton,3.4,3.4):this.clavier(this.mobile.dirBouton,n.direction,e):t?o(n.direction,0,3.4,3.4):this.clavier(0,n.direction,e):t?o(n.direction,m,3.4,3.4):this.clavier(m,n.direction,e):Math.sign(p)*Math.abs(p)**1.5;let h=a(r?.axes[3],.2);return n.poids=o(n.poids,h===0?this.tenu(`avance`)-this.tenu(`recule`):-h,4,4),n}clavier(e,t,n){let r=e===0||e*t<0?5.4:Math.abs(t)<.78?2.7:1.15;return t+K(e-t,-r*n,r*n)}vibrer(e,t,n){n-this.vibre<.09||e+t<.05||(this.vibre=n,(this.pad()?.vibrationActuator)?.playEffect?.(`dual-rumble`,{duration:120,strongMagnitude:K(e,0,1),weakMagnitude:K(t,0,1)}).catch(()=>{}))}},y3=(e,t)=>e.toFixed(t).replace(`.`,`,`),b3=class{nom=``;duree=0;distance=0;trou=0;lire(e){if(e.chute)return``;if(e.burn&&e.effortAr.usage>1)return`Burn`;if(e.genre===`voiture`)return Math.abs(e.u)>6&&Math.abs(Math.atan2(e.v,Math.abs(e.u)))>.21&&Math.abs(e.v)>1.5?`Dérapage`:``;let t=e.tangage-e.penteLong;return e.u>2&&e.chargeAv<=0&&t>.14?`Wheeling`:e.u>1&&e.chargeAr<=0&&t<-.12?`Stoppie`:``}suivre(e,t){let n=this.lire(e);if(n&&(!this.nom||n===this.nom))return this.nom=n,this.duree+=t,this.distance+=e.vitesse*t,this.trou=0,``;if(!this.nom||(this.trou+=t)<.25)return``;let r=this.duree>.9&&!e.chute?`${this.nom} : ${y3(this.duree,1)} s${this.nom===`Burn`?``:`, ${y3(this.distance,0)} m`}`:``;return this.nom=``,this.duree=this.distance=this.trou=0,r}},x3=`#f3f5f8`,S3=`rgba(18, 22, 32, 0.80)`,C3=`rgba(255, 255, 255, 0.14)`,w3=`#ef4d3d`,T3=`#f5b83d`,E3=`#54c977`,e6=`#3bc6c9`,t6=`#8c96a8`,n6=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;function r6(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}var i6=class{c;toile;zoneMinimap={x:0,y:0,w:0,h:0};constructor(e){this.toile=e,this.c=e.getContext(`2d`)}dessiner(e,t,n,r,i,a){let o=devicePixelRatio||1,s=Math.round(innerWidth*o),c=Math.round(innerHeight*o);(this.toile.width!==s||this.toile.height!==c)&&(this.toile.width=s,this.toile.height=c);let l=this.c,u=o*(a.tactileActif?.86:1);l.clearRect(0,0,s,c);let d=296*u,f=148*u,p=a.tactileActif?Math.round((s-d)/2):s-d-16*o,m=a.tactileActif?Math.max(58*o,c-f-148*o):c-f-16*o;l.save(),r6(l,p,m,d,f,14*u),l.fillStyle=S3,l.fill(),l.lineWidth=Math.max(1,o),l.strokeStyle=C3,l.stroke();let h=e.fiche,g=h.rupteur+500,_=Math.round(e.tours/g*36),v=Math.floor(h.rupteur*.9/g*36);for(let e=0;e<36;e++){let t=5.4*u,n=(8+e/36*14)*u,r=p+(14+e*7.5)*u,i=m+32*u-n;l.fillStyle=e<_?e>=v?w3:x3:e>=v?`rgba(239,77,61,0.22)`:`rgba(255,255,255,0.12)`,r6(l,r,i,t,n,1.8*u),l.fill()}l.fillStyle=x3,l.font=`700 ${46*u}px ${n6}`,l.textAlign=`right`,l.textBaseline=`alphabetic`,l.fillText(String(Math.round(e.vitesse*3.6)),p+150*u,m+84*u),l.fillStyle=t6,l.font=`600 ${13*u}px ${n6}`,l.textAlign=`left`,l.fillText(`km/h`,p+156*u,m+84*u);let y=e.rapport>0?String(e.rapport):e.rapport?`R`:`N`;l.fillStyle=e.tours>h.rupteur*.9?w3:T3,l.font=`700 ${42*u}px ${n6}`,l.textAlign=`center`,l.fillText(y,p+236*u,m+84*u);let b=(e,t,n)=>{if(l.fillStyle=`rgba(255,255,255,0.12)`,r6(l,e,m+42*u,6*u,44*u,3*u),l.fill(),t>.01){l.fillStyle=n;let r=44*u*K(t,0,1);r6(l,e,m+86*u-r,6*u,r,3*u),l.fill()}};b(p+269*u,t,E3),b(p+279*u,n,w3),e.fiche.turbo&&e.pressionTurbo>.06&&b(p+14*u,e.pressionTurbo,e.pressionTurbo>.78?T3:`#5bb8f5`);let x=(e,t,n)=>{l.font=`600 ${11*u}px ${n6}`,l.fillStyle=t6,l.textAlign=`left`,l.fillText(t,e,m+107*u),l.fillStyle=`rgba(255,255,255,0.12)`,r6(l,e+22*u,m+99*u,68*u,7*u,3.5*u),l.fill();let r=K(n.usage>1?1:n.part,0,1);l.fillStyle=n.usage>1?w3:n.part>.85?T3:E3,r>.02&&(r6(l,e+22*u,m+99*u,68*u*r,7*u,3.5*u),l.fill())};x(p+14*u,`AV`,e.effortAv),x(p+114*u,`AR`,e.effortAr),l.font=`700 ${10.5*u}px ${n6}`,l.textAlign=`right`,l.fillStyle=e.absActif>.05?T3:e.aides.abs?t6:`rgba(255,255,255,0.2)`,l.fillText(`ABS`,p+252*u,m+107*u),l.fillStyle=e.tcActif>.08?T3:e.aides.antipatinage?t6:`rgba(255,255,255,0.2)`,l.fillText(`TC`,p+283*u,m+107*u);let S=e.consoFacteur===0?1:K(e.carburant/Math.max(.1,e.capaciteReservoir),0,1),C=e.consoFacteur>0&&S<.16&&Math.floor(performance.now()/320)%2==0,w=a.enRavitaillement?E3:S<.16?w3:S<.35?T3:e.electrique?e6:E3;l.font=`700 ${11*u}px ${n6}`,l.textAlign=`left`,l.fillStyle=C?w3:t6,l.fillText(e.electrique?`BAT`:`ESS`,p+14*u,m+131*u),l.fillStyle=`rgba(255,255,255,0.12)`,r6(l,p+44*u,m+123*u,108*u,8*u,4*u),l.fill(),S>.01&&(l.fillStyle=w,r6(l,p+44*u,m+123*u,108*u*S,8*u,4*u),l.fill());let T=e.consoFacteur===0?`∞`:e.panneSeche?`VIDE`:e.electrique?`${Math.round(S*100)} %`:`${e.carburant.toFixed(1).replace(`.`,`,`)} L`;if(l.fillStyle=e.panneSeche||C?w3:x3,l.fillText(T,p+160*u,m+131*u),e.consoFacteur>0&&!e.panneSeche&&(l.fillStyle=t6,l.textAlign=`right`,l.fillText(`${e.consoInst.toFixed(1).replace(`.`,`,`)} ${e.electrique?`kWh`:`L/100`}`,p+283*u,m+131*u)),l.restore(),a.degats&&a.degats.total>.05&&this.dessinerDegats(a.degats,e.genre===`voiture`,p-94*u,m+f-114*u,u),!a.tactileActif){let t=i?92*o:s/2,n=c-(i?42:28)*o,a=58*o,u=e.genre===`voiture`,d=e.accelLat/9.81,f=u?K(d*.8,-1.05,1.05):e.roulis;l.save(),l.lineWidth=3*o,l.lineCap=`round`,l.strokeStyle=S3,l.beginPath(),l.arc(t,n,a,-Math.PI/2-1.05,-Math.PI/2+1.05),l.stroke(),Math.abs(f)>.01&&(l.strokeStyle=e.frottement>0?w3:x3,l.beginPath(),l.arc(t,n,a,-Math.PI/2+Math.min(0,f),-Math.PI/2+Math.max(0,f)),l.stroke());let p=u?`${Math.abs(d).toFixed(1).replace(`.`,`,`)} g`:`${Math.round(Math.abs(f)*57.3)}°`;l.textAlign=`center`,l.font=`700 ${20*o}px ${n6}`,l.lineWidth=4*o,l.strokeStyle=`rgba(18,22,32,0.8)`,l.lineJoin=`round`,l.strokeText(p,t,n-28*o),l.fillStyle=x3,l.fillText(p,t,n-28*o),r&&(l.textAlign=`left`,l.font=`600 ${15*o}px ${n6}`,l.strokeText(r,16*o,c-18*o),l.fillText(r,16*o,c-18*o)),l.restore()}if(this.dessinerMinimap(e,a,o),a.credits!==void 0){let t=`${a.credits.toLocaleString(`fr-FR`)} €`;l.save(),l.font=`700 ${14*o}px ${n6}`;let n=l.measureText(t).width+24*o,r=30*o,i=s-n-(a.tactileActif?14:62)*o,c=14*o;if(r6(l,i,c,n,r,10*o),l.fillStyle=S3,l.fill(),l.strokeStyle=C3,l.lineWidth=Math.max(1,o),l.stroke(),l.fillStyle=T3,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(t,i+n/2,c+r/2+.5*o),l.restore(),a.capacite){let t=c+r+8*o,n=`Colis ${a.slotsUtilises??0}/${a.capacite.emplacements} · ${Math.round(a.poidsActuel??0)}/${a.capacite.poidsMaxKg} kg (${a.capacite.tailleMax})`;l.save(),l.font=`600 ${11.5*o}px ${n6}`;let i=l.measureText(n).width+20*o,u=s-i-(a.tactileActif,14*o);if(r6(l,u,t,i,24*o,8*o),l.fillStyle=S3,l.fill(),l.strokeStyle=C3,l.lineWidth=Math.max(1,o),l.stroke(),l.fillStyle=`#d5deea`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(n,u+i/2,t+12*o),t+=30*o,a.livraisons&&a.livraisons.length>0)for(let n of a.livraisons.slice(0,3)){let r=n.statut===`a_recuperer`,i=r?n.depart:n.arrivee,a=Math.hypot(i.x-e.x,i.z-e.z),c=a>=1e3?`${(a/1e3).toFixed(1).replace(`.`,`,`)} km`:`${Math.round(a)} m`,u=!r&&n.fragile?` • ${n.integrite}%`:``,d=`${r?`PRISE`:`LIVRER`} [${n.taille}] ${i.nom} — ${c}${u}`,f=Math.min(310*o,l.measureText(d).width+22*o);r6(l,s-f-14*o,t,f,24*o,8*o),l.fillStyle=`rgba(18, 22, 32, 0.84)`,l.fill(),l.strokeStyle=r?e6:T3,l.lineWidth=1.5*o,l.stroke(),l.fillStyle=r?e6:T3,l.textAlign=`right`,l.textBaseline=`middle`,l.fillText(d,s-24*o,t+12*o),t+=29*o}l.restore()}}let E=my(e.x,e.z,a.carte.garages);if(E&&E.dist<=6.5){let e=`${E.garage.nom} — Appuyez sur G pour entrer`;l.save(),l.font=`700 ${14*o}px ${n6}`;let t=l.measureText(e).width+28*o,n=36*o,r=(s-t)/2,i=c-(a.tactileActif?228:112)*o;r6(l,r,i,t,n,12*o),l.fillStyle=`rgba(22, 36, 54, 0.90)`,l.fill(),l.strokeStyle=`#f26419`,l.lineWidth=2*o,l.stroke(),l.fillStyle=x3,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(e,s/2,i+n/2+.5*o),l.restore()}}dessinerDegats(e,t,n,r,i){let a=this.c,o=82*i,s=114*i;a.save(),r6(a,n,r,o,s,12*i),a.fillStyle=S3,a.fill(),a.strokeStyle=e.moteurCasse?w3:C3,a.lineWidth=(e.moteurCasse?2:1)*i,a.stroke();let c=n+o/2,l=r+49*i,u=(e,t,n,r,o)=>{a.fillStyle=o<.08?E3:o<.35?`#c7db45`:o<.65?T3:w3,r6(a,c+e*i,l+t*i,n*i,r*i,3*i),a.fill()};t?(u(-14,-30,28,16,e.avant),u(-14,14,28,16,e.arriere),u(-17,-12,9,24,e.gauche),u(8,-12,9,24,e.droite),u(-25,-24,6,13,e.roues[0]),u(19,-24,6,13,e.roues[1]),u(-25,11,6,13,e.roues[2]),u(19,11,6,13,e.roues[3])):(u(-8,-28,16,20,e.avant),u(-7,-6,14,16,Math.max(e.gauche,e.droite)),u(-8,12,16,18,e.arriere)),a.textAlign=`center`,a.font=`700 ${11*i}px ${n6}`,a.fillStyle=e.moteurCasse?w3:x3,a.fillText(e.moteurCasse?`CALÉ`:`${Math.round(e.total*100)} %`,c,r+100*i),a.restore()}dessinerMinimap(e,t,n){let r=this.c,i=(t.tactileActif?124:168)*n,a=Math.round(14*n),o=Math.round(14*n);this.zoneMinimap={x:a/n,y:o/n,w:i/n,h:i/n};let s=i/(2*(t.carte.estPiste?280:580)),c=a+i/2,l=o+i/2;r.save(),r6(r,a,o,i,i,14*n),r.fillStyle=t.carte.estPiste?S3:`rgba(22, 48, 72, 0.84)`,r.fill(),r.save(),r6(r,a+2*n,o+2*n,i-4*n,i-4*n,12*n),r.clip();for(let a of t.carte.routes){let o=a.points;if(o.length<2)continue;r.strokeStyle=a.niveau>0?`#e6d8a2`:a.surface===`bitume`?`#cbd3de`:a.surface===`paves`?`#a6a29a`:`#c4a77d`,r.lineWidth=Math.max(2*n,a.largeur/3.4*n),r.lineCap=`round`,r.lineJoin=`round`;let u=!1;r.beginPath();let d=t.carte.estPiste?6:3;for(let t=0;t<o.length;t+=d){let n=o[t],a=c+(n.x-e.x)*s,d=l+(n.z-e.z)*s;Math.abs(a-c)>i&&Math.abs(d-l)>i?u=!1:u?r.lineTo(a,d):(r.moveTo(a,d),u=!0)}r.stroke()}r.fillStyle=`rgba(255,255,255,0.8)`;for(let a of t.usagers){let t=c+(a.x-e.x)*s,o=l+(a.z-e.z)*s;Math.abs(t-c)<i/2&&Math.abs(o-l)<i/2&&(r.beginPath(),r.arc(t,o,2.2*n,0,Math.PI*2),r.fill())}for(let a of t.carte.stations){let t=c+K((a.x-e.x)*s,-i/2+10*n,i/2-10*n),o=l+K((a.z-e.z)*s,-i/2+10*n,i/2-10*n);r.fillStyle=E3,r.beginPath(),r.arc(t,o,5*n,0,Math.PI*2),r.fill(),r.strokeStyle=`#102016`,r.lineWidth=1.5*n,r.stroke()}for(let a of t.carte.garages){let t=c+K((a.x-e.x)*s,-i/2+10*n,i/2-10*n),o=l+K((a.z-e.z)*s,-i/2+10*n,i/2-10*n);r.fillStyle=`#245ca0`,r6(r,t-5.5*n,o-5.5*n,11*n,11*n,3*n),r.fill(),r.strokeStyle=`#f26419`,r.lineWidth=1.5*n,r.stroke()}if(t.livraisons)for(let a of t.livraisons){let t=a.statut===`a_recuperer`,o=t?a.depart:a.arrivee,u=c+K((o.x-e.x)*s,-i/2+11*n,i/2-11*n),d=l+K((o.z-e.z)*s,-i/2+11*n,i/2-11*n);r.fillStyle=t?e6:T3,r.beginPath(),r.arc(u,d,6.5*n,0,Math.PI*2),r.fill(),r.strokeStyle=`#101824`,r.lineWidth=1.5*n,r.stroke(),r.fillStyle=`#101824`,r.font=`800 ${8.5*n}px ${n6}`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t?`P`:`★`,u,d+.5*n)}r.save(),r.translate(c,l),r.rotate(e.cap),r.fillStyle=T3,r.beginPath(),r.moveTo(0,-8*n),r.lineTo(5.5*n,6*n),r.lineTo(0,3.5*n),r.lineTo(-5.5*n,6*n),r.closePath(),r.fill(),r.restore(),r.restore(),r6(r,a,o,i,i,14*n),r.strokeStyle=C3,r.lineWidth=Math.max(1,n),r.stroke();let u=o+i+18*n;r.font=`600 ${13*n}px ${n6}`,r.textAlign=`left`,r.lineWidth=3.5*n,r.strokeStyle=`rgba(18,22,32,0.78)`,r.lineJoin=`round`;let d=t.carte.zoneEn(e.x,e.z);if(r.strokeText(d,a+2*n,u),r.fillStyle=x3,r.fillText(d,a+2*n,u),u+=17*n,!t.carte.estPiste){let i=`${Math.round(t.carte.altitudeBase+e.y)} m`;r.strokeText(i,a+2*n,u),r.fillStyle=`#d5deea`,r.fillText(i,a+2*n,u),u+=17*n}let f=m2(e.x,e.z,t.carte.stations);if(f&&(e.consoFacteur>0||f.dist<180)){let t=`Essence ${f.dist>=1e3?`${(f.dist/1e3).toFixed(1).replace(`.`,`,`)} km`:`${Math.round(f.dist)} m`}`;r.strokeText(t,a+2*n,u),r.fillStyle=e.carburant/e.capaciteReservoir<.25?T3:E3,r.fillText(t,a+2*n,u),u+=17*n}let p=my(e.x,e.z,t.carte.garages);if(p&&p.dist<450){let e=`Garage ${Math.round(p.dist)} m`;r.strokeText(e,a+2*n,u),r.fillStyle=`#68b0ff`,r.fillText(e,a+2*n,u)}t.tactileActif||(r.fillStyle=`rgba(255,255,255,0.6)`,r.font=`600 ${10*n}px ${n6}`,r.textAlign=`right`,r.fillText(`M : carte`,a+i-8*n,o+i-7*n)),r.restore()}},a6=null,o6=1908776,s6=2500140,c6=5988976,l6=0xaeb6c2,u6=3355196,d6=1382431,f6=9278623,p6={0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,7,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,2,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7],N:[5,7,7,7,5],D:[6,5,5,5,6]," ":[0,0,0,0,0]},m6=e=>new H(...e);function h6(e,t,n,r){let i=new n4,a=t*.5,o=e-a*1.25;i.ajouter(new ld(e-a,a,10,36).applyMatrix4(new tr().makeRotationY(Math.PI/2)),s6),i.tore(o,.016,[t*.32,0,0],r),i.tore(o,.016,[-t*.32,0,0],r),i.ajouter(new al(o,o,t*.7,32,1,!0).applyMatrix4(new tr().makeRotationZ(Math.PI/2)),r),i.rouleau(.045,t*1.15,[0,0,0],c6,14);for(let e=0;e<5;e++)for(let t of[-.13,.13]){let n=e/5*Math.PI*2;i.tube([0,Math.cos(n)*.04,Math.sin(n)*.04],[0,Math.cos(n+t)*o,Math.sin(n+t)*o],.013,r,.01,6)}let s=n?[-1,1]:[1],c=n?Math.min(.16,e*.52):.11;for(let e of s){let n=e*(t*.5+.02);i.ajouter(new sd(c*.62,c,28).applyMatrix4(new tr().makeRotationY(Math.PI/2*e)).translate(n,0,0),f6),i.ajouter(new sd(c*.62,c,28).applyMatrix4(new tr().makeRotationY(-Math.PI/2*e)).translate(n-.005*e,0,0),f6);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;i.tube([n,Math.cos(t)*.04,Math.sin(t)*.04],[n,Math.cos(t)*c*.68,Math.sin(t)*c*.68],.008,o6,.008,5)}}return n||i.rouleau(.105,.01,[-t*.5-.03,0,0],l6,30),i.maillage()}var g6=(e,t,n)=>{let r=new ms(new al(t,e,1,10),e4({color:n}));return r.castShadow=!0,r};function _6(e,t,n,r,i){let a=t.clone().sub(e),o=Math.min(a.length(),(n+r)*.999);a.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-s*s)),l=i.clone().addScaledVector(a,-i.dot(a)).normalize();return e.clone().addScaledVector(a,s).addScaledVector(l,c)}var v6=class{racine=new ii;tete=new ri;roulis=new ii;caisse=new ii;pivot=new ii;fourche=new ii;bas=new ii;rAv;rAr;bras=new ii;pilote=new ii;buste=new ii;casque;membres={};poignees=[];epaules=[];hanches=[];ecran;image;affiche=``;stop;f;zAv;zAr;hPivot;dPivot;angleBras=0;torsionDegat=0;constructor(e){this.f=e;let t=e.visuel.style;this.zAr=e.cgArriere,this.zAv=e.cgArriere-e.empattement,this.hPivot=t===`supermotard`||t===`trail`?.94:t===`sportive`?.83:t===`custom`?.84:.88,this.dPivot=(this.hPivot-e.rayonAvant)*Math.tan(e.angleColonne),this.racine.rotation.order=`YXZ`,this.racine.add(this.roulis),this.roulis.position.y=e.arrondiPneu,this.roulis.add(this.caisse),this.caisse.add(this.construireCaisse()),this.stop=new Co({color:8000786});let n=new ms(new rl(.13,.035,.03),this.stop);n.position.set(0,t===`custom`?.62:t===`supermotard`||t===`trail`?.9:.86,.87),this.caisse.add(n);let r=e.angleColonne;this.pivot.position.set(0,this.hPivot,this.zAv+this.dPivot),this.pivot.rotation.x=r,this.caisse.add(this.pivot),this.pivot.add(this.fourche),this.fourche.add(this.construireFourche());let i=new ms(t===`sportive`?new rl(.16,.055,.03):new il(t===`custom`?.088:.076,18),new Co({color:0xfff6d0}));i.position.set(0,t===`sportive`?-.02:-.045,t===`sportive`?-.22:-.2),i.rotation.set(-r,t===`sportive`?0:Math.PI,0),this.fourche.add(i);let a=document.createElement(`canvas`);a.width=48,a.height=27,this.ecran=a.getContext(`2d`),this.image=new Ec(a),this.image.colorSpace=ft,this.image.magFilter=this.image.minFilter=o,this.image.generateMipmaps=!1;let s=new ms(new od(.15,.084),new Co({map:this.image}));s.position.set(0,.1225,-.0795),s.rotation.x=-.82,this.fourche.add(s),this.fourche.add(this.bas),this.bas.add(this.construireBasFourche());let c=t===`custom`?.13:t===`trail`?.095:t===`retro500`?.105:.12,l=t===`custom`?.19:t===`125`?.13:t===`retro500`?.14:t===`sportive`?.2:.18;this.rAv=h6(e.rayonAvant,c,!0,e.visuel.jantes),this.bas.add(this.rAv);for(let e of[-1,1]){let n=new ri,r=t===`sportive`?.03:t===`custom`?.22:.115,i=t===`sportive`?.28:t===`supermotard`||t===`trail`?.37:t===`custom`?.39:.33,a=t===`custom`?.26:.085;n.position.set(e*i,r,a),this.fourche.add(n),this.poignees.push(n)}this.bras.position.set(0,.4,.17),this.caisse.add(this.bras),this.bras.add(this.construireBras()),this.rAr=h6(e.rayonArriere,l,!1,e.visuel.jantes),this.bras.add(this.rAr),this.rAr.position.set(0,e.rayonArriere-.4,this.zAr-.17),this.casque=this.construirePilote(),this.caisse.add(this.pilote)}construireCaisse(){let e=new n4,{style:t,couleur:n,accent:r}=this.f.visuel,i=t===`roadster`?0xc23a2c:t===`custom`?2237484:t===`triple`?2830138:3883340;if(t===`electrique`){e.boite([.3,.36,.46],[0,.44,-.05],2830138);for(let t=0;t<6;t++)e.boite([.33,.012,.38],[0,.32+t*.045,-.05],l6);e.boite([.315,.02,.42],[0,.5,-.05],r)}else{let n=t===`125`||t===`supermotard`||t===`retro500`?.22:t===`sportive`||t===`gt`?.34:.3;if(e.boite([n,.22,.4],[0,.37,-.03],c6),e.boite([n*.8,.08,.34],[0,.23,-.02],o6),e.rouleau(.105,n+.06,[0,.38,-.12],4870236,16),e.rouleau(.085,n+.07,[0,.38,.09],4870236,16),t===`retro500`){for(let t=0;t<8;t++)e.boite([.26,.013,.22],[0,.47+t*.028,-.09],t%2?o6:l6,[.08,0,0]);e.boite([.25,.075,.21],[0,.7,-.1],l6,[.08,0,0])}else{for(let r=0;r<6;r++)e.boite([n+.01,.012,t===`custom`?.14:.2],[0,.5+r*.026,-.105-r*.007],r%2?o6:c6,[.26,0,0]);if(t===`custom`)for(let t=0;t<5;t++)e.boite([.24,.014,.14],[0,.48+t*.028,.06+t*.012],t%2?o6:l6,[-.36,0,0]);e.boite([n+.01,.06,.2],[0,.665,-.145],l6,[.26,0,0])}}for(let n of[-1,1]){let r=n*.135,a=[n*.035,this.hPivot-.02,this.zAv+this.dPivot+.04],o=[n*.035,this.hPivot-.12,this.zAv+this.dPivot+.07],s=[r,.76,-.13],c=[r,.6,-.24],l=[r,.7,.14],u=[n*.13,.4,.17],d=[r,.54,.03];for(let[t,n]of[[a,s],[o,c],[s,c],[o,s],[s,l],[c,d],[d,l],[l,u],[s,d],[d,u]])e.tube(t,n,.015,i);e.tube(l,[n*.09,t===`custom`?.64:.83,.66],.012,o6),e.tube([n*.12,.56,.16],[n*.09,t===`custom`?.62:.8,.56],.011,o6),e.boite([.03,.14,.1],[n*.14,.4,.18],c6),e.tube([n*.14,t===`custom`?.31:.39,t===`custom`?-.32:.24],[n*(t===`custom`?.26:.255),t===`custom`?.31:.39,t===`custom`?-.32:.25],t===`custom`?.015:.012,t===`custom`?l6:o6),e.boite([.05,.025,.03],[n*.12,t===`custom`?.62:.8,.86],0xf08a24)}if(t!==`electrique`){if(t===`custom`)for(let[t,n]of[[0,0],[.11,-.04]])e.courbe([[.09,.56+t*.4,-.22+n],[.15,.3+t,-.18],[.19,.24+t,.28]],.022,l6),e.tube([.19,.24+t,.28],[.2,.24+t,.86],.038,0xd8dce2,.036,12);else if(t===`sportive`){for(let t of[-.11,-.04,.04,.11])e.courbe([[t,.58,-.24],[t,.42,-.34],[t*.6,.2,-.14],[.05,.18,.12]],.016,0xb08d57,12);e.tube([.17,.3,.34],[.2,.46,.68],.048,l6,.044,14),e.tube([.2,.46,.68],[.205,.49,.74],.044,o6,.03,12)}else if(t===`triple`){for(let t of[-.09,0,.09])e.courbe([[t,.59,-.24],[t,.45,-.33],[t*.5,.21,-.12],[.05,.19,.1]],.018,0xb08d57,12);e.tube([.16,.24,.24],[.18,.33,.52],.046,o6,.042,12)}else if(t===`gt`)for(let t of[-1,1])e.tube([t*.19,.32,.3],[t*.21,.42,.8],.048,l6,.044,12);else t===`supermotard`?(e.courbe([[.05,.6,-.2],[.11,.64,.05],[.14,.76,.42]],.022,0xb08d57,12),e.tube([.14,.76,.42],[.15,.82,.74],.044,l6,.04,12)):t===`retro500`?(e.courbe([[.05,.62,-.2],[.14,.4,-.28],[.18,.26,-.08],[.19,.27,.28]],.021,0xd8dce2,12),e.tube([.19,.27,.28],[.2,.29,.84],.03,0xd8dce2,.05,14)):t===`125`?(e.courbe([[.04,.58,-.22],[.08,.24,-.15],[.14,.22,.24]],.016,0x9c7f55,12),e.tube([.14,.22,.24],[.16,.34,.64],.036,o6,.032,10)):(e.courbe([[-.07,.61,-.23],[-.08,.52,-.335],[-.075,.3,-.3],[-.03,.19,-.1],[.05,.185,.1]],.02,0xb08d57),e.courbe([[.07,.61,-.23],[.08,.52,-.335],[.085,.3,-.3],[.07,.19,-.1],[.06,.185,.1]],.02,0xb08d57),e.courbe([[.055,.185,.08],[.11,.21,.22],[.165,.32,.36]],.026,0x9c7f55),e.tube([.17,.33,.37],[.195,.52,.76],.052,l6,.05,14),e.tube([.195,.52,.76],[.198,.54,.8],.05,o6,.03,14))}t!==`electrique`&&t!==`retro500`&&e.boite([.3,.2,.035],[0,.56,-.375],o6,[-.2,0,0]);let a=t===`custom`?.78:t===`supermotard`||t===`trail`?.94:.89,o=t===`supermotard`?.12:t===`gt`?.2:.165;if(e.carene([[-.4,a-.01,.05,.03,2.5],[-.35,a,o*.72,.075,2.6],[-.22,a+.01,o,.115,2.7],[-.06,a,o,.115,2.7],[.08,a-.04,o*.72,.085,2.6],[.18,a-.075,.085,.045,2.6]],n),e.carene([[-.3,a+.095,.012,.014,3],[-.18,a+.113,.035,.012,3],[-.04,a+.104,.035,.012,3]],r),e.tube([0,a+.115,-.17],[0,a+.13,-.17],.035,l6,.033,14),t===`sportive`||t===`gt`){for(let i of[-1,1])e.boite([.03,t===`gt`?.56:.48,t===`gt`?.62:.54],[i*(t===`gt`?.23:.19),.62,-.22],n,[.16,0,0]),e.boite([.032,.08,.4],[i*(t===`gt`?.235:.195),.66,-.22],r,[.16,0,0]),t===`sportive`&&e.boite([.11,.018,.14],[i*.24,.78,-.34],o6,[.22,0,-i*.18]);if(t===`gt`)for(let t of[-1,1])e.boite([.22,.34,.46],[t*.28,.68,.56],n),e.boite([.23,.04,.44],[t*.28,.76,.56],r)}else if(t===`trail`){e.boite([.28,.03,.44],[0,.22,-.06],l6),e.boite([.28,.16,.03],[0,.29,-.28],l6,[-.5,0,0]);for(let t of[-1,1])e.boite([.22,.34,.44],[t*.28,.74,.56],0xb8bec6),e.boite([.23,.04,.46],[t*.28,.9,.56],o6)}else if(t!==`custom`)for(let t of[-1,1])e.boite([.022,.13,.24],[t*.165,.8,-.27],n,[.35,t*.15,0]),e.boite([.012,.13,.2],[t*.13,.68,.18],o6,[-.3,0,0]);let s=t===`custom`?.62:t===`supermotard`||t===`trail`?.88:.8,c=t===`retro500`?6044196:u6;e.carene([[.08,s,.07,.03,3],[.18,s-.005,.115,.035,3.5],[.34,s,.135,.035,3.5],[.45,t===`supermotard`||t===`retro500`?s+.005:s+.035,.12,.04,3.5],[.62,t===`custom`||t===`retro500`?s+.01:s+.075,.1,.03,3.5],[.7,t===`custom`||t===`retro500`?s+.01:s+.08,.07,.02,3]],c),e.carene([[.2,s-.045,.08,.025,3],[.42,s-.015,.115,.045,3],[.66,s+.035,.095,.045,3],[.86,s+.075,.06,.025,3]],n),e.boite([.11,.012,.22],[0,s-.02,.86],o6,[.75,0,0]),e.boite([.17,.11,.008],[0,s-.12,.955],r,[-.25,0,0]),e.tube([0,.7,.2],[0,.42,.29],.018,l6);for(let n=0;n<6;n++)e.ajouter(new ld(.036,.008,6,12).rotateX(Math.PI/2-.3).translate(0,.66-n*.034,.213+n*.011),t===`custom`?l6:0xf0c93a);return e.maillage()}construireFourche(){let e=new n4,{style:t,couleur:n,accent:r}=this.f.visuel,i=t===`custom`||t===`125`||t===`retro500`?l6:0xd59a35,a=t===`sportive`?.03:t===`custom`?.22:.115,o=t===`sportive`?.28:t===`supermotard`||t===`trail`?.37:t===`custom`?.39:.33,s=t===`custom`?.26:.095;for(let r of[-1,1])e.tube([r*.105,.05,-.03],[r*.105,-.3,-.03],.027,i,.027,10),e.tube([r*.105,-.28,-.03],[r*.105,-.52,-.03],.02,0xe4e8ee,.02,10),e.tube([r*.04,.1,0],[r*.2,a+.015,t===`custom`?.08:.03],.012,o6),e.tube([r*.2,a+.015,t===`custom`?.08:.03],[r*o,a,s],.012,o6),e.tube([r*(o-.11),a+.008,t===`custom`?.155:.055],[r*(o+.005),a-.002,s+.005],.018,u6),(t===`supermotard`||t===`trail`)&&e.boite([.13,.06,.04],[r*(o-.04),a+.01,.035],n),e.tube([r*.22,a+.025,.03],[r*.29,a+.15,-.02],.006,o6),e.bille(.05,[r*.305,a+.17,-.025],o6,[1,.62,.3]),e.boite([.06,.022,.03],[r*.16,-.06,-.09],0xf08a24);return e.boite([.27,.03,.09],[0,.04,-.01],o6),e.boite([.27,.035,.09],[0,-.16,-.01],o6),e.tube([0,.05,0],[0,-.17,0],.028,c6),e.tube([0,.05,0],[0,.1,0],.03,o6),t===`sportive`?(e.boite([.34,.24,.2],[0,.02,-.14],n,[-.35,0,0]),e.boite([.24,.22,.016],[0,.2,-.14],3886435,[-.75,0,0])):t===`gt`||t===`trail`?(e.boite([.3,.2,.16],[0,0,-.13],n,[-.25,0,0]),e.boite([.26,.32,.016],[0,.24,-.12],8103104,[-.32,0,0]),t===`trail`&&e.boite([.16,.03,.28],[0,-.14,-.24],n,[.15,0,0])):t===`supermotard`?(e.boite([.22,.22,.06],[0,-.02,-.14],n,[-.2,0,0]),e.boite([.14,.028,.34],[0,-.19,-.22],n,[.08,0,0])):(e.ajouter(new cd(.095,16,10).scale(1,1,.75).translate(0,-.045,-.115),o6),e.ajouter(new ld(.078,.013,8,20).rotateX(-this.f.angleColonne).translate(0,-.045,-.188),t===`retro500`?l6:r),(t===`triple`||t===`roadster`)&&e.boite([.18,.09,.012],[0,.095,-.125],n,[-.6,0,0])),e.boite([.17,.1,.02],[0,.115,-.09],o6,[-.75,0,0]),e.maillage()}construireBasFourche(){let e=new n4,t=this.f.rayonAvant,{style:n,couleur:r}=this.f.visuel;for(let r of[-1,1])e.tube([r*.105,-.03,0],[r*.105,.11,0],.026,o6,.026,10),e.boite([.035,.1,.055],[r*.098,.1,.075],n===`custom`?l6:0xd59a35,[-.5,0,0]),e.boite([.012,.03,.16],[r*.092,t*.62,.02],o6);if(e.rouleau(.014,.25,[0,0,0],l6,10),n!==`supermotard`){let i=new al(t+.022,t+.022,.13,20,1,!0,-.75,1.75).rotateZ(Math.PI/2).rotateX(-Math.PI/2+.12);e.ajouter(i,n===`retro500`?l6:r)}return e.maillage()}construireBras(){let e=new n4,t=this.zAr-.17,n=this.f.rayonArriere-.4;for(let r of[-1,1])e.carene([[0,0,.02,.04,4],[t*.5,n*.5+.02,.018,.045,4],[t+.03,n,.016,.03,4]],l6),e.parts.at(-1).translate(r*.125,0,0);e.boite([.24,.05,.05],[0,0,.1],l6),e.rouleau(.016,.3,[0,n,t],o6,10);for(let r of[.09,-.06])e.tube([-.125,r*.55,-.05],[-.125,n+r*1.05,t],.009,o6,.009,6);return e.boite([.03,.06,.06],[.115,n+.12,t-.03],0xd59a35),e.maillage()}construirePilote(){let e=this.f.visuel.piloteCouleur??2969471,t=0xe4e8ee,n=new n4;n.carene([[-.13,0,.14,.09,2.6],[.05,0,.17,.115,2.6],[.28,.01,.205,.12,2.8],[.42,0,.19,.09,2.6],[.48,0,.09,.06,2]],e),n.carene([[-.02,.1,.08,.03,3],[.2,.13,.1,.035,3],[.4,.085,.06,.03,3]],t),n.boite([.3,.02,.05],[0,-.03,.42],t);let r=n.maillage();this.buste.add(r),this.pilote.add(this.buste);for(let e of[-1,1]){let t=new ri;t.position.set(e*.185,0,.38),this.buste.add(t),this.epaules.push(t);let n=new ri;n.position.set(e*.1,-.02,-.08),this.buste.add(n),this.hanches.push(n)}let i=new n4;i.bille(.142,[0,0,0],t,[.92,1,1.08]),i.bille(.1,[0,-.07,-.075],t,[.92,.72,.95]),i.bille(.128,[0,.012,-.042],d6,[.94,.52,1]),i.ajouter(new ld(.138,.014,6,24,Math.PI*.95).rotateY(-Math.PI/2).rotateX(.35).scale(1,1,1.08),this.f.visuel.couleur);let a=i.maillage();this.pilote.add(a),a.add(this.tete);for(let t of[`G`,`D`])this.membres[`bras`+t]=g6(.055,.045,e),this.membres[`avant`+t]=g6(.045,.034,e),this.membres[`cuisse`+t]=g6(.082,.06,3817292),this.membres[`tibia`+t]=g6(.056,.05,3817292),this.membres[`genou`+t]=new ms(new cd(.066,10,8),e4({color:o6})),this.membres[`coude`+t]=new ms(new cd(.047,10,8),e4({color:e})),this.membres[`main`+t]=new ms(new rl(.085,.06,.09),e4({color:o6})),this.membres[`botte`+t]=new ms(new rl(.075,.075,.25),e4({color:o6}));for(let e of Object.values(this.membres))e.castShadow=!0,this.pilote.add(e);return a}get repereCaisse(){return this.caisse}appliquerDegats(e){this.torsionDegat=Math.min(.18,e*.16)}reparer(){this.torsionDegat=0,this.pivot.rotation.z=0}suivre(e,t,n){let r=this.f,i=(e.solAv.hauteur*r.cgArriere+e.solAr.hauteur*(r.empattement-r.cgArriere))/r.empattement;this.racine.position.set(e.x,i,e.z),this.racine.rotation.y=-e.cap,this.roulis.rotation.z=-e.roulis;let a=e.chute?.14:0;this.caisse.position.set(0,e.y-i-r.arrondiPneu+a,0),this.caisse.rotation.x=e.tangage,this.caisse.position.y-=r.cgHauteur*Math.cos(e.tangage),this.caisse.position.z-=r.cgHauteur*Math.sin(e.tangage);let o=e=>Math.min(.1,Math.max(-.07,e));this.fourche.rotation.y=-e.guidon,this.pivot.rotation.z=this.torsionDegat;let s=r.angleColonne,c=r.rayonAvant-this.hPivot,l=-this.dPivot;this.bas.position.set(0,c*Math.cos(s)+l*Math.sin(s)+o(e.compAv)/Math.cos(s),-c*Math.sin(s)+l*Math.cos(s)),this.rAv.rotation.x=-e.tourAv,this.rAr.rotation.x=-e.tourAr;let u=r.cgArriere-.17;this.angleBras=-Math.atan(o(e.compAr)/u),this.bras.rotation.x=this.angleBras,this.stop.color.set(t?0xff3b2a:9050646),this.afficher(e),this.poser(e,n)}afficher(e){let t=String(Math.round(e.vitesse*3.6)),n=e.fiche.electrique?`D`:e.rapport?String(e.rapport):`N`,r=Math.round(Math.min(1,e.tours/(this.f.rupteur+500))*44),i=`${t} ${n} ${r}`;if(i===this.affiche)return;this.affiche=i;let a=this.ecran;a.fillStyle=`#101a24`,a.fillRect(0,0,48,27);for(let e=0;e<r;e+=2)a.fillStyle=e>38?`#f0503f`:`#6fd6c9`,a.fillRect(2+e,2,1,4);let o=(e,t,n)=>{a.fillStyle=n,[...e].forEach((e,n)=>p6[e].forEach((e,r)=>{for(let i=0;i<3;i++)e&4>>i&&a.fillRect(t+n*8+i*2,10+r*3,2,3)}))};o(t.padStart(3,` `),3,`#f4efe2`),o(n,37,`#f2b53c`),this.image.needsUpdate=!0}poser(e,t){let n=this.f.visuel.style,r=Math.min(1,Math.max(-1,e.decalagePilote/.045)),i=Math.min(1,e.vitesse/55),a=new H(r*(n===`custom`?.08:.1),n===`custom`?.69:n===`supermotard`||n===`trail`?.99:.93,n===`custom`?.34:.33);this.buste.position.copy(a);let o=n===`custom`?-.07+i*.1:(n===`sportive`?.74:n===`supermotard`||n===`trail`?.35:.5)+i*.42,s=Math.sin(o),c=Math.cos(o);this.buste.quaternion.setFromRotationMatrix(new tr().makeBasis(m6([-1,0,0]),m6([0,s,c]),m6([0,c,-s]))),this.buste.quaternion.premultiply(new on().setFromAxisAngle(m6([0,0,-1]),r*.12)),this.racine.updateMatrixWorld(!0);let l=this.pilote.matrixWorld.clone().invert(),u=e=>e.getWorldPosition(new H).applyMatrix4(l),[d,f]=this.epaules.map(u).sort((e,t)=>e.x-t.x),[p,m]=this.hanches.map(u).sort((e,t)=>e.x-t.x),h=d.clone().add(f).multiplyScalar(.5);this.casque.position.set(h.x,h.y+.2,h.z-(n===`custom`?.04:.09)),this.casque.rotation.set(.05,-e.guidon*.4-e.roulis*.25,e.roulis*.5),this.casque.visible=!t,this.buste.visible=!t,this.fourche.updateMatrixWorld(!0),[[`G`,-1,d,p,this.poignees[0]],[`D`,1,f,m,this.poignees[1]]].forEach(i=>{let[a,o,s,c,l]=i,d=u(l),f=_6(s,d,.3,.29,m6([o*.8,-.45,.2]));o4(this.membres[`bras`+a],s,f),o4(this.membres[`avant`+a],f,d),this.membres[`coude`+a].position.copy(f),this.membres[`main`+a].position.copy(d);let p=m6(n===`custom`?[o*.23,.34,-.32]:[o*.215,.43,.27]);e.vitesse<.8&&o<0&&!e.chute&&p.set(n===`custom`?-.28:-.36,.09,n===`custom`?.14:.12);let m=p.clone().add(m6([0,.045,.05])),h=_6(c,m,.44,.43,m6(n===`custom`?[o*(.45+(o*r>0?.45*Math.abs(r):0)),.35,-1]:[o*(.35+(o*r>0?.55*Math.abs(r):0)),.2,-1]));o4(this.membres[`cuisse`+a],c,h),o4(this.membres[`tibia`+a],h,m),this.membres[`genou`+a].position.copy(h),this.membres[`botte`+a].position.copy(p).add(m6([0,0,-.04])),this.membres[`bras`+a].visible=this.membres[`coude`+a].visible=!t})}},y6=null,b6=null;function x6(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new Ec(r);return i.colorSpace=ft,i.magFilter=o,i.minFilter=c,i.anisotropy=4,i}function S6(e,t,n,r,i,a,o=`6,9,16`){e.save(),e.translate(t,n),e.scale(r,i);let s=e.createRadialGradient(0,0,.08,0,0,1);s.addColorStop(0,`rgba(${o},${a})`),s.addColorStop(.58,`rgba(${o},${(a*.62).toFixed(3)})`),s.addColorStop(1,`rgba(${o},0)`),e.fillStyle=s,e.beginPath(),e.arc(0,0,1,0,Math.PI*2),e.fill(),e.restore()}function C6(){return y6||=x6(128,256,(e,t,n)=>{e.clearRect(0,0,t,n),S6(e,t*.5,n*.5,t*.49,n*.48,.72,`8,12,20`);let r=[t*.22,t*.78],i=[n*.23,n*.77];for(let a of r)for(let r of i)S6(e,a,r,t*.17,n*.12,.9,`4,6,12`)})}var w6=class{mesh;baseL=1;baseP=1;constructor(e,t,n){let r=new od(1,1).rotateX(-Math.PI/2),i=new Co({map:e===`moto`?b6||=x6(128,256,(e,t,n)=>{e.clearRect(0,0,t,n),S6(e,t*.5,n*.5,t*.4,n*.46,.64,`8,12,20`),S6(e,t*.5,n*.22,t*.22,n*.15,.92,`4,6,12`),S6(e,t*.5,n*.78,t*.24,n*.15,.92,`4,6,12`)}):C6(),transparent:!0,opacity:.94,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new ms(r,i),this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.rotation.order=`YXZ`,this.reglerTaille(t,n)}reglerTaille(e,t){this.baseL=e,this.baseP=t,this.mesh.scale.set(e,1,t)}suivre(e,t,n,r,i,a,o,s,c){let l=Math.sin(s)*.22;this.mesh.position.set(e+Math.cos(n)*l,r+.024,t+Math.sin(n)*l),this.mesh.rotation.set(a,-n,-o);let u=Math.max(0,i),d=1+Math.min(.45,u*.25);this.mesh.scale.set(this.baseL*d,1,this.baseP*d);let f=c?.78:.94;this.mesh.material.opacity=K(f*Math.exp(-u*.65),.12,f)}},T6=1908776,E6=2500140,eb=0xb4bcc8,tb=3229020,nb=2830138,rb=0xfff4d0,ib=0xe4e8ee,ab=5;function ob(e,t,n,r){let i=t.map(([e,t])=>new V(e,t));nd.area(i)<0&&i.reverse();let a=[],o=(e,t)=>[t*n(e.x,e.y),e.y,e.x];i.forEach((e,t)=>{let n=i[(t+1)%i.length];for(let t=0;t<ab;t++){let r=-1+2*t/ab,i=-1+2*(t+1)/ab;a.push(...o(e,r),...o(e,i),...o(n,r),...o(e,i),...o(n,i),...o(n,r))}});for(let[e,t,n]of nd.triangulateShape(i,[]))a.push(...o(i[e],1),...o(i[n],1),...o(i[t],1),...o(i[e],-1),...o(i[t],-1),...o(i[n],-1));let s=new uo;s.setAttribute(`position`,new Ca(a,3)),s.computeVertexNormals(),e.ajouter(s,r)}function sb(e,t,n,r,i,a,o,s=1.25,c=.55){let l=e.geometry.getAttribute(`position`),u=l.array,d=Math.min(.65,o*.32),f=Math.hypot(i,a),p=f>1e-4?i/f:0,m=f>1e-4?a/f:0;for(let e=0;e<l.count;e++){let i=e*3,a=u[i],l=u[i+1],h=u[i+2],g=t[i],_=t[i+1],v=t[i+2],y=Math.hypot(a-n,h-r);if(y>s)continue;let b=(1-y/s)**2,x=-a,S=-h,C=Math.hypot(x,S)||1,w=f>1e-4?p*.72+x/C*.28:x/C,T=f>1e-4?m*.72+S/C*.28:S/C,E=Math.sin(e*12.7+g*7.3+v*5.1)*.045*b*o,D=a+w*d*b+E,O=l+(Math.abs(E)*.85+(l>.65?d*b*.16:0)),k=h+T*d*b+E,A=D-g,j=O-_,ee=k-v,M=Math.hypot(A,j,ee);if(M>c){let e=c/M;u[i]=g+A*e,u[i+1]=_+j*e,u[i+2]=v+ee*e}else u[i]=D,u[i+1]=O,u[i+2]=k}l.needsUpdate=!0,e.geometry.computeVertexNormals()}var cb=(e,t,n)=>Array.from({length:9},(r,i)=>{let a=i/8*Math.PI;return[e+Math.cos(a)*t,n+Math.sin(a)*t*1.08]});function lb(e,t,n=.2,r=eb){let i=new n4;for(let a of[-1,1])ub(i,e,n,a*t/2,a,r);return i.geometrie()}function ub(e,t,n,r,i,a=eb){e.rouleau(t,n,[r,0,0],E6,24),e.rouleau(t*.68,n+.012,[r,0,0],nb,20);for(let o=0;o<5;o++){let s=o/5*Math.PI*2;e.boite([.03,t*.62,.07],[r+i*(n/2+.005),Math.cos(s)*t*.34,Math.sin(s)*t*.34],a,[s,0,0])}e.tore(t*.68,.018,[r+i*n*.5,0,0],a,22)}function db(e,t,n,r,i,a,o,s){let c=new n4,l=new n4,u=t/2,d=e/2,f=s.bas??.2,p=s.capot+.08,m=(e,t)=>{let n=Math.max(0,(Math.abs(e)-d*.72)/(d*.28));return(u-Math.max(0,t-.6)*.14-Math.max(0,.42-t)*.2)*(1-.15*n*n)};ob(c,[[-d+.06,f],[-d,f+.22],[-d+.05,f+.4],[-d+.2,s.capot-.12],[s.pareBrise-.05,s.capot],[0,p],[s.custode,p+.03],[s.malle,s.coffre],[d-.05,s.coffre-.05],[d,f+.35],[d-.06,f+.04],...cb(i,a+.06,f),...cb(r,a+.06,f)],m,o);let h=(e,t)=>u-.1-(t-p)*.4;ob(c,[[s.pareBrise,s.capot-.02],[s.toit[0],n-.03],[s.toit[1],n-.02],[s.custode+.12,p]],h,tb);let g=h(0,n),_=h(0,p),v=(s.toit[0]+s.toit[1])/2;c.boite([g*2+.03,.05,s.toit[1]-s.toit[0]+.1],[0,n,v],o);for(let e of[-1,1])c.tube([e*_,s.capot,s.pareBrise],[e*g,n,s.toit[0]],.035,o),c.tube([e*g,n,s.toit[1]],[e*_,p,s.custode+.1],.05,o),c.tube([e*g,n,v+.1],[e*(_+.01),p,v+.18],.03,o),c.boite([.16,.12,.1],[e*(u+.04),p+.08,s.pareBrise+.35],o),c.boite([.36,.12,.1],[e*(u*.85-.2),f+.38,-d+.09],rb,[0,e*-.22,0]),l.boite([.38,.12,.08],[e*(u*.85-.2),s.coffre-.18,d-.03],0xffffff);return c.boite([+u,.13,.05],[0,f+.22,-d+.02],T6),c.boite([.52,.11,.03],[0,f+.09,-d+.02],ib),c.boite([.52,.11,.03],[0,f+.26,d+.005],ib),c.boite([u*1.5,.1,.08],[0,f+.07,d-.05],nb),{corps:c.geometrie(),feux:l.geometrie(),rayon:a,voie:t-.24,av:r,ar:i}}var fb=[0xe8e9ec,9279139,3104666,0x9c3038,4025170,3817034],pb=e4({vertexColors:!0}),mb=new Co({color:9314082}),hb=new Co({color:0xff3a2a}),gb=new Map,_b=new Map,vb=(e,t,n)=>{let r=e.get(t);return r||e.set(t,r=n()),r};function yb(e,t,n,r,i,a,o){let s=e.geometry.getAttribute(`position`),c=s.array,l=Math.min(1.8,Math.max(1,o/32)),u=Math.hypot(i,a),d=u>1e-4?i/u:0,f=u>1e-4?a/u:0;for(let e=0;e<s.count;e++){let i=e*3,a=t[i],o=t[i+1],s=t[i+2],u=Math.hypot(a-n,s-r),p=Math.max(.28,1-u/3.4),m=-a,h=-s,g=Math.hypot(m,h)||1,_=d*.55+m/g*.45,v=f*.55+h/g*.45,y=Math.sin(e*19.3+a*9.7+s*6.3)*.14*p*l,b=a+_*.58*p*l+y,x=o+(o>.95?-.3*p:.14*p)+Math.abs(y)*.65,S=s+v*.62*p*l+Math.cos(e*14.1+s*8.1)*.12*p*l,C=b-a,w=x-o,T=S-s,E=Math.hypot(C,w,T);if(E>.92){let e=.92/E;b=a+C*e,x=o+w*e,S=s+T*e}c[i]=b,c[i+1]=Math.max(.12,x),c[i+2]=S}s.needsUpdate=!0,e.geometry.computeVertexNormals()}var bb=class{racine=new ii;av;ar;couleur;endommage=!1;feux;roues;corpsMesh;corpsOrigine=null;constructor(e,t){let n=fb[t%fb.length],r=iy[e];this.couleur=n;let i=vb(gb,`${e}-${t}`,()=>e===0?db(r.L,r.l,r.h,-1.2,1.25,.3,n,{pareBrise:-.95,toit:[-.3,1.35],custode:1.62,capot:.92,coffre:.94,malle:1.8}):e===1?db(r.L,r.l,r.h,-1.4,1.35,.33,n,{pareBrise:-.85,toit:[-.15,.95],custode:1.45,capot:.9,coffre:.98,malle:1.75}):e===2?function(e){let t=new n4,n=new n4,r=(e,t)=>.99-Math.max(0,t-1.1)*.07-(e<-2.3?.06:0);ob(t,[[-2.6+.05,.26],[-2.6,.6],[-2.5,.98],[-1.75,1.2],[-1,2.2],[-.8,2.3],[2.5500000000000003,2.3],[2.6,.35],...cb(1.6,.42,.26),...cb(-1.75,.42,.26)],r,e),ob(t,[[-1.72,1.24],[-1.06,2.13],[-.99,2.13],[-1.6,1.24]],(e,t)=>.93-(t-1.2)*.08,tb);for(let e of[-1,1])t.boite([.02,.6,.85],[e*.955,1.6,-.75],tb),t.boite([.02,.05,2.7],[e*.985,.95,1],nb),t.boite([.18,.26,.12],[e*1.08,1.45,-1.35],T6),t.boite([.3,.2,.08],[e*.72,.86,-2.6+.05],rb),n.boite([.14,.4,.05],[e*.88,1.1,2.605],0xffffff);return t.boite([1.3,.2,.05],[0,.6,-2.6+.01],T6),t.boite([.02,1.7,.02],[0,1.3,2.6],nb),t.boite([1.9,.14,.12],[0,.42,2.6],nb),t.boite([.52,.11,.03],[.3,.62,2.61],ib),{corps:t.geometrie(),feux:n.geometrie(),rayon:.35,voie:1.74,av:-1.75,ar:1.6}}(n):function(e){let t=new n4,n=new n4;ob(t,[[-3.8,.45],[-3.8,1.4],[-3.8+.22,2.65],[-2,2.75],[-2,.5],...cb(-2.75,.55,.45)],()=>1.12,e),ob(t,[[-3.8-.01,1.5],[-3.63,2.45],[-3.5,2.45],[-3.8+.12,1.5]],()=>1,tb),t.boite([2.35,2.35,5.6],[0,1.95,.98],0xe9ebee),t.boite([2.37,.3,5.62],[0,1.6,.98],e),t.boite([.9,.22,7.2],[0,.68,0],nb);for(let e of[-1,1])t.boite([.02,.75,.9],[e*1.13,1.95,-2.85],tb),t.boite([.36,.2,.06],[e*.8,.8,-3.8],rb),t.boite([.2,.5,.12],[e*1.25,1.95,-3.5],T6),t.boite([.06,.4,2.2],[e*1.1,.62,-.6],eb),n.boite([.36,.16,.05],[e*.9,.66,3.8049999999999997],0xffffff);return t.boite([1.7,.4,.05],[0,1.1,-3.8-.005],T6),t.boite([2.2,.14,.1],[0,.52,3.78],0xd8372f),{corps:t.geometrie(),feux:n.geometrie(),rayon:.48,voie:1.95,av:-2.75,ar:2.3}}(n)),a=(e,t)=>{let n=new ms(e,t);return n.castShadow=n.receiveShadow=!0,this.racine.add(n),n};this.corpsMesh=a(i.corps,pb),this.feux=a(i.feux,mb),this.av=i.av,this.ar=i.ar;let o=vb(_b,`${i.rayon}-${i.voie}`,()=>lb(i.rayon,i.voie));this.roues=[i.av,i.ar].map(e=>{let t=a(o,pb);return t.position.set(0,i.rayon,e),t}),this.racine.add(function(e,t){let n=new ms(new od(e,t).rotateX(-Math.PI/2),new Co({map:C6(),transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return n.position.y=.024,n.renderOrder=2,n}(r.l*1.15,r.L*1.08)),this.racine.rotation.order=`YXZ`}deformer(e,t,n,r,i){this.corpsOrigine||=(this.corpsMesh.geometry=this.corpsMesh.geometry.clone(),new Float32Array(this.corpsMesh.geometry.getAttribute(`position`).array)),this.endommage=!0;let a=Math.min(1.85,.95+i*.4);sb(this.corpsMesh,this.corpsOrigine,e,t,n,r,i,a,.58)}pulveriser(e,t,n,r,i){this.corpsOrigine||=(this.corpsMesh.geometry=this.corpsMesh.geometry.clone(),new Float32Array(this.corpsMesh.geometry.getAttribute(`position`).array)),this.endommage=!0,yb(this.corpsMesh,this.corpsOrigine,e,t,n,r,i),i>=44?this.roues.forEach(e=>{e.visible=!1}):this.roues[0]&&(this.roues[0].visible=!1)}reparer(){if(this.endommage){if(this.corpsOrigine){let e=this.corpsMesh.geometry.getAttribute(`position`);e.array.set(this.corpsOrigine),e.needsUpdate=!0,this.corpsMesh.geometry.computeVertexNormals()}this.roues.forEach(e=>{e.visible=!0}),this.endommage=!1}}freiner(e){this.feux.material=e?hb:mb}tourner(e){for(let t of this.roues)t.rotation.x=-e}},xb=class{racine=new ii;repereCaisse=new ii;roues=[];feux;volant=new ii;habitacle=new ii;dehors;corpsMesh;corpsOrigine;aileronMesh=null;constructor(e){let t=e.fiche,n=t.visuel,r=-(t.empattement-t.cgArriere),i=t.cgArriere,a=this.repereCaisse,o=t.longueur/2,s=t.largeur/2,c=(()=>{switch(n.carrosserie){case`citadine`:return{pareBrise:-.92,toit:[-.3,1.32],custode:1.56,capot:.9,coffre:.94,malle:o-.12,bas:.2};case`compacte`:return{pareBrise:-.88,toit:[-.22,1.25],custode:1.66,capot:.88,coffre:.92,malle:o-.16,bas:.19};case`berline`:return{pareBrise:-.85,toit:[-.15,.95],custode:1.52,capot:.89,coffre:.96,malle:o-.25,bas:.2};case`muscle`:return{pareBrise:-.58,toit:[.06,.85],custode:1.58,capot:.92,coffre:.96,malle:o-.15,bas:.18};case`rallye`:return{pareBrise:-.82,toit:[-.15,.95],custode:1.52,capot:.88,coffre:.94,malle:o-.2,bas:.22};case`supercar`:return{pareBrise:-1.05,toit:[-.35,.55],custode:1.3,capot:.72,coffre:.84,malle:o-.14,bas:.14};case`4x4`:return{pareBrise:-.96,toit:[-.38,1.72],custode:1.92,capot:1.12,coffre:1.16,malle:o-.12,bas:.34};default:return{pareBrise:-.72,toit:[-.05,.62],custode:1.38,capot:.86,coffre:.95,malle:1.62,bas:.2}}})(),l=db(t.longueur,t.largeur,n.hauteur,r,i,t.rayonRoue,n.couleur,c),u=(e,t,n)=>{let r=new ms(e,t);return r.castShadow=r.receiveShadow=!0,n.add(r),r},d=u(l.corps,pb,a);this.feux=u(l.feux,mb,a),this.corpsMesh=d,this.corpsOrigine=new Float32Array(l.corps.getAttribute(`position`).array);let f=new n4;if(n.bandes!==void 0)for(let e of[-.2,.2])f.boite([.16,.014,Math.max(.8,(-o*.6-c.pareBrise)*-1)],[e,c.capot-.04,(c.pareBrise-o)/2+.15],n.bandes,[.1,0,0]);if(n.aileron){let e=new n4,r=n.carrosserie===`rallye`?c.coffre+.26:n.carrosserie===`supercar`?c.coffre+.24:c.coffre+.14;e.boite([t.largeur*.82,.04,n.carrosserie===`supercar`?.3:.2],[0,r,o-.14],T6,[-.1,0,0]);for(let n of[-t.largeur*.3,t.largeur*.3])e.boite([.04,r-c.coffre+.08,.14],[n,(r+c.coffre)/2,o-.16],T6);this.aileronMesh=u(e.geometrie(),pb,a)}if(n.carrosserie===`muscle`&&f.boite([.52,.08,.92],[0,c.capot+.02,-1.25],T6),n.carrosserie===`rallye`){f.boite([.46,.07,.38],[0,c.capot+.03,-1.15],n.couleur);for(let e of[-.46,-.16,.16,.46])f.bille(.08,[e,c.bas+.44,-o+.02],rb)}if(n.carrosserie===`supercar`){for(let e of[-1,1])f.boite([.06,.28,.72],[e*(s-.02),.5,.45],T6);f.boite([t.largeur*.75,.18,.12],[0,.22,o-.03],T6)}if(n.carrosserie===`4x4`&&(f.boite([1.28,.44,.08],[0,.72,-o-.02],T6),f.boite([t.largeur*.74,.08,1.8],[0,n.hauteur+.08,.45],nb),f.rouleau(t.rayonRoue*.85,.24,[0,1.05,o+.12],E6,18)),!t.electrique){let e=n.carrosserie===`citadine`?[.42]:[-.48,.48];for(let t of e)f.tube([t,c.bas+.07,o-.02],[t,c.bas+.07,o+.14],.045,eb)}let p=u(f.geometrie(),pb,a);this.dehors=this.aileronMesh?[d,p,this.aileronMesh]:[d,p];for(let r of e.roues){let e=new n4,i=new ii,o=Math.sign(r.l);ub(e,t.rayonRoue,n.carrosserie===`4x4`?.28:.22,0,o,n.jantes),i.position.set(r.l,t.rayonRoue,-r.a),i.rotation.order=`YXZ`,a.add(i),this.roues.push({pivot:i,roue:u(e.geometrie(),pb,i)})}let m=new n4().boite([1.44,.2,.5],[0,.78,-.52],nb).boite([.44,.09,.2],[-.36,.9,-.42],T6).boite([.3,.16,.03],[.06,.8,-.26],4152184).boite([.05,.6,1.7],[-.77,.6,.2],nb).boite([.05,.6,1.7],[.77,.6,.2],nb).boite([.24,.07,.02],[.02,n.hauteur-.13,-.2],9415099).boite([.26,.09,.02],[.02,n.hauteur-.13,-.215],T6);if(ob(m,[[-o+.05,.6],[-o+.2,.7],[-.77,c.capot],[-.72,c.capot-.06],[-o+.2,.55]],e=>(s-.04)*(1-.13*Math.max(0,(-e-1.5)/.6)**2),n.couleur),n.bandes!==void 0)for(let e of[-.2,.2])m.boite([.16,.012,.95],[e,c.capot-.04,-1.27],n.bandes,[.115,0,0]);for(let e of[-1,1])m.tube([e*.78,.84,-.74],[e*.62,n.hauteur-.01,-.05],.03,4869982),m.boite([.16,.12,.08],[e*.95,1,-.42],n.couleur),m.boite([.13,.09,.01],[e*.95,1,-.375],9415099);m.boite([1.28,.04,.9],[0,n.hauteur,.36],4869982),this.habitacle.add(new ms(m.geometrie(),pb));let h=new n4().ajouter(new ld(.175,.016,8,28),T6).boite([.33,.03,.02],[0,0,0],nb).boite([.03,.17,.02],[0,-.085,0],nb).bille(.045,[0,0,0],0xd8372f,[1,1,.4]);this.volant.add(new ms(h.geometrie(),pb)),this.volant.position.set(-.36,.86,-.17),this.volant.rotation.set(-.35,0,0),this.habitacle.add(this.volant),a.add(this.habitacle),this.racine.add(a),a.rotation.order=`YXZ`}deformer(e,t,n,r,i){let a=Math.min(1.85,.95+i*.4);sb(this.corpsMesh,this.corpsOrigine,e,t,n,r,i,a,.65)}detacherRoue(e){this.roues[e]&&(this.roues[e].pivot.visible=!1)}pulveriser(e,t,n,r,i){yb(this.corpsMesh,this.corpsOrigine,e,t,n,r,i),this.casserAileron()}casserAileron(){this.aileronMesh&&(this.aileronMesh.userData.casse=!0,this.aileronMesh.visible=!1)}reparer(){let e=this.corpsMesh.geometry.getAttribute(`position`);e.array.set(this.corpsOrigine),e.needsUpdate=!0,this.corpsMesh.geometry.computeVertexNormals();for(let e of this.roues)e.pivot.visible=!0;this.aileronMesh&&(this.aileronMesh.userData.casse=!1,this.aileronMesh.visible=!0)}suivre(e,t,n){let r=this.repereCaisse,i=e.fiche.cgHauteur;this.racine.position.set(e.x,e.y,e.z),r.rotation.set(e.tangage,-e.cap,-e.roulis),r.position.set(0,-i,0).applyEuler(r.rotation),e.roues.forEach((t,n)=>{let r=this.roues[n],i=e.degats?e.degats.roues[n]:0,a=n%2==0?-1:1,o=i>.12?Math.sin(t.tour)*i*.18:0,s=i>.12?a*i*.32:0;r.pivot.position.y=e.fiche.rayonRoue+Math.max(-.09,Math.min(.1,t.comp)),r.pivot.rotation.y=(t.avant?-e.braquage:0)+o,r.pivot.rotation.z=s,r.roue.rotation.x=-t.tour}),this.feux.material=t?hb:mb,this.habitacle.visible=n;for(let e of this.dehors)(e===this.aileronMesh&&this.aileronMesh&&!this.aileronMesh.userData.casse||e!==this.aileronMesh)&&(e.visible=!n);this.volant.children[0].rotation.z=-e.braquage*6}},Sb=7,Cb=()=>(Sb=Sb*16807%0x7fffffff)/0x7fffffff;function wb(e,t){let n=new Uint8Array(e*e*4),r=new W;for(let i=0;i<e;i++)for(let a=0;a<e;a++)r.setHex(t(a,i),L),n.set([r.r*255,r.g*255,r.b*255,255],(i*e+a)*4);let i=new gs(n,e,e);return i.colorSpace=ft,i.wrapS=i.wrapT=er,i.magFilter=o,i.minFilter=c,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}var Tb=e=>e[Math.floor(Cb()*e.length)],Eb=class{scene=new pi;obstacles=[];obstaclesPiste=[];grille=new Map;grillePiste=new Map;groupePiste=new ii;decorProcedural=null;soleil=new op(0xfff0d2,2.9);ciel=new vf(0xbcd8ff,8161882,1.12);dome;loin=new ii;montagnesLoin=new ii;pluie;route;constructor(){let e=this.scene;e.fog=new fi(0xc4d9e6,220,1500),this.soleil.castShadow=!0,this.soleil.shadow.mapSize.set(2048,2048);let t=this.soleil.shadow.camera;t.left=t.bottom=-14,t.right=t.top=14,t.near=1,t.far=160,this.soleil.shadow.bias=-35e-5,this.soleil.shadow.normalBias=.014,this.soleil.shadow.radius=2,e.add(this.soleil,this.soleil.target,this.ciel),this.dome=this.construireCiel(),this.loin.add(this.dome),this.loin.add(this.montagnesLoin),this.montagnes(),e.add(this.loin),e.add(this.groupePiste),this.terrain(),this.construireRoute(),this.arbres(),this.bordures(),this.paddock(),this.pluie=this.construirePluie(),e.add(this.pluie),this.indexerObstacles(this.obstacles,this.grille),this.obstaclesPiste=this.obstacles,this.grillePiste=this.grille}indexerObstacles(e,t){t.clear();for(let n of e){let{x:e,z:r,demi:i}=dy(n),a=Math.floor((e-i)/12),o=Math.floor((e+i)/12),s=Math.floor((r-i)/12),c=Math.floor((r+i)/12);for(let e=a;e<=o;e++)for(let r=s;r<=c;r++){let i=`${e},${r}`,a=t.get(i);a?a.push(n):t.set(i,[n])}}}utiliserPiste(){this.decorProcedural&&=(this.scene.remove(this.decorProcedural.groupe),this.decorProcedural.dispose(),null),this.groupePiste.visible=!0,this.loin.visible=!0,this.montagnesLoin.visible=!0;let e=this.scene.fog;e.near=220,e.far=1500,this.obstacles=this.obstaclesPiste,this.grille=this.grillePiste}utiliserDecorProcedural(e){this.decorProcedural&&(this.scene.remove(this.decorProcedural.groupe),this.decorProcedural.dispose()),this.groupePiste.visible=!1,this.loin.visible=!0,this.montagnesLoin.visible=!1,this.decorProcedural=e;let t=this.scene.fog;t.near=450,t.far=3600,this.scene.add(e.groupe)}autour=(e,t)=>{let n=Math.floor(e/12),r=Math.floor(t/12),i=new Set,a=[];for(let o=n-1;o<=n+1;o++)for(let n=r-1;n<=r+1;n++)for(let r of this.grillePiste.get(`${o},${n}`)??[]){if(i.has(r))continue;i.add(r);let{x:n,z:o,demi:s}=dy(r);Math.hypot(n-e,o-t)<s+5&&a.push(r)}return a};mettrePluie(e){this.pluie.visible=e,this.soleil.intensity=e?1.15:2.9,this.ciel.intensity=e?1.65:1.12;let t=this.scene.fog;t.color.set(e?0x9aa8b4:0xc4d9e6),this.decorProcedural?(t.near=e?220:450,t.far=e?1200:3600):(t.near=e?120:220,t.far=e?700:1500),this.dome.material.uniforms.pluie.value=+!!e,this.route.color.set(e?9080988:0xffffff),this.decorProcedural?.mettrePluie(+!!e)}suivre(e,t,n,r){let i=28/2048,a=Math.round(e.x/i)*i,o=Math.round(e.z/i)*i,s=Math.round(e.y/i)*i;this.soleil.target.position.set(a,s,o),this.soleil.position.set(a-38,s+62,o+30),this.loin.position.set(t.x,0,t.z),this.decorProcedural?.suivre(e,r),this.pluie.visible&&(this.pluie.position.copy(t).addScaledVector(n,.25),this.pluie.position.y-=r*14%6)}construireCiel(){let e=new ms(new cd(6200,32,20),new vd({side:1,depthWrite:!1,fog:!1,uniforms:{pluie:{value:0}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vP; uniform float pluie;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5); }
        float b(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec3 d = normalize(vP); float y = max(d.y, 0.);
          vec3 c = mix(vec3(.68,.81,.92), vec3(.14,.38,.72), pow(sqrt(y), .88));
          vec2 q = d.xz/(y+.18); float n = b(q*1.2)*.52 + b(q*2.7)*.31 + b(q*6.2)*.17;
          float a = smoothstep(.03,.20,y);
          float nuage = smoothstep(.52, .74, n) * a;
          c = mix(c, vec3(.96,.97,.99), nuage * 0.85);
          float s = max(dot(d, normalize(vec3(-38.,62.,30.))), 0.0);
          c += vec3(1.,.94,.78) * (pow(s, 320.0) * 1.4 + pow(s, 18.0) * 0.16) * (1.0 - pluie * 0.9);
          c = mix(c, vec3(.36,.41,.47)*(0.82+n*.35), pluie*.94);
          gl_FragColor = vec4(c,1.); }`}));return e.frustumCulled=!1,e.renderOrder=-2,e}montagnes(){let e=(e,t,n,r,i)=>{let a=[],o=[],s=new W(n),c=new W(r),l=new W,u=Array.from({length:i*6},()=>Cb()-.5),d=new H(-.5,.65,.4).normalize(),f=(n,r)=>{let a=n%i,o=u[r*i+a],s=(n+r%2*.5+(r?o*.7:0))/i*Math.PI*2,c=a/i*Math.PI*2,l=.5+.24*Math.sin(c*5+e)+.16*Math.sin(c*11+e*2)+.2*u[a],d=e-(1-r/5)*t*.8;return new H(Math.cos(s)*d,-60+(60+t*l)*(r/5)**.9+(r&&r<5?o*t*.12:0),Math.sin(s)*d)},p=(e,n,r)=>{let i=n.clone().sub(e).cross(r.clone().sub(e)).normalize();i.y<0&&i.negate();let u=(e.y+n.y+r.y)/3;l.copy(u>t*.47?c:s).multiplyScalar(.72+.34*Math.max(0,i.dot(d))+(i.x<0?.05:0));for(let t of[e,n,r])a.push(t.x,t.y,t.z),o.push(l.r,l.g,l.b)};for(let e=0;e<5;e++)for(let t=0;t<i;t++){let n=f(t,e),r=f(t+1,e),i=f(t,e+1),a=f(t+1,e+1);e%2?(p(n,r,a),p(n,a,i)):(p(n,r,i),p(r,a,i))}let m=new uo;m.setAttribute(`position`,new Ca(a,3)),m.setAttribute(`color`,new Ca(o,3));let h=new ms(m,new Co({vertexColors:!0,side:2,fog:!1}));h.frustumCulled=!1,this.montagnesLoin.add(h)};e(2300,760,0x9db6cf,0xf2f6fa,64),e(1750,330,8232880,9416893,74)}terrain(){let e=[],t=[],n=[],r=[],i=new W,a=[8365649,9154648,7641420,9942370].map(e=>new W(e));for(let r=0;r<=231;r++)for(let o=0;o<=223;o++){let s=-420+o*7,c=-960+r*7,l=iv(s,c),u=l?Math.abs(l.d):99,d=dv(s,c,l);u<6.5?d-=.5:u<16&&(d-=.05),e.push(s,d,c),n.push(s/4,c/4);let f=Math.sin(s*.021)*Math.cos(c*.017)+Math.sin(s*.007+c*.011);i.copy(a[Math.min(3,Math.max(0,Math.floor((f+1.6)*1.2)))]),d>62&&i.lerp(new W(0x9b9a86),Math.min(1,(d-62)/25)),t.push(i.r,i.g,i.b)}for(let e=0;e<231;e++)for(let t=0;t<223;t++){let n=e*224+t,i=n+1,a=n+223+1,o=a+1;r.push(n,a,i,i,a,o)}let o=new uo;o.setAttribute(`position`,new Ca(e,3)),o.setAttribute(`color`,new Ca(t,3)),o.setAttribute(`uv`,new Ca(n,2)),o.setIndex(r),o.computeVertexNormals();let s=new ms(o,e4({vertexColors:!0,map:this.herbe()}));s.receiveShadow=!0,this.groupePiste.add(s)}_herbe;herbe(){return this._herbe??=wb(64,()=>Tb([0xffffff,0xffffff,0xf4f6ea,0xe6ecd6,0xd6e0c2,0xfffde8]))}ruban(e,t,n,r,i=()=>!0,a=!0){let o=[],s=[],c=[],l=ev.length,u=0;for(let r=0;r<=l;r++){let i=ev[r%l],a=e(r%l);u=a.length;for(let e of a){let a=i.x-i.tz*e,c=i.z+i.tx*e;o.push(a,dv(a,c)+t-(Math.abs(e)>15?.2:0),c),s.push(...n(e,r*ev[1].s))}}for(let e=0;e<l;e++)if(i(e))for(let t=0;t<u-1;t++){let n=e*u+t,r=n+1,i=n+u,a=i+1;c.push(n,r,i,r,a,i)}let d=new uo;d.setAttribute(`position`,new Ca(o,3)),d.setAttribute(`uv`,new Ca(s,2)),d.setIndex(c),d.computeVertexNormals();let f=new ms(d,r);return f.receiveShadow=a,this.groupePiste.add(f),f}construireRoute(){let e=wb(128,(e,t)=>{let n=Cb();return n<.03?8290956:n<.12?5659237:n<.55?6580339:t%64==0&&n<.6?5922409:6975097});this.route=e4({map:e}),this.ruban(()=>[-16,-11,-8,-4.5-w0],0,(e,t)=>[e/4,t/4],e4({color:8694099,map:this.herbe()})),this.ruban(()=>[4.5+w0,8,11,16],0,(e,t)=>[e/4,t/4],e4({color:8694099,map:this.herbe()}));let t=e4({color:0xffffff,map:wb(64,()=>Tb([0xb3a285,0xa89778,0xbcac90,0xb3a285,0x9a8a6d,0xc7b99e]))});this.ruban(()=>[-4.5-w0,-5.5,-4.5],0,(e,t)=>[e/3,t/3],t),this.ruban(()=>[4.5,5.5,4.5+w0],0,(e,t)=>[e/3,t/3],t),this.ruban(()=>[-4.55,-2.25,0,2.25,4.55],.012,(e,t)=>[e/4,t/4],this.route);let n=e4({color:0xf2f1ea,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.ruban(()=>[-4.3,-4.15],.018,()=>[0,0],n),this.ruban(()=>[4.15,4.3],.018,()=>[0,0],n),this.ruban(()=>[-.07,.07],.018,()=>[0,0],n,e=>e%7<2),this.ruban(e=>{let t=Math.max(-1,Math.min(1,ev[e].courbure*90))*2.2;return[t-.8,t+.8]},.015,()=>[0,0],new Co({color:2105898,transparent:!0,opacity:.16,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));let r=wb(8,(e,t)=>t<4?0xd23b32:0xf4f1ea);r.minFilter=c;let i=e4({map:r,side:2}),a=e=>Math.abs(ev[e].courbure)>.006;this.ruban(()=>[-5.4,-4.5],.03,(e,t)=>[e,t/4],i,a),this.ruban(()=>[4.5,5.4],.03,(e,t)=>[e,t/4],i,a);let o=ev[8],s=new n4;for(let e=0;e<18;e++)for(let t=0;t<4;t++)s.boite([.5,.004,.5],[-4.25+e*.5,.022,t*.5],(e+t)%2?2237484:0xf4f1ea);let l=s.maillage();l.position.set(o.x,dv(o.x,o.z),o.z),l.rotation.y=-hv(8),l.castShadow=!1,this.groupePiste.add(l);let u=new ms(new od(lv.xMax-lv.xMin,lv.zMax-lv.zMin).rotateX(-Math.PI/2),this.route);u.position.set((lv.xMin+lv.xMax)/2,2.012,(lv.zMin+lv.zMax)/2),u.receiveShadow=!0,this.groupePiste.add(u);let d=new ms(new od(uv.xMax-uv.xMin,uv.zMax-uv.zMin).rotateX(-Math.PI/2),this.route);d.position.set((uv.xMin+uv.xMax)/2,2.012,(uv.zMin+uv.zMax)/2),d.receiveShadow=!0,this.groupePiste.add(d)}semer(e,t,n=.12){let r=new Map,i=new H;for(let e of t){i.setFromMatrixPosition(e);let t=`${Math.floor(i.x/180)},${Math.floor(i.z/180)}`,n=r.get(t);n?n.push(e):r.set(t,[e])}let a=e4({vertexColors:!0}),o=new W;for(let t of r.values()){let r=new Ts(e,a,t.length);r.castShadow=r.receiveShadow=!0,t.forEach((e,t)=>{r.setMatrixAt(t,e);let i=1-n+Cb()*n*2;r.setColorAt(t,o.setRGB(i,i*(.96+Cb()*.08),i*.95))}),r.computeBoundingSphere(),this.groupePiste.add(r)}}arbres(){let e=new n4().tube([0,0,0],[0,1.4,0],.17,7031349,.13,6);for(let t=0;t<4;t++)e.ajouter(new ol(1.75-t*.38,2.3-t*.15,8),t%2?4158536:3499584,a4([0,2+t*1.35,0],[0,t*.6,0]));let t=new n4().tube([0,0,0],[.1,2.4,0],.2,7295296,.12,6);[[0,3.6,0,1.55,6263878],[.9,3.1,.4,1.05,5408064],[-.9,3.2,-.3,1.1,7053900],[.1,4.6,-.2,1.05,7908948]].forEach(([e,n,r,i,a])=>t.ajouter(new ad(i,1),a,a4([e,n,r],[i,e,0],[1,.86,1])));let n=new n4;[[0,.35,0,.6,6986314],[.5,.25,.2,.42,5999170]].forEach(([e,t,r,i,a])=>n.ajouter(new ad(i,1),a,a4([e,t,r],[0,i,0],[1,.75,1])));let r=new n4().ajouter(new cl(.7),0x9a9a98,a4([0,.25,0],[.4,.2,0],[1.2,.7,1])),i=[[],[],[],[]];for(let e=0;e<5200;e++){let e=-400+Cb()*1500,t=-930+Cb()*1550,n=iv(e,t),r=n?Math.abs(n.d):99;if(r<15||e>-75&&e<35&&t>-140&&t<70)continue;let a=Math.sin(e*.012+2)+Math.cos(t*.014-e*.004),o=Cb(),s=a>.35?o<.82?0:1:o<.1?1:o<.2?0:o<.33?2:o<.37?3:-1;if(s<0)continue;let c=s<2?.8+Cb()*.75:.7+Cb()*.9;i[s].push(a4([e,dv(e,t,n)-.12,t],[0,Cb()*6.28,0],[c,c*(.9+Cb()*.25),c])),s!==2&&r<60&&this.obstacles.push({x:e,z:t,r:s===3?.6*c:.2*c,nom:s===3?`un rocher`:`un arbre`})}[e,t,n,r].forEach((e,t)=>this.semer(e.geometrie(),i[t]));let a=new n4;for(let e=0;e<4;e++)a.ajouter(new ol(.05,.34,3),e%2?0x9bbb5e:8233036,a4([Math.cos(e*1.7)*.1,.13,Math.sin(e*1.7)*.1],[Math.sin(e)*.4,e,Math.cos(e)*.4]));let o=[];for(let e=0;e<6500;e++){let e=ev[Math.floor(Cb()*ev.length)],t=(Cb()<.5?-1:1)*(7.4+Cb()**1.6*16),n=e.x-e.tz*t,r=e.z+e.tx*t,i=.7+Cb()*1.1;o.push(a4([n,dv(n,r),r],[0,Cb()*6,0],[i,i,i]))}this.semer(a.geometrie(),o)}bordures(){let e=new n4,t=[],n=[],r=ev.length;for(let i=0;i<r;i+=2){let a=0;for(let e=-8;e<=8;e++)a+=ev[(i+e+r)%r].courbure/17;if(Math.abs(a)<.0065)continue;let o=a>0?-1:1,s=ev[i],c=ev[(i+2)%r],l=(e,t)=>{let n=e.x-e.tz*12.5*o,r=e.z+e.tx*12.5*o;return[n,dv(n,r)+t,r]},u=l(s,0),d=l(c,0),f=Math.hypot(d[0]-u[0],d[2]-u[2])+.06,p=Math.atan2(d[0]-u[0],d[2]-u[2]),m=[(u[0]+d[0])/2,(u[1]+d[1])/2,(u[2]+d[2])/2],h=-Math.atan2(d[1]-u[1],f);for(let[t,n,r]of[[.68,0xd5dae0,.13],[.58,0x9ba4b0,.07],[.48,0xd5dae0,.13]])e.ajouter(new rl(.05,r,f),n,a4([m[0],m[1]+t,m[2]],[h,p,0]));if(t.push(a4(l(s,.33))),this.obstacles.push({forme:`segment`,x1:u[0],z1:u[2],x2:d[0],z2:d[2],r:.25,nom:`le rail`}),i%12==0&&Math.abs(a)>.009){let e=l(s,0);n.push(a4([e[0]-s.tz*o*.8,e[1],e[2]+s.tx*o*.8],[0,-Math.atan2(s.tx,-s.tz),0],[a>0?1:-1,1,1]))}}let i=e.maillage();this.groupePiste.add(i),this.semer(new n4().boite([.09,.75,.12],[0,0,0],8226192).geometrie(),t,.02);let a=new n4().boite([.07,1.1,.07],[0,.55,0],8226192).boite([1.3,.85,.05],[0,1.45,0],2306140);for(let e of[-.3,.22])a.boite([.42,.12,.02],[e,1.58,.035],0xf4f1ea,[0,0,-.75]),a.boite([.42,.12,.02],[e,1.32,.035],0xf4f1ea,[0,0,.75]);let o=a.geometrie(),s=n.filter(e=>e.determinant()>0),c=n.filter(e=>e.determinant()<0);if(this.semer(o,s,.01),c.length){let e=a.boite([0,0,0],[0,0,0],0).geometrie().scale(-1,1,1),t=e.getAttribute(`position`),n=e.getAttribute(`normal`);for(let e of[t,n])for(let t=0;t<e.count;t+=3){let[n,r,i]=[e.getX(t+1),e.getY(t+1),e.getZ(t+1)];e.setXYZ(t+1,e.getX(t+2),e.getY(t+2),e.getZ(t+2)),e.setXYZ(t+2,n,r,i)}this.semer(e,c.map(e=>e.multiply(new tr().makeScale(-1,1,1))),.01)}let l=[];for(let e=0;e<r;e+=12)for(let t of[-1,1]){let n=ev[e],r=n.x-n.tz*t*7.1,i=n.z+n.tx*t*7.1;l.push(a4([r,dv(r,i),i],[0,hv(e),0]))}this.semer(new n4().boite([.12,.95,.06],[0,.45,0],0xf0efe8).boite([.125,.16,.065],[0,.72,0],0xd23b32).geometrie(),l,.02)}paddock(){let e=new n4,t=(t,n,r,i,a,o,s)=>{let c=dv(t,n)-.4;e.boite([r,a,i],[t,c+a/2,n],o),e.boite([r+.3,6,i+.3],[t,c-2.6,n],9407104);for(let o of[-1,1])e.boite([r*.58,.18,i+.8],[t+o*r*.265,c+a+r*.115,n],s,[0,0,-o*.42]);e.boite([r*.98,r*.2,i-.1],[t,c+a+r*.03,n],o);for(let o=0;o<Math.floor(i/3);o++)e.boite([.06,1.1,.9],[t+r/2+.02,c+a*.55,n-i/2+1.7+o*3],5074572),e.boite([.1,1.3,.12],[t+r/2+.03,c+a*.55,n-i/2+1.05+o*3],9067068);this.obstacles.push({forme:`boite`,x:t,z:n,cap:0,dl:r/2,dL:i/2,nom:`un bâtiment`})};t(-32,-40,10,16,5,0xe9dcc2,0xb5533c),t(-34,-68,8,11,4.2,0xd9c7a5,0x9c4a38),t(-36,-8,9,12,6,0xcfd6d8,6122362),this.groupePiste.add(S4(ov,(e,t)=>dv(e,t))),this.obstacles.push(...h2(ov)),this.groupePiste.add(s4(sv,(e,t)=>dv(e,t))),this.obstacles.push(...hy(sv));for(let e of cv)this.groupePiste.add(y4(e,(e,t)=>dv(e,t)));let n=ev[8],r=dv(n.x,n.z);for(let t of[-1,1])e.boite([.35,6,.35],[n.x+t*6.6,r+3,n.z],3752014),this.obstacles.push({x:n.x+t*6.6,z:n.z,r:.3,nom:`le portique`});e.boite([13.6,1.3,.4],[n.x,r+5.6,n.z],0xd8372f);for(let t=0;t<26;t++)for(let i=0;i<2;i++)e.boite([.5,.25,.42],[n.x-6.4+t*.512,r+6.4+i*.25,n.z],(t+i)%2?2237484:0xf4f1ea);this.groupePiste.add(e.maillage())}construirePluie(){let e=[];for(let t=0;t<900;t++){let t=(Cb()-.5)*26,n=Cb()*14-2,r=(Cb()-.5)*26;e.push(t,n,r,t,n+.45,r)}let t=new uo;t.setAttribute(`position`,new Ca(e,3));let n=new _c(t,new ac({color:0xc8d6e4,transparent:!0,opacity:.55,depthWrite:!1}));return n.frustumCulled=!1,n.visible=!1,n}},e8=class{traces;iT=0;points;vie;vit;iP=0;N=420;derniers=[];constructor(e){this.traces=new Ts(new od(.11,.5).rotateX(-Math.PI/2),new Co({color:1513501,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),1400),this.traces.frustumCulled=!1,this.traces.count=0,e.add(this.traces);let t=new uo;t.setAttribute(`position`,new ba(new Float32Array(this.N*3).fill(-999),3)),t.setAttribute(`color`,new ba(new Float32Array(this.N*3),3)),this.vie=new Float32Array(this.N),this.vit=new Float32Array(this.N*3),this.points=new Cc(t,new vc({size:.2,vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1})),this.points.frustumCulled=!1,e.add(this.points)}trace(e,t,n,r,i){let a=this.derniers[i];a&&Math.hypot(a[0]-e,a[2]-n)<.3||(this.derniers[i]=[e,t,n],this.traces.setMatrixAt(this.iT,a4([e,t+.025,n],[0,-r,0])),this.iT=(this.iT+1)%1400,this.traces.count=Math.max(this.traces.count,this.iT),this.traces.instanceMatrix.needsUpdate=!0)}vider(){this.iT=0,this.traces.count=0,this.derniers=[],this.vie.fill(0);let e=this.points.geometry.getAttribute(`position`);for(let t=0;t<this.N;t++)e.setY(t,-999);e.needsUpdate=!0}souffler(e,t,n,r,i){let a=this.iP;this.iP=(a+1)%this.N,this.vie[a]=.9,this.points.geometry.getAttribute(`position`).setXYZ(a,e,t,n),i.toArray(this.points.geometry.getAttribute(`color`).array,a*3),this.points.geometry.getAttribute(`color`).needsUpdate=!0,this.vit.set(r,a*3)}avancer(e){let t=this.points.geometry.getAttribute(`position`);for(let n=0;n<this.N;n++)this.vie[n]>0&&(this.vie[n]-=e,this.vie[n]<=0?t.setY(n,-999):t.setXYZ(n,t.getX(n)+this.vit[n*3]*e,t.getY(n)+this.vit[n*3+1]*e,t.getZ(n)+this.vit[n*3+2]*e));t.needsUpdate=!0}},t8={id:`mono125`,nom:`Mésange 125`,categorie:`125`,architecture:`Mono 125 cm³`,description:`Ultra-légère et rassurante, idéale pour apprendre les trajectoires et la ville.`,typeSon:`mono`,freinMoteur:.65,visuel:{style:`125`,couleur:3903141,accent:0xf4efe2,jantes:2830138,piloteCouleur:3820126},masse:128,pilote:80,empattement:1.34,cgHauteur:.59,cgArriere:.66,inertieRoulis:17,inertieTangage:29,inertieLacet:32,angleColonne:.42,chasse:.092,inertieDirection:.28,rayonAvant:.295,rayonArriere:.3,inertieRoueAvant:.26,inertieRoueArriere:.34,arrondiPneu:.055,angleMax:.85,raideurAvant:15500,raideurArriere:19500,amortAvant:1200,amortArriere:1500,scx:.42,couple:[[0,6],[1500,9.5],[3500,11.5],[5500,12.2],[7500,12.6],[8500,12.1],[9500,10.2],[10200,6]],ralenti:1400,rupteur:9800,inertieMoteur:.011,primaire:3.1,rapports:[2.85,1.94,1.45,1.18,1,.88],finale:3.2,freinAvant:650,freinArriere:300,coupleEmbrayage:60,reservoir:11,consoSpecifique:250,pneuAvant:{mu:1.12,derive:16,carrossage:.9,glissement:15,relaxation:.09,chargeRef:1e3},pneuArriere:{mu:1.1,derive:22,carrossage:.95,glissement:16,relaxation:.11,chargeRef:1050}},n8={id:`supermotard`,nom:`Faucon 450 SM`,categorie:`Supermotard`,architecture:`Mono 450 cm³`,description:`Poids plume, gros frein moteur et wheelings faciles. Redoutable dans les épingles.`,typeSon:`mono`,freinMoteur:1.55,adherenceTerre:.35,visuel:{style:`supermotard`,couleur:0xf07a24,accent:1908776,jantes:1908776,piloteCouleur:2500916},masse:118,pilote:80,empattement:1.44,cgHauteur:.68,cgArriere:.71,inertieRoulis:18,inertieTangage:31,inertieLacet:34,angleColonne:.45,chasse:.105,inertieDirection:.3,rayonAvant:.305,rayonArriere:.312,inertieRoueAvant:.28,inertieRoueArriere:.38,arrondiPneu:.062,angleMax:.95,raideurAvant:14e3,raideurArriere:17500,amortAvant:1180,amortArriere:1450,scx:.46,couple:[[0,18],[1500,32],[3500,44],[5500,50],[7e3,51],[8200,47],[9200,39],[1e4,24]],ralenti:1650,rupteur:9500,inertieMoteur:.015,primaire:2.35,rapports:[2.42,1.85,1.47,1.21,1.02],finale:3,freinAvant:920,freinArriere:390,coupleEmbrayage:110,reservoir:9,consoSpecifique:280,pneuAvant:{mu:1.24,derive:17,carrossage:.95,glissement:16,relaxation:.09,chargeRef:1e3},pneuArriere:{mu:1.22,derive:23,carrossage:1,glissement:18,relaxation:.1,chargeRef:1050}},r8={id:`mono500`,nom:`Alouette 500`,categorie:`Classique`,architecture:`Mono 500 cm³`,description:`Gros mono longue course : couple bas, volant lourd, gros frein moteur et caractère à chaque coup de piston.`,typeSon:`mono`,freinMoteur:1.6,adherenceTerre:.25,visuel:{style:`retro500`,couleur:8137001,accent:0xf4efe2,jantes:0xc8ced6,piloteCouleur:3880242},masse:162,pilote:80,empattement:1.41,cgHauteur:.6,cgArriere:.69,inertieRoulis:21,inertieTangage:37,inertieLacet:41,angleColonne:.455,chasse:.108,inertieDirection:.35,rayonAvant:.31,rayonArriere:.31,inertieRoueAvant:.34,inertieRoueArriere:.44,arrondiPneu:.062,angleMax:.84,raideurAvant:16500,raideurArriere:20500,amortAvant:1350,amortArriere:1700,scx:.44,couple:[[0,22],[1200,34],[2500,41],[4e3,44],[5200,43],[6200,38],[7200,30],[7800,18]],ralenti:1150,rupteur:7400,inertieMoteur:.034,primaire:2.15,rapports:[2.55,1.82,1.38,1.12,.94],finale:2.75,freinAvant:880,freinArriere:380,coupleEmbrayage:130,reservoir:14,consoSpecifique:255,pneuAvant:{mu:1.14,derive:16.5,carrossage:.92,glissement:15.5,relaxation:.095,chargeRef:1200},pneuArriere:{mu:1.14,derive:23,carrossage:.96,glissement:17,relaxation:.11,chargeRef:1250}},i8={id:`roadster`,nom:`Vireo 750 R`,categorie:`Roadster`,architecture:`Twin 750 cm³`,description:`L'équilibre parfait entre agilité, couple à mi-régime et stabilité à haute vitesse.`,typeSon:`twin`,freinMoteur:1,visuel:{style:`roadster`,couleur:0xd8372f,accent:0xe4e8ee,jantes:0xd59a35,piloteCouleur:2969471},masse:192,pilote:80,empattement:1.42,cgHauteur:.62,cgArriere:.7,inertieRoulis:24,inertieTangage:42,inertieLacet:46,angleColonne:.436,chasse:.1,inertieDirection:.36,rayonAvant:.3,rayonArriere:.317,inertieRoueAvant:.36,inertieRoueArriere:.5,arrondiPneu:.07,angleMax:.93,raideurAvant:19e3,raideurArriere:24e3,amortAvant:1500,amortArriere:1900,scx:.4,couple:[[0,30],[1500,50],[3e3,63],[5e3,72],[7e3,80],[8500,82],[1e4,77],[11e3,66],[12e3,45]],ralenti:1300,rupteur:11500,inertieMoteur:.022,primaire:1.75,rapports:[2.85,2.05,1.62,1.35,1.17,1.04],finale:2.75,freinAvant:1050,freinArriere:420,coupleEmbrayage:150,reservoir:15,consoSpecifique:265,pneuAvant:{mu:1.24,derive:17,carrossage:.95,glissement:16,relaxation:.09,chargeRef:1400},pneuArriere:{mu:1.2,derive:24,carrossage:1,glissement:18,relaxation:.11,chargeRef:1400}},a8=[t8,n8,r8,i8,{id:`trail`,nom:`Gypaète 900 T`,categorie:`Trail`,architecture:`Twin 900 cm³`,description:`Suspensions longues, roue avant de 21" et excellente motricité sur gravier ou terre.`,typeSon:`twin`,freinMoteur:1.05,adherenceTerre:.55,visuel:{style:`trail`,couleur:5143122,accent:0xf4efe2,jantes:0xc29b45,piloteCouleur:4869442},masse:218,pilote:80,empattement:1.53,cgHauteur:.69,cgArriere:.75,inertieRoulis:30,inertieTangage:54,inertieLacet:58,angleColonne:.46,chasse:.115,inertieDirection:.41,rayonAvant:.34,rayonArriere:.325,inertieRoueAvant:.44,inertieRoueArriere:.54,arrondiPneu:.065,angleMax:.84,raideurAvant:15500,raideurArriere:19500,amortAvant:1350,amortArriere:1700,scx:.47,couple:[[0,36],[1500,62],[3500,82],[5500,92],[7e3,94],[8500,84],[9500,68],[10300,46]],ralenti:1200,rupteur:9800,inertieMoteur:.026,primaire:1.75,rapports:[2.75,1.98,1.56,1.3,1.12,.96],finale:2.75,freinAvant:1e3,freinArriere:440,coupleEmbrayage:170,reservoir:22,consoSpecifique:260,pneuAvant:{mu:1.12,derive:16.5,carrossage:.92,glissement:15,relaxation:.1,chargeRef:1500},pneuArriere:{mu:1.12,derive:23,carrossage:.96,glissement:17,relaxation:.11,chargeRef:1550}},{id:`custom`,nom:`Bison 1200 V`,categorie:`Custom`,architecture:`V-Twin 1 200 cm³`,description:`V-Twin 45° coupleux et posé, assise basse, commandes avancées et gros grondement grave.`,typeSon:`vtwin`,freinMoteur:1.45,visuel:{style:`custom`,couleur:2500916,accent:0xb4bcc8,jantes:0xc2c8d2,piloteCouleur:3880242},masse:282,pilote:80,empattement:1.6,cgHauteur:.54,cgArriere:.72,inertieRoulis:34,inertieTangage:66,inertieLacet:74,angleColonne:.54,chasse:.13,inertieDirection:.48,rayonAvant:.32,rayonArriere:.32,inertieRoueAvant:.48,inertieRoueArriere:.64,arrondiPneu:.068,angleMax:.66,raideurAvant:17500,raideurArriere:22e3,amortAvant:1450,amortArriere:1850,scx:.52,couple:[[0,48],[900,76],[2e3,96],[3200,102],[4200,94],[5e3,78],[5800,56],[6200,32]],ralenti:820,rupteur:5800,inertieMoteur:.068,primaire:1.5,rapports:[2.35,1.68,1.3,1.08,.9],finale:2.18,freinAvant:920,freinArriere:480,coupleEmbrayage:200,reservoir:17,consoSpecifique:275,pneuAvant:{mu:1.08,derive:16.5,carrossage:.9,glissement:15,relaxation:.1,chargeRef:1750},pneuArriere:{mu:1.1,derive:24,carrossage:.95,glissement:17,relaxation:.12,chargeRef:1900}},{id:`triple`,nom:`Guêpe 900 RS`,categorie:`Roadster+`,architecture:`3 cyl 900 cm³`,description:`Le meilleur des deux mondes : le couple du twin et l'allonge du 4 cylindres.`,typeSon:`triple`,freinMoteur:.9,visuel:{style:`triple`,couleur:3902558,accent:0xf2b53c,jantes:1908776,piloteCouleur:2500916},masse:184,pilote:80,empattement:1.41,cgHauteur:.61,cgArriere:.69,inertieRoulis:23,inertieTangage:40,inertieLacet:44,angleColonne:.415,chasse:.095,inertieDirection:.34,rayonAvant:.3,rayonArriere:.318,inertieRoueAvant:.35,inertieRoueArriere:.48,arrondiPneu:.072,angleMax:.95,raideurAvant:21e3,raideurArriere:26500,amortAvant:1650,amortArriere:2050,scx:.38,couple:[[0,35],[1500,62],[3500,82],[6e3,94],[8500,98],[1e4,92],[11200,78],[12200,52]],ralenti:1250,rupteur:11800,inertieMoteur:.02,primaire:1.68,rapports:[2.75,2.02,1.6,1.32,1.15,1.02],finale:2.75,freinAvant:1120,freinArriere:430,coupleEmbrayage:170,reservoir:15,consoSpecifique:262,pneuAvant:{mu:1.28,derive:17.5,carrossage:.96,glissement:16.5,relaxation:.09,chargeRef:1380},pneuArriere:{mu:1.25,derive:24.5,carrossage:1,glissement:18.5,relaxation:.11,chargeRef:1400}},{id:`sportive`,nom:`Fauvette 1000 RR`,categorie:`Sportive`,architecture:`4 cyl 1 000 cm³`,description:`200 ch dans les tours, châssis acéré, ailerons et gommes hypersport. Exigeante à la limite.`,typeSon:`i4`,freinMoteur:.75,appuiAero:.12,visuel:{style:`sportive`,couleur:2447271,accent:0xf4efe2,jantes:0xd8372f,piloteCouleur:0xd8372f},masse:198,pilote:80,empattement:1.44,cgHauteur:.59,cgArriere:.69,inertieRoulis:23,inertieTangage:43,inertieLacet:47,angleColonne:.415,chasse:.096,inertieDirection:.36,rayonAvant:.3,rayonArriere:.322,inertieRoueAvant:.34,inertieRoueArriere:.49,arrondiPneu:.075,angleMax:.99,raideurAvant:25500,raideurArriere:31e3,amortAvant:1950,amortArriere:2350,scx:.31,couple:[[0,26],[2500,48],[5e3,70],[7500,92],[1e4,110],[11500,115],[13e3,110],[14200,96],[15e3,62]],ralenti:1450,rupteur:14500,inertieMoteur:.017,primaire:1.62,rapports:[2.6,2.02,1.68,1.44,1.28,1.15],finale:2.55,freinAvant:1220,freinArriere:410,coupleEmbrayage:190,reservoir:16,consoSpecifique:270,pneuAvant:{mu:1.32,derive:18,carrossage:.98,glissement:17,relaxation:.085,chargeRef:1450},pneuArriere:{mu:1.3,derive:25,carrossage:1.02,glissement:19,relaxation:.1,chargeRef:1500}},{id:`gt`,nom:`Albatros 1300 GT`,categorie:`Routière`,architecture:`4 cyl 1 300 cm³`,description:`Impériale sur les longs trajets, très stable à haute vitesse avec 24 L d'autonomie.`,typeSon:`i4`,freinMoteur:.8,visuel:{style:`gt`,couleur:6055544,accent:0xd59a35,jantes:9081504,piloteCouleur:2830138},masse:275,pilote:80,empattement:1.54,cgHauteur:.6,cgArriere:.74,inertieRoulis:36,inertieTangage:68,inertieLacet:75,angleColonne:.455,chasse:.112,inertieDirection:.44,rayonAvant:.305,rayonArriere:.32,inertieRoueAvant:.42,inertieRoueArriere:.58,arrondiPneu:.068,angleMax:.84,raideurAvant:22e3,raideurArriere:28e3,amortAvant:1750,amortArriere:2250,scx:.36,couple:[[0,48],[1500,78],[3500,108],[5500,126],[7e3,132],[8500,122],[9800,104],[10600,70]],ralenti:1100,rupteur:10200,inertieMoteur:.03,primaire:1.56,rapports:[2.52,1.85,1.44,1.18,.99,.86],finale:2.68,freinAvant:1140,freinArriere:500,coupleEmbrayage:210,reservoir:24,consoSpecifique:252,pneuAvant:{mu:1.18,derive:17.5,carrossage:.95,glissement:16,relaxation:.095,chargeRef:1850},pneuArriere:{mu:1.18,derive:24.5,carrossage:.98,glissement:18,relaxation:.11,chargeRef:1950}},{id:`electrique`,nom:`Voltige E-R`,categorie:`Électrique`,architecture:`Électrique direct`,description:`Couple instantané sans boîte de vitesses, silence de sifflement et 100 % de puissance au col.`,typeSon:`elec`,freinMoteur:1.2,electrique:!0,visuel:{style:`electrique`,couleur:0xe8edf2,accent:4113604,jantes:1908776,piloteCouleur:1908784},masse:212,pilote:80,empattement:1.43,cgHauteur:.59,cgArriere:.7,inertieRoulis:26,inertieTangage:46,inertieLacet:50,angleColonne:.43,chasse:.1,inertieDirection:.36,rayonAvant:.3,rayonArriere:.317,inertieRoueAvant:.36,inertieRoueArriere:.52,arrondiPneu:.07,angleMax:.92,raideurAvant:20500,raideurArriere:25500,amortAvant:1600,amortArriere:2e3,scx:.38,couple:[[0,118],[2500,118],[5e3,112],[7500,96],[1e4,72],[12500,50],[13500,35]],ralenti:0,rupteur:13e3,inertieMoteur:.028,primaire:1,rapports:[1],finale:5.8,freinAvant:1080,freinArriere:440,coupleEmbrayage:260,reservoir:14,consoSpecifique:0,pneuAvant:{mu:1.22,derive:17,carrossage:.95,glissement:16,relaxation:.09,chargeRef:1500},pneuArriere:{mu:1.2,derive:24,carrossage:1,glissement:18,relaxation:.11,chargeRef:1550}}],o8=e=>a8.find(t=>t.id===e)??i8,s8={arcade:{nom:`Arcade`,aides:{equilibre:!0,abs:!0,antipatinage:!0,stabilite:!0,boiteAuto:!0,embrayageAuto:!0,rattrapage:1.5,adherence:1.3,vivacite:1.25,chocs:14}},route:{nom:`Accessible`,aides:{equilibre:!0,abs:!0,antipatinage:!0,stabilite:!0,boiteAuto:!0,embrayageAuto:!0,rattrapage:1,adherence:1.08,vivacite:1,chocs:7}},sport:{nom:`Réaliste`,aides:{equilibre:!0,abs:!0,antipatinage:!0,stabilite:!1,boiteAuto:!1,embrayageAuto:!0,rattrapage:.4,adherence:1,vivacite:1,chocs:4.5}},simulation:{nom:`Simulation pure`,aides:{equilibre:!1,abs:!1,antipatinage:!1,stabilite:!1,boiteAuto:!1,embrayageAuto:!1,rattrapage:0,adherence:1,vivacite:1,chocs:3.5}}},c8=e=>5+.02*e,l8=8,u8=[3.5,5,7,9,12,16,21,27,34,42,51,61,72,85],d8=(e,t)=>e.map(e=>t[0].map((n,r)=>e.reduce((e,n,i)=>e+n*t[i][r],0))),f8=e=>e[0].map((t,n)=>e.map(e=>e[n])),p8=class{reglages;cumul=0;constructor(e){this.reglages=u8.map(t=>function(e,t){let{A:n,B:r}=function(e,t){let n=e.masse+e.pilote,r=e.cgArriere,i=e.empattement-r,a=e.cgHauteur,o=a-e.arrondiPneu,s=.6*e.scx*t*t*a/e.empattement,c=Math.max(n*y0*.15,n*y0*r/e.empattement-s),l=Math.max(n*y0*.15,n*y0*i/e.empattement+s),u=e.inertieRoueAvant*t/e.rayonAvant,d=u+e.inertieRoueArriere*t/e.rayonArriere,f=e.pneuAvant,p=e.pneuArriere,m=Math.sin(e.angleColonne),h=Math.cos(e.angleColonne),g=(...e)=>Array.from({length:l8},(t,n)=>e.reduce((e,[t,r])=>e+t*r[n],0)),_=e=>Array.from({length:l8},(t,n)=>+(e===n)),v=g([-c*f.derive,_(6)],[c*f.carrossage,_(2)],[c*f.carrossage*m,_(4)]),y=g([-l*p.derive,_(7)],[l*p.carrossage,_(2)]),b=g([n*y0*o/e.inertieRoulis,_(2)],[-a/e.inertieRoulis,v],[-a/e.inertieRoulis,y],[-d/e.inertieRoulis,_(1)],[-u*h/e.inertieRoulis,_(5)]);return{A:[g([1/n,v],[1/n,y],[-t,_(1)],[-o,b]),g([i/e.inertieLacet,v],[-r/e.inertieLacet,y],[d/e.inertieLacet,_(3)]),_(3),b,_(5),g([-e.chasse/e.inertieDirection,v],[e.chasse*c/e.inertieDirection,_(2)],[u*h/e.inertieDirection,_(3)],[-c8(t)/e.inertieDirection,_(5)]),g([1/f.relaxation,_(0)],[i/f.relaxation,_(1)],[-t*h/f.relaxation,_(4)],[-t/f.relaxation,_(6)]),g([1/p.relaxation,_(0)],[-r/p.relaxation,_(1)],[-t/p.relaxation,_(7)])],B:[0,0,0,0,0,1/e.inertieDirection,0,0]}}(e,t),i=n.map((e,t)=>e.map((e,n)=>e*.001+ +(t===n))),a=i,o=r.map(e=>[e*.001]),s=o;for(let e=1;e<5;e++)o=d8(i,o).map((e,t)=>[e[0]+s[t][0]]),a=d8(i,a);let c=[0,.4,60,2.5,1,.12,0,0],l=c.map((e,t)=>c.map((n,r)=>t===r?e:0)),u=f8(a),d=f8(o),f=[];for(let e=0;e<900;e++){let e=d8(l,a),t=d8(d,e)[0],n=.0006925207756232687+d8(d,d8(l,o))[0][0];f=t.map(e=>e/n),l=d8(u,e).map((e,n)=>e.map((e,r)=>e-t[n]*f[r]+(n===r?c[n]:0)))}let p=[0,1,4,6,7],m=[0,1,3,5,6,7],h=function(e,t){let n=t.length,r=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)Math.abs(r[i][e])>Math.abs(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]];for(let t=0;t<n;t++){if(t===e)continue;let i=r[t][e]/r[e][e];for(let a=e;a<=n;a++)r[t][a]-=i*r[e][a]}}return r.map((e,t)=>e[n]/e[t])}(m.map(e=>[...p.map(t=>n[e][t]),r[e]]),m.map(e=>-n[e][2])),g=Array(l8).fill(0);return p.forEach((e,t)=>g[e]=h[t]),{gains:f,equilibre:g,couple:h[5]}}(e,t))}oublier(){this.cumul=0}couple(e,t,n,r){let i=K(n,u8[0],u8[u8.length-1]),a=0;for(;a<u8.length-2&&i>u8[a+1];)a++;let o=(i-u8[a])/(u8[a+1]-u8[a]),s=this.reglages[a],c=this.reglages[a+1],l=(e,t)=>e+(t-e)*o,u=Math.tan(t),d=Math.cos(t),f=e[2]-t;Math.abs(f)<.3&&(this.cumul=K(this.cumul+f*160*r,-45,45));let p=l(s.couple,c.couple)*u+this.cumul;for(let n=0;n<l8;n++){let r=n===2?t:l(s.equilibre[n],c.equilibre[n])*u*(n===4?d:1);p-=l(s.gains[n],c.gains[n])*(e[n]-r)}return p}},m8=1.45,h8=m8*Math.tan(Math.PI/2/m8);function g8(e){return e<55?.86+.14*Math.sin(K(e,0,55)/55*(Math.PI/2)):e<110?1:1-.005*Math.min(e-110,60)}var _8=e=>1-.38*J(3,14,Math.abs(e));function v8(e,t,n,r,i,a){if(t<=0)return{fx:0,fy:0,usage:0,part:0};let o=K(t/e.chargeRef,.2,3),s=e.mu*a*(1-.06*(o-1)),c=e.glissement*n/s,l=(-e.derive*r+e.carrossage*i)/s,u=Math.hypot(c,l);if(u<1e-9)return{fx:0,fy:0,usage:0,part:0};let d=s*t*Math.sin(m8*Math.atan(u/m8));return{fx:d*c/u,fy:d*l/u,usage:u/h8,part:Math.sin(m8*Math.atan(u/m8))}}var y8={gaz:0,freinAvant:0,freinArriere:0,freinMain:0,embrayage:0,direction:0,poids:0},b8=.001,x8=60/(2*Math.PI),S8={fx:0,fy:0,usage:0,part:0},C8=class{genre=`moto`;fiche;aides={...s8.route.aides};vent={x:0,z:0};altitudeBase=0;carburant;consoInst=0;consoFacteur=1;masseCargaison=0;x=0;z=0;y=0;cap=0;vy=0;u=0;v=0;lacet=0;roulis=0;roulisV=0;tangage=0;tangageV=0;guidon=0;guidonV=0;roueAv=0;roueAr=0;tourAv=0;tourAr=0;moteur=0;rapport=1;tempAv=45;tempAr=45;chute=!1;raisonChute=``;tempsChute=0;chargeAv=0;chargeAr=0;compAv=0;compAr=0;effortAv=S8;effortAr=S8;accelLat=0;accelLong=0;absActif=0;tcActif=0;frottement=0;coupleGuidon=0;sauvetage=0;angleVoulu=0;decalagePilote=0;solAv={hauteur:0,mu:1,roulement:.015};solAr={hauteur:0,mu:1,roulement:.015};penteLong=0;devers=0;derAv=0;derAr=0;glisAv=0;glisAr=0;coupure=0;attente=0;modAbsAv=1;modAbsAr=1;modTc=1;burn=!1;appuiAvant=1;enAir=0;limite=.8;pilote;constructor(e){this.fiche=e,this.pilote=new p8(e),this.moteur=e.ralenti/x8,this.carburant=e.reservoir}get tours(){return this.moteur*x8}get vitesse(){return Math.hypot(this.u,this.v)}get masse(){return(this.fiche.electrique?this.fiche.masse+this.fiche.pilote:this.fiche.masse+this.fiche.pilote-(this.fiche.reservoir-this.carburant)*.74)+this.masseCargaison}get capaciteReservoir(){return this.fiche.reservoir}get panneSeche(){return this.consoFacteur>0&&this.carburant<=1e-4}get pressionTurbo(){return 0}get electrique(){return!!this.fiche.electrique}get gabarit(){return{demiLargeur:.36,demiLongueur:1.02,inertie:1e6}}remplir(e){let t=Math.max(0,Math.min(e,this.fiche.reservoir-this.carburant));return this.carburant+=t,t}subirChoc(e,t,n,r){this.roulisV+=K(-t*.3,-2.4,2.4),this.tangageV+=K(e*.22,-2.2,2.2),this.guidonV+=K(t*.55,-4,4),r>2&&(this.derAv*=.5,this.derAr*=.5)}contacts(){let e=Math.sin(this.cap),t=Math.cos(this.cap),n=this.fiche.cgArriere,r=this.fiche.empattement-n,i=[];return this.chargeAv>0&&i.push({id:0,x:this.x+e*r,z:this.z-t*r,usage:this.effortAv.usage,sol:this.solAv,arriere:!1}),this.chargeAr>0&&i.push({id:1,x:this.x-e*n,z:this.z+t*n,usage:this.effortAr.usage,sol:this.solAr,arriere:!0}),i}placer(e,t,n,r,i=0){let a=this.fiche;this.x=e,this.z=t,this.cap=n,this.u=i,this.v=this.vy=this.lacet=0,this.roulis=this.roulisV=this.tangageV=this.guidon=this.guidonV=0;let o=Math.sin(n),s=Math.cos(n),c=a.empattement-a.cgArriere,l=r(e+o*c,t-s*c).hauteur,u=r(e-o*a.cgArriere,t+s*a.cgArriere).hauteur;if(this.tangage=Math.atan2(l-u,a.empattement),this.y=u+(l-u)*(a.cgArriere/a.empattement)+a.cgHauteur,this.roueAv=i/a.rayonAvant,this.roueAr=i/a.rayonArriere,this.derAv=this.derAr=this.glisAv=this.glisAr=0,this.angleVoulu=this.decalagePilote=this.coupure=this.attente=0,this.modAbsAv=this.modAbsAr=this.modTc=1,this.pilote.oublier(),this.chute=!1,this.raisonChute=``,this.tempsChute=0,this.rapport=1,i>1){for(;this.rapport<a.rapports.length&&this.roueAr*this.demult(this.rapport)*x8>a.rupteur*.57;)this.rapport++;this.moteur=Math.max(a.ralenti/x8,this.roueAr*this.demult(this.rapport))}else this.moteur=a.ralenti/x8}demult(e){return e===0?0:this.fiche.primaire*this.fiche.rapports[e-1]*this.fiche.finale}changerRapport(e){if(this.coupure>0||this.chute)return;let t=this.rapport+e;t<1||t>this.fiche.rapports.length||e<0&&this.roueAr*this.demult(t)*x8>this.fiche.rupteur*1.02||(this.rapport=t,this.coupure=e>0?.09:.14)}tomber(e){this.chute||(this.chute=!0,this.raisonChute=e,this.tempsChute=0)}pas(e,t,n=b8){let r=this.fiche,i=this.masse,a=r.cgArriere,o=r.empattement-a,s=r.cgHauteur,c=Math.sin(this.cap),l=Math.cos(this.cap),u=Math.cos(this.tangage),d=Math.sin(this.tangage),f=Math.cos(this.roulis),p=Math.sin(this.roulis),m={av:o*u+s*d,ar:a*u-s*d},h=this.x+c*m.av,g=this.z-l*m.av,_=this.x-c*m.ar,v=this.z+l*m.ar;if(this.solAv=t(h,g),this.solAr=t(_,v),this.penteLong=Math.atan2(this.solAv.hauteur-this.solAr.hauteur,m.av+m.ar),this.devers=Math.atan2(t(this.x+l*.35,this.z+c*.35).hauteur-t(this.x-l*.35,this.z-c*.35).hauteur,.7),this.chute)return this.glisserAuSol(n);let y=this.y-s*u+o*d,b=this.y-s*u-a*d,x=this.vy+(s*d+o*u)*this.tangageV,S=this.vy+(s*d-a*u)*this.tangageV,C=Math.tan(this.penteLong)*this.u,w=i*y0*a/r.empattement,T=i*y0*o/r.empattement;this.compAv=this.solAv.hauteur-y,this.compAr=this.solAr.hauteur-b,this.chargeAv=this.suspension(w,r.raideurAvant,r.amortAvant,this.compAv,C-x),this.chargeAr=this.suspension(T,r.raideurArriere,r.amortArriere,this.compAr,C-S);let E=this.chargeAv,D=this.chargeAr,O=E+D,k=Math.atan(Math.tan(this.guidon)*Math.cos(r.angleColonne)/Math.max(f,.3)),A=Math.cos(k),j=Math.sin(k),ee=this.v+o*this.lacet,M=this.v-a*this.lacet,N=this.u*A+ee*j,te=ee*A-this.u*j,ne=(e,t,r,i)=>K(e+(t-Math.abs(r)*e)/i*n,-3,3);this.derAv=E>0?ne(this.derAv,te,N,r.pneuAvant.relaxation):0,this.derAr=D>0?ne(this.derAr,M,this.u,r.pneuArriere.relaxation):0;let P=this.roueAv*r.rayonAvant-N,F=this.roueAr*r.rayonArriere-this.u;this.glisAv=E>0?ne(this.glisAv,P,N,.1):0,this.glisAr=D>0?ne(this.glisAr,F,this.u,.1):0;let re=.12*(1-J(1,5,Math.abs(this.u))),ie=e=>r.adherenceTerre&&e<.85?q(e,.92,r.adherenceTerre):e;this.effortAv=v8(r.pneuAvant,E,this.glisAv+re*P,this.derAv+re*te,this.roulis+this.devers+this.guidon*Math.sin(r.angleColonne),ie(this.solAv.mu)*this.aides.adherence*g8(this.tempAv)*_8(P)),this.effortAr=v8(r.pneuArriere,D,this.glisAr+re*F,this.derAr+re*M,this.roulis+this.devers,ie(this.solAr.mu)*this.aides.adherence*g8(this.tempAr)*_8(F));let{fx:ae,fy:oe}=this.effortAv,{fx:se,fy:ce}=this.effortAr,le=x0(this.altitudeBase+this.y),ue=this.u-(this.vent.x*c-this.vent.z*l),de=this.v-(this.vent.x*l+this.vent.z*c),fe=Math.hypot(ue,de),pe=-.5*le*r.scx*fe*ue,me=-.5*le*r.scx*1.9*fe*de,he=-Math.sign(this.u)*J(0,.3,Math.abs(this.u))*(E*this.solAv.roulement+D*this.solAr.roulement),ge=0,_e=Math.abs(this.roulis+this.devers)-r.angleMax;this.frottement=Math.max(0,_e),_e>0&&(ge=Math.min(_e*9e3,.35*i*y0));let ve=ae*A-oe*j+se+pe+he-i*y0*Math.sin(this.penteLong)-ge*.4*Math.sign(this.u),ye=ae*j+oe*A+ce,be=ye+me-i*y0*Math.sin(this.devers),xe=s-r.arrondiPneu,Se=Math.sin(this.roulis+this.devers),Ce=Math.cos(this.roulis+this.devers),we=xe*Se+this.decalagePilote*Ce,Te=xe*Ce+r.arrondiPneu,Ee=r.inertieRoueAvant*this.roueAv,et=Ee+r.inertieRoueArriere*this.roueAr,tt=O*we-ye*Te-et*this.lacet*f-Ee*Math.cos(r.angleColonne)*this.guidonV-me*.05;tt-=Math.sign(this.roulis)*ge*.45;let nt=1-(this.aides.equilibre?J(1.5,4.5,Math.abs(this.u)):J(.5,2,Math.abs(this.u)));if(nt>0){let e=this.aides.equilibre?this.angleVoulu*.6:0;tt+=nt*K(-3200*(this.roulis-e)-520*this.roulisV,-900,900)}if(this.sauvetage=0,this.aides.rattrapage>0&&Math.abs(this.u)>1.5){let e=Math.sign(this.roulis),t=Math.abs(this.roulis)-K(this.angleVoulu*e,0,this.limite)-.04,n=J(.75,1.3,Math.max(this.effortAv.usage,this.effortAr.usage));t>0&&n>0&&(this.sauvetage=n*this.aides.rattrapage*K(2600*t+260*this.roulisV*e,0,1100)),tt-=e*this.sauvetage}let rt=tt/r.inertieRoulis,it=(o*(oe*A+ae*j)-a*ce+(ae*A+se)*we+et*this.roulisV*f)/r.inertieLacet;this.accelLong=ve/i,this.accelLat=be/i;let at=this.accelLong+(this.v+xe*f*this.roulisV)*this.lacet,ot=this.accelLat-this.u*this.lacet-xe*(f*rt-p*this.roulisV*this.roulisV),st=r.appuiAero?.5*le*r.appuiAero*this.u*Math.abs(this.u):0,ct=this.y-this.solAv.hauteur,I=this.y-this.solAr.hauteur,lt=e.poids*r.pilote*.25*y0,ut=st*(.45*m.ar-.55*m.av),dt=(E*m.av-D*m.ar+ut+(ae*A*ct+se*I)*f-lt)/r.inertieTangage,ft=(O-st)/i-y0*Math.cos(this.penteLong),L=-r.chasse*(oe*Ce-E*Se)-ae*r.arrondiPneu*Se;this.piloter(e,n);let pt=(this.coupleGuidon+L+Ee*Math.cos(r.angleColonne)*this.roulisV-c8(Math.abs(this.u))*this.guidonV)/r.inertieDirection;if(this.transmission(e,ae,se,le,n),this.u+=at*n,this.v+=ot*n,this.vy+=ft*n,this.y+=this.vy*n,this.lacet+=it*n,this.cap+=this.lacet*n,this.roulisV+=rt*n,this.roulis+=this.roulisV*n,this.tangageV+=dt*n,this.tangage+=this.tangageV*n,this.guidonV+=pt*n,this.guidon+=this.guidonV*n,Math.abs(this.guidon)>.6&&(this.guidon=.6*Math.sign(this.guidon),this.guidonV*=-.2),this.x+=(this.u*c+this.v*l)*n,this.z+=(-this.u*l+this.v*c)*n,this.tourAv+=this.roueAv*n,this.tourAr+=this.roueAr*n,this.chauffer(n,P,te,F,M),Math.abs(this.roulis+this.devers)>1.2){let e=this.effortAv.usage,t=this.effortAr.usage;this.tomber(e>1&&e>t?`perte de l'avant`:t>1?`perte de l'arrière`:`trop d'angle`)}else this.tangage-this.penteLong>1.15?this.tomber(`moto retournée en cabrage`):this.tangage-this.penteLong<-.95?this.tomber(`passage par-dessus l'avant`):(Math.min(this.compAv,this.compAr)>.32||Math.max(this.compAv,this.compAr)>.38)&&this.tomber(`choc trop violent`)}suspension(e,t,n,r,i){if(r<-.012-e/t)return 0;let a=Math.max(0,r-.085)*9e4;return Math.max(0,e+t*r+a+n*(i>0?.8:1.2)*i)}piloter(e,t){let n=this.fiche,r=Math.max(Math.abs(this.u),1),i=K(e.direction,-1,1),a=this.aides.equilibre?i*.045+K((this.angleVoulu-this.roulis)*.05-this.roulisV*.02,-.03,.03):i*.045-K(this.roulisV*.05,-.03,.03);if(this.enAir=this.chargeAv<=0?this.enAir+t:0,this.aides.equilibre&&this.enAir>.12&&Math.abs(this.u)>1){let e=K((i*.1-this.roulis)*.7-this.roulisV*.16,-.1,.1);this.decalagePilote+=K(e-this.decalagePilote,-1.6*t,1.6*t),this.angleVoulu=this.roulis,this.coupleGuidon=-6*this.guidonV-20*this.guidon;return}if(this.decalagePilote+=K(a-this.decalagePilote,-.6*t,.6*t),!this.aides.equilibre){let e=14+22*J(5,35,r),t=J(1.5,4,this.u);this.coupleGuidon=i*(12*(1-t)-e*t);return}let o=Math.atan(r*r/(y0*2.7)),s=e=>n.adherenceTerre&&e<.85?q(e,.92,n.adherenceTerre):e,c=Math.min(s(this.solAv.mu)*n.pneuAvant.mu*g8(this.tempAv),s(this.solAr.mu)*n.pneuArriere.mu*g8(this.tempAr))*this.aides.adherence,l=Math.min(n.angleMax-.02,o,Math.atan(c*.9));this.limite=l;let u=i*l;this.appuiAvant=this.chargeAv/(this.masse*y0*n.cgArriere/n.empattement);let d=u*this.angleVoulu<0||Math.abs(u)<Math.abs(this.angleVoulu),f=(2.45-1.25*J(22,65,r))*(d?1.35:1)*K(this.appuiAvant/.35,.2,1)*this.aides.vivacite*t;if(this.angleVoulu+=K(u-this.angleVoulu,-f,f),this.chargeAv<=0){this.coupleGuidon=-6*this.guidonV-20*this.guidon;return}let p=[this.v,this.lacet,this.roulis,this.roulisV,this.guidon,this.guidonV,this.derAv,this.derAr],m=this.pilote.couple(p,this.angleVoulu,this.u,t);this.effortAv.usage>.7&&(m+=260*K(this.derAv,-.25,.25)*Math.min(1.5,(this.effortAv.usage-.7)*3));let h=110*K(this.appuiAvant/.3,.08,1);this.coupleGuidon=K(m,-h,h)}transmission(e,t,n,r,i){let a=this.fiche;this.coupure>0&&(this.coupure-=i),this.attente>0&&(this.attente-=i);let o=this.demult(this.rapport),s=this.roueAr*o;if(this.aides.boiteAuto&&a.rapports.length>1&&this.coupure<=0&&this.attente<=0){let t=s*x8,n=e.poids<-.3?a.rupteur-250:a.rupteur*(.452+.47*e.gaz),r=a.ralenti+a.rupteur*(.14+.26*e.gaz),i=this.roueAr*a.rayonArriere-this.u>2.5;t>n&&!i&&this.rapport<a.rapports.length?(this.changerRapport(1),this.attente=.5):this.rapport>1&&t<r&&this.roueAr*this.demult(this.rapport-1)*x8<n-500&&(this.changerRapport(-1),this.attente=.35)}this.burn=Math.abs(this.u)<3&&e.gaz>.3&&e.freinAvant>.3;let c=e.poids<-.3&&this.aides.antipatinage;if(this.aides.antipatinage){let t=this.glisAr>.1&&this.u>1.5?(this.glisAr-.1)*9:0,n=this.tangage-this.penteLong,r=n>.06?(n-.06)*5+Math.max(0,this.tangageV)*.6:0,o=Math.max(Math.abs(this.roulis),Math.abs(e.direction)*.3),s=Math.max(0,.42-this.chargeAv/(this.masse*y0*a.cgArriere/a.empattement))*5*J(.04,.25,o)+Math.max(0,this.effortAr.usage-.45)*2.2+Math.max(0,this.effortAv.usage-.5)*3*J(.3,.6,Math.abs(this.roulis)),c=K(1-t-r-s,0,1);this.burn?c=1:e.poids<-.3&&(c=K(.55+2.4*(this.angleFigure(e)-n)-.8*this.tangageV,0,1)),this.modTc+=K(c-this.modTc,-25*i,4*i),this.tcActif=1-this.modTc}else this.modTc=1,this.tcActif=0;let l=this.aides.antipatinage&&!c&&!this.burn?1-.72*J(.4,.85,Math.abs(this.roulis)):1,u=this.coupure>0?0:Math.min(e.gaz,l)*this.modTc,d=this.tours;d>a.rupteur&&(u=0);let f=this.panneSeche;f?u=0:!a.electrique&&d<a.ralenti&&(u=Math.max(u,K((a.ralenti-d)/350,0,.5)));let p=a.electrique?1:(r/1.2)**.85,m=a.freinMoteur??1,h=a.electrique?u<.05&&this.u>2&&!f?12*m:0:(5+.0016*d)*m,g=u*(S0(a.couple,d)*p+(a.electrique?0:h)),_=g-h*(a.electrique?J(1,5,this.u):J(0,500,d));if(!f&&this.consoFacteur>0){let e=0;if(a.electrique){let t=Math.max(0,g)*this.moteur,n=u<.05&&this.u>2?h*this.moteur*.45:0;e=t/3168e3-n/36e5,this.carburant=K(this.carburant-e*this.consoFacteur*i,0,a.reservoir)}else e=14e-5+Math.max(0,g)*this.moteur*a.consoSpecifique/2664e6,this.carburant=Math.max(0,this.carburant-e*this.consoFacteur*i);let t=this.vitesse>1?K(Math.max(0,e)/this.vitesse*1e5,0,a.electrique?60:45):0;this.consoInst+=(t-this.consoInst)*Math.min(1,3*i)}else this.consoInst*=Math.exp(-3*i);let v=1-K(e.embrayage,0,1);if(this.aides.embrayageAuto&&!a.electrique){let t=Math.max(800,a.ralenti),n=t*1.77,r=J(t*.96,t*3.23,d)*.75;v=Math.min(v,s*x8>n?1:e.gaz>.02?r:J(t*.85,n,s*x8))}(this.coupure>0||this.rapport===0)&&(v=0);let y=K((this.moteur-s)*(.5/i/(1/a.inertieMoteur+o*o/a.inertieRoueArriere)),-a.coupleEmbrayage*v,a.coupleEmbrayage*v);this.moteur=Math.max(0,this.moteur+(_-y)/a.inertieMoteur*i);let b=e.freinAvant*a.freinAvant,x=e.freinArriere*a.freinArriere;this.burn&&(x=0);let S=this.tangage-this.penteLong;if(c&&S>.2&&(x=Math.max(x,a.freinArriere*K((S-this.angleFigure(e)-.06)*3+this.tangageV*.35,0,1))),this.aides.abs&&this.u>1.5){let t=e.poids>.3?K(.35-2.6*(S+.4*e.poids)-.9*this.tangageV,0,1):K((-S-.075)*7-Math.max(-.5,Math.min(0,this.tangageV+.1))*.5,0,.7),n=K(1-(Math.max(0,-this.glisAv-.08)*12+t+Math.max(0,this.effortAv.usage-.85)*2.5),0,1),r=K(1-(Math.max(0,-this.glisAr-.08)*12+Math.max(0,this.effortAr.usage-.85)*2.5),0,1);this.modAbsAv+=K(n-this.modAbsAv,-30*i,7*i),this.modAbsAr+=K(r-this.modAbsAr,-30*i,7*i),this.absActif=Math.max(e.freinAvant*(1-this.modAbsAv),e.freinArriere*(1-this.modAbsAr)),b*=this.modAbsAv,x*=this.modAbsAr}else this.absActif=0,this.modAbsAv=this.modAbsAr=1;this.roueAv=this.roue(this.roueAv,-t*a.rayonAvant,b,a.inertieRoueAvant,i),this.roueAr=this.roue(this.roueAr,y*o*.94-n*a.rayonArriere,x,a.inertieRoueArriere,i)}angleFigure(e){return .5*-e.poids}roue(e,t,n,r,i){let a=e+t/r*i,o=n/r*i;return Math.abs(a)<=o?0:a-Math.sign(a)*o}chauffer(e,t,n,r,i){let a=(t,n,r,i,a)=>t+((Math.abs(n.fx*r)+Math.abs(n.fy*i)+.006*a*this.vitesse)/2600-(t-20)*(.0035+22e-5*this.vitesse))*e;this.tempAv=Math.min(150,a(this.tempAv,this.effortAv,t,n,this.chargeAv)),this.tempAr=Math.min(150,a(this.tempAr,this.effortAr,r,i,this.chargeAr))}glisserAuSol(e){this.tempsChute+=e;let t=Math.sin(this.cap),n=Math.cos(this.cap),r=this.vitesse,i=Math.min(r,(.45+this.solAr.roulement)*y0*e);r>1e-6&&(this.u-=this.u/r*i,this.v-=this.v/r*i),this.x+=(this.u*t+this.v*n)*e,this.z+=(-this.u*n+this.v*t)*e,this.lacet*=Math.exp(-1.5*e);let a=this.lacet*e,o=this.u;this.cap+=a,this.u=o*Math.cos(a)+this.v*Math.sin(a),this.v=this.v*Math.cos(a)-o*Math.sin(a);let s=1.42*(this.roulis>=0?1:-1)-this.devers;this.roulisV+=((s-this.roulis)*60-this.roulisV*14)*e,this.roulis+=this.roulisV*e,this.tangage+=(this.penteLong-this.tangage)*6*e;let c=(this.solAv.hauteur+this.solAr.hauteur)/2+this.fiche.cgHauteur;this.y>c?(this.vy-=y0*e,this.y=Math.max(c,this.y+this.vy*e)):(this.y=c,this.vy=0),this.roueAv*=Math.exp(-.7*e),this.roueAr*=Math.exp(-.9*e),this.moteur+=(this.fiche.ralenti/x8-this.moteur)*2*e,this.effortAv=this.effortAr=S8,this.absActif=this.tcActif=this.accelLat=0,this.frottement=r>.5?.2:0,this.accelLong=0}},w8=60/(2*Math.PI),T8={fx:0,fy:0,usage:0,part:0},E8={hauteur:0,mu:1,roulement:.015},ex=class{genre=`voiture`;fiche;aides={...s8.route.aides};vent={x:0,z:0};altitudeBase=0;carburant;consoInst=0;consoFacteur=1;masseCargaison=0;x=0;y=0;z=0;cap=0;u=0;v=0;vy=0;lacet=0;roulis=0;roulisV=0;tangage=0;tangageV=0;penteLong=0;devers=0;braquage=0;moteur=0;rapport=1;chute=!1;raisonChute=``;tempAv=50;tempAr=50;accelLong=0;accelLat=0;absActif=0;tcActif=0;frottement=0;stabActive=0;burn=!1;pressionTurbo=0;degats=null;roues;modTc=1;coupure=0;attente=0;arret=0;constructor(e){this.fiche=e;let t=e.empattement-e.cgArriere,n=e.voie/2;this.roues=[[t,-n],[t,n],[-e.cgArriere,-n],[-e.cgArriere,n]].map(([e,t])=>({a:e,l:t,avant:e>0,w:0,tour:0,charge:0,comp:0,compV:0,prevH:0,derive:0,glis:0,effort:T8,sol:E8,mod:1,frein:0})),this.moteur=e.ralenti/w8,this.carburant=e.reservoir}get tours(){return this.moteur*w8}get vitesse(){return Math.hypot(this.u,this.v)}get masse(){return(this.fiche.electrique?this.fiche.masse+this.fiche.pilote:this.fiche.masse+this.fiche.pilote-(this.fiche.reservoir-this.carburant)*.74)+this.masseCargaison}get capaciteReservoir(){return this.fiche.reservoir}get panneSeche(){return this.consoFacteur>0&&this.carburant<=1e-4}get electrique(){return!!this.fiche.electrique}get gabarit(){return{demiLargeur:this.fiche.largeur/2,demiLongueur:this.fiche.longueur/2,inertie:this.fiche.inertieLacet}}get chargeAv(){return this.roues[0].charge+this.roues[1].charge}get chargeAr(){return this.roues[2].charge+this.roues[3].charge}pire(e){let t=this.roues[e],n=this.roues[e+1];return(t.charge>n.charge?t:n).effort}get effortAv(){return this.pire(0)}get effortAr(){return this.pire(2)}get glissade(){return this.vitesse>3?Math.atan2(this.v,Math.abs(this.u)):0}remplir(e){let t=Math.max(0,Math.min(e,this.fiche.reservoir-this.carburant));return this.carburant+=t,t}subirChoc(e,t,n,r){if(this.roulisV+=K(-t*.14,-1.8,1.8),this.tangageV+=K(e*.12,-1.6,1.6),r>3)for(let e of this.roues)e.derive*=.4,e.glis*=.4}placer(e,t,n,r,i=0){let a=this.fiche;this.x=e,this.z=t,this.cap=n,this.u=i,this.v=this.vy=this.lacet=this.roulisV=this.tangageV=this.braquage=0;let o=this.roues.map(e=>{let t=this.lire(e,r);return e.prevH=t.hauteur,t.hauteur});this.tangage=Math.atan2((o[0]+o[1]-o[2]-o[3])/2,a.empattement),this.roulis=-Math.atan2((o[1]+o[3]-o[0]-o[2])/2,a.voie);let s=(o[0]+o[1])/2,c=(o[2]+o[3])/2;this.y=c+(s-c)*a.cgArriere/a.empattement+a.cgHauteur;for(let e of this.roues)e.w=i/a.rayonRoue,e.derive=e.glis=e.frein=0,e.mod=1;if(this.modTc=1,this.coupure=this.attente=this.arret=this.pressionTurbo=0,this.chute=!1,this.raisonChute=``,this.rapport=1,i>1)for(;this.rapport<a.rapports.length&&tx(this)>a.rupteur*.6;)this.rapport++;this.moteur=Math.max(a.ralenti/w8,i>1?tx(this)/w8:0)}lire(e,t){let n=Math.sin(this.cap),r=Math.cos(this.cap);return e.sol=t(this.x+n*e.a+r*e.l,this.z-r*e.a+n*e.l)}demult(e){let t=this.fiche;return e===0?0:e<0?-t.marcheArriere*t.finale:t.rapports[e-1]*t.finale}changerRapport(e){if(this.coupure>0||this.chute)return;let t=this.rapport+e,n=(this.roues[2].w+this.roues[3].w)/2;t<-1||t>this.fiche.rapports.length||t<0&&this.u>1.5||t>0&&this.u<-1.5||t>0&&e<0&&n*this.demult(t)*w8>this.fiche.rupteur*1.02||(this.rapport=t,this.coupure=.16)}tomber(e){this.chute||(this.chute=!0,this.raisonChute=e)}contacts(){let e=Math.sin(this.cap),t=Math.cos(this.cap);return this.roues.flatMap((n,r)=>n.charge>0?[{id:r,x:this.x+e*n.a+t*n.l,z:this.z-t*n.a+e*n.l,usage:n.effort.usage,sol:n.sol,arriere:!n.avant}]:[])}pas(e,t,n=b8){let r=this.fiche,i=this.masse,a=r.cgHauteur,o=r.cgArriere,s=r.empattement-o,c=this.chute?{...y8,freinAvant:.6,embrayage:1}:this.inverser(e,n);this.diriger(c,n);for(let e of this.roues)this.lire(e,t);let[l,u,d,f]=this.roues,p=e=>e.sol.hauteur;this.penteLong=Math.atan2((p(l)+p(u)-p(d)-p(f))/2,r.empattement),this.devers=Math.atan2((p(u)+p(f)-p(l)-p(d))/2,r.voie);let m=Math.sin(this.tangage),h=Math.sin(this.roulis);for(let e of this.roues){let t=p(e),r=K((t-e.prevH)/n,-6,6);e.prevH=t,e.comp=t-(this.y-a+e.a*m-e.l*h),e.compV=r-(this.vy+e.a*this.tangageV-e.l*this.roulisV)}for(let e of this.roues){let t=i*y0*(e.avant?o:s)/r.empattement/2,n=e.avant?r.raideurAvant:r.raideurArriere,a=e.avant?e===l?u:l:e===d?f:d,c=e.avant?r.amortAvant:r.amortArriere,p=(e.avant?r.barreAvant:r.barreArriere)*(e.comp-a.comp),m=Math.max(0,e.comp-.09)*16e4;e.charge=e.comp<-.02-t/n?0:Math.max(0,t+n*e.comp+p+m+c*(e.compV>0?.88:1.12)*e.compV)}let g=.12*(1-J(1,5,Math.abs(this.u))),_=(this.roulis+this.devers)*.35,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0;for(let e of this.roues){let t=e.avant&&Math.abs(this.braquage)>1e-4?Math.atan(r.empattement/(r.empattement/Math.tan(this.braquage)+e.l)):0,i=Math.cos(t),a=Math.sin(t),o=this.u-this.lacet*e.l,s=this.v+this.lacet*e.a,c=o*i+s*a,l=s*i-o*a,u=e.w*r.rayonRoue-c,d=e.avant?r.pneuAvant:r.pneuArriere,f=(e,t,r)=>K(e+(t-Math.abs(c)*e)/r*n,-3,3);e.derive=e.charge>0?f(e.derive,l,d.relaxation):0,e.glis=e.charge>0?f(e.glis,u,.12):0;let p=e.avant?this.tempAv:this.tempAr,m=r.adherenceTerre&&e.sol.mu<.85?q(e.sol.mu,.9,r.adherenceTerre):e.sol.mu;e.effort=v8(d,e.charge,e.glis+g*u,e.derive+g*l,_,m*this.aides.adherence*g8(p)*_8(Math.hypot(u,l)));let{fx:h,fy:D}=e.effort,O=h*i-D*a,k=h*a+D*i;v+=O,y+=k,b+=e.a*k-e.l*O,x-=e.charge*e.l,S+=e.charge*e.a,C+=e.charge;let A=this.roues.indexOf(e);w+=e.charge*(e.sol.roulement+(this.degats&&A>=0&&this.degats.roues[A]>.25?.09*this.degats.roues[A]:0));let j=((Math.abs(h*u)+Math.abs(D*l)+.006*e.charge*this.vitesse)/9e3-(p-20)*(.0015+1e-4*this.vitesse))*n/2;e.avant?T+=j:E+=j}this.tempAv=K(this.tempAv+T,0,150),this.tempAr=K(this.tempAr+E,0,150);let D=Math.sin(this.cap),O=Math.cos(this.cap),k=x0(this.altitudeBase+this.y),A=this.u-(this.vent.x*D-this.vent.z*O),j=this.v-(this.vent.x*O+this.vent.z*D),ee=Math.hypot(A,j),M=-.5*k*r.scx*ee*A,N=-.5*k*r.scx*2.2*ee*j,te=Math.sign(this.u)*J(0,.3,Math.abs(this.u))*w;this.accelLong=(v+M-te-i*y0*Math.sin(this.penteLong))/i,this.accelLat=(y+N-i*y0*Math.sin(this.devers))/i;let ne=0;if(this.aides.rattrapage>0&&this.u>4&&!this.chute){let e=Math.max(0,Math.abs(this.glissade)-.14-.25*c.freinMain);ne=this.aides.rattrapage*K(e*5,0,1)*K(Math.sign(this.glissade)*2600-this.lacet*1500,-5200,5200)}this.transmission(c,k,n),this.stabiliser(c);let P=r.appuiAero?.5*k*r.appuiAero*this.u*Math.abs(this.u):0,F=P*(.6*o-.4*s),re=this.accelLong+this.v*this.lacet,ie=this.accelLat-this.u*this.lacet;this.u+=re*n,this.v+=ie*n,this.lacet+=(b+ne)/r.inertieLacet*n,this.cap+=this.lacet*n,this.vy+=((C-P)/i-y0*Math.cos(this.penteLong)*Math.cos(this.devers))*n,this.y+=this.vy*n,this.roulisV+=(x-y*a)/r.inertieRoulis*n,this.roulis+=this.roulisV*n,this.tangageV+=(S+F+v*a)/r.inertieTangage*n,this.tangage+=this.tangageV*n,this.x+=(this.u*D+this.v*O)*n,this.z+=(-this.u*O+this.v*D)*n,Math.abs(this.roulis+this.devers)>1.1&&(this.tomber(`tonneau`),this.roulisV*=.9,this.roulis=K(this.roulis,-1.5,1.5))}inverser(e,t){if(!this.aides.boiteAuto)return e;let n=Math.abs(this.u)<.6;return this.arret=n&&(this.rapport>=0?e.freinAvant>.3&&e.gaz<.1:e.gaz>.1)?this.arret+t:0,this.arret>.25&&(this.rapport=this.rapport>=0?-1:1,this.arret=0),this.rapport<0?{...e,gaz:e.freinAvant*.7,freinAvant:e.gaz}:e}diriger(e,t){let n=this.fiche,r=Math.max(1,Math.abs(this.u)),i=n.braquage,a=K(e.direction,-1,1);if(this.aides.equilibre){let e=n.pneuAvant.mu*this.aides.adherence*Math.min(this.roues[0].sol.mu,this.roues[1].sol.mu);i=Math.min(i,Math.atan(n.empattement*y0*e/(r*r))+.115);let t=this.u>3?this.glissade:0;a=a*i+(Math.abs(t)>.05?(t-.05*Math.sign(t))*.85:0)}else a*=i;a=K(a+(this.degats?this.degats.tirage*.14:0),-n.braquage,n.braquage);let o=(1.5-.9*J(8,40,r))*this.aides.vivacite*t*(a*this.braquage<0||Math.abs(a)<Math.abs(this.braquage)?1.6:1);this.braquage+=K(a-this.braquage,-o,o)}stabiliser(e){for(let e of this.roues)e.frein=0;if(this.stabActive=0,!this.aides.stabilite||this.u<6||this.chute||e.freinMain>.3)return;let t=this.fiche,n=t.pneuArriere.mu*this.aides.adherence*this.roues[2].sol.mu*y0*.95/this.u,r=K(this.u*Math.tan(this.braquage)/(t.empattement+.0035*this.u*this.u),-n,n),i=this.lacet-r,a=Math.abs(i)>.06&&i*this.lacet>0,o=Math.max(0,Math.abs(this.glissade)-.09);if(!a&&o===0)return;let s=K((a?Math.abs(i)-.06:0)*6e3+o*9e3,0,1700);this.roues[(a?i:-this.glissade)>0?0:1].frein=s,this.stabActive=K(s/900,0,1)}transmission(e,t,n){let r=this.fiche,[i,a,o,s]=this.roues,c=r.transmission;this.coupure>0&&(this.coupure-=n),this.attente>0&&(this.attente-=n);let l=(i.w+a.w)/2,u=(o.w+s.w)/2,d=c===`traction`?l:c===`integrale`?(l+u)/2:u,f=this.demult(this.rapport),p=d*f;this.burn=Math.abs(this.u)<3&&this.rapport>0&&e.gaz>.3&&e.freinAvant>.3&&c===`propulsion`;let m=c===`traction`?Math.max(i.glis,a.glis):c===`integrale`?Math.max(i.glis,a.glis,o.glis,s.glis):Math.max(o.glis,s.glis);if(this.aides.boiteAuto&&r.rapports.length>1&&this.rapport>0&&this.coupure<=0&&this.attente<=0){let t=p*w8,n=r.rupteur*(.4+.547*e.gaz),i=d*r.rayonRoue-this.u>2.5,a=r.rupteur*(.2+.333*e.gaz);t>n&&!i&&this.rapport<r.rapports.length?(this.changerRapport(1),this.attente=.6):this.rapport>1&&t<a&&d*this.demult(this.rapport-1)*w8<n-500&&(this.changerRapport(-1),this.attente=.45)}if(this.aides.antipatinage&&!this.burn){let e=c===`traction`?Math.max(i.effort.usage,a.effort.usage):c===`integrale`?Math.max(i.effort.usage,a.effort.usage,o.effort.usage,s.effort.usage):Math.max(o.effort.usage,s.effort.usage),t=K(1-Math.max(0,m-.11)*8-Math.max(0,e-.95)*1.5-this.stabActive*.6,.02,1);this.modTc+=K(t-this.modTc,-20*n,4*n)}else this.modTc=1;this.tcActif=Math.max(1-this.modTc,this.stabActive);let h=this.coupure>0?0:e.gaz*this.modTc,g=this.tours;g>r.rupteur&&(h=0);let _=this.panneSeche||!!this.degats?.moteurCasse;if(_?h=0:!r.electrique&&g<r.ralenti&&(h=Math.max(h,K((r.ralenti-g)/300,0,.5))),r.turbo&&!_){let t=e.gaz>.15?e.gaz*J(r.turbo.seuilRpm*.6,r.turbo.seuilRpm,g):0;this.pressionTurbo+=(t-this.pressionTurbo)*Math.min(1,n/r.turbo.tempsReponse)}else this.pressionTurbo*=Math.exp(-4*n);let v=r.turbo?1-r.turbo.boost*.5+r.turbo.boost*.5*this.pressionTurbo:1,y=r.electrique?1:r.turbo?(t/1.2)**.35:(t/1.2)**.85,b=r.freinMoteur??1,x=r.electrique?h<.05&&this.u>2&&!_?28*b:0:(14+.0055*g)*b,S=this.degats&&this.degats.avant>.45?Math.max(.25,1-(this.degats.avant-.45)*.85):1,C=h*(S0(r.couple,g)*y*v*S+(r.electrique?0:x)),w=C-x*(r.electrique?J(1,5,this.u):J(0,400,g));if(!_&&this.consoFacteur>0){let e=0;if(r.electrique){let t=Math.max(0,C)*this.moteur,i=h<.05&&this.u>2?x*this.moteur*.55:0;e=t/324e4-i/36e5,this.carburant=K(this.carburant-e*this.consoFacteur*n,0,r.reservoir)}else e=24e-5+Math.max(0,C)*this.moteur*r.consoSpecifique/2664e6,this.carburant=Math.max(0,this.carburant-e*this.consoFacteur*n);let t=this.vitesse>1?K(Math.max(0,e)/this.vitesse*1e5,0,r.electrique?70:55):0;this.consoInst+=(t-this.consoInst)*Math.min(1,3*n)}else this.consoInst*=Math.exp(-3*n);let T=1-K(e.embrayage,0,1);if(this.aides.embrayageAuto&&!r.electrique){let t=Math.max(700,r.ralenti),n=t*1.76;T=Math.min(T,p*w8>n?1:e.gaz>.02?J(t,t*4,g)*.9:J(t*.94,n,p*w8))}(this.coupure>0||this.rapport===0)&&(T=0);let E=c===`integrale`?4:2,D=.5/n/(1/r.inertieMoteur+f*f/(E*r.inertieRoue)),O=K((this.moteur-p)*D,-r.coupleEmbrayage*T,r.coupleEmbrayage*T);this.moteur=Math.max(0,this.moteur+(w-O)/r.inertieMoteur*n);let k=O*f*.92,A=c===`traction`||c===`integrale`?K((i.w-a.w)*r.autobloquant,-900,900):0,j=c===`propulsion`||c===`integrale`?K((o.w-s.w)*r.autobloquant,-900,900):0,ee=c===`traction`?k/2:c===`integrale`?k*.4/2:0,M=c===`propulsion`?k/2:c===`integrale`?k*.6/2:0;this.absActif=0;for(let t of this.roues){let a=e.freinAvant*(t.avant?r.freinAvant:this.burn?0:r.freinArriere)+t.frein;if(this.aides.abs&&this.u>1.5){let e=K(1-Math.max(0,-t.glis-.09)*12-Math.max(0,t.effort.usage-.95)*1.5,0,1);t.mod+=K(e-t.mod,-30*n,8*n),this.absActif=Math.max(this.absActif,a>50?1-t.mod:0),a*=t.mod}else t.mod=1;t.avant||(a+=e.freinMain*r.freinMain);let s=t.avant?ee+(t===i?-A:A):M+(t===o?-j:j),c=t.w+(s-t.effort.fx*r.rayonRoue)/r.inertieRoue*n,l=a/r.inertieRoue*n;t.w=Math.abs(c)<=l?0:c-Math.sign(c)*l,t.tour+=t.w*n}}},tx=e=>e.u/e.fiche.rayonRoue*e.demult(e.rapport)*w8,nx=class{gl;style=`hd`;largeur=1280;hauteur=720;constructor(e){this.gl=new v0({antialias:!0,powerPreference:`high-performance`}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.gl.toneMapping=4,this.gl.toneMappingExposure=1.04,this.gl.outputColorSpace=ft,this.gl.info.autoReset=!1,e.appendChild(this.gl.domElement),addEventListener(`resize`,()=>this.ajuster()),this.ajuster()}regler(e){this.style=e,this.ajuster()}ajuster(){let e=devicePixelRatio||1,t=this.style===`fluide`?Math.min(e,.85):this.style===`hd`?Math.min(e,1.5):Math.min(e,2);this.gl.setPixelRatio(t),this.gl.setSize(innerWidth,innerHeight,!0),this.largeur=Math.round(innerWidth*t),this.hauteur=Math.round(innerHeight*t)}dessiner(e,t,n){this.gl.info.reset(),this.gl.render(e,t)}},rx={mono:{angles:[0],poids:[1],freqDebut:118,freqPot:62,decay:18,h2:.24,h3:.08,pulseGain:.95,ordres:[.5,1,1.5,2],ordresGain:[.42,.34,.14,.08],harmoniqueGain:.18,souffle:.08,bodyHz:86,bodyDb:6.5,barkHz:320,barkDb:2,cutoffBase:360,cutoffMax:1250,pop:.72,gain:.85},twin:{angles:[0,270],poids:[1,.94],freqDebut:145,freqPot:82,decay:25,h2:.26,h3:.1,pulseGain:.82,ordres:[.5,1,1.5,2],ordresGain:[.3,.45,.18,.12],harmoniqueGain:.24,souffle:.08,bodyHz:105,bodyDb:5.5,barkHz:480,barkDb:2.5,cutoffBase:440,cutoffMax:1750,pop:.48,gain:.82},vtwin:{angles:[0,315],poids:[1.08,.88],freqDebut:105,freqPot:56,decay:20,h2:.24,h3:.07,pulseGain:.98,ordres:[.5,1,1.5,2],ordresGain:[.46,.38,.12,.08],harmoniqueGain:.2,souffle:.07,bodyHz:78,bodyDb:7.5,barkHz:290,barkDb:2,cutoffBase:340,cutoffMax:1200,pop:.78,gain:.86},triple:{angles:[0,240,480],poids:[1,.97,1.03],freqDebut:185,freqPot:108,decay:30,h2:.24,h3:.12,pulseGain:.68,ordres:[1,1.5,3,4.5],ordresGain:[.16,.48,.34,.14],harmoniqueGain:.34,souffle:.08,bodyHz:135,bodyDb:4,barkHz:740,barkDb:3.5,cutoffBase:540,cutoffMax:2450,pop:.45,gain:.76},i4:{angles:[0,180,360,540],poids:[1,.97,1.02,.96],freqDebut:195,freqPot:112,decay:32,h2:.22,h3:.12,pulseGain:.56,ordres:[1,2,4,6],ordresGain:[.14,.52,.32,.12],harmoniqueGain:.38,souffle:.07,bodyHz:145,bodyDb:3.5,barkHz:860,barkDb:3.5,cutoffBase:580,cutoffMax:2800,pop:.3,gain:.74},boxer:{angles:[0,165,360,525],poids:[1.18,.72,1.12,.74],freqDebut:135,freqPot:72,decay:24,h2:.28,h3:.11,pulseGain:.84,ordres:[.5,1,2,3],ordresGain:[.34,.44,.28,.12],harmoniqueGain:.26,souffle:.09,bodyHz:96,bodyDb:6.5,barkHz:460,barkDb:3,cutoffBase:420,cutoffMax:1850,pop:.84,gain:.78},l6:{angles:[0,120,240,360,480,600],poids:[1,.98,1.01,.99,1.02,.97],freqDebut:175,freqPot:102,decay:30,h2:.2,h3:.1,pulseGain:.52,ordres:[1.5,3,4.5,6],ordresGain:[.22,.5,.22,.16],harmoniqueGain:.38,souffle:.06,bodyHz:128,bodyDb:4.5,barkHz:780,barkDb:3.5,cutoffBase:540,cutoffMax:2650,pop:.22,gain:.72},v8:{angles:[0,90,180,270,360,450,540,630],poids:[1.2,.65,1.1,.72,.68,1.22,.74,1.12],freqDebut:112,freqPot:60,decay:21,h2:.28,h3:.1,pulseGain:.9,ordres:[.5,1,2,4],ordresGain:[.36,.42,.26,.12],harmoniqueGain:.28,souffle:.09,bodyHz:82,bodyDb:7.5,barkHz:340,barkDb:3,cutoffBase:380,cutoffMax:1650,pop:.8,gain:.76},v10:{angles:[0,72,144,216,288,360,432,504,576,648],poids:[1.08,.9,1.05,.92,1.07,.91,1.06,.93,1.04,.92],freqDebut:210,freqPot:135,decay:38,h2:.24,h3:.14,pulseGain:.5,ordres:[2.5,5,7.5,10],ordresGain:[.28,.52,.26,.14],harmoniqueGain:.48,souffle:.08,bodyHz:155,bodyDb:3.5,barkHz:1220,barkDb:4.5,cutoffBase:680,cutoffMax:3600,pop:.72,gain:.68},elec:{angles:[],poids:[],freqDebut:0,freqPot:0,decay:1,h2:0,h3:0,pulseGain:0,ordres:[],ordresGain:[],harmoniqueGain:0,souffle:0,bodyHz:400,bodyDb:0,barkHz:1400,barkDb:2,cutoffBase:1400,cutoffMax:3200,pop:0,gain:.4,electrique:!0,elecFreq:180}},ix=`
class BaladeMoteurProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.profil = {
      angles: [0, 270], poids: [1, 0.94],
      freqDebut: 148, freqPot: 82, decay: 25, h2: 0.26, h3: 0.10, pulseGain: 0.82,
      ordres: [0.5, 1.0, 1.5, 2.0], ordresGain: [0.30, 0.45, 0.18, 0.12], harmoniqueGain: 0.24,
      souffle: 0.08, pop: 0.48, gain: 0.82, electrique: false, elecFreq: 180
    };
    this.rpm = 1200; this.targetRpm = 1200;
    this.charge = 0; this.targetCharge = 0;
    this.rupteur = 11500;
    this.vitesse = 0; this.targetVitesse = 0;
    this.decel = 0; this.targetDecel = 0;
    this.phase = 0;
    this.seed = 2463534242;
    this.voix = [
      { env: 0, phase: 0, freq: 80, freqFin: 60, decay: 20 },
      { env: 0, phase: 0, freq: 80, freqFin: 60, decay: 20 },
      { env: 0, phase: 0, freq: 80, freqFin: 60, decay: 20 },
      { env: 0, phase: 0, freq: 80, freqFin: 60, decay: 20 }
    ];
    this.nextVoix = 0;
    this.ordPhases = [0, 0, 0, 0];
    this.bruitLp1 = 0;
    this.bruitLp2 = 0;
    this.ruptPhase = 0;
    this.dcPrevX = 0;
    this.dcPrevY = 0;
    this.elecPhase = 0;
    this.gearPhase = 0;
    this.port.onmessage = (e) => {
      const m = e.data;
      if (m.type === "profil") {
        this.profil = m.profil;
        for (let k = 0; k < 4; k++) this.voix[k].env = 0;
      } else if (m.type === "etat") {
        this.targetRpm = m.rpm;
        this.targetCharge = m.charge;
        this.rupteur = m.rupteur;
        this.targetVitesse = m.vitesse;
        this.targetDecel = m.decel;
      } else if (m.type === "pop") {
        this.declencherPop(m.force || 0.75);
      }
    };
  }
  alea() {
    let x = this.seed | 0;
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    this.seed = x | 0;
    return ((x >>> 0) % 100000) / 100000;
  }
  declencherPop(force) {
    const v = this.voix[this.nextVoix];
    this.nextVoix = (this.nextVoix + 1) & 3;
    v.env = Math.max(v.env * 0.25, force * 0.85);
    v.phase = 0;
    v.freq = 95 + this.alea() * 38;
    v.freqFin = 52 + this.alea() * 14;
    v.decay = 30 + this.alea() * 10;
  }
  process(_inputs, outputs) {
    const out = outputs[0][0];
    if (!out) return true;
    const p = this.profil;
    const sr = sampleRate;
    const kSmooth = 0.003;
    const angles = p.angles || [];
    const ordres = p.ordres || [];
    const ordresGain = p.ordresGain || [];
    const kDrop = 16 / sr;
    const TWO_PI = 6.2831853;

    for (let s = 0; s < out.length; s++) {
      this.rpm += (this.targetRpm - this.rpm) * kSmooth;
      this.charge += (this.targetCharge - this.charge) * kSmooth;
      this.vitesse += (this.targetVitesse - this.vitesse) * kSmooth;
      this.decel += (this.targetDecel - this.decel) * kSmooth;

      if (p.electrique) {
        if (this.vitesse < 0.25 && this.rpm < 20) { out[s] = 0; continue; }
        const fBase = (p.elecFreq || 180) + (this.rpm / Math.max(1, this.rupteur)) * 640;
        this.elecPhase = (this.elecPhase + fBase / sr) % 1;
        this.gearPhase = (this.gearPhase + (fBase * 2.48) / sr) % 1;
        const env = Math.min(1, this.vitesse / 12) * (0.28 + 0.72 * this.charge);
        out[s] = (Math.sin(this.elecPhase * TWO_PI) * 0.65 + Math.sin(this.gearPhase * TWO_PI) * 0.22) * env * p.gain;
        continue;
      }

      if (this.rpm < 40) { out[s] = 0; continue; }

      const white = this.alea() * 2 - 1;
      const prev = this.phase;
      this.phase = (this.phase + ((this.rpm / 60) * 360) / sr) % 720;
      const fracRpm = Math.min(1.15, this.rpm / Math.max(1, this.rupteur));

      const auRupteur = this.rpm >= this.rupteur * 0.985;
      if (auRupteur) this.ruptPhase = (this.ruptPhase + 17 / sr) % 1;
      const coupe = auRupteur && this.ruptPhase > 0.38;

      for (let i = 0; i < angles.length; i++) {
        const a = angles[i];
        const passe = this.phase >= prev ? (prev <= a && a < this.phase) : (a >= prev || a < this.phase);
        if (passe && !coupe) {
          const v = this.voix[this.nextVoix];
          this.nextVoix = (this.nextVoix + 1) & 3;
          const jit = 0.94 + this.alea() * 0.12;
          const amp = (p.poids[i] || 1) * jit * (0.58 + 0.42 * this.charge);
          v.env = amp;
          v.phase = 0;
          const lift = 1 + fracRpm * 0.45;
          v.freq = p.freqDebut * lift * (0.97 + this.alea() * 0.06);
          v.freqFin = p.freqPot * (1 + fracRpm * 0.25);
          v.decay = p.decay * (1 + fracRpm * 0.55);
        }
      }

      let pulse = 0;
      for (let k = 0; k < 4; k++) {
        const v = this.voix[k];
        if (v.env < 0.001) continue;
        v.freq += (v.freqFin - v.freq) * kDrop;
        v.phase += (v.freq * TWO_PI) / sr;
        const onde = Math.sin(v.phase) * 0.78 + Math.sin(v.phase * 2) * p.h2 + Math.sin(v.phase * 3) * p.h3 * (0.4 + 0.6 * this.charge);
        pulse += onde * v.env;
        v.env *= Math.exp(-v.decay / sr);
      }

      const revSec = this.rpm / 60;
      let harm = 0;
      for (let i = 0; i < ordres.length; i++) {
        this.ordPhases[i] = (this.ordPhases[i] + (revSec * ordres[i]) / sr) % 1;
        harm += Math.sin(this.ordPhases[i] * TWO_PI) * (ordresGain[i] || 0);
      }
      harm *= (0.30 + 0.70 * this.charge) * (0.45 + 0.55 * fracRpm) * (coupe ? 0.16 : 1);

      this.bruitLp1 += (white - this.bruitLp1) * 0.045;
      this.bruitLp2 += (this.bruitLp1 - this.bruitLp2) * 0.045;
      const airGrave = this.bruitLp2 * p.souffle * (0.4 + 0.6 * this.charge) * 2.4 * (coupe ? 0.15 : 1);

      if (this.charge < 0.06 && this.decel > 0.25 && this.rpm > this.rupteur * 0.32 && p.pop > 0) {
        const proba = (p.pop * Math.min(1.4, this.decel)) / (sr * 0.22);
        if (this.alea() < proba) this.declencherPop(0.45 + this.alea() * 0.45);
      }

      const brut = (pulse * p.pulseGain + harm * p.harmoniqueGain + airGrave) * p.gain;
      const dcFree = brut - this.dcPrevX + 0.995 * this.dcPrevY;
      this.dcPrevX = brut;
      this.dcPrevY = dcFree;
      out[s] = Math.tanh(dcFree * 0.95);
    }
    return true;
  }
}
registerProcessor("balade-moteur", BaladeMoteurProcessor);
`,ax=class{muet=!1;volume=.75;ctx;sortie;worklet;workletPret=!1;fallbackOscs=[];moteurGain;filtreBody;filtreBark;filtreLP;turboOsc;turboGain;dernierTurbo=0;vent;ventF;roul;roulF;gravier;pneu;pneuF1;pneuF2;autre;avertisseur;pompeGain;bruitBuf;vehiculeActif=``;profilActif=null;dernierRapport=1;dernierTours=0;dernierTemps=0;dernierChoc=0;demarrer(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.sortie=e.createGain(),this.sortie.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.sortie.connect(t).connect(e.destination),this.filtreBody=e.createBiquadFilter(),this.filtreBody.type=`peaking`,this.filtreBody.Q.value=1.6,this.filtreBark=e.createBiquadFilter(),this.filtreBark.type=`peaking`,this.filtreBark.Q.value=1.9,this.filtreLP=e.createBiquadFilter(),this.filtreLP.type=`lowpass`,this.filtreLP.Q.value=1.1;let n=e.createWaveShaper();if(n.curve=Float32Array.from({length:257},(e,t)=>{let n=(t/128-1)*1.15;return Math.tanh(n)}),this.moteurGain=e.createGain(),this.moteurGain.gain.value=.65,this.filtreBody.connect(this.filtreBark).connect(this.filtreLP).connect(n).connect(this.moteurGain).connect(this.sortie),e.audioWorklet){let t=new Blob([ix],{type:`application/javascript`}),n=URL.createObjectURL(t);e.audioWorklet.addModule(n).then(()=>{URL.revokeObjectURL(n);let t=new AudioWorkletNode(e,`balade-moteur`,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]});t.connect(this.filtreBody),this.worklet=t,this.workletPret=!0,this.profilActif&&t.port.postMessage({type:`profil`,profil:this.profilActif})}).catch(()=>{URL.revokeObjectURL(n),this.creerFallback(e)})}else this.creerFallback(e);this.turboOsc=e.createOscillator(),this.turboOsc.type=`sine`,this.turboOsc.frequency.value=2100,this.turboGain=e.createGain(),this.turboGain.gain.value=0,this.turboOsc.connect(this.turboGain).connect(this.sortie),this.turboOsc.start();let r=this.bruitBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=()=>{let t=e.createBufferSource();return t.buffer=r,t.loop=!0,t.start(),t};this.vent=e.createGain(),this.vent.gain.value=0,this.ventF=e.createBiquadFilter(),this.ventF.type=`bandpass`,this.ventF.Q.value=.5,a().connect(this.ventF).connect(this.vent).connect(this.sortie),this.roul=e.createGain(),this.roul.gain.value=0,this.roulF=e.createBiquadFilter(),this.roulF.type=`lowpass`,this.roulF.frequency.value=180,a().connect(this.roulF).connect(this.roul).connect(this.sortie),this.gravier=e.createGain(),this.gravier.gain.value=0;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=620,o.Q.value=.9,a().connect(o).connect(this.gravier).connect(this.sortie),this.pneu=e.createGain(),this.pneu.gain.value=0,this.pneuF1=e.createBiquadFilter(),this.pneuF1.type=`bandpass`,this.pneuF1.frequency.value=940,this.pneuF1.Q.value=5.5,this.pneuF2=e.createBiquadFilter(),this.pneuF2.type=`bandpass`,this.pneuF2.frequency.value=1620,this.pneuF2.Q.value=7;let s=a();s.connect(this.pneuF1).connect(this.pneu),s.connect(this.pneuF2).connect(this.pneu),this.pneu.connect(this.sortie),this.autre=e.createGain(),this.autre.gain.value=0;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=380,a().connect(c).connect(this.autre).connect(this.sortie),this.avertisseur=e.createGain(),this.avertisseur.gain.value=0;let l=e.createBiquadFilter();l.type=`lowpass`,l.frequency.value=1800,l.connect(this.avertisseur).connect(this.sortie);for(let t of[415,523]){let n=e.createOscillator();n.type=`sawtooth`,n.frequency.value=t,n.connect(l),n.start()}this.pompeGain=e.createGain(),this.pompeGain.gain.value=0;let u=e.createBiquadFilter();u.type=`lowpass`,u.frequency.value=260;let d=e.createOscillator();d.type=`triangle`,d.frequency.value=112,d.connect(u).connect(this.pompeGain).connect(this.sortie),d.start(),this.dernierTemps=e.currentTime,document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.ctx&&this.sortie.gain.setTargetAtTime(0,this.ctx.currentTime,.02)})}creerFallback(e){for(let[t,n]of[[.5,.3],[1,.5],[2,.2]]){let r=e.createOscillator(),i=e.createGain();r.type=`sawtooth`,i.gain.value=n,r.connect(i).connect(this.filtreBody),r.start(),this.fallbackOscs.push({o:r,g:i,r:t})}}dumpValve(e){if(!this.ctx||this.muet||e<.25)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.bruitBuf;let i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=2.6,i.frequency.setValueAtTime(2500+e*900,n),i.frequency.exponentialRampToValueAtTime(750,n+.22);let a=t.createGain();a.gain.setValueAtTime(.001,n),a.gain.linearRampToValueAtTime(.11*e,n+.02),a.gain.exponentialRampToValueAtTime(.001,n+.24),r.connect(i).connect(a).connect(this.sortie),r.start(n),r.stop(n+.26)}choc(e){if(!this.ctx||this.muet||e<.5)return;let t=performance.now();if(t-this.dernierChoc<120)return;this.dernierChoc=t;let n=this.ctx,r=n.currentTime,i=K(e/14,.14,.95),a=n.createOscillator();a.type=`triangle`,a.frequency.setValueAtTime(132,r),a.frequency.exponentialRampToValueAtTime(36,r+.19);let o=n.createGain();o.gain.setValueAtTime(i*.78,r),o.gain.exponentialRampToValueAtTime(.001,r+.22),a.connect(o).connect(this.sortie),a.start(r),a.stop(r+.24);let s=n.createBufferSource();s.buffer=this.bruitBuf;let c=n.createBiquadFilter();c.type=`bandpass`,c.Q.value=1.4,c.frequency.setValueAtTime(520+i*620,r),c.frequency.exponentialRampToValueAtTime(180,r+.28);let l=n.createGain();if(l.gain.setValueAtTime(i*.85,r),l.gain.exponentialRampToValueAtTime(.001,r+.3),s.connect(c).connect(l).connect(this.sortie),s.start(r),s.stop(r+.32),e>5.5){let t=Math.min(5,Math.floor(e/2.6));for(let e=0;e<t;e++){let e=.015+Math.random()*.085,t=n.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(3200+Math.random()*3400,r+e);let a=n.createGain();a.gain.setValueAtTime(.08*i,r+e),a.gain.exponentialRampToValueAtTime(.001,r+e+.07),t.connect(a).connect(this.sortie),t.start(r+e),t.stop(r+e+.08)}}}pompe(e){this.ctx&&this.pompeGain.gain.setTargetAtTime(e&&!this.muet?.14:0,this.ctx.currentTime,.08)}suivre(e,t,n,r=0,i=0){if(!this.ctx)return;let a=this.ctx.currentTime,o=Math.max(.005,Math.min(.1,a-this.dernierTemps));this.dernierTemps=a;let s=(e,t,n=.03)=>e.setTargetAtTime(t,a,n);s(this.sortie.gain,this.muet||n||document.hidden?0:.68*K(this.volume,0,1),.05),s(this.autre.gain,r,.08),s(this.avertisseur.gain,i*.22,.01);let c=`${e.genre}:${e.fiche.id}`;if(c!==this.vehiculeActif){this.vehiculeActif=c;let t=function(e,t,n){let r=rx[t],i={...r,angles:[...r.angles],poids:[...r.poids],ordres:[...r.ordres],ordresGain:[...r.ordresGain]};if(n===`moto`)switch(e){case`mono125`:return{...i,freqDebut:210,freqPot:122,decay:36,h2:.22,h3:.1,pulseGain:.8,harmoniqueGain:.24,bodyHz:155,bodyDb:3.5,barkHz:680,barkDb:2.5,cutoffBase:500,cutoffMax:1850,pop:.18,gain:.82};case`supermotard`:return{...i,freqDebut:155,freqPot:88,decay:28,h2:.3,h3:.14,pulseGain:.96,harmoniqueGain:.2,bodyHz:112,bodyDb:6,barkHz:520,barkDb:3.5,cutoffBase:460,cutoffMax:1800,pop:.9,gain:.86};case`mono500`:return{...i,freqDebut:118,freqPot:62,decay:18,h2:.22,h3:.06,pulseGain:1.05,harmoniqueGain:.12,souffle:.06,bodyHz:82,bodyDb:8,barkHz:260,barkDb:1.5,cutoffBase:310,cutoffMax:980,pop:.82,gain:.92};case`roadster`:return{...i,freqDebut:148,freqPot:82,decay:25,pop:.5};case`trail`:return{...i,freqDebut:132,freqPot:74,decay:23,bodyHz:94,cutoffMax:1500,pop:.38};case`custom`:return{...i,poids:[1.14,.86],freqDebut:92,freqPot:48,decay:15.5,h2:.3,h3:.11,pulseGain:1.12,harmoniqueGain:.11,souffle:.06,bodyHz:68,bodyDb:9,barkHz:240,barkDb:3.5,cutoffBase:280,cutoffMax:1080,pop:.88,gain:.9};case`triple`:return{...i,freqDebut:185,freqPot:108,ordresGain:[.16,.52,.36,.16],harmoniqueGain:.38,barkHz:840,cutoffMax:2700,pop:.58};case`sportive`:return{...i,freqDebut:225,freqPot:138,decay:38,pulseGain:.44,ordresGain:[.1,.5,.38,.22],harmoniqueGain:.48,bodyHz:165,barkHz:1180,barkDb:4.5,cutoffBase:640,cutoffMax:3400,pop:.62,gain:.72};case`gt`:return{...i,freqDebut:155,freqPot:92,decay:28,pulseGain:.52,ordresGain:[.18,.5,.24,.08],harmoniqueGain:.32,bodyHz:120,barkHz:620,barkDb:2,cutoffBase:460,cutoffMax:1900,pop:.06,gain:.7};case`electrique`:return{...i,elecFreq:210,gain:.38};default:return i}switch(e){case`citadine`:return{...i,freqDebut:158,freqPot:90,decay:28,pulseGain:.56,harmoniqueGain:.26,bodyHz:115,barkHz:520,barkDb:2,cutoffBase:400,cutoffMax:1550,pop:0,gain:.68};case`gti`:return{...i,freqDebut:175,freqPot:100,decay:30,pulseGain:.6,harmoniqueGain:.34,bodyHz:125,barkHz:720,cutoffBase:480,cutoffMax:2250,pop:.6,gain:.74};case`coupe`:return{...i,freqDebut:185,freqPot:108,decay:31,pulseGain:.56,harmoniqueGain:.36,bodyHz:135,barkHz:820,cutoffBase:520,cutoffMax:2450,pop:.34,gain:.74};case`berline_l6`:case`muscle_v8`:case`rallye`:case`supercar`:return i;case`4x4`:return{...i,freqDebut:128,freqPot:76,decay:24,pulseGain:.72,ordres:[1,1.5,3,4.5],ordresGain:[.24,.44,.26,.1],harmoniqueGain:.28,bodyHz:94,bodyDb:6,barkHz:420,barkDb:2,cutoffBase:380,cutoffMax:1450,pop:.04,gain:.72};case`electrique`:return{...i,elecFreq:165,gain:.36};default:return i}}(e.fiche.id,e.fiche.typeSon,e.genre);this.profilActif=t,this.dernierRapport=e.rapport,this.dernierTours=e.tours,this.dernierTurbo=e.pressionTurbo,s(this.filtreBody.frequency,t.bodyHz,.05),s(this.filtreBody.gain,t.bodyDb,.05),s(this.filtreBark.frequency,t.barkHz,.05),s(this.filtreBark.gain,t.barkDb,.05),this.workletPret&&this.worklet&&this.worklet.port.postMessage({type:`profil`,profil:t})}let l=this.profilActif,u=e.chute||e.panneSeche?0:K(t,0,1),d=(this.dernierTours-e.tours)/o,f=e.panneSeche?0:K(d/2200,0,1.5);if(this.dernierTours=e.tours,e.rapport!==this.dernierRapport&&(!n&&!e.panneSeche&&l.pop>.35&&e.tours>e.fiche.rupteur*.48&&this.worklet?.port.postMessage({type:`pop`,force:.45+l.pop*.4}),e.fiche.turbo&&this.dernierTurbo>.35&&!n&&this.dumpValve(this.dernierTurbo),this.dernierRapport=e.rapport),e.fiche.turbo&&!n&&this.dernierTurbo>.42&&u<.12&&e.pressionTurbo<this.dernierTurbo-.04&&this.dumpValve(this.dernierTurbo),this.dernierTurbo=e.pressionTurbo,this.workletPret&&this.worklet)this.worklet.port.postMessage({type:`etat`,rpm:e.panneSeche?0:e.tours,charge:u,rupteur:e.fiche.rupteur,vitesse:e.vitesse,decel:f});else if(this.fallbackOscs.length){let t=Math.max(12,e.tours/60);for(let e of this.fallbackOscs)s(e.o.frequency,t*e.r,.02)}let p=K(e.tours/Math.max(1,e.fiche.rupteur),0,1.1),m=l.cutoffBase+(l.cutoffMax-l.cutoffBase)*(.28*p+.72*u*(.45+.55*p));s(this.filtreLP.frequency,K(m,280,6500),.04),s(this.moteurGain.gain,e.panneSeche?0:.72,.05),s(this.turboOsc.frequency,1800+e.pressionTurbo*3400,.04),s(this.turboGain.gain,e.fiche.turbo&&!n&&!this.muet&&!e.panneSeche?e.pressionTurbo*.042:0,.05),s(this.vent.gain,K((e.vitesse/62)**2,0,1)*.44,.1),s(this.ventF.frequency,280+e.vitesse*14,.1);let h=e.contacts().some(e=>e.sol.roulement>.045);s(this.roul.gain,!h&&e.vitesse>1?K(e.vitesse/45,0,1)*.14:0,.08),s(this.roulF.frequency,130+e.vitesse*4.5,.08),s(this.gravier.gain,h&&e.vitesse>1?K(e.vitesse/18,0,1)*.32:0,.06);let g=Math.max(e.effortAv.usage,e.effortAr.usage);s(this.pneuF1.frequency,880+K(g-.6,0,1)*240,.04),s(this.pneuF2.frequency,1520+K(g-.6,0,1)*320,.04),s(this.pneu.gain,e.chute?e.vitesse>1?.22:0:!h&&e.vitesse>2?K((g-.68)*.85,0,.36):0)}},ox={id:`citadine`,nom:`Pivoine 1.0 T`,categorie:`Citadine`,architecture:`3 cyl Turbo • Traction`,description:`Compacte légère à 3 cylindres turbo. Souple, joueuse et économique en carburant.`,typeSon:`triple`,freinMoteur:.9,turbo:{boost:.5,tempsReponse:.35,seuilRpm:2200},visuel:{carrosserie:`citadine`,couleur:0xd94c5f,jantes:0xb4bcc8,hauteur:1.48},masse:1010,pilote:75,empattement:2.46,voie:1.48,longueur:3.78,largeur:1.69,cgHauteur:.54,cgArriere:1.42,inertieRoulis:420,inertieTangage:1380,inertieLacet:1450,rayonRoue:.295,inertieRoue:.88,raideurAvant:22e3,raideurArriere:20500,amortAvant:2600,amortArriere:2450,barreAvant:11e3,barreArriere:5500,scx:.66,couple:[[0,60],[1e3,100],[1800,155],[2500,178],[4e3,175],[5200,150],[6e3,122],[6500,80]],ralenti:850,rupteur:6200,inertieMoteur:.1,rapports:[3.65,2.08,1.38,1.02,.82],marcheArriere:3.4,finale:4.05,coupleEmbrayage:320,freinAvant:1400,freinArriere:640,freinMain:1350,braquage:.64,autobloquant:10,transmission:`traction`,reservoir:38,consoSpecifique:245,pneuAvant:{mu:.98,derive:19,carrossage:0,glissement:20,relaxation:.26,chargeRef:2700},pneuArriere:{mu:1,derive:22,carrossage:0,glissement:20,relaxation:.26,chargeRef:2600}},sx={id:`gti`,nom:`Braise 260 GTI`,categorie:`Compacte`,architecture:`4 cyl Turbo • Traction DGL`,description:`Traction survoltée à autobloquant mécanique. Motricité incisive et léger effet turbo.`,typeSon:`i4`,freinMoteur:1,turbo:{boost:.7,tempsReponse:.4,seuilRpm:2600},visuel:{carrosserie:`compacte`,couleur:3894456,bandes:0xf4efe2,aileron:!0,jantes:2830138,hauteur:1.43},masse:1280,pilote:75,empattement:2.58,voie:1.56,longueur:4.18,largeur:1.8,cgHauteur:.5,cgArriere:1.52,inertieRoulis:480,inertieTangage:1680,inertieLacet:1800,rayonRoue:.315,inertieRoue:1.05,raideurAvant:35e3,raideurArriere:32e3,amortAvant:3500,amortArriere:3300,barreAvant:18e3,barreArriere:12e3,scx:.67,couple:[[0,90],[1200,150],[2200,260],[3200,345],[4800,340],[6e3,305],[6600,265],[7100,180]],ralenti:880,rupteur:6800,inertieMoteur:.12,rapports:[3.45,2.15,1.48,1.12,.9,.75],marcheArriere:3.3,finale:3.9,coupleEmbrayage:520,freinAvant:1850,freinArriere:880,freinMain:1650,braquage:.6,autobloquant:90,transmission:`traction`,reservoir:48,consoSpecifique:260,pneuAvant:{mu:1.12,derive:22,carrossage:0,glissement:23,relaxation:.24,chargeRef:3400},pneuArriere:{mu:1.1,derive:24,carrossage:0,glissement:22,relaxation:.25,chargeRef:3200}},cx={id:`coupe`,nom:`Solano 200 GT`,categorie:`Coupé`,architecture:`4 cyl Atmo • Propulsion`,description:`Équilibre naturel 52/48, direction transparente et dérives progressives à la pédale.`,typeSon:`i4`,freinMoteur:1,visuel:{carrosserie:`coupe`,couleur:0xf0a830,bandes:1908776,aileron:!0,jantes:0xb4bcc8,hauteur:1.29},masse:1240,pilote:75,empattement:2.52,voie:1.52,longueur:4.2,largeur:1.76,cgHauteur:.47,cgArriere:1.32,inertieRoulis:480,inertieTangage:1700,inertieLacet:1850,rayonRoue:.315,inertieRoue:1.1,raideurAvant:32e3,raideurArriere:34e3,amortAvant:3300,amortArriere:3300,barreAvant:19e3,barreArriere:9e3,scx:.62,couple:[[0,80],[1e3,130],[2500,185],[4e3,196],[5500,206],[6600,205],[7200,190],[7800,140]],ralenti:850,rupteur:7500,inertieMoteur:.13,rapports:[3.63,2.19,1.54,1.21,1,.77],marcheArriere:3.4,finale:4.1,coupleEmbrayage:420,freinAvant:1750,freinArriere:820,freinMain:1700,braquage:.6,autobloquant:45,transmission:`propulsion`,reservoir:50,consoSpecifique:255,pneuAvant:{mu:1.06,derive:21,carrossage:0,glissement:22,relaxation:.25,chargeRef:3300},pneuArriere:{mu:1.1,derive:25,carrossage:0,glissement:22,relaxation:.25,chargeRef:3300}},lx=[ox,sx,cx,{id:`berline_l6`,nom:`Valmont 340i`,categorie:`Berline`,architecture:`6 cyl ligne • Propulsion`,description:`Sonorité feutrée du 6 en ligne, empattement long et relances généreuses à tout régime.`,typeSon:`l6`,freinMoteur:1,visuel:{carrosserie:`berline`,couleur:4157017,jantes:0xc2c8d2,hauteur:1.41},masse:1560,pilote:75,empattement:2.82,voie:1.6,longueur:4.68,largeur:1.84,cgHauteur:.49,cgArriere:1.42,inertieRoulis:620,inertieTangage:2350,inertieLacet:2550,rayonRoue:.33,inertieRoue:1.25,raideurAvant:34e3,raideurArriere:36e3,amortAvant:3600,amortArriere:3700,barreAvant:2e4,barreArriere:11e3,scx:.65,couple:[[0,140],[1e3,240],[2e3,340],[3500,410],[5e3,415],[6400,375],[7e3,330],[7600,210]],ralenti:750,rupteur:7200,inertieMoteur:.16,rapports:[3.85,2.32,1.56,1.2,.96,.76],marcheArriere:3.4,finale:3.25,coupleEmbrayage:620,freinAvant:2150,freinArriere:1050,freinMain:1900,braquage:.58,autobloquant:75,transmission:`propulsion`,reservoir:60,consoSpecifique:258,pneuAvant:{mu:1.12,derive:22,carrossage:0,glissement:23,relaxation:.25,chargeRef:4e3},pneuArriere:{mu:1.16,derive:26,carrossage:0,glissement:24,relaxation:.25,chargeRef:4100}},{id:`muscle_v8`,nom:`Tonnerre V8 5.0`,categorie:`Muscle`,architecture:`V8 5.0 Atmo • Propulsion`,description:`Couple massif dès le bas régime, gros frein moteur et arrière joueur sur demande.`,typeSon:`v8`,freinMoteur:1.3,visuel:{carrosserie:`muscle`,couleur:0xb82e2a,bandes:0xf4efe2,jantes:2500916,hauteur:1.36},masse:1650,pilote:75,empattement:2.72,voie:1.64,longueur:4.74,largeur:1.9,cgHauteur:.51,cgArriere:1.46,inertieRoulis:690,inertieTangage:2600,inertieLacet:2800,rayonRoue:.34,inertieRoue:1.38,raideurAvant:36e3,raideurArriere:35e3,amortAvant:3600,amortArriere:3500,barreAvant:21e3,barreArriere:10500,scx:.72,couple:[[0,210],[1e3,340],[2200,445],[3800,515],[5e3,535],[6e3,505],[6600,455],[7e3,300]],ralenti:700,rupteur:6600,inertieMoteur:.22,rapports:[3.25,2.02,1.4,1.06,.84,.68],marcheArriere:3.1,finale:3.55,coupleEmbrayage:740,freinAvant:2250,freinArriere:1120,freinMain:2e3,braquage:.58,autobloquant:110,transmission:`propulsion`,reservoir:64,consoSpecifique:285,pneuAvant:{mu:1.12,derive:21,carrossage:0,glissement:22,relaxation:.25,chargeRef:4200},pneuArriere:{mu:1.14,derive:25,carrossage:0,glissement:23,relaxation:.25,chargeRef:4200}},{id:`rallye`,nom:`Cimes RS4`,categorie:`Rallye`,architecture:`Boxer 4 Turbo • Intégrale`,description:`Motricité intégrale impériale sous la pluie et sur gravier, coup de boost franc à 3 000 tr/min.`,typeSon:`boxer`,freinMoteur:1.1,adherenceTerre:.45,turbo:{boost:.85,tempsReponse:.48,seuilRpm:3e3},visuel:{carrosserie:`rallye`,couleur:2249128,bandes:0xf2b53c,aileron:!0,jantes:0xf2b53c,hauteur:1.42},masse:1380,pilote:75,empattement:2.58,voie:1.58,longueur:4.38,largeur:1.82,cgHauteur:.5,cgArriere:1.38,inertieRoulis:520,inertieTangage:1850,inertieLacet:2e3,rayonRoue:.32,inertieRoue:1.12,raideurAvant:3e4,raideurArriere:31e3,amortAvant:3400,amortArriere:3450,barreAvant:16500,barreArriere:11500,scx:.69,couple:[[0,95],[1200,155],[2200,235],[3200,390],[4500,415],[6e3,370],[7e3,305],[7600,210]],ralenti:900,rupteur:7400,inertieMoteur:.13,rapports:[3.63,2.32,1.68,1.28,1,.8],marcheArriere:3.4,finale:3.9,coupleEmbrayage:620,freinAvant:2e3,freinArriere:960,freinMain:1850,braquage:.62,autobloquant:85,transmission:`integrale`,reservoir:55,consoSpecifique:278,pneuAvant:{mu:1.14,derive:22,carrossage:0,glissement:23,relaxation:.24,chargeRef:3600},pneuArriere:{mu:1.14,derive:25,carrossage:0,glissement:23,relaxation:.24,chargeRef:3600}},{id:`supercar`,nom:`Vento V10`,categorie:`Supercar`,architecture:`V10 5.2 • Propulsion`,description:`Moteur central hurlant jusqu'à 8 900 tr/min, appui aéro massif et plus de 315 km/h.`,typeSon:`v10`,freinMoteur:.95,appuiAero:1.4,visuel:{carrosserie:`supercar`,couleur:0xf26419,aileron:!0,jantes:1908776,hauteur:1.12},masse:1370,pilote:75,empattement:2.65,voie:1.68,longueur:4.48,largeur:1.96,cgHauteur:.38,cgArriere:1.15,inertieRoulis:440,inertieTangage:1750,inertieLacet:1950,rayonRoue:.335,inertieRoue:1.25,raideurAvant:52e3,raideurArriere:62e3,amortAvant:4600,amortArriere:5100,barreAvant:28e3,barreArriere:18e3,scx:.56,couple:[[0,160],[1500,290],[3500,440],[5500,520],[6800,555],[7800,540],[8600,495],[9100,340]],ralenti:1050,rupteur:8900,inertieMoteur:.1,rapports:[3.15,2.15,1.56,1.22,.98,.8],marcheArriere:3.1,finale:3.45,coupleEmbrayage:800,freinAvant:2650,freinArriere:1450,freinMain:1900,braquage:.55,autobloquant:120,transmission:`propulsion`,reservoir:70,consoSpecifique:295,pneuAvant:{mu:1.24,derive:24,carrossage:0,glissement:25,relaxation:.22,chargeRef:3600},pneuArriere:{mu:1.28,derive:28,carrossage:0,glissement:26,relaxation:.22,chargeRef:4200}},{id:`4x4`,nom:`Bivouac 4×4 V6`,categorie:`4×4`,architecture:`V6 3.5 • Intégrale`,description:`Garde au sol relevée, pneus tout-terrain et 78 L de réservoir pour explorer hors bitume.`,typeSon:`l6`,freinMoteur:1.25,adherenceTerre:.65,visuel:{carrosserie:`4x4`,couleur:7044180,jantes:3752014,hauteur:1.86},masse:2050,pilote:75,empattement:2.75,voie:1.66,longueur:4.58,largeur:1.9,cgHauteur:.7,cgArriere:1.4,inertieRoulis:980,inertieTangage:3400,inertieLacet:3600,rayonRoue:.4,inertieRoue:1.85,raideurAvant:28e3,raideurArriere:3e4,amortAvant:3400,amortArriere:3600,barreAvant:12e3,barreArriere:8e3,scx:1.08,couple:[[0,140],[1e3,245],[2200,325],[3800,355],[5e3,345],[5900,290],[6400,200]],ralenti:750,rupteur:6200,inertieMoteur:.2,rapports:[3.95,2.38,1.56,1.12,.86],marcheArriere:3.6,finale:3.9,coupleEmbrayage:620,freinAvant:2300,freinArriere:1250,freinMain:2200,braquage:.62,autobloquant:100,transmission:`integrale`,reservoir:78,consoSpecifique:270,pneuAvant:{mu:.98,derive:18,carrossage:0,glissement:19,relaxation:.29,chargeRef:5300},pneuArriere:{mu:1,derive:21,carrossage:0,glissement:19,relaxation:.29,chargeRef:5300}},{id:`electrique`,nom:`Éclair EV AWD`,categorie:`Électrique`,architecture:`Électrique • Intégrale`,description:`Poussée instantanée sans changement de rapport, centre de gravité bas et 100 % en altitude.`,typeSon:`elec`,freinMoteur:1.25,electrique:!0,visuel:{carrosserie:`berline`,couleur:0xe6ebf0,bandes:4113604,jantes:2830138,hauteur:1.4},masse:1880,pilote:75,empattement:2.86,voie:1.62,longueur:4.68,largeur:1.86,cgHauteur:.44,cgArriere:1.43,inertieRoulis:690,inertieTangage:2600,inertieLacet:2800,rayonRoue:.33,inertieRoue:1.28,raideurAvant:4e4,raideurArriere:42e3,amortAvant:4e3,amortArriere:4100,barreAvant:22e3,barreArriere:14e3,scx:.54,couple:[[0,560],[3e3,560],[6e3,505],[9e3,345],[12e3,235],[14e3,175]],ralenti:0,rupteur:14e3,inertieMoteur:.16,rapports:[1],marcheArriere:1,finale:8.8,coupleEmbrayage:1100,freinAvant:2450,freinArriere:1300,freinMain:2e3,braquage:.58,autobloquant:100,transmission:`integrale`,reservoir:75,consoSpecifique:0,pneuAvant:{mu:1.16,derive:23,carrossage:0,glissement:24,relaxation:.24,chargeRef:4800},pneuArriere:{mu:1.18,derive:26,carrossage:0,glissement:24,relaxation:.24,chargeRef:4800}}],ux=e=>lx.find(t=>t.id===e)??cx,Y=e=>document.getElementById(e),dx=new nx(Y(`jeu`)),fx=new Eb,px=new b3,mx=new vv,hx=new v3,gx=new i6(Y(`hud`)),_x=new ax,vx=new e8(fx.scene),yx=new c3(fx.scene);hx.mobile.monter(Y(`tactile`)),hx.mobile.supportTactile&&(Y(`bloc-touches`).open=!1);var bx=l3(),xx=l3(),Sx=()=>$===Q?bx:xx,Cx=new wv,wx=[],Tx=0,Ex=function(e){let t=[{id:`piste-essai`,nom:`Piste d'essai`,zone:`Piste d'essai`,points:ev,largeur:9,voies:2,sensUnique:!1,vitesseMax:130,surface:`bitume`,niveau:0,importance:1}],n=()=>{let e=ev[0];return{x:e.x-e.tz*2.25,z:e.z+e.tx*2.25,cap:hv(0)}};return{id:`piste`,nom:`Piste d'essai (3,1 km)`,rayon:1200,altitudeBase:0,longueurTotale:tv,estPiste:!0,stations:[ov],garages:[sv],relais:cv,routes:t,departs:[{id:`depart-piste`,nom:`Ligne de départ`,...n(),zone:`Piste d'essai`}],hauteurSol:(e,t)=>dv(e,t),lireSol:mv,depart:n,recaler:(e,t)=>{let n=iv(e,t)?.index??0,r=ev[(n+ev.length)%ev.length];return{x:r.x-r.tz*2.25,z:r.z+r.tx*2.25,cap:hv((n+ev.length)%ev.length)}},autour:e,zoneEn:()=>`Piste d'essai`}}(fx.autour),X=Ex,e5=new ly,t5=e5,n5=`balade3d.reglages.5`,r5=(()=>{try{return JSON.parse(localStorage.getItem(n5)??localStorage.getItem(`balade3d.reglages.4`)??`{}`)}catch{return{}}})(),i5={...s8.route.aides};for(let e of Object.keys(i5))typeof r5.aides?.[e]==typeof i5[e]&&Object.assign(i5,{[e]:r5.aides[e]});var a5=new p2,o5=new v4,s5=new x4(fx.scene),c5=!1,l5=!1,u5=null,d5=e=>function(e,t){if(!t)return e;let n=t.pieces,r=u2(n.moteur),i=u2(n.turbo),a=u2(n.poids),o=u2(n.pneus),s=u2(n.freins),c=u2(n.chassis),l=(e.electrique?wy[r]:Cy[r])*e2[i],u=e.electrique?0:Ty[r],d=e.rupteur>0?(e.rupteur+u)/e.rupteur:1,f=e.couple.map(([e,t])=>[Math.round(e*d),Math.round(t*l*10)/10]),p=n2[a],m=o2[c],h=a2[s],g=r2[o],_=i2[o];return{...e,visuel:{...e.visuel,couleur:typeof t.couleur==`number`?t.couleur:e.visuel.couleur,jantes:typeof t.jantes==`number`?t.jantes:e.visuel.jantes,accent:typeof t.accent==`number`?t.accent:e.visuel.accent},masse:Math.round(e.masse*p),inertieRoulis:e.inertieRoulis*p,inertieTangage:e.inertieTangage*p,inertieLacet:e.inertieLacet*p,inertieMoteur:e.inertieMoteur*t2[i],rupteur:e.rupteur+u,couple:f,coupleEmbrayage:e.coupleEmbrayage*Math.max(1,l*1.05),freinAvant:e.freinAvant*h,freinArriere:e.freinArriere*h,raideurAvant:e.raideurAvant*m,raideurArriere:e.raideurArriere*m,amortAvant:e.amortAvant*Math.sqrt(m),amortArriere:e.amortArriere*Math.sqrt(m),appuiAero:(e.appuiAero??0)+s2[c],angleMax:Math.min(1.06,e.angleMax+l2[c]),pneuAvant:{...e.pneuAvant,mu:e.pneuAvant.mu*g,derive:e.pneuAvant.derive*_,glissement:e.pneuAvant.glissement*_},pneuArriere:{...e.pneuArriere,mu:e.pneuArriere.mu*g,derive:e.pneuArriere.derive*_,glissement:e.pneuArriere.glissement*_}}}(o8(e),a5.preparation(`moto`,e)),f5=e=>function(e,t){if(!t)return e;let n=t.pieces,r=u2(n.moteur),i=u2(n.turbo),a=u2(n.poids),o=u2(n.pneus),s=u2(n.freins),c=u2(n.chassis),l=e.electrique?wy[r]*e2[i]:Cy[r],u=e.electrique?0:Ty[r],d=e.rupteur>0?(e.rupteur+u)/e.rupteur:1,f=e.couple.map(([e,t])=>[Math.round(e*d),Math.round(t*l*10)/10]),p=e.turbo?{...e.turbo}:void 0;!e.electrique&&i>0&&(p=p?{boost:Math.min(2.2,p.boost+Ey[i]),tempsReponse:Math.max(.16,p.tempsReponse*(1-.14*i)),seuilRpm:Math.max(1800,p.seuilRpm-150*i)}:{boost:Ey[i],tempsReponse:.44-.08*i,seuilRpm:2800-200*i});let m=n2[a],h=o2[c],g=a2[s],_=r2[o],v=i2[o],y=Math.max(1,l*(p?1+p.boost*.28:1));return{...e,turbo:p,visuel:{...e.visuel,couleur:typeof t.couleur==`number`?t.couleur:e.visuel.couleur,jantes:typeof t.jantes==`number`?t.jantes:e.visuel.jantes,bandes:t.accent===`aucun`?void 0:typeof t.accent==`number`?t.accent:e.visuel.bandes,aileron:typeof t.aileron==`boolean`?t.aileron:e.visuel.aileron},masse:Math.round(e.masse*m),inertieRoulis:e.inertieRoulis*m,inertieTangage:e.inertieTangage*m,inertieLacet:e.inertieLacet*m,inertieMoteur:e.inertieMoteur*t2[i],rupteur:e.rupteur+u,couple:f,coupleEmbrayage:e.coupleEmbrayage*y,freinAvant:e.freinAvant*g,freinArriere:e.freinArriere*g,freinMain:e.freinMain*g,raideurAvant:e.raideurAvant*h,raideurArriere:e.raideurArriere*h,amortAvant:e.amortAvant*Math.sqrt(h),amortArriere:e.amortArriere*Math.sqrt(h),barreAvant:e.barreAvant*h,barreArriere:e.barreArriere*h,appuiAero:(e.appuiAero??0)+c2[c],pneuAvant:{...e.pneuAvant,mu:e.pneuAvant.mu*_,derive:e.pneuAvant.derive*v,glissement:e.pneuAvant.glissement*v},pneuArriere:{...e.pneuArriere,mu:e.pneuArriere.mu*_,derive:e.pneuArriere.derive*v,glissement:e.pneuArriere.glissement*v}}}(ux(e),a5.preparation(`voiture`,e)),p5=()=>{let e=$===Z?`moto`:`voiture`,t=a5.preparation(e,$.fiche.id);return h4(e,$.fiche.id,t.pieces.emport??0)},m5=()=>{let e=o5.verifierCapacite(p5());$.masseCargaison=o5.masseTotaleEnCours(),e.length>0&&t9(`${e.length} colis retiré${e.length>1?`s`:``} (emport insuffisant)`,2.6)},Z=new C8(d5(typeof r5.motoId==`string`?r5.motoId:`roadster`)),Q=new ex(f5(typeof r5.voitureId==`string`?r5.voitureId:`coupe`));Q.degats=bx;var h5=new v6(Z.fiche),g5=new xb(Q),_5=new w6(`moto`,1.12,2.35),v5=new w6(`voiture`,Q.fiche.largeur*1.14,Q.fiche.longueur*1.07);fx.scene.add(h5.racine,g5.racine,_5.mesh,v5.mesh),Z.aides=Q.aides=i5;var y5=[`fluide`,`hd`,`ultra`].includes(r5.style)?r5.style:`hd`,b5={aucune:[`Aucune`,0],legere:[`Légère`,10],normale:[`Normale`,18],dense:[`Dense`,28]},x5=b5[r5.circulation]?r5.circulation:`normale`,S5={infini:[`Infini`,0],realiste:[`Réaliste (×1)`,1],rapide:[`Rapide (×3)`,3],intense:[`Intense (×6)`,6]},C5=S5[r5.conso]?r5.conso:`realiste`;Z.consoFacteur=Q.consoFacteur=S5[C5][1],typeof r5.volume==`number`&&Number.isFinite(r5.volume)&&(_x.volume=K(r5.volume,0,1));var $=r5.vehicule===`voiture`?Q:Z;dx.regler(y5);var w5=()=>localStorage.setItem(n5,JSON.stringify({aides:i5,style:y5,circulation:x5,vehicule:$.genre,conso:C5,motoId:Z.fiche.id,voitureId:Q.fiche.id,volume:_x.volume}));function T5(e){let t=0;for(let[n,r]of e)t=Math.max(t,r*n/7023.5);return Math.round(t)}var E5=[];function e7(e){x5=e,E5.forEach(e=>fx.scene.remove(e.racine)),t5 instanceof ly?t5.regler(b5[e][1],iv($.x,$.z)?.s??0):t5.regler(b5[e][1],$.x,$.z),(E5=t5.usagers.map(e=>new bb(e.type,e.teinte))).forEach(e=>fx.scene.add(e.racine)),w5()}var t7=0,n7=!0,r7=!1,i7=0,a7=0,o7=0,s7=!1,c7=0,l7=0,u7=0,d7=0,f7=0,p7=!1,m7=0,h7=0,g7=!1,_7=null;function v7(e,t=!1){e===Q?(u3(bx),g5.reparer()):(u3(xx),h5.reparer()),t||t9(`Véhicule réparé !`,1.6)}function y7(e,t,n,r=0){t5 instanceof ly?t5.degager(iv(e,t)?.s??0):t5.degager(e,t),$.altitudeBase=X.altitudeBase,$.placer(e,t,n,X.lireSol,r),mx.recaler(),l7=iv(e,t)?.s??0,d7=0,g7=!1,f7=0}function b7(e){let t=e??X.depart();y7(t.x,t.z,t.cap,0)}function x7(e,t=0){if(!X.estPiste){let e=X.recaler($.x,$.z);y7(e.x,e.z,e.cap,t);return}let n=ev[(e+ev.length)%ev.length];y7(n.x-n.tz*2.25,n.z+n.tx*2.25,Math.atan2(n.tx,-n.tz),t)}function S7(){X.estPiste||Cx.sauverPosition(X.id,{x:$.x,z:$.z,cap:$.cap,zone:X.zoneEn($.x,$.z)})}function C7(e,t,n,r={}){let i=S2(e,t,n),a=w2(i,()=>fv),o=new o3(i,a);X=a,fx.utiliserDecorProcedural(o),fx.mettrePluie(fv),vx.vider(),yx.vider(),t5=new uy(a.routes),o5.definirRelais(a.relais),$.masseCargaison=0;let s=Cx.parGraine(e),c=r.reprendrePos?s?.dernierePos:void 0,l=c&&!a.estDansEau?.(c.x,c.z)?c:void 0;l?y7(l.x,l.z,l.cap,0):b7(),e7(x5),$.remplir($.capaciteReservoir),v7($,!0),s7=!1,wx=[[$.x,$.z]],Cx.enregistrer({id:t,graine:e,nom:n,longueurKm:Math.round(a.longueurTotale/1e3*10)/10,nbRoutes:a.routes.length,nbCarrefours:a.noeuds?.length??0,dernierePos:{x:$.x,z:$.z,cap:$.cap,zone:a.zoneEn($.x,$.z)}},!!r.depuisHistorique),t9(`${n}${l?` (repris : ${l.zone})`:` — ${(a.longueurTotale/1e3).toFixed(1).replace(`.`,`,`)} km de routes`}`,2.6),h9()}function w7(e,t=!1){C7(e.graine,e.id,e.nom,{depuisHistorique:t,reprendrePos:!0})}function T7(e){if(e===$)return;let t=$.x,n=$.z;if($=e,$.altitudeBase=X.altitudeBase,m5(),X.estPiste)x7(iv(t,n)?.index??0);else{let e=X.recaler(t,n);y7(e.x,e.z,e.cap,0)}s7=!1,w5(),t9(`${$.fiche.nom} (${$.fiche.architecture})`)}function E7(){let e=$.x,t=$.z,n=$.cap,r=$.carburant/Math.max(.1,$.capaciteReservoir);$===Z?(fx.scene.remove(h5.racine),Z=new C8(d5(Z.fiche.id)),Z.aides=i5,Z.consoFacteur=S5[C5][1],Z.altitudeBase=X.altitudeBase,Z.carburant=Z.capaciteReservoir*r,Z.placer(e,t,n,X.lireSol,0),h5=new v6(Z.fiche),fx.scene.add(h5.racine),$=Z):(fx.scene.remove(g5.racine),Q=new ex(f5(Q.fiche.id)),Q.aides=i5,Q.consoFacteur=S5[C5][1],Q.degats=bx,Q.altitudeBase=X.altitudeBase,Q.carburant=Q.capaciteReservoir*r,Q.placer(e,t,n,X.lireSol,0),g5=new xb(Q),fx.scene.add(g5.racine),$=Q),m5()}var e9=0;function t9(e,t=1.8){let n=Y(`message`);n.textContent=e,n.classList.add(`vu`),e9=performance.now()+t*1e3}function n9(e){r7=e??!r7,Y(`grande-carte`).hidden=!r7,r7?(Y(`carte-titre`).textContent=X.nom,_7=function(e,t,n,r,i,a){let o=e.getBoundingClientRect(),s=devicePixelRatio||1,c=Math.max(300,Math.round(o.width*s)),l=Math.max(300,Math.round(o.height*s));(e.width!==c||e.height!==l)&&(e.width=c,e.height=l);let u=e.getContext(`2d`),d=t.estPiste?850:t.rayon*.94,f=Math.min(c,l)/(2*d),p=c/2,m=l/2,h=t.estPiste?360:0,g=t.estPiste?-180:0,_=e=>p+(e-h)*f,v=e=>m+(e-g)*f,y=`${t.id}:${c}x${l}`;if(!a6||a6.cle!==y){let e=document.createElement(`canvas`);e.width=c,e.height=l;let n=e.getContext(`2d`);if(n.fillStyle=t.estPiste?`#3d5736`:`#184163`,n.fillRect(0,0,c,l),!t.estPiste&&t.lireBiome){let e={cote:`#dbc998`,plaine:`#6a9145`,foret:`#3c6936`,canyon:`#b56c46`,montagne:`#7b7872`,neige:`#e7edf4`};for(let r=0;r<l;r+=5)for(let i=0;i<c;i+=5){let a=(i-p)/f+h,o=(r-m)/f+g,s=t.lireBiome(a,o);s!==`mer`&&(n.fillStyle=e[s]??`#6a9145`,n.fillRect(i,r,6,6))}}a6={cle:y,canvas:e}}u.drawImage(a6.canvas,0,0);for(let e of t.routes){if(e.points.length<2)continue;u.beginPath(),u.lineCap=`round`,u.lineJoin=`round`;let t=e.surface===`bitume`&&e.voies>=4;u.lineWidth=Math.max(2*s,e.largeur/(t?2.4:3)*s),u.strokeStyle=e.niveau>0?`#ffe08a`:e.niveau<0?`#b8c0cc`:t?`#2c5a99`:e.surface===`bitume`?`#262a33`:e.surface===`paves`?`#827c73`:e.surface===`gravier`?`#d4c3a3`:`#9c6d3d`,e.points.forEach((e,t)=>{t===0?u.moveTo(_(e.x),v(e.z)):u.lineTo(_(e.x),v(e.z))}),u.stroke(),(e.niveau>0||e.surface===`bitume`)&&(u.lineWidth=Math.max(+s,e.largeur/(t?7:6.5)*s),u.strokeStyle=e.niveau>0?`#ffffff`:t?`#f5d76e`:`rgba(245,245,248,0.65)`,u.stroke())}if(t.noeuds){u.fillStyle=`rgba(255,255,255,0.55)`;for(let e of t.noeuds)u.beginPath(),u.arc(_(e.x),v(e.z),2.8*s,0,Math.PI*2),u.fill()}i&&i.length>1&&(u.save(),u.beginPath(),u.setLineDash([5*s,4*s]),u.lineWidth=2.2*s,u.strokeStyle=e6,i.forEach(([e,t],n)=>{n===0?u.moveTo(_(e),v(t)):u.lineTo(_(e),v(t))}),u.stroke(),u.restore()),u.font=`700 ${12*s}px ${n6}`,u.textAlign=`center`;for(let e of t.departs){let t=_(e.x),n=v(e.z);u.fillStyle=`#2b6cb0`,u.beginPath(),u.arc(t,n,6*s,0,Math.PI*2),u.fill(),u.strokeStyle=`#ffffff`,u.lineWidth=2*s,u.stroke(),u.lineWidth=3*s,u.strokeStyle=`rgba(18,22,32,0.85)`,u.strokeText(e.nom,t,n-10*s),u.fillStyle=`#f4f6fa`,u.fillText(e.nom,t,n-10*s)}for(let e of t.stations){let t=_(e.x),n=v(e.z);u.fillStyle=E3,u.beginPath(),u.arc(t,n,6.5*s,0,Math.PI*2),u.fill(),u.strokeStyle=`#0e2014`,u.lineWidth=2*s,u.stroke(),u.fillStyle=`#0e2014`,u.font=`700 ${9*s}px ${n6}`,u.fillText(`E`,t,n+3.2*s)}for(let e of t.garages){let t=_(e.x),n=v(e.z);u.fillStyle=`#245ca0`,r6(u,t-7*s,n-7*s,14*s,14*s,4*s),u.fill(),u.strokeStyle=`#f26419`,u.lineWidth=2*s,u.stroke(),u.fillStyle=`#ffffff`,u.font=`800 ${9*s}px ${n6}`,u.fillText(`G`,t,n+3.2*s)}for(let e of t.relais){let t=_(e.x),n=v(e.z);u.fillStyle=`#143846`,u.beginPath(),u.arc(t,n,5.5*s,0,Math.PI*2),u.fill(),u.strokeStyle=e6,u.lineWidth=1.6*s,u.stroke(),u.fillStyle=e6,u.font=`700 ${8*s}px ${n6}`,u.fillText(`R`,t,n+2.8*s)}if(a&&a.length>0)for(let e of a){let t=e.statut===`a_recuperer`,r=t?e.depart:e.arrivee;u.save(),u.beginPath(),u.setLineDash([6*s,5*s]),u.lineWidth=2.6*s,u.strokeStyle=t?e6:T3,u.moveTo(_(n.x),v(n.z)),u.lineTo(_(r.x),v(r.z)),u.stroke(),u.restore();let i=_(r.x),a=v(r.z);u.fillStyle=t?e6:T3,u.beginPath(),u.arc(i,a,8.5*s,0,Math.PI*2),u.fill(),u.strokeStyle=`#101824`,u.lineWidth=2*s,u.stroke(),u.fillStyle=`#101824`,u.font=`800 ${10*s}px ${n6}`,u.fillText(t?`P`:`★`,i,a+3.5*s)}u.fillStyle=`rgba(255,255,255,0.65)`;for(let e of r)u.beginPath(),u.arc(_(e.x),v(e.z),2.5*s,0,Math.PI*2),u.fill();return u.save(),u.translate(_(n.x),v(n.z)),u.rotate(n.cap),u.fillStyle=T3,u.strokeStyle=`#111`,u.lineWidth=2*s,u.beginPath(),u.moveTo(0,-10*s),u.lineTo(7*s,8*s),u.lineTo(0,4*s),u.lineTo(-7*s,8*s),u.closePath(),u.fill(),u.stroke(),u.restore(),(t,n)=>{let r=e.getBoundingClientRect(),i=(t-r.left)*s,a=(n-r.top)*s;return{x:(i-p)/f+h,z:(a-m)/f+g}}}(Y(`canvas-grande-carte`),X,$,t5.usagers,wx,o5.actives)):_7=null}function r9(e){let t=e??!l5;l5=t,Y(`livraisons`).hidden=!t,t?(n9(!1),a9(!1),Y(`menu`).hidden=!0,Y(`btn-livraisons`).hidden=!0,i9()):n7?(Y(`menu`).hidden=!1,h9()):(Y(`btn-menu`).hidden=hx.mobile.actif,Y(`btn-livraisons`).hidden=!1)}function i9(){let e=p5(),t=o5.emplacementsUtilises(),n=o5.poidsReserveTotal();Y(`liv-credits`).textContent=`${a5.credits.toLocaleString(`fr-FR`)} €`,Y(`liv-capacite`).textContent=`${$.fiche.nom} — Emport max : ${e.tailleMax} • ${t}/${e.emplacements} places • ${n}/${e.poidsMaxKg} kg`;let r=Y(`liv-actives`);if(o5.actives.length===0){let e=document.createElement(`p`);e.className=`liv-vide`,e.textContent=`Aucune livraison en cours. Choisissez un contrat ci-dessous !`,r.replaceChildren(e)}else r.replaceChildren(...o5.actives.map(e=>{let t=document.createElement(`div`);t.className=`liv-carte active`;let n=document.createElement(`div`);n.className=`liv-head`;let r=document.createElement(`strong`);r.textContent=e.statut===`a_recuperer`?`Prise : ${e.titre}`:`Livraison : ${e.titre}`;let i=document.createElement(`span`);i.className=`liv-gain`,i.textContent=`${e.recompenseBase.toLocaleString(`fr-FR`)} €`,n.append(r,i);let a=document.createElement(`div`);a.className=`liv-badges`;let o=document.createElement(`span`);o.className=`badge-taille taille-${e.taille}`,o.textContent=e.taille;let s=document.createElement(`span`);s.className=`badge-info`,s.textContent=`${e.poidsKg} kg • ${e.emplacements} pl.`;let c=document.createElement(`span`);if(c.className=`badge-info`,c.textContent=`État ${e.integrite} %`,a.append(o,s,c),e.fragile){let e=document.createElement(`span`);e.className=`badge-fragile`,e.textContent=`Fragile`,a.append(e)}let l=document.createElement(`div`);l.className=`liv-trajet`,l.textContent=e.statut===`a_recuperer`?`Rendez-vous au ${e.depart.nom} (arrêtez-vous < 8 km/h), puis → ${e.arrivee.nom}`:`Livrez au ${e.arrivee.nom} (${Math.round(Math.hypot(e.arrivee.x-$.x,e.arrivee.z-$.z))} m)`;let u=document.createElement(`button`);return u.type=`button`,u.textContent=`Abandonner`,u.onclick=()=>{o5.abandonner(e.id),$.masseCargaison=o5.masseTotaleEnCours(),i9()},t.append(n,a,l,u),t}));Y(`liv-offres`).replaceChildren(...o5.offres.map(t=>{let n=document.createElement(`div`);n.className=`liv-carte`;let r=document.createElement(`div`);r.className=`liv-head`;let i=document.createElement(`strong`);i.textContent=t.titre;let a=document.createElement(`span`);a.className=`liv-gain`,a.textContent=`${t.recompenseBase.toLocaleString(`fr-FR`)} €`,r.append(i,a);let o=document.createElement(`div`);o.className=`liv-badges`;let s=document.createElement(`span`);s.className=`badge-taille taille-${t.taille}`,s.textContent=t.taille;let c=document.createElement(`span`);c.className=`badge-info`,c.textContent=`${t.poidsKg} kg • ${t.emplacements} pl.`;let l=document.createElement(`span`);if(l.className=`badge-info`,l.textContent=`${(t.distanceM/1e3).toFixed(1).replace(`.`,`,`)} km`,o.append(s,c,l),t.fragile){let e=document.createElement(`span`);e.className=`badge-fragile`,e.textContent=`Fragile`,o.append(e)}let u=document.createElement(`div`);u.className=`liv-trajet`,u.textContent=`${t.depart.nom} → ${t.arrivee.nom}`;let d=o5.actives.reduce((e,t)=>e,{ok:!0}),f=document.createElement(`button`);f.type=`button`;let p=(()=>{let n=o5.emplacementsUtilises(),r=o5.poidsReserveTotal(),i={S:0,M:1,L:2,XL:3};return i[t.taille]>i[e.tailleMax]?{ok:!1,raison:`Colis ${t.taille} trop gros (max ${e.tailleMax})`}:n+t.emplacements>e.emplacements?{ok:!1,raison:`Places insuffisantes (${n+t.emplacements}/${e.emplacements})`}:r+t.poidsKg>e.poidsMaxKg?{ok:!1,raison:`Surcharge (${r+t.poidsKg}/${e.poidsMaxKg} kg)`}:d})();if(f.textContent=p.ok?`Accepter la livraison`:`Emport insuffisant`,f.disabled=!p.ok,f.onclick=()=>{let n=o5.accepter(t.id,e);n.ok?($.masseCargaison=o5.masseTotaleEnCours(),t9(`Colis à récupérer : ${t.depart.nom}`,2.4),i9()):t9(n.raison??`Emport insuffisant`,2.2)},n.append(r,o,u),!p.ok&&p.raison){let e=document.createElement(`div`);e.className=`liv-raison`,e.textContent=p.raison,n.append(e)}return n.append(f),n}))}function a9(e,t){let n=e??!c5;c5=n,Y(`garage`).hidden=!n,n?(n9(!1),Y(`menu`).hidden=!0,Y(`btn-garage`).hidden=!0,u5=t??my($.x,$.z,X.garages)?.garage??null,o9()):n7?(Y(`menu`).hidden=!1,h9()):Y(`btn-menu`).hidden=hx.mobile.actif}function o9(){let e=$===Z?`moto`:`voiture`,t=$.fiche.id,n=a5.preparation(e,t),r=e===`moto`?o8(t):null,i=e===`voiture`?ux(t):null;Y(`garage-titre`).textContent=u5?`${u5.nom}${u5.specialite?` — ${u5.specialite}`:``}`:`Atelier de préparation`,Y(`garage-vehicule`).textContent=`${$.fiche.nom} (${$.fiche.architecture})`,Y(`garage-credits`).textContent=`${a5.credits.toLocaleString(`fr-FR`)} €`;let a=Sx(),o=yy(a.total,e),s=Y(`garage-reparer`);a.total<=.05?(s.textContent=`Véhicule intact`,s.disabled=!0):(s.textContent=a5.credits>=o?`Réparer (${o.toLocaleString(`fr-FR`)} €)`:`Réparer (offert)`,s.disabled=!1),Y(`garage-pieces`).replaceChildren(..._y.map(r=>{let i=document.createElement(`div`);i.className=`piece-carte`;let a=document.createElement(`div`);a.className=`piece-head`;let o=document.createElement(`strong`);o.textContent=r.nom;let s=document.createElement(`span`);s.textContent=r.description,a.append(o,s);let c=document.createElement(`div`);c.className=`piece-niveaux`;for(let i=0;i<=3;i++){let a=document.createElement(`button`);a.type=`button`;let o=n.pieces[r.id]===i,s=i<=n.debloque[r.id],l=a5.prixPiece(e,t,r.id,i);a.setAttribute(`aria-pressed`,String(o)),s&&!o&&a.classList.add(`debloque`);let u=document.createElement(`span`);u.textContent=gy[i];let d=document.createElement(`strong`);d.textContent=o?`Équipé`:s?`Acquis`:`${l.toLocaleString(`fr-FR`)} €`,a.append(u,d),a.onclick=()=>{let n=a5.acheterPiece(e,t,r.id,i);n.ok?(E7(),o9(),t9(`${r.nom} : ${gy[i]}`,1.4)):t9(n.raison??`Achat impossible`,2)},c.append(a)}return i.append(a,c),i}));let c=$===Z?Z.fiche:Q.fiche,l=T5(c.couple),u=r??i,d=T5(u.couple),f=(c.masse/Math.max(1,l)).toFixed(2).replace(`.`,`,`),p=l-d,m=p5(),h=[[`Puissance`,`${l} ch${p>0?` (+${p})`:``}`],[`Masse`,`${c.masse} kg${c.masse<u.masse?` (${c.masse-u.masse})`:``}`],[`Poids / ch`,`${f} kg/ch`],[`Grip pneu`,`${c.pneuAvant.mu.toFixed(2).replace(`.`,`,`)} µ`],[`Freinage`,`${Math.round(c.freinAvant)} N·m`],[`Emport`,`${m.tailleMax} • ${m.emplacements} pl. • ${m.poidsMaxKg} kg`]];Y(`garage-stats`).replaceChildren(...h.map(([e,t])=>{let n=document.createElement(`div`);n.className=`stat-boite`;let r=document.createElement(`span`);r.textContent=e;let i=document.createElement(`strong`);return i.textContent=t,n.append(r,i),n}));let g=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`pastille-texte`,r.textContent=e,r.setAttribute(`aria-pressed`,String(t)),r.onclick=n,r},_=(e,t,n,r,i,a)=>{let o=document.createElement(`button`);return o.type=`button`,o.className=`pastille`,o.style.background=function(e){return`#${e.toString(16).padStart(6,`0`)}`}(t),o.title=`${e}${r?` (acquis)`:` (${i} €)`}`,o.setAttribute(`aria-label`,o.title),o.setAttribute(`aria-pressed`,String(n)),o.onclick=a,o};Y(`garage-peinture`).replaceChildren(g(`Origine`,n.couleur==null,()=>{a5.acheterVisuel(e,t,`couleur`,null),E7(),o9()}),...by.map(r=>_(r.nom,r.hex,n.couleur===r.hex,n.couleursAchetees.includes(r.hex),450,()=>{let n=a5.acheterVisuel(e,t,`couleur`,r.hex);n.ok?(E7(),o9()):t9(n.raison??`Crédits insuffisants`,2)}))),Y(`garage-jantes`).replaceChildren(g(`Origine`,n.jantes==null,()=>{a5.acheterVisuel(e,t,`jantes`,null),E7(),o9()}),...xy.map(r=>_(r.nom,r.hex,n.jantes===r.hex,n.jantesAchetees.includes(r.hex),300,()=>{let n=a5.acheterVisuel(e,t,`jantes`,r.hex);n.ok?(E7(),o9()):t9(n.raison??`Crédits insuffisants`,2)}))),Y(`garage-accent`).replaceChildren(g(`Origine`,n.accent==null,()=>{a5.acheterVisuel(e,t,`accent`,null),E7(),o9()}),...e===`voiture`?[g(`Sans bandes`,n.accent===`aucun`,()=>{a5.acheterVisuel(e,t,`accent`,`aucun`),E7(),o9()})]:[],...Sy.map(r=>_(r.nom,r.hex,n.accent===r.hex,n.accentsAchetes.includes(r.hex),200,()=>{let n=a5.acheterVisuel(e,t,`accent`,r.hex);n.ok?(E7(),o9()):t9(n.raison??`Crédits insuffisants`,2)})));let v=Y(`garage-aileron-bloc`);if(e===`voiture`){let e=document.createElement(`h3`);e.textContent=`Aérodynamique`;let r=document.createElement(`div`);r.className=`palette`;let i=Q.fiche.visuel.aileron??!1,a=g(`Sans aileron`,!i,()=>{a5.acheterVisuel(`voiture`,t,`aileron`,!1),E7(),o9()}),o=g(n.aileronAchete?`Aileron sport (acquis)`:`Aileron sport (600 €)`,i,()=>{let e=a5.acheterVisuel(`voiture`,t,`aileron`,!0);e.ok?(E7(),o9()):t9(e.raison??`Crédits insuffisants`,2)});r.append(a,o),v.replaceChildren(e,r)}else v.replaceChildren()}Y(`fermer-carte`).onclick=()=>n9(!1),Y(`canvas-grande-carte`).onclick=e=>{if(!_7)return;let{x:t,z:n}=_7(e.clientX,e.clientY),r=X.recaler(t,n);y7(r.x,r.z,r.cap,0),v7($,!0),n9(!1),v9(!1),t9(`Téléporté : ${X.zoneEn(r.x,r.z)}`,2)},Y(`hud`),document.addEventListener(`pointerdown`,e=>{if(n7||r7||c5||l5)return;let t=gx.zoneMinimap;e.clientX>=t.x&&e.clientX<=t.x+t.w&&e.clientY>=t.y&&e.clientY<=t.y+t.h&&(e.stopPropagation(),n9(!0))}),Y(`fermer-livraisons`).onclick=()=>r9(!1),Y(`btn-livraisons`).onclick=()=>r9(!0),Y(`ouvrir-livraisons-menu`).onclick=()=>r9(!0),Y(`liv-rafraichir`).onclick=()=>{o5.rafraichirOffres(),i9()},Y(`fermer-garage`).onclick=()=>a9(!1),Y(`btn-garage`).onclick=()=>a9(!0),Y(`ouvrir-garage-menu`).onclick=()=>a9(!0),Y(`garage-reparer`).onclick=()=>{let e=$===Z?`moto`:`voiture`,t=yy(Sx().total,e);t>0&&a5.credits>=t&&a5.depenser(t),v7($,!1),o9()},Y(`garage-reset`).onclick=()=>{a5.reinitialiserVehicule($===Z?`moto`:`voiture`,$.fiche.id),E7(),o9(),t9(`Véhicule remis d'origine (pièces achetées conservées)`,2)};var s9={equilibre:`Pilotage assisté (équilibre à moto, volant en voiture)`,abs:`ABS`,antipatinage:`Antipatinage et anticabrage`,stabilite:`Antidérapage (voiture)`,boiteAuto:`Boîte automatique`,embrayageAuto:`Embrayage automatique`},c9=e=>`${Math.round(e*100)} %`,l9={rattrapage:{nom:`Rattrapage des glissades`,min:0,max:1.5,pas:.1,dire:e=>e?c9(e):`aucun`},adherence:{nom:`Adhérence des pneus`,min:.8,max:1.5,pas:.01,dire:e=>Math.abs(e-1)<.005?`réelle`:c9(e)},vivacite:{nom:`Vivacité de direction`,min:.6,max:1.6,pas:.05,dire:c9},chocs:{nom:`Choc moto encaissé sans chute`,min:2,max:25,pas:.5,dire:e=>`${Math.round(e*3.6)} km/h`}},u9={fluide:`Fluide`,hd:`HD`,ultra:`Ultra`},d9={auto:`Auto`,accelero:`Accéléromètre`,tactile:`Boutons`,off:`Désactivé`},f9={KeyW:`Z`,KeyA:`Q`,KeyQ:`A`,KeyZ:`W`,Semicolon:`M`},p9=e=>({ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Space:`Espace`,ShiftLeft:`Maj gauche`,Backspace:`Retour arrière`,Escape:`Échap`})[e]??(m9?.get(e)??(navigator.language.startsWith(`fr`)?f9[e]:void 0)??e.replace(/^Key|^Digit/,``)).toUpperCase(),m9;function h9(){let e=(X.longueurTotale/1e3).toFixed(1).replace(`.`,`,`);Y(`moto`).textContent=`${$.fiche.nom}, ${$.fiche.masse} kg • ${X.nom} (${e} km de routes)`;let t=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.setAttribute(`aria-pressed`,String(t)),r.onclick=()=>{n(),h9()},r},n=Object.keys(s8).find(e=>Object.keys(i5).every(t=>i5[t]===s8[e].aides[t]));Y(`vehicules`).replaceChildren(t(`Motos (${a8.length})`,$===Z,()=>T7(Z)),t(`Voitures (${lx.length})`,$===Q,()=>T7(Q)));let r=(e,t,n,r)=>{let i=document.createElement(`button`);i.type=`button`,i.setAttribute(`aria-pressed`,String(n));let a=document.createElement(`span`);a.className=`nom-modele`,a.textContent=e;let o=document.createElement(`span`);return o.className=`arch-modele`,o.textContent=t,i.append(a,o),i.onclick=()=>{r(),h9()},i};$===Z?Y(`modeles`).replaceChildren(...a8.map(e=>r(e.nom,e.architecture,e.id===Z.fiche.id,()=>function(e){let t=o8(e);if(Z.fiche.id===t.id&&$===Z)return;let n=$.x,r=$.z;if(fx.scene.remove(h5.racine),Z=new C8(d5(t.id)),Z.aides=i5,Z.consoFacteur=S5[C5][1],h5=new v6(Z.fiche),fx.scene.add(h5.racine),u3(xx),$=Z,m5(),X.estPiste)x7(iv(n,r)?.index??0);else{let e=X.recaler(n,r);y7(e.x,e.z,e.cap,0)}s7=!1,w5(),t9(`${t.nom} (${t.architecture})`)}(e.id)))):Y(`modeles`).replaceChildren(...lx.map(e=>r(e.nom,e.architecture,e.id===Q.fiche.id,()=>function(e){let t=ux(e);if(Q.fiche.id===t.id&&$===Q)return;let n=$.x,r=$.z;if(fx.scene.remove(g5.racine),Q=new ex(f5(t.id)),Q.aides=i5,Q.consoFacteur=S5[C5][1],u3(bx),Q.degats=bx,g5=new xb(Q),v5.reglerTaille(Q.fiche.largeur*1.14,Q.fiche.longueur*1.07),fx.scene.add(g5.racine),$=Q,m5(),X.estPiste)x7(iv(n,r)?.index??0);else{let e=X.recaler(n,r);y7(e.x,e.z,e.cap,0)}s7=!1,w5(),t9(`${t.nom} (${t.architecture})`)}(e.id))));let i=$===Z?Z.fiche:Q.fiche,a=i.electrique?`${i.reservoir} kWh`:`${i.reservoir} L`,o=p5();Y(`fiche-vehicule`).textContent=`${i.categorie} • ${i.architecture} • ~${T5(i.couple)} ch • ${i.masse} kg • ${a} • Emport ${o.tailleMax} (${o.emplacements} pl., ${o.poidsMaxKg} kg) — ${i.description}`;let s=document.createElement(`button`);s.type=`button`,s.textContent=`← Précédent`,s.disabled=!Cx.peutPrecedent(),s.onclick=()=>{S7();let e=Cx.precedent();e&&w7(e,!0)};let c=document.createElement(`button`);c.type=`button`,c.textContent=`→`,c.setAttribute(`aria-label`,`Monde suivant`),c.disabled=!Cx.peutSuivant(),c.onclick=()=>{S7();let e=Cx.suivant();e&&w7(e,!0)},Y(`cartes`).replaceChildren(...g2.map(e=>t(e.nom,X.id===e.id,()=>{S7(),C7(e.graine,e.id,e.nom,{reprendrePos:!0})})),t(`Nouvelle île`,!1,()=>{S7();let e=Math.floor(1e3+Math.random()*8999);C7(e,`ile-${e}`,`Île #${e}`)}),t(`Piste d'essai`,X.estPiste,()=>(S7(),X=Ex,fx.utiliserPiste(),vx.vider(),yx.vider(),t5=e5,o5.definirRelais(Ex.relais),$.masseCargaison=0,b7(),e7(x5),$.remplir($.capaciteReservoir),v7($,!0),s7=!1,wx=[[$.x,$.z]],t9(`Piste d'essai (3,1 km)`),h9(),void 0)),s,c),Y(`departs`).replaceChildren(...X.estPiste?[]:X.departs.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.textContent=`↗ ${e.nom}`,t.onclick=()=>{b7(e),v7($,!0),S7(),v9(!1),t9(e.zone,2)},t}));let l=Cx.liste();if(l.length>0){let e=document.createElement(`div`);e.className=`memo-titre`,e.textContent=`Mondes mémorisés (${l.length})`;let t=l.slice(0,8).map(e=>{let t=document.createElement(`div`);t.className=`memo-ligne`;let n=document.createElement(`button`);n.type=`button`,n.className=`memo-ouvrir`,n.setAttribute(`aria-pressed`,String(X.id===e.id));let r=document.createElement(`span`);r.textContent=`${e.nom} (#${e.graine})`;let i=document.createElement(`span`);i.className=`memo-meta`,i.textContent=e.dernierePos?`${e.longueurKm} km • ${e.dernierePos.zone}`:`${e.longueurKm} km • ${e.nbCarrefours} carrefours`,n.append(r,i),n.onclick=()=>{S7(),w7(e)};let a=document.createElement(`button`);a.type=`button`,a.className=`memo-action${e.favori?` fav`:``}`,a.textContent=e.favori?`★`:`☆`,a.setAttribute(`aria-label`,e.favori?`Retirer des favoris`:`Ajouter aux favoris`),a.onclick=()=>{Cx.basculerFavori(e.id),h9()};let o=document.createElement(`button`);return o.type=`button`,o.className=`memo-action`,o.textContent=`×`,o.setAttribute(`aria-label`,`Oublier ${e.nom}`),o.onclick=()=>{Cx.supprimer(e.id),h9()},t.append(n,a,o),t});Y(`mondes-memo`).replaceChildren(e,...t)}else Y(`mondes-memo`).replaceChildren();Y(`carte-info`).textContent=X.estPiste?`1 station & 1 garage au paddock (à gauche et à droite après le départ).`:`~${Math.round((X.rayon*2/1e3)**2)} km² • ${X.routes.length} tronçons (${e} km) • ${X.noeuds?.length??0} carrefours • ${X.stations.length} stations • ${X.garages.length} garages • ${X.relais.length} relais. Touches M (carte), G (garage), L (livraisons).`,Y(`niveaux`).replaceChildren(...Object.keys(s8).map(e=>t(s8[e].nom,e===n,()=>{Object.assign(i5,s8[e].aides),w5()}))),Y(`niveau`).textContent=n?`Changez un réglage ci-dessous pour créer le vôtre.`:`Réglage personnalisé, gardé pour la prochaine fois.`,Y(`aides`).replaceChildren(...Object.keys(s9).map(e=>{let t=document.createElement(`label`),n=document.createElement(`input`);return n.type=`checkbox`,n.checked=i5[e],n.onchange=()=>{i5[e]=n.checked,w5(),h9()},t.append(n,s9[e]),t}),...Object.keys(l9).map(e=>{let t=l9[e],n=document.createElement(`label`),r=document.createElement(`input`),i=document.createElement(`output`),a=document.createElement(`span`);return n.className=`curseur`,r.type=`range`,r.min=String(t.min),r.max=String(t.max),r.step=String(t.pas),r.value=String(i5[e]),a.textContent=t.nom,i.textContent=t.dire(i5[e]),r.oninput=()=>{i5[e]=Number(r.value),i.textContent=t.dire(i5[e])},r.onchange=()=>{w5(),h9()},n.append(a,r,i),n})),Y(`carburant`).replaceChildren(...Object.keys(S5).map(e=>t(S5[e][0],e===C5,()=>{C5=e,Z.consoFacteur=Q.consoFacteur=S5[e][1],w5()}))),Y(`circulation`).replaceChildren(...Object.keys(b5).map(e=>t(b5[e][0],e===x5,()=>e7(e)))),Y(`styles`).replaceChildren(...Object.keys(u9).map(e=>t(u9[e],e===y5,()=>g9(e)))),Y(`route`).replaceChildren(t(`Sèche`,!fv,()=>_9(!1)),t(`Mouillée`,fv,()=>_9(!0)));let u=document.createElement(`label`),d=document.createElement(`input`),f=document.createElement(`output`),p=document.createElement(`span`);u.className=`curseur`,d.type=`range`,d.min=`0`,d.max=`1`,d.step=`0.05`,d.value=String(_x.volume),p.textContent=`Volume sonore`,f.textContent=`${Math.round(_x.volume*100)} %`,d.oninput=()=>{_x.volume=Number(d.value),f.textContent=`${Math.round(_x.volume*100)} %`},d.onchange=()=>w5(),u.append(p,d,f);let m=hx.mobile;Y(`mobile-modes`).replaceChildren(...Object.keys(d9).map(e=>t(d9[e],m.mode===e,()=>{m.mode=e,m.sauvegarder(),m.synchroniserUi(n7,i5.boiteAuto)})));let h=[];if(m.mode===`accelero`||m.mode===`auto`&&m.supportTactile){let e=document.createElement(`button`);e.type=`button`,e.textContent=m.capteurEtat===`actif`?`Recalibrer le capteur`:`Activer l'accéléromètre`,e.onclick=async()=>{let e=await m.activerCapteurs();t9(e===`ok`?`Accéléromètre calibré`:e===`refuse`?`Permission capteur refusée`:`Capteur non disponible`),h9()};let t=document.createElement(`label`),n=document.createElement(`input`),r=document.createElement(`output`),i=document.createElement(`span`);t.className=`curseur`,n.type=`range`,n.min=`18`,n.max=`50`,n.step=`1`,n.value=String(m.sensibilite),i.textContent=`Angle max inclinaison`,r.textContent=`${m.sensibilite}°`,n.oninput=()=>{m.sensibilite=Number(n.value),r.textContent=`${m.sensibilite}°`},n.onchange=()=>m.sauvegarder(),t.append(i,n,r);let a=document.createElement(`label`),o=document.createElement(`input`);o.type=`checkbox`,o.checked=m.inverser,o.onchange=()=>{m.inverser=o.checked,m.sauvegarder()},a.append(o,`Inverser l'inclinaison`),h.push(e,t,a)}Y(`mobile-options`).replaceChildren(...h,u),Y(`touches`).replaceChildren(...Object.keys(m3).flatMap(e=>{let t=document.createElement(`span`),n=document.createElement(`button`);return t.textContent=m3[e],n.type=`button`,n.textContent=hx.touches[e].map(p9).join(` ou `)||`Aucune`,n.setAttribute(`aria-label`,`Changer la touche : ${m3[e]}`),n.onclick=()=>{n.textContent=`Appuyez…`,hx.capture=t=>{hx.changer(e,t),h9()}},[t,n]}))}function g9(e){y5=e,dx.regler(e),w5()}function _9(e){pv(e),fx.mettrePluie(e)}function v9(e){n7=e,e&&(S7(),n9(!1)),Y(`menu`).hidden=!e,Y(`btn-menu`).hidden=e||hx.mobile.actif,Y(`btn-livraisons`).hidden=e||l5||c5,hx.capture=null,hx.mobile.synchroniserUi(e,i5.boiteAuto),hx.mobile.garderEcranAllume(!e),e?h9():_x.demarrer()}navigator.keyboard?.getLayoutMap?.().then(e=>{m9=e,h9()}).catch(()=>{}),Y(`rouler`).onclick=()=>{hx.mobile.mode===`accelero`&&hx.mobile.capteurEtat!==`actif`&&hx.mobile.activerCapteurs(),v9(!1),Y(`rouler`).blur()},Y(`btn-menu`).onclick=()=>v9(!0),Y(`origine`).onclick=()=>{hx.origine(),h9()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&!n7&&v9(!0)}),addEventListener(`beforeunload`,()=>S7());function y9(e){if(e===`menu`){if(l5){r9(!1);return}if(c5){a9(!1);return}if(r7){n9(!1);return}return v9(!n7)}if(e===`livraisons`)r9();else if(e===`garage`){if(c5){a9(!1);return}let e=my($.x,$.z,X.garages);!n7&&e&&e.dist<=6.5?a9(!0,e.garage):n7?a9(!0):e&&t9(`Garage le plus proche : ${e.garage.nom} (${Math.round(e.dist)} m)`,2)}else if(e===`carte`&&!n7&&!c5&&!l5)n9();else if(!(n7||r7||c5||l5)){if(e===`monter`)$.changerRapport(1);else if(e===`descendre`)$.changerRapport(-1);else if(e===`vehicule`)T7($===Z?Q:Z);else if(e===`camera`)t9(`Vue ${mx.suivante($.genre)}`);else if(e===`repartir`)$.panneSeche&&$.remplir($.capaciteReservoir*.5),v7($,!0),x7(iv($.x,$.z)?.index??0),s7=!1,t9(`Véhicule replacé et réparé`,1.4);else if(e===`pluie`)_9(!fv),t9(fv?`Route mouillée`:`Route sèche`);else if(e===`style`){let e=Object.keys(u9);g9(e[(e.indexOf(y5)+1)%e.length]),t9(u9[y5])}else e===`son`?(_x.muet=!_x.muet,t9(_x.muet?`Son coupé`:`Son rétabli`)):e===`mesures`&&(Y(`mesures`).hidden=!Y(`mesures`).hidden)}}var b9=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`,x9=new W(0xd9dde2),S9=new W(2632499),C9=new W(0xa58a5c),w9=new W(0xbccad8),T9=new W(0xffc04a),E9=performance.now(),eS=60,tS=0,nS=new H,rS=new H,iS=0,aS=Cx.dernier();aS?w7(aS,!0):C7(g2[0].graine,g2[0].id,g2[0].nom),dx.gl.setAnimationLoop(function(e){let t=(e-E9)/1e3;E9=e,eS+=(1/Math.max(t,.001)-eS)*.05;let n=Math.min(t,.05),r=hx.commandes;(function(e){let t=hx.lire(e,$===Q);if(hx.appuis().forEach(y9),n7||r7||c5||l5)return;hx.mobile.synchroniserUi(n7,i5.boiteAuto);let n=e*(performance.now()<f7?.35:1);i7+=n,a7+=n;let r=performance.now(),i=d7>0,a=0,o=X.hauteurSol;for(;a7>=b8;){$.pas(t,X.lireSol),a7-=b8;let e=$.vitesse>50?1:$.vitesse>25?2:5;if(++t7>=e){t7=0,t5.pas(e*b8,$,(e,t,n,r)=>{let i=o(n.px,n.pz)+.45,a=K((Math.max(0,r-2.6)/15.5)**1.6*1.25,.04,2),s=(e,t)=>{let i=t5.usagers.indexOf(e),o=E5[i];if(!o)return;let s=Math.sin(e.cap),c=Math.cos(e.cap),l=n.px-e.x,u=n.pz-e.z,d=l*c+u*s,f=-(l*s-u*c),p=(n.nx*c+n.nz*s)*t,m=-(n.nx*s-n.nz*c)*t;r>=32?o.pulveriser(d,f,p,m,r):o.deformer(d,f,p,m,a)};if(s(e,1),s(t,-1),r>3){let e=Math.min(18,Math.ceil(r*.9));for(let t=0;t<e;t++)vx.souffler(n.px,i,n.pz,[(Math.random()-.5)*8,1.6+Math.random()*4,(Math.random()-.5)*8],T9)}r>=32?yx.pulveriser(n.px,i,n.pz,(e.vx+t.vx)*.5,(e.vz+t.vz)*.5,r,9279139,!0):r>4.5&&yx.projeter(n.px,i,n.pz,(e.vx+t.vx)*.5,(e.vz+t.vz)*.5,r,9279139,!0);let c=Math.hypot(n.px-$.x,n.pz-$.z);c<80&&_x.choc(r*Math.max(0,1-c/80))});let t=py($,t5,X.autour,e=>{let t=o(e.px,e.pz)+.45;if(e.vn>3){let n=Math.min(26,Math.ceil(e.vn*1.1));for(let r=0;r<n;r++)vx.souffler(e.px,t,e.pz,[(Math.random()-.5)*9,1.8+Math.random()*4.2,(Math.random()-.5)*9],T9)}let n=Math.sin($.cap),r=Math.cos($.cap),i=e.px-$.x,a=e.pz-$.z,s=i*r+a*n,c=-(i*n-a*r),l=e.nx*r+e.nz*n,u=-(e.nx*n-e.nz*r),d=$===Z,f=$===Z?Z.fiche.visuel.couleur:Q.fiche.visuel.couleur,p=d3(Sx(),s,c,e.vn,d),m=o5.subirChocCargaison(e.vn);m.length>0&&t9(m[0],2);let h=$.u*n+$.v*r,g=-$.u*r+$.v*n,_=K((Math.max(0,e.vn-2.6)/15.5)**1.6*1.35,.04,2.2);if(e.vn>5&&(mx.secouer(K(e.vn/9,.15,1.8)),p.pulverise||yx.projeter(e.px,t,e.pz,h,g,e.vn,f,!d)),p.pulverise){if(d)h5.appliquerDegats(1);else{g5.pulveriser(s,c,l,u,e.vn);for(let e of p.rouesPerdues)g5.detacherRoue(e)}yx.pulveriser(e.px,t,e.pz,h,g,e.vn,f,!d);for(let n=0;n<24;n++)vx.souffler(e.px,t+.4,e.pz,[(Math.random()-.5)*8,2.5+Math.random()*5,(Math.random()-.5)*8],S9);mx.secouer(1.8),f7=performance.now()+650,t9(`Véhicule détruit (${Math.round(e.vn*3.6)} km/h)`,3.2)}else!d&&p.delta>0?(g5.deformer(s,c,l,u,_),p.aileronArrache&&(g5.casserAileron(),yx.projeterAileron($.x,$.y,$.z,h,g,f)),p.rouePerdue>=0&&(g5.detacherRoue(p.rouePerdue),yx.projeterRoue(e.px,t,e.pz,h,g)),p.moteurCasse?t9(`Moteur HS ! Station ou Repartir`,3.2):p.pareChocsAvArrache||p.pareChocsArArrache?t9(`Pare-chocs arraché !`,1.8):e.vn>15&&t9(`Gros impact ! (${Math.round(e.vn*3.6)} km/h)`,2),e.vn>15&&(f7=performance.now()+350)):d&&p.delta>0&&(h5.appliquerDegats(xx.total),e.vn>15&&(f7=performance.now()+350));if(e.usager&&e.vn>3){let n=t5.usagers.indexOf(e.usager),r=E5[n];if(r){let n=Math.sin(e.usager.cap),i=Math.cos(e.usager.cap),a=e.px-e.usager.x,o=e.pz-e.usager.z,s=a*i+o*n,c=-(a*n-o*i),l=-e.nx*i-e.nz*n,u=-(-e.nx*n+e.nz*i);e.vn>=32?(r.pulveriser(s,c,l,u,e.vn),yx.pulveriser(e.usager.x,t,e.usager.z,e.usager.vx,e.usager.vz,e.vn,r.couleur,!0)):r.deformer(s,c,l,u,_*.9)}}});t>a&&(a=t)}}tS+=(performance.now()-r-tS)*.05,a>.8&&(_x.choc(a),hx.vibrer(K(a/12,.2,1),1,i7)),$.chute&&(i||(t9(`${$.genre===`moto`?`Chute`:`Tonneau`} : ${$.raisonChute}`,2.6),s7=!1),(d7+=e)>3.2&&(v7($,!0),x7(iv($.x,$.z)?.index??0))),X.estDansEau?.($.x,$.z)&&$.y<.2&&(t9(`Plouf ! Retour sur la route`,2.2),v7($,!0),x7(0)),$.panneSeche&&!g7&&(g7=!0,t9($.electrique?`Batterie vide ! Rejoignez une borne ou appuyez sur Repartir`:`Panne sèche ! Rejoignez une station ou appuyez sur Repartir`,3.5));let s=function(e,t,n){let r=m2(e.x,e.z,t);if(!r||r.dist>5.5)return{enZone:!1,station:null,enCours:!1,litresAjoutes:0,coutAjoute:0,pleinFait:!1};let i=r.station,a=e.carburant>=e.capaciteReservoir-.05;if(a||e.vitesse>=.8||e.chute)return{enZone:!0,station:i,enCours:!1,litresAjoutes:0,coutAjoute:0,pleinFait:a};let o=e.electrique?6.5:2.2,s=e.remplir(o*n),c=e.electrique?.45:i.prixEssence??1.85;return{enZone:!0,station:i,enCours:s>0,litresAjoutes:s,coutAjoute:s*c,pleinFait:e.carburant>=e.capaciteReservoir-.05}}($,X.stations,e);if(s.enCours){if(!p7&&(p7=!0,h7=m7=0,Sx().total>.05)){let e=yy(Sx().total,$===Z?`moto`:`voiture`);e>0&&a5.credits>0&&a5.depenser(Math.min(a5.credits,e)),v7($,!1)}if(m7+=s.litresAjoutes,h7+=s.coutAjoute,g7=!1,_x.pompe(!0),s.pleinFait){h7>0&&a5.credits>0&&a5.depenser(Math.min(a5.credits,Math.round(h7)));let e=$.electrique?`kWh`:`L`;t9(`${$.electrique?`Recharge terminée`:`Plein terminé`} (${m7.toFixed(1).replace(`.`,`,`)} ${e} — ${h7.toFixed(2).replace(`.`,`,`)} €)`,3),p7=!1,_x.pompe(!1)}}else{if(p7){let e=$.electrique?`kWh`:`L`;m7>.2&&t9(`+${m7.toFixed(1).replace(`.`,`,`)} ${e} (${h7.toFixed(2).replace(`.`,`,`)} €)`,2.2),p7=!1}_x.pompe(!1)}let c=my($.x,$.z,X.garages);Y(`btn-garage`).hidden=!(c&&c.dist<=6.5&&!n7&&!r7&&!c5&&!l5),$.masseCargaison=o5.masseTotaleEnCours();let l=o5.mettreAJour($.x,$.z,$.vitesse,n);for(let e of l)if(e.type===`prise`)t9(`Colis chargé (${e.mission.poidsKg} kg) → ${e.mission.arrivee.nom}`,2.8),$.masseCargaison=o5.masseTotaleEnCours();else{a5.ajouterCredits(e.gain);let t=e.bonusRapide>0?` (dont rapide +${e.bonusRapide} €)`:``;t9(`Livré : +${e.gain.toLocaleString(`fr-FR`)} €${t}`,3.4),$.masseCargaison=o5.masseTotaleEnCours()}let u=px.suivre($,e);if(u){let e=/wheeling|stoppie/i.test(u)?90:/dérape|glisse|drift/i.test(u)?70:/burn/i.test(u)?40:50;a5.ajouterCredits(e),t9(`${u} (+${e} €)`,2)}(function(e){if(!X.estPiste){s7=!1;return}let t=iv($.x,$.z);if(s7&&(o7+=e),!t)return;let n=t.s-l7;n<-tv/2?n+=tv:n>tv/2&&(n-=tv);let r=ev[8].s,i=n>0&&(l7<r&&t.s>=r||l7>t.s&&t.s>=r);if(u7+=n,l7=t.s,i){if(s7&&u7>tv*.9){let e=!c7||o7<c7;e&&(c7=o7,a5.ajouterCredits(500)),t9(`Tour en ${b9(o7)}${e?`, meilleur tour (+500 €)`:``}`,3)}s7=!0,u7=o7=0}})(e),function(){let e=wx[wx.length-1];(!e||Math.hypot($.x-e[0],$.z-e[1])>=18)&&(wx.push([$.x,$.z]),wx.length>600&&wx.shift())}(),(Tx+=e)>=3&&(Tx=0,S7()),function(e){let t=Math.sin($.cap),n=Math.cos($.cap),r=Math.random;if($.contacts().forEach(e=>{let i=e.usage>1&&!($.chute&&$.genre===`moto`),a=e.sol.roulement>.05,o=e.sol.hauteur+.1,s=[t*$.u*.2+r()-.5,.6+r(),-n*$.u*.2+r()-.5];if($.burn&&e.arriere&&i)for(let i=0;i<4;i++)vx.souffler(e.x+(r()-.5)*.3,o,e.z+(r()-.5)*.3,[-t*r()*2.4+(r()-.5)*1.6,.5+r()*1.3,n*r()*2.4+(r()-.5)*1.6],fv?w9:x9);i&&!a?(vx.trace(e.x,e.sol.hauteur,e.z,$.cap,e.id),r()<.5&&vx.souffler(e.x,o,e.z,s,fv?w9:x9)):a&&$.vitesse>4&&r()<.4?vx.souffler(e.x,o,e.z,s,C9):fv&&$.vitesse>9&&e.arriere&&r()<.6&&vx.souffler(e.x,o,e.z,s,w9)}),$.frottement>0&&$.vitesse>4){let e=.25*Math.sign($.roulis),i=$.x+n*e,a=$.z+t*e;vx.souffler(i,X.hauteurSol(i,a)+.05,a,[r()-.5,.6,r()-.5],T9)}if($===Q&&bx.avant>.35&&r()<(bx.moteurCasse?.92:.45)){let e=$.x+t*1.45+(r()-.5)*.5,i=$.z-n*1.45+(r()-.5)*.5;vx.souffler(e,$.y+.42,i,[(r()-.5)*.7,1.4+r()*1.3,(r()-.5)*.7],bx.moteurCasse?S9:x9)}vx.avancer(e),yx.avancer(e,X.hauteurSol)}(n);let d=Math.max($.effortAv.usage,$.effortAr.usage);hx.vibrer(K((d-.9)*.6,0,.9)+$.absActif*.5,K($.tcActif*.5+($.vitesse>3&&$.contacts().some(e=>e.sol.roulement>.05)?.35:0),0,1),i7)})(n);let i=$===Z?h5:g5,a=Math.max(r.freinAvant,r.freinArriere)>.05;h5.racine.visible=$===Z,g5.racine.visible=$===Q,$===Z?h5.suivre(Z,a,mx.interieure):g5.suivre(Q,a&&Q.rapport>=0,mx.interieure),_5.mesh.visible=$===Z,v5.mesh.visible=$===Q;let o=X.hauteurSol($.x,$.z),s=Math.max(0,$.y-$.fiche.cgHauteur-o);$===Z?_5.suivre($.x,$.z,$.cap,o,s,$.penteLong,$.devers,$.roulis,fv):v5.suivre($.x,$.z,$.cap,o,s,$.penteLong,$.devers,0,fv),i.racine.updateMatrixWorld(!0),mx.suivre($,i.repereCaisse,n,X.hauteurSol),function(){let e=X.hauteurSol;t5.usagers.forEach((t,n)=>{let r=E5[n];if(!r)return;t.libre===0&&r.endommage&&r.reparer();let i=r.racine,a=Math.sin(t.cap),o=Math.cos(t.cap);if(i.visible=Math.hypot(t.x-$.x,t.z-$.z)<900,!i.visible)return;let s=(n,r)=>e(t.x+a*n+o*r,t.z-o*n+a*r),c=s(-r.av,0),l=s(-r.ar,0),u=r.ar-r.av;i.position.set(t.x,l+(c-l)*r.ar/u,t.z),i.rotation.set(Math.atan2(c-l,u),-t.cap,Math.atan2(s(0,t.dl)-s(0,-t.dl),2*t.dl)),r.freiner(t.freine),r.tourner(t.tour)})}(),nS.set($.x,$.y,$.z),rS.set(Math.sin($.cap)*$.u,0,-Math.cos($.cap)*$.u),fx.suivre(nS,mx.cam.position,rS,i7),s5.suivre(o5.actives,X.hauteurSol,i7),dx.dessiner(fx.scene,mx.cam,fv),gx.dessiner($,r.gaz,Math.max(r.freinAvant,r.freinArriere),X.estPiste?s7?`Tour ${b9(o7)}${c7?`   Meilleur ${b9(c7)}`:``}`:c7?`Meilleur ${b9(c7)}`:``:X.nom,mx.interieure,{carte:X,usagers:t5.usagers,tactileActif:hx.mobile.actif,enRavitaillement:p7,credits:a5.credits,degats:Sx(),livraisons:o5.actives,capacite:p5(),slotsUtilises:o5.emplacementsUtilises(),poidsActuel:o5.poidsReserveTotal()});let c=0,l=0;for(let e of t5.usagers){let t=Math.hypot(e.x-$.x,e.z-$.z),n=Math.max(0,1-t/45);c=Math.max(c,n*n*(.08+e.vit*.02)),e.klaxon>0&&(l=Math.max(l,n))}_x.suivre($,$.rapport<0?r.freinAvant:r.gaz,n7||r7||c5||l5,c,l),e9&&e>e9&&(Y(`message`).classList.remove(`vu`),e9=0),(iS+=n)>.1&&(iS=0,Y(`manette`).textContent=hx.manette?`Manette reconnue : ${hx.manette}${hx.manetteStandard?``:`. Ce navigateur ne connaît pas ses boutons : utilisez Chrome si les gâchettes ne répondent pas.`}`:`Aucune manette. Branchez-la puis appuyez sur un de ses boutons.`,Y(`mesures`).hidden||(Y(`mesures`).textContent=[`Images/s          ${eS.toFixed(0)}   (${dx.largeur} × ${dx.hauteur})`,`Physique          ${tS.toFixed(2)} ms par image`,`Objets, triangles ${dx.gl.info.render.calls}, ${(dx.gl.info.render.triangles/1e3).toFixed(0)} k`,`Zone              ${X.zoneEn($.x,$.z)}`,`Altitude          ${(X.altitudeBase+$.y).toFixed(0)} m`,`Dégâts            ${Math.round(Sx().total*100)} %${bx.moteurCasse&&$===Q?` (MOTEUR HS)`:``}`,`Carburant         ${$.carburant.toFixed(1)} / ${$.capaciteReservoir} ${$.electrique?`kWh`:`L`} (${$.consoInst.toFixed(1)} ${$.electrique?`kWh/100`:`L/100`})`,`Régime            ${$.tours.toFixed(0)} tr/min`,`Angle             ${($.roulis*57.3).toFixed(1)}°   tangage ${($.tangage*57.3).toFixed(1)}°`,$===Z?`Guidon            ${(Z.guidon*57.3).toFixed(2)}°   couple ${Z.coupleGuidon.toFixed(0)} N.m`:`Roues avant       ${(Q.braquage*57.3).toFixed(1)}°   glissade ${(Q.glissade*57.3).toFixed(1)}°`,`Charge av / ar    ${$.chargeAv.toFixed(0)} / ${$.chargeAr.toFixed(0)} N`,`Glissement av/ar  ${($.effortAv.usage*100).toFixed(0)} / ${($.effortAr.usage*100).toFixed(0)} %`,`Accélération      ${($.accelLong/9.81).toFixed(2)} g long, ${($.accelLat/9.81).toFixed(2)} g lat`,`Pneus av / ar     ${$.tempAv.toFixed(0)} / ${$.tempAr.toFixed(0)} °C`,`Pente, dévers     ${($.penteLong*57.3).toFixed(1)}°, ${($.devers*57.3).toFixed(1)}°`].join(`
`)))});