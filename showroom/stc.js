(()=>{var bc=0,$a=1,Mc=2;var Ka=1,Sc=2,xn=3,Pn=0,St=1,mt=2,Nn=0,fi=1,Js=2,ja=3,Qa=4,wc=5,Jn=100,Tc=101,Ec=102,Ac=103,Cc=104,Rc=200,Ic=201,Pc=202,Dc=203,Nr=204,Fr=205,Lc=206,Uc=207,Nc=208,Fc=209,Bc=210,Oc=211,zc=212,kc=213,Vc=214,io=0,so=1,ro=2,pi=3,oo=4,ao=5,lo=6,co=7,el=0,Gc=1,Hc=2,Fn=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,Jc=6,$c=7;var tl=300,xi=301,vi=302,ts=303,uo=304,$s=306,Br=1e3,Zn=1001,Wi=1002,jt=1003,Kc=1004;var Ks=1005;var cn=1006,ho=1007;var ti=1008;var fn=1009,nl=1010,il=1011,ns=1012,fo=1013,ni=1014,vn=1015,ii=1016,po=1017,mo=1018,is=1020,sl=35902,rl=35899,ol=1021,al=1022,en=1023,Xi=1026,ss=1027,ll=1028,go=1029,cl=1030,_o=1031;var xo=1033,js=33776,Qs=33777,er=33778,tr=33779,vo=35840,yo=35841,bo=35842,Mo=35843,So=36196,wo=37492,To=37496,Eo=37808,Ao=37809,Co=37810,Ro=37811,Io=37812,Po=37813,Do=37814,Lo=37815,Uo=37816,No=37817,Fo=37818,Bo=37819,Oo=37820,zo=37821,ko=36492,Vo=36494,Go=36495,Ho=36283,Wo=36284,Xo=36285,qo=36286;var As=2300,Or=2301,Lr=2302,Va=2400,Ga=2401,Ha=2402;var jc=3200,Qc=3201;var ul=0,eu=1,Bn="",Pt="srgb",mi="srgb-linear",Cs="linear",nt="srgb";var di=7680;var Wa=519,tu=512,nu=513,iu=514,hl=515,su=516,ru=517,ou=518,au=519,Xa=35044;var dl="300 es",ln=2e3,Rs=2001;var Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,Ts=Math.PI/180,qi=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function Ah(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ch(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function Rh(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function Ih(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function Ph(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Uh(i,e){return i+Math.random()*(e-i)}function Nh(i){return i*(.5-Math.random())}function Fh(i){i!==void 0&&(Ql=i);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bh(i){return i*Ts}function Oh(i){return i*qi}function zh(i){return(i&i-1)===0&&i!==0}function kh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gh(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ut={DEG2RAD:Ts,RAD2DEG:qi,generateUUID:rs,clamp:qe,euclideanModulo:fl,mapLinear:Ah,inverseLerp:Ch,lerp:Es,damp:Rh,pingpong:Ih,smoothstep:Ph,smootherstep:Dh,randInt:Lh,randFloat:Uh,randFloatSpread:Nh,seededRandom:Fh,degToRad:Bh,radToDeg:Oh,isPowerOfTwo:zh,ceilPowerOfTwo:kh,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:Gh,normalize:It,denormalize:Gi},We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==p||l!==d||u!==g){let m=1-a,f=c*p+l*d+u*g+h*_,b=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let T=Math.sqrt(w),A=Math.atan2(T,f*b);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let x=a*b;if(c=c*m+p*x,l=l*m+d*x,u=u*m+g*x,h=h*m+_*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*p,e[t+1]=c*g+u*p+l*h-a*d,e[t+2]=l*g+u*d+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),p=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"YZX":this._x=p*u*h+l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h-p*d*g;break;case"XZY":this._x=p*u*h-l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new O,ec=new Ln,Ve=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],d=n[5],g=n[8],_=s[0],m=s[3],f=s[6],b=s[1],w=s[4],x=s[7],T=s[2],A=s[5],E=s[8];return r[0]=o*_+a*b+c*T,r[3]=o*m+a*w+c*A,r[6]=o*f+a*x+c*E,r[1]=l*_+u*b+h*T,r[4]=l*m+u*w+h*A,r[7]=l*f+u*x+h*E,r[2]=p*_+d*b+g*T,r[5]=p*m+d*w+g*A,r[8]=p*f+d*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,d=l*r-o*c,g=t*h+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_a.makeScale(e,t)),this}rotate(e){return this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Ve;function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=Yi("canvas");return i.style.display="block",i}var tc={};function Zi(i){i in tc||(tc[i]=!0,console.warn(i))}function cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hh(){let i={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mi]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var $e=Hh();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ri===void 0&&(Ri=Yi("canvas")),Ri.width=e.width,Ri.height=e.height;let s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(In(t[n]/255)*255):t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wh=0,Ji=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xh=0,va=new O,Lt=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=cn,o=ti,a=en,c=fn,l=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=rs(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=tl;Lt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],d=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(d+1)/2,T=(f+1)/2,A=(u+p)/4,E=(h+_)/4,I=(g+m)/4;return w>x&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=E/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(p-u)/b,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kr=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),mr.subVectors(this.max,bs),Ii.subVectors(e.a,bs),Pi.subVectors(e.b,bs),Di.subVectors(e.c,bs),Vn.subVectors(Pi,Ii),Gn.subVectors(Di,Pi),li.subVectors(Ii,Di);let t=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-li.z,li.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,li.z,0,-li.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-li.y,li.x,0];return!ya(t,Ii,Pi,Di,mr)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,Ii,Pi,Di,mr))?!1:(gr.crossVectors(Vn,Gn),t=[gr.x,gr.y,gr.z],ya(t,Ii,Pi,Di,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tn=[new O,new O,new O,new O,new O,new O,new O,new O],rn=new O,pr=new $n,Ii=new O,Pi=new O,Di=new O,Vn=new O,Gn=new O,li=new O,bs=new O,mr=new O,gr=new O,ci=new O;function ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);let a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var qh=new $n,Ms=new O,ba=new O,Kn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(ba)),this.expandByPoint(Ms.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},En=new O,Ma=new O,_r=new O,Hn=new O,Sa=new O,xr=new O,wa=new O,Ps=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ma.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Ma);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_r),a=Hn.dot(this.direction),c=-Hn.dot(_r),l=Hn.lengthSq(),u=Math.abs(1-o*o),h,p,d,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let _=1/u;h*=_,p*=_,d=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ma).addScaledVector(_r,p),d}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,s,r){Sa.subVectors(t,e),xr.subVectors(n,e),wa.crossVectors(Sa,xr);let o=this.direction.dot(wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,e);let c=a*this.direction.dot(xr.crossVectors(Hn,xr));if(c<0)return null;let l=a*this.direction.dot(Sa.cross(Hn));if(l<0||c+l>o)return null;let u=-a*Hn.dot(wa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,p,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,p,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,h,p,d,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),o=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=p-_*l,t[9]=-a*c,t[2]=_-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*h,g=l*u,_=l*h;t[0]=p+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*h,g=l*u,_=l*h;t[0]=p-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=p*l+_,t[1]=c*h,t[5]=_*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-p*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=p-_*h}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yh,e,Zh)}lookAt(e,t,n){let s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Wn.crossVectors(n,Gt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Wn.crossVectors(n,Gt)),Wn.normalize(),vr.crossVectors(Gt,Wn),s[0]=Wn.x,s[4]=vr.x,s[8]=Gt.x,s[1]=Wn.y,s[5]=vr.y,s[9]=Gt.y,s[2]=Wn.z,s[6]=vr.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],d=n[13],g=n[2],_=n[6],m=n[10],f=n[14],b=n[3],w=n[7],x=n[11],T=n[15],A=s[0],E=s[4],I=s[8],M=s[12],v=s[1],R=s[5],L=s[9],k=s[13],N=s[2],z=s[6],F=s[10],Y=s[14],G=s[3],ee=s[7],re=s[11],ue=s[15];return r[0]=o*A+a*v+c*N+l*G,r[4]=o*E+a*R+c*z+l*ee,r[8]=o*I+a*L+c*F+l*re,r[12]=o*M+a*k+c*Y+l*ue,r[1]=u*A+h*v+p*N+d*G,r[5]=u*E+h*R+p*z+d*ee,r[9]=u*I+h*L+p*F+d*re,r[13]=u*M+h*k+p*Y+d*ue,r[2]=g*A+_*v+m*N+f*G,r[6]=g*E+_*R+m*z+f*ee,r[10]=g*I+_*L+m*F+f*re,r[14]=g*M+_*k+m*Y+f*ue,r[3]=b*A+w*v+x*N+T*G,r[7]=b*E+w*R+x*z+T*ee,r[11]=b*I+w*L+x*F+T*re,r[15]=b*M+w*k+x*Y+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],d=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*p+n*l*p+s*a*d-n*c*d)+_*(+t*c*d-t*l*p+r*o*p-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+f*(-s*a*u-t*c*h+t*a*p+s*o*h-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],d=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=h*m*l-_*p*l+_*c*d-a*m*d-h*c*f+a*p*f,w=g*p*l-u*m*l-g*c*d+o*m*d+u*c*f-o*p*f,x=u*_*l-g*h*l+g*a*d-o*_*d-u*a*f+o*h*f,T=g*h*c-u*_*c-g*a*p+o*_*p+u*a*m-o*h*m,A=t*b+n*w+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=b*E,e[1]=(_*p*r-h*m*r-_*s*d+n*m*d+h*s*f-n*p*f)*E,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*E,e[3]=(h*c*r-a*p*r-h*s*l+n*p*l+a*s*d-n*c*d)*E,e[4]=w*E,e[5]=(u*m*r-g*p*r+g*s*d-t*m*d-u*s*f+t*p*f)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*E,e[7]=(o*p*r-u*c*r+u*s*l-t*p*l-o*s*d+t*c*d)*E,e[8]=x*E,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*f-t*h*f)*E,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*f+t*a*f)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=T*E,e[13]=(u*_*s-g*h*s+g*n*p-t*_*p-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,d=r*u,g=r*h,_=o*u,m=o*h,f=a*h,b=c*l,w=c*u,x=c*h,T=n.x,A=n.y,E=n.z;return s[0]=(1-(_+f))*T,s[1]=(d+x)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(p+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+w)*E,s[9]=(m-b)*E,s[10]=(1-(p+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],on.copy(this);let l=1/r,u=1/o,h=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ln,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Rs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ln,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ln)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Rs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new O,on=new ot,Yh=new O(0,0,0),Zh=new O(1,1,1),Wn=new O,vr=new O,Gt=new O,sc=new ot,rc=new Ln,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var $i=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jh=0,oc=new O,Ui=new Ln,An=new ot,yr=new O,Ss=new O,$h=new O,Kh=new Ln,ac=new O(1,0,0),lc=new O(0,1,0),cc=new O(0,0,1),uc={type:"added"},jh={type:"removed"},Ni={type:"childadded",child:null},Ta={type:"childremoved",child:null},Et=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new un,n=new Ln,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ve}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(ac,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return oc.copy(e).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ac,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ss,yr,this.up):An.lookAt(yr,Ss,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(An),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jh),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,$h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Kh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new O(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new O,Cn=new O,Ea=new O,Rn=new O,Fi=new O,Bi=new O,hc=new O,Aa=new O,Ca=new O,Ra=new O,Ia=new st,Pa=new st,Da=new st,Yn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),Cn.subVectors(n,t),Ea.subVectors(e,t);let o=an.dot(an),a=an.dot(Cn),c=an.dot(Ea),l=Cn.dot(Cn),u=Cn.dot(Ea),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ia.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ia.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(Pa,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),Cn.subVectors(e,t),an.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),an.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fi.subVectors(s,n),Bi.subVectors(r,n),Aa.subVectors(e,n);let c=Fi.dot(Aa),l=Bi.dot(Aa);if(c<=0&&l<=0)return t.copy(n);Ca.subVectors(e,s);let u=Fi.dot(Ca),h=Bi.dot(Ca);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Fi,o);Ra.subVectors(e,r);let d=Fi.dot(Ra),g=Bi.dot(Ra);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Bi,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return hc.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(hc,a);let f=1/(m+_+p);return o=_*f,a=p*f,t.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},br={h:0,s:0,l:0};function La(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=fl(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=La(o,r,e+1/3),this.g=La(o,r,e),this.b=La(o,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return $e.workingToColorSpace(Tt.copy(this),e),Math.round(qe(Tt.r*255,0,255))*65536+Math.round(qe(Tt.g*255,0,255))*256+Math.round(qe(Tt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Pt){$e.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(br);let n=Es(Xn.h,br.h,t),s=Es(Xn.s,br.s,t),r=Es(Xn.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new Ge;Ge.NAMES=uu;var Qh=0,jn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=fi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gt=new O,Mr=new We,ed=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}};var Ds=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},td=0,$t=new ot,Ua=new Et,Oi=new O,Ht=new $n,ws=new $n,yt=new O,_t=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?Ls:Ds)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(Ht.min,ws.min),Ht.expandByPoint(yt),yt.addVectors(Ht.max,ws.max),Ht.expandByPoint(yt)):(Ht.expandByPoint(ws.min),Ht.expandByPoint(ws.max))}Ht.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yt.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(e,l),yt.add(Oi)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;let l=new O,u=new O,h=new O,p=new We,d=new We,g=new We,_=new O,m=new O;function f(I,M,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[I].add(_),a[M].add(_),a[v].add(_),c[I].add(m),c[M].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,M=b.length;I<M;++I){let v=b[I],R=v.start,L=v.count;for(let k=R,N=R+L;k<N;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new O,x=new O,T=new O,A=new O;function E(I){T.fromBufferAttribute(s,I),A.copy(T);let M=a[I];w.copy(M),w.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(A,M);let R=x.dot(c[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,R)}for(let I=0,M=b.length;I<M;++I){let v=b[I],R=v.start,L=v.count;for(let k=R,N=R+L;k<N;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let f=0;f<u;f++)p[g++]=l[d++]}return new Dt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],d=e(p,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new ot,ui=new Ps,Sr=new Kn,fc=new O,wr=new O,Tr=new O,Er=new O,Na=new O,Ar=new O,pc=new O,Cr=new O,pt=class extends Et{constructor(e=new _t,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Na.fromBufferAttribute(h,e),o?Ar.addScaledVector(Na,u):Ar.addScaledVector(Na.sub(t),u))}t.add(Ar)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(Sr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Sr,fc)===null||ui.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(dc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(dc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=w;x<T;x+=3){let A=a.getX(x),E=a.getX(x+1),I=a.getX(x+2);s=Rr(this,f,e,n,l,u,h,A,E,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let b=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);s=Rr(this,o,e,n,l,u,h,b,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=w;x<T;x+=3){let A=x,E=x+1,I=x+2;s=Rr(this,f,e,n,l,u,h,A,E,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let b=m,w=m+1,x=m+2;s=Rr(this,o,e,n,l,u,h,b,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function nd(i,e,t,n,s,r,o,a){let c;if(e.side===St?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pn,a),c===null)return null;Cr.copy(a),Cr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Cr);return l<t.near||l>t.far?null:{distance:l,point:Cr.clone(),object:i}}function Rr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,wr),i.getVertexPosition(c,Tr),i.getVertexPosition(l,Er);let u=nd(i,e,t,n,wr,Tr,Er,pc);if(u){let h=new O;Yn.getBarycoord(pc,wr,Tr,Er,h),s&&(u.uv=Yn.getInterpolatedAttribute(s,a,c,l,h,new We)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,a,c,l,h,new We)),o&&(u.normal=Yn.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new O,materialIndex:0};Yn.getNormal(wr,Tr,Er,p.normal),u.face=p,u.barycoord=h}return u}var _n=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function g(_,m,f,b,w,x,T,A,E,I,M){let v=x/E,R=T/I,L=x/2,k=T/2,N=A/2,z=E+1,F=I+1,Y=0,G=0,ee=new O;for(let re=0;re<F;re++){let ue=re*R-k;for(let pe=0;pe<z;pe++){let Ee=pe*v-L;ee[_]=Ee*b,ee[m]=ue*w,ee[f]=N,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[f]=A>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(pe/E),h.push(1-re/I),Y+=1}}for(let re=0;re<I;re++)for(let ue=0;ue<E;ue++){let pe=p+ue+z*re,Ee=p+ue+z*(re+1),Oe=p+(ue+1)+z*(re+1),ze=p+(ue+1)+z*re;c.push(pe,Ee,ze),c.push(Ee,Oe,ze),G+=6}a.addGroup(d,G,M),d+=G,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=yi(i[t]);for(let s in n)e[s]=n[s]}return e}function id(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Yo={clone:yi,merge:At},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Us=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new O,mc=new We,gc=new We,bt=class extends Us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zi=-90,ki=1,Gr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bt(zi,ki,e,t);s.layers=this.layers,this.add(s);let r=new bt(zi,ki,e,t);r.layers=this.layers,this.add(r);let o=new bt(zi,ki,e,t);o.layers=this.layers,this.add(o);let a=new bt(zi,ki,e,t);a.layers=this.layers,this.add(a);let c=new bt(zi,ki,e,t);c.layers=this.layers,this.add(c);let l=new bt(zi,ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ns=class extends Lt{constructor(e=[],t=xi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:Nn});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=cn),new Gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Kt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(od)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fa=new O,ad=new O,ld=new Ve,Ft=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fa.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ld.getNormalMatrix(e),s=this.coplanarPoint(Fa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hi=new Kn,cd=new We(.5,.5),Ir=new O,ji=class{constructor(e=new Ft,t=new Ft,n=new Ft,s=new Ft,r=new Ft,o=new Ft){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],d=r[7],g=r[8],_=r[9],m=r[10],f=r[11],b=r[12],w=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,f-g,T-b).normalize(),s[1].setComponents(l+o,d+u,f+g,T+b).normalize(),s[2].setComponents(l+a,d+h,f+_,T+w).normalize(),s[3].setComponents(l-a,d-h,f-_,T-w).normalize(),n)s[4].setComponents(c,p,m,x).normalize(),s[5].setComponents(l-c,d-p,f-m,T-x).normalize();else if(s[4].setComponents(l-c,d-p,f-m,T-x).normalize(),t===ln)s[5].setComponents(l+c,d+p,f+m,T+x).normalize();else if(t===Rs)s[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=cd.distanceTo(e.center);return hi.radius=.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends Lt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends Lt{constructor(e,t,n=ni,s,r,o,a=jt,c=jt,l,u=Xi,h=1){if(u!==Xi&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zs=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gi=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],d=[],g=0,_=[],m=n/2,f=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(p,3)),this.setAttribute("uv",new Je(d,2));function b(){let x=new O,T=new O,A=0,E=(t-e)/n;for(let I=0;I<=r;I++){let M=[],v=I/r,R=v*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,N=k*c+a,z=Math.sin(N),F=Math.cos(N);T.x=R*z,T.y=-v*n+m,T.z=R*F,h.push(T.x,T.y,T.z),x.set(z,E,F).normalize(),p.push(x.x,x.y,x.z),d.push(k,1-v),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let v=_[M][I],R=_[M+1][I],L=_[M+1][I+1],k=_[M][I+1];(e>0||M!==0)&&(u.push(v,R,k),A+=3),(t>0||M!==r-1)&&(u.push(R,L,k),A+=3)}l.addGroup(f,A,0),f+=A}function w(x){let T=g,A=new We,E=new O,I=0,M=x===!0?e:t,v=x===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*v,0),p.push(0,v,0),d.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let N=L/s*c+a,z=Math.cos(N),F=Math.sin(N);E.x=M*F,E.y=m*v,E.z=M*z,h.push(E.x,E.y,E.z),p.push(0,v,0),A.x=z*.5+.5,A.y=F*.5*v+.5,d.push(A.x,A.y),g++}for(let L=0;L<s;L++){let k=T+L,N=R+L;x===!0?u.push(N,N+1,k):u.push(N+1,N,k),I+=3}l.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new We:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new ot;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function gl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pr=new O,Ba=new gl,Oa=new gl,za=new gl,ks=class extends Wr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Pr.subVectors(s[0],s[1]).add(s[0]),l=Pr);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ba.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,_,m),Oa.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,_,m),za.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Oa.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),za.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(Ba.calc(c),Oa.calc(c),za.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var dn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,p=t/c,d=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let b=f*p-o;for(let w=0;w<l;w++){let x=w*h-r;g.push(x,-b,0),_.push(0,0,1),m.push(w/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){let w=b+l*f,x=b+l*(f+1),T=b+1+l*(f+1),A=b+1+l*f;d.push(w,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vs=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,p=new O,d=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let b=[],w=f/n,x=0;f===0&&o===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let A=T/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),m.push(A+x,1-w),b.push(l++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let w=u[f][b+1],x=u[f][b],T=u[f+1][b],A=u[f+1][b+1];(f!==0||o>0)&&d.push(w,x,A),(f!==n-1||c<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new O,h=new O,p=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Un=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xr=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qr=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yr=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Va,endingEnd:Va}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ga:r=e,a=2*t-n;break;case Ha:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ga:o=e,c=2*n-t;break;case Ha:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,b=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,w=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+b*o[l+T]+w*o[c+T]+x*o[h+T];return r}},Zr=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},Jr=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Lr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ud(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,p=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[p+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=Or;var Qn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=As;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="color";var Kr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Kr.prototype.ValueTypeName="number";var jr=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Hs=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jr(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Wt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=As;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="vector";var Ur={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},eo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hu=new eo,Qi=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi=new WeakMap,to=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ur.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Vi.get(o);h===void 0&&(h=[],Vi.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Yi("img");function c(){u(),t&&t(this);let h=Vi.get(this)||[];for(let p=0;p<h.length;p++){let d=h[p];d.onLoad&&d.onLoad(this)}Vi.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ur.remove(`image:${e}`);let p=Vi.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(h)}Vi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ur.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ws=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new to(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qs=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ka=new ot,_c=new O,xc=new O,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_c.setFromMatrixPosition(e.matrixWorld),t.position.copy(_c),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ys=class extends Us{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ya=class extends qa{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Ya}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _l="\\[\\]\\.:\\/",hd=new RegExp("["+_l+"]","g"),xl="[^"+_l+"]",dd="[^"+_l.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",xl),pd=/(WCOD+)?/.source.replace("WCOD",dd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),_d=new RegExp("^"+fd+pd+md+gd+"$"),xd=["material","materials","bones","map"],Za=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hd,"")}static parseTrackName(e){let t=_d.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Za;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z0=new Float32Array(1);var vc=new ot,Zs=class{constructor(e,t,n=0,s=1/0){this.ray=new Ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $i,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(e,t=!0,n=[]){return Ja(e,this,n,t),n.sort(yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ja(e[s],this,n,t);return n.sort(yc),n}};function yc(i,e){return i.distance-e.distance}function Ja(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ja(r[o],e,t,!0)}}function vl(i,e,t,n){let s=vd(n);switch(t){case ol:return i*e;case ll:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case al:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case xo:return i*e*4/s.components*s.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case vo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case Vo:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vd(i){switch(i){case fn:case nl:return{byteLength:1,components:1};case ns:case il:case ii:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case ni:case fo:case vn:return{byteLength:4,components:1};case sl:case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ad(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qd=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Cf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Cd,alphahash_pars_fragment:Rd,alphamap_fragment:Id,alphamap_pars_fragment:Pd,alphatest_fragment:Dd,alphatest_pars_fragment:Ld,aomap_fragment:Ud,aomap_pars_fragment:Nd,batching_pars_vertex:Fd,batching_vertex:Bd,begin_vertex:Od,beginnormal_vertex:zd,bsdfs:kd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:qd,color_fragment:Yd,color_pars_fragment:Zd,color_pars_vertex:Jd,color_vertex:$d,common:Kd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:of,envmap_fragment:af,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:bf,envmap_vertex:hf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:_f,lights_lambert_fragment:xf,lights_lambert_pars_fragment:vf,lights_pars_begin:yf,lights_toon_fragment:Mf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:Tf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Af,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:If,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Uf,map_fragment:Nf,map_pars_fragment:Ff,map_particle_fragment:Bf,map_particle_pars_fragment:Of,metalnessmap_fragment:zf,metalnessmap_pars_fragment:kf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:qf,normal_fragment_maps:Yf,normal_pars_fragment:Zf,normal_pars_vertex:Jf,normal_vertex:$f,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:hp,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:yp,tonemapping_pars_fragment:bp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Tp,uv_vertex:Ep,worldpos_vertex:Ap,background_vert:Cp,background_frag:Rp,backgroundCube_vert:Ip,backgroundCube_frag:Pp,cube_vert:Dp,cube_frag:Lp,depth_vert:Up,depth_frag:Np,distanceRGBA_vert:Fp,distanceRGBA_frag:Bp,equirect_vert:Op,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Zp,meshnormal_frag:Jp,meshphong_vert:$p,meshphong_frag:Kp,meshphysical_vert:jp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},ge={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},yn={basic:{uniforms:At([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:At([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:At([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:At([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:At([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:At([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:At([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:At([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:At([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:At([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:At([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:At([ge.common,ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:At([ge.lights,ge.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};yn.physical={uniforms:At([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Zo={r:0,b:0,g:0},bi=new un,lm=new ot;function cm(i,e,t,n,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,u,h=null,p=0,d=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function _(w){let x=!1,T=g(w);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===$s)?(u===void 0&&(u=new pt(new _n(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:yi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bi.copy(x.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(bi)),u.material.toneMapped=$e.getTransfer(T.colorSpace)!==nt,(h!==T||p!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new pt(new dn(2,2),new Mt({name:"BackgroundMaterial",uniforms:yi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(T.colorSpace)!==nt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(Zo,ml(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:_,addToRenderList:m,dispose:b}}function um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(v,R,L,k,N){let z=!1,F=h(k,L,R);r!==F&&(r=F,l(r.object)),z=d(v,k,L,N),z&&g(v,k,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(v,R,L,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,L){let k=L.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let z=N[R.id];z===void 0&&(z={},N[R.id]=z);let F=z[k];return F===void 0&&(F=p(c()),z[k]=F),F}function p(v){let R=[],L=[],k=[];for(let N=0;N<t;N++)R[N]=0,L[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:v,attributes:{},index:null}}function d(v,R,L,k){let N=r.attributes,z=R.attributes,F=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let re=N[G],ue=z[G];if(ue===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),re===void 0||re.attribute!==ue||ue&&re.data!==ue.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function g(v,R,L,k){let N={},z=R.attributes,F=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let re=z[G];re===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));let ue={};ue.attribute=re,re&&re.data&&(ue.data=re.data),N[G]=ue,F++}r.attributes=N,r.attributesNum=F,r.index=k}function _(){let v=r.newAttributes;for(let R=0,L=v.length;R<L;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let L=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;L[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),N[v]!==R&&(i.vertexAttribDivisor(v,R),N[v]=R)}function b(){let v=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==v[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function w(v,R,L,k,N,z,F){F===!0?i.vertexAttribIPointer(v,R,L,N,z):i.vertexAttribPointer(v,R,L,k,N,z)}function x(v,R,L,k){_();let N=k.attributes,z=L.getAttributes(),F=R.defaultAttributeValues;for(let Y in z){let G=z[Y];if(G.location>=0){let ee=N[Y];if(ee===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){let re=ee.normalized,ue=ee.itemSize,pe=e.get(ee);if(pe===void 0)continue;let Ee=pe.buffer,Oe=pe.type,ze=pe.bytesPerElement,Q=Oe===i.INT||Oe===i.UNSIGNED_INT||ee.gpuType===fo;if(ee.isInterleavedBufferAttribute){let ne=ee.data,fe=ne.stride,Ae=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let Me=0;Me<G.locationSize;Me++)f(G.location+Me,ne.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Me=0;Me<G.locationSize;Me++)m(G.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Me=0;Me<G.locationSize;Me++)w(G.location+Me,ue/G.locationSize,Oe,re,fe*ze,(Ae+ue/G.locationSize*Me)*ze,Q)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)f(G.location+ne,ee.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ne=0;ne<G.locationSize;ne++)w(G.location+ne,ue/G.locationSize,Oe,re,ue*ze,ue/G.locationSize*ne*ze,Q)}}else if(F!==void 0){let re=F[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(G.location,re);break;case 3:i.vertexAttrib3fv(G.location,re);break;case 4:i.vertexAttrib4fv(G.location,re);break;default:i.vertexAttrib1fv(G.location,re)}}}}b()}function T(){I();for(let v in n){let R=n[v];for(let L in R){let k=R[L];for(let N in k)u(k[N].object),delete k[N];delete R[L]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let L in R){let k=R[L];for(let N in k)u(k[N].object),delete k[N];delete R[L]}delete n[v.id]}function E(v){for(let R in n){let L=n[R];if(L[v.id]===void 0)continue;let k=L[v.id];for(let N in k)u(k[N].object),delete k[N];delete L[v.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function hm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==en&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vn&&!I)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function fm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ft,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||s;return s=p,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,w=b*4,x=f.clippingState||null;c.value=x,x=u(g,p,w,d);for(let T=0;T!==w;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=d+_*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,x=d;w!==_;++w,x+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function pm(i){let e=new WeakMap;function t(o,a){return a===ts?o.mapping=xi:a===uo&&(o.mapping=vi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ts||a===uo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var as=4,du=[.125,.215,.35,.446,.526,.582],wi=20,yl=new Ys,fu=new Ge,bl=null,Ml=0,Sl=0,wl=!1,Si=(1+Math.sqrt(5))/2,os=1/Si,pu=[new O(-Si,os,0),new O(Si,os,0),new O(-os,0,Si),new O(os,0,Si),new O(0,Si,-os),new O(0,Si,os),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],mm=new O,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mm}=r;bl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,Ml,Sl),this._renderer.xr.enabled=wl,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ii,format:en,colorSpace:mi,depthBuffer:!1},s=mu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=_m(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s,r){let c=new bt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(fu),h.toneMapping=Fn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new hn({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),m=new pt(new _n,_),f=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,f=!0):(_.color.copy(fu),f=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let T=this._cubeSize;Jo(s,x*T,w>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xi||e.mapping===vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Jo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pu[(s-r-1)%pu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);let f=[],b=0;for(let E=0;E<wi;++E){let I=E/_,M=Math.exp(-I*I/2);f.push(M),E===0?b+=M:E<m&&(b+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-n;let x=this._sizeLods[s],T=3*x*(s>w-as?s-w+as:0),A=4*(this._cubeSize-x);Jo(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(h,yl)}};function gm(i){let e=[],t=[],n=[],s=i,r=i-as+1+du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-as?c=du[o-i+as-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*d),w=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,I=A>2?0:-1,M=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];b.set(M,_*g*A),w.set(p,m*g*A);let v=[A,A,A,A,A,A];x.set(v,f*g*A)}let T=new _t;T.setAttribute("position",new Dt(b,_)),T.setAttribute("uv",new Dt(w,m)),T.setAttribute("faceIndex",new Dt(x,f)),e.push(T),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mu(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=$s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _m(i,e,t){let n=new Float32Array(wi),s=new O(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function gu(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function _u(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ts||c===uo,u=c===xi||c===vi;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ko(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Ko(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,e,t,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(h){let p=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let w=0,x=b.length;w<x;w+=3){let T=b[w+0],A=b[w+1],E=b[w+2];p.push(T,A,A,E,E,T)}}else if(g!==void 0){let b=g.array;_=g.version;for(let w=0,x=b.length/3-1;w<x;w+=3){let T=w+0,A=w+1,E=w+2;p.push(T,A,A,E,E,T)}}else return;let m=new(pl(p)?Ls:Ds)(p,1);m.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function bm(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),t.update(d,n,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,n,1)}function h(p,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=d[b]*_[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,e,t){let n=new WeakMap,s=new st;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let x=a.attributes.position.count*w,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*h),E=new Is(A,x,T,h);E.type=vn,E.needsUpdate=!0;let I=w*4;for(let v=0;v<h;v++){let R=m[v],L=f[v],k=b[v],N=x*T*4*v;for(let z=0;z<R.count;z++){let F=z*I;d===!0&&(s.fromBufferAttribute(R,z),A[N+F+0]=s.x,A[N+F+1]=s.y,A[N+F+2]=s.z,A[N+F+3]=0),g===!0&&(s.fromBufferAttribute(L,z),A[N+F+4]=s.x,A[N+F+5]=s.y,A[N+F+6]=s.z,A[N+F+7]=0),_===!0&&(s.fromBufferAttribute(k,z),A[N+F+8]=s.x,A[N+F+9]=s.y,A[N+F+10]=s.z,A[N+F+11]=k.itemSize===4?s.w:1)}}p={count:h,texture:E,size:new We(x,T)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function wm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fu=new Lt,xu=new Os(1,1),Bu=new Is,Ou=new Vr,zu=new Ns,vu=[],yu=[],bu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=yu[e];t===void 0&&(t=new Int32Array(e),yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),vt(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),vt(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),vt(t,n)}}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=hl,r=xu):r=Fu,t.setTexture2D(e||r,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ou,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zu,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bu,s)}function Wm(i){switch(i){case 5126:return Tm;case 35664:return Em;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Bm;case 36295:return Om;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function qm(i,e){let t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ym(i,e){let t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){let t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Jm(i,e){let t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $m(i,e){let t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Km(i,e){let t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jm(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function og(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fu,r[o])}function ag(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ou,r[o])}function lg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zu,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bu,r[o])}function ug(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function wu(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,s=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),o=Tl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wu(t,l===void 0?new El(a,i,e):new Al(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Cl(a),wu(t,h)),t=h}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Eu=new Ve;function mg(i){$e._getMatrix(Eu,$e.workingColorSpace,i);let e=`mat3( ${Eu.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Au(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),a)}else return r}function gg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _g(i,e){let t;switch(e){case Wc:t="Linear";break;case Xc:t="Reinhard";break;case qc:t="Cineon";break;case Yc:t="ACESFilmic";break;case Jc:t="AgX";break;case $c:t="Neutral";break;case Zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new O;function xg(){$e.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function nr(i){return i!==""}function Cu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(Mg,wg)}var Sg=new Map;function wg(i,e){let t=He[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rl(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(Tg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Cg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case vi:e="ENVMAP_TYPE_CUBE";break;case $s:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vi:e="ENVMAP_MODE_REFRACTION";break}return e}function Ig(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case el:e="ENVMAP_BLENDING_MULTIPLY";break;case Gc:e="ENVMAP_BLENDING_MIX";break;case Hc:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ag(t),l=Cg(t),u=Rg(t),h=Ig(t),p=Pg(t),d=vg(t),g=yg(r),_=s.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),f.length>0&&(f+=`
`)):(m=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),f=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?He.tonemapping_pars_fragment:"",t.toneMapping!==Fn?_g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),o=Rl(o),o=Cu(o,t),o=Ru(o,t),a=Rl(a),a=Cu(a,t),a=Ru(a,t),o=Iu(o),a=Iu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=b+m+o,x=b+f+a,T=Tu(s,s.VERTEX_SHADER,w),A=Tu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(A)||"",z=L.trim(),F=k.trim(),Y=N.trim(),G=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let re=Au(s,T,"vertex"),ue=Au(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+re+`
`+ue)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||Y==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(T),s.deleteShader(A),I=new ls(s,_),M=bg(s,_)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,dg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var Lg=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Ug(i,e,t,n,s,r,o){let a=new $i,c=new Il,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,R,L,k){let N=L.fog,z=k.geometry,F=M.isMeshStandardMaterial?L.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),G=Y&&Y.mapping===$s?Y.image.height:null,ee=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=re!==void 0?re.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let Ee,Oe,ze,Q;if(ee){let Xe=yn[ee];Ee=Xe.vertexShader,Oe=Xe.fragmentShader}else Ee=M.vertexShader,Oe=M.fragmentShader,c.update(M),ze=c.getVertexShaderID(M),Q=c.getFragmentShaderID(M);let ne=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ae=k.isInstancedMesh===!0,Me=k.isBatchedMesh===!0,ke=!!M.map,dt=!!M.matcap,P=!!Y,et=!!M.aoMap,Pe=!!M.lightMap,Ce=!!M.bumpMap,we=!!M.normalMap,de=!!M.displacementMap,ve=!!M.emissiveMap,De=!!M.metalnessMap,Ze=!!M.roughnessMap,tt=M.anisotropy>0,C=M.clearcoat>0,y=M.dispersion>0,H=M.iridescence>0,q=M.sheen>0,D=M.transmission>0,B=tt&&!!M.anisotropyMap,K=C&&!!M.clearcoatMap,X=C&&!!M.clearcoatNormalMap,ae=C&&!!M.clearcoatRoughnessMap,he=H&&!!M.iridescenceMap,$=H&&!!M.iridescenceThicknessMap,ie=q&&!!M.sheenColorMap,ye=q&&!!M.sheenRoughnessMap,be=!!M.specularMap,oe=!!M.specularColorMap,Le=!!M.specularIntensityMap,U=D&&!!M.transmissionMap,te=D&&!!M.thicknessMap,ce=!!M.gradientMap,_e=!!M.alphaMap,se=M.alphaTest>0,j=!!M.alphaHash,me=!!M.extensions,Ue=Fn;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let Ke={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Ee,fragmentShader:Oe,defines:M.defines,customVertexShaderID:ze,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Me,batchingColor:Me&&k._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&k.instanceColor!==null,instancingMorph:Ae&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mi,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:dt,envMap:P,envMapMode:P&&Y.mapping,envMapCubeUVHeight:G,aoMap:et,lightMap:Pe,bumpMap:Ce,normalMap:we,displacementMap:p&&de,emissiveMap:ve,normalMapObjectSpace:we&&M.normalMapType===eu,normalMapTangentSpace:we&&M.normalMapType===ul,metalnessMap:De,roughnessMap:Ze,anisotropy:tt,anisotropyMap:B,clearcoat:C,clearcoatMap:K,clearcoatNormalMap:X,clearcoatRoughnessMap:ae,dispersion:y,iridescence:H,iridescenceMap:he,iridescenceThicknessMap:$,sheen:q,sheenColorMap:ie,sheenRoughnessMap:ye,specularMap:be,specularColorMap:oe,specularIntensityMap:Le,transmission:D,transmissionMap:U,thicknessMap:te,gradientMap:ce,opaque:M.transparent===!1&&M.blending===fi&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:se,alphaHash:j,combine:M.combine,mapUv:ke&&_(M.map.channel),aoMapUv:et&&_(M.aoMap.channel),lightMapUv:Pe&&_(M.lightMap.channel),bumpMapUv:Ce&&_(M.bumpMap.channel),normalMapUv:we&&_(M.normalMap.channel),displacementMapUv:de&&_(M.displacementMap.channel),emissiveMapUv:ve&&_(M.emissiveMap.channel),metalnessMapUv:De&&_(M.metalnessMap.channel),roughnessMapUv:Ze&&_(M.roughnessMap.channel),anisotropyMapUv:B&&_(M.anisotropyMap.channel),clearcoatMapUv:K&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:X&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(M.sheenRoughnessMap.channel),specularMapUv:be&&_(M.specularMap.channel),specularColorMapUv:oe&&_(M.specularColorMap.channel),specularIntensityMapUv:Le&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:te&&_(M.thicknessMap.channel),alphaMapUv:_e&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||tt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(ke||_e),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===nt,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mt,flipSided:M.side===St,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:me&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&M.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)v.push(R),v.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],R;if(v){let L=yn[v];R=Yo.clone(L.uniforms)}else R=M.uniforms;return R}function T(M,v){let R;for(let L=0,k=u.length;L<k;L++){let N=u[L];if(N.cacheKey===v){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Dg(i,v,M,r),u.push(R)),R}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function E(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:I}}function Ng(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Du(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,d,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,p,d,g,_,m){let f=o(h,p,d,g,_,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(h,p,d,g,_,m){let f=o(h,p,d,g,_,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||Fg),n.length>1&&n.sort(p||Du),s.length>1&&s.sort(p||Du)}function u(){for(let h=e,p=i.length;h<p;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Bg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Lu,i.set(n,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kg=0;function Vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gg(i){let e=new Og,t=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ot,o=new ot;function a(l){let u=0,h=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,f=0,b=0,w=0,x=0,T=0,A=0,E=0;l.sort(Vg);for(let M=0,v=l.length;M<v;M++){let R=l[M],L=R.color,k=R.intensity,N=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*k,h+=L.g*k,p+=L.b*k;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],k);E++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,G=t.get(R);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=F,d++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(L).multiplyScalar(k),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let Y=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,Y.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=Y.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=z,x++}_++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(L).multiplyScalar(k),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let Y=R.shadow,G=t.get(R);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(k),F.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[f]=F,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=E,n.version=kg++)}function c(l,u){let h=0,p=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let w=l[f];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(w.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Uu(i){let e=new Gg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Uu(i),e.set(s,[a])):r>=o.length?(a=new Uu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,e,t){let n=new ji,s=new We,r=new We,o=new st,a=new Xr({depthPacking:Qc}),c=new qr,l={},u=t.maxTextureSize,h={[Pn]:St,[St]:Pn,[mt]:mt},p=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let f=this.type;this.render=function(A,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Nn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=f!==xn&&this.type===xn,N=f===xn&&this.type!==xn;for(let z=0,F=A.length;z<F;z++){let Y=A[z],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();if(s.multiply(ee),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y)),G.map===null||k===!0||N===!0){let ue=this.type!==xn?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new Qt(s.x,s.y,ue),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let re=G.getViewportCount();for(let ue=0;ue<re;ue++){let pe=G.getViewport(ue);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),L.viewport(o),G.updateMatrices(Y,ue),n=G.getFrustum(),x(E,I,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===xn&&b(G,I),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,R)};function b(A,E){let I=e.update(_);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qt(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,I,p,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,I,d,_,null)}function w(A,E,I,M){let v=null,R=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=v.uuid,k=E.uuid,N=l[L];N===void 0&&(N={},l[L]=N);let z=N[k];z===void 0&&(z=v.clone(),N[k]=z,E.addEventListener("dispose",T)),v=z}if(v.visible=E.visible,v.wireframe=E.wireframe,M===xn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=I}return v}function x(A,E,I,M,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let k=e.update(A),N=A.material;if(Array.isArray(N)){let z=k.groups;for(let F=0,Y=z.length;F<Y;F++){let G=z[F],ee=N[G.materialIndex];if(ee&&ee.visible){let re=w(A,ee,M,v);A.onBeforeShadow(i,A,E,I,k,re,G),i.renderBufferDirect(I,null,k,re,A,G),A.onAfterShadow(i,A,E,I,k,re,G)}}}else if(N.visible){let z=w(A,N,M,v);A.onBeforeShadow(i,A,E,I,k,z,null),i.renderBufferDirect(I,null,k,z,A,null),A.onAfterShadow(i,A,E,I,k,z,null)}}let L=A.children;for(let k=0,N=L.length;k<N;k++)x(L[k],E,I,M,v)}function T(A){A.target.removeEventListener("dispose",T);for(let I in l){let M=l[I],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Yg={[io]:so,[ro]:lo,[oo]:co,[pi]:ao,[so]:io,[lo]:ro,[co]:oo,[ao]:pi};function Zg(i,e){function t(){let U=!1,te=new st,ce=null,_e=new st(0,0,0,0);return{setMask:function(se){ce!==se&&!U&&(i.colorMask(se,se,se,se),ce=se)},setLocked:function(se){U=se},setClear:function(se,j,me,Ue,Ke){Ke===!0&&(se*=Ue,j*=Ue,me*=Ue),te.set(se,j,me,Ue),_e.equals(te)===!1&&(i.clearColor(se,j,me,Ue),_e.copy(te))},reset:function(){U=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,ce=null,_e=null,se=null;return{setReversed:function(j){if(te!==j){let me=e.get("EXT_clip_control");j?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),te=j;let Ue=se;se=null,this.setClear(Ue)}},getReversed:function(){return te},setTest:function(j){j?ne(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(j){ce!==j&&!U&&(i.depthMask(j),ce=j)},setFunc:function(j){if(te&&(j=Yg[j]),_e!==j){switch(j){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case pi:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=j}},setLocked:function(j){U=j},setClear:function(j){se!==j&&(te&&(j=1-j),i.clearDepth(j),se=j)},reset:function(){U=!1,ce=null,_e=null,se=null,te=!1}}}function s(){let U=!1,te=null,ce=null,_e=null,se=null,j=null,me=null,Ue=null,Ke=null;return{setTest:function(Xe){U||(Xe?ne(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Xe){te!==Xe&&!U&&(i.stencilMask(Xe),te=Xe)},setFunc:function(Xe,Ot,Ct){(ce!==Xe||_e!==Ot||se!==Ct)&&(i.stencilFunc(Xe,Ot,Ct),ce=Xe,_e=Ot,se=Ct)},setOp:function(Xe,Ot,Ct){(j!==Xe||me!==Ot||Ue!==Ct)&&(i.stencilOp(Xe,Ot,Ct),j=Xe,me=Ot,Ue=Ct)},setLocked:function(Xe){U=Xe},setClear:function(Xe){Ke!==Xe&&(i.clearStencil(Xe),Ke=Xe)},reset:function(){U=!1,te=null,ce=null,_e=null,se=null,j=null,me=null,Ue=null,Ke=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,b=null,w=null,x=null,T=null,A=null,E=new Ge(0,0,0),I=0,M=!1,v=null,R=null,L=null,k=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=Y>=2);let ee=null,re={},ue=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ee=new st().fromArray(ue),Oe=new st().fromArray(pe);function ze(U,te,ce,_e){let se=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<ce;me++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(te+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return j}let Q={};Q[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(pi),Ce(!1),we($a),ne(i.CULL_FACE),et(Nn);function ne(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function fe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ae(U,te){return h[U]!==te?(i.bindFramebuffer(U,te),h[U]=te,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Me(U,te){let ce=d,_e=!1;if(U){ce=p.get(te),ce===void 0&&(ce=[],p.set(te,ce));let se=U.textures;if(ce.length!==se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let j=0,me=se.length;j<me;j++)ce[j]=i.COLOR_ATTACHMENT0+j;ce.length=se.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function ke(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let dt={[Jn]:i.FUNC_ADD,[Tc]:i.FUNC_SUBTRACT,[Ec]:i.FUNC_REVERSE_SUBTRACT};dt[Ac]=i.MIN,dt[Cc]=i.MAX;let P={[Rc]:i.ZERO,[Ic]:i.ONE,[Pc]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Lc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Oc]:i.CONSTANT_COLOR,[zc]:i.ONE_MINUS_CONSTANT_COLOR,[kc]:i.CONSTANT_ALPHA,[Vc]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,te,ce,_e,se,j,me,Ue,Ke,Xe){if(U===Nn){_===!0&&(fe(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),U!==wc){if(U!==m||Xe!==M){if((f!==Jn||x!==Jn)&&(i.blendEquation(i.FUNC_ADD),f=Jn,x=Jn),Xe)switch(U){case fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ja:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,T=null,A=null,E.set(0,0,0),I=0,m=U,M=Xe}return}se=se||te,j=j||ce,me=me||_e,(te!==f||se!==x)&&(i.blendEquationSeparate(dt[te],dt[se]),f=te,x=se),(ce!==b||_e!==w||j!==T||me!==A)&&(i.blendFuncSeparate(P[ce],P[_e],P[j],P[me]),b=ce,w=_e,T=j,A=me),(Ue.equals(E)===!1||Ke!==I)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Ke),E.copy(Ue),I=Ke),m=U,M=!1}function Pe(U,te){U.side===mt?fe(i.CULL_FACE):ne(i.CULL_FACE);let ce=U.side===St;te&&(ce=!ce),Ce(ce),U.blending===fi&&U.transparent===!1?et(Nn):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _e=U.stencilWrite;a.setTest(_e),_e&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function we(U){U!==bc?(ne(i.CULL_FACE),U!==R&&(U===$a?i.cullFace(i.BACK):U===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),R=U}function de(U){U!==L&&(F&&i.lineWidth(U),L=U)}function ve(U,te,ce){U?(ne(i.POLYGON_OFFSET_FILL),(k!==te||N!==ce)&&(i.polygonOffset(te,ce),k=te,N=ce)):fe(i.POLYGON_OFFSET_FILL)}function De(U){U?ne(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ze(U){U===void 0&&(U=i.TEXTURE0+z-1),ee!==U&&(i.activeTexture(U),ee=U)}function tt(U,te,ce){ce===void 0&&(ee===null?ce=i.TEXTURE0+z-1:ce=ee);let _e=re[ce];_e===void 0&&(_e={type:void 0,texture:void 0},re[ce]=_e),(_e.type!==U||_e.texture!==te)&&(ee!==ce&&(i.activeTexture(ce),ee=ce),i.bindTexture(U,te||Q[U]),_e.type=U,_e.texture=te)}function C(){let U=re[ee];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(U){Ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ee.copy(U))}function ye(U){Oe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Oe.copy(U))}function be(U,te){let ce=l.get(te);ce===void 0&&(ce=new WeakMap,l.set(te,ce));let _e=ce.get(U);_e===void 0&&(_e=i.getUniformBlockIndex(te,U.name),ce.set(U,_e))}function oe(U,te){let _e=l.get(te).get(U);c.get(te)!==_e&&(i.uniformBlockBinding(te,_e,U.__bindingPointIndex),c.set(te,_e))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,re={},h={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,b=null,w=null,x=null,T=null,A=null,E=new Ge(0,0,0),I=0,M=!1,v=null,R=null,L=null,k=null,N=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:fe,bindFramebuffer:Ae,drawBuffers:Me,useProgram:ke,setBlending:et,setMaterial:Pe,setFlipSided:Ce,setCullFace:we,setLineWidth:de,setPolygonOffset:ve,setScissorTest:De,activeTexture:Ze,bindTexture:tt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:he,texImage3D:$,updateUBOMapping:be,uniformBlockBinding:oe,texStorage2D:X,texStorage3D:ae,texSubImage2D:q,texSubImage3D:D,compressedTexSubImage2D:B,compressedTexSubImage3D:K,scissor:ie,viewport:ye,reset:Le}}function Jg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return d?new OffscreenCanvas(C,y):Yi("canvas")}function _(C,y,H){let q=1,D=tt(C);if((D.width>H||D.height>H)&&(q=H/Math.max(D.width,D.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let B=Math.floor(q*D.width),K=Math.floor(q*D.height);h===void 0&&(h=g(B,K));let X=y?g(B,K):h;return X.width=B,X.height=K,X.getContext("2d").drawImage(C,0,0,B,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+B+"x"+K+")."),X}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,H,q,D=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let B=y;if(y===i.RED&&(H===i.FLOAT&&(B=i.R32F),H===i.HALF_FLOAT&&(B=i.R16F),H===i.UNSIGNED_BYTE&&(B=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(B=i.R8UI),H===i.UNSIGNED_SHORT&&(B=i.R16UI),H===i.UNSIGNED_INT&&(B=i.R32UI),H===i.BYTE&&(B=i.R8I),H===i.SHORT&&(B=i.R16I),H===i.INT&&(B=i.R32I)),y===i.RG&&(H===i.FLOAT&&(B=i.RG32F),H===i.HALF_FLOAT&&(B=i.RG16F),H===i.UNSIGNED_BYTE&&(B=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(B=i.RG8UI),H===i.UNSIGNED_SHORT&&(B=i.RG16UI),H===i.UNSIGNED_INT&&(B=i.RG32UI),H===i.BYTE&&(B=i.RG8I),H===i.SHORT&&(B=i.RG16I),H===i.INT&&(B=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(B=i.RGB8UI),H===i.UNSIGNED_SHORT&&(B=i.RGB16UI),H===i.UNSIGNED_INT&&(B=i.RGB32UI),H===i.BYTE&&(B=i.RGB8I),H===i.SHORT&&(B=i.RGB16I),H===i.INT&&(B=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),H===i.UNSIGNED_INT&&(B=i.RGBA32UI),H===i.BYTE&&(B=i.RGBA8I),H===i.SHORT&&(B=i.RGBA16I),H===i.INT&&(B=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),y===i.RGBA){let K=D?Cs:$e.getTransfer(q);H===i.FLOAT&&(B=i.RGBA32F),H===i.HALF_FLOAT&&(B=i.RGBA16F),H===i.UNSIGNED_BYTE&&(B=K===nt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function x(C,y){let H;return C?y===null||y===ni||y===is?H=i.DEPTH24_STENCIL8:y===vn?H=i.DEPTH32F_STENCIL8:y===ns&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ni||y===is?H=i.DEPTH_COMPONENT24:y===vn?H=i.DEPTH_COMPONENT32F:y===ns&&(H=i.DEPTH_COMPONENT16),H}function T(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){let y=C.target;y.removeEventListener("dispose",A),I(y),y.isVideoTexture&&u.delete(y)}function E(C){let y=C.target;y.removeEventListener("dispose",E),v(y)}function I(C){let y=n.get(C);if(y.__webglInit===void 0)return;let H=C.source,q=p.get(H);if(q){let D=q[y.__cacheKey];D.usedTimes--,D.usedTimes===0&&M(C),Object.keys(q).length===0&&p.delete(H)}n.remove(C)}function M(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let H=C.source,q=p.get(H);delete q[y.__cacheKey],o.memory.textures--}function v(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let D=0;D<y.__webglFramebuffer[q].length;D++)i.deleteFramebuffer(y.__webglFramebuffer[q][D]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=C.textures;for(let q=0,D=H.length;q<D;q++){let B=n.get(H[q]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(C)}let R=0;function L(){R=0}function k(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function N(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function z(C,y){let H=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function F(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function Y(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function G(C,y){let H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let ee={[Br]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Wi]:i.MIRRORED_REPEAT},re={[jt]:i.NEAREST,[Kc]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},ue={[tu]:i.NEVER,[au]:i.ALWAYS,[nu]:i.LESS,[hl]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function pe(C,y){if(y.type===vn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===ho||y.magFilter===Ks||y.magFilter===ti||y.minFilter===cn||y.minFilter===ho||y.minFilter===Ks||y.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,re[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,re[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==Ks&&y.minFilter!==ti||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));let q=y.source,D=p.get(q);D===void 0&&(D={},p.set(q,D));let B=N(y);if(B!==C.__cacheKey){D[B]===void 0&&(D[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),D[B].usedTimes++;let K=D[C.__cacheKey];K!==void 0&&(D[C.__cacheKey].usedTimes--,K.usedTimes===0&&M(y)),C.__cacheKey=B,C.__webglTexture=D[B].texture}return H}function Oe(C,y,H){return Math.floor(Math.floor(C/H)/y)}function ze(C,y,H,q){let B=C.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,q,y.data);else{B.sort(($,ie)=>$.start-ie.start);let K=0;for(let $=1;$<B.length;$++){let ie=B[K],ye=B[$],be=ie.start+ie.count,oe=Oe(ye.start,y.width,4),Le=Oe(ie.start,y.width,4);ye.start<=be+1&&oe===Le&&Oe(ye.start+ye.count-1,y.width,4)===oe?ie.count=Math.max(ie.count,ye.start+ye.count-ie.start):(++K,B[K]=ye)}B.length=K+1;let X=i.getParameter(i.UNPACK_ROW_LENGTH),ae=i.getParameter(i.UNPACK_SKIP_PIXELS),he=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let $=0,ie=B.length;$<ie;$++){let ye=B[$],be=Math.floor(ye.start/4),oe=Math.ceil(ye.count/4),Le=be%y.width,U=Math.floor(be/y.width),te=oe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Le,U,te,ce,H,q,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,X),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Q(C,y,H){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);let D=Ee(C,y),B=y.source;t.bindTexture(q,C.__webglTexture,i.TEXTURE0+H);let K=n.get(B);if(B.version!==K.__version||D===!0){t.activeTexture(i.TEXTURE0+H);let X=$e.getPrimaries($e.workingColorSpace),ae=y.colorSpace===Bn?null:$e.getPrimaries(y.colorSpace),he=y.colorSpace===Bn||X===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let $=_(y.image,!1,s.maxTextureSize);$=Ze(y,$);let ie=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),be=w(y.internalFormat,ie,ye,y.colorSpace,y.isVideoTexture);pe(q,y);let oe,Le=y.mipmaps,U=y.isVideoTexture!==!0,te=K.__version===void 0||D===!0,ce=B.dataReady,_e=T(y,$);if(y.isDepthTexture)be=x(y.format===ss,y.type),te&&(U?t.texStorage2D(i.TEXTURE_2D,1,be,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,be,$.width,$.height,0,ie,ye,null));else if(y.isDataTexture)if(Le.length>0){U&&te&&t.texStorage2D(i.TEXTURE_2D,_e,be,Le[0].width,Le[0].height);for(let se=0,j=Le.length;se<j;se++)oe=Le[se],U?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,oe.width,oe.height,ie,ye,oe.data):t.texImage2D(i.TEXTURE_2D,se,be,oe.width,oe.height,0,ie,ye,oe.data);y.generateMipmaps=!1}else U?(te&&t.texStorage2D(i.TEXTURE_2D,_e,be,$.width,$.height),ce&&ze(y,$,ie,ye)):t.texImage2D(i.TEXTURE_2D,0,be,$.width,$.height,0,ie,ye,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,Le[0].width,Le[0].height,$.depth);for(let se=0,j=Le.length;se<j;se++)if(oe=Le[se],y.format!==en)if(ie!==null)if(U){if(ce)if(y.layerUpdates.size>0){let me=vl(oe.width,oe.height,y.format,y.type);for(let Ue of y.layerUpdates){let Ke=oe.data.subarray(Ue*me/oe.data.BYTES_PER_ELEMENT,(Ue+1)*me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ue,oe.width,oe.height,1,ie,Ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,oe.width,oe.height,$.depth,ie,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,be,oe.width,oe.height,$.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,oe.width,oe.height,$.depth,ie,ye,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,be,oe.width,oe.height,$.depth,0,ie,ye,oe.data)}else{U&&te&&t.texStorage2D(i.TEXTURE_2D,_e,be,Le[0].width,Le[0].height);for(let se=0,j=Le.length;se<j;se++)oe=Le[se],y.format!==en?ie!==null?U?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,oe.width,oe.height,ie,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,be,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,oe.width,oe.height,ie,ye,oe.data):t.texImage2D(i.TEXTURE_2D,se,be,oe.width,oe.height,0,ie,ye,oe.data)}else if(y.isDataArrayTexture)if(U){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,$.width,$.height,$.depth),ce)if(y.layerUpdates.size>0){let se=vl($.width,$.height,y.format,y.type);for(let j of y.layerUpdates){let me=$.data.subarray(j*se/$.data.BYTES_PER_ELEMENT,(j+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,$.width,$.height,1,ie,ye,me)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ie,ye,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,$.width,$.height,$.depth,0,ie,ye,$.data);else if(y.isData3DTexture)U?(te&&t.texStorage3D(i.TEXTURE_3D,_e,be,$.width,$.height,$.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ie,ye,$.data)):t.texImage3D(i.TEXTURE_3D,0,be,$.width,$.height,$.depth,0,ie,ye,$.data);else if(y.isFramebufferTexture){if(te)if(U)t.texStorage2D(i.TEXTURE_2D,_e,be,$.width,$.height);else{let se=$.width,j=$.height;for(let me=0;me<_e;me++)t.texImage2D(i.TEXTURE_2D,me,be,se,j,0,ie,ye,null),se>>=1,j>>=1}}else if(Le.length>0){if(U&&te){let se=tt(Le[0]);t.texStorage2D(i.TEXTURE_2D,_e,be,se.width,se.height)}for(let se=0,j=Le.length;se<j;se++)oe=Le[se],U?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ie,ye,oe):t.texImage2D(i.TEXTURE_2D,se,be,ie,ye,oe);y.generateMipmaps=!1}else if(U){if(te){let se=tt($);t.texStorage2D(i.TEXTURE_2D,_e,be,se.width,se.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,ye,$)}else t.texImage2D(i.TEXTURE_2D,0,be,ie,ye,$);m(y)&&f(q),K.__version=B.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ne(C,y,H){if(y.image.length!==6)return;let q=Ee(C,y),D=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let B=n.get(D);if(D.version!==B.__version||q===!0){t.activeTexture(i.TEXTURE0+H);let K=$e.getPrimaries($e.workingColorSpace),X=y.colorSpace===Bn?null:$e.getPrimaries(y.colorSpace),ae=y.colorSpace===Bn||K===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let he=y.isCompressedTexture||y.image[0].isCompressedTexture,$=y.image[0]&&y.image[0].isDataTexture,ie=[];for(let j=0;j<6;j++)!he&&!$?ie[j]=_(y.image[j],!0,s.maxCubemapSize):ie[j]=$?y.image[j].image:y.image[j],ie[j]=Ze(y,ie[j]);let ye=ie[0],be=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),Le=w(y.internalFormat,be,oe,y.colorSpace),U=y.isVideoTexture!==!0,te=B.__version===void 0||q===!0,ce=D.dataReady,_e=T(y,ye);pe(i.TEXTURE_CUBE_MAP,y);let se;if(he){U&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Le,ye.width,ye.height);for(let j=0;j<6;j++){se=ie[j].mipmaps;for(let me=0;me<se.length;me++){let Ue=se[me];y.format!==en?be!==null?U?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,Ue.width,Ue.height,be,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,Le,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,Ue.width,Ue.height,be,oe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,Le,Ue.width,Ue.height,0,be,oe,Ue.data)}}}else{if(se=y.mipmaps,U&&te){se.length>0&&_e++;let j=tt(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Le,j.width,j.height)}for(let j=0;j<6;j++)if($){U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ie[j].width,ie[j].height,be,oe,ie[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,ie[j].width,ie[j].height,0,be,oe,ie[j].data);for(let me=0;me<se.length;me++){let Ke=se[me].image[j].image;U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,Ke.width,Ke.height,be,oe,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,Le,Ke.width,Ke.height,0,be,oe,Ke.data)}}else{U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be,oe,ie[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,be,oe,ie[j]);for(let me=0;me<se.length;me++){let Ue=se[me];U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,be,oe,Ue.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,Le,be,oe,Ue.image[j])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),B.__version=D.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function fe(C,y,H,q,D,B){let K=r.convert(H.format,H.colorSpace),X=r.convert(H.type),ae=w(H.internalFormat,K,X,H.colorSpace),he=n.get(y),$=n.get(H);if($.__renderTarget=y,!he.__hasExternalTextures){let ie=Math.max(1,y.width>>B),ye=Math.max(1,y.height>>B);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,B,ae,ie,ye,y.depth,0,K,X,null):t.texImage2D(D,B,ae,ie,ye,0,K,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ve(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,D,$.__webglTexture,0,de(y)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,D,$.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(C,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let q=y.depthTexture,D=q&&q.isDepthTexture?q.type:null,B=x(y.stencilBuffer,D),K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=de(y);ve(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,B,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,B,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,B,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,C)}else{let q=y.textures;for(let D=0;D<q.length;D++){let B=q[D],K=r.convert(B.format,B.colorSpace),X=r.convert(B.type),ae=w(B.internalFormat,K,X,B.colorSpace),he=de(y);H&&ve(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ae,y.width,y.height):ve(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);let D=q.__webglTexture,B=de(y);if(y.depthTexture.format===Xi)ve(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(y.depthTexture.format===ss)ve(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function ke(C){let y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let D=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",D)};q.addEventListener("dispose",D),y.__depthDisposeCallback=D}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let q=C.texture.mipmaps;q&&q.length>0?Me(y.__webglFramebuffer[0],C):Me(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),Ae(y.__webglDepthbuffer[q],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ae(y.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,y,H){let q=n.get(C);y!==void 0&&fe(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ke(C)}function P(C){let y=C.texture,H=n.get(C),q=n.get(y);C.addEventListener("dispose",E);let D=C.textures,B=C.isWebGLCubeRenderTarget===!0,K=D.length>1;if(K||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),B){H.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[X]=[];for(let ae=0;ae<y.mipmaps.length;ae++)H.__webglFramebuffer[X][ae]=i.createFramebuffer()}else H.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)H.__webglFramebuffer[X]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(K)for(let X=0,ae=D.length;X<ae;X++){let he=n.get(D[X]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let X=0;X<D.length;X++){let ae=D[X];H.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[X]);let he=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),ie=w(ae.internalFormat,he,$,ae.colorSpace,C.isXRRenderTarget===!0),ye=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,H.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),pe(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps&&y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)fe(H.__webglFramebuffer[X][ae],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae);else fe(H.__webglFramebuffer[X],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let X=0,ae=D.length;X<ae;X++){let he=D[X],$=n.get(he),ie=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),pe(ie,he),fe(H.__webglFramebuffer,C,he,i.COLOR_ATTACHMENT0+X,ie,0),m(he)&&f(ie)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,q.__webglTexture),pe(X,y),y.mipmaps&&y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)fe(H.__webglFramebuffer[ae],C,y,i.COLOR_ATTACHMENT0,X,ae);else fe(H.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,X,0);m(y)&&f(X),t.unbindTexture()}C.depthBuffer&&ke(C)}function et(C){let y=C.textures;for(let H=0,q=y.length;H<q;H++){let D=y[H];if(m(D)){let B=b(C),K=n.get(D).__webglTexture;t.bindTexture(B,K),f(B),t.unbindTexture()}}}let Pe=[],Ce=[];function we(C){if(C.samples>0){if(ve(C)===!1){let y=C.textures,H=C.width,q=C.height,D=i.COLOR_BUFFER_BIT,B=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(C),X=y.length>1;if(X)for(let he=0;he<y.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer);let ae=C.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let he=0;he<y.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let $=n.get(y[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,D,i.NEAREST),c===!0&&(Pe.length=0,Ce.length=0,Pe.push(i.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pe.push(B),Ce.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let he=0;he<y.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let $=n.get(y[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function ve(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(C){let y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ze(C,y){let H=C.colorSpace,q=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==mi&&H!==Bn&&($e.getTransfer(H)===nt?(q!==en||D!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=dt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve}function $g(i,e){function t(n,s=Bn){let r,o=$e.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===ol)return i.ALPHA;if(n===al)return i.RGB;if(n===en)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===go)return i.RED_INTEGER;if(n===cl)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===js||n===Qs||n===er||n===tr)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===yo||n===bo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Do||n===Lo||n===Uo||n===No||n===Fo||n===Bo||n===Oo||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Vo||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Dl,f={},b=t.getContextAttributes(),w=null,x=null,T=[],A=[],E=new We,I=null,M=new bt;M.viewport=new st;let v=new bt;v.viewport=new st;let R=[M,v],L=new no,k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=T[Q];return ne===void 0&&(ne=new Ki,T[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=T[Q];return ne===void 0&&(ne=new Ki,T[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=T[Q];return ne===void 0&&(ne=new Ki,T[Q]=ne),ne.getHandSpace()};function z(Q){let ne=A.indexOf(Q.inputSource);if(ne===-1)return;let fe=T[ne];fe!==void 0&&(fe.update(Q.inputSource,Q.frame,l||o),fe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<T.length;Q++){let ne=A[Q];ne!==null&&(A[Q]=null,T[Q].disconnect(ne))}k=null,N=null,m.reset();for(let Q in f)delete f[Q];e.setRenderTarget(w),d=null,p=null,h=null,s=null,x=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ae=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?ss:Xi,Ae=b.stencil?is:ni);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(ke),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Qt(p.textureWidth,p.textureHeight,{format:en,type:fn,depthTexture:new Os(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Qt(d.framebufferWidth,d.framebufferHeight,{format:en,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Q){for(let ne=0;ne<Q.removed.length;ne++){let fe=Q.removed[ne],Ae=A.indexOf(fe);Ae>=0&&(A[Ae]=null,T[Ae].disconnect(fe))}for(let ne=0;ne<Q.added.length;ne++){let fe=Q.added[ne],Ae=A.indexOf(fe);if(Ae===-1){for(let ke=0;ke<T.length;ke++)if(ke>=A.length){A.push(fe),Ae=ke;break}else if(A[ke]===null){A[ke]=fe,Ae=ke;break}if(Ae===-1)break}let Me=T[Ae];Me&&Me.connect(fe)}}let G=new O,ee=new O;function re(Q,ne,fe){G.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(fe.matrixWorld);let Ae=G.distanceTo(ee),Me=ne.projectionMatrix.elements,ke=fe.projectionMatrix.elements,dt=Me[14]/(Me[10]-1),P=Me[14]/(Me[10]+1),et=(Me[9]+1)/Me[5],Pe=(Me[9]-1)/Me[5],Ce=(Me[8]-1)/Me[0],we=(ke[8]+1)/ke[0],de=dt*Ce,ve=dt*we,De=Ae/(-Ce+we),Ze=De*-Ce;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ze),Q.translateZ(De),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Me[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let tt=dt+De,C=P+De,y=de-Ze,H=ve+(Ae-Ze),q=et*P/C*tt,D=Pe*P/C*tt;Q.projectionMatrix.makePerspective(y,H,q,D,tt,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ne=Q.near,fe=Q.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),L.near=v.near=M.near=ne,L.far=v.far=M.far=fe,(k!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,N=L.far),L.layers.mask=Q.layers.mask|6,M.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Ae=Q.parent,Me=L.cameras;ue(L,Ae);for(let ke=0;ke<Me.length;ke++)ue(Me[ke],Ae);Me.length===2?re(L,M,v):L.projectionMatrix.copy(M.projectionMatrix),pe(Q,L,Ae)};function pe(Q,ne,fe){fe===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(fe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=qi*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(Q){c=Q,p!==null&&(p.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return f[Q]};let Ee=null;function Oe(Q,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ae=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,Ae=!0);for(let P=0;P<fe.length;P++){let et=fe[P],Pe=null;if(d!==null)Pe=d.getViewport(et);else{let we=h.getViewSubImage(p,et);Pe=we.viewport,P===0&&(e.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(x))}let Ce=R[P];Ce===void 0&&(Ce=new bt,Ce.layers.enable(P),Ce.viewport=new st,R[P]=Ce),Ce.matrix.fromArray(et.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(et.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),P===0&&(L.matrix.copy(Ce.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ae===!0&&L.cameras.push(Ce)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let P=h.getDepthInformation(fe[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<fe.length;P++){let et=fe[P].camera;if(et){let Pe=f[et];Pe||(Pe=new zs,f[et]=Pe);let Ce=h.getCameraImage(et);Pe.sourceTexture=Ce}}}}for(let fe=0;fe<T.length;fe++){let Ae=A[fe],Me=T[fe];Ae!==null&&Me!==void 0&&Me.update(Ae,ne,l||o)}Ee&&Ee(Q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ze=new Nu;ze.setAnimationLoop(Oe),this.setAnimationLoop=function(Q){Ee=Q},this.dispose=function(){}}},Mi=new un,Qg=new ot;function e0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ml(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,b,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===St&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===St&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),w=b.envMap,x=b.envMapRotation;w&&(m.envMap.value=w,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Mi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===St&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){let x=w.program;n.uniformBlockBinding(b,x)}function l(b,w){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(b,T);let A=e.render.frame;r[b.id]!==A&&(p(b),r[b.id]=A)}function u(b){let w=h();b.__bindingPointIndex=w;let x=i.createBuffer(),T=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let w=s[b.id],x=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,E=x.length;A<E;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,v=I.length;M<v;M++){let R=I[M];if(d(R,A,M,T)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],N=0;for(let z=0;z<k.length;z++){let F=k[z],Y=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+N,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,x,T){let A=b.value,E=w+"_"+x;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{let I=T[E];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[E]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(b){let w=b.uniforms,x=0,T=16;for(let E=0,I=w.length;E<I;E++){let M=Array.isArray(w[E])?w[E]:[w[E]];for(let v=0,R=M.length;v<R;v++){let L=M[v],k=Array.isArray(L.value)?L.value:[L.value];for(let N=0,z=k.length;N<z;N++){let F=k[N],Y=_(F),G=x%T,ee=G%Y.boundary,re=G+ee;x+=ee,re!==0&&T-re<Y.storage&&(x+=T-re),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=Y.storage}}}let A=x%T;return A>0&&(x+=T-A),b.__size=x,b.__cache={},this}function _(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var jo=class{constructor(e={}){let{canvas:t=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Pt;let A=0,E=0,I=null,M=-1,v=null,R=new st,L=new st,k=null,N=new Ge(0),z=0,F=t.width,Y=t.height,G=1,ee=null,re=null,ue=new st(0,0,F,Y),pe=new st(0,0,F,Y),Ee=!1,Oe=new ji,ze=!1,Q=!1,ne=new ot,fe=new O,Ae=new st,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function dt(){return I===null?G:1}let P=n;function et(S,V){return t.getContext(S,V)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",se,!1),P===null){let V="webgl2";if(P=et(V,S),P===null)throw et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Pe,Ce,we,de,ve,De,Ze,tt,C,y,H,q,D,B,K,X,ae,he,$,ie,ye,be,oe,Le;function U(){Pe=new vm(P),Pe.init(),be=new $g(P,Pe),Ce=new dm(P,Pe,e,be),we=new Zg(P,Pe),Ce.reversedDepthBuffer&&p&&we.buffers.depth.setReversed(!0),de=new Mm(P),ve=new Ng,De=new Jg(P,Pe,we,ve,Ce,be,de),Ze=new pm(x),tt=new xm(x),C=new Ad(P),oe=new um(P,C),y=new ym(P,C,de,oe),H=new wm(P,y,C,de),$=new Sm(P,Ce,De),X=new fm(ve),q=new Ug(x,Ze,tt,Pe,Ce,oe,X),D=new e0(x,ve),B=new Bg,K=new Hg(Pe),he=new cm(x,Ze,tt,we,H,d,c),ae=new qg(x,H,Ce),Le=new t0(P,de,Ce,we),ie=new hm(P,Pe,de),ye=new bm(P,Pe,de),de.programs=q.programs,x.capabilities=Ce,x.extensions=Pe,x.properties=ve,x.renderLists=B,x.shadowMap=ae,x.state=we,x.info=de}U();let te=new Ll(x,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(F,Y,!1))},this.getSize=function(S){return S.set(F,Y)},this.setSize=function(S,V,Z=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,Y=V,t.width=Math.floor(S*G),t.height=Math.floor(V*G),Z===!0&&(t.style.width=S+"px",t.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(F*G,Y*G).floor()},this.setDrawingBufferSize=function(S,V,Z){F=S,Y=V,G=Z,t.width=Math.floor(S*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,V,Z,J){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,V,Z,J),we.viewport(R.copy(ue).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(pe)},this.setScissor=function(S,V,Z,J){S.isVector4?pe.set(S.x,S.y,S.z,S.w):pe.set(S,V,Z,J),we.scissor(L.copy(pe).multiplyScalar(G).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(S){we.setScissorTest(Ee=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(S=!0,V=!0,Z=!0){let J=0;if(S){let W=!1;if(I!==null){let le=I.texture.format;W=le===xo||le===_o||le===go}if(W){let le=I.texture.type,xe=le===fn||le===ni||le===ns||le===is||le===po||le===mo,Te=he.getClearColor(),Se=he.getClearAlpha(),Ne=Te.r,Be=Te.g,Re=Te.b;xe?(g[0]=Ne,g[1]=Be,g[2]=Re,g[3]=Se,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ne,_[1]=Be,_[2]=Re,_[3]=Se,P.clearBufferiv(P.COLOR,0,_))}else J|=P.COLOR_BUFFER_BIT}V&&(J|=P.DEPTH_BUFFER_BIT),Z&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",se,!1),he.dispose(),B.dispose(),K.dispose(),ve.dispose(),Ze.dispose(),tt.dispose(),H.dispose(),oe.dispose(),Le.dispose(),q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ct),te.removeEventListener("sessionend",kn),zt.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=de.autoReset,V=ae.enabled,Z=ae.autoUpdate,J=ae.needsUpdate,W=ae.type;U(),de.autoReset=S,ae.enabled=V,ae.autoUpdate=Z,ae.needsUpdate=J,ae.type=W}function se(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){let V=S.target;V.removeEventListener("dispose",j),me(V)}function me(S){Ue(S),ve.remove(S)}function Ue(S){let V=ve.get(S).programs;V!==void 0&&(V.forEach(function(Z){q.releaseProgram(Z)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,Z,J,W,le){V===null&&(V=Me);let xe=W.isMesh&&W.matrixWorld.determinant()<0,Te=bh(S,V,Z,J,W);we.setMaterial(J,xe);let Se=Z.index,Ne=1;if(J.wireframe===!0){if(Se=y.getWireframeAttribute(Z),Se===void 0)return;Ne=2}let Be=Z.drawRange,Re=Z.attributes.position,Ye=Be.start*Ne,it=(Be.start+Be.count)*Ne;le!==null&&(Ye=Math.max(Ye,le.start*Ne),it=Math.min(it,(le.start+le.count)*Ne)),Se!==null?(Ye=Math.max(Ye,0),it=Math.min(it,Se.count)):Re!=null&&(Ye=Math.max(Ye,0),it=Math.min(it,Re.count));let ft=it-Ye;if(ft<0||ft===1/0)return;oe.setup(W,J,Te,Z,Se);let lt,rt=ie;if(Se!==null&&(lt=C.get(Se),rt=ye,rt.setIndex(lt)),W.isMesh)J.wireframe===!0?(we.setLineWidth(J.wireframeLinewidth*dt()),rt.setMode(P.LINES)):rt.setMode(P.TRIANGLES);else if(W.isLine){let Ie=J.linewidth;Ie===void 0&&(Ie=1),we.setLineWidth(Ie*dt()),W.isLineSegments?rt.setMode(P.LINES):W.isLineLoop?rt.setMode(P.LINE_LOOP):rt.setMode(P.LINE_STRIP)}else W.isPoints?rt.setMode(P.POINTS):W.isSprite&&rt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ie=W._multiDrawStarts,ut=W._multiDrawCounts,je=W._multiDrawCount,kt=Se?C.get(Se).bytesPerElement:1,Ci=ve.get(J).currentProgram.getUniforms();for(let Vt=0;Vt<je;Vt++)Ci.setValue(P,"_gl_DrawID",Vt),rt.render(Ie[Vt]/kt,ut[Vt])}else if(W.isInstancedMesh)rt.renderInstances(Ye,ft,W.count);else if(Z.isInstancedBufferGeometry){let Ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ut=Math.min(Z.instanceCount,Ie);rt.renderInstances(Ye,ft,ut)}else rt.render(Ye,ft)};function Ke(S,V,Z){S.transparent===!0&&S.side===mt&&S.forceSinglePass===!1?(S.side=St,S.needsUpdate=!0,fr(S,V,Z),S.side=Pn,S.needsUpdate=!0,fr(S,V,Z),S.side=mt):fr(S,V,Z)}this.compile=function(S,V,Z=null){Z===null&&(Z=S),f=K.get(Z),f.init(V),w.push(f),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),S!==Z&&S.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let J=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){let Te=le[xe];Ke(Te,Z,W),J.add(Te)}else Ke(le,Z,W),J.add(le)}),f=w.pop(),J},this.compileAsync=function(S,V,Z=null){let J=this.compile(S,V,Z);return new Promise(W=>{function le(){if(J.forEach(function(xe){ve.get(xe).currentProgram.isReady()&&J.delete(xe)}),J.size===0){W(S);return}setTimeout(le,10)}Pe.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Xe=null;function Ot(S){Xe&&Xe(S)}function Ct(){zt.stop()}function kn(){zt.start()}let zt=new Nu;zt.setAnimationLoop(Ot),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(S){Xe=S,te.setAnimationLoop(S),S===null?zt.stop():zt.start()},te.addEventListener("sessionstart",Ct),te.addEventListener("sessionend",kn),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,V,I),f=K.get(S,w.length),f.init(V),w.push(f),ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Oe.setFromProjectionMatrix(ne,ln,V.reversedDepth),Q=this.localClippingEnabled,ze=X.init(this.clippingPlanes,Q),m=B.get(S,b.length),m.init(),b.push(m),te.enabled===!0&&te.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&Ai(le,V,-1/0,x.sortObjects)}Ai(S,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,re),ke=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ke&&he.addToRenderList(m,S),this.info.render.frame++,ze===!0&&X.beginShadows();let Z=f.state.shadowsArray;ae.render(Z,S,V),ze===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(f.setupLights(),V.isArrayCamera){let le=V.cameras;if(W.length>0)for(let xe=0,Te=le.length;xe<Te;xe++){let Se=le[xe];vs(J,W,S,Se)}ke&&he.render(S);for(let xe=0,Te=le.length;xe<Te;xe++){let Se=le[xe];xs(m,S,Se,Se.viewport)}}else W.length>0&&vs(J,W,S,V),ke&&he.render(S),xs(m,S,V);I!==null&&E===0&&(De.updateMultisampleRenderTarget(I),De.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(x,S,V),oe.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],ze===!0&&X.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ai(S,V,Z,J){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Oe.intersectsSprite(S)){J&&Ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let xe=H.update(S),Te=S.material;Te.visible&&m.push(S,xe,Te,Z,Ae.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Oe.intersectsObject(S))){let xe=H.update(S),Te=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ae.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ae.copy(xe.boundingSphere.center)),Ae.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Te)){let Se=xe.groups;for(let Ne=0,Be=Se.length;Ne<Be;Ne++){let Re=Se[Ne],Ye=Te[Re.materialIndex];Ye&&Ye.visible&&m.push(S,xe,Ye,Z,Ae.z,Re)}}else Te.visible&&m.push(S,xe,Te,Z,Ae.z,null)}}let le=S.children;for(let xe=0,Te=le.length;xe<Te;xe++)Ai(le[xe],V,Z,J)}function xs(S,V,Z,J){let W=S.opaque,le=S.transmissive,xe=S.transparent;f.setupLightsView(Z),ze===!0&&X.setGlobalState(x.clippingPlanes,Z),J&&we.viewport(R.copy(J)),W.length>0&&dr(W,V,Z),le.length>0&&dr(le,V,Z),xe.length>0&&dr(xe,V,Z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function vs(S,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Qt(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?ii:fn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let le=f.state.transmissionRenderTarget[J.id],xe=J.viewport||R;le.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let Te=x.getRenderTarget(),Se=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();x.setRenderTarget(le),x.getClearColor(N),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),ke&&he.render(Z);let Be=x.toneMapping;x.toneMapping=Fn;let Re=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),ze===!0&&X.setGlobalState(x.clippingPlanes,J),dr(S,Z,J),De.updateMultisampleRenderTarget(le),De.updateRenderTargetMipmap(le),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let it=0,ft=V.length;it<ft;it++){let lt=V[it],rt=lt.object,Ie=lt.geometry,ut=lt.material,je=lt.group;if(ut.side===mt&&rt.layers.test(J.layers)){let kt=ut.side;ut.side=St,ut.needsUpdate=!0,$l(rt,Z,J,Ie,ut,je),ut.side=kt,ut.needsUpdate=!0,Ye=!0}}Ye===!0&&(De.updateMultisampleRenderTarget(le),De.updateRenderTargetMipmap(le))}x.setRenderTarget(Te,Se,Ne),x.setClearColor(N,z),Re!==void 0&&(J.viewport=Re),x.toneMapping=Be}function dr(S,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,le=S.length;W<le;W++){let xe=S[W],Te=xe.object,Se=xe.geometry,Ne=xe.group,Be=xe.material;Be.allowOverride===!0&&J!==null&&(Be=J),Te.layers.test(Z.layers)&&$l(Te,V,Z,Se,Be,Ne)}}function $l(S,V,Z,J,W,le){S.onBeforeRender(x,V,Z,J,W,le),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(x,V,Z,J,S,le),W.transparent===!0&&W.side===mt&&W.forceSinglePass===!1?(W.side=St,W.needsUpdate=!0,x.renderBufferDirect(Z,V,J,W,S,le),W.side=Pn,W.needsUpdate=!0,x.renderBufferDirect(Z,V,J,W,S,le),W.side=mt):x.renderBufferDirect(Z,V,J,W,S,le),S.onAfterRender(x,V,Z,J,W,le)}function fr(S,V,Z){V.isScene!==!0&&(V=Me);let J=ve.get(S),W=f.state.lights,le=f.state.shadowsArray,xe=W.state.version,Te=q.getParameters(S,W.state,le,V,Z),Se=q.getProgramCacheKey(Te),Ne=J.programs;J.environment=S.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(S.isMeshStandardMaterial?tt:Ze).get(S.envMap||J.environment),J.envMapRotation=J.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",j),Ne=new Map,J.programs=Ne);let Be=Ne.get(Se);if(Be!==void 0){if(J.currentProgram===Be&&J.lightsStateVersion===xe)return jl(S,Te),Be}else Te.uniforms=q.getUniforms(S),S.onBeforeCompile(Te,x),Be=q.acquireProgram(Te,Se),Ne.set(Se,Be),J.uniforms=Te.uniforms;let Re=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=X.uniform),jl(S,Te),J.needsLights=Sh(S),J.lightsStateVersion=xe,J.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.lightProbe.value=W.state.probe,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.directionalShadowMap.value=W.state.directionalShadowMap,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotShadowMap.value=W.state.spotShadowMap,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMap.value=W.state.pointShadowMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Be,J.uniformsList=null,Be}function Kl(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=ls.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function jl(S,V){let Z=ve.get(S);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function bh(S,V,Z,J,W){V.isScene!==!0&&(V=Me),De.resetTextureUnits();let le=V.fog,xe=J.isMeshStandardMaterial?V.environment:null,Te=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:mi,Se=(J.isMeshStandardMaterial?tt:Ze).get(J.envMap||xe),Ne=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Be=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Re=!!Z.morphAttributes.position,Ye=!!Z.morphAttributes.normal,it=!!Z.morphAttributes.color,ft=Fn;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ft=x.toneMapping);let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rt=lt!==void 0?lt.length:0,Ie=ve.get(J),ut=f.state.lights;if(ze===!0&&(Q===!0||S!==v)){let Rt=S===v&&J.id===M;X.setState(J,S,Rt)}let je=!1;J.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==ut.state.version||Ie.outputColorSpace!==Te||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Se||J.fog===!0&&Ie.fog!==le||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==X.numPlanes||Ie.numIntersection!==X.numIntersection)||Ie.vertexAlphas!==Ne||Ie.vertexTangents!==Be||Ie.morphTargets!==Re||Ie.morphNormals!==Ye||Ie.morphColors!==it||Ie.toneMapping!==ft||Ie.morphTargetsCount!==rt)&&(je=!0):(je=!0,Ie.__version=J.version);let kt=Ie.currentProgram;je===!0&&(kt=fr(J,V,W));let Ci=!1,Vt=!1,ys=!1,ht=kt.getUniforms(),Zt=Ie.uniforms;if(we.useProgram(kt.program)&&(Ci=!0,Vt=!0,ys=!0),J.id!==M&&(M=J.id,Vt=!0),Ci||v!==S){we.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ht.setValue(P,"projectionMatrix",S.projectionMatrix),ht.setValue(P,"viewMatrix",S.matrixWorldInverse);let Nt=ht.map.cameraPosition;Nt!==void 0&&Nt.setValue(P,fe.setFromMatrixPosition(S.matrixWorld)),Ce.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ht.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Vt=!0,ys=!0)}if(W.isSkinnedMesh){ht.setOptional(P,W,"bindMatrix"),ht.setOptional(P,W,"bindMatrixInverse");let Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ht.setValue(P,"boneTexture",Rt.boneTexture,De))}W.isBatchedMesh&&(ht.setOptional(P,W,"batchingTexture"),ht.setValue(P,"batchingTexture",W._matricesTexture,De),ht.setOptional(P,W,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",W._indirectTexture,De),ht.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",W._colorsTexture,De));let Jt=Z.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&$.update(W,Z,kt),(Vt||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,ht.setValue(P,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Zt.envMap.value=Se,Zt.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Zt.envMapIntensity.value=V.environmentIntensity),Vt&&(ht.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&Mh(Zt,ys),le&&J.fog===!0&&D.refreshFogUniforms(Zt,le),D.refreshMaterialUniforms(Zt,J,G,Y,f.state.transmissionRenderTarget[S.id]),ls.upload(P,Kl(Ie),Zt,De)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ls.upload(P,Kl(Ie),Zt,De),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ht.setValue(P,"center",W.center),ht.setValue(P,"modelViewMatrix",W.modelViewMatrix),ht.setValue(P,"normalMatrix",W.normalMatrix),ht.setValue(P,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Rt=J.uniformsGroups;for(let Nt=0,ma=Rt.length;Nt<ma;Nt++){let ai=Rt[Nt];Le.update(ai,kt),Le.bind(ai,kt)}}return kt}function Mh(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function Sh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,V,Z){let J=ve.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=V,ve.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,V){let Z=ve.get(S);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let wh=P.createFramebuffer();this.setRenderTarget=function(S,V=0,Z=0){I=S,A=V,E=Z;let J=!0,W=null,le=!1,xe=!1;if(S){let Se=ve.get(S);if(Se.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(Se.__webglFramebuffer===void 0)De.setupRenderTarget(S);else if(Se.__hasExternalTextures)De.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Re=S.depthTexture;if(Se.__boundDepthTexture!==Re){if(Re!==null&&ve.has(Re)&&(S.width!==Re.image.width||S.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(xe=!0);let Be=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?W=Be[V][Z]:W=Be[V],le=!0):S.samples>0&&De.useMultisampledRTT(S)===!1?W=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?W=Be[Z]:W=Be,R.copy(S.viewport),L.copy(S.scissor),k=S.scissorTest}else R.copy(ue).multiplyScalar(G).floor(),L.copy(pe).multiplyScalar(G).floor(),k=Ee;if(Z!==0&&(W=wh),we.bindFramebuffer(P.FRAMEBUFFER,W)&&J&&we.drawBuffers(S,W),we.viewport(R),we.scissor(L),we.setScissorTest(k),le){let Se=ve.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Z)}else if(xe){let Se=V;for(let Ne=0;Ne<S.textures.length;Ne++){let Be=ve.get(S.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,Z,Se)}}else if(S!==null&&Z!==0){let Se=ve.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(S,V,Z,J,W,le,xe,Te=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){we.bindFramebuffer(P.FRAMEBUFFER,Se);try{let Ne=S.textures[Te],Be=Ne.format,Re=Ne.type;if(!Ce.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-J&&Z>=0&&Z<=S.height-W&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(V,Z,J,W,be.convert(Be),be.convert(Re),le))}finally{let Ne=I!==null?ve.get(I).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,V,Z,J,W,le,xe,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(V>=0&&V<=S.width-J&&Z>=0&&Z<=S.height-W){we.bindFramebuffer(P.FRAMEBUFFER,Se);let Ne=S.textures[Te],Be=Ne.format,Re=Ne.type;if(!Ce.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(V,Z,J,W,be.convert(Be),be.convert(Re),0);let it=I!==null?ve.get(I).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,it);let ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cu(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Ye),P.deleteSync(ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,V=null,Z=0){let J=Math.pow(2,-Z),W=Math.floor(S.image.width*J),le=Math.floor(S.image.height*J),xe=V!==null?V.x:0,Te=V!==null?V.y:0;De.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,xe,Te,W,le),we.unbindTexture()};let Th=P.createFramebuffer(),Eh=P.createFramebuffer();this.copyTextureToTexture=function(S,V,Z=null,J=null,W=0,le=null){le===null&&(W!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=W,W=0):le=0);let xe,Te,Se,Ne,Be,Re,Ye,it,ft,lt=S.isCompressedTexture?S.mipmaps[le]:S.image;if(Z!==null)xe=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,Be=Z.min.y,Re=Z.isBox3?Z.min.z:0;else{let Jt=Math.pow(2,-W);xe=Math.floor(lt.width*Jt),Te=Math.floor(lt.height*Jt),S.isDataArrayTexture?Se=lt.depth:S.isData3DTexture?Se=Math.floor(lt.depth*Jt):Se=1,Ne=0,Be=0,Re=0}J!==null?(Ye=J.x,it=J.y,ft=J.z):(Ye=0,it=0,ft=0);let rt=be.convert(V.format),Ie=be.convert(V.type),ut;V.isData3DTexture?(De.setTexture3D(V,0),ut=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(De.setTexture2DArray(V,0),ut=P.TEXTURE_2D_ARRAY):(De.setTexture2D(V,0),ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let je=P.getParameter(P.UNPACK_ROW_LENGTH),kt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ci=P.getParameter(P.UNPACK_SKIP_PIXELS),Vt=P.getParameter(P.UNPACK_SKIP_ROWS),ys=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Re);let ht=S.isDataArrayTexture||S.isData3DTexture,Zt=V.isDataArrayTexture||V.isData3DTexture;if(S.isDepthTexture){let Jt=ve.get(S),Rt=ve.get(V),Nt=ve.get(Jt.__renderTarget),ma=ve.get(Rt.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,Nt.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let ai=0;ai<Se;ai++)ht&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,W,Re+ai),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(V).__webglTexture,le,ft+ai)),P.blitFramebuffer(Ne,Be,xe,Te,Ye,it,xe,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||ve.has(S)){let Jt=ve.get(S),Rt=ve.get(V);we.bindFramebuffer(P.READ_FRAMEBUFFER,Th),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,Eh);for(let Nt=0;Nt<Se;Nt++)ht?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,W,Re+Nt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,W),Zt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,le,ft+Nt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,le),W!==0?P.blitFramebuffer(Ne,Be,xe,Te,Ye,it,xe,Te,P.COLOR_BUFFER_BIT,P.NEAREST):Zt?P.copyTexSubImage3D(ut,le,Ye,it,ft+Nt,Ne,Be,xe,Te):P.copyTexSubImage2D(ut,le,Ye,it,Ne,Be,xe,Te);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zt?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(ut,le,Ye,it,ft,xe,Te,Se,rt,Ie,lt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(ut,le,Ye,it,ft,xe,Te,Se,rt,lt.data):P.texSubImage3D(ut,le,Ye,it,ft,xe,Te,Se,rt,Ie,lt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,Ye,it,xe,Te,rt,Ie,lt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,Ye,it,lt.width,lt.height,rt,lt.data):P.texSubImage2D(P.TEXTURE_2D,le,Ye,it,xe,Te,rt,Ie,lt);P.pixelStorei(P.UNPACK_ROW_LENGTH,je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,kt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ci),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ys),le===0&&V.generateMipmaps&&P.generateMipmap(ut),we.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&De.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?De.setTextureCube(S,0):S.isData3DTexture?De.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?De.setTexture2DArray(S,0):De.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){A=0,E=0,I=null,we.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var ku=["ciudad.webp","plaza.webp","puerto.webp","avenida.webp","rotulo.webp","unidades.webp","conectores.webp","complementos.webp","portada-auto-targus.webp","portada-auto-blanco.webp","portada-ultra-32.webp","portada-ultra-64.webp","portada-glide-32.webp","portada-chromatic-celeste.webp","portada-chromatic-gris.webp","mochilas.webp","audio1.webp","audio2.webp","piedra.webp","mouse-color.webp","mouse-negro.webp","teclados.webp"],ir="mouse-logitech-m317c-golden-garden";function Vu(i){return i.id==="mouse-logitech-m317c-golden-garden"?"Mouse inal\xE1mbrico con sensor \xF3ptico. Edici\xF3n limitada de la Design Collection. Mide 95 \xD7 55 \xD7 38 mm y pesa 84 g con la bater\xEDa.":i.description}var us={"mouse-logitech-m317c-chirpy-bird":[0,150,28,476,599],"mouse-logitech-m240-bluetooth":[0,777,29,1100,598],"mouse-logitech-m317c-floral":[0,147,656,478,1228],"mouse-logitech-m317c-golden-garden":[0,774,657,1104,1228],"mouse-targus-mini":[1,247,19,619,692],"mouse-targus-w839":[1,868,52,1294,687],"mouse-logitech-m170-negro":[1,1525,43,1949,697],"mini-teclado-plegable":[2,170,15,1084,271],"teclado-plegable-ergo":[2,173,290,1079,557],"teclado-logitech-k250-inalambrico-negro":[2,161,582,1093,891],"teclado-logitech-k270-espanol-negro":[2,82,916,1171,1241]},sr={"skullcandy-method-active":[1,0],"skullcandy-jib-bluetooth":[1,1],"skullcandy-jib-active-ipx4":[1,2],"skullcandy-riff-blanco":[0,0],"skullcandy-riff-gray-miami":[0,1],"auricular-inalambrico-traductor-idiomas-m113":[0,2],"auricular-inalambrico-traductor-idiomas-yyk-q65":[0,3]};var ea={"memoria-sandisk-ultra-32gb-clase-10":[5,65,170,1035,840,"SanDisk","Ultra 32 GB"],"memoria-sandisk-ultra-64gb-clase-10":[6,105,282,1094,967,"SanDisk","Ultra 64 GB"],"pendrive-sandisk-cruzer-glide-3-0-32gb":[7,35,60,1192,922,"SanDisk","Glide 32 GB"],"cargador-de-auto-targus-dual":[3,1,1,390,306,"Targus","Doble USB-A"],"cargador-de-auto-blanco":[4,1,1,675,686,"Auto","USB-A"],"pendrive-lexar-s80-128gb":[0,112,116,331,785,"Lexar","S80","128 GB"],"pendrive-lexar-s60-64gb":[0,549,108,783,785,"Lexar","S60","64 GB"],"pendrive-sandisk-cruzer-blade-64gb":[0,982,122,1228,783,"SanDisk","Cruzer Blade","64 GB"],"pendrive-lexar-v40-64gb":[0,1431,118,1672,785,"Lexar","V40","64 GB"],"cable-belkin-usd-to-microusb":[1,75,28,349,394,"belkin","Micro USB"],"cable-de-datos-carga-usb-a-to-type-c-oculus":[1,485,32,761,395,"Oculus","USB-A  /  USB-C"],"cable-hdmi-1-8-metros-ob80":[1,898,28,1189,396,"OB80","HDMI   \xB7   1,8 m"],"cable-hdmi-3-0-metros-ob80":[1,898,28,1189,396,"OB80","HDMI   \xB7   3 m"],"cable-hdmi-3-0-metros-ob90":[1,72,450,353,812,"OB90","HDMI   \xB7   3 m"],"cable-hdmi-1-8-metros-ob360":[1,481,438,765,809,"OB360","HDMI   \xB7   1,8 m"],"cable-hdmi-3-0-metros-ob360":[1,481,438,765,809,"OB360","HDMI   \xB7   3 m"],"Cable carga-datos USB to Type C":[1,901,447,1186,814,"USB-C","Datos y carga"],"cable-datos-carga-soporte":[1,77,865,359,1234,"USB-C","Con soporte"],"cable-carga-con-luz":[1,484,858,766,1232,"USB-C","Con luz"],"estuche-multicable":[1,858,867,1222,1237,"Multicable","Estuche"],"alpinestar-remera-linea-combo-tee-talle-m":[2,49,52,395,381],"gopro-bolsa-de-soportes-diversos":[2,444,61,807,383],"gopro-carcasa-para-muneca":[2,877,64,1216,366],"gopro-soportes-removibles":[2,44,517,398,731],"soporte-tv":[2,443,473,810,779],"soporte-celular-moto-bici-wa1":[2,881,458,1211,797],"aspiradora-solpadora-aire-portatil-hogar-auto":[2,42,869,390,1200],"smartwatch-inteligente-h59":[2,443,937,809,1119],"smartwatch-tank-m1":[2,886,864,1197,1221]};var Gu={"mochila-targus-intellect-15-6-16l":{tile:0,width:1254,height:1254,left:147,right:491,top:47,bottom:584,rows:[[271,327],[192,455],[172,472],[162,480],[156,485],[152,488],[150,489],[149,490],[149,491],[148,491],[148,491],[148,491],[147,491],[147,491],[147,491],[147,490],[147,490],[147,490],[147,489],[147,489],[148,488],[148,488],[148,487],[149,486],[149,486],[150,485],[151,484],[152,483],[153,482],[155,480],[157,478],[160,476],[163,473],[167,469],[171,465],[177,459],[185,452],[195,442],[208,430],[229,408],[294,341]]},"mochila-targus-intellect-essential-15-6":{tile:0,width:1254,height:1254,left:775,right:1099,top:28,bottom:580,rows:[[848,980],[801,1073],[788,1086],[782,1092],[779,1096],[777,1098],[776,1099],[775,1099],[775,1099],[776,1099],[776,1099],[777,1098],[777,1098],[778,1097],[778,1097],[778,1096],[778,1096],[779,1097],[778,1097],[779,1096],[779,1096],[779,1095],[780,1095],[780,1095],[781,1094],[781,1093],[782,1093],[783,1092],[784,1090],[787,1088],[791,1084],[797,1078],[807,1068],[822,1052],[827,1045],[826,1045],[827,1045],[866,985],[897,978],[908,968],[934,943]]},"mochila-targus-intellect-essential-carga-superior":{tile:0,width:1254,height:1254,left:138,right:500,top:663,bottom:1222,rows:[[285,363],[171,469],[155,484],[147,491],[143,495],[140,498],[139,499],[139,500],[139,500],[139,500],[139,500],[140,499],[140,499],[142,498],[143,497],[144,496],[146,493],[146,492],[147,490],[148,489],[150,488],[151,486],[152,485],[153,483],[155,482],[156,480],[157,479],[159,477],[160,476],[161,474],[163,471],[165,469],[167,466],[170,463],[174,459],[179,454],[186,446],[196,435],[210,422],[232,402],[311,331]]},"mochila-targus-intellect-advanced-15-6":{tile:0,width:1254,height:1254,left:745,right:1135,top:655,bottom:1222,rows:[[831,1001],[765,1108],[757,1123],[752,1128],[749,1131],[747,1133],[746,1134],[745,1135],[745,1135],[746,1135],[747,1134],[749,1132],[751,1130],[753,1127],[757,1123],[760,1122],[764,1119],[765,1118],[765,1118],[765,1117],[762,1117],[762,1116],[762,1115],[760,1114],[759,1113],[761,1112],[767,1111],[766,1110],[770,1109],[771,1107],[772,1106],[770,1104],[774,1101],[782,1097],[789,1092],[800,1081],[828,1060],[837,1043],[900,980],[913,967],[934,945]]},"mochila-targus-intellect-advanced-nuevomodelo":{tile:1,width:1254,height:1254,left:134,right:519,top:28,bottom:575,rows:[[233,369],[169,487],[160,495],[154,500],[150,505],[146,508],[143,512],[141,514],[139,515],[138,516],[136,518],[135,518],[134,519],[134,519],[134,518],[135,517],[137,515],[141,512],[144,508],[148,503],[149,503],[150,502],[151,501],[152,500],[154,499],[156,497],[158,496],[160,494],[163,491],[167,488],[171,484],[176,480],[169,474],[177,468],[189,461],[206,451],[219,438],[243,413],[261,392],[277,376],[305,348]]},"mochila-targus-sport-15-6":{tile:1,width:1254,height:1254,left:755,right:1127,top:20,bottom:574,rows:[[841,1044],[781,1100],[782,1098],[772,1108],[766,1114],[762,1118],[759,1121],[757,1123],[756,1125],[755,1126],[755,1126],[755,1126],[755,1126],[757,1124],[759,1122],[763,1118],[768,1111],[771,1108],[772,1107],[772,1106],[772,1106],[772,1105],[773,1104],[773,1103],[774,1102],[775,1101],[777,1099],[779,1097],[782,1094],[786,1091],[789,1088],[794,1083],[800,1078],[809,1071],[814,1066],[817,1063],[823,1056],[853,1024],[867,1010],[886,990],[931,947]]},"mochila-targus-ascend-16":{tile:1,width:1254,height:1254,left:117,right:531,top:659,bottom:1219,rows:[[330,361],[147,498],[138,508],[131,516],[126,521],[122,524],[120,525],[119,527],[118,529],[117,530],[117,531],[117,531],[117,531],[118,530],[120,529],[122,528],[124,525],[127,522],[130,518],[131,514],[134,512],[135,509],[136,508],[137,506],[138,505],[139,504],[140,502],[141,501],[143,500],[145,499],[147,497],[151,494],[154,491],[159,487],[164,482],[172,476],[183,467],[197,455],[219,436],[261,401],[321,344]]},"mochila-targus-geolite-essential-15-16":{tile:1,width:1254,height:1254,left:740,right:1136,top:650,bottom:1217,rows:[[782,1093],[759,1119],[753,1125],[749,1129],[747,1131],[745,1132],[744,1133],[743,1134],[742,1135],[741,1135],[740,1136],[741,1136],[741,1136],[741,1136],[742,1136],[742,1135],[742,1135],[743,1135],[742,1134],[743,1134],[743,1133],[743,1133],[744,1132],[744,1132],[745,1131],[745,1130],[746,1129],[747,1127],[749,1125],[751,1122],[753,1118],[757,1113],[762,1108],[767,1102],[775,1094],[787,1084],[804,1068],[837,1041],[876,1004],[895,987],[933,949]]},"mochila-targus-geolite-advanced-ecosmart-16":{tile:2,width:1254,height:1254,left:117,right:524,top:25,bottom:583,rows:[[188,436],[154,489],[146,498],[139,505],[133,511],[128,515],[124,519],[121,521],[119,522],[118,523],[117,524],[118,524],[119,524],[121,522],[123,517],[129,512],[130,511],[130,511],[131,511],[132,510],[133,509],[134,508],[136,507],[137,505],[139,504],[140,502],[142,500],[145,498],[147,496],[150,493],[153,489],[157,485],[162,480],[169,473],[178,464],[189,454],[204,438],[230,413],[244,400],[264,379],[310,332]]},"mochila-targus-city-16-negro":{tile:2,width:1254,height:1254,left:740,right:1119,top:23,bottom:584,rows:[[857,994],[794,1079],[783,1092],[770,1098],[762,1104],[756,1108],[752,1111],[748,1113],[745,1115],[743,1117],[741,1118],[741,1119],[741,1119],[741,1119],[743,1119],[745,1118],[751,1116],[754,1115],[758,1114],[759,1114],[759,1113],[760,1111],[761,1110],[762,1109],[763,1107],[765,1105],[768,1102],[771,1099],[775,1095],[779,1092],[784,1087],[790,1082],[796,1076],[803,1069],[812,1061],[824,1049],[843,1033],[855,1021],[864,1012],[882,995],[923,954]]},"mochila-targus-classic-negra-16":{tile:2,width:1254,height:1254,left:111,right:539,top:653,bottom:1239,rows:[[202,272],[165,491],[149,505],[137,518],[129,523],[123,527],[119,530],[115,533],[113,536],[112,538],[111,538],[111,539],[112,538],[114,536],[118,532],[124,525],[129,520],[136,515],[136,514],[137,513],[138,512],[138,511],[139,510],[140,509],[140,508],[141,507],[142,506],[144,504],[145,503],[147,500],[150,498],[153,494],[157,489],[162,483],[170,476],[179,466],[191,455],[209,436],[243,402],[315,331],[320,326]]},"mochila-targus-terra-ecosmart-15-16":{tile:2,width:1254,height:1254,left:735,right:1136,top:657,bottom:1239,rows:[[825,1052],[788,1086],[781,1094],[775,1100],[771,1104],[766,1109],[762,1113],[758,1116],[755,1119],[752,1122],[749,1125],[746,1127],[743,1130],[747,1126],[747,1126],[747,1126],[746,1126],[747,1126],[737,1136],[737,1135],[739,1133],[756,1118],[758,1117],[756,1118],[758,1116],[759,1117],[758,1117],[764,1111],[767,1108],[770,1105],[773,1102],[777,1098],[782,1094],[787,1090],[796,1082],[802,1075],[799,1078],[796,1080],[794,1083],[792,1085],[835,1044]]},"mochila-targus-avila-15-16":{tile:3,width:1254,height:1254,left:129,right:502,top:44,bottom:606,rows:[[332,377],[153,478],[138,493],[134,497],[132,499],[130,501],[130,501],[129,502],[129,501],[130,501],[130,500],[131,500],[132,499],[132,499],[133,498],[134,497],[135,496],[136,495],[137,494],[138,493],[139,492],[139,491],[140,490],[141,489],[142,488],[144,487],[145,489],[147,489],[149,483],[152,480],[155,477],[160,472],[166,467],[174,460],[185,450],[202,435],[227,410],[252,384],[263,374],[278,359],[311,328]]},"funda-targus-intellect-pocket-negra-16":{tile:3,width:1254,height:1254,left:670,right:1210,top:183,bottom:562,rows:[[719,1165],[694,1189],[684,1199],[679,1204],[676,1207],[674,1209],[673,1209],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1209],[672,1209],[672,1209],[671,1209],[671,1209],[671,1209],[671,1209],[671,1209],[670,1209],[670,1209],[670,1209],[671,1208],[671,1208],[671,1208],[671,1208],[671,1208],[672,1208],[672,1206],[672,1206],[672,1206],[673,1206],[675,1205],[678,1204],[682,1201],[677,1197],[690,1190],[705,1177],[719,1145]]},"funda-targus-puffer-negra":{tile:3,width:1254,height:1254,left:34,right:589,top:773,bottom:1141,rows:[[72,541],[50,574],[42,581],[38,586],[36,588],[35,588],[34,589],[34,589],[34,589],[34,589],[35,589],[35,589],[35,589],[35,589],[35,589],[35,588],[35,589],[35,588],[35,589],[35,589],[35,588],[35,589],[35,588],[35,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,587],[36,587],[37,586],[37,586],[38,585],[39,584],[42,582],[46,578],[54,570],[68,557],[142,472]]},"funda-targus-puffer-azul":{tile:3,width:1254,height:1254,left:663,right:1217,top:773,bottom:1141,rows:[[702,1176],[679,1202],[671,1209],[667,1214],[664,1215],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1215],[665,1215],[666,1215],[668,1213],[671,1211],[676,1207],[684,1201],[697,1188],[766,1121]]}};var Hu={"funda-targus-chromatic-15-16-celeste":["portada-chromatic-celeste",1024,1024,161,56,863,698],"funda-targus-chromatic-15-16-gris":["portada-chromatic-gris",1024,1024,161,56,863,698],"memoria-sandisk-ultra-32gb-clase-10":["portada-ultra-32",1100,1100,49,133,1051,875],"memoria-sandisk-ultra-64gb-clase-10":["portada-ultra-64",1200,1200,89,245,1110,1004],"pendrive-sandisk-cruzer-glide-3-0-32gb":["portada-glide-32",1200,1200,32,46,1188,936],"cargador-de-auto-targus-dual":["portada-auto-targus",391,307,1,1,390,306],"cargador-de-auto-blanco":["portada-auto-blanco",676,687,1,1,675,686],"pendrive-lexar-s60-64gb":["portada-lexar-s60",370,407,139,55,279,329],"aspiradora-solpadora-aire-portatil-hogar-auto":["portada-aspiradora",1050,700,42,5,1008,695],"smartwatch-inteligente-h59":["portada-h59",1050,700,68,54,982,664]},i0=[["mouse-color",1254,1254],["mouse-negro",2172,724],["teclados",1254,1254],["unidades",1774,887],["conectores",1254,1254],["complementos",1254,1254]];function s0(i){if(Hu[i])return Hu[i];let e=Gu[i];if(e){let{tile:c,left:l,right:u,top:h,bottom:p,width:d,height:g}=e,_=c%2*d,m=Math.floor(c/2)*g;return["mochilas",d*2,g*2,_+l-7,m+h-7,_+u+8,m+p+8]}if(sr[i]){let[c,l]=sr[i],u=c?3:2,h=c?724:627,p=l%u*h,d=Math.floor(l/u)*h;return[c?"audio2":"audio1",h*u,c?h:h*2,p+3,d+3,p+h-3,d+h-3]}let t=us[i]||ea[i];if(!t)throw Error("Falta portada para "+i);let[n,s,r,o,a]=t;return[...i0[n+(us[i]?0:3)],s,r,o,a]}var r0=i=>i+(i==="portada-lexar-s60"?".png":".webp");function ta(i,e=""){let[t,n,s,r,o,a,c]=s0(i.id),l=a-r,u=c-o,h="url("+e+r0(t)+") "+100*r/(n-l)+"% "+100*o/(s-u)+"% / "+100*n/l+"% "+100*s/u+"% no-repeat";return'<span class="portada" aria-hidden="true"><i style="width:min(100cqw,'+100*l/u+"cqh);aspect-ratio:"+l+"/"+u+";background:"+h+'"></i></span>'}async function Nl(i,e){if(location.origin!=="https://santelmocomputacion.com.ar"||!["order","payment","status","stock","quote"].includes(i))throw Error("Entorno no habilitado.");let n=await fetch("/sistemaGestion/api/checkout/"+i,{method:"POST",headers:{"Content-Type":"application/json"},mode:"same-origin",redirect:"error",credentials:"omit",cache:"no-store",body:JSON.stringify(e),signal:AbortSignal.timeout(22e3)}),s=await n.json();if(!n.ok)throw Object.assign(Error("No se pudo completar la operaci\xF3n."),{status:n.status,code:s?.code,quote:s?.quote,notice:s?.error});return s}var Xu=i=>Number.isSafeInteger(i?.centavos)&&i.centavos>0&&Number.isSafeInteger(i.fecha)&&i.fecha>0,si=null,Fl=!1,o0=new Intl.NumberFormat("es-AR",{maximumFractionDigits:0}),a0=new Intl.NumberFormat("es-AR",{minimumFractionDigits:2,maximumFractionDigits:2});function l0(i){return"$ "+(i%100?a0:o0).format(i/100)}function Wu(i,e){let n=Math.round(i*100)*e;return!Number.isSafeInteger(n)||n<=0?null:Math.round(n/100)}function c0(i,e){if(!e?.precios)return null;let t=e.precios[i.id];return Number.isSafeInteger(t)&&t>0?Wu(t/100,e.centavos):null}var na=i=>c0(i,si);function mn(i){let e=na(i);return e?l0(e):"Consultar"}var Bl=i=>'<span class="'+(mn(i).includes(",")?"con-centavos":"")+'" data-sku="'+encodeURIComponent(i.id)+'" data-usd="'+i.usd+'">'+mn(i)+"</span>",Ol=async()=>{};function zl(){return si?Fl?"Precios en pesos \xB7 Cotizaci\xF3n de Gesti\xF3n":"Precios en pesos \xB7 \xDAltimo valor guardado el "+new Date(si.fecha).toLocaleString("es-AR",{dateStyle:"short",timeStyle:"short"}):"Cotizaci\xF3n no disponible"}function qu(i=()=>{}){let e=!1,t=0;function n(r){if(r){for(let o of document.querySelectorAll("[data-usd]"))o.textContent=mn({id:decodeURIComponent(o.dataset.sku||""),usd:Number(o.dataset.usd)}),o.classList.toggle("con-centavos",o.textContent.includes(","));i()}for(let o of document.querySelectorAll("[data-estado-precios]"))o.textContent=zl()}async function s(r=!1){if(e||document.hidden||r!==!0&&Date.now()-t<12e3)return;e=!0;let o=si;try{let a=await fetch("/sistemaGestion/api/checkout/prices",{cache:"no-store",credentials:"omit",redirect:"error",signal:AbortSignal.timeout(18e3)}),c=a.ok&&await a.json(),l={centavos:c.rate_cents,precios:c.prices,fecha:Date.now()};if(!!1&&(!l.precios||typeof l.precios!="object"||Array.isArray(l.precios)))throw Error("Sin lista Web");if(!Xu(l)||Math.abs(Date.now()-l.fecha)>18e4)throw Error("Cotizaci\xF3n no confirmada");si=l,Fl=!0}catch{Fl=!1,si=null}e=!1,t=Date.now(),n(o?.centavos!==si?.centavos||JSON.stringify(o?.precios)!==JSON.stringify(si?.precios))}n(!1),location.protocol!=="file:"&&(Ol=()=>s(!0),s(),setInterval(s,6e4),document.addEventListener("visibilitychange",s),window.addEventListener("pageshow",s))}var kl=[{id:"skullcandy-method-active",name:"Skullcandy Method Active",usd:59,description:"Up to 10 Hours of Battery + Rapid Charge IPX7 Sweat and Waterproof Secure FitFin\u2122 Ear Gels Magnetic Earbuds Encuentra tus aud\xEDfonos Contenido Aud\xEDfonos Method\xAE Active Wireless Earbuds Gomitas de Gel (S, M) Cable de Carga",group:1,images:["fotos/0-0.webp","fotos/0-1.webp","fotos/0-2.webp"]},{id:"skullcandy-jib-bluetooth",name:"Skullcandy Jib Bluetooth",usd:35.92,description:"Microfono Liviano Color: Negro c/verdeAgua CARACTER\xCDSTICAS LO MEJOR DEL BLUETOOTH\xAE Bluetooth te permite descubrir la libertad de recibir llamadas y escuchar tu m\xFAsica de forma inal\xE1mbrica. LISTOS PARA TODO Un micr\xF3fono y",group:1,images:["fotos/1-0.webp","fotos/1-1.webp","fotos/1-2.webp"]},{id:"skullcandy-jib-active-ipx4",name:"Skullcandy Jib + Active IPx4",usd:31.68,description:"Tecnolog\xEDa Bluetooth\xAE Wireless 8 horas de bater\xEDa Secure FitFin\u2122 Gels Resistente al agua y al sudor (IPX4) Control de llamad as y Tracks Activate Assistant",group:1,images:["fotos/2-0.webp","fotos/2-1.webp","fotos/2-2.webp"]},{id:"skullcandy-riff-blanco",name:"Skullcandy Riff Blanco",usd:71.15,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/3-0.webp","fotos/3-1.webp","fotos/3-2.webp"]},{id:"skullcandy-riff-gray-miami",name:"Skullcandy Riff Gray Miami",usd:69.24,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/4-0.webp","fotos/4-1.webp","fotos/4-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-m113",name:"Auricular Inalambrico+Traductor Idiomas M113",usd:24.05,description:"Auricular inal\xE1mbrico con funci\xF3n traductor de idiomas. Posee activaci\xF3n de por vida en la app. Distancia: 10m. Carga en 2hrs. Uso: 4-5 hrs. 40mAh. Interpretaci\xF3n simult\xE1nea. Asistente de reuniones.",group:1,images:["fotos/5-0.webp","fotos/5-1.webp","fotos/5-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-yyk-q65",name:"Auricular Inalambrico+ Traductor Idiomas YYK-Q65",usd:18.54,description:"Auricular Bluetooth + Traductor de idiomas. Distancia: 10m. Touch. Carga en 1.5hrs. Uso de m\xFAsica hasta 6hrs.",group:1,images:["fotos/6-0.webp","fotos/6-1.webp","fotos/6-2.webp"]},{id:"pendrive-lexar-s80-128gb",name:"Pendrive Lexar S80 128GB",usd:22.6,description:"Pendrive Lexar S80 JumpDri ve 128Gb USB 3.1 Lectura hasta 150 MB/s",group:3,images:["fotos/8-0.webp","fotos/8-1.webp","fotos/8-2.webp"]},{id:"pendrive-lexar-s60-64gb",name:"Pendrive Lexar S60 64GB",usd:9.35,description:"Pendrive Lexar S60 JUMPDRIVE 64 Gb USB 2.1",group:3,images:["fotos/9-0.webp","fotos/9-1.webp","fotos/9-2.webp"]},{id:"pendrive-sandisk-cruzer-blade-64gb",name:"Pendrive Sandisk Cruzer Blade 64GB",usd:12.58,description:"Pendrive Sandisk Cruzer Blade de 64GB.",group:3,images:["fotos/10-0.webp","fotos/10-1.webp","fotos/10-2.webp"]},{id:"pendrive-lexar-v40-64gb",name:"Pendrive Lexar V40 64GB",usd:11.33,description:"Pendrive Lexar V40 de 64GB.",group:3,images:["fotos/11-0.webp","fotos/11-1.webp","fotos/11-2.webp"]},{id:"mochila-targus-intellect-15-6-16l",name:'Mochila Targus Intellect 15-16 "',usd:17.16,description:'Mochila Targus Intellect 15-16 ".',group:0,images:["fotos/12-0.webp","fotos/12-1.webp","fotos/12-2.webp"]},{id:"mochila-targus-intellect-essential-15-6",name:"Mochila Targus Intellect Essential 15.6",usd:15.89,description:"Mochila con compartimiento especial para notebook hasta 15.6. Dise\xF1o compacto y elegante con tres bolsillos principales, incluyendo acceso lateral para la laptop. Liviana y c\xF3moda, con panel trasero de malla respirable y correas contorneadas para mejor distribuci\xF3n del peso.",group:0,images:["fotos/13-0.webp","fotos/13-1.webp","fotos/13-2.webp"]},{id:"mochila-targus-intellect-essential-carga-superior",name:"Mochila Targus Intellect Essential Carga Superior",usd:15.57,description:"Mochila Targus Intellect Essential Carga Superior.",group:0,images:["fotos/14-0.webp","fotos/14-1.webp","fotos/14-2.webp"]},{id:"mouse-logitech-m317c-chirpy-bird",name:"Mouse Logitech M317c Chirpy Bird",usd:24.66,description:"Mouse M317c CHIRPY BIRD DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniforme",group:2,images:["fotos/15-0.webp","fotos/15-1.webp","fotos/15-2.webp"]},{id:"mouse-logitech-m240-bluetooth",name:"Mouse Logitech M240 Bluetooth",usd:18.2,description:"Mouse M240 for Business Silencioso Bluetooth",group:2,images:["fotos/16-0.webp","fotos/16-1.webp","fotos/16-2.webp"]},{id:"mouse-logitech-m317c-floral",name:"Mouse Logitech M317c Floral",usd:24.66,description:"Dimensiones Mouse Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniform e de Logitech Resoluci\xF3n de sensor: 1000 dpi N\xFAmero de",group:2,images:["fotos/17-0.webp","fotos/17-1.webp","fotos/17-2.webp"]},{id:"mouse-logitech-m317c-golden-garden",name:"Mouse Logitech M317c Golden Garden",usd:24.66,description:"Mouse M317c GOLDEN GARDEN DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 m m Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico unifo",group:2,images:["fotos/18-0.webp","fotos/18-1.webp","fotos/18-2.webp"]},{id:"mouse-targus-mini",name:"Mouse Targus Mini",usd:5.51,description:"Mouse TRAGUS Mini Blue Trace Modelo: Amus75US Sensor Optico Con cable Adaptado a tus movimientos Este mouse es ideal para las personas que se movilizan constantemente para trabajar, ya que su dise\xF1o permite transportarlo",group:2,images:["fotos/19-0.webp","fotos/19-1.webp","fotos/19-2.webp"]},{id:"mouse-targus-w839",name:"Mouse Targus MTG W839",usd:5.85,description:"Es inal\xE1mbrico. Orientaci\xF3n de la mano: ambidiestro. Cuenta con 3 botones para un mayor control. Con sensor \xF3ptico. Resoluci\xF3n de 1200dpi.",group:2,images:["fotos/20-0.webp","fotos/20-1.webp","fotos/20-2.webp"]},{id:"alpinestar-remera-linea-combo-tee-talle-m",name:"Alpinestar Remera - Linea Combo Tee (talle M)",usd:13,description:"Alpinestar - Original - Remera color Blanco Linea Combo Tee Talle: M",group:5,images:["fotos/21-0.webp","fotos/21-1.webp","fotos/21-2.webp"]},{id:"gopro-bolsa-de-soportes-diversos",name:"Gopro Bolsa de soportes diversos",usd:26,description:"Ampl\xEDa tus opciones de montaje GoPro Un recurso muy pr\xE1ctico para soportes y piezas de recambio o repuesto Incluye soportes y accesorios de montaje para varios usos Incluye: Soporte adhesivo curvo Soporte adhesivo plano",group:5,images:["fotos/22-0.webp","fotos/22-1.webp","fotos/22-2.webp"]},{id:"gopro-carcasa-para-muneca",name:"Gopro carcasa para mu\xF1eca",usd:70.58,description:"CARCASA GOPRO DE MU\xD1ECA Ahdwh -301 100% ORIGINAL Lleva la GoPro en la mu\xF1eca como si fuera un re loj. Compatibilidad: HERO4 Black, HERO4 Silver, HERO3+ y HERO3. No es posible acceder a la funcionalidad de pantalla t\xE1ctil",group:5,images:["fotos/23-0.webp","fotos/23-1.webp","fotos/23-2.webp"]},{id:"gopro-soportes-removibles",name:"Gopro soportes removibles",usd:21.45,description:"Este paquete de soportes de instrumentos extra\xEDbles de GoPro le permite montar su GoPro HERO a su guitarra, bater\xEDa, tocadiscos, teclado u otros instrumentos para capturar im\xE1genes de inmersi\xF3n durante la pr\xE1ctica o el r",group:5,images:["fotos/24-0.webp","fotos/24-1.webp","fotos/24-2.webp"]},{id:"soporte-tv",name:"Soporte TV",usd:31.46,description:"Soporte de TV Universal \u2013 Resistente y F\xE1cil de Instalar Soporte para TV ideal para montar tu pantalla en la pared de forma segura y elegante. Compatible con la mayor\xEDa de televisores LED, LCD y Smart TV. Fabricado con m",group:5,images:["fotos/25-0.webp","fotos/25-1.webp"]},{id:"soporte-celular-moto-bici-wa1",name:"Soporte celular Moto-Bici wa1",usd:14.16,description:"Sporte para manillar de motos y bicicletas, hasta 6,5 pulgadas",group:5,images:["fotos/26-0.webp"]},{id:"aspiradora-solpadora-aire-portatil-hogar-auto",name:"Aspiradora Solpadora Aire Portatil Hogar Auto",usd:55.38,description:"Aspiradora inal\xE1mbrica de 3 velocidades con funci\xF3n de soplador. Paquete incluido: 1 aspiradora; 1 boquilla de succi\xF3n larga; 1 cepillo de boca plana; 1 boquilla de succi\xF3n gruesa; 1 boquilla de soplado corta; 1 cable USB; 1 manual de instrucciones.",group:5,images:["fotos/27-0.webp","fotos/27-1.webp","fotos/27-2.webp"]},{id:"cable-belkin-usd-to-microusb",name:"Cable Belkin USB to MicroUSB",usd:6.29,description:"Cable de carga y transferencia de datos Belkin con conexi\xF3n USB A a Micro -USB, ideal para smartphones, tablets, parlantes y otros dispositivos compatibles. Dise\xF1o flexible y resistente para uso diario sin complicaciones",group:4,images:["fotos/28-0.webp","fotos/28-1.webp","fotos/28-2.webp"]},{id:"cable-de-datos-carga-usb-a-to-type-c-oculus",name:"Cable de Datos-Carga USB-A to Type-C Oculus",usd:6.5,description:"Cable de datos para Mete Quest Oculus de alta velocidad Realidad Virtual",group:4,images:["fotos/29-0.webp","fotos/29-1.webp","fotos/29-2.webp"]},{id:"cable-hdmi-1-8-metros-ob80",name:"Cable HDMI 1.8 metros OB80",usd:11.8,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/30-0.webp","fotos/30-1.webp","fotos/30-2.webp"]},{id:"cable-hdmi-3-0-metros-ob80",name:"Cable HDMI 3.0 metros OB80",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/31-0.webp","fotos/31-1.webp","fotos/31-2.webp"]},{id:"cable-hdmi-3-0-metros-ob90",name:"Cable HDMI 3.0 metros OB90",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/32-0.webp","fotos/32-1.webp","fotos/32-2.webp"]},{id:"cable-hdmi-1-8-metros-ob360",name:"Cable HDMI 1.8 metros OB360",usd:15.6,description:"Conector HDMI con giro 360\xB0, ideal para TVs, consolas, laptops y proyectores. Permite conexi\xF3n flexible sin tensionar el cable, con transmisi\xF3n estable de audio y video en Full HD y 4K. Perfecto para espacios reducidos y \xE1ngulos dif\xEDciles.",group:4,images:["fotos/33-0.webp","fotos/33-1.webp","fotos/33-2.webp"]},{id:"cable-hdmi-3-0-metros-ob360",name:"Cable HDMI 3.0 metros OB360",usd:15.73,description:"Conector giratorio 360\xB0, ideal para conectar televisores, consolas, laptops y proyectores con comodidad y sin tensionar el cable. Ofrece excelente transmisi\xF3n d e audio y video digital en alta definici\xF3n, con una conexi\xF3",group:4,images:["fotos/34-0.webp","fotos/34-1.webp","fotos/34-2.webp"]},{id:"Cable carga-datos USB to Type C",name:"Cable carga-datos USB to Type C",usd:15.73,description:"Cable para carga y datos 480 MBPS sporte para carga rapida 1.0m ",group:4,images:["fotos/35-0.webp","fotos/35-1.webp","fotos/35-2.webp"]},{id:"cable-datos-carga-soporte",name:"Cable Datos_Carga Soporte",usd:10.4,description:"Cable de Carga Rapida 2 en 1 con Base. Tipo C a Tipo C, 240W, soporte para telefono.",group:4,images:["fotos/36-0.webp","fotos/36-1.webp","fotos/36-2.webp"]},{id:"cable-carga-con-luz",name:"Cable Carga con Luz",usd:1.3,description:"USB to Tipo C, USB2.0. Compatible con reproductor de MP3 / MP4, consola, camara, telefono movil, multimedia, auricular y reloj inteligente.",group:4,images:["fotos/37-0.webp","fotos/37-1.webp","fotos/37-2.webp"]},{id:"estuche-multicable",name:"Estuche Multicable",usd:2.42,description:"Juego de cables mini estuche, 6 en 1 cable de datos set caja de almacenamiento 60W Digital USB Tipo C.",group:4,images:["fotos/38-0.webp","fotos/38-1.webp","fotos/38-2.webp"]},{id:"mini-teclado-plegable",name:"Mini Teclado Plegable",usd:19.12,description:"Teclado plegable con multiples dispositivos. Conexion inalambrica BT, compatible con dispositivos con Bluetooth. Ultra delgado.",group:2,images:["fotos/39-0.webp","fotos/39-1.webp","fotos/39-2.webp"]},{id:"smartwatch-inteligente-h59",name:"Smartwatch Inteligente H59",usd:37.99,description:"SmartBand H59, diseno deportivo y minimalista. Monitoreo deportivo, control de salud, resistente al agua, medicion de oxigeno en sangre y monitor de ritmo cardiaco.",group:5,images:["fotos/40-0.webp","fotos/40-1.webp","fotos/40-2.webp"]},{id:"smartwatch-tank-m1",name:"Smartwatch Tank M1",usd:58.44,description:"Reloj inteligente TANK M1 con cronografo, despertador, reserva de energia, control remoto, rastreador de sueno, actividad fisica, pasometro, recordatorio de llamadas y mensajes, rastreador de frecuencia cardiaca y resistencia 3ATM.",group:5,images:["fotos/41-0.webp","fotos/41-1.webp","fotos/41-2.webp"]},{id:"mochila-targus-intellect-advanced-15-6",name:"Mochila Targus Intellect Advanced 15.6",usd:21.85,description:"Mochila pr\xE1ctica y elegante para uso diario. Ideal para trabajo, viajes o salidas, combina estilo y funcionalidad. Cuenta con compartimiento acolchado para notebook que brinda protecci\xF3n segura durante el traslado.",group:0,images:["fotos/42-0.webp","fotos/42-1.webp","fotos/42-2.webp"]},{id:"mochila-targus-intellect-advanced-nuevomodelo",name:"Mochila Targus Intellect Advanced NuevoModelo",usd:20.59,description:"Mochila Targus Intellect Advanced NuevoModelo.",group:0,images:["fotos/43-0.webp","fotos/43-1.webp","fotos/43-2.webp"]},{id:"mochila-targus-sport-15-6",name:"Mochila Targus Sport 15.6",usd:37.23,description:"Mochila deportiva 15.6, dise\xF1ada para profesionales en movimiento. Liviana, c\xF3moda y moderna, cuenta con bolsillo frontal con cremallera, compartimientos para botellas, manija reforzada, correas contorneadas y detalles reflectantes para mayor visibilidad.",group:0,images:["fotos/44-0.webp","fotos/44-1.webp","fotos/44-2.webp"]},{id:"mochila-targus-ascend-16",name:'Mochila Targus Ascend 16"',usd:31.46,description:"Compartimento principal amplio con soporte suspendido para notebook, compatible con notebooks de 15 a 16 pulgadas. Bolsillo frontal oculto de acceso r\xE1pido. Bolsillo de seguridad oculto en la parte baja del panel trasero. Bolsillo especial para Notebook. Dos bolsillos laterales para botellas de agua. Correas de hombro contorneadas y ajustables, y manija superior reforzada.",group:0,images:["fotos/45-0.webp","fotos/45-1.webp","fotos/45-2.webp"]},{id:"mochila-targus-geolite-essential-15-16",name:'Mochila Targus Geolite Essential 15-16"',usd:20.21,description:'La mochila GeoLite EcoSmart Essentials de 15-16" ofrece una protecci\xF3n pr\xE1ctica en un dise\xF1o estilizado. El panel trasero acolchado y las correas ajustables para los hombros a\xF1aden comodidad personal. Bolsillo frontal con cremallera ofrece un f\xE1cil acceso a los accesorios. Con su exterior resistente al agua y su interior respetuoso con el medio ambiente, esta mochila ofrece estilo, funcionalidad y sostenibilidad, manteni\xE9ndote a ti y a tu equipo preparados para el largo plazo.',group:0,images:["fotos/46-0.webp","fotos/46-1.webp","fotos/46-2.webp"]},{id:"mochila-targus-geolite-advanced-ecosmart-16",name:'Mochila Targus Geolite Advanced EcoSmart 16"',usd:37.01,description:'EcoSmart. Compartimento espec\xEDfico para port\xE1til con soporte multiajuste para port\xE1tiles de 14-16". Gran compartimento principal secundario. Amplia organizaci\xF3n con dos bolsillos delanteros de acceso r\xE1pido con cremallera y un bolsillo interior de malla. Dos pr\xE1cticos bolsillos para botellas de agua.',group:0,images:["fotos/47-0.webp","fotos/47-1.webp","fotos/47-2.webp"]},{id:"teclado-plegable-ergo",name:"Teclado Inalambrico Targus Plegable Negro",usd:22.65,description:"Despliega este teclado ligero de bolsillo, alimentado por una bater\xEDa recargable con autonom\xEDa de 36 horas, y estar\xE1s listo para todo durante muchas horas seguidas. Dotado de un dise\xF1o ergon\xF3mico dividido que permite una posici\xF3n natural de las mu\xF1ecas, evitando as\xED tener que forzar las manos y las mu\xF1ecas a enderezarse. Gracias a la fiable conexi\xF3n Bluetooth 5.1, empareja y guarda tu smartphone iOS, Android o Windows, tablet o port\xE1til.",group:2,images:["fotos/48-0.webp","fotos/48-1.webp","fotos/48-2.webp"]},{id:"mochila-targus-city-16-negro",name:'Mochila Targus City 16" Negro',usd:19.9,description:"La Targus City es una mochila negra de 22 litros dise\xF1ada para transportar ordenadores port\xE1tiles. Llevar accesorios tecnol\xF3gicos de forma segura y organizada. Con un dise\xF1o moderno y profesional, es ideal para estudiantes, profesionales y viajeros que necesitan un accesorio funcional y duradero en su rutina diaria.",group:0,images:["fotos/49-0.webp","fotos/49-1.webp","fotos/49-2.webp"]},{id:"mochila-targus-classic-negra-16",name:'Mochila Targus Classic Negra 16"',usd:39.33,description:'Mochila Targus Classic Negra 16".',group:0,images:["fotos/50-0.webp","fotos/50-1.webp","fotos/50-2.webp"]},{id:"mouse-logitech-m170-negro",name:"Mouse Logitech M170 Negro",usd:9,description:"Mouse Logitech M170 Negro.",group:2,images:["fotos/51-0.webp","fotos/51-1.webp","fotos/51-2.webp"]},{id:"teclado-logitech-k250-inalambrico-negro",name:"Teclado Logitech K250 Bluetooth Negro",usd:19.37,description:"Teclado inal\xE1mbrico con conexi\xF3n Bluetooth. Color negro.",group:2,images:["fotos/52-0.webp","fotos/52-1.webp","fotos/52-2.webp"]},{id:"teclado-logitech-k270-espanol-negro",name:"Teclado Logitech K270 Espa\xF1ol Negro",usd:20.24,description:"Teclado Logitech K270 Espa\xF1ol Negro. Distribuci\xF3n en espa\xF1ol con tecla \xD1.",group:2,images:["fotos/53-0.webp","fotos/53-1.webp","fotos/53-2.webp"]},{id:"mochila-targus-terra-ecosmart-15-16",name:'Mochila Targus Terra EcoSmart 16"',usd:34.09,description:"La mochila complementa tu look profesional a la vez que te permite hacer la transici\xF3n sin problemas a los senderos los fines de semana. Protege tu equipo mientras te mueves por las abarrotadas calles de la ciudad gracias a los cierres antirrobo integrados en los bolsillos principales. Cuenta con cubierta para la lluvia y arn\xE9s frontal para el casco. Con un forro interior fabricado con materiales reciclados, esta mochila se ha dise\xF1ado para proteger tus objetos esenciales y el medio ambiente. Duradera y cuidadosamente dise\xF1ada, te permite seguir aventur\xE1ndote con estilo durante a\xF1os.",group:0,images:["fotos/54-0.webp","fotos/54-1.webp","fotos/54-2.webp"]},{id:"mochila-targus-avila-15-16",name:'Mochila Targus Avila 15-16"',usd:57.19,description:'La mochila \xC1vila de 15-16" es perfecta para llevar a diario y atraer todas las miradas. Cremallera para el port\xE1til que mantiene tu tecnolog\xEDa segura, adem\xE1s de un compartimento principal secundario con multitud de bolsillos para una organizaci\xF3n sin esfuerzo. Un bolsillo oculto en la parte posterior a\xF1ade una capa de seguridad para tus objetos de valor, mientras que las correas acolchadas ajustables para los hombros te ofrecen comodidad incluso en los d\xEDas m\xE1s largos. Herrajes met\xE1licos de primera calidad con detalles de piel vegana. Fabricado con 14 botellas de agua recicladas y otros materiales reciclados.',group:0,images:["fotos/55-0.webp","fotos/55-1.webp","fotos/55-2.webp"]},{id:"funda-targus-intellect-pocket-negra-16",name:'Funda Targus Intellect Pocket Negra 16"',usd:13.42,description:'Funda Targus Intellect Pocket Negra 16".',group:0,images:["fotos/56-0.webp","fotos/56-1.webp","fotos/56-2.webp"]},{id:"funda-targus-puffer-negra",name:"Funda Targus Puffer Negra",usd:24.93,description:"Funda Targus Puffer Negra.",group:0,images:["fotos/57-0.webp","fotos/57-1.webp","fotos/57-2.webp"]},{id:"funda-targus-puffer-azul",name:"Funda Targus Puffer Azul",usd:24.93,description:"Funda Targus Puffer Azul.",group:0,images:["fotos/58-0.webp","fotos/58-1.webp","fotos/58-2.webp"]},{id:"cargador-de-auto-targus-dual",name:"Cargador de Auto Targus Dual",usd:6.5,description:"Con sus dos puertos USB-A pod\xE9s cargar dos dispositivos a la vez desde la toma del auto. Ideal para compartir con tu acompa\xF1ante.",group:5,images:["fotos/59-0.webp","fotos/59-1.webp","fotos/59-2.webp","fotos/59-3.webp"]},{id:"cargador-de-auto-blanco",name:"Cargador de Auto Blanco",usd:2.6,description:"Cargador compacto con un puerto USB-A. Conectalo a la toma del auto y us\xE1 tu cable USB para cargar el celular durante el viaje.",group:5,images:["fotos/60-0.webp","fotos/60-1.webp","fotos/60-2.webp"]},{id:"funda-targus-chromatic-15-16-celeste",name:"Funda Targus Chromatic Sleeve Celeste",usd:28.93,description:"Interior suave y cierre. Para la mayor\xEDa de las notebooks de hasta 15\u2033 y tambi\xE9n para MacBook Pro de 16\u2033.",group:0,images:["fotos/61-0.webp","fotos/61-1.webp","fotos/61-2.webp","fotos/61-3.webp"]},{id:"funda-targus-chromatic-15-16-gris",name:"Funda Targus Chromatic Sleeve Gris",usd:28.93,description:"Funda con cierre para llevar la notebook en la mochila. Consultanos las medidas de tu equipo para confirmar si entra.",group:0,images:["fotos/62-0.webp","fotos/62-1.webp","fotos/62-2.webp","fotos/62-3.webp"]},{id:"memoria-sandisk-ultra-32gb-clase-10",name:"Memoria SanDisk Ultra microSDHC 32 GB Clase 10",usd:14.51,description:"Tarjeta microSDHC de 32 GB para guardar fotos y videos. Incluye adaptador SD para usarla en lectores compatibles.",group:3,images:["fotos/63-0.webp","fotos/63-1.webp","fotos/63-2.webp"]},{id:"memoria-sandisk-ultra-64gb-clase-10",name:"Memoria SanDisk Ultra microSDXC 64 GB Clase 10",usd:18.67,description:"Tarjeta microSDXC de 64 GB para ampliar el espacio de tu equipo. Incluye adaptador SD para lectores compatibles con SDXC.",group:3,images:["fotos/64-0.webp","fotos/64-1.webp","fotos/64-2.webp"]},{id:"pendrive-sandisk-cruzer-glide-3-0-32gb",name:"Pendrive SanDisk Cruzer Glide 3.0 32 GB",usd:19.98,description:"Pendrive de 32 GB con conector USB 3.0 retr\xE1ctil. Deslizalo para guardar el conector sin necesidad de una tapa.",group:3,images:["fotos/65-0.webp","fotos/65-1.webp","fotos/65-2.webp","fotos/65-3.webp"]}];function Yu(i){return i===1?"Disponible":i===0?"Sin stock":i===void 0?"Consultando\u2026":"Consultar stock"}function h0(i){return Number.isInteger(i)&&i>=0&&i<=10?i:null}async function d0(i){try{if(!!1){if(i==="/stock.json")return await Nl("stock",{skus:kl.map(r=>r.id)});let t=new URL(i,location.origin).searchParams.get("sku"),n=kl.find(r=>r.id===t);if(!n)return null;let s=await Nl("quote",{sku:t});return s.sku!==t||s.mercadopago!==!0||s.reservation_minutes!==15||!Number.isSafeInteger(s.unit_cents)||s.unit_cents<=0?null:(s.unit_cents!==na(n)&&await Ol(),s.unit_cents===na(n)?{sku:t,max:s.max_quantity}:null)}let e=await fetch(i,{credentials:"omit",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(1e4)});if(e.ok)return await e.json()}catch(e){if(!!1&&e.code==="sold_out")return{sku:new URL(i,location.origin).searchParams.get("sku"),max:0}}return null}function f0(i=d0){let e,t=0,n=0,s,r=new Map;function o(l){if(r.has(l))return r.get(l).valor;if(e===void 0)return;let u=e?.[l];return u===0||u===1?u:null}async function a(){if(s)return s;let l=++t;return s=i("/stock.json").then(u=>{n=l,e=u?.stock&&!Array.isArray(u.stock)?u.stock:null;for(let[h,p]of r)p.orden<l&&r.delete(h)}).finally(()=>s=null),s}async function c(l){let u=++t,h=await i("/limite.json?sku="+encodeURIComponent(l)),p=h?.sku===l?h0(h.max):null;return r.get(l)?.orden>u||n>u&&p>0&&o(l)!==1?null:(r.set(l,{orden:u,valor:p===null?null:+(p>0)}),p)}return{disponible:o,cargar:a,limite:c}}var Zu=f0(),Ju=i=>location.protocol==="file:"?null:Zu.disponible(i.id);function rr(i){let e=Yu(Ju(i));return'<span class="disponibilidad" data-stock="'+encodeURIComponent(i.id)+'" data-estado="'+e+'">'+e+"</span>"}var $u=()=>{};function Ku(){for(let i of document.querySelectorAll("[data-stock]")){let e=Yu(Ju({id:decodeURIComponent(i.dataset.stock)}));i.dataset.estado!==e&&(i.textContent=i.dataset.estado=e)}$u()}async function p0(){await Zu.cargar(),Ku()}function ju(i=()=>{}){if($u=i,location.protocol==="file:"){Ku();return}function e(){document.hidden||p0()}e(),setInterval(e,6e4),document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",t=>{t.persisted&&e()})}var Wl={plaza:"M2 9h20L12 3zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",home:"M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9",search:"M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",info:"M12 11v6m0-10v.4M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",expand:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bag:"M9 5V3q0-2 6 0v2M4 20V10a8 6 0 0 1 16 0v10q0 2-2 2H6q-2 0-2-2M7 21v-6q0-2 2-2h6q2 0 2 2v6M9 9h6",audio:"M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z",mouse:"M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0zM12 6v4",memory:"M4 12 14 2l8 8-10 10-5 1-4-4zM11 5l8 8M9 13l-2 2m7-8 1-1m2 4 1-1",cable:"M5 13V9m-3 0h6V4H2zM4 4V2m2 2V2m13 11V9m-3 0h6V4h-6zM18 4V2m2 2V2M5 13c0 11 14 11 14 0",watch:"M8 6l1-4h6l1 4M8 18l1 4h6l1-4M5 9q0-3 3-3h8q3 0 3 3v6q0 3-3 3H8q-3 0-3-3zM12 9v3l2 1",close:"M5 5l14 14M5 19 19 5",left:"M15 5 8 12l7 7",right:"M9 5l7 7-7 7",up:"M5 12l7-6 7 6M5 18l7-6 7 6",rotate:"M3 12a9 5 0 1 1 4 4m-4 3v-6h6M12 4v2m0 12v2",drag:"M7 11V4a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-13 4l-4-7q0-3 3-1l2 3z",walk:"M12 3v18m-4-14 4-4 4 4M8 17l4 4 4-4M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3"},Fe=i=>document.getElementById(i),at=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+Wl[i]+'"/></svg>';var On=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),zn=["Mochilas","Auriculares","Mouse y teclados","Almacenamiento","Cables","Accesorios"],Vl=["Mochilas","Audio","Perif\xE9ricos","Almacenamiento","Cables","Accesorios"],ia=["bag","audio","mouse","memory","cable","watch"],Gl='<button class="close" aria-label="Cerrar">'+at("close")+"</button>";function Hl(i,e){i.innerHTML=e,i.querySelector(".close").onclick=()=>i.close(),i.onclick=t=>{if(t.target===i){let n=i.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.close()}},i.open||i.showModal(),i.scrollTop=0}var Qu=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();function eh(i,e){document.querySelectorAll("[data-icon]").forEach(a=>a.innerHTML=at(a.dataset.icon));let t=Fe("panel"),n=Fe("detail");function s(a){let c=a.images,l=a.id===ir,u=0,h,p=Vu(a),d=p&&p!==a.name+"."?p.trim():"",g=d.replace(/^-\s*/,"").split(/\s+-\s+/),_=g.length>1?"<ul>"+g.map(x=>"<li>"+On(x)+"</li>").join("")+"</ul>":"<p>"+On(d)+"</p>";n.classList.remove("zoom"),n.setAttribute("aria-label",a.name),Hl(n,Gl+'<div class="product-view"><section class="gallery" aria-label="Fotos del producto"><div class="photo-tools"><span id="counter" aria-live="polite"></span><button id="zoom" aria-label="Ampliar foto" aria-pressed="false">'+at("expand")+'</button></div><div class="picture"><img id="mainPhoto" draggable="false" alt="'+On(a.name)+'">'+(c.length>1?'<button class="arrow prev" aria-label="Foto anterior">'+at("left")+'</button><button class="arrow next" aria-label="Foto siguiente">'+at("right")+"</button>":"")+'</div><div class="thumbs">'+(c.length>1?c.map((x,T)=>'<button aria-label="Foto '+(T+1)+'"><img src="'+x+'" alt=""></button>').join(""):"")+'</div></section><section class="spec"><div class="department">'+at(ia[a.group])+zn[a.group]+"</div><h2>"+On(a.name)+'</h2><div class="amount">'+Bl(a)+"</div>"+rr(a)+'<div class="reference" data-estado-precios>'+zl()+"</div>"+(d?"<details><summary>Caracter\xEDsticas</summary>"+_+"</details>":"")+'<div class="store">'+at("bag")+'<div><strong>Retiro sin cargo</strong><span>San Mart\xEDn 50, piso 8, oficina 166, CABA</span><span>Lunes a viernes de 10 a 17 h, sin cita previa</span></div></div><div class="actions">'+(l?'<button class="act red" id="see3d">'+at("rotate")+"Explorar en 3D</button>":"")+'<button class="act '+(l?"":"red")+'" id="locate">'+at("walk")+'Ver en la estanter\xEDa</button></div><button class="link" id="related">M\xE1s de '+zn[a.group]+at("right")+'</button><a class="purchase" href="../index.html#producto/'+encodeURIComponent(a.id)+'">Ver en la tienda \u2192</a>'+""+"</section></div>");let m=[...n.querySelectorAll(".thumbs button")],f=n.querySelector(".picture");function b(x){u=(x+c.length)%c.length,Fe("mainPhoto").src=c[u],Fe("counter").textContent=u+1+" / "+c.length,m.forEach((T,A)=>T.setAttribute("aria-pressed",String(A===u))),m[u]&&(m[u].parentNode.scrollLeft=m[u].offsetLeft-m[u].parentNode.clientWidth/2+25)}function w(){let x=n.classList.toggle("zoom");Fe("zoom").setAttribute("aria-pressed",String(x)),Fe("zoom").setAttribute("aria-label",x?"Reducir foto":"Ampliar foto"),n.scrollTop=0}Fe("zoom").onclick=w,m.forEach((x,T)=>x.onclick=()=>b(T)),c.length>1&&(n.querySelector(".prev").onclick=()=>b(u-1),n.querySelector(".next").onclick=()=>b(u+1)),f.onpointerdown=x=>{x.target.closest("button")||(h=x.clientX,f.setPointerCapture(x.pointerId))},f.onpointerup=x=>{if(h===void 0)return;let T=x.clientX-h;h=void 0,Math.abs(T)>35?b(u-Math.sign(T)):Math.abs(T)<6&&w()},f.onpointercancel=()=>{h=void 0},n.onkeydown=x=>{x.key==="ArrowRight"&&b(u+1),x.key==="ArrowLeft"&&b(u-1),x.key==="Escape"&&n.classList.contains("zoom")&&(x.preventDefault(),w())},b(0),l&&(Fe("see3d").onclick=()=>{n.close(),t.close(),e(-3)}),Fe("locate").onclick=()=>{n.close(),t.close(),e(a.group,a)},Fe("related").onclick=()=>{n.close(),r(a.group)}}function r(a=-1,c=!1){Hl(t,'<div class="sticky"><div class="row"><h2>Cat\xE1logo <span id="count" class="muted"></span></h2>'+Gl+'</div><label class="finder">'+at("search")+'<input type="search" placeholder="Buscar productos" aria-label="Buscar en el cat\xE1logo" id="query"></label><div class="filters">'+["Todos",...Vl].map(d=>"<button>"+d+"</button>").join("")+'</div></div><div class="cards"></div>');let l=Fe("query"),u=t.querySelector(".cards"),h=[...t.querySelectorAll(".filters button")],p=()=>{let d=i.filter(g=>(a<0||a===g.group)&&Qu(g.name+" "+zn[g.group]+" "+Vl[g.group]).includes(Qu(l.value)));Fe("count").textContent=" \xB7 "+d.length,h.forEach((g,_)=>g.classList.toggle("active",_===a+1)),u.innerHTML=d.map(g=>'<button class="item">'+ta(g)+"<span>"+On(g.name)+"</span>"+rr(g)+"<b>"+Bl(g)+"</b></button>").join("")||"<p>No hay coincidencias.</p>",u.querySelectorAll("button").forEach((g,_)=>g.onclick=()=>s(d[_])),t.scrollTop=0};h.forEach((d,g)=>d.onclick=()=>{a=g-1,l.value="",p()}),l.oninput=p,p(),c&&l.focus()}Fe("search").onclick=()=>r(-1,!0),Fe("list").onclick=()=>r(),Fe("home").onclick=()=>e(-1),Fe("plaza").onclick=()=>e(-2),Fe("dock").innerHTML=Vl.map((a,c)=>'<button title="'+zn[c]+'">'+at(ia[c])+a+"</button>").join("");let o=[...Fe("dock").children];return o.forEach((a,c)=>a.onclick=()=>e(c)),Fe("help").onclick=()=>Hl(Fe("guide"),'<div class="row"><h2>C\xF3mo moverte</h2>'+Gl+"</div><p>"+at("drag")+"Arrastr\xE1 la vista con el mouse o el dedo. Toc\xE1 una parte libre del piso para caminar hasta ah\xED.</p><p>"+at("walk")+"Us\xE1 \u2191 y \u2193 para avanzar y retroceder. Gir\xE1 con \u2190 y \u2192. Tambi\xE9n pod\xE9s moverte con W, A, S y D.</p><p>"+at("grid")+"Eleg\xED un sector abajo o toc\xE1 un cartel. Toc\xE1 un producto para ver sus fotos y su precio.</p><p>"+at("search")+"Eleg\xED Acercar para recorrer los productos de a uno. Tambi\xE9n pod\xE9s girar la rueda hacia adelante sobre un art\xEDculo. La rueda hacia atr\xE1s vuelve al estante.</p><p>"+at("bag")+"Los tama\xF1os son aproximados cuando la ficha no indica medidas. Para ver un objeto peque\xF1o, toc\xE1 tambi\xE9n su soporte o precio.</p><p>"+at("plaza")+"Plaza de Mayo te lleva al ventanal de la Catedral y la Casa Rosada.</p><p>"+at("home")+'La casita te lleva a la entrada. En el teclado us\xE1 Inicio.</p><button class="act">Volver al recorrido</button>'),Fe("guide").addEventListener("click",a=>{a.target.closest(".act")&&Fe("guide").close()}),document.fullscreenEnabled||(Fe("full").hidden=!0),Fe("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Fe("full").hidden=!0}},document.addEventListener("keydown",a=>{document.querySelector("dialog[open]")||(a.key==="/"&&(a.preventDefault(),r(-1,!0)),(a.key==="Home"||a.key==="Escape")&&e(-1))}),{catalog:r,openItem:s,select(a){o.forEach((c,l)=>{c.classList.toggle("active",l===a),c.setAttribute("aria-pressed",l===a)}),Fe("way").hidden=a<0,Fe("plaza").classList.toggle("active",a===-2),a>=0&&(Fe("zoneList").innerHTML=at("grid")+zn[a]+" \xB7 "+i.filter(c=>c.group===a).length+at("right"),Fe("zoneList").onclick=()=>r(a))}}}var{PI:Xl,atan:th,tan:m0,max:sa,min:g0}=Math;function nh(i,e,t,n){let s=Fe("zoomShelf"),r=Fe("shelfPager"),o=Fe("activeItem"),a=new Map(e.filter(d=>d.userData.product).map(d=>[d.userData.product,d.userData])),c,l;function u(d){if(!l)return;let g=c.items.indexOf(l);t(c.idx,c.items[(g+d+c.items.length)%c.items.length])}Fe("prevItem").onclick=()=>u(-1),Fe("nextItem").onclick=()=>u(1),o.onclick=()=>{l&&n(l)},s.onclick=()=>{if(!c)return;let d=c.idx===2&&c.items.find(g=>g.id.startsWith("mouse-"));t(c.idx,l?null:d||c.items[0])};function h(d,g){c=i[d],l=g,r.hidden=!g,c&&(s.innerHTML=g?at("grid")+"Ver estante":at("search")+"Acercar",s.setAttribute("aria-pressed",String(!!g)),g&&(o.innerHTML="<small>"+(c.items.indexOf(g)+1)+" de "+c.items.length+" \xB7 Ver ficha</small><strong>"+On(g.name)+"</strong><b>"+mn(g)+"</b>",o.setAttribute("aria-label","Ver ficha de "+g.name+", "+mn(g))))}function p(d,g,_,m){let f=i[d],b=a.get(g),w=Fe("way").getBoundingClientRect().bottom+12,x=document.querySelector("footer").getBoundingClientRect().top-12,T=sa(m*.36,x-w);if(b&&(d===3||d===2&&!g.id.includes("teclado"))){let N=f.front-.92,z=1.125,F=sa((b.size+.014)*m/(T*.67),.128*m/_),Y=b.stand+b.size*.5+.009+F*((w+x)/m-1)*.5;return{front:N,eye:Y,offset:b.offset,lens:2*th(F/(2*z))*180/Xl}}let A=g?b.base+f.step-.07:f.top+.39,E=g?b.base-.115:f.bottom-.115,I=g?d===0?.55:.49:f.width+.2,M=sa((A-E)*m/T,I*m/(_*.96)),v=g?43:51,R=g0(f.front-1.96,sa(g?.59:1.33,M/(2*m0(v*Xl/360)))),L=f.front-R,k=(A+E)*.5+M*((w+x)/m-1)*.5;return{front:L,eye:k,offset:b?.offset??0,lens:2*th(M/(2*R))*180/Xl}}return{select:h,framing:p}}var{sin:gn,cos:or,PI:hs}=Math;function ih(i,{mat:e,mesh:t,shadow:n,drum:s,loop:r,group:o,box:a},c){let l=32145,u=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296,h=e(4796700,0,.88),p=e(12629414,.27,.45),d=e(13537607,.65,.31),g=new O,_=new O(0,1,0),m=[],f=[],b=[],w=[];function x(E,I,M,v,R,L,k){let N=m.length/3,z=gn(v),F=or(v),Y=new Ge().setHSL(.21+u()*.048,.58+u()*.25,(.018+.087*u())*k);for(let G=0;G<=3;G++){let ee=G/3,re=R*ee,ue=R*.25*gn(ee*hs);for(let pe=-1;pe<=1;pe++){let Ee=pe*ue,Oe=pe===0?1.21:.84;m.push(E+z*re-F*Ee,I+R*(.17*gn(ee*hs)+L*ee)-Math.abs(Ee)*.35,M+F*re+z*Ee),f.push(Y.r*Oe,Y.g*Oe,Y.b*Oe),b.push((pe+1)*.5,ee)}if(G!==3)for(let pe=0;pe<2;pe++){let Ee=N+3*G+pe;w.push(Ee,Ee+1,Ee+3,Ee+3,Ee+1,Ee+4)}}}function T(E,I,M,v){g.subVectors(M,I),s(E,h,(I.x+M.x)/2,(I.y+M.y)/2,(I.z+M.z)/2,v*.64,g.length(),6,v).quaternion.setFromUnitVectors(_,g.normalize())}for(let E of[-1,1]){let I=E*3.06,M=-4.48;if(!c){let v=o(i,I,0,M);n(v,0,.003,0,1.47,1.34),s(v,d,0,.045,0,.225,.09,48),s(v,p,0,.354,0,.298,.626,56,.223),s(v,h,0,.669,0,.29,.008,56),r(v,p,0,.672,0,.29,.012);let R=(L,k,N)=>new O(L,k,N);for(let L=0;L<4;L++){let k=R(.09*or(L*2),.63,.07*gn(L*2)),N=R(.167*gn(L*2),2.74-.23*L,.16*or(L*2));T(v,k,N,.031);for(let z=0;z<10;z++){let F=z*2.4+L,Y=k.clone().lerp(N,.36+.061*z),G=.19+u()*.24,ee=Y.clone().add(R(G*or(F),.19+u()*.19,G*gn(F)));T(v,Y,ee,.011);for(let re=0;re<25;re++){let ue=u()*hs*2,pe=u()*.216;x(I+ee.x+pe*gn(ue),ee.y+.35*u()-.18,M+ee.z+pe*or(ue),ue,.135+.149*u(),.5-1.38*u(),1.04)}}}}for(let v of[-2.95,1.24,3.21]){a(i,h,E*4.06,3.24,v,.26,.145,1.16,.014),a(i,d,E*4.06,3.3,v,.267,.009,1.17);for(let R=0;R<24;R++){let L=v+u()*1.08-.54,k=5+Math.round(u()*u()*12),N=.23+u()*.17,z=.08+u()*.14,F=new O(E*4.06,3.3,L);for(let Y=0;Y<k;Y++){let G=(Y+1)/k,ee=Math.min(G*2.8,1),re=E*(4.06-N*gn(ee*hs*.5)),ue=3.3+z*gn(ee*hs*.9)-Math.max(0,G-.33)*k*.054,pe=L+.06*(gn(G*5+R)-gn(R)),Ee=new O(re,ue,pe);T(i,F,Ee,.004),F=Ee;let Oe=-E*hs*.5+u()*3-1.5;x(re,ue,pe,Oe,.092+u()*.085,-.17-u()*.68,.88)}}}}let A=new _t;A.setAttribute("position",new Je(m,3)),A.setAttribute("color",new Je(f,3)),A.setAttribute("uv",new Je(b,2)),A.setIndex(w),A.computeVertexNormals(),t(i,A,new Un({vertexColors:!0,side:mt,roughness:.69}),0,0,0)}var{PI:ar,sin:bn,cos:_0}=Math,sh=[[1.07,3.94,3],[-1.12,1.07,2],[-3.88,-1.12,3],[-3.88,-1.55,2],[-1.55,1.07,3],[1.07,3.94,3]],ra=4.67,x0=4.08;function v0(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function rh({art:i,grad:e,mat:t,lit:n}){function s(r){let o=r==="interior",a=r!=="canto";return i(1024,512,(c,l,u)=>{let h=v0(728);e(c,l,u,o?["#7f4516","#ffcb79","#e2a052","#b9783b","#855023","#4e2c19"]:r==="puerta"?["#43240f","#a86a37","#b87b44","#aa6a37","#744328"]:r==="canto"?["#e8b674","#af692f","#734325","#63361e"]:["#70411e","#b4783d","#925022","#623418"]);let p=c.getImageData(0,0,l,u),d=p.data;for(let m=0;m<u;m++)for(let f=0;f<l;f++){let b=(f+m*l)*4,w=a?f:m,x=a?m:f,T=w+bn(w*.033+x*.005)*3.7+bn(x*.012+w*.022)*2+1.1*bn(w*.14+x*.013),E=1+(bn(T*.31+1.2*bn(T*.045))*.022+bn(T*.05)*.026+bn(T*1.6)*.021)+.025*bn(w*.013)+.04*(h()-.5)-.04*Math.pow(Math.abs(bn(T*.52)),9);for(let I=0;I<3;I++)d[b+I]*=E}if(c.putImageData(p,0,0),o){for(let m of[130,512,894]){let f=c.createRadialGradient(m,-15,4,m,10,315);f.addColorStop(0,"#ffe9bdc9"),f.addColorStop(1,"#ffcd7200"),c.fillStyle=f,c.fillRect(0,0,l,u)}c.fillStyle="#ffe7a6",c.fillRect(0,0,l,5)}let g=c.createLinearGradient(0,0,l,0),_=o?.093:.018;for(let[m,f]of[[0,"#2512008c"],[_,"#25120000"],[1-_,"#25120000"],[1,"#25120087"]])g.addColorStop(m,f);c.fillStyle=g,c.fillRect(0,0,l,u)})}return{fondo:s("interior"),puerta:s("puerta"),lateral:s("lateral"),canto:s("canto"),oak:t(10970934,.03,.56),oro:t(12091978,.63,.37),perfil:t(2628629,.26,.41),luz:n(16774361)}}function oh(i,e,t){let{box:n,pane:s,drum:r,group:o,loop:a,mesh:c,art:l,grad:u,lit:h,mat:p,satin:d,black:g,led:_}=e,{lateral:m,perfil:f,luz:b,oro:w,oak:x}=t,T=p(2433570,.2,.73),A=p(1052172,.14,.62),E=l(256,1024,(N,z,F)=>{u(N,z,F,["#191616","#425578","#e1efff","#f6d699","#190e0b"]),N.fillStyle="#fff3cd",N.fillRect(6,0,3,F),N.fillStyle="#fff5e480",N.fillRect(220,0,28,F)});E.transparent=!0,E.opacity=.079,E.depthWrite=!1;for(let N=0;N<32;N++){let z=o(i,0,0,0);z.rotation.y=N*ar/16;let F=o(i,0,0,0);F.rotation.y=(N+.5)*ar/16;let G=N%8===4?.23:N%4===0?.098:.054;N!==0&&N!==16&&(n(z,g,0,2.04,-7.01,G,4.1,.156),n(z,f,0,2.04,-6.93,G*.85,4.08,.022),n(z,w,-G*.41,2.04,-6.915,.006,4.02,.012)),s(F,E,0,2,-6.96,1.373,3.89),n(F,A,0,.064,-6.962,1.39,.128,.18),n(F,w,0,.125,-6.941,1.4,.018,.19),n(F,g,0,3.91,-6.95,1.41,.31,.32),n(F,f,0,3.728,-6.987,1.39,.067,.19),n(F,d,0,3.755,-6.867,1.39,.012,.036)}let I=l(1024,1024,(N,z,F)=>{u(N,z,F,["#16161c","#232122","#44372c","#252021","#0e0e12"]);let Y=N.createRadialGradient(512,512,58,512,512,360);Y.addColorStop(0,"#151519"),Y.addColorStop(.39,"#201e20"),Y.addColorStop(.47,"#44362f"),Y.addColorStop(.75,"#282327"),Y.addColorStop(1,"#11101700"),N.fillStyle=Y,N.fillRect(0,0,z,F);for(let G=0;G<z;G+=64)N.fillStyle="#120e1160",N.fillRect(G,0,1,F)}),M=c(i,new gi(7.34,128),I,0,x0,0);M.rotation.x=ar/2;let v=l(64,128,(N,z,F)=>{let Y=N.createLinearGradient(0,0,0,F);for(let[G,ee]of[[0,"#ff993300"],[.31,"#ffc26725"],[.48,"#ffca6e98"],[.56,"#ffc87489"],[.71,"#ffb23d26"],[1,"#ffb23d00"]])Y.addColorStop(G,ee);N.fillStyle=Y,N.fillRect(0,0,z,F)});v.depthWrite=!1,v.transparent=!0,v.blending=Js,v.side=mt;let R=2.12,L=3.26,k=(N,z,F,Y)=>{let G=new Bt(z,z,F,128,1,!0);N.side=mt,c(i,G,N,0,Y,0)};k(T,R,.164,L+.103),k(w,R+.006,.018,L+.027),k(b,R+.004,.068,L-.014),a(i,b,0,L-.04,0,R,.027,128),k(v,R+.043,.54,L-.02);for(let N=0;N<6;N++){let z=(N+.5)*ar/3;r(i,g,R*bn(z),3.77,R*_0(z),.008,.67,6)}for(let N of[-1,1]){n(i,A,2.87*N,4.025,0,.123,.098,9.49,.009);for(let F=-4;F<=4;F++){let Y=F*1.083;r(i,g,N*2.87,3.91,Y,.093,.177,24),r(i,w,N*2.87,3.82,Y,.084,.015,24),r(i,b,N*2.87,3.809,Y,.068,.012,24)}let z=o(i,N*ra,0,0);z.rotation.y=-N*ar/2,n(z,f,0,2.04,-.14,10,4.08,.26);for(let F=0;F<10;F++){let Y=F-4.5;n(z,x,Y,3.46,.102,.997,1.24,.21),s(z,m,Y,3.46,.21,.993,1.238)}for(let F of[-1,1]){n(z,f,F*4.52,1.449,.12,1.14,2.898,.3);for(let Y=0;Y<24;Y++)n(z,x,F*(3.965+Y*.047),1.439,.313,.032,2.878,.09)}n(z,f,0,3.103,.257,8.07,.134,.977,.012),n(z,w,0,3.061,.745,8,.023,.015),n(z,b,0,3.04,.746,8,.024,.02),s(z,v,0,3.04,.766,8,.25),n(z,f,0,2.958,.21,8.02,.18,.73);for(let F=-4;F<=4;F++)r(z,b,F*.85,3.026,.641,.042,.034,24);n(z,b,0,.079,.374,7.81,.03,.07),s(z,v,0,.085,.422,7.81,.26)}return v}var{PI:ri,sin:oa,cos:aa}=Math;function ah(i,e,{box:t,drum:n,pane:s,mat:r,lit:o,black:a,satin:c}){let l={value:0},u=new Mt({uniforms:{foto:{value:e.map},segundos:l},vertexShader:`
   varying vec2 v;
   void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
   varying vec2 v;
   uniform float segundos;
   uniform sampler2D foto;
   void main(){
    vec2 st=vec2(v.x,.258+.57*v.y);
    vec3 c=texture2D(foto,st,-.63).rgb;
    float metal=smoothstep(.09,.67,dot(c,vec3(.25,.62,.13)));
    float red=max(0.,c.r-1.72*c.g);
    float blue=max(0.,c.b-1.25*c.r);
    // El reflejo ancho tarda unos 6 s en cruzar, con un descanso entre pasadas.
    float head=mod(segundos*.161,1.97)-.44;
    float dist=st.x+st.y*.056-head;
    float beam=exp(-dist*dist*64.)+.35*exp(-dist*dist*870.);
    float energy=.95+.05*sin(segundos*1.23)+beam*.48;
    vec3 spread=texture2D(foto,st,1.65).rgb;
    vec3 glow=vec3(1.,.02,.009)*max(0.,spread.r-1.7*spread.g)
             +vec3(.027,.33,1.)*max(0.,spread.b-spread.r);
    c+=energy*(glow*.33+red*vec3(.67,.018,.015)+blue*vec3(.015,.19,.64));
    c+=metal*(.09+beam*.49)*vec3(1.,.944,.865);
    c+=vec3(1.,.77,.59)*beam*metal*.11;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),h=new Bt(1.162,1.162,.3,64,1,!0,-.67,1.34),p=new pt(h,u);return p.position.y=.47,p.scale.x=1.22,i.add(p),l}function lh(i,e,t,n,s){let{group:r,mesh:o,box:a,drum:c,loop:l,pane:u,art:h,shadow:p,mat:d,lit:g,black:_,graphite:m,led:f}=t,b=d(10714449,.78,.25),w=d(10921643,.78,.26),x=g(16769464),T=d(14268056,.33,.38);p(i,0,.004,0,3.1,3.1),c(i,_,0,.092,0,1.08,.184,100);for(let[E,I,M,v]of[[.11,1.091,x,.014],[.18,1.16,b,.032],[.496,1.12,T,.6],[.81,1.167,b,.04],[.846,1.144,x,.021],[.921,1.2,T,.12],[.989,1.185,w,.016],[1,1.174,_,.011]])c(i,M,0,E,0,I,v,112);for(let[E,I]of[[.126,1.17],[.858,1.204]])c(i,x,0,E,0,I,.027,112),o(i,new Bt(I+.021,I+.021,.275,112,1,!0),t.bloom,0,E,0);for(let E=0;E<8;E++){let I=E*ri/4+ri/8;a(i,b,1.12*oa(I),.498,1.12*aa(I),.004,.589,.004).rotation.y=I}for(let[E,I]of[[1.068,b],[.861,x],[.78,b],[.63,w]])l(i,I,0,1.007,0,E,.005,128);c(i,m,0,1.049,0,.55,.085,96,.7),c(i,x,0,1.097,0,.545,.011,96),c(i,_,0,1.124,0,.571,.041,96),l(i,w,0,1.146,0,.54,.006),p(i,0,1.148,0,1.01,.63);for(let E=0;E<60;E++){let I=E*ri/30;a(i,E%5?b:f,.952*oa(I),1.01,.952*aa(I),.007,.006,E%5?.035:.074).rotation.y=I}let A=h(1024,176,(E,I,M)=>{E.fillStyle="#15161b",E.fillRect(0,0,I,M),E.textAlign="center",E.fillStyle="#ffe4b6",E.font="bold 56px Arial",E.fillText("V I S T A   3 D   A M P L I A D A",512,108)});for(let E=1;E<2;E++){let I=r(i,0,0,0);I.rotation.y=E*ri,a(I,b,0,.45,1.145,1.12,.21,.04,.019),u(I,A,0,.45,1.167,1.099,.19)}y0(e,t,n,s)}function y0(i,{mesh:e,box:t,mat:n,compact:s},r,[o,a,c,l]){let u=new Kt,h=(l-a)/2,p=(o+c)/2,d=(a+l)/2,{width:g,height:_}=r.image,m=[[0,0],[73,15],[116,45],[146,90],[159,135],[163,178],[160,224],[151,292],[154,345],[160,417],[153,465],[134,510],[107,540],[84,555],[48,566],[0,571]],b=new ks([...m.map(([R,L])=>new O(-R,h-L,0)),...m.slice(1,-1).reverse().map(([R,L])=>new O(R,h-L,0))],!0).getPoints(112).slice(0,-1),w=.94/(l-a),x=n(2171432,.12,.47),T=n(1184793,.03,.77),A=n(3751235,.32,.28),E=new Un({map:r,metalness:.12,roughness:.43,envMapIntensity:.55});function I(R,L){let k=[],N=[],z=[],F=b.length;R.forEach(([G,ee],re)=>{b.forEach((ue,pe)=>{let Ee=ue.x*G,Oe=ue.y*G;if(k.push(Ee*w,Oe*w,typeof ee=="function"?ee(Oe/h):ee),N.push((p+Ee*.99)/g,1-(d-Oe*.99)/_),!re)return;let ze=(re-1)*F+pe,Q=(re-1)*F+(pe+1)%F;z.push(ze,ze+F,Q,Q,ze+F,Q+F)})});let Y=new _t;Y.setAttribute("position",new Je(k,3)),Y.setAttribute("uv",new Je(N,2)),Y.setIndex(z),Y.computeVertexNormals(),e(u,Y,L,0,0,0)}let M=R=>-.016-.046*R;I(Array.from({length:29},(R,L)=>{let k=L*ri/56;return[oa(k),N=>M(N)+(.193-.042*N-.065*N*N)*aa(k)]}),E),I([[1,M],[.994,R=>M(R)-.006],[.997,R=>M(R)-.011]],T),I([[.997,R=>M(R)-.011],[1.001,R=>M(R)-.018],[.997,-.101],[.97,-.14],[.91,-.164],[.87,-.169]],x),I([[.87,-.169],[.85,-.174],[.82,-.174],[.82,-.171],[0,-.171]],T);let v=new Kt;v.position.set(0,.317,.027),v.rotation.x=-.37,u.add(v),e(v,new Bt(.067,.067,.05,48),T,0,0,0).rotation.z=ri/2;for(let R=0;R<32;R++){let L=R*ri/16;t(v,x,0,oa(L)*.067,aa(L)*.067,.044,.005,.003,.001).rotation.x=-L}for(let R of[.302,-.305])t(u,A,0,R,-.174,.226,.057,.009,.004);t(u,x,0,-.14,-.173,.302,.238,.006,.003),t(u,T,0,.095,-.173,.087,.115,.008,.004),e(u,new Bt(.024,.024,.008,32),A,0,.094,-.179).rotation.x=ri/2,t(u,A,.112,.143,-.175,.038,.083,.009,.004),t(u,n(2135417),.112,.124,-.181,.031,.03,.005,.002),t(u,T,.112,.16,-.182,.034,.043,.01,.004),s(u),u.rotation.set(-.21,0,-.22),i.add(u)}function ds(i){let e=i.id.toLowerCase();return e.startsWith("cargador-de-auto-")?["alto",.155]:i.group===0?e.startsWith("funda")?["ancho",.395]:["alto",e.includes("city")||e.includes("terra")?.49:e.includes("avila")?.435:e.includes("intellect-essential")?.45:e.includes("geolite-essential")?.46:.468]:i.group===1?e.includes("riff")?["alto",.181]:e.includes("yyk")?["ancho",.082]:e.includes("m113")?["ancho",.07]:["alto",.158]:i.group===2?e.includes("teclado")?["ancho",e.includes("mini")?.225:e.includes("plegable")?.31:.44]:["alto",e.includes("mini")?.078:e.includes("m317")?.095:.102]:i.group===3?["alto",.132]:i.group===4?["alto",e.includes("hdmi")?.205:.16]:e.includes("smartwatch")?["ancho",e.includes("h59")?.081:.083]:e.includes("remera")?["alto",.31]:e.includes("soporte-tv")?["ancho",.408]:e.includes("aspiradora")?["ancho",.307]:["alto",e.includes("gopro")?.135:.174]}function b0(i,e,t,n){return i(400,576,(s,r,o)=>{let a=e==="SanDisk"?"#ce0e28":e==="Lexar"?"#155496":e==="belkin"?"#297952":"#232731",c=s.createLinearGradient(0,0,r,o);c.addColorStop(0,"#dedde1"),c.addColorStop(.4,"#fff"),c.addColorStop(1,"#e3dfd6"),s.fillStyle=c,s.fillRect(0,0,r,o),s.fillStyle=a,s.fillRect(0,0,r,119),s.fillRect(0,o-9,r,9),s.fillStyle="#fff",s.textAlign="center",s.font="bold 80px Arial",s.fillText(e,200,89,346),s.fillStyle="#262637",s.font="bold 46px Arial",s.fillText(t,200,533,366),n&&(s.fillStyle=a,s.beginPath(),s.roundRect(203,267,182,86,20),s.fill(),s.fillStyle="#fff",s.font="bold 55px Arial",s.fillText(n,294,329,156))})}function ch(i,e,t,{box:n,art:s,pane:r,mesh:o,group:a,black:c,satin:l}){let[u,h,p,d,g,_,m,f]=ea[e.id],[b,w]=ds(e),x=u!==2,T=w*.694,A=x?Math.min(w*.558/(g-p),T*.92/(d-h)):w/(b==="alto"?g-p:d-h),E=(d-h)*A,I=(g-p)*A,M=a(i,0,.005,0);if(M.rotation.x=-.105,x){n(M,l,0,w/2,-.012,T+.003,w+.003,.016,.005),r(M,b0(s,_,m,f),0,w/2,-.003,T,w);for(let ee of[-1,1])n(i,c,ee*T*.344,.003,-.012,.013,.009,.066,.003)}else e.id.includes("smartwatch")&&n(M,l,0,.024,-.003,.012,.048,.013,.003);let v=t.newItems[u],{width:R,height:L}=v.map.image,k=new dn(E,I,16,16),{uv:N,position:z}=k.attributes;for(let ee=0;ee<N.count;ee++){let re=N.getX(ee),ue=N.getY(ee);N.setXY(ee,(h-.75+re*(d-h+1.5))/R,1-(p-.75+(1-ue)*(g-p+1.5))/L);let pe=Math.max(0,1-(re*2-1)**4-(ue*2-1)**4);z.setZ(ee,Math.min(E,I)*(x?.044:e.id==="soporte-tv"?.018:.135)*pe)}let F=f?-T*.205:0,Y=x?w*.472:I*.5+(e.id.includes("smartwatch")?.042:0),G=x?.008:Math.min(.036,I*.19);for(let ee=0;ee<4;ee++)o(M,k,t.rims[u],F+.001,Y-.001,.001-G*ee/4);o(M,k,v,F,Y,.002)}function uh(i,e,t,n,s){let r=s.pieces[e.id];if(!r)throw new Error("Falta la imagen de "+e.id);let{left:o,right:a,top:c,bottom:l,width:u,height:h,rows:p,tile:d}=r,g=e.id.startsWith("funda-"),_=g?t/(a-o):n/(l-c),m=g?.014:.078,f=[],b=[],w=[],x=[],T=20,A=T+5;function E(v,R,L,k,N,z){f.push((v-(o+a)*.5)*_,R,L),s.fundas[e.id]?b.push((k+.5)/u,1-(N+.5)/h):b.push((d%2+(k+.5)/u)/2,1-(Math.floor(d/2)+(N+.5)/h)/2),w.push(z,z,z)}for(let v=0;v<p.length;v++){let R=v/(p.length-1),L=R*(l-c)*_,k=l-R*(l-c),[N,z]=p[v],F=z-N,Y=g?1:1-.83*Ut.smoothstep(R,.82,.96),G=m*Y,ee=Math.min(8,F*.07),re=g?.68:.55;E(N+F*.1,L,-G*.84,N+ee,k,.42),E(N,L,-G*.32,N+ee,k,re);for(let ue=0;ue<=T;ue++){let pe=ue/T,Ee=(pe-.5)*2,Oe=G*(.19+.81*Math.sqrt(Math.max(0,1-Ee**4))),ze=N+F*pe;E(ze,L,Oe,Ut.clamp(ze,N+1,z-1),k,1.13-.25*Ee**6)}if(E(z,L,-G*.32,z-ee,k,re),E(z-F*.1,L,-G*.84,z-ee,k,.42),v>0)for(let ue=0;ue<A-1;ue++){let pe=(v-1)*A+ue;x.push(pe,pe+1,pe+A,pe+1,pe+A+1,pe+A)}}let I=new _t;I.setAttribute("position",new Je(f,3)),I.setAttribute("uv",new Je(b,2)),I.setAttribute("color",new Je(w,3)),I.setIndex(x),I.computeVertexNormals();let M=new pt(I,s.fundas[e.id]||s.material);M.position.z=g?.041:.01,i.add(M)}function hh(i,e,t,n,s){let r=[[e,42,.774,.422,.56,1.78],[n,31,.5,.365,.389,.84],[t,28,.5,.319,.394,1.17],[s,34,.5,.368,.38,.84]];for(let[o,[a,c,l,u,h,p]]of r.entries()){let d=o*Math.PI*.5,g=new Mt({uniforms:{photo:{value:a.map},radius:{value:c},normalView:{value:new We(-Math.sin(d),-Math.cos(d))},mapping:{value:new st(l,u,h,p)}},side:St,vertexShader:`
    varying vec3 glassPoint;
    void main(){
     vec4 world=modelMatrix*vec4(position,1.);
     glassPoint=world.xyz;
     gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`
    varying vec3 glassPoint;
    uniform sampler2D photo;
    uniform vec2 normalView;
    uniform float radius;
    uniform vec4 mapping;
    void main(){
     vec3 dir=glassPoint-cameraPosition;
     dir/=max(.0001,length(dir.xz));
     float b=dot(cameraPosition.xz,dir.xz);
     float t=sqrt(b*b+radius*radius-dot(cameraPosition.xz,cameraPosition.xz))-b;
     vec3 city=cameraPosition+dir*t;
     vec2 right=vec2(-normalView.y,normalView.x);
     float a=atan(dot(city.xz,right),dot(city.xz,normalView));
     float u=mapping.x+mapping.z*a;
     // Reserva en los extremos para mirar de costado sin duplicar edificios.
     float edge=max(abs(u-.5)-.38,0.);
     u=.5+sign(u-.5)*(min(abs(u-.5),.38)+.119*(1.-exp(-edge/.119)));
     float v=mapping.y+mapping.w*(city.y-1.68)/radius;
     vec3 c=texture2D(photo,vec2(u,v)).rgb*vec3(1.15,.93,.79);
     c=mix(c,vec3(.052,.135,.306),smoothstep(.885,1.,v));
     c*=.24+.76*smoothstep(-.015,.114,v);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}),_=new Bt(7.028,7.028,5.5,72,1,!0,Math.PI*(.75+o*.5),Math.PI*.5),m=new pt(_,g);m.position.y=2.75,i.add(m)}}var dh={"mochila-targus-intellect-15-6-16l":{tile:0,width:1254,height:1254,left:147,right:491,top:47,bottom:584,rows:[[271,327],[192,455],[172,472],[162,480],[156,485],[152,488],[150,489],[149,490],[149,491],[148,491],[148,491],[148,491],[147,491],[147,491],[147,491],[147,490],[147,490],[147,490],[147,489],[147,489],[148,488],[148,488],[148,487],[149,486],[149,486],[150,485],[151,484],[152,483],[153,482],[155,480],[157,478],[160,476],[163,473],[167,469],[171,465],[177,459],[185,452],[195,442],[208,430],[229,408],[294,341]]},"mochila-targus-intellect-essential-15-6":{tile:0,width:1254,height:1254,left:775,right:1099,top:28,bottom:580,rows:[[848,980],[801,1073],[788,1086],[782,1092],[779,1096],[777,1098],[776,1099],[775,1099],[775,1099],[776,1099],[776,1099],[777,1098],[777,1098],[778,1097],[778,1097],[778,1096],[778,1096],[779,1097],[778,1097],[779,1096],[779,1096],[779,1095],[780,1095],[780,1095],[781,1094],[781,1093],[782,1093],[783,1092],[784,1090],[787,1088],[791,1084],[797,1078],[807,1068],[822,1052],[827,1045],[826,1045],[827,1045],[866,985],[897,978],[908,968],[934,943]]},"mochila-targus-intellect-essential-carga-superior":{tile:0,width:1254,height:1254,left:138,right:500,top:663,bottom:1222,rows:[[285,363],[171,469],[155,484],[147,491],[143,495],[140,498],[139,499],[139,500],[139,500],[139,500],[139,500],[140,499],[140,499],[142,498],[143,497],[144,496],[146,493],[146,492],[147,490],[148,489],[150,488],[151,486],[152,485],[153,483],[155,482],[156,480],[157,479],[159,477],[160,476],[161,474],[163,471],[165,469],[167,466],[170,463],[174,459],[179,454],[186,446],[196,435],[210,422],[232,402],[311,331]]},"mochila-targus-intellect-advanced-15-6":{tile:0,width:1254,height:1254,left:745,right:1135,top:655,bottom:1222,rows:[[831,1001],[765,1108],[757,1123],[752,1128],[749,1131],[747,1133],[746,1134],[745,1135],[745,1135],[746,1135],[747,1134],[749,1132],[751,1130],[753,1127],[757,1123],[760,1122],[764,1119],[765,1118],[765,1118],[765,1117],[762,1117],[762,1116],[762,1115],[760,1114],[759,1113],[761,1112],[767,1111],[766,1110],[770,1109],[771,1107],[772,1106],[770,1104],[774,1101],[782,1097],[789,1092],[800,1081],[828,1060],[837,1043],[900,980],[913,967],[934,945]]},"mochila-targus-intellect-advanced-nuevomodelo":{tile:1,width:1254,height:1254,left:134,right:519,top:28,bottom:575,rows:[[233,369],[169,487],[160,495],[154,500],[150,505],[146,508],[143,512],[141,514],[139,515],[138,516],[136,518],[135,518],[134,519],[134,519],[134,518],[135,517],[137,515],[141,512],[144,508],[148,503],[149,503],[150,502],[151,501],[152,500],[154,499],[156,497],[158,496],[160,494],[163,491],[167,488],[171,484],[176,480],[169,474],[177,468],[189,461],[206,451],[219,438],[243,413],[261,392],[277,376],[305,348]]},"mochila-targus-sport-15-6":{tile:1,width:1254,height:1254,left:755,right:1127,top:20,bottom:574,rows:[[841,1044],[781,1100],[782,1098],[772,1108],[766,1114],[762,1118],[759,1121],[757,1123],[756,1125],[755,1126],[755,1126],[755,1126],[755,1126],[757,1124],[759,1122],[763,1118],[768,1111],[771,1108],[772,1107],[772,1106],[772,1106],[772,1105],[773,1104],[773,1103],[774,1102],[775,1101],[777,1099],[779,1097],[782,1094],[786,1091],[789,1088],[794,1083],[800,1078],[809,1071],[814,1066],[817,1063],[823,1056],[853,1024],[867,1010],[886,990],[931,947]]},"mochila-targus-ascend-16":{tile:1,width:1254,height:1254,left:117,right:531,top:659,bottom:1219,rows:[[330,361],[147,498],[138,508],[131,516],[126,521],[122,524],[120,525],[119,527],[118,529],[117,530],[117,531],[117,531],[117,531],[118,530],[120,529],[122,528],[124,525],[127,522],[130,518],[131,514],[134,512],[135,509],[136,508],[137,506],[138,505],[139,504],[140,502],[141,501],[143,500],[145,499],[147,497],[151,494],[154,491],[159,487],[164,482],[172,476],[183,467],[197,455],[219,436],[261,401],[321,344]]},"mochila-targus-geolite-essential-15-16":{tile:1,width:1254,height:1254,left:740,right:1136,top:650,bottom:1217,rows:[[782,1093],[759,1119],[753,1125],[749,1129],[747,1131],[745,1132],[744,1133],[743,1134],[742,1135],[741,1135],[740,1136],[741,1136],[741,1136],[741,1136],[742,1136],[742,1135],[742,1135],[743,1135],[742,1134],[743,1134],[743,1133],[743,1133],[744,1132],[744,1132],[745,1131],[745,1130],[746,1129],[747,1127],[749,1125],[751,1122],[753,1118],[757,1113],[762,1108],[767,1102],[775,1094],[787,1084],[804,1068],[837,1041],[876,1004],[895,987],[933,949]]},"mochila-targus-geolite-advanced-ecosmart-16":{tile:2,width:1254,height:1254,left:117,right:524,top:25,bottom:583,rows:[[188,436],[154,489],[146,498],[139,505],[133,511],[128,515],[124,519],[121,521],[119,522],[118,523],[117,524],[118,524],[119,524],[121,522],[123,517],[129,512],[130,511],[130,511],[131,511],[132,510],[133,509],[134,508],[136,507],[137,505],[139,504],[140,502],[142,500],[145,498],[147,496],[150,493],[153,489],[157,485],[162,480],[169,473],[178,464],[189,454],[204,438],[230,413],[244,400],[264,379],[310,332]]},"mochila-targus-city-16-negro":{tile:2,width:1254,height:1254,left:740,right:1119,top:23,bottom:584,rows:[[857,994],[794,1079],[783,1092],[770,1098],[762,1104],[756,1108],[752,1111],[748,1113],[745,1115],[743,1117],[741,1118],[741,1119],[741,1119],[741,1119],[743,1119],[745,1118],[751,1116],[754,1115],[758,1114],[759,1114],[759,1113],[760,1111],[761,1110],[762,1109],[763,1107],[765,1105],[768,1102],[771,1099],[775,1095],[779,1092],[784,1087],[790,1082],[796,1076],[803,1069],[812,1061],[824,1049],[843,1033],[855,1021],[864,1012],[882,995],[923,954]]},"mochila-targus-classic-negra-16":{tile:2,width:1254,height:1254,left:111,right:539,top:653,bottom:1239,rows:[[202,272],[165,491],[149,505],[137,518],[129,523],[123,527],[119,530],[115,533],[113,536],[112,538],[111,538],[111,539],[112,538],[114,536],[118,532],[124,525],[129,520],[136,515],[136,514],[137,513],[138,512],[138,511],[139,510],[140,509],[140,508],[141,507],[142,506],[144,504],[145,503],[147,500],[150,498],[153,494],[157,489],[162,483],[170,476],[179,466],[191,455],[209,436],[243,402],[315,331],[320,326]]},"mochila-targus-terra-ecosmart-15-16":{tile:2,width:1254,height:1254,left:735,right:1136,top:657,bottom:1239,rows:[[825,1052],[788,1086],[781,1094],[775,1100],[771,1104],[766,1109],[762,1113],[758,1116],[755,1119],[752,1122],[749,1125],[746,1127],[743,1130],[747,1126],[747,1126],[747,1126],[746,1126],[747,1126],[737,1136],[737,1135],[739,1133],[756,1118],[758,1117],[756,1118],[758,1116],[759,1117],[758,1117],[764,1111],[767,1108],[770,1105],[773,1102],[777,1098],[782,1094],[787,1090],[796,1082],[802,1075],[799,1078],[796,1080],[794,1083],[792,1085],[835,1044]]},"mochila-targus-avila-15-16":{tile:3,width:1254,height:1254,left:129,right:502,top:44,bottom:606,rows:[[332,377],[153,478],[138,493],[134,497],[132,499],[130,501],[130,501],[129,502],[129,501],[130,501],[130,500],[131,500],[132,499],[132,499],[133,498],[134,497],[135,496],[136,495],[137,494],[138,493],[139,492],[139,491],[140,490],[141,489],[142,488],[144,487],[145,489],[147,489],[149,483],[152,480],[155,477],[160,472],[166,467],[174,460],[185,450],[202,435],[227,410],[252,384],[263,374],[278,359],[311,328]]},"funda-targus-intellect-pocket-negra-16":{tile:3,width:1254,height:1254,left:670,right:1210,top:183,bottom:562,rows:[[719,1165],[694,1189],[684,1199],[679,1204],[676,1207],[674,1209],[673,1209],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1209],[672,1209],[672,1209],[671,1209],[671,1209],[671,1209],[671,1209],[671,1209],[670,1209],[670,1209],[670,1209],[671,1208],[671,1208],[671,1208],[671,1208],[671,1208],[672,1208],[672,1206],[672,1206],[672,1206],[673,1206],[675,1205],[678,1204],[682,1201],[677,1197],[690,1190],[705,1177],[719,1145]]},"funda-targus-puffer-negra":{tile:3,width:1254,height:1254,left:34,right:589,top:773,bottom:1141,rows:[[72,541],[50,574],[42,581],[38,586],[36,588],[35,588],[34,589],[34,589],[34,589],[34,589],[35,589],[35,589],[35,589],[35,589],[35,589],[35,588],[35,589],[35,588],[35,589],[35,589],[35,588],[35,589],[35,588],[35,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,587],[36,587],[37,586],[37,586],[38,585],[39,584],[42,582],[46,578],[54,570],[68,557],[142,472]]},"funda-targus-puffer-azul":{tile:3,width:1254,height:1254,left:663,right:1217,top:773,bottom:1141,rows:[[702,1176],[679,1202],[671,1209],[667,1214],[664,1215],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1215],[665,1215],[666,1215],[668,1213],[671,1211],[676,1207],[684,1201],[697,1188],[766,1121]]}};var fh={"funda-targus-chromatic-15-16-celeste":{width:1024,height:1024,left:187,right:838,top:78,bottom:671,rows:[[238,344],[226,440],[220,551],[215,639],[212,728],[210,797],[208,816],[208,823],[208,828],[208,831],[208,833],[207,835],[207,836],[207,837],[206,837],[206,837],[206,837],[205,837],[205,837],[205,837],[204,836],[204,836],[203,836],[203,836],[202,836],[202,836],[201,837],[201,837],[200,837],[200,837],[200,837],[199,838],[192,838],[188,837],[189,837],[189,837],[189,837],[189,836],[189,836],[189,835],[189,837],[189,837],[187,837],[188,837],[197,837],[199,837],[200,837],[200,837],[201,837],[201,837],[201,836],[201,836],[201,835],[202,835],[202,834],[203,833],[205,832],[206,829],[207,825],[210,818],[215,809],[222,794],[233,765],[250,636],[282,400]]},"funda-targus-chromatic-15-16-gris":{width:1024,height:1024,left:185,right:838,top:80,bottom:666,rows:[[241,342],[226,442],[215,531],[209,616],[205,706],[204,779],[203,805],[202,816],[201,823],[200,827],[199,829],[199,831],[198,832],[198,833],[198,835],[198,835],[197,835],[197,835],[197,835],[197,835],[197,835],[197,835],[197,835],[197,835],[196,835],[196,835],[196,835],[196,835],[196,835],[195,836],[195,836],[195,836],[194,837],[186,837],[186,837],[187,837],[187,836],[188,836],[188,836],[189,836],[189,837],[189,837],[189,838],[190,838],[194,837],[198,837],[199,837],[199,837],[199,837],[199,836],[200,836],[200,836],[200,835],[200,835],[200,835],[201,835],[202,834],[204,832],[207,830],[211,827],[217,821],[227,808],[241,792],[258,748],[304,414]]}};var lr=new O;function tn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;lr.copy(e),lr[n]=0,lr.normalize();let l=.5*o/(o+a),u=1-lr.angleTo(i)/c;return Math.sign(lr[t])===1?u*l:a/(o+a)+l+l*(1-u)}var la=class i extends _n{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new O,m=.5/o;for(let f=0,b=0;f<h.length;f+=3,b+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*r,h[f+1]=u.y*Math.sign(c.y)+l.y*r,h[f+2]=u.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),d[b+0]=tn(_,l,"z","y",r,n),d[b+1]=1-tn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[b+0]=1-tn(_,l,"z","y",r,n),d[b+1]=1-tn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[b+0]=1-tn(_,l,"x","z",r,e),d[b+1]=tn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[b+0]=1-tn(_,l,"x","z",r,e),d[b+1]=1-tn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[b+0]=1-tn(_,l,"x","y",r,e),d[b+1]=1-tn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[b+0]=tn(_,l,"x","y",r,e),d[b+1]=1-tn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var fs=class i extends pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new bt;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Ft,h=new O,p=new O,d=new O,g=new ot,_=new O(0,0,-1),m=new st,f=new O,b=new O,w=new st,x=new ot,T=this.camera,A=new Qt(r,o,{samples:l,type:ii}),E=new Mt({name:c.name!==void 0?c.name:"unspecified",uniforms:Yo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=A.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(I,M,v){if(p.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(p,d),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(p),g.extractRotation(v.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),b.subVectors(p,_),b.reflect(h).negate(),b.add(p),T.position.copy(f),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(h),T.lookAt(b),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,p),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=T.projectionMatrix;w.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],w.z=-1,w.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(w)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;let k=I.getRenderTarget(),N=I.xr.enabled,z=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(A),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(M,T),I.xr.enabled=N,I.shadowMap.autoUpdate=z,I.setRenderTarget(k);let F=v.viewport;F!==void 0&&I.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}};fs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function mh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _t,l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=ph(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][p]);let g=ph(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ph(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let p=0,d=u.count;p<d;p++)for(let g=0;g<t;g++){let _=u.getComponent(p,g);a.setComponent(p+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var{PI:da,sin:jv,cos:Qv}=Math,Sn=(i,e=.12,t=.48)=>new Un({color:i,metalness:e,roughness:t}),fa=i=>new hn({color:i}),gh=i=>(i.colorSpace=Pt,i.anisotropy=4,new hn({map:i})),w0=Sn(2697520),_h=Sn(4737105,.55),xh=fa(16768426),T0=fa(16718121),E0=Sn(9474198,.74,.25);function ha(i,e,t,n,s){return i.add(e),e.position.set(t,n,s),e}function Xt(i,...e){return ha(i,new Kt,...e)}function Mn(i,e,t,...n){return ha(i,new pt(e,t),...n)}var A0=new _n(1,1,1),C0=new dn(1,1);function Qe(i,e,t,n,s,r,o,a,c=0){if(c)return Mn(i,new la(r,o,a,1,c),e,t,n,s);let l=Mn(i,A0,e,t,n,s);return l.scale.set(r,o,a),l}function nn(i,e,t,n,s,r,o){let a=Mn(i,C0,e,t,n,s);return a.scale.set(r,o,1),a}function ca(i,e,t,n,s,r,o,a=72,c=r){return Mn(i,new Bt(r,c,o,a),e,t,n,s)}function R0(i,e,t,n,s,r,o,a=80){let c=Mn(i,new Gs(r,o,8,a),e,t,n,s);return c.rotation.x=da/2,c}function ms(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");return t(s,i,e),gh(new Bs(n))}function ua(i,e,t,n,s=!0){let r=i.createLinearGradient(0,0,s?0:e,s?t:0);n.forEach((o,a)=>r.addColorStop(a/(n.length-1),o)),i.fillStyle=r,i.fillRect(0,0,e,t)}function I0(i,e,t){let n=Math.round((t+.04)*740),r=ms(n,230,(a,c,l)=>{a.save(),a.translate(40,45),a.scale(5.85,5.85),a.strokeStyle="#ffe1a5",a.lineWidth=1.42,a.lineCap="round",a.lineJoin="round",a.stroke(new Path2D(Wl[ia[e]])),a.restore(),a.textBaseline="middle",a.textAlign="center";let u=146;do a.font="bold "+u+'px "Segoe UI",Arial,sans-serif',u-=2;while(a.measureText(i).width>c-424&&u>80);let h=a.createLinearGradient(0,40,0,176);h.addColorStop(0,"#ffffff"),h.addColorStop(.78,"#fffaf1"),h.addColorStop(1,"#b9b4ab"),a.fillStyle=h,a.fillText(i,c/2+18,108,c-395),a.fillStyle="#ffdc97",a.font='600 86px "Segoe UI",Arial',a.fillText("0"+(e+1),c-101,112)});r.alphaTest=.42;let o=new hn({map:r.map,alphaTest:.43,color:4794127});return{face:r,edge:o}}function P0(i,e){function t(s,r,o){ua(s,r,o,["#eeeae0","#fffefa","#ecebe5"]),s.fillStyle="#cf1326",s.fillRect(0,0,10,o),s.textAlign="left",s.textBaseline="middle",s.fillStyle="#33353b",s.font="bold 84px Arial",s.fillText("$",26,67),s.fillStyle="#080a0e",s.font="bold 101px Arial",s.textAlign="right",s.fillText(mn(i).replace(/^\$ /,""),494,66,403)}let n=ms(512,124,t);return e.push(()=>{let s=n.map.image;t(s.getContext("2d"),s.width,s.height),n.map.needsUpdate=!0}),n}function ql(i,e,t,n,s,r){let o=nn(i,Jl,e,t,n,s,r);return o.rotation.x=-da/2,o}var Jl=ms(128,128,i=>{let e=i.createRadialGradient(64,64,8,64,64,64);e.addColorStop(0,"#100812c0"),e.addColorStop(.58,"#17090e75"),e.addColorStop(1,"#0000"),i.fillStyle=e,i.fillRect(0,0,128,128)});Jl.transparent=!0;Jl.depthWrite=!1;function vh(i){let e=new Map;i.updateMatrixWorld(),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry.clone();e.has(t.material)||e.set(t.material,[]),e.get(t.material).push((n.index?n.toNonIndexed():n).applyMatrix4(t.matrixWorld))}),i.clear();for(let[t,n]of e){let s=mh(n);i.add(new pt(s,t)),n.forEach(r=>r.dispose())}}var Yl=Sn(1908260,.18,.33),D0=Sn(2565418,0,.75),cr={group:Xt,mesh:Mn,box:Qe,pane:nn,art:ms,drum:ca,shadow:ql,loop:R0,mat:Sn,lit:fa,compact:vh,led:xh,scarlet:T0,black:Yl},ps=Sn(12035469,.75,.32),oi=Sn(3158329,.66,.27),Zl=Sn(14933716,.18,.36);function L0(i,e,t,n,s){let[r,o]=sr[e.id],a=r?3:2,c=r?1:2,l=!r&&o<2,u=ds(e)[1],h=r?u:l?u/.91:u/(o===2?.78:.87);t=r?.19:l?.215:.17;let p=new dn(h,h,14,12),{uv:d,position:g}=p.attributes;for(let w=0;w<d.count;w++){let x=d.getX(w),T=d.getY(w),A=.0015;d.setXY(w,(o%a+A+x*(1-2*A))/a,1-(Math.floor(o/a)+A+(1-T)*(1-2*A))/c),g.setZ(w,(r?.007:l?.024:.012)*(1-(x*2-1)**2)*(1-(T*2-1)**2))}p.computeVertexNormals();let _=r?h+.048:h,m=r?.049:l?.038:.086,f=m+h*(r?.61:l?.49:.458),b=ca(i,oi,0,m*.5,0,t*.435,m,48);if(b.scale.z=.416,ca(i,ps,0,m-.007,0,t*.44,.009,48).scale.z=.422,ca(i,Zl,0,m,0,t*.399,.009,48).scale.z=.401,r){Qe(i,oi,0,m+_/2,-.068,h*.97,_,.042,.018),Qe(i,Zl,0,m+_/2,-.04,h*.937,_-.028,.021,.01);for(let w of[-1,1])Qe(i,E0,w*h*.198,m+_-.045,-.023,.011,.011,.021,.004);Mn(i,p,s.shades[r],.004,f-.005,-.028)}else l?(Qe(i,_h,0,m+h*.44,-.04,.012,h*.89,.014,.004),Qe(i,D0,0,m+h*.859,-.019,.048,.012,.059,.004)):Qe(i,oi,0,m+.018,-.021,t*.35,.036,.038,.007);Mn(i,p,s.audio[r],0,f,r?-.025:.004)}function U0(i,e,t,n,s){let[,r]=ds(e);if(e.group===0)uh(i,e,r,r,s);else if(e.group===1)L0(i,e,t,n,s);else if(e.group===2){let[o,a,c,l,u]=us[e.id],h=s.peripherals[o],{width:p,height:d}=h.map.image,g=o===2,_=r/(g?l-a:u-c),m=(l-a)*_,f=(u-c)*_,b=Xt(i,0,.012+f*.49,0);b.rotation.x=-.31;let w=new dn(m,f,g?1:20,g?1:24),{uv:x,position:T}=w.attributes;for(let A=0;A<x.count;A++){let E=x.getX(A),I=x.getY(A);x.setXY(A,(a+.5+E*(l-a))/p,1-(c+.5+(1-I)*(u-c))/d),g||T.setZ(A,.19*f*Math.sqrt(Math.max(0,1-((E-.5)*2)**2-((I-.5)*2)**2)))}if(g){Qe(b,Yl,0,0,-.008,m*.985,f*.93,.015,.006);for(let A of[-1,1])Qe(i,oi,A*m*.31,.015,0,.012,.03,.077,.004)}else Mn(b,new Vs(1,16,12),Yl,0,-f*.016,-.005).scale.set(m*.435,f*.437,.009),Qe(i,oi,0,.017,-.009,m*.45,.035,.048,.005);Mn(b,w,h,0,0,0)}else ch(i,e,s,cr)}function N0(i){let e=fs.ReflectorShader;i.wrapT=i.wrapS=Wi;let t={...e,vertexShader:`varying vec2 pos;
`+e.vertexShader.replace("vUv =","pos=position.xy; vUv ="),fragmentShader:`varying vec2 pos;
uniform sampler2D stone;
`+e.fragmentShader.replace(/vec4 base = texture2DProj[^]*?1\.0 \);/,`
  float r=length(pos);
  vec2 tile=pos/1.15+vec2(.5);
  vec2 edge=abs(fract(tile)-.5);
  vec2 dd=clamp(fwidth(tile),vec2(.0005),vec2(.023));
  float grout=min(smoothstep(.0001,dd.x+.0025,edge.x),smoothstep(.0001,dd.y+.0025,edge.y));
  float random=fract(sin(dot(floor(tile),vec2(17.3,79.2)))*14375.142);
  vec3 slab=texture2D(stone,pos*.36+vec2(.31,.13)).rgb;
  float grain=slab.g;
  vec2 uv=vUv.xy/vUv.w;
  vec3 refl=vec3(0.);
  for(int k=0;k<10;k++){
   float n=float(k)+grain;
   refl+=min(texture2D(tDiffuse,uv+vec2(.0011*cos(n*2.4),.0024*sin(n*2.4))*n).rgb,vec3(1.7));
  }
  float d=abs(pos.x);
  float wall=exp(-pow((d-4.09)*2.5,2.))*smoothstep(-4.4,-3.7,pos.y)*smoothstep(-4.4,-3.7,-pos.y);
  float strip=exp(-abs(d-3.7)*2.2);
  float island=length(pos/vec2(1.22,1.));
  float contact=smoothstep(1.07,1.87,island);
  float light=.27+.2*smoothstep(4.7,6.85,r)+.42*wall+.21*strip;
  vec3 col=slab*vec3(1.14,.96,.81)*light*(.99+.03*random)*(.76+.24*grout);
  col+=refl*.042+vec3(.26,.118,.031)*(wall+.34*strip);
  col*=.33+.67*contact;
  col+=vec3(.8,.4,.12)*exp(-abs(island-1.126)*7.);
  col*=1.-.78*smoothstep(6.5,7.,r);
  gl_FragColor=vec4(col,1.);
 `)},n=new fs(new gi(7.8,96),{shader:t,textureWidth:640,textureHeight:360,multisample:0});n.material.uniforms.stone={value:i},n.rotation.x=-da/2;let s=n.onBeforeRender,r="";return n.onBeforeRender=function(o,a,c,...l){let u=c.matrixWorld.elements.join()+c.aspect+c.fov;r!==u&&(r=u,s.call(this,o,a,c,...l))},n}function F0(){return new Promise((i,e)=>{let t=document.createElement("script");t.src="./texturas-locales.js",t.onload=()=>{let n=window.stcLocalTextures;delete window.stcLocalTextures,t.remove(),n?i(n):e(new Error("Faltan las texturas locales"))},t.onerror=()=>e(new Error("No se pudo cargar "+t.src)),document.head.append(t)})}async function yh(i,e,t){let n=[],s=new Ws,r=location.protocol==="file:"?await F0():null,[o,a,c,l,u,h,p,d,g,_,m,f,b,w,x,T,A,E,I,...M]=await Promise.all(ku.map(de=>s.loadAsync(r?.[de]??de).then(gh))),v={"funda-targus-chromatic-15-16-celeste":w,"funda-targus-chromatic-15-16-gris":x};for(let de of[T,w,x])de.alphaTest=.38,de.vertexColors=!0,de.side=mt;let R=[A,E];for(let de of R)de.alphaTest=.46,de.side=mt;let L=R.map(de=>new hn({map:de.map,color:1576713,opacity:.27,transparent:!0,depthWrite:!1}));for(let de of M)de.alphaTest=.41,de.side=mt;let k=[h,p,d,g,_,m,f,b];for(let de of k)de.alphaTest=.39,de.side=mt;let N=k.map(de=>new hn({map:de.map,side:mt,alphaTest:.46,color:7565940})),z={newItems:k,rims:N,peripherals:M,material:T,fundas:v,pieces:{...dh,...fh},audio:R,shades:L},F=Xt(i,0,0,0),Y=[],G=[],ee=(de,ve,De,Ze,tt)=>{let C=Qe(de,w0,0,De/2,.025,ve,De,Ze);return C.userData=tt,Y.push(C),C},re=Xt(i,0,0,0);i.background=new Ge(8296914);let ue=new qs(16774374,16768430,1.57);i.add(ue),ha(i,new es(16773343,1.62),4,7,2),ha(i,new es(16770754,1.36),-4,3,-4);let pe=ms(1024,512,(de,ve,De)=>{ua(de,ve,De,["#fefefe","#747782","#212331","#e5d5ce","#8e8994"]);for(let Ze of[50,330,490,701,755,938])de.fillStyle="#ffffff",de.fillRect(Ze,62,Ze===330?100:34,239)}).map;pe.mapping=ts,i.environment=pe,i.environmentIntensity=.72,hh(F,o,a,c,l);let Ee=rh({art:ms,grad:ua,mat:Sn,lit:fa}),Oe=oh(F,{...cr,grad:ua,satin:ps},Ee);ih(F,cr,!1);let ze=ah(F,u,{...cr,satin:ps}),{fondo:Q,puerta:ne,perfil:fe,oro:Ae,oak:Me,luz:ke}=Ee;for(let de=0;de<6;de++){let[ve,De,Ze]=sh[de],tt=de<3?-1:1,C=tt*da/2,y=(ve+De)*.5,H=De-ve,q=H-.126,D=2.484,B=[.612,.602,.551,.561,.55,.55][de],K=D-Ze*B,X=Xt(F,ra*tt,0,y);X.rotation.y=-C;let ae=e.filter(U=>U.group===de);de===2&&ae.sort((U,te)=>Number(te.id.includes("teclado"))-Number(U.id.includes("teclado")));let he={a:C,idx:de,items:ae,width:q,top:D,bottom:K,step:B,front:ra-.595,along:y*tt,point:X.localToWorld(new O(0,1.54,.37))};G.push(he);let $=Xt(re,X.position.x,0,X.position.z);$.rotation.y=-C,ee(Xt($,0,D,.21),q+.12,.38,.4,{zone:he});let ie=q/2,ye=D+.18;Qe(X,Me,0,1.48,.048,H-.004,2.75,.365,.006);for(let U of[-1,1]){let te=U*(ie+.031);Qe(X,Me,te,1.481,.356,.061,2.748,.5,.006),nn(X,Ee.lateral,te,1.48,.607,.059,2.744),Qe(X,Ae,te+U*.028,1.48,.607,.004,2.742,.004),Qe(X,ke,U*(ie-.004),K+Ze*B/2,.271,.009,B*Ze,.02)}Qe(X,fe,0,.073,.203,q+.052,.146,.252);let be=K-.213,oe=4;for(let U=0;U<oe;U++){let te=q*((U+.5)/oe-.5);Qe(X,Me,te,.116+be/2,.4,q/oe-.004,be,.322,.005),nn(X,ne,te,.116+be/2,.562,q/oe-.006,be-.01),Qe(X,Ae,te,K-.127,.567,.16,.009,.019,.002)}Qe(X,Me,0,ye,.292,q,.36,.474,.009),nn(X,Ee.lateral,0,ye,.532,q,.36);let Le=I0(t[de],de,q);nn(X,Le.edge,0,ye,.535,q-.04,.304),nn(X,Le.face,0,ye,.539,q-.04,.304),Qe(X,ke,0,D,.391,q,.011,.311),Qe(X,Ae,0,D+.015,.534,q,.017,.016),nn(X,Oe,0,D-.011,.556,q,.115);for(let U=0;U<Ze;U++){let te=D-B*(U+1);nn(X,Q,0,te+B/2,.235,q,B),Qe(X,Me,0,te-.022,.389,q+.017,.048,.351,.008),Qe(X,Me,0,te-.039,.554,q+.034,.059,.027,.006),nn(X,Ee.canto,0,te-.039,.568,q+.022,.059),Qe(X,Ae,0,te-.016,.567,q+.018,.006,.009),Qe(X,ke,0,te-.068,.548,q,.012,.016),nn(X,Oe,0,te-.07,.569,q,.109),Qe(X,xh,0,te-.057,.439,q-.02,.014,.115);for(let me of[-1,1])Qe(X,ps,me*(ie-.017),te-.059,.367,.03,.031,.245,.006),Qe(X,_h,me*(ie-.017),te-.088,.247,.028,.09,.022,.004);let ce=me=>de===1?[0,3,7][me]:Math.round(ae.length*me/Ze),_e=ce(U),se=ce(U+1),j=q/(se-_e);for(let me=_e;me<se;me++){let Ue=(me-_e+.5)*j-q/2,Ke=ae[me],Xe=Xt(X,Ue,te+.004,.37),Ot=ds(Ke)[1],Ct=de!==0&&de!==1,kn=de===2&&Ke.id.includes("teclado")?.077:Ct?Math.max(.025,Math.min(.112,(B-.144-Ot)*.55)):0,zt=Math.min(j*.79,Math.max(.165,Ot+.064));Ct&&(Qe(Xe,oi,0,kn/2-.001,.015,zt,kn,.189,.011),Qe(Xe,ps,0,kn-.005,.015,zt+.001,.006,.19,.002),Qe(Xe,Zl,0,kn+.001,.015,zt-.009,.009,.179,.003));let Ai=Ct?kn+.006:0;ql(Xe,0,5e-4,.013,Math.min(j*.96,zt*1.36),.274);let xs=Xt(Xe,0,Ai,.019);Ct&&ql(xs,0,.001,.001,zt*.95,.168),U0(xs,Ke,Math.min(.8,j*.91),B-.108,z);let vs=Math.min(.37,j*.87);Qe(Xe,oi,0,-.048,.213,vs,.096,.024,.008),nn(Xe,P0(Ke,n),0,-.048,.226,vs-.013,.083),ee(Xt($,Ue,te-.098,.406),j*.99,B-.001,.38,{product:Ke,zone:he,offset:Ue,base:te,stand:te+.004+Ai,size:Ot})}}}re.updateMatrixWorld(),re.visible=!1;for(let de of Y)de.userData.point=de.getWorldPosition(new O);for(let de of G)de.focus=Y.find(ve=>ve.userData.product===de.items[Math.floor(de.items.length/2)]).userData.point;let dt=e.find(de=>de.id===ir),P=Xt(i,0,1.64,0),et=Xt(F,0,0,0);et.scale.x=1.22;let[Pe,...Ce]=us[ir];lh(et,P,{...cr,graphite:oi,satin:ps,bloom:Oe},M[Pe].map,Ce);let we=ee(Xt(re,0,1.15,0),.66,1.01,.63,{featured:dt});return re.updateMatrixWorld(),vh(F),i.add(N0(I.map)),{targets:Y,zones:G,spin:P,featured:dt,heroHit:we,neonTime:ze,actualizarEtiquetas(){for(let de of n)de()}}}var pa=[{id:"skullcandy-method-active",name:"Skullcandy Method Active",usd:59,description:"Up to 10 Hours of Battery + Rapid Charge IPX7 Sweat and Waterproof Secure FitFin\u2122 Ear Gels Magnetic Earbuds Encuentra tus aud\xEDfonos Contenido Aud\xEDfonos Method\xAE Active Wireless Earbuds Gomitas de Gel (S, M) Cable de Carga",group:1,images:["fotos/0-0.webp","fotos/0-1.webp","fotos/0-2.webp"]},{id:"skullcandy-jib-bluetooth",name:"Skullcandy Jib Bluetooth",usd:35.92,description:"Microfono Liviano Color: Negro c/verdeAgua CARACTER\xCDSTICAS LO MEJOR DEL BLUETOOTH\xAE Bluetooth te permite descubrir la libertad de recibir llamadas y escuchar tu m\xFAsica de forma inal\xE1mbrica. LISTOS PARA TODO Un micr\xF3fono y",group:1,images:["fotos/1-0.webp","fotos/1-1.webp","fotos/1-2.webp"]},{id:"skullcandy-jib-active-ipx4",name:"Skullcandy Jib + Active IPx4",usd:31.68,description:"Tecnolog\xEDa Bluetooth\xAE Wireless 8 horas de bater\xEDa Secure FitFin\u2122 Gels Resistente al agua y al sudor (IPX4) Control de llamad as y Tracks Activate Assistant",group:1,images:["fotos/2-0.webp","fotos/2-1.webp","fotos/2-2.webp"]},{id:"skullcandy-riff-blanco",name:"Skullcandy Riff Blanco",usd:71.15,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/3-0.webp","fotos/3-1.webp","fotos/3-2.webp"]},{id:"skullcandy-riff-gray-miami",name:"Skullcandy Riff Gray Miami",usd:69.24,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/4-0.webp","fotos/4-1.webp","fotos/4-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-m113",name:"Auricular Inalambrico+Traductor Idiomas M113",usd:24.05,description:"Auricular inal\xE1mbrico con funci\xF3n traductor de idiomas. Posee activaci\xF3n de por vida en la app. Distancia: 10m. Carga en 2hrs. Uso: 4-5 hrs. 40mAh. Interpretaci\xF3n simult\xE1nea. Asistente de reuniones.",group:1,images:["fotos/5-0.webp","fotos/5-1.webp","fotos/5-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-yyk-q65",name:"Auricular Inalambrico+ Traductor Idiomas YYK-Q65",usd:18.54,description:"Auricular Bluetooth + Traductor de idiomas. Distancia: 10m. Touch. Carga en 1.5hrs. Uso de m\xFAsica hasta 6hrs.",group:1,images:["fotos/6-0.webp","fotos/6-1.webp","fotos/6-2.webp"]},{id:"pendrive-lexar-s80-128gb",name:"Pendrive Lexar S80 128GB",usd:22.6,description:"Pendrive Lexar S80 JumpDri ve 128Gb USB 3.1 Lectura hasta 150 MB/s",group:3,images:["fotos/8-0.webp","fotos/8-1.webp","fotos/8-2.webp"]},{id:"pendrive-lexar-s60-64gb",name:"Pendrive Lexar S60 64GB",usd:9.35,description:"Pendrive Lexar S60 JUMPDRIVE 64 Gb USB 2.1",group:3,images:["fotos/9-0.webp","fotos/9-1.webp","fotos/9-2.webp"]},{id:"pendrive-sandisk-cruzer-blade-64gb",name:"Pendrive Sandisk Cruzer Blade 64GB",usd:12.58,description:"Pendrive Sandisk Cruzer Blade de 64GB.",group:3,images:["fotos/10-0.webp","fotos/10-1.webp","fotos/10-2.webp"]},{id:"pendrive-lexar-v40-64gb",name:"Pendrive Lexar V40 64GB",usd:11.33,description:"Pendrive Lexar V40 de 64GB.",group:3,images:["fotos/11-0.webp","fotos/11-1.webp","fotos/11-2.webp"]},{id:"mochila-targus-intellect-15-6-16l",name:'Mochila Targus Intellect 15-16 "',usd:17.16,description:'Mochila Targus Intellect 15-16 ".',group:0,images:["fotos/12-0.webp","fotos/12-1.webp","fotos/12-2.webp"]},{id:"mochila-targus-intellect-essential-15-6",name:"Mochila Targus Intellect Essential 15.6",usd:15.89,description:"Mochila con compartimiento especial para notebook hasta 15.6. Dise\xF1o compacto y elegante con tres bolsillos principales, incluyendo acceso lateral para la laptop. Liviana y c\xF3moda, con panel trasero de malla respirable y correas contorneadas para mejor distribuci\xF3n del peso.",group:0,images:["fotos/13-0.webp","fotos/13-1.webp","fotos/13-2.webp"]},{id:"mochila-targus-intellect-essential-carga-superior",name:"Mochila Targus Intellect Essential Carga Superior",usd:15.57,description:"Mochila Targus Intellect Essential Carga Superior.",group:0,images:["fotos/14-0.webp","fotos/14-1.webp","fotos/14-2.webp"]},{id:"mouse-logitech-m317c-chirpy-bird",name:"Mouse Logitech M317c Chirpy Bird",usd:24.66,description:"Mouse M317c CHIRPY BIRD DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniforme",group:2,images:["fotos/15-0.webp","fotos/15-1.webp","fotos/15-2.webp"]},{id:"mouse-logitech-m240-bluetooth",name:"Mouse Logitech M240 Bluetooth",usd:18.2,description:"Mouse M240 for Business Silencioso Bluetooth",group:2,images:["fotos/16-0.webp","fotos/16-1.webp","fotos/16-2.webp"]},{id:"mouse-logitech-m317c-floral",name:"Mouse Logitech M317c Floral",usd:24.66,description:"Dimensiones Mouse Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniform e de Logitech Resoluci\xF3n de sensor: 1000 dpi N\xFAmero de",group:2,images:["fotos/17-0.webp","fotos/17-1.webp","fotos/17-2.webp"]},{id:"mouse-logitech-m317c-golden-garden",name:"Mouse Logitech M317c Golden Garden",usd:24.66,description:"Mouse M317c GOLDEN GARDEN DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 m m Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico unifo",group:2,images:["fotos/18-0.webp","fotos/18-1.webp","fotos/18-2.webp"]},{id:"mouse-targus-mini",name:"Mouse Targus Mini",usd:5.51,description:"Mouse TRAGUS Mini Blue Trace Modelo: Amus75US Sensor Optico Con cable Adaptado a tus movimientos Este mouse es ideal para las personas que se movilizan constantemente para trabajar, ya que su dise\xF1o permite transportarlo",group:2,images:["fotos/19-0.webp","fotos/19-1.webp","fotos/19-2.webp"]},{id:"mouse-targus-w839",name:"Mouse Targus MTG W839",usd:5.85,description:"Es inal\xE1mbrico. Orientaci\xF3n de la mano: ambidiestro. Cuenta con 3 botones para un mayor control. Con sensor \xF3ptico. Resoluci\xF3n de 1200dpi.",group:2,images:["fotos/20-0.webp","fotos/20-1.webp","fotos/20-2.webp"]},{id:"alpinestar-remera-linea-combo-tee-talle-m",name:"Alpinestar Remera - Linea Combo Tee (talle M)",usd:13,description:"Alpinestar - Original - Remera color Blanco Linea Combo Tee Talle: M",group:5,images:["fotos/21-0.webp","fotos/21-1.webp","fotos/21-2.webp"]},{id:"gopro-bolsa-de-soportes-diversos",name:"Gopro Bolsa de soportes diversos",usd:26,description:"Ampl\xEDa tus opciones de montaje GoPro Un recurso muy pr\xE1ctico para soportes y piezas de recambio o repuesto Incluye soportes y accesorios de montaje para varios usos Incluye: Soporte adhesivo curvo Soporte adhesivo plano",group:5,images:["fotos/22-0.webp","fotos/22-1.webp","fotos/22-2.webp"]},{id:"gopro-carcasa-para-muneca",name:"Gopro carcasa para mu\xF1eca",usd:70.58,description:"CARCASA GOPRO DE MU\xD1ECA Ahdwh -301 100% ORIGINAL Lleva la GoPro en la mu\xF1eca como si fuera un re loj. Compatibilidad: HERO4 Black, HERO4 Silver, HERO3+ y HERO3. No es posible acceder a la funcionalidad de pantalla t\xE1ctil",group:5,images:["fotos/23-0.webp","fotos/23-1.webp","fotos/23-2.webp"]},{id:"gopro-soportes-removibles",name:"Gopro soportes removibles",usd:21.45,description:"Este paquete de soportes de instrumentos extra\xEDbles de GoPro le permite montar su GoPro HERO a su guitarra, bater\xEDa, tocadiscos, teclado u otros instrumentos para capturar im\xE1genes de inmersi\xF3n durante la pr\xE1ctica o el r",group:5,images:["fotos/24-0.webp","fotos/24-1.webp","fotos/24-2.webp"]},{id:"soporte-tv",name:"Soporte TV",usd:31.46,description:"Soporte de TV Universal \u2013 Resistente y F\xE1cil de Instalar Soporte para TV ideal para montar tu pantalla en la pared de forma segura y elegante. Compatible con la mayor\xEDa de televisores LED, LCD y Smart TV. Fabricado con m",group:5,images:["fotos/25-0.webp","fotos/25-1.webp"]},{id:"soporte-celular-moto-bici-wa1",name:"Soporte celular Moto-Bici wa1",usd:14.16,description:"Sporte para manillar de motos y bicicletas, hasta 6,5 pulgadas",group:5,images:["fotos/26-0.webp"]},{id:"aspiradora-solpadora-aire-portatil-hogar-auto",name:"Aspiradora Solpadora Aire Portatil Hogar Auto",usd:55.38,description:"Aspiradora inal\xE1mbrica de 3 velocidades con funci\xF3n de soplador. Paquete incluido: 1 aspiradora; 1 boquilla de succi\xF3n larga; 1 cepillo de boca plana; 1 boquilla de succi\xF3n gruesa; 1 boquilla de soplado corta; 1 cable USB; 1 manual de instrucciones.",group:5,images:["fotos/27-0.webp","fotos/27-1.webp","fotos/27-2.webp"]},{id:"cable-belkin-usd-to-microusb",name:"Cable Belkin USB to MicroUSB",usd:6.29,description:"Cable de carga y transferencia de datos Belkin con conexi\xF3n USB A a Micro -USB, ideal para smartphones, tablets, parlantes y otros dispositivos compatibles. Dise\xF1o flexible y resistente para uso diario sin complicaciones",group:4,images:["fotos/28-0.webp","fotos/28-1.webp","fotos/28-2.webp"]},{id:"cable-de-datos-carga-usb-a-to-type-c-oculus",name:"Cable de Datos-Carga USB-A to Type-C Oculus",usd:6.5,description:"Cable de datos para Mete Quest Oculus de alta velocidad Realidad Virtual",group:4,images:["fotos/29-0.webp","fotos/29-1.webp","fotos/29-2.webp"]},{id:"cable-hdmi-1-8-metros-ob80",name:"Cable HDMI 1.8 metros OB80",usd:11.8,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/30-0.webp","fotos/30-1.webp","fotos/30-2.webp"]},{id:"cable-hdmi-3-0-metros-ob80",name:"Cable HDMI 3.0 metros OB80",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/31-0.webp","fotos/31-1.webp","fotos/31-2.webp"]},{id:"cable-hdmi-3-0-metros-ob90",name:"Cable HDMI 3.0 metros OB90",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/32-0.webp","fotos/32-1.webp","fotos/32-2.webp"]},{id:"cable-hdmi-1-8-metros-ob360",name:"Cable HDMI 1.8 metros OB360",usd:15.6,description:"Conector HDMI con giro 360\xB0, ideal para TVs, consolas, laptops y proyectores. Permite conexi\xF3n flexible sin tensionar el cable, con transmisi\xF3n estable de audio y video en Full HD y 4K. Perfecto para espacios reducidos y \xE1ngulos dif\xEDciles.",group:4,images:["fotos/33-0.webp","fotos/33-1.webp","fotos/33-2.webp"]},{id:"cable-hdmi-3-0-metros-ob360",name:"Cable HDMI 3.0 metros OB360",usd:15.73,description:"Conector giratorio 360\xB0, ideal para conectar televisores, consolas, laptops y proyectores con comodidad y sin tensionar el cable. Ofrece excelente transmisi\xF3n d e audio y video digital en alta definici\xF3n, con una conexi\xF3",group:4,images:["fotos/34-0.webp","fotos/34-1.webp","fotos/34-2.webp"]},{id:"Cable carga-datos USB to Type C",name:"Cable carga-datos USB to Type C",usd:15.73,description:"Cable para carga y datos 480 MBPS sporte para carga rapida 1.0m ",group:4,images:["fotos/35-0.webp","fotos/35-1.webp","fotos/35-2.webp"]},{id:"cable-datos-carga-soporte",name:"Cable Datos_Carga Soporte",usd:10.4,description:"Cable de Carga Rapida 2 en 1 con Base. Tipo C a Tipo C, 240W, soporte para telefono.",group:4,images:["fotos/36-0.webp","fotos/36-1.webp","fotos/36-2.webp"]},{id:"cable-carga-con-luz",name:"Cable Carga con Luz",usd:1.3,description:"USB to Tipo C, USB2.0. Compatible con reproductor de MP3 / MP4, consola, camara, telefono movil, multimedia, auricular y reloj inteligente.",group:4,images:["fotos/37-0.webp","fotos/37-1.webp","fotos/37-2.webp"]},{id:"estuche-multicable",name:"Estuche Multicable",usd:2.42,description:"Juego de cables mini estuche, 6 en 1 cable de datos set caja de almacenamiento 60W Digital USB Tipo C.",group:4,images:["fotos/38-0.webp","fotos/38-1.webp","fotos/38-2.webp"]},{id:"mini-teclado-plegable",name:"Mini Teclado Plegable",usd:19.12,description:"Teclado plegable con multiples dispositivos. Conexion inalambrica BT, compatible con dispositivos con Bluetooth. Ultra delgado.",group:2,images:["fotos/39-0.webp","fotos/39-1.webp","fotos/39-2.webp"]},{id:"smartwatch-inteligente-h59",name:"Smartwatch Inteligente H59",usd:37.99,description:"SmartBand H59, diseno deportivo y minimalista. Monitoreo deportivo, control de salud, resistente al agua, medicion de oxigeno en sangre y monitor de ritmo cardiaco.",group:5,images:["fotos/40-0.webp","fotos/40-1.webp","fotos/40-2.webp"]},{id:"smartwatch-tank-m1",name:"Smartwatch Tank M1",usd:58.44,description:"Reloj inteligente TANK M1 con cronografo, despertador, reserva de energia, control remoto, rastreador de sueno, actividad fisica, pasometro, recordatorio de llamadas y mensajes, rastreador de frecuencia cardiaca y resistencia 3ATM.",group:5,images:["fotos/41-0.webp","fotos/41-1.webp","fotos/41-2.webp"]},{id:"mochila-targus-intellect-advanced-15-6",name:"Mochila Targus Intellect Advanced 15.6",usd:21.85,description:"Mochila pr\xE1ctica y elegante para uso diario. Ideal para trabajo, viajes o salidas, combina estilo y funcionalidad. Cuenta con compartimiento acolchado para notebook que brinda protecci\xF3n segura durante el traslado.",group:0,images:["fotos/42-0.webp","fotos/42-1.webp","fotos/42-2.webp"]},{id:"mochila-targus-intellect-advanced-nuevomodelo",name:"Mochila Targus Intellect Advanced NuevoModelo",usd:20.59,description:"Mochila Targus Intellect Advanced NuevoModelo.",group:0,images:["fotos/43-0.webp","fotos/43-1.webp","fotos/43-2.webp"]},{id:"mochila-targus-sport-15-6",name:"Mochila Targus Sport 15.6",usd:37.23,description:"Mochila deportiva 15.6, dise\xF1ada para profesionales en movimiento. Liviana, c\xF3moda y moderna, cuenta con bolsillo frontal con cremallera, compartimientos para botellas, manija reforzada, correas contorneadas y detalles reflectantes para mayor visibilidad.",group:0,images:["fotos/44-0.webp","fotos/44-1.webp","fotos/44-2.webp"]},{id:"mochila-targus-ascend-16",name:'Mochila Targus Ascend 16"',usd:31.46,description:"Compartimento principal amplio con soporte suspendido para notebook, compatible con notebooks de 15 a 16 pulgadas. Bolsillo frontal oculto de acceso r\xE1pido. Bolsillo de seguridad oculto en la parte baja del panel trasero. Bolsillo especial para Notebook. Dos bolsillos laterales para botellas de agua. Correas de hombro contorneadas y ajustables, y manija superior reforzada.",group:0,images:["fotos/45-0.webp","fotos/45-1.webp","fotos/45-2.webp"]},{id:"mochila-targus-geolite-essential-15-16",name:'Mochila Targus Geolite Essential 15-16"',usd:20.21,description:'La mochila GeoLite EcoSmart Essentials de 15-16" ofrece una protecci\xF3n pr\xE1ctica en un dise\xF1o estilizado. El panel trasero acolchado y las correas ajustables para los hombros a\xF1aden comodidad personal. Bolsillo frontal con cremallera ofrece un f\xE1cil acceso a los accesorios. Con su exterior resistente al agua y su interior respetuoso con el medio ambiente, esta mochila ofrece estilo, funcionalidad y sostenibilidad, manteni\xE9ndote a ti y a tu equipo preparados para el largo plazo.',group:0,images:["fotos/46-0.webp","fotos/46-1.webp","fotos/46-2.webp"]},{id:"mochila-targus-geolite-advanced-ecosmart-16",name:'Mochila Targus Geolite Advanced EcoSmart 16"',usd:37.01,description:'EcoSmart. Compartimento espec\xEDfico para port\xE1til con soporte multiajuste para port\xE1tiles de 14-16". Gran compartimento principal secundario. Amplia organizaci\xF3n con dos bolsillos delanteros de acceso r\xE1pido con cremallera y un bolsillo interior de malla. Dos pr\xE1cticos bolsillos para botellas de agua.',group:0,images:["fotos/47-0.webp","fotos/47-1.webp","fotos/47-2.webp"]},{id:"teclado-plegable-ergo",name:"Teclado Inalambrico Targus Plegable Negro",usd:22.65,description:"Despliega este teclado ligero de bolsillo, alimentado por una bater\xEDa recargable con autonom\xEDa de 36 horas, y estar\xE1s listo para todo durante muchas horas seguidas. Dotado de un dise\xF1o ergon\xF3mico dividido que permite una posici\xF3n natural de las mu\xF1ecas, evitando as\xED tener que forzar las manos y las mu\xF1ecas a enderezarse. Gracias a la fiable conexi\xF3n Bluetooth 5.1, empareja y guarda tu smartphone iOS, Android o Windows, tablet o port\xE1til.",group:2,images:["fotos/48-0.webp","fotos/48-1.webp","fotos/48-2.webp"]},{id:"mochila-targus-city-16-negro",name:'Mochila Targus City 16" Negro',usd:19.9,description:"La Targus City es una mochila negra de 22 litros dise\xF1ada para transportar ordenadores port\xE1tiles. Llevar accesorios tecnol\xF3gicos de forma segura y organizada. Con un dise\xF1o moderno y profesional, es ideal para estudiantes, profesionales y viajeros que necesitan un accesorio funcional y duradero en su rutina diaria.",group:0,images:["fotos/49-0.webp","fotos/49-1.webp","fotos/49-2.webp"]},{id:"mochila-targus-classic-negra-16",name:'Mochila Targus Classic Negra 16"',usd:39.33,description:'Mochila Targus Classic Negra 16".',group:0,images:["fotos/50-0.webp","fotos/50-1.webp","fotos/50-2.webp"]},{id:"mouse-logitech-m170-negro",name:"Mouse Logitech M170 Negro",usd:9,description:"Mouse Logitech M170 Negro.",group:2,images:["fotos/51-0.webp","fotos/51-1.webp","fotos/51-2.webp"]},{id:"teclado-logitech-k250-inalambrico-negro",name:"Teclado Logitech K250 Bluetooth Negro",usd:19.37,description:"Teclado inal\xE1mbrico con conexi\xF3n Bluetooth. Color negro.",group:2,images:["fotos/52-0.webp","fotos/52-1.webp","fotos/52-2.webp"]},{id:"teclado-logitech-k270-espanol-negro",name:"Teclado Logitech K270 Espa\xF1ol Negro",usd:20.24,description:"Teclado Logitech K270 Espa\xF1ol Negro. Distribuci\xF3n en espa\xF1ol con tecla \xD1.",group:2,images:["fotos/53-0.webp","fotos/53-1.webp","fotos/53-2.webp"]},{id:"mochila-targus-terra-ecosmart-15-16",name:'Mochila Targus Terra EcoSmart 16"',usd:34.09,description:"La mochila complementa tu look profesional a la vez que te permite hacer la transici\xF3n sin problemas a los senderos los fines de semana. Protege tu equipo mientras te mueves por las abarrotadas calles de la ciudad gracias a los cierres antirrobo integrados en los bolsillos principales. Cuenta con cubierta para la lluvia y arn\xE9s frontal para el casco. Con un forro interior fabricado con materiales reciclados, esta mochila se ha dise\xF1ado para proteger tus objetos esenciales y el medio ambiente. Duradera y cuidadosamente dise\xF1ada, te permite seguir aventur\xE1ndote con estilo durante a\xF1os.",group:0,images:["fotos/54-0.webp","fotos/54-1.webp","fotos/54-2.webp"]},{id:"mochila-targus-avila-15-16",name:'Mochila Targus Avila 15-16"',usd:57.19,description:'La mochila \xC1vila de 15-16" es perfecta para llevar a diario y atraer todas las miradas. Cremallera para el port\xE1til que mantiene tu tecnolog\xEDa segura, adem\xE1s de un compartimento principal secundario con multitud de bolsillos para una organizaci\xF3n sin esfuerzo. Un bolsillo oculto en la parte posterior a\xF1ade una capa de seguridad para tus objetos de valor, mientras que las correas acolchadas ajustables para los hombros te ofrecen comodidad incluso en los d\xEDas m\xE1s largos. Herrajes met\xE1licos de primera calidad con detalles de piel vegana. Fabricado con 14 botellas de agua recicladas y otros materiales reciclados.',group:0,images:["fotos/55-0.webp","fotos/55-1.webp","fotos/55-2.webp"]},{id:"funda-targus-intellect-pocket-negra-16",name:'Funda Targus Intellect Pocket Negra 16"',usd:13.42,description:'Funda Targus Intellect Pocket Negra 16".',group:0,images:["fotos/56-0.webp","fotos/56-1.webp","fotos/56-2.webp"]},{id:"funda-targus-puffer-negra",name:"Funda Targus Puffer Negra",usd:24.93,description:"Funda Targus Puffer Negra.",group:0,images:["fotos/57-0.webp","fotos/57-1.webp","fotos/57-2.webp"]},{id:"funda-targus-puffer-azul",name:"Funda Targus Puffer Azul",usd:24.93,description:"Funda Targus Puffer Azul.",group:0,images:["fotos/58-0.webp","fotos/58-1.webp","fotos/58-2.webp"]},{id:"cargador-de-auto-targus-dual",name:"Cargador de Auto Targus Dual",usd:6.5,description:"Con sus dos puertos USB-A pod\xE9s cargar dos dispositivos a la vez desde la toma del auto. Ideal para compartir con tu acompa\xF1ante.",group:5,images:["fotos/59-0.webp","fotos/59-1.webp","fotos/59-2.webp","fotos/59-3.webp"]},{id:"cargador-de-auto-blanco",name:"Cargador de Auto Blanco",usd:2.6,description:"Cargador compacto con un puerto USB-A. Conectalo a la toma del auto y us\xE1 tu cable USB para cargar el celular durante el viaje.",group:5,images:["fotos/60-0.webp","fotos/60-1.webp","fotos/60-2.webp"]},{id:"funda-targus-chromatic-15-16-celeste",name:"Funda Targus Chromatic Sleeve Celeste",usd:28.93,description:"Interior suave y cierre. Para la mayor\xEDa de las notebooks de hasta 15\u2033 y tambi\xE9n para MacBook Pro de 16\u2033.",group:0,images:["fotos/61-0.webp","fotos/61-1.webp","fotos/61-2.webp","fotos/61-3.webp"]},{id:"funda-targus-chromatic-15-16-gris",name:"Funda Targus Chromatic Sleeve Gris",usd:28.93,description:"Funda con cierre para llevar la notebook en la mochila. Consultanos las medidas de tu equipo para confirmar si entra.",group:0,images:["fotos/62-0.webp","fotos/62-1.webp","fotos/62-2.webp","fotos/62-3.webp"]},{id:"memoria-sandisk-ultra-32gb-clase-10",name:"Memoria SanDisk Ultra microSDHC 32 GB Clase 10",usd:14.51,description:"Tarjeta microSDHC de 32 GB para guardar fotos y videos. Incluye adaptador SD para usarla en lectores compatibles.",group:3,images:["fotos/63-0.webp","fotos/63-1.webp","fotos/63-2.webp"]},{id:"memoria-sandisk-ultra-64gb-clase-10",name:"Memoria SanDisk Ultra microSDXC 64 GB Clase 10",usd:18.67,description:"Tarjeta microSDXC de 64 GB para ampliar el espacio de tu equipo. Incluye adaptador SD para lectores compatibles con SDXC.",group:3,images:["fotos/64-0.webp","fotos/64-1.webp","fotos/64-2.webp"]},{id:"pendrive-sandisk-cruzer-glide-3-0-32gb",name:"Pendrive SanDisk Cruzer Glide 3.0 32 GB",usd:19.98,description:"Pendrive de 32 GB con conector USB 3.0 retr\xE1ctil. Deslizalo para guardar el conector sin necesidad de una tapa.",group:3,images:["fotos/65-0.webp","fotos/65-1.webp","fotos/65-2.webp","fotos/65-3.webp"]}];var{sin:Yt,cos:sn,PI:ur,hypot:qt,atan2:gs}=Math,wn=Ut.clamp,hr=i=>gs(Yt(i),sn(i)),_s=eh(pa,(...i)=>Ei(...i));ju();var Ei=i=>_s.catalog(Math.max(-1,i));O0().catch(i=>{console.error(i),Fe("loading").innerHTML='<strong>No se pudo iniciar el recorrido 3D.</strong><button class="act" id="alt">Abrir cat\xE1logo de productos</button>',Fe("plaza").hidden=!0,Fe("alt").onclick=()=>_s.catalog(),Fe("hint").hidden=!0});async function O0(){let i=Fe("world"),e=Fe("feature"),t=Fe("markers"),n=Fe("tip"),s=new Fs,r=new jo({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new bt(53,1,.04,55),a=new Zs,c=new We,{targets:l,zones:u,spin:h,featured:p,neonTime:d,actualizarEtiquetas:g}=await yh(s,pa,zn),_=nh(u,l,fe,_s.openItem),m=new Set,f=matchMedia("(prefers-reduced-motion: reduce)").matches,b={x:0,z:6.45,y:1.68,a:0,pitch:-.035},w=!1,x=null,T=-1,A=null,E=null,I=!0,M,v,R,L=!0;qu(()=>{g(),A&&_.select(T,A),R=null,n.hidden=!0,I=!0});let k=.32,N=0,z=0,F=0,Y=performance.now(),G=0,ee=1;function re(){return wn(2*Math.atan(.82/o.aspect)*180/ur,47,104)}function ue(){return wn(2*Math.atan(1.04/o.aspect)*180/ur,62,88)}function pe(D){b.fov=o.fov=D,o.updateProjectionMatrix()}function Ee(){M=innerWidth,v=innerHeight,o.aspect=M/v,ee=Math.min(devicePixelRatio,1.6,Math.sqrt(23e5/(M*v))),r.setPixelRatio(ee),r.setSize(M,v,!1),pe(w?ue():re()),I=!0,(T>=0||T===-3)&&!L&&fe(T,A,!0)}function Oe(D,B=null){T=D,A=B,_s.select(D),_.select(D,B),L=!1,I=!0,Fe("hint").hidden=D!==-3,n.hidden=!0,R=null}let ze=1.84,Q=6.45;function ne(D,B){let K=Math.abs(Yt(D)),X=sn(D),ae=Math.min(Q,3.89/Math.max(.001,K));if(X>0){let $=3.06*K+4.48*X,ie=3.06*X-4.48*K;Math.abs(ie)<.71&&(ae=Math.min(ae,$-Math.sqrt(.71*.71-ie*ie)))}return Math.min(ae,B)}function fe(D,B=null,K=!1){let X=T;Oe(D,B),m.clear();let ae=D===-2;w=ae;let he=D<0?ur:u[D].a,$=D===-3,ie=D>=0?_.framing(D,B,M,v):null,ye=(ie?.offset??0)+(u[D]?.along??0),be=$?wn(2*Math.atan(.33/o.aspect)*180/ur,45,82):ie?ie.lens:ae?ue():re(),oe=$?2.26:ie?qt(ie.front,ye):ae?2.32:6.45,Le=gs(b.x,-b.z),U=D===-1||$?0:he,te=hr(he+gs(ye,ie?.front??1)-Le),ce=hr(U-b.a);x={time:0,duration:K||f?0:(B&&X===D?.48:.6)+Math.max(Math.abs(te)*.36,Math.abs(ce)*.23),move:j=>{pe(Ut.lerp(_e.fov,be,j));let me=Le+te*j,Ue=ne(me,Ut.lerp(se,oe,j));b.x=Ue*Yt(me),b.z=-Ue*sn(me),b.y=Ut.lerp(_e.y,$?2.04:ie?ie.eye:1.68,j),b.a=_e.a+ce*j,b.pitch=Ut.lerp(_e.pitch,$?-.216:ie?0:ae?.151:-.035,j)},end:()=>{L=D===-1}};let _e={...b},se=qt(b.x,b.z)}Ei=fe,Ee();function Ae(){!location.hash&&T!==-1&&fe(-1,null,!0),location.hash==="#mochilas"&&fe(0,null,!0),location.hash==="#audio"&&fe(1,null,!0),location.hash==="#destacado"&&fe(-3,null,!0),location.hash==="#perifericos"&&fe(2,null,!0),["#memorias","#pendrives","#almacenamiento"].includes(location.hash)&&fe(3,null,!0),location.hash==="#cables"&&fe(4,null,!0),location.hash==="#accesorios"&&fe(5,null,!0),location.hash==="#plaza"&&fe(-2,null,!0)}Ae();let Me=pa.find(D=>D.id===new URLSearchParams(location.search).get("producto"));Me&&fe(Me.group,Me,!0),addEventListener("hashchange",Ae),addEventListener("resize",Ee);let ke=(D,B,K)=>new O(D,B,K);function dt(D,B,K){let X=document.createElement("button");return X.className=B,X.title=D,X.setAttribute("aria-label",D),X.innerHTML=B==="floor"?at("up"):"+",t.append(X),X.onclick=K,X}let P=u.map(D=>dt("Ir a "+zn[D.idx],"spot",()=>Ei(D.idx))),et=[-1,1].map(D=>({v:ke(2.22,.01,1.39),s:D,b:dt("Avanzar por la "+(D<0?"izquierda":"derecha"),"floor",()=>ve(2.82*D,.18))}));et[0].v.x*=-1;let Pe=new O;function Ce(D,B,K=!0,X=24){Pe.copy(B).project(o);let ae=(Pe.x+1)*M/2,he=(1-Pe.y)*v/2,$=K&&Pe.z<1&&Pe.z>0&&ae>X&&ae<M-X&&he>65&&he<v-91;D.hidden=!$,$&&(D.style.left=ae+"px",D.style.top=he+"px")}function we(){let D=L&&!x,B=qt(b.x,b.z),K=Fe("hint").querySelector("span"),X=T===-3;K.dataset.hero!==String(X)&&(K.dataset.hero=String(X),K.textContent=X?"Arrastr\xE1 el mouse para girarlo \xB7 Toc\xE1 para ver la ficha":"Arrastr\xE1 para mirar \xB7 Toc\xE1 el piso para avanzar");let he=L&&(o.aspect<.72||o.aspect<1.08&&v>620)?o.aspect<.72?-.82:-1.13:.955;Ce(e,ke(0,he,0),!x&&T<0&&B>2.7,100);let $=M<660,ie=M/v;for(let ye of u){let be=P[ye.idx],oe=ye.point.clone();oe.y=.495,Ce(be,oe,D&&(!$||ye.idx===2||ye.idx===3))}for(let{b:ye,s:be,v:oe}of et)oe.x=be*($?1.49:2.63),oe.z=$?.99:1.25,Ce(ye,oe,D&&ie>.6)}e.onclick=()=>_s.openItem(p);function de(D,B){let K=qt(D,B)||.001,X=ne(gs(D,-B),wn(K,ze,Q))/K;b.x=D*X,b.z=B*X,I=!0}function ve(D,B){let K=qt(D,B);if(K<1.3){Ei(-1);return}let X=gs(D,-B),ae=wn(K,ze+.1,Q),he={...b},$=qt(b.x,b.z),ie=gs(b.x,-b.z),ye=hr(X-ie);Oe(-1);let be=Math.abs(ye)<ur*.5&&Math.min(ae,$)*sn(ye/2)>ze;x={time:0,duration:f?0:wn(.32+qt(D-b.x,B-b.z)*.105,.4,1.65),move:oe=>{let Le=Ut.lerp($,ae,oe);be?de(Ut.lerp(he.x,ae*Yt(X),oe),Ut.lerp(he.z,-ae*sn(X),oe)):de(Le*Yt(ie+oe*ye),-Le*sn(ie+oe*ye)),b.pitch=he.pitch*(1-oe)-.04*oe}}}let De=new Ft(new O(0,1,0),0);function Ze(D,B){c.set(2*D/M-1,1-2*B/v),a.setFromCamera(c,o);let K=a.intersectObjects(l,!1)[0],X=a.ray.intersectPlane(De,new O);if(K&&!K.object.userData.featured)for(let ae of[-1,1]){let he=new Kn(ke(ae*3.06,1.17,-4.48),.48),$=a.ray.intersectSphere(he,new O);if($&&$.distanceTo(o.position)<K.distance)return}if(K&&(!X||K.distance<X.distanceTo(o.position)))return K.object.userData;if(X&&qt(X.x,X.z)<=6.3)return{floor:X}}function tt(D,B){let K=Ze(D,B);K&&(K.featured||K.product?(x=null,_s.openItem(K.product||K.featured)):K.zone?Ei(K.zone.idx):K.floor&&ve(K.floor.x,K.floor.z))}function C(D){let B=Ze(D.clientX,D.clientY),K=B?.product||B?.featured;if(i.style.cursor=B?"pointer":"grab",n.hidden=!!x||K===A||!K&&!B?.zone,n.hidden){R=null;return}if(R!==B){R=B;let ae=!!B.product&&M>=580&&qt(b.x-B.point.x,b.z-B.point.z)<4.5;n.classList.toggle("photo",ae);let he=K?On(K.name)+"<b>"+mn(K)+"</b>"+rr(K):"Ir a "+zn[B.zone.idx];n.innerHTML=ae?ta(K)+"<div>"+he+"</div>":he}let X=n.classList.contains("photo")?48:16;n.style.left=wn(D.clientX+X+n.offsetWidth<M-8?D.clientX+X:D.clientX-X-n.offsetWidth,8,M-n.offsetWidth-8)+"px",n.style.top=wn(D.clientY-n.offsetHeight-14,8,v-n.offsetHeight-8)+"px"}i.onpointerdown=D=>{D.button!==0||E||(i.setPointerCapture(D.pointerId),E={id:D.pointerId,x:D.clientX,y:D.clientY,a:b.a,pitch:b.pitch,spin:Ze(D.clientX,D.clientY)?.featured,angle:k},n.hidden=!0)},i.onmousemove=D=>{!E&&!D.sourceCapabilities?.firesTouchEvents&&C(D)},i.onpointermove=D=>{if(!E||E.id!==D.pointerId)return;let B=D.clientX-E.x,K=D.clientY-E.y;!E.moved&&qt(B,K)<5||(E.moved||(x=null,E.spin||Oe(-1),E.moved=!0,i.style.cursor="grabbing"),E.spin?(k=E.angle+B*.013,z=performance.now()+2800):(b.a=E.a-B*2.18/Math.min(1040,M),b.pitch=wn(E.pitch+K*1.38/v,-.71,.61)),I=!0)},i.onpointerup=D=>{if(E?.id!==D.pointerId)return;let B=!E.moved;E=null,i.style.cursor="grab",B&&tt(D.clientX,D.clientY)},i.onpointercancel=()=>E=null,i.onpointerleave=()=>n.hidden=!0,i.addEventListener("wheel",D=>{if(D.preventDefault(),D.ctrlKey||!D.deltaY||x&&T>=0)return;if(A&&D.deltaY>0){Ei(T);return}let B=Ze(D.clientX,D.clientY),K=B?.product;if(K&&D.deltaY<0&&(T>=0||qt(b.x-B.point.x,b.z-B.point.z)<4.5)){K!==A&&Ei(K.group,K);return}if(A)return;x=null,Oe(-1);let X=wn(-D.deltaY*.006,-.65,.65);de(b.x+Yt(b.a)*X,b.z-sn(b.a)*X)},{passive:!1});let y=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];addEventListener("keydown",D=>{if(!(!y.includes(D.code)||document.querySelector("dialog[open]")||D.ctrlKey||D.metaKey||D.altKey)&&(D.preventDefault(),!D.repeat))if(x=null,Oe(-1),m.add(D.code),D.code==="ArrowLeft"||D.code==="ArrowRight")b.a+=D.code==="ArrowLeft"?-.06:.06;else{let B=H("ArrowUp","KeyW")-H("ArrowDown","KeyS"),K=H("KeyD")-H("KeyA");de(b.x+.1*(B*Yt(b.a)+K*sn(b.a)),b.z+.1*(-B*sn(b.a)+K*Yt(b.a)))}}),addEventListener("keyup",D=>m.delete(D.code)),addEventListener("blur",()=>{E=null,m.clear()});let H=(...D)=>Number(D.some(B=>m.has(B)));function q(D){requestAnimationFrame(q);let B=Math.min(.09,(D-Y)/1e3);if(Y=D,document.querySelector("dialog[open]")){m.clear(),n.hidden=!0;return}if(x){x.time+=B;let $=x.duration?Math.min(1,x.time/x.duration):1;x.move($*$*(3-2*$)),I=!0,$>=1&&(x.end?.(),x=null)}if(m.size){b.a+=B*1.62*(H("ArrowRight")-H("ArrowLeft"));let $=H("ArrowUp","KeyW")-H("ArrowDown","KeyS"),ie=H("KeyD")-H("KeyA"),ye=B*2.62/Math.max(1,qt($,ie));de(b.x+(Yt(b.a)*$+sn(b.a)*ie)*ye,b.z+(-sn(b.a)*$+Yt(b.a)*ie)*ye)}let K=w?ue():re();T===-1&&!x&&!L&&Math.abs(b.fov-K)>.05&&(pe(Ut.lerp(b.fov,K,Math.min(1,B*6))),I=!0),T===-1&&!x&&!L&&Math.abs(b.y-1.68)>.001&&(b.y=Ut.lerp(b.y,1.68,Math.min(1,B*7)),I=!0),I&&(o.position.set(b.x,b.y,b.z),o.rotation.set(b.pitch,-b.a,0,"YXZ"),o.updateMatrixWorld(),we());let X=-(b.x*Yt(b.a)-b.z*sn(b.a))/qt(b.x,b.z),ae=!f&&!E?.spin&&D>z&&X>.16&&D-G>=32,he=!f&&T<0&&Math.abs(hr(b.a))<1.23&&D-G>=40;if(!(!I&&!ae&&!he)){if(f||(d.value=D*.001),he&&!ae&&(G=D),ae){let $=Math.min(.065,(D-G)/1e3);N+=$*.43,k+=hr(.32+.44*Yt(N)-k)*$*3.8,G=D}h.rotation.y=k,h.position.y=1.64+.009*Yt(N*2),r.render(s,o),I=!1,F++===0&&(Fe("loading").hidden=!0)}}requestAnimationFrame(q)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
