(()=>{var su=0,El=1,ru=2;var Al=1,ou=2,Mn=3,Fn=0,Tt=1,dt=2,zn=0,xi=1,Ei=2,Cl=3,Rl=4,au=5,Qn=100,lu=101,cu=102,uu=103,hu=104,du=200,fu=201,pu=202,mu=203,oo=204,ao=205,gu=206,_u=207,xu=208,vu=209,yu=210,bu=211,Mu=212,Su=213,wu=214,Lo=0,Do=1,Uo=2,vi=3,No=4,Fo=5,Bo=6,Oo=7,Il=0,Tu=1,Eu=2,kn=0,Au=1,Cu=2,Ru=3,Iu=4,Pu=5,Lu=6,Du=7;var Pl=300,Ai=301,Ci=302,ms=303,zo=304,vr=306,es=1e3,jn=1001,ts=1002,Kt=1003,Uu=1004;var yr=1005;var un=1006,ko=1007;var oi=1008;var pn=1009,Ll=1010,Dl=1011,gs=1012,Vo=1013,ai=1014,Sn=1015,li=1016,Go=1017,Ho=1018,_s=1020,Ul=35902,Nl=35899,Fl=1021,Bl=1022,en=1023,ns=1026,xs=1027,Ol=1028,Wo=1029,zl=1030,Xo=1031;var qo=1033,br=33776,Mr=33777,Sr=33778,wr=33779,Yo=35840,Zo=35841,Jo=35842,$o=35843,Ko=36196,jo=37492,Qo=37496,ea=37808,ta=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ua=37818,ha=37819,da=37820,fa=37821,pa=36492,ma=36494,ga=36495,_a=36283,xa=36284,va=36285,ya=36286;var Vs=2300,lo=2301,so=2302,pl=2400,ml=2401,gl=2402;var Nu=3200,Fu=3201;var kl=0,Bu=1,Vn="",Lt="srgb",yi="srgb-linear",Gs="linear",nt="srgb";var _i=7680;var _l=519,Ou=512,zu=513,ku=514,Vl=515,Vu=516,Gu=517,Hu=518,Wu=519,xl=35044;var Gl="300 es",ln=2e3,Hs=2001;var Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,Bs=Math.PI/180,is=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Hl(i,e){return(i%e+e)%e}function fd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Os(i,e,t){return(1-t)*i+t*e}function md(i,e,t,n){return Os(i,e,1-Math.exp(-t*n))}function gd(i,e=1){return e-Math.abs(Hl(i,e*2)-e)}function _d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yd(i,e){return i+Math.random()*(e-i)}function bd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Lc=i);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*Bs}function wd(i){return i*is}function Td(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt={DEG2RAD:Bs,RAD2DEG:is,generateUUID:Ri,clamp:Je,euclideanModulo:Hl,mapLinear:fd,inverseLerp:pd,lerp:Os,damp:md,pingpong:gd,smoothstep:_d,smootherstep:xd,randInt:vd,randFloat:yd,randFloatSpread:bd,seededRandom:Md,degToRad:Sd,radToDeg:wd,isPowerOfTwo:Td,ceilPowerOfTwo:Ed,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:Cd,normalize:Pt,denormalize:ji},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==p||c!==d||u!==g){let m=1-a,f=l*p+c*d+u*g+h*_,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let E=Math.sqrt(y),T=Math.atan2(E,f*v);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let x=a*v;if(l=l*m+p*x,c=c*m+d*x,u=u*m+g*x,h=h*m+_*x,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*p,e[t+1]=l*g+u*p+c*h-a*d,e[t+2]=c*g+u*d+a*p-l*h,e[t+3]=u*g-a*h-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"YZX":this._x=p*u*h+c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h-p*d*g;break;case"XZY":this._x=p*u*h-c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new U,Dc=new On,Ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],d=n[5],g=n[8],_=s[0],m=s[3],f=s[6],v=s[1],y=s[4],x=s[7],E=s[2],T=s[5],I=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*y+l*T,r[6]=o*f+a*x+l*I,r[1]=c*_+u*v+h*E,r[4]=c*m+u*y+h*T,r[7]=c*f+u*x+h*I,r[2]=p*_+d*v+g*E,r[5]=p*m+d*y+g*T,r[8]=p*f+d*x+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,p=a*l-u*r,d=c*r-o*l,g=t*h+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new Ze;function Wl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=ss("canvas");return i.style.display="block",i}var Uc={};function rs(i){i in Uc||(Uc[i]=!0,console.warn(i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var je=Rd();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zi,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zi===void 0&&(zi=ss("canvas")),zi.width=e.width,zi.height=e.height;let s=zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Id=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xa(s[o].image)):r.push(Xa(s[o]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,qa=new U,Ut=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=un,o=oi,a=en,l=pn,c=i.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ri(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Pl;Ut.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(f+1)/2,T=(u+p)/4,I=(h+_)/4,R=(g+m)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=I/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(p-u)/v,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ut(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ws=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Or.subVectors(this.max,Ls),ki.subVectors(e.a,Ls),Vi.subVectors(e.b,Ls),Gi.subVectors(e.c,Ls),Xn.subVectors(Vi,ki),qn.subVectors(Gi,Vi),fi.subVectors(ki,Gi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];return!Ya(t,ki,Vi,Gi,Or)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,ki,Vi,Gi,Or))?!1:(zr.crossVectors(Xn,qn),t=[zr.x,zr.y,zr.z],Ya(t,ki,Vi,Gi,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new U,new U,new U,new U,new U,new U,new U,new U],rn=new U,Br=new ei,ki=new U,Vi=new U,Gi=new U,Xn=new U,qn=new U,fi=new U,Ls=new U,Or=new U,zr=new U,pi=new U;function Ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ld=new ei,Ds=new U,Za=new U,ti=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Za)),this.expandByPoint(Ds.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pn=new U,Ja=new U,kr=new U,Yn=new U,$a=new U,Vr=new U,Ka=new U,Xs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ja.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Ja);let r=e.distanceTo(t)*.5,o=-this.direction.dot(kr),a=Yn.dot(this.direction),l=-Yn.dot(kr),c=Yn.lengthSq(),u=Math.abs(1-o*o),h,p,d,g;if(u>0)if(h=o*l-a,p=o*a-l,g=r*u,h>=0)if(p>=-g)if(p<=g){let _=1/u;h*=_,p*=_,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ja).addScaledVector(kr,p),d}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){$a.subVectors(t,e),Vr.subVectors(n,e),Ka.crossVectors($a,Vr);let o=this.direction.dot(Ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);let l=a*this.direction.dot(Vr.crossVectors(Yn,Vr));if(l<0)return null;let c=a*this.direction.dot($a.cross(Yn));if(c<0||l+c>o)return null;let u=-a*Yn.dot(Ka);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,p,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,p,d,g,_,m)}set(e,t,n,s,r,o,a,l,c,u,h,p,d,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*h,g=c*u,_=c*h;t[0]=p+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*h,g=c*u,_=c*h;t[0]=p-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-p*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=p-_*h}else if(e.order==="XZY"){let p=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Ud)}lookAt(e,t,n){let s=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Zn.crossVectors(n,kt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Zn.crossVectors(n,kt)),Zn.normalize(),Gr.crossVectors(kt,Zn),s[0]=Zn.x,s[4]=Gr.x,s[8]=kt.x,s[1]=Zn.y,s[5]=Gr.y,s[9]=kt.y,s[2]=Zn.z,s[6]=Gr.z,s[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],d=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],y=n[7],x=n[11],E=n[15],T=s[0],I=s[4],R=s[8],S=s[12],b=s[1],P=s[5],D=s[9],G=s[13],N=s[2],B=s[6],z=s[10],K=s[14],W=s[3],k=s[7],Q=s[11],he=s[15];return r[0]=o*T+a*b+l*N+c*W,r[4]=o*I+a*P+l*B+c*k,r[8]=o*R+a*D+l*z+c*Q,r[12]=o*S+a*G+l*K+c*he,r[1]=u*T+h*b+p*N+d*W,r[5]=u*I+h*P+p*B+d*k,r[9]=u*R+h*D+p*z+d*Q,r[13]=u*S+h*G+p*K+d*he,r[2]=g*T+_*b+m*N+f*W,r[6]=g*I+_*P+m*B+f*k,r[10]=g*R+_*D+m*z+f*Q,r[14]=g*S+_*G+m*K+f*he,r[3]=v*T+y*b+x*N+E*W,r[7]=v*I+y*P+x*B+E*k,r[11]=v*R+y*D+x*z+E*Q,r[15]=v*S+y*G+x*K+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],d=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*a*p+n*c*p+s*a*d-n*l*d)+_*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+f*(-s*a*u-t*l*h+t*a*p+s*o*h-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],d=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=h*m*c-_*p*c+_*l*d-a*m*d-h*l*f+a*p*f,y=g*p*c-u*m*c-g*l*d+o*m*d+u*l*f-o*p*f,x=u*_*c-g*h*c+g*a*d-o*_*d-u*a*f+o*h*f,E=g*h*l-u*_*l-g*a*p+o*_*p+u*a*m-o*h*m,T=t*v+n*y+s*x+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return e[0]=v*I,e[1]=(_*p*r-h*m*r-_*s*d+n*m*d+h*s*f-n*p*f)*I,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*f+n*l*f)*I,e[3]=(h*l*r-a*p*r-h*s*c+n*p*c+a*s*d-n*l*d)*I,e[4]=y*I,e[5]=(u*m*r-g*p*r+g*s*d-t*m*d-u*s*f+t*p*f)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*I,e[7]=(o*p*r-u*l*r+u*s*c-t*p*c-o*s*d+t*l*d)*I,e[8]=x*I,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*f-t*h*f)*I,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*f+t*a*f)*I,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*I,e[12]=E*I,e[13]=(u*_*s-g*h*s+g*n*p-t*_*p-u*n*m+t*h*m)*I,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*I,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*p+t*a*p)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,p=r*c,d=r*u,g=r*h,_=o*u,m=o*h,f=a*h,v=l*c,y=l*u,x=l*h,E=n.x,T=n.y,I=n.z;return s[0]=(1-(_+f))*E,s[1]=(d+x)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(p+f))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+y)*I,s[9]=(m-v)*I,s[10]=(1-(p+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),a=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],on.copy(this);let c=1/r,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ln,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ln)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new U,on=new at,Dd=new U(0,0,0),Ud=new U(1,1,1),Zn=new U,Gr=new U,kt=new U,Bc=new at,Oc=new On,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,zc=new U,Wi=new On,Ln=new at,Hr=new U,Us=new U,Fd=new U,Bd=new On,kc=new U(1,0,0),Vc=new U(0,1,0),Gc=new U(0,0,1),Hc={type:"added"},Od={type:"removed"},Xi={type:"childadded",child:null},ja={type:"childremoved",child:null},Ct=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new hn,n=new On,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ze}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Us,Hr,this.up):Ln.lookAt(Hr,Us,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new U,Dn=new U,Qa=new U,Un=new U,qi=new U,Yi=new U,Wc=new U,el=new U,tl=new U,nl=new U,il=new st,sl=new st,rl=new st,Kn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),Dn.subVectors(n,t),Qa.subVectors(e,t);let o=an.dot(an),a=an.dot(Dn),l=an.dot(Qa),c=Dn.dot(Dn),u=Dn.dot(Qa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),Dn.subVectors(e,t),an.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),an.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qi.subVectors(s,n),Yi.subVectors(r,n),el.subVectors(e,n);let l=qi.dot(el),c=Yi.dot(el);if(l<=0&&c<=0)return t.copy(n);tl.subVectors(e,s);let u=qi.dot(tl),h=Yi.dot(tl);if(u>=0&&h<=u)return t.copy(s);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(qi,o);nl.subVectors(e,r);let d=qi.dot(nl),g=Yi.dot(nl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Yi,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Wc.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Wc,a);let f=1/(m+_+p);return o=_*f,a=p*f,t.copy(n).addScaledVector(qi,o).addScaledVector(Yi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Hl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ol(o,r,e+1/3),this.g=ol(o,r,e),this.b=ol(o,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return je.workingToColorSpace(At.copy(this),e),Math.round(Je(At.r*255,0,255))*65536+Math.round(Je(At.g*255,0,255))*256+Math.round(Je(At.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(At.copy(this),t);let n=At.r,s=At.g,r=At.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Lt){je.workingToColorSpace(At.copy(this),e);let t=At.r,n=At.g,s=At.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Wr);let n=Os(Jn.h,Wr.h,t),s=Os(Jn.s,Wr.s,t),r=Os(Jn.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Ye;Ye.NAMES=Yu;var zd=0,ni=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=xi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=ao,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new U,Xr=new Se,kd=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}};var qs=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=0,$t=new at,al=new Ct,Zi=new U,Vt=new ei,Ns=new ei,Mt=new U,ht=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wl(e)?Ys:qs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Vt.min,Ns.min),Vt.expandByPoint(Mt),Mt.addVectors(Vt.max,Ns.max),Vt.expandByPoint(Mt)):(Vt.expandByPoint(Ns.min),Vt.expandByPoint(Ns.max))}Vt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mt.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(e,c),Mt.add(Zi)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let c=new U,u=new U,h=new U,p=new Se,d=new Se,g=new Se,_=new U,m=new U;function f(R,S,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(p),g.sub(p);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(_),a[S].add(_),a[b].add(_),l[R].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,S=v.length;R<S;++R){let b=v[R],P=b.start,D=b.count;for(let G=P,N=P+D;G<N;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new U,x=new U,E=new U,T=new U;function I(R){E.fromBufferAttribute(s,R),T.copy(E);let S=a[R];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(T,S);let P=x.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,S=v.length;R<S;++R){let b=v[R],P=b.start,D=b.count;for(let G=P,N=P+D;G<N;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let f=0;f<u;f++)p[g++]=c[d++]}return new Dt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new at,mi=new Xs,qr=new ti,qc=new U,Yr=new U,Zr=new U,Jr=new U,ll=new U,$r=new U,Yc=new U,Kr=new U,_t=class extends Ct{constructor(e=new ht,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ll.fromBufferAttribute(h,e),o?$r.addScaledVector(ll,u):$r.addScaledVector(ll.sub(t),u))}t.add($r)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(qr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(qr,qc)===null||mi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),mi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,E=y;x<E;x+=3){let T=a.getX(x),I=a.getX(x+1),R=a.getX(x+2);s=jr(this,f,e,n,c,u,h,T,I,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=jr(this,o,e,n,c,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,E=y;x<E;x+=3){let T=x,I=x+1,R=x+2;s=jr(this,f,e,n,c,u,h,T,I,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let v=m,y=m+1,x=m+2;s=jr(this,o,e,n,c,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gd(i,e,t,n,s,r,o,a){let l;if(e.side===Tt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Fn,a),l===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function jr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Yr),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Jr);let u=Gd(i,e,t,n,Yr,Zr,Jr,Yc);if(u){let h=new U;Kn.getBarycoord(Yc,Yr,Zr,Jr,h),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,l,c,h,new Se)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,l,c,h,new Se)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new U,materialIndex:0};Kn.getNormal(Yr,Zr,Jr,p.normal),u.face=p,u.barycoord=h}return u}var yn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function g(_,m,f,v,y,x,E,T,I,R,S){let b=x/I,P=E/R,D=x/2,G=E/2,N=T/2,B=I+1,z=R+1,K=0,W=0,k=new U;for(let Q=0;Q<z;Q++){let he=Q*P-G;for(let pe=0;pe<B;pe++){let Ee=pe*b-D;k[_]=Ee*v,k[m]=he*y,k[f]=N,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[f]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(pe/I),h.push(1-Q/R),K+=1}}for(let Q=0;Q<R;Q++)for(let he=0;he<I;he++){let pe=p+he+B*Q,Ee=p+he+B*(Q+1),Fe=p+(he+1)+B*(Q+1),ce=p+(he+1)+B*Q;l.push(pe,Ee,ce),l.push(Ee,Fe,ce),W+=6}a.addGroup(d,W,S),d+=W,p+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var ba={clone:Ii,merge:Rt},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zs=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new U,Zc=new Se,Jc=new Se,St=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,Jc),t.subVectors(Jc,Zc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,$i=1,fo=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Ji,$i,e,t);s.layers=this.layers,this.add(s);let r=new St(Ji,$i,e,t);r.layers=this.layers,this.add(r);let o=new St(Ji,$i,e,t);o.layers=this.layers,this.add(o);let a=new St(Ji,$i,e,t);a.layers=this.layers,this.add(a);let l=new St(Ji,$i,e,t);l.layers=this.layers,this.add(l);let c=new St(Ji,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends Ut{constructor(e=[],t=Ai,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},po=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:zn});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=un),new fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cn=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $s=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cl=new U,Yd=new U,Zd=new Ze,Bt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cl.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new ti,Jd=new Se(.5,.5),Qr=new U,cs=class{constructor(e=new Bt,t=new Bt,n=new Bt,s=new Bt,r=new Bt,o=new Bt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],p=r[6],d=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,f-g,E-v).normalize(),s[1].setComponents(c+o,d+u,f+g,E+v).normalize(),s[2].setComponents(c+a,d+h,f+_,E+y).normalize(),s[3].setComponents(c-a,d-h,f-_,E-y).normalize(),n)s[4].setComponents(l,p,m,x).normalize(),s[5].setComponents(c-l,d-p,f-m,E-x).normalize();else if(s[4].setComponents(c-l,d-p,f-m,E-x).normalize(),t===ln)s[5].setComponents(c+l,d+p,f+m,E+x).normalize();else if(t===Hs)s[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=Jd.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends Ut{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends Ut{constructor(e,t,n=ai,s,r,o,a=Kt,l=Kt,c,u=ns,h=1){if(u!==ns&&u!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qs=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var bi=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,u=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],d=[],g=0,_=[],m=n/2,f=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(d,2));function v(){let x=new U,E=new U,T=0,I=(t-e)/n;for(let R=0;R<=r;R++){let S=[],b=R/r,P=b*(t-e)+e;for(let D=0;D<=s;D++){let G=D/s,N=G*l+a,B=Math.sin(N),z=Math.cos(N);E.x=P*B,E.y=-b*n+m,E.z=P*z,h.push(E.x,E.y,E.z),x.set(B,I,z).normalize(),p.push(x.x,x.y,x.z),d.push(G,1-b),S.push(g++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let b=_[S][R],P=_[S+1][R],D=_[S+1][R+1],G=_[S][R+1];(e>0||S!==0)&&(u.push(b,P,G),T+=3),(t>0||S!==r-1)&&(u.push(P,D,G),T+=3)}c.addGroup(f,T,0),f+=T}function y(x){let E=g,T=new Se,I=new U,R=0,S=x===!0?e:t,b=x===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let N=D/s*l+a,B=Math.cos(N),z=Math.sin(N);I.x=S*z,I.y=m*b,I.z=S*B,h.push(I.x,I.y,I.z),p.push(0,b,0),T.x=B*.5+.5,T.y=z*.5*b+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){let G=E+D,N=P+D;x===!0?u.push(N,N+1,G):u.push(N+1,N,G),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ht=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new at;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},us=class extends Ht{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*h+this.aX,c=p*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends us{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var eo=new U,ul=new ql,hl=new ql,dl=new ql,hs=class extends Ht{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),c=eo);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ul.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,_,m),hl.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,_,m),dl.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),hl.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),dl.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(ul.calc(l),hl.calc(l),dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $c(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function $d(i,e){let t=1-i;return t*t*e}function Kd(i,e){return 2*(1-i)*i*e}function jd(i,e){return i*i*e}function zs(i,e,t,n){return $d(i,e)+Kd(i,t)+jd(i,n)}function Qd(i,e){let t=1-i;return t*t*t*e}function ef(i,e){let t=1-i;return 3*t*t*i*e}function tf(i,e){return 3*(1-i)*i*i*e}function nf(i,e){return i*i*i*e}function ks(i,e,t,n,s){return Qd(i,e)+ef(i,t)+tf(i,n)+nf(i,s)}var er=class extends Ht{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,s.x,r.x,o.x,a.x),ks(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Ht{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,s.x,r.x,o.x,a.x),ks(e,s.y,r.y,o.y,a.y),ks(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tr=class extends Ht{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Ht{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Ht{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends Ht{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y),zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends Ht{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set($c(a,l.x,c.x,u.x,h.x),$c(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},xo=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:hs,CubicBezierCurve:er,CubicBezierCurve3:go,EllipseCurve:us,LineCurve:tr,LineCurve3:_o,QuadraticBezierCurve:nr,QuadraticBezierCurve3:ir,SplineCurve:sr}),vo=class extends Ht{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xo[s.type]().fromJSON(s))}return this}},Mi=class extends vo{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new nr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new er(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new us(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bn=class extends Mi{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mi().fromJSON(s))}return this}};function sf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=cf(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let p=t;p<s;p+=t){let d=i[p],g=i[p+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return rr(r,o,t,a,l,c,0),o}function Zu(i,e,t,n,s){let r;if(s===yf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kc(o/n|0,i[o],i[o+1],r);return r&&ds(r,r.next)&&(ar(r),r=r.next),r}function Si(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ds(t,t.next)||mt(t.prev,t,t.next)===0)){if(ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&pf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?of(i,n,s,r):rf(i)){e.push(l.i,i.i,c.i),ar(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=af(Si(i),e),rr(i,e,t,n,s,r,2)):o===2&&lf(i,e,t,n,s,r):rr(Si(i),e,t,n,s,r,1);break}}}function rf(i){let e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=d&&Fs(s,a,r,l,o,c,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function of(i,e,t,n){let s=i.prev,r=i,o=i.next;if(mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,p=o.y,d=Math.min(a,l,c),g=Math.min(u,h,p),_=Math.max(a,l,c),m=Math.max(u,h,p),f=vl(d,g,e,t,n),v=vl(_,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=f&&x&&x.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Fs(a,u,l,h,c,p,y.x,y.y)&&mt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Fs(a,u,l,h,c,p,x.x,x.y)&&mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Fs(a,u,l,h,c,p,y.x,y.y)&&mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Fs(a,u,l,h,c,p,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function af(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ds(n,s)&&$u(n,t,t.next,s)&&or(n,s)&&or(s,n)&&(e.push(n.i,t.i,s.i),ar(t),ar(t.next),t=i=s),t=t.next}while(t!==i);return Si(t)}function lf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_f(o,a)){let l=Ku(o,a);o=Si(o,o.next),l=Si(l,l.next),rr(o,e,t,n,s,r,0),rr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Zu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gf(c))}s.sort(uf);for(let r=0;r<s.length;r++)t=hf(s[r],t);return t}function uf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hf(i,e){let t=df(i,e);if(!t)return e;let n=Ku(t,i);return Si(n,n.next),Si(t,t.next)}function df(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ds(i,t))return t;do{if(ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ju(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);or(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&ff(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function ff(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function pf(i,e,t,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mf(s)}function mf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ju(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ju(i,e,t,n,s,r,o,a)}function _f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xf(i,e)&&(or(i,e)&&or(e,i)&&vf(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||ds(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ds(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){let s=no(mt(i,e,t)),r=no(mt(i,e,n)),o=no(mt(t,n,i)),a=no(mt(t,n,e));return!!(s!==r&&o!==a||s===0&&to(i,t,e)||r===0&&to(i,n,e)||o===0&&to(t,i,n)||a===0&&to(t,e,n))}function to(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function no(i){return i>0?1:i<0?-1:0}function xf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function or(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function vf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ku(i,e){let t=yl(i.i,i.x,i.y),n=yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kc(i,e,t,n){let s=yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bl=class{static triangulate(e,t,n=2){return sf(e,t,n)}},vn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jc(e),Qc(n,e);let o=e.length;t.forEach(jc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Qc(n,t[l]);let a=bl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wi=class i extends ht{constructor(e=new bn([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:bf,y,x=!1,E,T,I,R;f&&(y=f.getSpacedPoints(u),x=!0,p=!1,E=f.computeFrenetFrames(u,!1),T=new U,I=new U,R=new U),p||(m=0,d=0,g=0,_=0);let S=a.extractPoints(c),b=S.shape,P=S.holes;if(!vn.isClockWise(b)){b=b.reverse();for(let se=0,oe=P.length;se<oe;se++){let j=P[se];vn.isClockWise(j)&&(P[se]=j.reverse())}}function G(se){let j=10000000000000001e-36,le=se[0];for(let ge=1;ge<=se.length;ge++){let _e=ge%se.length,de=se[_e],Oe=de.x-le.x,ke=de.y-le.y,A=Oe*Oe+ke*ke,M=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(le.x),Math.abs(le.y)),H=j*M*M;if(A<=H){se.splice(_e,1),ge--;continue}le=de}}G(b),P.forEach(G);let N=P.length,B=b;for(let se=0;se<N;se++){let oe=P[se];b=b.concat(oe)}function z(se,oe,j){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(oe,j)}let K=b.length;function W(se,oe,j){let le,ge,_e,de=se.x-oe.x,Oe=se.y-oe.y,ke=j.x-se.x,A=j.y-se.y,M=de*de+Oe*Oe,H=de*A-Oe*ke;if(Math.abs(H)>Number.EPSILON){let ee=Math.sqrt(M),L=Math.sqrt(ke*ke+A*A),V=oe.x-Oe/ee,ne=oe.y+de/ee,$=j.x-A/L,be=j.y+ke/L,we=(($-V)*A-(be-ne)*ke)/(de*A-Oe*ke);le=V+de*we-se.x,ge=ne+Oe*we-se.y;let ae=le*le+ge*ge;if(ae<=2)return new Se(le,ge);_e=Math.sqrt(ae/2)}else{let ee=!1;de>Number.EPSILON?ke>Number.EPSILON&&(ee=!0):de<-Number.EPSILON?ke<-Number.EPSILON&&(ee=!0):Math.sign(Oe)===Math.sign(A)&&(ee=!0),ee?(le=-Oe,ge=de,_e=Math.sqrt(M)):(le=de,ge=Oe,_e=Math.sqrt(M/2))}return new Se(le/_e,ge/_e)}let k=[];for(let se=0,oe=B.length,j=oe-1,le=se+1;se<oe;se++,j++,le++)j===oe&&(j=0),le===oe&&(le=0),k[se]=W(B[se],B[j],B[le]);let Q=[],he,pe=k.concat();for(let se=0,oe=N;se<oe;se++){let j=P[se];he=[];for(let le=0,ge=j.length,_e=ge-1,de=le+1;le<ge;le++,_e++,de++)_e===ge&&(_e=0),de===ge&&(de=0),he[le]=W(j[le],j[_e],j[de]);Q.push(he),pe=pe.concat(he)}let Ee;if(m===0)Ee=vn.triangulateShape(B,P);else{let se=[],oe=[];for(let j=0;j<m;j++){let le=j/m,ge=d*Math.cos(le*Math.PI/2),_e=g*Math.sin(le*Math.PI/2)+_;for(let de=0,Oe=B.length;de<Oe;de++){let ke=z(B[de],k[de],_e);Z(ke.x,ke.y,-ge),le===0&&se.push(ke)}for(let de=0,Oe=N;de<Oe;de++){let ke=P[de];he=Q[de];let A=[];for(let M=0,H=ke.length;M<H;M++){let ee=z(ke[M],he[M],_e);Z(ee.x,ee.y,-ge),le===0&&A.push(ee)}le===0&&oe.push(A)}}Ee=vn.triangulateShape(se,oe)}let Fe=Ee.length,ce=g+_;for(let se=0;se<K;se++){let oe=p?z(b[se],pe[se],ce):b[se];x?(I.copy(E.normals[0]).multiplyScalar(oe.x),T.copy(E.binormals[0]).multiplyScalar(oe.y),R.copy(y[0]).add(I).add(T),Z(R.x,R.y,R.z)):Z(oe.x,oe.y,0)}for(let se=1;se<=u;se++)for(let oe=0;oe<K;oe++){let j=p?z(b[oe],pe[oe],ce):b[oe];x?(I.copy(E.normals[se]).multiplyScalar(j.x),T.copy(E.binormals[se]).multiplyScalar(j.y),R.copy(y[se]).add(I).add(T),Z(R.x,R.y,R.z)):Z(j.x,j.y,h/u*se)}for(let se=m-1;se>=0;se--){let oe=se/m,j=d*Math.cos(oe*Math.PI/2),le=g*Math.sin(oe*Math.PI/2)+_;for(let ge=0,_e=B.length;ge<_e;ge++){let de=z(B[ge],k[ge],le);Z(de.x,de.y,h+j)}for(let ge=0,_e=P.length;ge<_e;ge++){let de=P[ge];he=Q[ge];for(let Oe=0,ke=de.length;Oe<ke;Oe++){let A=z(de[Oe],he[Oe],le);x?Z(A.x,A.y+y[u-1].y,y[u-1].x+j):Z(A.x,A.y,h+j)}}}X(),J();function X(){let se=s.length/3;if(p){let oe=0,j=K*oe;for(let le=0;le<Fe;le++){let ge=Ee[le];fe(ge[2]+j,ge[1]+j,ge[0]+j)}oe=u+m*2,j=K*oe;for(let le=0;le<Fe;le++){let ge=Ee[le];fe(ge[0]+j,ge[1]+j,ge[2]+j)}}else{for(let oe=0;oe<Fe;oe++){let j=Ee[oe];fe(j[2],j[1],j[0])}for(let oe=0;oe<Fe;oe++){let j=Ee[oe];fe(j[0]+K*u,j[1]+K*u,j[2]+K*u)}}n.addGroup(se,s.length/3-se,0)}function J(){let se=s.length/3,oe=0;F(B,oe),oe+=B.length;for(let j=0,le=P.length;j<le;j++){let ge=P[j];F(ge,oe),oe+=ge.length}n.addGroup(se,s.length/3-se,1)}function F(se,oe){let j=se.length;for(;--j>=0;){let le=j,ge=j-1;ge<0&&(ge=se.length-1);for(let _e=0,de=u+m*2;_e<de;_e++){let Oe=K*_e,ke=K*(_e+1),A=oe+le+Oe,M=oe+ge+Oe,H=oe+ge+ke,ee=oe+le+ke;re(A,M,H,ee)}}}function Z(se,oe,j){l.push(se),l.push(oe),l.push(j)}function fe(se,oe,j){Ae(se),Ae(oe),Ae(j);let le=s.length/3,ge=v.generateTopUV(n,s,le-3,le-2,le-1);C(ge[0]),C(ge[1]),C(ge[2])}function re(se,oe,j,le){Ae(se),Ae(oe),Ae(le),Ae(oe),Ae(j),Ae(le);let ge=s.length/3,_e=v.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);C(_e[0]),C(_e[1]),C(_e[3]),C(_e[1]),C(_e[2]),C(_e[3])}function Ae(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function C(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xo[s.type]().fromJSON(s)),new i(n,e.options)}},bf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],p=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-h),new Se(p,1-g),new Se(_,1-f)]:[new Se(a,1-l),new Se(u,1-h),new Se(d,1-g),new Se(m,1-f)]}};function Mf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var lr=class i extends ht{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new U,p=new Se,d=new U,g=new U,_=new U,m=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,d.x=f*1,d.y=-m,d.z=f*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=t;v++){let y=n+v*u*s,x=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*x,h.y=e[T].y,h.z=e[T].x*E,o.push(h.x,h.y,h.z),p.x=v/t,p.y=T/(e.length-1),a.push(p.x,p.y);let I=l[3*T+0]*x,R=l[3*T+1],S=l[3*T+0]*E;c.push(I,R,S)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,E=x,T=x+e.length,I=x+e.length+1,R=x+1;r.push(E,T,R),r.push(I,R,T)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,p=t/l,d=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let v=f*p-o;for(let y=0;y<c;y++){let x=y*h-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,x=v+c*(f+1),E=v+1+c*(f+1),T=v+1+c*f;d.push(y,x,T),d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cr=class i extends ht{constructor(e=new bn([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(u){let h=s.length/3,p=u.extractPoints(t),d=p.shape,g=p.holes;vn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];vn.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=vn.triangulateShape(d,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];d=d.concat(v)}for(let m=0,f=d.length;m<f;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=_.length;m<f;m++){let v=_[m],y=v[0]+h,x=v[1]+h,E=v[2]+h;n.push(y,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Sf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ii=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,p=new U,d=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,x=0;f===0&&o===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let T=E/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),m.push(T+x,1-y),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=u[f][v+1],x=u[f][v],E=u[f+1][v],T=u[f+1][v+1];(f!==0||o>0)&&d.push(y,x,T),(f!==n-1||l<Math.PI)&&d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,h=new U,p=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hr=class i extends ht{constructor(e=new ir(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Se,u=new U,h=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(d,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),f()}function m(y){u=e.getPointAt(y/t,u);let x=o.normals[y],E=o.binormals[y];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,R=Math.sin(I),S=-Math.cos(I);l.x=S*x.x+R*E.x,l.y=S*x.y+R*E.y,l.z=S*x.z+R*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let E=(s+1)*(y-1)+(x-1),T=(s+1)*y+(x-1),I=(s+1)*y+x,R=(s+1)*(y-1)+x;g.push(E,T,R),g.push(T,I,R)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var fn=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dr=class extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yo=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ml:r=e,a=2*t-n;break;case gl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:o=e,l=2*n-t;break;case gl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,v=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let E=0;E!==a;++E)r[E]=f*o[u+E]+v*o[c+E]+y*o[l+E]+x*o[h+E];return r}},So=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*u;return r}},wo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return so}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&wf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===so,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,p=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[p+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=lo;var si=class extends Wt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Vs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="color";var Eo=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var Ao=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends Wt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Vs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ro=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ju=new Ro,fs=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki=new WeakMap,Io=class extends fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ro.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ki.get(o);h===void 0&&(h=[],Ki.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ss("img");function l(){u(),t&&t(this);let h=Ki.get(this)||[];for(let p=0;p<h.length;p++){let d=h[p];d.onLoad&&d.onLoad(this)}Ki.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ro.remove(`image:${e}`);let p=Ki.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(h)}Ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var pr=class extends fs{constructor(e){super(e)}load(e,t,n,s){let r=new Ut,o=new Io(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gr=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fl=new at,eu=new U,tu=new U,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _r=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sl=class extends Ml{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Po=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yl="\\[\\]\\.:\\/",Tf=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Ef="[^"+Yl.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Cf=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Pf=new RegExp("^"+Af+Cf+Rf+If+"$"),Lf=["material","materials","bones","map"],wl=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=wl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $1=new Float32Array(1);var nu=new at,xr=class{constructor(e,t,n=0,s=1/0){this.ray=new Xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new as,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nu),this}intersectObject(e,t=!0,n=[]){return Tl(e,this,n,t),n.sort(iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tl(e[s],this,n,t);return n.sort(iu),n}};function iu(i,e){return i.distance-e.distance}function Tl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tl(r[o],e,t,!0)}}function Jl(i,e,t,n){let s=Df(n);switch(t){case Fl:return i*e;case Ol:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case Xo:return i*e*2/s.components*s.byteLength;case Bl:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case qo:return i*e*4/s.components*s.byteLength;case br:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _a:case xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(i){switch(i){case pn:case Ll:return{byteLength:1,components:1};case gs:case Dl:case li:return{byteLength:2,components:1};case Go:case Ho:return{byteLength:2,components:4};case ai:case Vo:case Sn:return{byteLength:4,components:1};case Ul:case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Mh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vf(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,y0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Gf,alphahash_pars_fragment:Hf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:qf,alphatest_pars_fragment:Yf,aomap_fragment:Zf,aomap_pars_fragment:Jf,batching_pars_vertex:$f,batching_vertex:Kf,begin_vertex:jf,beginnormal_vertex:Qf,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:up,common:hp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:yp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ep,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Bp,lights_phong_pars_fragment:Op,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:om,normal_pars_fragment:am,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:vm,dithering_pars_fragment:ym,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:wm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Im,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Fm,uv_pars_fragment:Bm,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:km,background_vert:Vm,background_frag:Gm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Zm,distanceRGBA_vert:Jm,distanceRGBA_frag:$m,equirect_vert:Km,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:e0,meshbasic_vert:t0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:o0,meshnormal_vert:a0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:u0,meshphysical_vert:h0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:v0,sprite_frag:y0},Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},wn={basic:{uniforms:Rt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Rt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Rt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Rt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Rt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Rt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Rt([Re.points,Re.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Rt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Rt([Re.common,Re.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Rt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Rt([Re.sprite,Re.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Rt([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Rt([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};wn.physical={uniforms:Rt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Ma={r:0,b:0,g:0},Pi=new hn,b0=new at;function M0(i,e,t,n,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,u,h=null,p=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,E=g(y);E===null?f(a,l):E&&E.isColor&&(f(E,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===vr)?(u===void 0&&(u=new _t(new yn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Ii(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Pi.copy(x.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Pi)),u.material.toneMapped=je.getTransfer(E.colorSpace)!==nt,(h!==E||p!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,p=E.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new _t(new dn(2,2),new wt({name:"BackgroundMaterial",uniforms:Ii(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(E.colorSpace)!==nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Ma,Xl(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:_,addToRenderList:m,dispose:v}}function S0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,P,D,G,N){let B=!1,z=h(G,D,P);r!==z&&(r=z,c(r.object)),B=d(b,G,D,N),B&&g(b,G,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(b,P,D,G),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,P,D){let G=D.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let B=N[P.id];B===void 0&&(B={},N[P.id]=B);let z=B[G];return z===void 0&&(z=p(l()),B[G]=z),z}function p(b){let P=[],D=[],G=[];for(let N=0;N<t;N++)P[N]=0,D[N]=0,G[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,P,D,G){let N=r.attributes,B=P.attributes,z=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let Q=N[W],he=B[W];if(he===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),Q===void 0||Q.attribute!==he||he&&Q.data!==he.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function g(b,P,D,G){let N={},B=P.attributes,z=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let Q=B[W];Q===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let he={};he.attribute=Q,Q&&Q.data&&(he.data=Q.data),N[W]=he,z++}r.attributes=N,r.attributesNum=z,r.index=G}function _(){let b=r.newAttributes;for(let P=0,D=b.length;P<D;P++)b[P]=0}function m(b){f(b,0)}function f(b,P){let D=r.newAttributes,G=r.enabledAttributes,N=r.attributeDivisors;D[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),N[b]!==P&&(i.vertexAttribDivisor(b,P),N[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let D=0,G=P.length;D<G;D++)P[D]!==b[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function y(b,P,D,G,N,B,z){z===!0?i.vertexAttribIPointer(b,P,D,N,B):i.vertexAttribPointer(b,P,D,G,N,B)}function x(b,P,D,G){_();let N=G.attributes,B=D.getAttributes(),z=P.defaultAttributeValues;for(let K in B){let W=B[K];if(W.location>=0){let k=N[K];if(k===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let Q=k.normalized,he=k.itemSize,pe=e.get(k);if(pe===void 0)continue;let Ee=pe.buffer,Fe=pe.type,ce=pe.bytesPerElement,X=Fe===i.INT||Fe===i.UNSIGNED_INT||k.gpuType===Vo;if(k.isInterleavedBufferAttribute){let J=k.data,F=J.stride,Z=k.offset;if(J.isInstancedInterleavedBuffer){for(let fe=0;fe<W.locationSize;fe++)f(W.location+fe,J.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let fe=0;fe<W.locationSize;fe++)y(W.location+fe,he/W.locationSize,Fe,Q,F*ce,(Z+he/W.locationSize*fe)*ce,X)}else{if(k.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)f(W.location+J,k.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let J=0;J<W.locationSize;J++)y(W.location+J,he/W.locationSize,Fe,Q,he*ce,he/W.locationSize*J*ce,X)}}else if(z!==void 0){let Q=z[K];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(W.location,Q);break;case 3:i.vertexAttrib3fv(W.location,Q);break;case 4:i.vertexAttrib4fv(W.location,Q);break;default:i.vertexAttrib1fv(W.location,Q)}}}}v()}function E(){R();for(let b in n){let P=n[b];for(let D in P){let G=P[D];for(let N in G)u(G[N].object),delete G[N];delete P[D]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let D in P){let G=P[D];for(let N in G)u(G[N].object),delete G[N];delete P[D]}delete n[b.id]}function I(b){for(let P in n){let D=n[P];if(D[b.id]===void 0)continue;let G=D[b.id];for(let N in G)u(G[N].object),delete G[N];delete D[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function w0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==en&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==pn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Sn&&!R)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bt,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||s;return s=p,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,y=v*4,x=f.clippingState||null;l.value=x,x=u(g,p,y,d);for(let E=0;E!==y;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=d+_*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function A0(i){let e=new WeakMap;function t(o,a){return a===ms?o.mapping=Ai:a===zo&&(o.mapping=Ci),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ms||a===zo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new po(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=4,Qu=[.125,.215,.35,.446,.526,.582],Ui=20,$l=new _r,eh=new Ye,Kl=null,jl=0,Ql=0,ec=!1,Di=(1+Math.sqrt(5))/2,vs=1/Di,th=[new U(-Di,vs,0),new U(Di,vs,0),new U(-vs,0,Di),new U(vs,0,Di),new U(0,Di,-vs),new U(0,Di,vs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],C0=new U,Ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=C0}=r;Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,jl,Ql),this._renderer.xr.enabled=ec,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:li,format:en,colorSpace:yi,depthBuffer:!1},s=nh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=I0(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,n,s,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(eh),h.toneMapping=kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Gt({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new _t(new yn,_),f=!1,v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,f=!0):(_.color.copy(eh),f=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let E=this._cubeSize;Sa(s,x*E,y>2?E:0,E,E),h.setRenderTarget(s),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ai||e.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Sa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,$l)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=th[(s-r-1)%th.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new _t(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let f=[],v=0;for(let I=0;I<Ui;++I){let R=I/_,S=Math.exp(-R*R/2);f.push(S),I===0?v+=S:I<m&&(v+=2*S)}for(let I=0;I<f.length;I++)f[I]=f[I]/v;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let x=this._sizeLods[s],E=3*x*(s>y-ys?s-y+ys:0),T=4*(this._cubeSize-x);Sa(t,E,T,3*x,2*x),l.setRenderTarget(t),l.render(h,$l)}};function R0(i){let e=[],t=[],n=[],s=i,r=i-ys+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ys?l=Qu[o-i+ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*d),y=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,R=T>2?0:-1,S=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];v.set(S,_*g*T),y.set(p,m*g*T);let b=[T,T,T,T,T,T];x.set(b,f*g*T)}let E=new ht;E.setAttribute("position",new Dt(v,_)),E.setAttribute("uv",new Dt(y,m)),E.setAttribute("faceIndex",new Dt(x,f)),e.push(E),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nh(i,e,t){let n=new jt(i,e,t);return n.texture.mapping=vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I0(i,e,t){let n=new Float32Array(Ui),s=new U(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ih(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function sh(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function P0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ms||l===zo,u=l===Ai||l===Ci;if(c||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ta(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Ta(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function L0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,e,t,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(h){let p=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let y=0,x=v.length;y<x;y+=3){let E=v[y+0],T=v[y+1],I=v[y+2];p.push(E,T,T,I,I,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let E=y+0,T=y+1,I=y+2;p.push(E,T,T,I,I,E)}}else return;let m=new(Wl(p)?Ys:qs)(p,1);m.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function U0(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),t.update(d,n,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,n,1)}function h(p,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=d[v]*_[v];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,e,t){let n=new WeakMap,s=new st;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*E*4*h),I=new Ws(T,x,E,h);I.type=Sn,I.needsUpdate=!0;let R=y*4;for(let b=0;b<h;b++){let P=m[b],D=f[b],G=v[b],N=x*E*4*b;for(let B=0;B<P.count;B++){let z=B*R;d===!0&&(s.fromBufferAttribute(P,B),T[N+z+0]=s.x,T[N+z+1]=s.y,T[N+z+2]=s.z,T[N+z+3]=0),g===!0&&(s.fromBufferAttribute(D,B),T[N+z+4]=s.x,T[N+z+5]=s.y,T[N+z+6]=s.z,T[N+z+7]=0),_===!0&&(s.fromBufferAttribute(G,B),T[N+z+8]=s.x,T[N+z+9]=s.y,T[N+z+10]=s.z,T[N+z+11]=G.itemSize===4?s.w:1)}}p={count:h,texture:I,size:new Se(x,E)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function B0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Sh=new Ut,rh=new js(1,1),wh=new Ws,Th=new ho,Eh=new Js,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),uh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Aa(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),bt(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),bt(t,n)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),bt(t,n)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function J0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=Vl,r=rh):r=Sh,t.setTexture2D(e||r,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Th,s)}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eh,s)}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wh,s)}function ig(i){switch(i){case 5126:return O0;case 35664:return z0;case 35665:return k0;case 35666:return V0;case 35674:return G0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return J0;case 36294:return $0;case 36295:return K0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function og(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function ag(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function lg(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cg(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ug(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hg(i,e){i.uniform1iv(this.addr,e)}function dg(i,e){i.uniform2iv(this.addr,e)}function fg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function _g(i,e){i.uniform3uiv(this.addr,e)}function xg(i,e){i.uniform4uiv(this.addr,e)}function vg(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sh,r[o])}function yg(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Th,r[o])}function bg(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Eh,r[o])}function Mg(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wh,r[o])}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return ug;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function hh(i,e){i.seq.push(e),i.map[e.id]=e}function wg(i,e,t){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),o=tc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hh(t,c===void 0?new nc(a,i,e):new ic(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new sc(a),hh(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tg=37297,Eg=0;function Ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fh=new Ze;function Cg(i){je._getMatrix(fh,je.workingColorSpace,i);let e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(e),a)}else return r}function Rg(i,e){let t=Cg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,e){let t;switch(e){case Au:t="Linear";break;case Cu:t="Reinhard";break;case Ru:t="Cineon";break;case Iu:t="ACESFilmic";break;case Lu:t="AgX";break;case Du:t="Neutral";break;case Pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wa=new U;function Pg(){je.getLuminanceCoefficients(wa);let i=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Dg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Tr(i){return i!==""}function mh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(Ng,Bg)}var Fg=new Map;function Bg(i,e){let t=$e[e];if(t===void 0){let n=Fg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(Og,zg)}function zg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Ci:e="ENVMAP_TYPE_CUBE";break;case vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function Hg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Il:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function Wg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=kg(t),c=Vg(t),u=Gg(t),h=Hg(t),p=Wg(t),d=Lg(t),g=Dg(r),_=s.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),f.length>0&&(f+=`
`)):(m=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),f=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?$e.tonemapping_pars_fragment:"",t.toneMapping!==kn?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Rg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=rc(o),o=mh(o,t),o=gh(o,t),a=rc(a),a=mh(a,t),a=gh(a,t),o=_h(o),a=_h(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+o,x=v+f+a,E=dh(s,s.VERTEX_SHADER,y),T=dh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(T)||"",B=D.trim(),z=G.trim(),K=N.trim(),W=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,T);else{let Q=ph(s,E,"vertex"),he=ph(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+Q+`
`+he)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||K==="")&&(k=!1);k&&(P.diagnostics={runnable:W,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:K,prefix:f}})}s.deleteShader(E),s.deleteShader(T),R=new bs(s,_),S=Ug(s,_)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Tg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var qg=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}};function Yg(i,e,t,n,s,r,o){let a=new as,l=new oc,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,D,G){let N=D.fog,B=G.geometry,z=S.isMeshStandardMaterial?D.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),W=K&&K.mapping===vr?K.image.height:null,k=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=Q!==void 0?Q.length:0,pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let Ee,Fe,ce,X;if(k){let tt=wn[k];Ee=tt.vertexShader,Fe=tt.fragmentShader}else Ee=S.vertexShader,Fe=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let J=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),Z=G.isInstancedMesh===!0,fe=G.isBatchedMesh===!0,re=!!S.map,Ae=!!S.matcap,C=!!K,se=!!S.aoMap,oe=!!S.lightMap,j=!!S.bumpMap,le=!!S.normalMap,ge=!!S.displacementMap,_e=!!S.emissiveMap,de=!!S.metalnessMap,Oe=!!S.roughnessMap,ke=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,H=S.iridescence>0,ee=S.sheen>0,L=S.transmission>0,V=ke&&!!S.anisotropyMap,ne=A&&!!S.clearcoatMap,$=A&&!!S.clearcoatNormalMap,be=A&&!!S.clearcoatRoughnessMap,we=H&&!!S.iridescenceMap,ae=H&&!!S.iridescenceThicknessMap,me=ee&&!!S.sheenColorMap,Ce=ee&&!!S.sheenRoughnessMap,Le=!!S.specularMap,xe=!!S.specularColorMap,Be=!!S.specularIntensityMap,O=L&&!!S.transmissionMap,ve=L&&!!S.thicknessMap,Te=!!S.gradientMap,Ie=!!S.alphaMap,ye=S.alphaTest>0,ue=!!S.alphaHash,De=!!S.extensions,Xe=kn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ot={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:Fe,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:fe,batchingColor:fe&&G._colorsTexture!==null,instancing:Z,instancingColor:Z&&G.instanceColor!==null,instancingMorph:Z&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yi,alphaToCoverage:!!S.alphaToCoverage,map:re,matcap:Ae,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:W,aoMap:se,lightMap:oe,bumpMap:j,normalMap:le,displacementMap:p&&ge,emissiveMap:_e,normalMapObjectSpace:le&&S.normalMapType===Bu,normalMapTangentSpace:le&&S.normalMapType===kl,metalnessMap:de,roughnessMap:Oe,anisotropy:ke,anisotropyMap:V,clearcoat:A,clearcoatMap:ne,clearcoatNormalMap:$,clearcoatRoughnessMap:be,dispersion:M,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:ee,sheenColorMap:me,sheenRoughnessMap:Ce,specularMap:Le,specularColorMap:xe,specularIntensityMap:Be,transmission:L,transmissionMap:O,thicknessMap:ve,gradientMap:Te,opaque:S.transparent===!1&&S.blending===xi&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ye,alphaHash:ue,combine:S.combine,mapUv:re&&_(S.map.channel),aoMapUv:se&&_(S.aoMap.channel),lightMapUv:oe&&_(S.lightMap.channel),bumpMapUv:j&&_(S.bumpMap.channel),normalMapUv:le&&_(S.normalMap.channel),displacementMapUv:ge&&_(S.displacementMap.channel),emissiveMapUv:_e&&_(S.emissiveMap.channel),metalnessMapUv:de&&_(S.metalnessMap.channel),roughnessMapUv:Oe&&_(S.roughnessMap.channel),anisotropyMapUv:V&&_(S.anisotropyMap.channel),clearcoatMapUv:ne&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(S.sheenRoughnessMap.channel),specularMapUv:Le&&_(S.specularMap.channel),specularColorMapUv:xe&&_(S.specularColorMap.channel),specularIntensityMapUv:Be&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:ve&&_(S.thicknessMap.channel),alphaMapUv:Ie&&_(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(le||ke),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(re||Ie),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:F,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:re&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===nt,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dt,flipSided:S.side===Tt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=g[S.type],P;if(b){let D=wn[b];P=ba.clone(D.uniforms)}else P=S.uniforms;return P}function E(S,b){let P;for(let D=0,G=u.length;D<G;D++){let N=u[D];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Xg(i,b,S,r),u.push(P)),P}function T(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function I(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:R}}function Zg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,d,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,p,d,g,_,m){let f=o(h,p,d,g,_,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(h,p,d,g,_,m){let f=o(h,p,d,g,_,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||Jg),n.length>1&&n.sort(p||vh),s.length>1&&s.sort(p||vh)}function u(){for(let h=e,p=i.length;h<p;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $g(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yh,i.set(n,[o])):s>=r.length?(o=new yh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ye};break;case"SpotLight":t={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qg=0;function e1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t1(i){let e=new Kg,t=jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new at,o=new at;function a(c){let u=0,h=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,f=0,v=0,y=0,x=0,E=0,T=0,I=0;c.sort(e1);for(let S=0,b=c.length;S<b;S++){let P=c[S],D=P.color,G=P.intensity,N=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=D.r*G,h+=D.g*G,p+=D.b*G;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],G);I++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=z,d++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(D).multiplyScalar(G),z.distance=N,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;let K=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,K.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=K.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=B,x++}_++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(D).multiplyScalar(G),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let K=P.shadow,W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=z,g++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(G),z.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==E||R.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=E,R.numLightProbes=I,n.version=Qg++)}function l(c,u){let h=0,p=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function bh(i){let e=new t1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function n1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bh(i),e.set(s,[a])):r>=o.length?(a=new bh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`;function r1(i,e,t){let n=new cs,s=new Se,r=new Se,o=new st,a=new yo({depthPacking:Fu}),l=new bo,c={},u=t.maxTextureSize,h={[Fn]:Tt,[Tt]:Fn,[dt]:dt},p=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let f=this.type;this.render=function(T,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=f!==Mn&&this.type===Mn,N=f===Mn&&this.type!==Mn;for(let B=0,z=T.length;B<z;B++){let K=T[B],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();if(s.multiply(k),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,W.mapSize.y=r.y)),W.map===null||G===!0||N===!0){let he=this.type!==Mn?{minFilter:Kt,magFilter:Kt}:{};W.map!==null&&W.map.dispose(),W.map=new jt(s.x,s.y,he),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Q=W.getViewportCount();for(let he=0;he<Q;he++){let pe=W.getViewport(he);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o),W.updateMatrices(K,he),n=W.getFrustum(),x(I,R,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Mn&&v(W,R),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function v(T,I){let R=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jt(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,R,p,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,R,d,_,null)}function y(T,I,R,S){let b=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=b.uuid,G=I.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let B=N[G];B===void 0&&(B=b.clone(),N[G]=B,I.addEventListener("dispose",E)),b=B}if(b.visible=I.visible,b.wireframe=I.wireframe,S===Mn?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:h[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function x(T,I,R,S,b){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let G=e.update(T),N=T.material;if(Array.isArray(N)){let B=G.groups;for(let z=0,K=B.length;z<K;z++){let W=B[z],k=N[W.materialIndex];if(k&&k.visible){let Q=y(T,k,S,b);T.onBeforeShadow(i,T,I,R,G,Q,W),i.renderBufferDirect(R,null,G,Q,T,W),T.onAfterShadow(i,T,I,R,G,Q,W)}}}else if(N.visible){let B=y(T,N,S,b);T.onBeforeShadow(i,T,I,R,G,B,null),i.renderBufferDirect(R,null,G,B,T,null),T.onAfterShadow(i,T,I,R,G,B,null)}}let D=T.children;for(let G=0,N=D.length;G<N;G++)x(D[G],I,R,S,b)}function E(T){T.target.removeEventListener("dispose",E);for(let R in c){let S=c[R],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var o1={[Lo]:Do,[Uo]:Bo,[No]:Oo,[vi]:Fo,[Do]:Lo,[Bo]:Uo,[Oo]:No,[Fo]:vi};function a1(i,e){function t(){let O=!1,ve=new st,Te=null,Ie=new st(0,0,0,0);return{setMask:function(ye){Te!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),Te=ye)},setLocked:function(ye){O=ye},setClear:function(ye,ue,De,Xe,ot){ot===!0&&(ye*=Xe,ue*=Xe,De*=Xe),ve.set(ye,ue,De,Xe),Ie.equals(ve)===!1&&(i.clearColor(ye,ue,De,Xe),Ie.copy(ve))},reset:function(){O=!1,Te=null,Ie.set(-1,0,0,0)}}}function n(){let O=!1,ve=!1,Te=null,Ie=null,ye=null;return{setReversed:function(ue){if(ve!==ue){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ve=ue;let Xe=ye;ye=null,this.setClear(Xe)}},getReversed:function(){return ve},setTest:function(ue){ue?J(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(ue){Te!==ue&&!O&&(i.depthMask(ue),Te=ue)},setFunc:function(ue){if(ve&&(ue=o1[ue]),Ie!==ue){switch(ue){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ue}},setLocked:function(ue){O=ue},setClear:function(ue){ye!==ue&&(ve&&(ue=1-ue),i.clearDepth(ue),ye=ue)},reset:function(){O=!1,Te=null,Ie=null,ye=null,ve=!1}}}function s(){let O=!1,ve=null,Te=null,Ie=null,ye=null,ue=null,De=null,Xe=null,ot=null;return{setTest:function(tt){O||(tt?J(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(tt){ve!==tt&&!O&&(i.stencilMask(tt),ve=tt)},setFunc:function(tt,Rn,xn){(Te!==tt||Ie!==Rn||ye!==xn)&&(i.stencilFunc(tt,Rn,xn),Te=tt,Ie=Rn,ye=xn)},setOp:function(tt,Rn,xn){(ue!==tt||De!==Rn||Xe!==xn)&&(i.stencilOp(tt,Rn,xn),ue=tt,De=Rn,Xe=xn)},setLocked:function(tt){O=tt},setClear:function(tt){ot!==tt&&(i.clearStencil(tt),ot=tt)},reset:function(){O=!1,ve=null,Te=null,Ie=null,ye=null,ue=null,De=null,Xe=null,ot=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,E=null,T=null,I=new Ye(0,0,0),R=0,S=!1,b=null,P=null,D=null,G=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=K>=2);let k=null,Q={},he=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ee=new st().fromArray(he),Fe=new st().fromArray(pe);function ce(O,ve,Te,Ie){let ye=new Uint8Array(4),ue=i.createTexture();i.bindTexture(O,ue),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Te;De++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ve+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ue}let X={};X[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(vi),j(!1),le(El),J(i.CULL_FACE),se(zn);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function F(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Z(O,ve){return h[O]!==ve?(i.bindFramebuffer(O,ve),h[O]=ve,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function fe(O,ve){let Te=d,Ie=!1;if(O){Te=p.get(ve),Te===void 0&&(Te=[],p.set(ve,Te));let ye=O.textures;if(Te.length!==ye.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,De=ye.length;ue<De;ue++)Te[ue]=i.COLOR_ATTACHMENT0+ue;Te.length=ye.length,Ie=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Te)}function re(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ae={[Qn]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};Ae[uu]=i.MIN,Ae[hu]=i.MAX;let C={[du]:i.ZERO,[fu]:i.ONE,[pu]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[gu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(O,ve,Te,Ie,ye,ue,De,Xe,ot,tt){if(O===zn){_===!0&&(F(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),O!==au){if(O!==m||tt!==S){if((f!==Qn||x!==Qn)&&(i.blendEquation(i.FUNC_ADD),f=Qn,x=Qn),tt)switch(O){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,E=null,T=null,I.set(0,0,0),R=0,m=O,S=tt}return}ye=ye||ve,ue=ue||Te,De=De||Ie,(ve!==f||ye!==x)&&(i.blendEquationSeparate(Ae[ve],Ae[ye]),f=ve,x=ye),(Te!==v||Ie!==y||ue!==E||De!==T)&&(i.blendFuncSeparate(C[Te],C[Ie],C[ue],C[De]),v=Te,y=Ie,E=ue,T=De),(Xe.equals(I)===!1||ot!==R)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ot),I.copy(Xe),R=ot),m=O,S=!1}function oe(O,ve){O.side===dt?F(i.CULL_FACE):J(i.CULL_FACE);let Te=O.side===Tt;ve&&(Te=!Te),j(Te),O.blending===xi&&O.transparent===!1?se(zn):se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ie=O.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),_e(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function le(O){O!==su?(J(i.CULL_FACE),O!==P&&(O===El?i.cullFace(i.BACK):O===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),P=O}function ge(O){O!==D&&(z&&i.lineWidth(O),D=O)}function _e(O,ve,Te){O?(J(i.POLYGON_OFFSET_FILL),(G!==ve||N!==Te)&&(i.polygonOffset(ve,Te),G=ve,N=Te)):F(i.POLYGON_OFFSET_FILL)}function de(O){O?J(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function Oe(O){O===void 0&&(O=i.TEXTURE0+B-1),k!==O&&(i.activeTexture(O),k=O)}function ke(O,ve,Te){Te===void 0&&(k===null?Te=i.TEXTURE0+B-1:Te=k);let Ie=Q[Te];Ie===void 0&&(Ie={type:void 0,texture:void 0},Q[Te]=Ie),(Ie.type!==O||Ie.texture!==ve)&&(k!==Te&&(i.activeTexture(Te),k=Te),i.bindTexture(O,ve||X[O]),Ie.type=O,Ie.texture=ve)}function A(){let O=Q[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(O){Ee.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ee.copy(O))}function Ce(O){Fe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Fe.copy(O))}function Le(O,ve){let Te=c.get(ve);Te===void 0&&(Te=new WeakMap,c.set(ve,Te));let Ie=Te.get(O);Ie===void 0&&(Ie=i.getUniformBlockIndex(ve,O.name),Te.set(O,Ie))}function xe(O,ve){let Ie=c.get(ve).get(O);l.get(ve)!==Ie&&(i.uniformBlockBinding(ve,Ie,O.__bindingPointIndex),l.set(ve,Ie))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,Q={},h={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,E=null,T=null,I=new Ye(0,0,0),R=0,S=!1,b=null,P=null,D=null,G=null,N=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:F,bindFramebuffer:Z,drawBuffers:fe,useProgram:re,setBlending:se,setMaterial:oe,setFlipSided:j,setCullFace:le,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:de,activeTexture:Oe,bindTexture:ke,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:we,texImage3D:ae,updateUBOMapping:Le,uniformBlockBinding:xe,texStorage2D:$,texStorage3D:be,texSubImage2D:ee,texSubImage3D:L,compressedTexSubImage2D:V,compressedTexSubImage3D:ne,scissor:me,viewport:Ce,reset:Be}}function l1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):ss("canvas")}function _(A,M,H){let ee=1,L=ke(A);if((L.width>H||L.height>H)&&(ee=H/Math.max(L.width,L.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let V=Math.floor(ee*L.width),ne=Math.floor(ee*L.height);h===void 0&&(h=g(V,ne));let $=M?g(V,ne):h;return $.width=V,$.height=ne,$.getContext("2d").drawImage(A,0,0,V,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+V+"x"+ne+")."),$}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,H,ee,L=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let V=M;if(M===i.RED&&(H===i.FLOAT&&(V=i.R32F),H===i.HALF_FLOAT&&(V=i.R16F),H===i.UNSIGNED_BYTE&&(V=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(V=i.R8UI),H===i.UNSIGNED_SHORT&&(V=i.R16UI),H===i.UNSIGNED_INT&&(V=i.R32UI),H===i.BYTE&&(V=i.R8I),H===i.SHORT&&(V=i.R16I),H===i.INT&&(V=i.R32I)),M===i.RG&&(H===i.FLOAT&&(V=i.RG32F),H===i.HALF_FLOAT&&(V=i.RG16F),H===i.UNSIGNED_BYTE&&(V=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(V=i.RG8UI),H===i.UNSIGNED_SHORT&&(V=i.RG16UI),H===i.UNSIGNED_INT&&(V=i.RG32UI),H===i.BYTE&&(V=i.RG8I),H===i.SHORT&&(V=i.RG16I),H===i.INT&&(V=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(V=i.RGB8UI),H===i.UNSIGNED_SHORT&&(V=i.RGB16UI),H===i.UNSIGNED_INT&&(V=i.RGB32UI),H===i.BYTE&&(V=i.RGB8I),H===i.SHORT&&(V=i.RGB16I),H===i.INT&&(V=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),H===i.UNSIGNED_INT&&(V=i.RGBA32UI),H===i.BYTE&&(V=i.RGBA8I),H===i.SHORT&&(V=i.RGBA16I),H===i.INT&&(V=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),M===i.RGBA){let ne=L?Gs:je.getTransfer(ee);H===i.FLOAT&&(V=i.RGBA32F),H===i.HALF_FLOAT&&(V=i.RGBA16F),H===i.UNSIGNED_BYTE&&(V=ne===nt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(A,M){let H;return A?M===null||M===ai||M===_s?H=i.DEPTH24_STENCIL8:M===Sn?H=i.DEPTH32F_STENCIL8:M===gs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ai||M===_s?H=i.DEPTH_COMPONENT24:M===Sn?H=i.DEPTH_COMPONENT32F:M===gs&&(H=i.DEPTH_COMPONENT16),H}function E(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Kt&&A.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&u.delete(M)}function I(A){let M=A.target;M.removeEventListener("dispose",I),b(M)}function R(A){let M=n.get(A);if(M.__webglInit===void 0)return;let H=A.source,ee=p.get(H);if(ee){let L=ee[M.__cacheKey];L.usedTimes--,L.usedTimes===0&&S(A),Object.keys(ee).length===0&&p.delete(H)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let H=A.source,ee=p.get(H);delete ee[M.__cacheKey],o.memory.textures--}function b(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let L=0;L<M.__webglFramebuffer[ee].length;L++)i.deleteFramebuffer(M.__webglFramebuffer[ee][L]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=A.textures;for(let ee=0,L=H.length;ee<L;ee++){let V=n.get(H[ee]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(A)}let P=0;function D(){P=0}function G(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function N(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function B(A,M){let H=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function z(A,M){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){X(H,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function K(A,M){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){X(H,A,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function W(A,M){let H=n.get(A);if(A.version>0&&H.__version!==A.version){J(H,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let k={[es]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ts]:i.MIRRORED_REPEAT},Q={[Kt]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},he={[Ou]:i.NEVER,[Wu]:i.ALWAYS,[zu]:i.LESS,[Vl]:i.LEQUAL,[ku]:i.EQUAL,[Hu]:i.GEQUAL,[Vu]:i.GREATER,[Gu]:i.NOTEQUAL};function pe(A,M){if(M.type===Sn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===un||M.magFilter===ko||M.magFilter===yr||M.magFilter===oi||M.minFilter===un||M.minFilter===ko||M.minFilter===yr||M.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,k[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,k[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,k[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Q[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kt||M.minFilter!==yr&&M.minFilter!==oi||M.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let ee=M.source,L=p.get(ee);L===void 0&&(L={},p.set(ee,L));let V=N(M);if(V!==A.__cacheKey){L[V]===void 0&&(L[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),L[V].usedTimes++;let ne=L[A.__cacheKey];ne!==void 0&&(L[A.__cacheKey].usedTimes--,ne.usedTimes===0&&S(M)),A.__cacheKey=V,A.__webglTexture=L[V].texture}return H}function Fe(A,M,H){return Math.floor(Math.floor(A/H)/M)}function ce(A,M,H,ee){let V=A.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,ee,M.data);else{V.sort((ae,me)=>ae.start-me.start);let ne=0;for(let ae=1;ae<V.length;ae++){let me=V[ne],Ce=V[ae],Le=me.start+me.count,xe=Fe(Ce.start,M.width,4),Be=Fe(me.start,M.width,4);Ce.start<=Le+1&&xe===Be&&Fe(Ce.start+Ce.count-1,M.width,4)===xe?me.count=Math.max(me.count,Ce.start+Ce.count-me.start):(++ne,V[ne]=Ce)}V.length=ne+1;let $=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ae=0,me=V.length;ae<me;ae++){let Ce=V[ae],Le=Math.floor(Ce.start/4),xe=Math.ceil(Ce.count/4),Be=Le%M.width,O=Math.floor(Le/M.width),ve=xe,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Be,O,ve,Te,H,ee,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,$),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function X(A,M,H){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);let L=Ee(A,M),V=M.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+H);let ne=n.get(V);if(V.version!==ne.__version||L===!0){t.activeTexture(i.TEXTURE0+H);let $=je.getPrimaries(je.workingColorSpace),be=M.colorSpace===Vn?null:je.getPrimaries(M.colorSpace),we=M.colorSpace===Vn||$===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=_(M.image,!1,s.maxTextureSize);ae=Oe(M,ae);let me=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),Le=y(M.internalFormat,me,Ce,M.colorSpace,M.isVideoTexture);pe(ee,M);let xe,Be=M.mipmaps,O=M.isVideoTexture!==!0,ve=ne.__version===void 0||L===!0,Te=V.dataReady,Ie=E(M,ae);if(M.isDepthTexture)Le=x(M.format===xs,M.type),ve&&(O?t.texStorage2D(i.TEXTURE_2D,1,Le,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Le,ae.width,ae.height,0,me,Ce,null));else if(M.isDataTexture)if(Be.length>0){O&&ve&&t.texStorage2D(i.TEXTURE_2D,Ie,Le,Be[0].width,Be[0].height);for(let ye=0,ue=Be.length;ye<ue;ye++)xe=Be[ye],O?Te&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,xe.width,xe.height,me,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,ye,Le,xe.width,xe.height,0,me,Ce,xe.data);M.generateMipmaps=!1}else O?(ve&&t.texStorage2D(i.TEXTURE_2D,Ie,Le,ae.width,ae.height),Te&&ce(M,ae,me,Ce)):t.texImage2D(i.TEXTURE_2D,0,Le,ae.width,ae.height,0,me,Ce,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Le,Be[0].width,Be[0].height,ae.depth);for(let ye=0,ue=Be.length;ye<ue;ye++)if(xe=Be[ye],M.format!==en)if(me!==null)if(O){if(Te)if(M.layerUpdates.size>0){let De=Jl(xe.width,xe.height,M.format,M.type);for(let Xe of M.layerUpdates){let ot=xe.data.subarray(Xe*De/xe.data.BYTES_PER_ELEMENT,(Xe+1)*De/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Xe,xe.width,xe.height,1,me,ot)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,xe.width,xe.height,ae.depth,me,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Le,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,xe.width,xe.height,ae.depth,me,Ce,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Le,xe.width,xe.height,ae.depth,0,me,Ce,xe.data)}else{O&&ve&&t.texStorage2D(i.TEXTURE_2D,Ie,Le,Be[0].width,Be[0].height);for(let ye=0,ue=Be.length;ye<ue;ye++)xe=Be[ye],M.format!==en?me!==null?O?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,xe.width,xe.height,me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Te&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,xe.width,xe.height,me,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,ye,Le,xe.width,xe.height,0,me,Ce,xe.data)}else if(M.isDataArrayTexture)if(O){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Le,ae.width,ae.height,ae.depth),Te)if(M.layerUpdates.size>0){let ye=Jl(ae.width,ae.height,M.format,M.type);for(let ue of M.layerUpdates){let De=ae.data.subarray(ue*ye/ae.data.BYTES_PER_ELEMENT,(ue+1)*ye/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,ae.width,ae.height,1,me,Ce,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,Ce,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,me,Ce,ae.data);else if(M.isData3DTexture)O?(ve&&t.texStorage3D(i.TEXTURE_3D,Ie,Le,ae.width,ae.height,ae.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,Ce,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,me,Ce,ae.data);else if(M.isFramebufferTexture){if(ve)if(O)t.texStorage2D(i.TEXTURE_2D,Ie,Le,ae.width,ae.height);else{let ye=ae.width,ue=ae.height;for(let De=0;De<Ie;De++)t.texImage2D(i.TEXTURE_2D,De,Le,ye,ue,0,me,Ce,null),ye>>=1,ue>>=1}}else if(Be.length>0){if(O&&ve){let ye=ke(Be[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Le,ye.width,ye.height)}for(let ye=0,ue=Be.length;ye<ue;ye++)xe=Be[ye],O?Te&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,me,Ce,xe):t.texImage2D(i.TEXTURE_2D,ye,Le,me,Ce,xe);M.generateMipmaps=!1}else if(O){if(ve){let ye=ke(ae);t.texStorage2D(i.TEXTURE_2D,Ie,Le,ye.width,ye.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ce,ae)}else t.texImage2D(i.TEXTURE_2D,0,Le,me,Ce,ae);m(M)&&f(ee),ne.__version=V.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function J(A,M,H){if(M.image.length!==6)return;let ee=Ee(A,M),L=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let V=n.get(L);if(L.version!==V.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let ne=je.getPrimaries(je.workingColorSpace),$=M.colorSpace===Vn?null:je.getPrimaries(M.colorSpace),be=M.colorSpace===Vn||ne===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,me=[];for(let ue=0;ue<6;ue++)!we&&!ae?me[ue]=_(M.image[ue],!0,s.maxCubemapSize):me[ue]=ae?M.image[ue].image:M.image[ue],me[ue]=Oe(M,me[ue]);let Ce=me[0],Le=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Be=y(M.internalFormat,Le,xe,M.colorSpace),O=M.isVideoTexture!==!0,ve=V.__version===void 0||ee===!0,Te=L.dataReady,Ie=E(M,Ce);pe(i.TEXTURE_CUBE_MAP,M);let ye;if(we){O&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Be,Ce.width,Ce.height);for(let ue=0;ue<6;ue++){ye=me[ue].mipmaps;for(let De=0;De<ye.length;De++){let Xe=ye[De];M.format!==en?Le!==null?O?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,0,0,Xe.width,Xe.height,Le,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,Be,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,0,0,Xe.width,Xe.height,Le,xe,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De,Be,Xe.width,Xe.height,0,Le,xe,Xe.data)}}}else{if(ye=M.mipmaps,O&&ve){ye.length>0&&Ie++;let ue=ke(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Be,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ae){O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me[ue].width,me[ue].height,Le,xe,me[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Be,me[ue].width,me[ue].height,0,Le,xe,me[ue].data);for(let De=0;De<ye.length;De++){let ot=ye[De].image[ue].image;O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,0,0,ot.width,ot.height,Le,xe,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,Be,ot.width,ot.height,0,Le,xe,ot.data)}}else{O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le,xe,me[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Be,Le,xe,me[ue]);for(let De=0;De<ye.length;De++){let Xe=ye[De];O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,0,0,Le,xe,Xe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De+1,Be,Le,xe,Xe.image[ue])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),V.__version=L.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function F(A,M,H,ee,L,V){let ne=r.convert(H.format,H.colorSpace),$=r.convert(H.type),be=y(H.internalFormat,ne,$,H.colorSpace),we=n.get(M),ae=n.get(H);if(ae.__renderTarget=M,!we.__hasExternalTextures){let me=Math.max(1,M.width>>V),Ce=Math.max(1,M.height>>V);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,V,be,me,Ce,M.depth,0,ne,$,null):t.texImage2D(L,V,be,me,Ce,0,ne,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,L,ae.__webglTexture,0,ge(M)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,L,ae.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(A,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let ee=M.depthTexture,L=ee&&ee.isDepthTexture?ee.type:null,V=x(M.stencilBuffer,L),ne=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=ge(M);_e(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,V,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,A)}else{let ee=M.textures;for(let L=0;L<ee.length;L++){let V=ee[L],ne=r.convert(V.format,V.colorSpace),$=r.convert(V.type),be=y(V.internalFormat,ne,$,V.colorSpace),we=ge(M);H&&_e(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,be,M.width,M.height):_e(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let L=ee.__webglTexture,V=ge(M);if(M.depthTexture.format===ns)_e(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0);else if(M.depthTexture.format===xs)_e(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function re(A){let M=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let L=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",L)};ee.addEventListener("dispose",L),M.__depthDisposeCallback=L}M.__boundDepthTexture=ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=A.texture.mipmaps;ee&&ee.length>0?fe(M.__webglFramebuffer[0],A):fe(M.__webglFramebuffer,A)}else if(H){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),Z(M.__webglDepthbuffer[ee],A,!1);else{let L=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,V)}}else{let ee=A.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Z(M.__webglDepthbuffer,A,!1);else{let L=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,V)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(A,M,H){let ee=n.get(A);M!==void 0&&F(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&re(A)}function C(A){let M=A.texture,H=n.get(A),ee=n.get(M);A.addEventListener("dispose",I);let L=A.textures,V=A.isWebGLCubeRenderTarget===!0,ne=L.length>1;if(ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,o.memory.textures++),V){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let be=0;be<M.mipmaps.length;be++)H.__webglFramebuffer[$][be]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ne)for(let $=0,be=L.length;$<be;$++){let we=n.get(L[$]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_e(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<L.length;$++){let be=L[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let we=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),me=y(be.internalFormat,we,ae,be.colorSpace,A.isXRRenderTarget===!0),Ce=ge(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)F(H.__webglFramebuffer[$][be],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be);else F(H.__webglFramebuffer[$],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(M)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let $=0,be=L.length;$<be;$++){let we=L[$],ae=n.get(we),me=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ae.__webglTexture),pe(me,we),F(H.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+$,me,0),m(we)&&f(me)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ee.__webglTexture),pe($,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)F(H.__webglFramebuffer[be],A,M,i.COLOR_ATTACHMENT0,$,be);else F(H.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,$,0);m(M)&&f($),t.unbindTexture()}A.depthBuffer&&re(A)}function se(A){let M=A.textures;for(let H=0,ee=M.length;H<ee;H++){let L=M[H];if(m(L)){let V=v(A),ne=n.get(L).__webglTexture;t.bindTexture(V,ne),f(V),t.unbindTexture()}}}let oe=[],j=[];function le(A){if(A.samples>0){if(_e(A)===!1){let M=A.textures,H=A.width,ee=A.height,L=i.COLOR_BUFFER_BIT,V=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(A),$=M.length>1;if($)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);let be=A.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let we=0;we<M.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[we]);let ae=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,L,i.NEAREST),l===!0&&(oe.length=0,j.length=0,oe.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(oe.push(V),j.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ne.__webglColorRenderbuffer[we]);let ae=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ge(A){return Math.min(s.maxSamples,A.samples)}function _e(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Oe(A,M){let H=A.colorSpace,ee=A.format,L=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==yi&&H!==Vn&&(je.getTransfer(H)===nt?(ee!==en||L!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Ae,this.setupRenderTarget=C,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=F,this.useMultisampledRTT=_e}function c1(i,e){function t(n,s=Vn){let r,o=je.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ll)return i.BYTE;if(n===Dl)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Bl)return i.RGB;if(n===en)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===zl)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===br||n===Mr||n===Sr||n===wr)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===xa||n===va||n===ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:u1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new lc,f={},v=t.getContextAttributes(),y=null,x=null,E=[],T=[],I=new Se,R=null,S=new St;S.viewport=new st;let b=new St;b.viewport=new st;let P=[S,b],D=new Po,G=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=E[X];return J===void 0&&(J=new ls,E[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=E[X];return J===void 0&&(J=new ls,E[X]=J),J.getGripSpace()},this.getHand=function(X){let J=E[X];return J===void 0&&(J=new ls,E[X]=J),J.getHandSpace()};function B(X){let J=T.indexOf(X.inputSource);if(J===-1)return;let F=E[J];F!==void 0&&(F.update(X.inputSource,X.frame,c||o),F.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let X=0;X<E.length;X++){let J=T[X];J!==null&&(T[X]=null,E[X].disconnect(J))}G=null,N=null,m.reset();for(let X in f)delete f[X];e.setRenderTarget(y),d=null,p=null,h=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,Z=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=v.stencil?xs:ns,Z=v.stencil?_s:ai);let re={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new jt(p.textureWidth,p.textureHeight,{format:en,type:pn,depthTexture:new js(p.textureWidth,p.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let F={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new jt(d.framebufferWidth,d.framebufferHeight,{format:en,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(X){for(let J=0;J<X.removed.length;J++){let F=X.removed[J],Z=T.indexOf(F);Z>=0&&(T[Z]=null,E[Z].disconnect(F))}for(let J=0;J<X.added.length;J++){let F=X.added[J],Z=T.indexOf(F);if(Z===-1){for(let re=0;re<E.length;re++)if(re>=T.length){T.push(F),Z=re;break}else if(T[re]===null){T[re]=F,Z=re;break}if(Z===-1)break}let fe=E[Z];fe&&fe.connect(F)}}let W=new U,k=new U;function Q(X,J,F){W.setFromMatrixPosition(J.matrixWorld),k.setFromMatrixPosition(F.matrixWorld);let Z=W.distanceTo(k),fe=J.projectionMatrix.elements,re=F.projectionMatrix.elements,Ae=fe[14]/(fe[10]-1),C=fe[14]/(fe[10]+1),se=(fe[9]+1)/fe[5],oe=(fe[9]-1)/fe[5],j=(fe[8]-1)/fe[0],le=(re[8]+1)/re[0],ge=Ae*j,_e=Ae*le,de=Z/(-j+le),Oe=de*-j;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Oe),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ke=Ae+de,A=C+de,M=ge-Oe,H=_e+(Z-Oe),ee=se*C/A*ke,L=oe*C/A*ke;X.projectionMatrix.makePerspective(M,H,ee,L,ke,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function he(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,F=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(F=m.depthFar)),D.near=b.near=S.near=J,D.far=b.far=S.far=F,(G!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,N=D.far),D.layers.mask=X.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Z=X.parent,fe=D.cameras;he(D,Z);for(let re=0;re<fe.length;re++)he(fe[re],Z);fe.length===2?Q(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),pe(X,D,Z)};function pe(X,J,F){F===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(F.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return f[X]};let Ee=null;function Fe(X,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let F=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Z=!1;F.length!==D.cameras.length&&(D.cameras.length=0,Z=!0);for(let C=0;C<F.length;C++){let se=F[C],oe=null;if(d!==null)oe=d.getViewport(se);else{let le=h.getViewSubImage(p,se);oe=le.viewport,C===0&&(e.setRenderTargetTextures(x,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(x))}let j=P[C];j===void 0&&(j=new St,j.layers.enable(C),j.viewport=new st,P[C]=j),j.matrix.fromArray(se.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(se.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(oe.x,oe.y,oe.width,oe.height),C===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Z===!0&&D.cameras.push(j)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let C=h.getDepthInformation(F[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<F.length;C++){let se=F[C].camera;if(se){let oe=f[se];oe||(oe=new Qs,f[se]=oe);let j=h.getCameraImage(se);oe.sourceTexture=j}}}}for(let F=0;F<E.length;F++){let Z=T[F],fe=E[F];Z!==null&&fe!==void 0&&fe.update(Z,J,c||o)}Ee&&Ee(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let ce=new Mh;ce.setAnimationLoop(Fe),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},Li=new hn,d1=new at;function f1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Xl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Li.copy(x),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(p(v),r[v.id]=T)}function u(v){let y=h();v.__bindingPointIndex=y;let x=i.createBuffer(),E=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=s[v.id],x=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,I=x.length;T<I;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,b=R.length;S<b;S++){let P=R[S];if(d(P,T,S,E)===!0){let D=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],N=0;for(let B=0;B<G.length;B++){let z=G[B],K=_(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+N,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,x,E){let T=v.value,I=y+"_"+x;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let R=E[I];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[I]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){let y=v.uniforms,x=0,E=16;for(let I=0,R=y.length;I<R;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,P=S.length;b<P;b++){let D=S[b],G=Array.isArray(D.value)?D.value:[D.value];for(let N=0,B=G.length;N<B;N++){let z=G[N],K=_(z),W=x%E,k=W%K.boundary,Q=W+k;x+=k,Q!==0&&E-Q<K.storage&&(x+=E-Q),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}let T=x%E;return T>0&&(x+=E-T),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ea=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Lt;let T=0,I=0,R=null,S=-1,b=null,P=new st,D=new st,G=null,N=new Ye(0),B=0,z=t.width,K=t.height,W=1,k=null,Q=null,he=new st(0,0,z,K),pe=new st(0,0,z,K),Ee=!1,Fe=new cs,ce=!1,X=!1,J=new at,F=new U,Z=new st,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Ae(){return R===null?W:1}let C=n;function se(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),C===null){let q="webgl2";if(C=se(q,w),C===null)throw se(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,j,le,ge,_e,de,Oe,ke,A,M,H,ee,L,V,ne,$,be,we,ae,me,Ce,Le,xe,Be;function O(){oe=new L0(C),oe.init(),Le=new c1(C,oe),j=new T0(C,oe,e,Le),le=new a1(C,oe),j.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),ge=new N0(C),_e=new Zg,de=new l1(C,oe,le,_e,j,Le,ge),Oe=new A0(x),ke=new P0(x),A=new Vf(C),xe=new S0(C,A),M=new D0(C,A,ge,xe),H=new B0(C,M,A,ge),ae=new F0(C,j,de),$=new E0(_e),ee=new Yg(x,Oe,ke,oe,j,xe,$),L=new f1(x,_e),V=new $g,ne=new n1(oe),we=new M0(x,Oe,ke,le,H,d,l),be=new r1(x,H,j),Be=new p1(C,ge,j,le),me=new w0(C,oe,ge),Ce=new U0(C,oe,ge),ge.programs=ee.programs,x.capabilities=j,x.extensions=oe,x.properties=_e,x.renderLists=V,x.shadowMap=be,x.state=le,x.info=ge}O();let ve=new cc(x,C);this.xr=ve,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(z,K,!1))},this.getSize=function(w){return w.set(z,K)},this.setSize=function(w,q,te=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,K=q,t.width=Math.floor(w*W),t.height=Math.floor(q*W),te===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(z*W,K*W).floor()},this.setDrawingBufferSize=function(w,q,te){z=w,K=q,W=te,t.width=Math.floor(w*te),t.height=Math.floor(q*te),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,q,te,ie){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,q,te,ie),le.viewport(P.copy(he).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,q,te,ie){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,q,te,ie),le.scissor(D.copy(pe).multiplyScalar(W).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(w){le.setScissorTest(Ee=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,te=!0){let ie=0;if(w){let Y=!1;if(R!==null){let Me=R.texture.format;Y=Me===qo||Me===Xo||Me===Wo}if(Y){let Me=R.texture.type,Pe=Me===pn||Me===ai||Me===gs||Me===_s||Me===Go||Me===Ho,Ne=we.getClearColor(),Ue=we.getClearAlpha(),Ge=Ne.r,We=Ne.g,ze=Ne.b;Pe?(g[0]=Ge,g[1]=We,g[2]=ze,g[3]=Ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ge,_[1]=We,_[2]=ze,_[3]=Ue,C.clearBufferiv(C.COLOR,0,_))}else ie|=C.COLOR_BUFFER_BIT}q&&(ie|=C.DEPTH_BUFFER_BIT),te&&(ie|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),we.dispose(),V.dispose(),ne.dispose(),_e.dispose(),Oe.dispose(),ke.dispose(),H.dispose(),xe.dispose(),Be.dispose(),ee.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",xn),ve.removeEventListener("sessionend",Ec),hi.stop()};function Te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=ge.autoReset,q=be.enabled,te=be.autoUpdate,ie=be.needsUpdate,Y=be.type;O(),ge.autoReset=w,be.enabled=q,be.autoUpdate=te,be.needsUpdate=ie,be.type=Y}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){let q=w.target;q.removeEventListener("dispose",ue),De(q)}function De(w){Xe(w),_e.remove(w)}function Xe(w){let q=_e.get(w).programs;q!==void 0&&(q.forEach(function(te){ee.releaseProgram(te)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,te,ie,Y,Me){q===null&&(q=fe);let Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,Ne=ad(w,q,te,ie,Y);le.setMaterial(ie,Pe);let Ue=te.index,Ge=1;if(ie.wireframe===!0){if(Ue=M.getWireframeAttribute(te),Ue===void 0)return;Ge=2}let We=te.drawRange,ze=te.attributes.position,Ke=We.start*Ge,it=(We.start+We.count)*Ge;Me!==null&&(Ke=Math.max(Ke,Me.start*Ge),it=Math.min(it,(Me.start+Me.count)*Ge)),Ue!==null?(Ke=Math.max(Ke,0),it=Math.min(it,Ue.count)):ze!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,ze.count));let gt=it-Ke;if(gt<0||gt===1/0)return;xe.setup(Y,ie,Ne,te,Ue);let ct,rt=me;if(Ue!==null&&(ct=A.get(Ue),rt=Ce,rt.setIndex(ct)),Y.isMesh)ie.wireframe===!0?(le.setLineWidth(ie.wireframeLinewidth*Ae()),rt.setMode(C.LINES)):rt.setMode(C.TRIANGLES);else if(Y.isLine){let Ve=ie.linewidth;Ve===void 0&&(Ve=1),le.setLineWidth(Ve*Ae()),Y.isLineSegments?rt.setMode(C.LINES):Y.isLineLoop?rt.setMode(C.LINE_LOOP):rt.setMode(C.LINE_STRIP)}else Y.isPoints?rt.setMode(C.POINTS):Y.isSprite&&rt.setMode(C.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ve=Y._multiDrawStarts,ft=Y._multiDrawCounts,Qe=Y._multiDrawCount,Ot=Ue?A.get(Ue).bytesPerElement:1,Oi=_e.get(ie).currentProgram.getUniforms();for(let zt=0;zt<Qe;zt++)Oi.setValue(C,"_gl_DrawID",zt),rt.render(Ve[zt]/Ot,ft[zt])}else if(Y.isInstancedMesh)rt.renderInstances(Ke,gt,Y.count);else if(te.isInstancedBufferGeometry){let Ve=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ft=Math.min(te.instanceCount,Ve);rt.renderInstances(Ke,gt,ft)}else rt.render(Ke,gt)};function ot(w,q,te){w.transparent===!0&&w.side===dt&&w.forceSinglePass===!1?(w.side=Tt,w.needsUpdate=!0,Fr(w,q,te),w.side=Fn,w.needsUpdate=!0,Fr(w,q,te),w.side=dt):Fr(w,q,te)}this.compile=function(w,q,te=null){te===null&&(te=w),f=ne.get(te),f.init(q),y.push(f),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),w!==te&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let ie=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let Ne=Me[Pe];ot(Ne,te,Y),ie.add(Ne)}else ot(Me,te,Y),ie.add(Me)}),f=y.pop(),ie},this.compileAsync=function(w,q,te=null){let ie=this.compile(w,q,te);return new Promise(Y=>{function Me(){if(ie.forEach(function(Pe){_e.get(Pe).currentProgram.isReady()&&ie.delete(Pe)}),ie.size===0){Y(w);return}setTimeout(Me,10)}oe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let tt=null;function Rn(w){tt&&tt(w)}function xn(){hi.stop()}function Ec(){hi.start()}let hi=new Mh;hi.setAnimationLoop(Rn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(w){tt=w,ve.setAnimationLoop(w),w===null?hi.stop():hi.start()},ve.addEventListener("sessionstart",xn),ve.addEventListener("sessionend",Ec),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(q),q=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,q,R),f=ne.get(w,y.length),f.init(q),y.push(f),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Fe.setFromProjectionMatrix(J,ln,q.reversedDepth),X=this.localClippingEnabled,ce=$.init(this.clippingPlanes,X),m=V.get(w,v.length),m.init(),v.push(m),ve.enabled===!0&&ve.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&Va(Me,q,-1/0,x.sortObjects)}Va(w,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(k,Q),re=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,re&&we.addToRenderList(m,w),this.info.render.frame++,ce===!0&&$.beginShadows();let te=f.state.shadowsArray;be.render(te,w,q),ce===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Y=m.transmissive;if(f.setupLights(),q.isArrayCamera){let Me=q.cameras;if(Y.length>0)for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++){let Ue=Me[Pe];Cc(ie,Y,w,Ue)}re&&we.render(w);for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++){let Ue=Me[Pe];Ac(m,w,Ue,Ue.viewport)}}else Y.length>0&&Cc(ie,Y,w,q),re&&we.render(w),Ac(m,w,q);R!==null&&I===0&&(de.updateMultisampleRenderTarget(R),de.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,q),xe.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],ce===!0&&$.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Va(w,q,te,ie){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Fe.intersectsSprite(w)){ie&&Z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let Pe=H.update(w),Ne=w.material;Ne.visible&&m.push(w,Pe,Ne,te,Z.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Fe.intersectsObject(w))){let Pe=H.update(w),Ne=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Z.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Z.copy(Pe.boundingSphere.center)),Z.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Ne)){let Ue=Pe.groups;for(let Ge=0,We=Ue.length;Ge<We;Ge++){let ze=Ue[Ge],Ke=Ne[ze.materialIndex];Ke&&Ke.visible&&m.push(w,Pe,Ke,te,Z.z,ze)}}else Ne.visible&&m.push(w,Pe,Ne,te,Z.z,null)}}let Me=w.children;for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++)Va(Me[Pe],q,te,ie)}function Ac(w,q,te,ie){let Y=w.opaque,Me=w.transmissive,Pe=w.transparent;f.setupLightsView(te),ce===!0&&$.setGlobalState(x.clippingPlanes,te),ie&&le.viewport(P.copy(ie)),Y.length>0&&Nr(Y,q,te),Me.length>0&&Nr(Me,q,te),Pe.length>0&&Nr(Pe,q,te),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Cc(w,q,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ie.id]===void 0&&(f.state.transmissionRenderTarget[ie.id]=new jt(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?li:pn,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let Me=f.state.transmissionRenderTarget[ie.id],Pe=ie.viewport||P;Me.setSize(Pe.z*x.transmissionResolutionScale,Pe.w*x.transmissionResolutionScale);let Ne=x.getRenderTarget(),Ue=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(Me),x.getClearColor(N),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),re&&we.render(te);let We=x.toneMapping;x.toneMapping=kn;let ze=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),f.setupLightsView(ie),ce===!0&&$.setGlobalState(x.clippingPlanes,ie),Nr(w,te,ie),de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let it=0,gt=q.length;it<gt;it++){let ct=q[it],rt=ct.object,Ve=ct.geometry,ft=ct.material,Qe=ct.group;if(ft.side===dt&&rt.layers.test(ie.layers)){let Ot=ft.side;ft.side=Tt,ft.needsUpdate=!0,Rc(rt,te,ie,Ve,ft,Qe),ft.side=Ot,ft.needsUpdate=!0,Ke=!0}}Ke===!0&&(de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me))}x.setRenderTarget(Ne,Ue,Ge),x.setClearColor(N,B),ze!==void 0&&(ie.viewport=ze),x.toneMapping=We}function Nr(w,q,te){let ie=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Me=w.length;Y<Me;Y++){let Pe=w[Y],Ne=Pe.object,Ue=Pe.geometry,Ge=Pe.group,We=Pe.material;We.allowOverride===!0&&ie!==null&&(We=ie),Ne.layers.test(te.layers)&&Rc(Ne,q,te,Ue,We,Ge)}}function Rc(w,q,te,ie,Y,Me){w.onBeforeRender(x,q,te,ie,Y,Me),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(x,q,te,ie,w,Me),Y.transparent===!0&&Y.side===dt&&Y.forceSinglePass===!1?(Y.side=Tt,Y.needsUpdate=!0,x.renderBufferDirect(te,q,ie,Y,w,Me),Y.side=Fn,Y.needsUpdate=!0,x.renderBufferDirect(te,q,ie,Y,w,Me),Y.side=dt):x.renderBufferDirect(te,q,ie,Y,w,Me),w.onAfterRender(x,q,te,ie,Y,Me)}function Fr(w,q,te){q.isScene!==!0&&(q=fe);let ie=_e.get(w),Y=f.state.lights,Me=f.state.shadowsArray,Pe=Y.state.version,Ne=ee.getParameters(w,Y.state,Me,q,te),Ue=ee.getProgramCacheKey(Ne),Ge=ie.programs;ie.environment=w.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(w.isMeshStandardMaterial?ke:Oe).get(w.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",ue),Ge=new Map,ie.programs=Ge);let We=Ge.get(Ue);if(We!==void 0){if(ie.currentProgram===We&&ie.lightsStateVersion===Pe)return Pc(w,Ne),We}else Ne.uniforms=ee.getUniforms(w),w.onBeforeCompile(Ne,x),We=ee.acquireProgram(Ne,Ue),Ge.set(Ue,We),ie.uniforms=Ne.uniforms;let ze=ie.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=$.uniform),Pc(w,Ne),ie.needsLights=cd(w),ie.lightsStateVersion=Pe,ie.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=We,ie.uniformsList=null,We}function Ic(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=bs.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Pc(w,q){let te=_e.get(w);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function ad(w,q,te,ie,Y){q.isScene!==!0&&(q=fe),de.resetTextureUnits();let Me=q.fog,Pe=ie.isMeshStandardMaterial?q.environment:null,Ne=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yi,Ue=(ie.isMeshStandardMaterial?ke:Oe).get(ie.envMap||Pe),Ge=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,We=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ze=!!te.morphAttributes.position,Ke=!!te.morphAttributes.normal,it=!!te.morphAttributes.color,gt=kn;ie.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(gt=x.toneMapping);let ct=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,rt=ct!==void 0?ct.length:0,Ve=_e.get(ie),ft=f.state.lights;if(ce===!0&&(X===!0||w!==b)){let It=w===b&&ie.id===S;$.setState(ie,w,It)}let Qe=!1;ie.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ft.state.version||Ve.outputColorSpace!==Ne||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==Ue||ie.fog===!0&&Ve.fog!==Me||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==$.numPlanes||Ve.numIntersection!==$.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==ze||Ve.morphNormals!==Ke||Ve.morphColors!==it||Ve.toneMapping!==gt||Ve.morphTargetsCount!==rt)&&(Qe=!0):(Qe=!0,Ve.__version=ie.version);let Ot=Ve.currentProgram;Qe===!0&&(Ot=Fr(ie,q,Y));let Oi=!1,zt=!1,Ps=!1,pt=Ot.getUniforms(),Zt=Ve.uniforms;if(le.useProgram(Ot.program)&&(Oi=!0,zt=!0,Ps=!0),ie.id!==S&&(S=ie.id,zt=!0),Oi||b!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(C,"projectionMatrix",w.projectionMatrix),pt.setValue(C,"viewMatrix",w.matrixWorldInverse);let Ft=pt.map.cameraPosition;Ft!==void 0&&Ft.setValue(C,F.setFromMatrixPosition(w.matrixWorld)),j.logarithmicDepthBuffer&&pt.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&pt.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,zt=!0,Ps=!0)}if(Y.isSkinnedMesh){pt.setOptional(C,Y,"bindMatrix"),pt.setOptional(C,Y,"bindMatrixInverse");let It=Y.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),pt.setValue(C,"boneTexture",It.boneTexture,de))}Y.isBatchedMesh&&(pt.setOptional(C,Y,"batchingTexture"),pt.setValue(C,"batchingTexture",Y._matricesTexture,de),pt.setOptional(C,Y,"batchingIdTexture"),pt.setValue(C,"batchingIdTexture",Y._indirectTexture,de),pt.setOptional(C,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(C,"batchingColorTexture",Y._colorsTexture,de));let Jt=te.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&ae.update(Y,te,Ot),(zt||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,pt.setValue(C,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Zt.envMap.value=Ue,Zt.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&q.environment!==null&&(Zt.envMapIntensity.value=q.environmentIntensity),zt&&(pt.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&ld(Zt,Ps),Me&&ie.fog===!0&&L.refreshFogUniforms(Zt,Me),L.refreshMaterialUniforms(Zt,ie,W,K,f.state.transmissionRenderTarget[w.id]),bs.upload(C,Ic(Ve),Zt,de)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(bs.upload(C,Ic(Ve),Zt,de),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&pt.setValue(C,"center",Y.center),pt.setValue(C,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(C,"normalMatrix",Y.normalMatrix),pt.setValue(C,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let It=ie.uniformsGroups;for(let Ft=0,Ga=It.length;Ft<Ga;Ft++){let di=It[Ft];Be.update(di,Ot),Be.bind(di,Ot)}}return Ot}function ld(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function cd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,q,te){let ie=_e.get(w);ie.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),_e.get(w.texture).__webglTexture=q,_e.get(w.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let te=_e.get(w);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0};let ud=C.createFramebuffer();this.setRenderTarget=function(w,q=0,te=0){R=w,T=q,I=te;let ie=!0,Y=null,Me=!1,Pe=!1;if(w){let Ue=_e.get(w);if(Ue.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(C.FRAMEBUFFER,null),ie=!1;else if(Ue.__webglFramebuffer===void 0)de.setupRenderTarget(w);else if(Ue.__hasExternalTextures)de.rebindTextures(w,_e.get(w.texture).__webglTexture,_e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&_e.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Pe=!0);let We=_e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[q])?Y=We[q][te]:Y=We[q],Me=!0):w.samples>0&&de.useMultisampledRTT(w)===!1?Y=_e.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?Y=We[te]:Y=We,P.copy(w.viewport),D.copy(w.scissor),G=w.scissorTest}else P.copy(he).multiplyScalar(W).floor(),D.copy(pe).multiplyScalar(W).floor(),G=Ee;if(te!==0&&(Y=ud),le.bindFramebuffer(C.FRAMEBUFFER,Y)&&ie&&le.drawBuffers(w,Y),le.viewport(P),le.scissor(D),le.setScissorTest(G),Me){let Ue=_e.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ue.__webglTexture,te)}else if(Pe){let Ue=q;for(let Ge=0;Ge<w.textures.length;Ge++){let We=_e.get(w.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,We.__webglTexture,te,Ue)}}else if(w!==null&&te!==0){let Ue=_e.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,te)}S=-1},this.readRenderTargetPixels=function(w,q,te,ie,Y,Me,Pe,Ne=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){le.bindFramebuffer(C.FRAMEBUFFER,Ue);try{let Ge=w.textures[Ne],We=Ge.format,ze=Ge.type;if(!j.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ie&&te>=0&&te<=w.height-Y&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne),C.readPixels(q,te,ie,Y,Le.convert(We),Le.convert(ze),Me))}finally{let Ge=R!==null?_e.get(R).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,q,te,ie,Y,Me,Pe,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(q>=0&&q<=w.width-ie&&te>=0&&te<=w.height-Y){le.bindFramebuffer(C.FRAMEBUFFER,Ue);let Ge=w.textures[Ne],We=Ge.format,ze=Ge.type;if(!j.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.bufferData(C.PIXEL_PACK_BUFFER,Me.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne),C.readPixels(q,te,ie,Y,Le.convert(We),Le.convert(ze),0);let it=R!==null?_e.get(R).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,it);let gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await qu(C,gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Me),C.deleteBuffer(Ke),C.deleteSync(gt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,te=0){let ie=Math.pow(2,-te),Y=Math.floor(w.image.width*ie),Me=Math.floor(w.image.height*ie),Pe=q!==null?q.x:0,Ne=q!==null?q.y:0;de.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,te,0,0,Pe,Ne,Y,Me),le.unbindTexture()};let hd=C.createFramebuffer(),dd=C.createFramebuffer();this.copyTextureToTexture=function(w,q,te=null,ie=null,Y=0,Me=null){Me===null&&(Y!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Y,Y=0):Me=0);let Pe,Ne,Ue,Ge,We,ze,Ke,it,gt,ct=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(te!==null)Pe=te.max.x-te.min.x,Ne=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,We=te.min.y,ze=te.isBox3?te.min.z:0;else{let Jt=Math.pow(2,-Y);Pe=Math.floor(ct.width*Jt),Ne=Math.floor(ct.height*Jt),w.isDataArrayTexture?Ue=ct.depth:w.isData3DTexture?Ue=Math.floor(ct.depth*Jt):Ue=1,Ge=0,We=0,ze=0}ie!==null?(Ke=ie.x,it=ie.y,gt=ie.z):(Ke=0,it=0,gt=0);let rt=Le.convert(q.format),Ve=Le.convert(q.type),ft;q.isData3DTexture?(de.setTexture3D(q,0),ft=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(de.setTexture2DArray(q,0),ft=C.TEXTURE_2D_ARRAY):(de.setTexture2D(q,0),ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let Qe=C.getParameter(C.UNPACK_ROW_LENGTH),Ot=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Oi=C.getParameter(C.UNPACK_SKIP_PIXELS),zt=C.getParameter(C.UNPACK_SKIP_ROWS),Ps=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ct.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ct.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);let pt=w.isDataArrayTexture||w.isData3DTexture,Zt=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Jt=_e.get(w),It=_e.get(q),Ft=_e.get(Jt.__renderTarget),Ga=_e.get(It.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,Ft.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ga.__webglFramebuffer);for(let di=0;di<Ue;di++)pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(w).__webglTexture,Y,ze+di),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(q).__webglTexture,Me,gt+di)),C.blitFramebuffer(Ge,We,Pe,Ne,Ke,it,Pe,Ne,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||_e.has(w)){let Jt=_e.get(w),It=_e.get(q);le.bindFramebuffer(C.READ_FRAMEBUFFER,hd),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,dd);for(let Ft=0;Ft<Ue;Ft++)pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,Y,ze+Ft):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jt.__webglTexture,Y),Zt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.__webglTexture,Me,gt+Ft):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,It.__webglTexture,Me),Y!==0?C.blitFramebuffer(Ge,We,Pe,Ne,Ke,it,Pe,Ne,C.COLOR_BUFFER_BIT,C.NEAREST):Zt?C.copyTexSubImage3D(ft,Me,Ke,it,gt+Ft,Ge,We,Pe,Ne):C.copyTexSubImage2D(ft,Me,Ke,it,Ge,We,Pe,Ne);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Zt?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(ft,Me,Ke,it,gt,Pe,Ne,Ue,rt,Ve,ct.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(ft,Me,Ke,it,gt,Pe,Ne,Ue,rt,ct.data):C.texSubImage3D(ft,Me,Ke,it,gt,Pe,Ne,Ue,rt,Ve,ct):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Me,Ke,it,Pe,Ne,rt,Ve,ct.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Me,Ke,it,ct.width,ct.height,rt,ct.data):C.texSubImage2D(C.TEXTURE_2D,Me,Ke,it,Pe,Ne,rt,Ve,ct);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ot),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oi),C.pixelStorei(C.UNPACK_SKIP_ROWS,zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ps),Me===0&&q.generateMipmaps&&C.generateMipmap(ft),le.unbindTexture()},this.initRenderTarget=function(w){_e.get(w).__webglFramebuffer===void 0&&de.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?de.setTextureCube(w,0):w.isData3DTexture?de.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?de.setTexture2DArray(w,0):de.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){T=0,I=0,R=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Ah=["ciudad.webp","plaza.webp","puerto.webp","avenida.webp","rotulo.webp","unidades.webp","conectores.webp","complementos.webp","mochilas.webp","audio1.webp","audio2.webp","piedra.webp","mouse-color.webp","mouse-negro.webp","teclados.webp"],Er={"mouse-logitech-m317c-chirpy-bird":[0,150,28,476,599],"mouse-logitech-m240-bluetooth":[0,777,29,1100,598],"mouse-logitech-m317c-floral":[0,147,656,478,1228],"mouse-logitech-m317c-golden-garden":[0,774,657,1104,1228],"mouse-targus-mini":[1,247,19,619,692],"mouse-targus-w839":[1,868,52,1294,687],"mouse-logitech-m170-negro":[1,1525,43,1949,697],"mini-teclado-plegable":[2,170,15,1084,271],"teclado-plegable-ergo":[2,173,290,1079,557],"teclado-logitech-k250-inalambrico-negro":[2,161,582,1093,891],"teclado-logitech-k270-espanol-negro":[2,82,916,1171,1241]},Ar={"skullcandy-method-active":[1,0],"skullcandy-jib-bluetooth":[1,1],"skullcandy-jib-active-ipx4":[1,2],"skullcandy-riff-blanco":[0,0],"skullcandy-riff-gray-miami":[0,1],"auricular-inalambrico-traductor-idiomas-m113":[0,2],"auricular-inalambrico-traductor-idiomas-yyk-q65":[0,3]};var Ca={"pendrive-lexar-s80-128gb":[0,112,116,331,785,"Lexar","S80","128 GB"],"pendrive-lexar-s60-64gb":[0,549,108,783,785,"Lexar","S60","64 GB"],"pendrive-sandisk-cruzer-blade-64gb":[0,982,122,1228,783,"SanDisk","Cruzer Blade","64 GB"],"pendrive-lexar-v40-64gb":[0,1431,118,1672,785,"Lexar","V40","64 GB"],"cable-belkin-usd-to-microusb":[1,75,28,349,394,"belkin","Micro USB"],"cable-de-datos-carga-usb-a-to-type-c-oculus":[1,485,32,761,395,"Oculus","USB-A  /  USB-C"],"cable-hdmi-1-8-metros-ob80":[1,898,28,1189,396,"OB80","HDMI   \xB7   1,8 m"],"cable-hdmi-3-0-metros-ob80":[1,898,28,1189,396,"OB80","HDMI   \xB7   3 m"],"cable-hdmi-3-0-metros-ob90":[1,72,450,353,812,"OB90","HDMI   \xB7   3 m"],"cable-hdmi-1-8-metros-ob360":[1,481,438,765,809,"OB360","HDMI   \xB7   1,8 m"],"cable-hdmi-3-0-metros-ob360":[1,481,438,765,809,"OB360","HDMI   \xB7   3 m"],"Cable carga-datos USB to Type C":[1,901,447,1186,814,"USB-C","Datos y carga"],"cable-datos-carga-soporte":[1,77,865,359,1234,"USB-C","Con soporte"],"cable-carga-con-luz":[1,484,858,766,1232,"USB-C","Con luz"],"estuche-multicable":[1,858,867,1222,1237,"Multicable","Estuche"],"alpinestar-remera-linea-combo-tee-talle-m":[2,49,52,395,381],"gopro-bolsa-de-soportes-diversos":[2,444,61,807,383],"gopro-carcasa-para-muneca":[2,877,64,1216,366],"gopro-soportes-removibles":[2,44,517,398,731],"soporte-tv":[2,443,473,810,779],"soporte-celular-moto-bici-wa1":[2,881,458,1211,797],"aspiradora-solpadora-aire-portatil-hogar-auto":[2,42,869,390,1200],"smartwatch-inteligente-h59":[2,443,937,809,1119],"smartwatch-tank-m1":[2,886,864,1197,1221]};var Ch={"mochila-targus-intellect-15-6-16l":{tile:0,width:1254,height:1254,left:147,right:491,top:47,bottom:584,rows:[[271,327],[192,455],[172,472],[162,480],[156,485],[152,488],[150,489],[149,490],[149,491],[148,491],[148,491],[148,491],[147,491],[147,491],[147,491],[147,490],[147,490],[147,490],[147,489],[147,489],[148,488],[148,488],[148,487],[149,486],[149,486],[150,485],[151,484],[152,483],[153,482],[155,480],[157,478],[160,476],[163,473],[167,469],[171,465],[177,459],[185,452],[195,442],[208,430],[229,408],[294,341]]},"mochila-targus-intellect-essential-15-6":{tile:0,width:1254,height:1254,left:775,right:1099,top:28,bottom:580,rows:[[848,980],[801,1073],[788,1086],[782,1092],[779,1096],[777,1098],[776,1099],[775,1099],[775,1099],[776,1099],[776,1099],[777,1098],[777,1098],[778,1097],[778,1097],[778,1096],[778,1096],[779,1097],[778,1097],[779,1096],[779,1096],[779,1095],[780,1095],[780,1095],[781,1094],[781,1093],[782,1093],[783,1092],[784,1090],[787,1088],[791,1084],[797,1078],[807,1068],[822,1052],[827,1045],[826,1045],[827,1045],[866,985],[897,978],[908,968],[934,943]]},"mochila-targus-intellect-essential-carga-superior":{tile:0,width:1254,height:1254,left:138,right:500,top:663,bottom:1222,rows:[[285,363],[171,469],[155,484],[147,491],[143,495],[140,498],[139,499],[139,500],[139,500],[139,500],[139,500],[140,499],[140,499],[142,498],[143,497],[144,496],[146,493],[146,492],[147,490],[148,489],[150,488],[151,486],[152,485],[153,483],[155,482],[156,480],[157,479],[159,477],[160,476],[161,474],[163,471],[165,469],[167,466],[170,463],[174,459],[179,454],[186,446],[196,435],[210,422],[232,402],[311,331]]},"mochila-targus-intellect-advanced-15-6":{tile:0,width:1254,height:1254,left:745,right:1135,top:655,bottom:1222,rows:[[831,1001],[765,1108],[757,1123],[752,1128],[749,1131],[747,1133],[746,1134],[745,1135],[745,1135],[746,1135],[747,1134],[749,1132],[751,1130],[753,1127],[757,1123],[760,1122],[764,1119],[765,1118],[765,1118],[765,1117],[762,1117],[762,1116],[762,1115],[760,1114],[759,1113],[761,1112],[767,1111],[766,1110],[770,1109],[771,1107],[772,1106],[770,1104],[774,1101],[782,1097],[789,1092],[800,1081],[828,1060],[837,1043],[900,980],[913,967],[934,945]]},"mochila-targus-intellect-advanced-nuevomodelo":{tile:1,width:1254,height:1254,left:134,right:519,top:28,bottom:575,rows:[[233,369],[169,487],[160,495],[154,500],[150,505],[146,508],[143,512],[141,514],[139,515],[138,516],[136,518],[135,518],[134,519],[134,519],[134,518],[135,517],[137,515],[141,512],[144,508],[148,503],[149,503],[150,502],[151,501],[152,500],[154,499],[156,497],[158,496],[160,494],[163,491],[167,488],[171,484],[176,480],[169,474],[177,468],[189,461],[206,451],[219,438],[243,413],[261,392],[277,376],[305,348]]},"mochila-targus-sport-15-6":{tile:1,width:1254,height:1254,left:755,right:1127,top:20,bottom:574,rows:[[841,1044],[781,1100],[782,1098],[772,1108],[766,1114],[762,1118],[759,1121],[757,1123],[756,1125],[755,1126],[755,1126],[755,1126],[755,1126],[757,1124],[759,1122],[763,1118],[768,1111],[771,1108],[772,1107],[772,1106],[772,1106],[772,1105],[773,1104],[773,1103],[774,1102],[775,1101],[777,1099],[779,1097],[782,1094],[786,1091],[789,1088],[794,1083],[800,1078],[809,1071],[814,1066],[817,1063],[823,1056],[853,1024],[867,1010],[886,990],[931,947]]},"mochila-targus-ascend-16":{tile:1,width:1254,height:1254,left:117,right:531,top:659,bottom:1219,rows:[[330,361],[147,498],[138,508],[131,516],[126,521],[122,524],[120,525],[119,527],[118,529],[117,530],[117,531],[117,531],[117,531],[118,530],[120,529],[122,528],[124,525],[127,522],[130,518],[131,514],[134,512],[135,509],[136,508],[137,506],[138,505],[139,504],[140,502],[141,501],[143,500],[145,499],[147,497],[151,494],[154,491],[159,487],[164,482],[172,476],[183,467],[197,455],[219,436],[261,401],[321,344]]},"mochila-targus-geolite-essential-15-16":{tile:1,width:1254,height:1254,left:740,right:1136,top:650,bottom:1217,rows:[[782,1093],[759,1119],[753,1125],[749,1129],[747,1131],[745,1132],[744,1133],[743,1134],[742,1135],[741,1135],[740,1136],[741,1136],[741,1136],[741,1136],[742,1136],[742,1135],[742,1135],[743,1135],[742,1134],[743,1134],[743,1133],[743,1133],[744,1132],[744,1132],[745,1131],[745,1130],[746,1129],[747,1127],[749,1125],[751,1122],[753,1118],[757,1113],[762,1108],[767,1102],[775,1094],[787,1084],[804,1068],[837,1041],[876,1004],[895,987],[933,949]]},"mochila-targus-geolite-advanced-ecosmart-16":{tile:2,width:1254,height:1254,left:117,right:524,top:25,bottom:583,rows:[[188,436],[154,489],[146,498],[139,505],[133,511],[128,515],[124,519],[121,521],[119,522],[118,523],[117,524],[118,524],[119,524],[121,522],[123,517],[129,512],[130,511],[130,511],[131,511],[132,510],[133,509],[134,508],[136,507],[137,505],[139,504],[140,502],[142,500],[145,498],[147,496],[150,493],[153,489],[157,485],[162,480],[169,473],[178,464],[189,454],[204,438],[230,413],[244,400],[264,379],[310,332]]},"mochila-targus-city-16-negro":{tile:2,width:1254,height:1254,left:740,right:1119,top:23,bottom:584,rows:[[857,994],[794,1079],[783,1092],[770,1098],[762,1104],[756,1108],[752,1111],[748,1113],[745,1115],[743,1117],[741,1118],[741,1119],[741,1119],[741,1119],[743,1119],[745,1118],[751,1116],[754,1115],[758,1114],[759,1114],[759,1113],[760,1111],[761,1110],[762,1109],[763,1107],[765,1105],[768,1102],[771,1099],[775,1095],[779,1092],[784,1087],[790,1082],[796,1076],[803,1069],[812,1061],[824,1049],[843,1033],[855,1021],[864,1012],[882,995],[923,954]]},"mochila-targus-classic-negra-16":{tile:2,width:1254,height:1254,left:111,right:539,top:653,bottom:1239,rows:[[202,272],[165,491],[149,505],[137,518],[129,523],[123,527],[119,530],[115,533],[113,536],[112,538],[111,538],[111,539],[112,538],[114,536],[118,532],[124,525],[129,520],[136,515],[136,514],[137,513],[138,512],[138,511],[139,510],[140,509],[140,508],[141,507],[142,506],[144,504],[145,503],[147,500],[150,498],[153,494],[157,489],[162,483],[170,476],[179,466],[191,455],[209,436],[243,402],[315,331],[320,326]]},"mochila-targus-terra-ecosmart-15-16":{tile:2,width:1254,height:1254,left:735,right:1136,top:657,bottom:1239,rows:[[825,1052],[788,1086],[781,1094],[775,1100],[771,1104],[766,1109],[762,1113],[758,1116],[755,1119],[752,1122],[749,1125],[746,1127],[743,1130],[747,1126],[747,1126],[747,1126],[746,1126],[747,1126],[737,1136],[737,1135],[739,1133],[756,1118],[758,1117],[756,1118],[758,1116],[759,1117],[758,1117],[764,1111],[767,1108],[770,1105],[773,1102],[777,1098],[782,1094],[787,1090],[796,1082],[802,1075],[799,1078],[796,1080],[794,1083],[792,1085],[835,1044]]},"mochila-targus-avila-15-16":{tile:3,width:1254,height:1254,left:129,right:502,top:44,bottom:606,rows:[[332,377],[153,478],[138,493],[134,497],[132,499],[130,501],[130,501],[129,502],[129,501],[130,501],[130,500],[131,500],[132,499],[132,499],[133,498],[134,497],[135,496],[136,495],[137,494],[138,493],[139,492],[139,491],[140,490],[141,489],[142,488],[144,487],[145,489],[147,489],[149,483],[152,480],[155,477],[160,472],[166,467],[174,460],[185,450],[202,435],[227,410],[252,384],[263,374],[278,359],[311,328]]},"funda-targus-intellect-pocket-negra-16":{tile:3,width:1254,height:1254,left:670,right:1210,top:183,bottom:562,rows:[[719,1165],[694,1189],[684,1199],[679,1204],[676,1207],[674,1209],[673,1209],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1209],[672,1209],[672,1209],[671,1209],[671,1209],[671,1209],[671,1209],[671,1209],[670,1209],[670,1209],[670,1209],[671,1208],[671,1208],[671,1208],[671,1208],[671,1208],[672,1208],[672,1206],[672,1206],[672,1206],[673,1206],[675,1205],[678,1204],[682,1201],[677,1197],[690,1190],[705,1177],[719,1145]]},"funda-targus-puffer-negra":{tile:3,width:1254,height:1254,left:34,right:589,top:773,bottom:1141,rows:[[72,541],[50,574],[42,581],[38,586],[36,588],[35,588],[34,589],[34,589],[34,589],[34,589],[35,589],[35,589],[35,589],[35,589],[35,589],[35,588],[35,589],[35,588],[35,589],[35,589],[35,588],[35,589],[35,588],[35,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,587],[36,587],[37,586],[37,586],[38,585],[39,584],[42,582],[46,578],[54,570],[68,557],[142,472]]},"funda-targus-puffer-azul":{tile:3,width:1254,height:1254,left:663,right:1217,top:773,bottom:1141,rows:[[702,1176],[679,1202],[671,1209],[667,1214],[664,1215],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1215],[665,1215],[666,1215],[668,1213],[671,1211],[676,1207],[684,1201],[697,1188],[766,1121]]}};var Rh={"pendrive-lexar-s60-64gb":["portada-lexar-s60",370,407,139,55,279,329],"aspiradora-solpadora-aire-portatil-hogar-auto":["portada-aspiradora",1050,700,42,5,1008,695],"smartwatch-inteligente-h59":["portada-h59",1050,700,68,54,982,664]},g1=[["mouse-color",1254,1254],["mouse-negro",2172,724],["teclados",1254,1254],["unidades",1774,887],["conectores",1254,1254],["complementos",1254,1254]];function _1(i){if(Rh[i])return Rh[i];let e=Ch[i];if(e){let{tile:l,left:c,right:u,top:h,bottom:p,width:d,height:g}=e,_=l%2*d,m=Math.floor(l/2)*g;return["mochilas",d*2,g*2,_+c-7,m+h-7,_+u+8,m+p+8]}if(Ar[i]){let[l,c]=Ar[i],u=l?3:2,h=l?724:627,p=c%u*h,d=Math.floor(c/u)*h;return[l?"audio2":"audio1",h*u,l?h:h*2,p+3,d+3,p+h-3,d+h-3]}let t=Er[i]||Ca[i];if(!t)throw Error("Falta portada para "+i);let[n,s,r,o,a]=t;return[...g1[n+(Er[i]?0:3)],s,r,o,a]}var x1=i=>i+(i==="portada-lexar-s60"?".png":".webp");function Ra(i,e=""){let[t,n,s,r,o,a,l]=_1(i.id),c=a-r,u=l-o,h="url("+e+x1(t)+") "+100*r/(n-c)+"% "+100*o/(s-u)+"% / "+100*n/c+"% "+100*s/u+"% no-repeat";return'<span class="portada" aria-hidden="true"><i style="width:min(100cqw,'+100*c/u+"cqh);aspect-ratio:"+c+"/"+u+";background:"+h+'"></i></span>'}async function hc(i,e){if(location.origin!=="https://santelmocomputacion.com.ar"||!["order","payment","status","stock","quote"].includes(i))throw Error("Entorno no habilitado.");let n=await fetch("/sistemaGestion/api/checkout/"+i,{method:"POST",headers:{"Content-Type":"application/json"},mode:"same-origin",redirect:"error",credentials:"omit",cache:"no-store",body:JSON.stringify(e),signal:AbortSignal.timeout(22e3)}),s=await n.json();if(!n.ok)throw Object.assign(Error("No se pudo completar la operaci\xF3n."),{status:n.status,code:s?.code,quote:s?.quote,notice:s?.error});return s}var Ph=i=>Number.isSafeInteger(i?.centavos)&&i.centavos>0&&Number.isSafeInteger(i.fecha)&&i.fecha>0,ui=null,dc=!1,v1=new Intl.NumberFormat("es-AR",{maximumFractionDigits:0}),y1=new Intl.NumberFormat("es-AR",{minimumFractionDigits:2,maximumFractionDigits:2});function b1(i){return"$ "+(i%100?y1:v1).format(i/100)}function Ih(i,e){let n=Math.round(i*100)*e;return!Number.isSafeInteger(n)||n<=0?null:Math.round(n/100)}function M1(i,e){if(!e?.precios)return null;let t=e.precios[i.id];return Number.isSafeInteger(t)&&t>0?Ih(t/100,e.centavos):null}var Ia=i=>M1(i,ui);function gn(i){let e=Ia(i);return e?b1(e):"Consultar"}var fc=i=>'<span class="'+(gn(i).includes(",")?"con-centavos":"")+'" data-sku="'+encodeURIComponent(i.id)+'" data-usd="'+i.usd+'">'+gn(i)+"</span>",pc=async()=>{};function mc(){return ui?dc?"Precios en pesos \xB7 Cotizaci\xF3n de Gesti\xF3n":"Precios en pesos \xB7 \xDAltimo valor guardado el "+new Date(ui.fecha).toLocaleString("es-AR",{dateStyle:"short",timeStyle:"short"}):"Cotizaci\xF3n no disponible"}function Lh(i=()=>{}){let e=!1,t=0;function n(r){if(r){for(let o of document.querySelectorAll("[data-usd]"))o.textContent=gn({id:decodeURIComponent(o.dataset.sku||""),usd:Number(o.dataset.usd)}),o.classList.toggle("con-centavos",o.textContent.includes(","));i()}for(let o of document.querySelectorAll("[data-estado-precios]"))o.textContent=mc()}async function s(r=!1){if(e||document.hidden||r!==!0&&Date.now()-t<12e3)return;e=!0;let o=ui;try{let a=await fetch("/sistemaGestion/api/checkout/prices",{cache:"no-store",credentials:"omit",redirect:"error",signal:AbortSignal.timeout(18e3)}),l=a.ok&&await a.json(),c={centavos:l.rate_cents,precios:l.prices,fecha:Date.now()};if(!!1&&(!c.precios||typeof c.precios!="object"||Array.isArray(c.precios)))throw Error("Sin lista Web");if(!Ph(c)||Math.abs(Date.now()-c.fecha)>18e4)throw Error("Cotizaci\xF3n no confirmada");ui=c,dc=!0}catch{dc=!1,ui=null}e=!1,t=Date.now(),n(o?.centavos!==ui?.centavos||JSON.stringify(o?.precios)!==JSON.stringify(ui?.precios))}n(!1),location.protocol!=="file:"&&(pc=()=>s(!0),s(),setInterval(s,6e4),document.addEventListener("visibilitychange",s),window.addEventListener("pageshow",s))}var gc=[{id:"skullcandy-method-active",name:"Skullcandy Method Active",usd:59,description:"Up to 10 Hours of Battery + Rapid Charge IPX7 Sweat and Waterproof Secure FitFin\u2122 Ear Gels Magnetic Earbuds Encuentra tus aud\xEDfonos Contenido Aud\xEDfonos Method\xAE Active Wireless Earbuds Gomitas de Gel (S, M) Cable de Carga",group:1,images:["fotos/0-0.webp","fotos/0-1.webp","fotos/0-2.webp"]},{id:"skullcandy-jib-bluetooth",name:"Skullcandy Jib Bluetooth",usd:35.92,description:"Microfono Liviano Color: Negro c/verdeAgua CARACTER\xCDSTICAS LO MEJOR DEL BLUETOOTH\xAE Bluetooth te permite descubrir la libertad de recibir llamadas y escuchar tu m\xFAsica de forma inal\xE1mbrica. LISTOS PARA TODO Un micr\xF3fono y",group:1,images:["fotos/1-0.webp","fotos/1-1.webp","fotos/1-2.webp"]},{id:"skullcandy-jib-active-ipx4",name:"Skullcandy Jib + Active IPx4",usd:31.68,description:"Tecnolog\xEDa Bluetooth\xAE Wireless 8 horas de bater\xEDa Secure FitFin\u2122 Gels Resistente al agua y al sudor (IPX4) Control de llamad as y Tracks Activate Assistant",group:1,images:["fotos/2-0.webp","fotos/2-1.webp","fotos/2-2.webp"]},{id:"skullcandy-riff-blanco",name:"Skullcandy Riff Blanco",usd:71.15,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/3-0.webp","fotos/3-1.webp","fotos/3-2.webp"]},{id:"skullcandy-riff-gray-miami",name:"Skullcandy Riff Gray Miami",usd:69.24,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/4-0.webp","fotos/4-1.webp","fotos/4-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-m113",name:"Auricular Inalambrico+Traductor Idiomas M113",usd:24.05,description:"Auricular inal\xE1mbrico con funci\xF3n traductor de idiomas. Posee activaci\xF3n de por vida en la app. Distancia: 10m. Carga en 2hrs. Uso: 4-5 hrs. 40mAh. Interpretaci\xF3n simult\xE1nea. Asistente de reuniones.",group:1,images:["fotos/5-0.webp","fotos/5-1.webp","fotos/5-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-yyk-q65",name:"Auricular Inalambrico+ Traductor Idiomas YYK-Q65",usd:18.54,description:"Auricular Bluetooth + Traductor de idiomas. Distancia: 10m. Touch. Carga en 1.5hrs. Uso de m\xFAsica hasta 6hrs.",group:1,images:["fotos/6-0.webp","fotos/6-1.webp","fotos/6-2.webp"]},{id:"pendrive-lexar-s80-128gb",name:"Pendrive Lexar S80 128GB",usd:22.6,description:"Pendrive Lexar S80 JumpDri ve 128Gb USB 3.1 Lectura hasta 150 MB/s",group:3,images:["fotos/8-0.webp","fotos/8-1.webp","fotos/8-2.webp"]},{id:"pendrive-lexar-s60-64gb",name:"Pendrive Lexar S60 64GB",usd:9.35,description:"Pendrive Lexar S60 JUMPDRIVE 64 Gb USB 2.1",group:3,images:["fotos/9-0.webp","fotos/9-1.webp","fotos/9-2.webp"]},{id:"pendrive-sandisk-cruzer-blade-64gb",name:"Pendrive Sandisk Cruzer Blade 64GB",usd:12.58,description:"Pendrive Sandisk Cruzer Blade de 64GB.",group:3,images:["fotos/10-0.webp","fotos/10-1.webp","fotos/10-2.webp"]},{id:"pendrive-lexar-v40-64gb",name:"Pendrive Lexar V40 64GB",usd:11.33,description:"Pendrive Lexar V40 de 64GB.",group:3,images:["fotos/11-0.webp","fotos/11-1.webp","fotos/11-2.webp"]},{id:"mochila-targus-intellect-15-6-16l",name:'Mochila Targus Intellect 15-16 "',usd:17.16,description:'Mochila Targus Intellect 15-16 ".',group:0,images:["fotos/12-0.webp","fotos/12-1.webp","fotos/12-2.webp"]},{id:"mochila-targus-intellect-essential-15-6",name:"Mochila Targus Intellect Essential 15.6",usd:15.89,description:"Mochila con compartimiento especial para notebook hasta 15.6. Dise\xF1o compacto y elegante con tres bolsillos principales, incluyendo acceso lateral para la laptop. Liviana y c\xF3moda, con panel trasero de malla respirable y correas contorneadas para mejor distribuci\xF3n del peso.",group:0,images:["fotos/13-0.webp","fotos/13-1.webp","fotos/13-2.webp"]},{id:"mochila-targus-intellect-essential-carga-superior",name:"Mochila Targus Intellect Essential Carga Superior",usd:15.57,description:"Mochila Targus Intellect Essential Carga Superior.",group:0,images:["fotos/14-0.webp","fotos/14-1.webp","fotos/14-2.webp"]},{id:"mouse-logitech-m317c-chirpy-bird",name:"Mouse Logitech M317c Chirpy Bird",usd:24.66,description:"Mouse M317c CHIRPY BIRD DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniforme",group:2,images:["fotos/15-0.webp","fotos/15-1.webp","fotos/15-2.webp"]},{id:"mouse-logitech-m240-bluetooth",name:"Mouse Logitech M240 Bluetooth",usd:18.2,description:"Mouse M240 for Business Silencioso Bluetooth",group:2,images:["fotos/16-0.webp","fotos/16-1.webp","fotos/16-2.webp"]},{id:"mouse-logitech-m317c-floral",name:"Mouse Logitech M317c Floral",usd:24.66,description:"Dimensiones Mouse Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniform e de Logitech Resoluci\xF3n de sensor: 1000 dpi N\xFAmero de",group:2,images:["fotos/17-0.webp","fotos/17-1.webp","fotos/17-2.webp"]},{id:"mouse-logitech-m317c-golden-garden",name:"Mouse Logitech M317c Golden Garden",usd:24.66,description:"Mouse M317c GOLDEN GARDEN DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 m m Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico unifo",group:2,images:["fotos/18-0.webp","fotos/18-1.webp","fotos/18-2.webp"]},{id:"mouse-targus-mini",name:"Mouse Targus Mini",usd:5.51,description:"Mouse TRAGUS Mini Blue Trace Modelo: Amus75US Sensor Optico Con cable Adaptado a tus movimientos Este mouse es ideal para las personas que se movilizan constantemente para trabajar, ya que su dise\xF1o permite transportarlo",group:2,images:["fotos/19-0.webp","fotos/19-1.webp","fotos/19-2.webp"]},{id:"mouse-targus-w839",name:"Mouse Targus MTG W839",usd:5.85,description:"Es inal\xE1mbrico. Orientaci\xF3n de la mano: ambidiestro. Cuenta con 3 botones para un mayor control. Con sensor \xF3ptico. Resoluci\xF3n de 1200dpi.",group:2,images:["fotos/20-0.webp","fotos/20-1.webp","fotos/20-2.webp"]},{id:"alpinestar-remera-linea-combo-tee-talle-m",name:"Alpinestar Remera - Linea Combo Tee (talle M)",usd:13,description:"Alpinestar - Original - Remera color Blanco Linea Combo Tee Talle: M",group:5,images:["fotos/21-0.webp","fotos/21-1.webp","fotos/21-2.webp"]},{id:"gopro-bolsa-de-soportes-diversos",name:"Gopro Bolsa de soportes diversos",usd:26,description:"Ampl\xEDa tus opciones de montaje GoPro Un recurso muy pr\xE1ctico para soportes y piezas de recambio o repuesto Incluye soportes y accesorios de montaje para varios usos Incluye: Soporte adhesivo curvo Soporte adhesivo plano",group:5,images:["fotos/22-0.webp","fotos/22-1.webp","fotos/22-2.webp"]},{id:"gopro-carcasa-para-muneca",name:"Gopro carcasa para mu\xF1eca",usd:70.58,description:"CARCASA GOPRO DE MU\xD1ECA Ahdwh -301 100% ORIGINAL Lleva la GoPro en la mu\xF1eca como si fuera un re loj. Compatibilidad: HERO4 Black, HERO4 Silver, HERO3+ y HERO3. No es posible acceder a la funcionalidad de pantalla t\xE1ctil",group:5,images:["fotos/23-0.webp","fotos/23-1.webp","fotos/23-2.webp"]},{id:"gopro-soportes-removibles",name:"Gopro soportes removibles",usd:21.45,description:"Este paquete de soportes de instrumentos extra\xEDbles de GoPro le permite montar su GoPro HERO a su guitarra, bater\xEDa, tocadiscos, teclado u otros instrumentos para capturar im\xE1genes de inmersi\xF3n durante la pr\xE1ctica o el r",group:5,images:["fotos/24-0.webp","fotos/24-1.webp","fotos/24-2.webp"]},{id:"soporte-tv",name:"Soporte TV",usd:31.46,description:"Soporte de TV Universal \u2013 Resistente y F\xE1cil de Instalar Soporte para TV ideal para montar tu pantalla en la pared de forma segura y elegante. Compatible con la mayor\xEDa de televisores LED, LCD y Smart TV. Fabricado con m",group:5,images:["fotos/25-0.webp","fotos/25-1.webp"]},{id:"soporte-celular-moto-bici-wa1",name:"Soporte celular Moto-Bici wa1",usd:14.16,description:"Sporte para manillar de motos y bicicletas, hasta 6,5 pulgadas",group:5,images:["fotos/26-0.webp"]},{id:"aspiradora-solpadora-aire-portatil-hogar-auto",name:"Aspiradora Solpadora Aire Portatil Hogar Auto",usd:55.38,description:"Aspiradora inal\xE1mbrica de 3 velocidades con funci\xF3n de soplador. Paquete incluido: 1 aspiradora; 1 boquilla de succi\xF3n larga; 1 cepillo de boca plana; 1 boquilla de succi\xF3n gruesa; 1 boquilla de soplado corta; 1 cable USB; 1 manual de instrucciones.",group:5,images:["fotos/27-0.webp","fotos/27-1.webp","fotos/27-2.webp"]},{id:"cable-belkin-usd-to-microusb",name:"Cable Belkin USB to MicroUSB",usd:6.29,description:"Cable de carga y transferencia de datos Belkin con conexi\xF3n USB A a Micro -USB, ideal para smartphones, tablets, parlantes y otros dispositivos compatibles. Dise\xF1o flexible y resistente para uso diario sin complicaciones",group:4,images:["fotos/28-0.webp","fotos/28-1.webp","fotos/28-2.webp"]},{id:"cable-de-datos-carga-usb-a-to-type-c-oculus",name:"Cable de Datos-Carga USB-A to Type-C Oculus",usd:6.5,description:"Cable de datos para Mete Quest Oculus de alta velocidad Realidad Virtual",group:4,images:["fotos/29-0.webp","fotos/29-1.webp","fotos/29-2.webp"]},{id:"cable-hdmi-1-8-metros-ob80",name:"Cable HDMI 1.8 metros OB80",usd:11.8,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/30-0.webp","fotos/30-1.webp","fotos/30-2.webp"]},{id:"cable-hdmi-3-0-metros-ob80",name:"Cable HDMI 3.0 metros OB80",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/31-0.webp","fotos/31-1.webp","fotos/31-2.webp"]},{id:"cable-hdmi-3-0-metros-ob90",name:"Cable HDMI 3.0 metros OB90",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/32-0.webp","fotos/32-1.webp","fotos/32-2.webp"]},{id:"cable-hdmi-1-8-metros-ob360",name:"Cable HDMI 1.8 metros OB360",usd:15.6,description:"Conector HDMI con giro 360\xB0, ideal para TVs, consolas, laptops y proyectores. Permite conexi\xF3n flexible sin tensionar el cable, con transmisi\xF3n estable de audio y video en Full HD y 4K. Perfecto para espacios reducidos y \xE1ngulos dif\xEDciles.",group:4,images:["fotos/33-0.webp","fotos/33-1.webp","fotos/33-2.webp"]},{id:"cable-hdmi-3-0-metros-ob360",name:"Cable HDMI 3.0 metros OB360",usd:15.73,description:"Conector giratorio 360\xB0, ideal para conectar televisores, consolas, laptops y proyectores con comodidad y sin tensionar el cable. Ofrece excelente transmisi\xF3n d e audio y video digital en alta definici\xF3n, con una conexi\xF3",group:4,images:["fotos/34-0.webp","fotos/34-1.webp","fotos/34-2.webp"]},{id:"Cable carga-datos USB to Type C",name:"Cable carga-datos USB to Type C",usd:15.73,description:"Cable para carga y datos 480 MBPS sporte para carga rapida 1.0m ",group:4,images:["fotos/35-0.webp","fotos/35-1.webp","fotos/35-2.webp"]},{id:"cable-datos-carga-soporte",name:"Cable Datos_Carga Soporte",usd:10.4,description:"Cable de Carga Rapida 2 en 1 con Base. Tipo C a Tipo C, 240W, soporte para telefono.",group:4,images:["fotos/36-0.webp","fotos/36-1.webp","fotos/36-2.webp"]},{id:"cable-carga-con-luz",name:"Cable Carga con Luz",usd:1.3,description:"USB to Tipo C, USB2.0. Compatible con reproductor de MP3 / MP4, consola, camara, telefono movil, multimedia, auricular y reloj inteligente.",group:4,images:["fotos/37-0.webp","fotos/37-1.webp","fotos/37-2.webp"]},{id:"estuche-multicable",name:"Estuche Multicable",usd:2.42,description:"Juego de cables mini estuche, 6 en 1 cable de datos set caja de almacenamiento 60W Digital USB Tipo C.",group:4,images:["fotos/38-0.webp","fotos/38-1.webp","fotos/38-2.webp"]},{id:"mini-teclado-plegable",name:"Mini Teclado Plegable",usd:19.12,description:"Teclado plegable con multiples dispositivos. Conexion inalambrica BT, compatible con dispositivos con Bluetooth. Ultra delgado.",group:2,images:["fotos/39-0.webp","fotos/39-1.webp","fotos/39-2.webp"]},{id:"smartwatch-inteligente-h59",name:"Smartwatch Inteligente H59",usd:37.99,description:"SmartBand H59, diseno deportivo y minimalista. Monitoreo deportivo, control de salud, resistente al agua, medicion de oxigeno en sangre y monitor de ritmo cardiaco.",group:5,images:["fotos/40-0.webp","fotos/40-1.webp","fotos/40-2.webp"]},{id:"smartwatch-tank-m1",name:"Smartwatch Tank M1",usd:58.44,description:"Reloj inteligente TANK M1 con cronografo, despertador, reserva de energia, control remoto, rastreador de sueno, actividad fisica, pasometro, recordatorio de llamadas y mensajes, rastreador de frecuencia cardiaca y resistencia 3ATM.",group:5,images:["fotos/41-0.webp","fotos/41-1.webp","fotos/41-2.webp"]},{id:"mochila-targus-intellect-advanced-15-6",name:"Mochila Targus Intellect Advanced 15.6",usd:21.85,description:"Mochila pr\xE1ctica y elegante para uso diario. Ideal para trabajo, viajes o salidas, combina estilo y funcionalidad. Cuenta con compartimiento acolchado para notebook que brinda protecci\xF3n segura durante el traslado.",group:0,images:["fotos/42-0.webp","fotos/42-1.webp","fotos/42-2.webp"]},{id:"mochila-targus-intellect-advanced-nuevomodelo",name:"Mochila Targus Intellect Advanced NuevoModelo",usd:20.59,description:"Mochila Targus Intellect Advanced NuevoModelo.",group:0,images:["fotos/43-0.webp","fotos/43-1.webp","fotos/43-2.webp"]},{id:"mochila-targus-sport-15-6",name:"Mochila Targus Sport 15.6",usd:37.23,description:"Mochila deportiva 15.6, dise\xF1ada para profesionales en movimiento. Liviana, c\xF3moda y moderna, cuenta con bolsillo frontal con cremallera, compartimientos para botellas, manija reforzada, correas contorneadas y detalles reflectantes para mayor visibilidad.",group:0,images:["fotos/44-0.webp","fotos/44-1.webp","fotos/44-2.webp"]},{id:"mochila-targus-ascend-16",name:'Mochila Targus Ascend 16"',usd:31.46,description:"Compartimento principal amplio con soporte suspendido para notebook, compatible con notebooks de 15 a 16 pulgadas. Bolsillo frontal oculto de acceso r\xE1pido. Bolsillo de seguridad oculto en la parte baja del panel trasero. Bolsillo especial para Notebook. Dos bolsillos laterales para botellas de agua. Correas de hombro contorneadas y ajustables, y manija superior reforzada.",group:0,images:["fotos/45-0.webp","fotos/45-1.webp","fotos/45-2.webp"]},{id:"mochila-targus-geolite-essential-15-16",name:'Mochila Targus Geolite Essential 15-16"',usd:20.21,description:'La mochila GeoLite EcoSmart Essentials de 15-16" ofrece una protecci\xF3n pr\xE1ctica en un dise\xF1o estilizado. El panel trasero acolchado y las correas ajustables para los hombros a\xF1aden comodidad personal. Bolsillo frontal con cremallera ofrece un f\xE1cil acceso a los accesorios. Con su exterior resistente al agua y su interior respetuoso con el medio ambiente, esta mochila ofrece estilo, funcionalidad y sostenibilidad, manteni\xE9ndote a ti y a tu equipo preparados para el largo plazo.',group:0,images:["fotos/46-0.webp","fotos/46-1.webp","fotos/46-2.webp"]},{id:"mochila-targus-geolite-advanced-ecosmart-16",name:'Mochila Targus Geolite Advanced EcoSmart 16"',usd:37.01,description:'EcoSmart. Compartimento espec\xEDfico para port\xE1til con soporte multiajuste para port\xE1tiles de 14-16". Gran compartimento principal secundario. Amplia organizaci\xF3n con dos bolsillos delanteros de acceso r\xE1pido con cremallera y un bolsillo interior de malla. Dos pr\xE1cticos bolsillos para botellas de agua.',group:0,images:["fotos/47-0.webp","fotos/47-1.webp","fotos/47-2.webp"]},{id:"teclado-plegable-ergo",name:"Teclado Inalambrico Targus Plegable Negro",usd:22.65,description:"Despliega este teclado ligero de bolsillo, alimentado por una bater\xEDa recargable con autonom\xEDa de 36 horas, y estar\xE1s listo para todo durante muchas horas seguidas. Dotado de un dise\xF1o ergon\xF3mico dividido que permite una posici\xF3n natural de las mu\xF1ecas, evitando as\xED tener que forzar las manos y las mu\xF1ecas a enderezarse. Gracias a la fiable conexi\xF3n Bluetooth 5.1, empareja y guarda tu smartphone iOS, Android o Windows, tablet o port\xE1til.",group:2,images:["fotos/48-0.webp","fotos/48-1.webp","fotos/48-2.webp"]},{id:"mochila-targus-city-16-negro",name:'Mochila Targus City 16" Negro',usd:19.9,description:"La Targus City es una mochila negra de 22 litros dise\xF1ada para transportar ordenadores port\xE1tiles. Llevar accesorios tecnol\xF3gicos de forma segura y organizada. Con un dise\xF1o moderno y profesional, es ideal para estudiantes, profesionales y viajeros que necesitan un accesorio funcional y duradero en su rutina diaria.",group:0,images:["fotos/49-0.webp","fotos/49-1.webp","fotos/49-2.webp"]},{id:"mochila-targus-classic-negra-16",name:'Mochila Targus Classic Negra 16"',usd:39.33,description:'Mochila Targus Classic Negra 16".',group:0,images:["fotos/50-0.webp","fotos/50-1.webp","fotos/50-2.webp"]},{id:"mouse-logitech-m170-negro",name:"Mouse Logitech M170 Negro",usd:9,description:"Mouse Logitech M170 Negro.",group:2,images:["fotos/51-0.webp","fotos/51-1.webp","fotos/51-2.webp"]},{id:"teclado-logitech-k250-inalambrico-negro",name:"Teclado Logitech K250 Bluetooth Negro",usd:19.37,description:"Teclado inal\xE1mbrico con conexi\xF3n Bluetooth. Color negro.",group:2,images:["fotos/52-0.webp","fotos/52-1.webp","fotos/52-2.webp"]},{id:"teclado-logitech-k270-espanol-negro",name:"Teclado Logitech K270 Espa\xF1ol Negro",usd:20.24,description:"Teclado Logitech K270 Espa\xF1ol Negro. Distribuci\xF3n en espa\xF1ol con tecla \xD1.",group:2,images:["fotos/53-0.webp","fotos/53-1.webp","fotos/53-2.webp"]},{id:"mochila-targus-terra-ecosmart-15-16",name:'Mochila Targus Terra EcoSmart 15-16"',usd:34.08,description:"La mochila complementa tu look profesional a la vez que te permite hacer la transici\xF3n sin problemas a los senderos los fines de semana. Protege tu equipo mientras te mueves por las abarrotadas calles de la ciudad gracias a los cierres antirrobo integrados en los bolsillos principales. Cuenta con cubierta para la lluvia y arn\xE9s frontal para el casco. Con un forro interior fabricado con materiales reciclados, esta mochila se ha dise\xF1ado para proteger tus objetos esenciales y el medio ambiente. Duradera y cuidadosamente dise\xF1ada, te permite seguir aventur\xE1ndote con estilo durante a\xF1os.",group:0,images:["fotos/54-0.webp","fotos/54-1.webp","fotos/54-2.webp"]},{id:"mochila-targus-avila-15-16",name:'Mochila Targus Avila 15-16"',usd:57.19,description:'La mochila \xC1vila de 15-16" es perfecta para llevar a diario y atraer todas las miradas. Cremallera para el port\xE1til que mantiene tu tecnolog\xEDa segura, adem\xE1s de un compartimento principal secundario con multitud de bolsillos para una organizaci\xF3n sin esfuerzo. Un bolsillo oculto en la parte posterior a\xF1ade una capa de seguridad para tus objetos de valor, mientras que las correas acolchadas ajustables para los hombros te ofrecen comodidad incluso en los d\xEDas m\xE1s largos. Herrajes met\xE1licos de primera calidad con detalles de piel vegana. Fabricado con 14 botellas de agua recicladas y otros materiales reciclados.',group:0,images:["fotos/55-0.webp","fotos/55-1.webp","fotos/55-2.webp"]},{id:"funda-targus-intellect-pocket-negra-16",name:'Funda Targus Intellect Pocket Negra 16"',usd:13.42,description:'Funda Targus Intellect Pocket Negra 16".',group:0,images:["fotos/56-0.webp","fotos/56-1.webp","fotos/56-2.webp"]},{id:"funda-targus-puffer-negra",name:"Funda Targus Puffer Negra",usd:24.93,description:"Funda Targus Puffer Negra.",group:0,images:["fotos/57-0.webp","fotos/57-1.webp","fotos/57-2.webp"]},{id:"funda-targus-puffer-azul",name:"Funda Targus Puffer Azul",usd:24.93,description:"Funda Targus Puffer Azul.",group:0,images:["fotos/58-0.webp","fotos/58-1.webp","fotos/58-2.webp"]}];function Dh(i){return i===1?"Disponible":i===0?"Sin stock":i===void 0?"Consultando\u2026":"Consultar stock"}function w1(i){return Number.isInteger(i)&&i>=0&&i<=10?i:null}async function T1(i){try{if(!!1){if(i==="/stock.json")return await hc("stock",{skus:gc.map(r=>r.id)});let t=new URL(i,location.origin).searchParams.get("sku"),n=gc.find(r=>r.id===t);if(!n)return null;let s=await hc("quote",{sku:t});return s.sku!==t||s.mercadopago!==!0||s.reservation_minutes!==15||!Number.isSafeInteger(s.unit_cents)||s.unit_cents<=0?null:(s.unit_cents!==Ia(n)&&await pc(),s.unit_cents===Ia(n)?{sku:t,max:s.max_quantity}:null)}let e=await fetch(i,{credentials:"omit",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(1e4)});if(e.ok)return await e.json()}catch(e){if(!!1&&e.code==="sold_out")return{sku:new URL(i,location.origin).searchParams.get("sku"),max:0}}return null}function E1(i=T1){let e,t=0,n=0,s,r=new Map;function o(c){if(r.has(c))return r.get(c).valor;if(e===void 0)return;let u=e?.[c];return u===0||u===1?u:null}async function a(){if(s)return s;let c=++t;return s=i("/stock.json").then(u=>{n=c,e=u?.stock&&!Array.isArray(u.stock)?u.stock:null;for(let[h,p]of r)p.orden<c&&r.delete(h)}).finally(()=>s=null),s}async function l(c){let u=++t,h=await i("/limite.json?sku="+encodeURIComponent(c)),p=h?.sku===c?w1(h.max):null;return r.get(c)?.orden>u||n>u&&p>0&&o(c)!==1?null:(r.set(c,{orden:u,valor:p===null?null:+(p>0)}),p)}return{disponible:o,cargar:a,limite:l}}var Uh=E1(),Nh=i=>location.protocol==="file:"?null:Uh.disponible(i.id);function Cr(i){let e=Dh(Nh(i));return'<span class="disponibilidad" data-stock="'+encodeURIComponent(i.id)+'" data-estado="'+e+'">'+e+"</span>"}var Fh=()=>{};function Bh(){for(let i of document.querySelectorAll("[data-stock]")){let e=Dh(Nh({id:decodeURIComponent(i.dataset.stock)}));i.dataset.estado!==e&&(i.textContent=i.dataset.estado=e)}Fh()}async function A1(){await Uh.cargar(),Bh()}function Oh(i=()=>{}){if(Fh=i,location.protocol==="file:"){Bh();return}function e(){document.hidden||A1()}e(),setInterval(e,6e4),document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",t=>{t.persisted&&e()})}var yc={plaza:"M2 9h20L12 3zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",home:"M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9",search:"M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",info:"M12 11v6m0-10v.4M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",expand:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bag:"M9 5V3q0-2 6 0v2M4 20V10a8 6 0 0 1 16 0v10q0 2-2 2H6q-2 0-2-2M7 21v-6q0-2 2-2h6q2 0 2 2v6M9 9h6",audio:"M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z",mouse:"M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0zM12 6v4",memory:"M4 12 14 2l8 8-10 10-5 1-4-4zM11 5l8 8M9 13l-2 2m7-8 1-1m2 4 1-1",cable:"M5 13V9m-3 0h6V4H2zM4 4V2m2 2V2m13 11V9m-3 0h6V4h-6zM18 4V2m2 2V2M5 13c0 11 14 11 14 0",watch:"M8 6l1-4h6l1 4M8 18l1 4h6l1-4M5 9q0-3 3-3h8q3 0 3 3v6q0 3-3 3H8q-3 0-3-3zM12 9v3l2 1",close:"M5 5l14 14M5 19 19 5",left:"M15 5 8 12l7 7",right:"M9 5l7 7-7 7",up:"M5 12l7-6 7 6M5 18l7-6 7 6",rotate:"M3 12a9 5 0 1 1 4 4m-4 3v-6h6M12 4v2m0 12v2",drag:"M7 11V4a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-13 4l-4-7q0-3 3-1l2 3z",walk:"M12 3v18m-4-14 4-4 4 4M8 17l4 4 4-4M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3"},He=i=>document.getElementById(i),lt=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+yc[i]+'"/></svg>';var Gn=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Hn=["Mochilas","Auriculares","Mouse y teclados","Almacenamiento","Cables","Accesorios"],_c=["Mochilas","Audio","Perif\xE9ricos","Memorias","Cables","Accesorios"],Pa=["bag","audio","mouse","memory","cable","watch"],xc='<button class="close" aria-label="Cerrar">'+lt("close")+"</button>";function vc(i,e){i.innerHTML=e,i.querySelector(".close").onclick=()=>i.close(),i.onclick=t=>{if(t.target===i){let n=i.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.close()}},i.open||i.showModal(),i.scrollTop=0}var zh=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();function kh(i,e){document.querySelectorAll("[data-icon]").forEach(a=>a.innerHTML=lt(a.dataset.icon));let t=He("panel"),n=He("detail");function s(a){let l=a.images,c=a.id==="skullcandy-riff-gray-miami",u=0,h,p=a.description&&a.description!==a.name+"."?a.description.trim():"",d=p.replace(/^-\s*/,"").split(/\s+-\s+/),g=d.length>1?"<ul>"+d.map(y=>"<li>"+Gn(y)+"</li>").join("")+"</ul>":"<p>"+Gn(p)+"</p>";n.classList.remove("zoom"),n.setAttribute("aria-label",a.name),vc(n,xc+'<div class="product-view"><section class="gallery" aria-label="Fotos del producto"><div class="photo-tools"><span id="counter" aria-live="polite"></span><button id="zoom" aria-label="Ampliar foto" aria-pressed="false">'+lt("expand")+'</button></div><div class="picture"><img id="mainPhoto" draggable="false" alt="'+Gn(a.name)+'">'+(l.length>1?'<button class="arrow prev" aria-label="Foto anterior">'+lt("left")+'</button><button class="arrow next" aria-label="Foto siguiente">'+lt("right")+"</button>":"")+'</div><div class="thumbs">'+(l.length>1?l.map((y,x)=>'<button aria-label="Foto '+(x+1)+'"><img src="'+y+'" alt=""></button>').join(""):"")+'</div></section><section class="spec"><div class="department">'+lt(Pa[a.group])+Hn[a.group]+"</div><h2>"+Gn(a.name)+'</h2><div class="amount">'+fc(a)+"</div>"+Cr(a)+'<div class="reference" data-estado-precios>'+mc()+"</div>"+(p?"<details><summary>Caracter\xEDsticas</summary>"+g+"</details>":"")+'<div class="store">'+lt("bag")+'<div><strong>Retiro sin cargo</strong><span>San Mart\xEDn 50, piso 8, oficina 166, CABA</span><span>Lunes a viernes de 10 a 17 h, sin cita previa</span></div></div><div class="actions">'+(c?'<button class="act red" id="see3d">'+lt("rotate")+"Explorar en 3D</button>":"")+'<button class="act '+(c?"":"red")+'" id="locate">'+lt("walk")+'Ver en la estanter\xEDa</button></div><button class="link" id="related">M\xE1s de '+Hn[a.group]+lt("right")+'</button><a class="purchase" href="../index.html#producto/'+encodeURIComponent(a.id)+'">Ver en la tienda \u2192</a>'+""+"</section></div>");let _=[...n.querySelectorAll(".thumbs button")],m=n.querySelector(".picture");function f(y){u=(y+l.length)%l.length,He("mainPhoto").src=l[u],He("counter").textContent=u+1+" / "+l.length,_.forEach((x,E)=>x.setAttribute("aria-pressed",String(E===u))),_[u]&&(_[u].parentNode.scrollLeft=_[u].offsetLeft-_[u].parentNode.clientWidth/2+25)}function v(){let y=n.classList.toggle("zoom");He("zoom").setAttribute("aria-pressed",String(y)),He("zoom").setAttribute("aria-label",y?"Reducir foto":"Ampliar foto"),n.scrollTop=0}He("zoom").onclick=v,_.forEach((y,x)=>y.onclick=()=>f(x)),l.length>1&&(n.querySelector(".prev").onclick=()=>f(u-1),n.querySelector(".next").onclick=()=>f(u+1)),m.onpointerdown=y=>{y.target.closest("button")||(h=y.clientX,m.setPointerCapture(y.pointerId))},m.onpointerup=y=>{if(h===void 0)return;let x=y.clientX-h;h=void 0,Math.abs(x)>35?f(u-Math.sign(x)):Math.abs(x)<6&&v()},m.onpointercancel=()=>{h=void 0},n.onkeydown=y=>{y.key==="ArrowRight"&&f(u+1),y.key==="ArrowLeft"&&f(u-1),y.key==="Escape"&&n.classList.contains("zoom")&&(y.preventDefault(),v())},f(0),c&&(He("see3d").onclick=()=>{n.close(),t.close(),e(-3)}),He("locate").onclick=()=>{n.close(),t.close(),e(a.group,a)},He("related").onclick=()=>{n.close(),r(a.group)}}function r(a=-1,l=!1){vc(t,'<div class="sticky"><div class="row"><h2>Cat\xE1logo <span id="count" class="muted"></span></h2>'+xc+'</div><label class="finder">'+lt("search")+'<input type="search" placeholder="Buscar productos" aria-label="Buscar en el cat\xE1logo" id="query"></label><div class="filters">'+["Todos",..._c].map(d=>"<button>"+d+"</button>").join("")+'</div></div><div class="cards"></div>');let c=He("query"),u=t.querySelector(".cards"),h=[...t.querySelectorAll(".filters button")],p=()=>{let d=i.filter(g=>(a<0||a===g.group)&&zh(g.name+" "+Hn[g.group]+" "+_c[g.group]).includes(zh(c.value)));He("count").textContent=" \xB7 "+d.length,h.forEach((g,_)=>g.classList.toggle("active",_===a+1)),u.innerHTML=d.map(g=>'<button class="item">'+Ra(g)+"<span>"+Gn(g.name)+"</span>"+Cr(g)+"<b>"+fc(g)+"</b></button>").join("")||"<p>No hay coincidencias.</p>",u.querySelectorAll("button").forEach((g,_)=>g.onclick=()=>s(d[_])),t.scrollTop=0};h.forEach((d,g)=>d.onclick=()=>{a=g-1,c.value="",p()}),c.oninput=p,p(),l&&c.focus()}He("search").onclick=()=>r(-1,!0),He("list").onclick=()=>r(),He("home").onclick=()=>e(-1),He("plaza").onclick=()=>e(-2),He("dock").innerHTML=_c.map((a,l)=>'<button title="'+Hn[l]+'">'+lt(Pa[l])+a+"</button>").join("");let o=[...He("dock").children];return o.forEach((a,l)=>a.onclick=()=>e(l)),He("help").onclick=()=>vc(He("guide"),'<div class="row"><h2>C\xF3mo moverte</h2>'+xc+"</div><p>"+lt("drag")+"Arrastr\xE1 la vista con el mouse o el dedo. Toc\xE1 una parte libre del piso para caminar hasta ah\xED.</p><p>"+lt("walk")+"Us\xE1 \u2191 y \u2193 para avanzar y retroceder. Gir\xE1 con \u2190 y \u2192. Tambi\xE9n pod\xE9s moverte con W, A, S y D.</p><p>"+lt("grid")+"Eleg\xED un sector abajo o toc\xE1 un cartel. Toc\xE1 un producto para ver sus fotos y su precio.</p><p>"+lt("search")+"Eleg\xED Acercar para recorrer los productos de a uno. Tambi\xE9n pod\xE9s girar la rueda hacia adelante sobre un art\xEDculo. La rueda hacia atr\xE1s vuelve al estante.</p><p>"+lt("bag")+"Los tama\xF1os son aproximados cuando la ficha no indica medidas. Para ver un objeto peque\xF1o, toc\xE1 tambi\xE9n su soporte o precio.</p><p>"+lt("plaza")+"Plaza de Mayo te lleva al ventanal de la Catedral y la Casa Rosada.</p><p>"+lt("home")+'La casita te lleva a la entrada. En el teclado us\xE1 Inicio.</p><button class="act">Volver al recorrido</button>'),He("guide").addEventListener("click",a=>{a.target.closest(".act")&&He("guide").close()}),document.fullscreenEnabled||(He("full").hidden=!0),He("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{He("full").hidden=!0}},document.addEventListener("keydown",a=>{document.querySelector("dialog[open]")||(a.key==="/"&&(a.preventDefault(),r(-1,!0)),(a.key==="Home"||a.key==="Escape")&&e(-1))}),{catalog:r,openItem:s,select(a){o.forEach((l,c)=>{l.classList.toggle("active",c===a),l.setAttribute("aria-pressed",c===a)}),He("way").hidden=a<0,He("plaza").classList.toggle("active",a===-2),a>=0&&(He("zoneList").innerHTML=lt("grid")+Hn[a]+" \xB7 "+i.filter(l=>l.group===a).length+lt("right"),He("zoneList").onclick=()=>r(a))}}}var{PI:bc,atan:Vh,tan:C1,max:La,min:R1}=Math;function Gh(i,e,t,n){let s=He("zoomShelf"),r=He("shelfPager"),o=He("activeItem"),a=new Map(e.filter(d=>d.userData.product).map(d=>[d.userData.product,d.userData])),l,c;function u(d){if(!c)return;let g=l.items.indexOf(c);t(l.idx,l.items[(g+d+l.items.length)%l.items.length])}He("prevItem").onclick=()=>u(-1),He("nextItem").onclick=()=>u(1),o.onclick=()=>{c&&n(c)},s.onclick=()=>{if(!l)return;let d=l.idx===2&&l.items.find(g=>g.id.startsWith("mouse-"));t(l.idx,c?null:d||l.items[0])};function h(d,g){l=i[d],c=g,r.hidden=!g,l&&(s.innerHTML=g?lt("grid")+"Ver estante":lt("search")+"Acercar",s.setAttribute("aria-pressed",String(!!g)),g&&(o.innerHTML="<small>"+(l.items.indexOf(g)+1)+" de "+l.items.length+" \xB7 Ver ficha</small><strong>"+Gn(g.name)+"</strong><b>"+gn(g)+"</b>",o.setAttribute("aria-label","Ver ficha de "+g.name+", "+gn(g))))}function p(d,g,_,m){let f=i[d],v=a.get(g),y=He("way").getBoundingClientRect().bottom+12,x=document.querySelector("footer").getBoundingClientRect().top-12,E=La(m*.36,x-y);if(v&&(d===3||d===2&&!g.id.includes("teclado"))){let N=f.front-.92,B=1.125,z=La((v.size+.014)*m/(E*.67),.128*m/_),K=v.stand+v.size*.5+.009+z*((y+x)/m-1)*.5;return{front:N,eye:K,offset:v.offset,lens:2*Vh(z/(2*B))*180/bc}}let T=g?v.base+f.step-.07:f.top+.39,I=g?v.base-.115:f.bottom-.115,R=g?d===0?.55:.49:f.width+.2,S=La((T-I)*m/E,R*m/(_*.96)),b=g?43:51,P=R1(f.front-1.96,La(g?.59:1.33,S/(2*C1(b*bc/360)))),D=f.front-P,G=(T+I)*.5+S*((y+x)/m-1)*.5;return{front:D,eye:G,offset:v?.offset??0,lens:2*Vh(S/(2*P))*180/bc}}return{select:h,framing:p}}var Ss=(new URLSearchParams(location.search).get("navidad")??document.body.dataset.navidad)==="si";function Hh(i,{group:e,mesh:t,box:n,drum:s,loop:r,mat:o,lit:a,black:l,shadow:c,art:u,pane:h}){let{PI:p,sin:d,cos:g}=Math,_=o(16237170,.78,.18),m=o(9899298,.36,.19),f=o(16642259,.15,.31),v=o(603683,.15,.61),y=a(16770475),x=o(14786675,.03,.62);_.emissive.setHex(4464640);let E=new ii(1,18,12);function T(ce,X,J,F,Z,fe,re=fe,Ae=fe){let C=t(ce,E,X,J,F,Z);return C.scale.set(fe,re,Ae),C}let I=338;function R(){return I=I*16807%2147483647,I/2147483647}let S=e(i,-3.06,0,-4.48);S.rotation.y=.82,S.scale.set(1.11,1.19,1.11);let b=(ce,X)=>{s(ce,l,0,.042,0,X,.084,80),s(ce,_,0,.065,0,X+.002,.009,80),s(ce,f,0,.091,0,X-.025,.016,80),r(ce,_,0,.1,0,X-.062,.004)};b(S,.922);let P=u(96,96,ce=>{let X=ce.createRadialGradient(48,48,0,48,48,48);for(let[J,F]of[[0,"#fffbee"],[.13,"#ffdb8a99"],[.44,"#ff982a35"],[1,"#ff690000"]])X.addColorStop(J,F);ce.fillStyle=X,ce.fillRect(0,0,96,96)});P.transparent=!0,P.blending=Ei,P.depthWrite=!1,P.side=dt;function D(ce,X,J,F,Z){h(ce,P,X,J,F,Z,Z),h(ce,P,X,J,F,Z,Z).rotation.y=p*.5}function G(ce,X,J,F){let Z=new hs(X.map(fe=>new U(...fe)));return t(ce,new hr(Z,X.length*2,J,6),F,0,0,0)}c(S,0,.008,0,2.58,1.85),s(S,l,0,.23,0,.36,.46,40,.305),s(S,_,0,.34,0,.359,.041,40);let N=[],B=[],z=(ce,X,J,F,Z,fe,re)=>{let Ae=d(Z),C=g(Z),se=F*.165;N.push(ce-C*se,X,J+Ae*se,ce+C*se,X,J-Ae*se,ce+Ae*F,X+fe,J+C*F);for(let oe of[.29,.55,1.2])B.push(re*.018*oe,re*.112*oe,re*.064*oe)};function K(ce){return .79*(1-(ce-.38)/2.45)**.84}for(let ce=0;ce<20;ce++){let X=.375+ce*.122,J=K(X);s(S,v,0,X+.157,0,Math.max(.009,J-.32),.34,20,J*.936);for(let F=0;F<Math.ceil(122*J);F++){let Z=F*2.399+ce*1.45,fe=J*(.77+.15*R()),re=d(Z)*fe,Ae=g(Z)*fe;for(let C=0;C<22;C++){let se=(.06+R()*.136)*(.55+.53*J);z(re,X+.03+R()*.147,Ae,se,Z+(R()-.5)*1.94,se*(R()*1.3-.96),.25+.76*R())}}}let W=new ht;W.setAttribute("position",new qe(N,3)),W.setAttribute("color",new qe(B,3)),W.setAttribute("uv",new qe(new Float32Array(N.length/3*2),2)),W.computeVertexNormals(),t(S,W,new Gt({vertexColors:!0,side:dt}),0,0,0);let k=new ii(1,7,5),Q=[];for(let ce=0;ce<415;ce++){let X=ce*.089,J=.49+.00521*ce+.084*g(X*5),F=K(J)+.102,Z=F*d(X),fe=F*g(X);Q.push([Z,J,fe]),ce%2===0&&t(S,k,_,Z,J,fe).scale.setScalar(.014)}G(S,Q,.006,_);for(let ce=0;ce<320;ce++){let X=ce*.227,J=.46+2.27*ce/320+.046*g(X*3),F=K(J)+.066;t(S,k,y,d(X)*F,J,g(X)*F).scale.setScalar(.009+R()*.008),D(S,d(X)*(F+.015),J,g(X)*(F+.015),.158)}for(let ce=0;ce<86;ce++){let X=ce*2.4,J=.51+ce*.024,F=K(J)+.074,Z=(.042+R()*.049)*(1.06-.157*J),fe=d(X)*F,re=g(X)*F;T(S,[_,m,f,m][ce%4],fe,J,re,Z),s(S,_,fe,J+Z,re,.012,.02,8),ce%3===1&&r(S,_,fe,J,re,Z,.003,24)}let he=new bn;for(let ce=0;ce<10;ce++){let X=ce*p/5,J=ce%2?.095:.21;he[ce?"lineTo":"moveTo"](d(X)*J,g(X)*J)}he.closePath(),t(S,new wi(he,{depth:.039,bevelSize:.013,bevelThickness:.02,bevelSegments:1}),_,0,2.96,0),T(S,y,0,2.96,.067,.035),D(S,0,2.96,.086,.61);function pe(ce,X,J,F,Z,fe,re){let Ae=e(ce,X,.102,J);Ae.rotation.y=(R()-.5)*.66,c(Ae,0,.009,0,F*1.7,F*1.7),n(Ae,fe,0,Z/2,0,F,Z,F,.01),n(Ae,fe,0,Z*.918,0,F+.013,Z*.18,F+.013,.009);for(let C of[-1,1]){n(Ae,re,0,Z*.51,0,C===1?F+.017:.066,Z*1.03,C===1?.066:F+.017);let se=r(Ae,re,C*.043,Z+.048,0,.048,.012,16);se.rotation.set(0,0,C*.56),se.scale.set(1.26,.55,1)}}pe(S,-.51,.415,.313,.24,f,m),pe(S,-.226,.589,.24,.34,m,_),pe(S,.12,.58,.29,.214,v,_),pe(S,.457,.467,.221,.29,_,m);let Ee=e(i,3.06,0,-4.48);Ee.rotation.y=-.8,c(Ee,0,.006,0,2.26,2.22),b(Ee,.897);function Fe(ce,X,J,F){let Z=e(Ee,ce,.101,X);Z.scale.setScalar(J),Z.rotation.y=ce>0?-.14:.15,c(Z,0,.004,0,1.21,.93);let fe=(re,Ae,C,se,oe=C)=>s(Z,re,0,Ae,0,C,se,32,oe);fe(l,.033,.357,.066),fe(_,.066,.35,.018);for(let re of[-1,1]){let Ae=re*.102;s(Z,f,Ae,.513,0,.089,.431,20),s(Z,l,Ae,.259,0,.099,.32,20),s(Z,_,Ae,.418,0,.104,.033,20),n(Z,l,Ae,.134,.05,.193,.127,.317,.047),s(Z,F,re*.273,.981,0,.075,.488,20),s(Z,_,re*.273,1.204,0,.09,.076,20),s(Z,l,re*.273,.8,0,.078,.099,20),s(Z,_,re*.273,.759,0,.079,.029,20),T(Z,f,re*.273,.694,0,.072,.086,.072),T(Z,f,re*.185,1.381,0,.074,.177,.135),T(Z,f,re*.175,1.321,.079,.067,.112,.085);for(let C=0;C<7;C++){let se=C*.446;s(Z,_,re*(.273+.081*g(se)),1.153,.081*d(se),.008,.071,6),T(Z,f,re*(.194+.013*d(C)),1.307+C*.034,.117,.044,.035,.036)}for(let C=0;C<3;C++)n(Z,_,Ae,.243+C*.048,.099,.072,.009,.007);n(Z,_,Ae,.16,.21,.075,.042,.006),n(Z,l,Ae,.16,.214,.049,.023,.006)}fe(F,.961,.216,.569,.186),fe(l,.817,.207,.101),n(Z,_,0,.816,.203,.106,.071,.013);for(let re=0;re<3;re++){n(Z,_,0,.943+re*.096,.205,.239,.018,.011);for(let Ae of[-1,1])T(Z,_,Ae*.115,.943+re*.096,.186,.026)}fe(_,1.236,.223,.04),fe(x,1.429,.21,.356),T(Z,f,0,1.19,.213,.086,.156,.059),n(Z,l,0,1.319,.207,.151,.088,.017);for(let re=-3;re<4;re++)n(Z,f,re*.02,1.324,.219,.017,.051,.009),T(Z,f,re*.021,1.216,.269,.014,.15-Math.abs(re)*.022,.022);for(let re of[-1,1]){T(Z,l,re*.083,1.39,.21,.09,.032,.034).rotation.z=re*.26,T(Z,f,re*.08,1.485,.196,.042,.032,.016),T(Z,l,re*.08,1.485,.209,.02,.026,.013),T(Z,f,re*.08+.005,1.496,.221,.006),G(Z,[[re*.04,1.39,.231],[re*.115,1.366,.232],[re*.168,1.388,.215],[re*.176,1.42,.207]],.012,l);for(let Ae=0;Ae<9;Ae++)T(Z,_,re*(.03+Ae*.022),1.761+.0016*Ae*Ae,.236-.00148*Ae*Ae,.011);n(Z,l,re*.08,1.544,.2,.112,.022,.02).rotation.z=re*.25,T(Z,m,re*.15,1.427,.152,.031,.031,.017)}T(Z,x,0,1.433,.231,.036,.081,.042),fe(l,1.773,.249,.37,.219);for(let re of[1.59,1.65,1.963])fe(_,re,re>1.9?.255:.237,.028);T(Z,_,0,1.796,.242,.077,.101,.021),T(Z,m,0,1.796,.264,.039,.057,.013),T(Z,_,0,2,0,.061);for(let re=0;re<28;re++){let Ae=p*re/14;T(Z,_,.245*d(Ae),1.931,.245*g(Ae),.011)}for(let re=0;re<7;re++)T(Z,re%2?m:F,.028*re,2.071+.011*re,.014,.042,.145-re*.012,.04).rotation.z=-.078*re}Fe(.274,-.17,.858,m),Fe(-.334,.016,.651,v),pe(Ee,.25,.469,.341,.327,m,_),pe(Ee,-.091,.59,.281,.231,f,m),pe(Ee,.555,.291,.232,.27,v,_)}var{sin:_n,cos:Rr,PI:ws}=Math;function Wh(i,{mat:e,mesh:t,shadow:n,drum:s,loop:r,group:o,box:a},l){let c=32145,u=()=>(c=Math.imul(1664525,c)+1013904223>>>0)/4294967296,h=e(4796700,0,.88),p=e(12629414,.27,.45),d=e(13537607,.65,.31),g=new U,_=new U(0,1,0),m=[],f=[],v=[],y=[];function x(I,R,S,b,P,D,G){let N=m.length/3,B=_n(b),z=Rr(b),K=new Ye().setHSL(.21+u()*.048,.58+u()*.25,(.018+.087*u())*G);for(let W=0;W<=3;W++){let k=W/3,Q=P*k,he=P*.25*_n(k*ws);for(let pe=-1;pe<=1;pe++){let Ee=pe*he,Fe=pe===0?1.21:.84;m.push(I+B*Q-z*Ee,R+P*(.17*_n(k*ws)+D*k)-Math.abs(Ee)*.35,S+z*Q+B*Ee),f.push(K.r*Fe,K.g*Fe,K.b*Fe),v.push((pe+1)*.5,k)}if(W!==3)for(let pe=0;pe<2;pe++){let Ee=N+3*W+pe;y.push(Ee,Ee+1,Ee+3,Ee+3,Ee+1,Ee+4)}}}function E(I,R,S,b){g.subVectors(S,R),s(I,h,(R.x+S.x)/2,(R.y+S.y)/2,(R.z+S.z)/2,b*.64,g.length(),6,b).quaternion.setFromUnitVectors(_,g.normalize())}for(let I of[-1,1]){let R=I*3.06,S=-4.48;if(!l){let b=o(i,R,0,S);n(b,0,.003,0,1.47,1.34),s(b,d,0,.045,0,.225,.09,48),s(b,p,0,.354,0,.298,.626,56,.223),s(b,h,0,.669,0,.29,.008,56),r(b,p,0,.672,0,.29,.012);let P=(D,G,N)=>new U(D,G,N);for(let D=0;D<4;D++){let G=P(.09*Rr(D*2),.63,.07*_n(D*2)),N=P(.167*_n(D*2),2.74-.23*D,.16*Rr(D*2));E(b,G,N,.031);for(let B=0;B<10;B++){let z=B*2.4+D,K=G.clone().lerp(N,.36+.061*B),W=.19+u()*.24,k=K.clone().add(P(W*Rr(z),.19+u()*.19,W*_n(z)));E(b,K,k,.011);for(let Q=0;Q<25;Q++){let he=u()*ws*2,pe=u()*.216;x(R+k.x+pe*_n(he),k.y+.35*u()-.18,S+k.z+pe*Rr(he),he,.135+.149*u(),.5-1.38*u(),1.04)}}}}for(let b of[-2.95,1.24,3.21]){a(i,h,I*4.06,3.24,b,.26,.145,1.16,.014),a(i,d,I*4.06,3.3,b,.267,.009,1.17);for(let P=0;P<24;P++){let D=b+u()*1.08-.54,G=5+Math.round(u()*u()*12),N=.23+u()*.17,B=.08+u()*.14,z=new U(I*4.06,3.3,D);for(let K=0;K<G;K++){let W=(K+1)/G,k=Math.min(W*2.8,1),Q=I*(4.06-N*_n(k*ws*.5)),he=3.3+B*_n(k*ws*.9)-Math.max(0,W-.33)*G*.054,pe=D+.06*(_n(W*5+P)-_n(P)),Ee=new U(Q,he,pe);E(i,z,Ee,.004),z=Ee;let Fe=-I*ws*.5+u()*3-1.5;x(Q,he,pe,Fe,.092+u()*.085,-.17-u()*.68,.88)}}}}let T=new ht;T.setAttribute("position",new qe(m,3)),T.setAttribute("color",new qe(f,3)),T.setAttribute("uv",new qe(v,2)),T.setIndex(y),T.computeVertexNormals(),t(i,T,new fn({vertexColors:!0,side:dt,roughness:.69}),0,0,0)}var{PI:Ir,sin:Tn,cos:I1}=Math,Xh=[[1.07,3.94,3],[-1.12,1.07,2],[-3.88,-1.12,3],[-3.88,-1.55,2],[-1.55,1.07,3],[1.07,3.94,3]],Da=4.67,P1=4.08;function L1(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function qh({art:i,grad:e,mat:t,lit:n}){function s(r){let o=r==="interior",a=r!=="canto";return i(1024,512,(l,c,u)=>{let h=L1(728);e(l,c,u,o?["#7f4516","#ffcb79","#e2a052","#b9783b","#855023","#4e2c19"]:r==="puerta"?["#43240f","#a86a37","#b87b44","#aa6a37","#744328"]:r==="canto"?["#e8b674","#af692f","#734325","#63361e"]:["#70411e","#b4783d","#925022","#623418"]);let p=l.getImageData(0,0,c,u),d=p.data;for(let m=0;m<u;m++)for(let f=0;f<c;f++){let v=(f+m*c)*4,y=a?f:m,x=a?m:f,E=y+Tn(y*.033+x*.005)*3.7+Tn(x*.012+y*.022)*2+1.1*Tn(y*.14+x*.013),I=1+(Tn(E*.31+1.2*Tn(E*.045))*.022+Tn(E*.05)*.026+Tn(E*1.6)*.021)+.025*Tn(y*.013)+.04*(h()-.5)-.04*Math.pow(Math.abs(Tn(E*.52)),9);for(let R=0;R<3;R++)d[v+R]*=I}if(l.putImageData(p,0,0),o){for(let m of[130,512,894]){let f=l.createRadialGradient(m,-15,4,m,10,315);f.addColorStop(0,"#ffe9bdc9"),f.addColorStop(1,"#ffcd7200"),l.fillStyle=f,l.fillRect(0,0,c,u)}l.fillStyle="#ffe7a6",l.fillRect(0,0,c,5)}let g=l.createLinearGradient(0,0,c,0),_=o?.093:.018;for(let[m,f]of[[0,"#2512008c"],[_,"#25120000"],[1-_,"#25120000"],[1,"#25120087"]])g.addColorStop(m,f);l.fillStyle=g,l.fillRect(0,0,c,u)})}return{fondo:s("interior"),puerta:s("puerta"),lateral:s("lateral"),canto:s("canto"),oak:t(10970934,.03,.56),oro:t(12091978,.63,.37),perfil:t(2628629,.26,.41),luz:n(16774361)}}function Yh(i,e,t){let{box:n,pane:s,drum:r,group:o,loop:a,mesh:l,art:c,grad:u,lit:h,mat:p,satin:d,black:g,led:_}=e,{lateral:m,perfil:f,luz:v,oro:y,oak:x}=t,E=p(2433570,.2,.73),T=p(1052172,.14,.62),I=c(256,1024,(N,B,z)=>{u(N,B,z,["#191616","#425578","#e1efff","#f6d699","#190e0b"]),N.fillStyle="#fff3cd",N.fillRect(6,0,3,z),N.fillStyle="#fff5e480",N.fillRect(220,0,28,z)});I.transparent=!0,I.opacity=.079,I.depthWrite=!1;for(let N=0;N<32;N++){let B=o(i,0,0,0);B.rotation.y=N*Ir/16;let z=o(i,0,0,0);z.rotation.y=(N+.5)*Ir/16;let W=N%8===4?.23:N%4===0?.098:.054;N!==0&&N!==16&&(n(B,g,0,2.04,-7.01,W,4.1,.156),n(B,f,0,2.04,-6.93,W*.85,4.08,.022),n(B,y,-W*.41,2.04,-6.915,.006,4.02,.012)),s(z,I,0,2,-6.96,1.373,3.89),n(z,T,0,.064,-6.962,1.39,.128,.18),n(z,y,0,.125,-6.941,1.4,.018,.19),n(z,g,0,3.91,-6.95,1.41,.31,.32),n(z,f,0,3.728,-6.987,1.39,.067,.19),n(z,d,0,3.755,-6.867,1.39,.012,.036)}let R=c(1024,1024,(N,B,z)=>{u(N,B,z,["#16161c","#232122","#44372c","#252021","#0e0e12"]);let K=N.createRadialGradient(512,512,58,512,512,360);K.addColorStop(0,"#151519"),K.addColorStop(.39,"#201e20"),K.addColorStop(.47,"#44362f"),K.addColorStop(.75,"#282327"),K.addColorStop(1,"#11101700"),N.fillStyle=K,N.fillRect(0,0,B,z);for(let W=0;W<B;W+=64)N.fillStyle="#120e1160",N.fillRect(W,0,1,z)}),S=l(i,new bi(7.34,128),R,0,P1,0);S.rotation.x=Ir/2;let b=c(64,128,(N,B,z)=>{let K=N.createLinearGradient(0,0,0,z);for(let[W,k]of[[0,"#ff993300"],[.31,"#ffc26725"],[.48,"#ffca6e98"],[.56,"#ffc87489"],[.71,"#ffb23d26"],[1,"#ffb23d00"]])K.addColorStop(W,k);N.fillStyle=K,N.fillRect(0,0,B,z)});b.depthWrite=!1,b.transparent=!0,b.blending=Ei,b.side=dt;let P=2.12,D=3.26,G=(N,B,z,K)=>{let W=new Qt(B,B,z,128,1,!0);N.side=dt,l(i,W,N,0,K,0)};G(E,P,.164,D+.103),G(y,P+.006,.018,D+.027),G(v,P+.004,.068,D-.014),a(i,v,0,D-.04,0,P,.027,128),G(b,P+.043,.54,D-.02);for(let N=0;N<6;N++){let B=(N+.5)*Ir/3;r(i,g,P*Tn(B),3.77,P*I1(B),.008,.67,6)}for(let N of[-1,1]){n(i,T,2.87*N,4.025,0,.123,.098,9.49,.009);for(let z=-4;z<=4;z++){let K=z*1.083;r(i,g,N*2.87,3.91,K,.093,.177,24),r(i,y,N*2.87,3.82,K,.084,.015,24),r(i,v,N*2.87,3.809,K,.068,.012,24)}let B=o(i,N*Da,0,0);B.rotation.y=-N*Ir/2,n(B,f,0,2.04,-.14,10,4.08,.26);for(let z=0;z<10;z++){let K=z-4.5;n(B,x,K,3.46,.102,.997,1.24,.21),s(B,m,K,3.46,.21,.993,1.238)}for(let z of[-1,1]){n(B,f,z*4.52,1.449,.12,1.14,2.898,.3);for(let K=0;K<24;K++)n(B,x,z*(3.965+K*.047),1.439,.313,.032,2.878,.09)}n(B,f,0,3.103,.257,8.07,.134,.977,.012),n(B,y,0,3.061,.745,8,.023,.015),n(B,v,0,3.04,.746,8,.024,.02),s(B,b,0,3.04,.766,8,.25),n(B,f,0,2.958,.21,8.02,.18,.73);for(let z=-4;z<=4;z++)r(B,v,z*.85,3.026,.641,.042,.034,24);n(B,v,0,.079,.374,7.81,.03,.07),s(B,b,0,.085,.422,7.81,.26)}return b}var{PI:xt,sin:Ni,cos:Pr}=Math;function Zh(i,e,{box:t,drum:n,pane:s,mat:r,lit:o,black:a,satin:l}){let c={value:0},u=new wt({uniforms:{foto:{value:e.map},segundos:c},vertexShader:`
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
   }`}),h=new Qt(1.162,1.162,.3,64,1,!0,-.67,1.34),p=new _t(h,u);return p.position.y=.47,p.scale.x=1.22,i.add(p),c}function Jh(i,e,t){let{group:n,mesh:s,box:r,drum:o,loop:a,pane:l,art:c,shadow:u,mat:h,lit:p,compact:d,black:g,graphite:_,satin:m,led:f,scarlet:v}=t,y=h(10714449,.78,.25),x=h(10921643,.78,.26),E=p(16769464),T=h(14268056,.33,.38);u(i,0,.004,0,3.1,3.1),o(i,g,0,.092,0,1.08,.184,100);for(let[k,Q,he,pe]of[[.11,1.091,E,.014],[.18,1.16,y,.032],[.496,1.12,T,.6],[.81,1.167,y,.04],[.846,1.144,E,.021],[.921,1.2,T,.12],[.989,1.185,x,.016],[1,1.174,g,.011]])o(i,he,0,k,0,Q,pe,112);for(let[k,Q]of[[.126,1.17],[.858,1.204]])o(i,E,0,k,0,Q,.027,112),s(i,new Qt(Q+.021,Q+.021,.275,112,1,!0),t.bloom,0,k,0);for(let k=0;k<8;k++){let Q=k*xt/4+xt/8;r(i,y,1.12*Ni(Q),.498,1.12*Pr(Q),.004,.589,.004).rotation.y=Q}for(let[k,Q]of[[1.068,y],[.861,E],[.78,y],[.63,x]])a(i,Q,0,1.007,0,k,.005,128);o(i,_,0,1.049,0,.55,.085,96,.7),o(i,E,0,1.097,0,.545,.011,96),o(i,g,0,1.124,0,.571,.041,96),a(i,x,0,1.146,0,.54,.006),u(i,0,1.148,0,1.01,.63);for(let k=0;k<60;k++){let Q=k*xt/30;r(i,k%5?y:f,.952*Ni(Q),1.01,.952*Pr(Q),.007,.006,k%5?.035:.074).rotation.y=Q}let I=c(1024,176,(k,Q,he)=>{k.fillStyle="#15161b",k.fillRect(0,0,Q,he),k.textAlign="center",k.fillStyle="#ffe4b6",k.font="bold 56px Arial",k.fillText("V I S T A   3 D   A M P L I A D A",512,108)});for(let k=1;k<2;k++){let Q=n(i,0,0,0);Q.rotation.y=k*xt,r(Q,y,0,.45,1.145,1.12,.21,.04,.019),l(Q,I,0,.45,1.167,1.099,.19)}let R=new dr({color:8616825,metalness:.16,roughness:.265,clearcoat:.62,clearcoatRoughness:.17,envMapIntensity:1.23}),S=h(4735813,.04,.71),b=h(7201741,.06,.33),P=h(4275261,.4,.29),D=h(7827570,.04,.57),G=new cn;function N(k,Q,he,pe,Ee,Fe){let ce=new bn;ce.absarc(0,0,k,pe,Ee,!1),ce.absarc(0,0,k-Q,Ee,pe,!0),ce.closePath(),s(G,new wi(ce,{depth:he,bevelThickness:.007,bevelSize:.006,bevelSegments:4,curveSegments:70}),Fe,0,-.032,-he/2)}N(.55,.04,.143,-.12,xt+.12,R),N(.502,.014,.137,.48,xt-.48,S),N(.489,.026,.138,.5,xt-.5,D),N(.556,.002,.131,.39,xt-.39,R);for(let k of[.39,xt-.39])N(.557,.045,.145,k-.009,k+.009,P);let B=c(1024,512,(k,Q,he)=>{let pe=15,Ee=()=>(pe=pe*16807%2147483647,pe/2147483647),Fe=k.createLinearGradient(0,0,0,he);for(let[ce,X]of[[0,"#322e2e"],[.23,"#787172"],[.56,"#898184"],[.83,"#70696c"],[1,"#30292c"]])Fe.addColorStop(ce,X);k.fillStyle=Fe,k.fillRect(0,0,Q,he);for(let ce=0;ce<59e3;ce++)k.fillStyle=ce%2?"#362b352e":"#fff8ed24",k.fillRect(Ee()*Q,Ee()*he,1.4,1.4);for(let ce=0;ce<485;ce++){let X=Ee()*Q,J=Ee()*he,F=.68+Ee()*1.68;k.fillStyle=ce%3?"#fff7e5de":"#94f8e2ad",k.beginPath(),k.arc(X,J,F,0,xt*2),k.fill()}for(let ce=0;ce<47;ce++){let X=Ee()*Q,J=Ee()*.25*he+.4*he,F=k.createLinearGradient(X-4,0,X+4,0);F.addColorStop(0,"#21171600"),F.addColorStop(.45,"#20131988"),F.addColorStop(.69,"#fff4ea47"),F.addColorStop(1,"#fff0eb00"),k.fillStyle=F,k.beginPath(),k.ellipse(X,J,4,20+Ee()*80,0,0,xt*2),k.fill()}});B.map.wrapS=es,B.map.repeat.set(2,1);let z=new fn({map:B.map,bumpMap:B.map,bumpScale:.0028,roughness:.62}),K=c(256,256,(k,Q,he)=>{k.fillStyle="#312c30",k.fillRect(0,0,Q,he);for(let pe=0;pe<he;pe+=5)for(let Ee=0;Ee<Q;Ee+=5)k.fillStyle="#161315",k.fillRect(Ee,pe,3,3),k.fillStyle="#51494c",k.fillRect(Ee,pe,3,1)}),W=new fn({map:K.map,roughness:.94});for(let k of[-1,1]){let Ee=function(F,Z,fe=!1){let re=new lr(Z.map(([Ae,C])=>new Se(Ae,C)),fe?256:112);if(fe){let Ae=re.attributes.position,C=re.attributes.uv;for(let se=0;se<Ae.count;se++){let oe=C.getX(se)*2*xt,j=C.getY(se),ge=.0048*((.45+.55*Ni(oe*13+1.2))*(.5+.5*Pr(68*oe+1.65*Ni(8*oe)+j*3))**3)*Ni(j*xt)**2;Ae.setXYZ(se,Ae.getX(se)*(1-ge*4),Ae.getY(se)+ge*.75,Ae.getZ(se)*(1-ge*4))}re.computeVertexNormals()}s(Q,re,F,0,0,0).rotation.z=-k*xt/2},Q=n(G,.443*k,-.314,0);Q.rotation.z=-k*.278;let he=(F,Z,fe,re,Ae=fe)=>{let C=o(Q,F,Z*k,0,0,fe,re,80,Ae);return C.rotation.z=-k*xt/2,C},pe=(F,Z,fe,re)=>{a(Q,re,F*k,0,0,Z,fe,96).rotation.set(0,xt/2,0)};Ee(R,[[0,-.056],[.234,-.056],[.246,-.055],[.251,-.052],[.253,-.047],[.252,.029],[.25,.038],[.246,.046],[.239,.052],[.226,.059],[.22,.059],[.215,.053],[.21,.05],[0,.05]]),pe(.054,.217,.004,P),he(D,.069,.201,.031,.214),Ee(R,[[.201,.082],[.197,.087],[.182,.092],[.15,.095],[0,.097]]),pe(-.054,.247,.004,x),pe(-.06,.238,.005,g);let Fe=[];for(let F=0;F<=34;F++){let Z=-1.32+F*3.13/34;Fe.push([.158+.096*Ni(Z),-.109-.076*Pr(Z)])}Fe.push([.242,-.068],[.225,-.06],[0,-.06]),Ee(z,Fe,!0),pe(-.084,.249,.0026,S);for(let F=0;F<108;F++){let Z=F*xt/54;r(Q,D,-.091*k,.251*Pr(Z),.251*Ni(Z),.0016,.0023,.008).rotation.x=Z}he(W,-.131,.086,.01);for(let F=-5;F<=5;F++)for(let Z=-5;Z<=5;Z++){if(Z*Z+F*F>28)continue;let fe=Z*.014,re=F*.014,Ae=o(Q,g,-.137*k,fe,re,.0038,.0014,9);Ae.rotation.z=xt/2}r(Q,P,.032*k,.238,0,.041,.084,.107,.016),r(Q,R,.047*k,.232,0,.034,.073,.115,.013);for(let F of[-1,1]){let Z=o(Q,x,.046*k,.248,F*.058,.014,.004,24);Z.rotation.x=xt/2}let ce=n(G,k*.53,-.021,0);r(ce,P,0,-.047,0,.055,.011,.155,.004),r(ce,R,0,.021,0,.058,.129,.158,.014);let X=n(ce,k*.0305,.024,0);X.rotation.y=k*xt/2;let J=new bn;J.moveTo(0,.029),J.bezierCurveTo(-.028,.029,-.032,.003,-.021,-.009),J.lineTo(-.011,-.016),J.lineTo(-.007,-.026),J.lineTo(.007,-.026),J.lineTo(.011,-.016),J.lineTo(.021,-.009),J.bezierCurveTo(.032,.003,.028,.029,0,.029);for(let F of[-1,1]){let Z=new Mi;Z.absellipse(.012*F,.001,.007,.009,0,2*xt,!0,-F*.4),J.holes.push(Z)}if(s(X,new cr(J),b,0,0,0),r(X,P,0,-.011,.001,.004,.005,.001),k===1){r(Q,P,0,.038,.249,.048,.15,.012,.006).rotation.x=-.145,r(Q,R,0,.038,.252,.043,.142,.012,.006).rotation.x=-.145;for(let Z of[.003,.073])r(Q,P,0,Z,.265-Z*.145,.021,.002,.002);r(Q,P,0,.073,.255,.002,.021,.002);let F=n(Q,0,-.09,.235);F.rotation.x=.367,r(F,S,0,0,0,.056,.098,.009,.004),r(F,x,0,0,.005,.023,.052,.004,.002),r(F,g,0,0,.008,.016,.046,.004,.002),r(F,b,0,-.065,-.004,.008,.008,.008,.003)}}d(G),G.scale.setScalar(1.09),e.add(G)}function Ts(i){let e=i.id.toLowerCase();return i.group===0?e.startsWith("funda")?["ancho",.395]:["alto",e.includes("city")||e.includes("terra")?.49:e.includes("avila")?.435:e.includes("intellect-essential")?.45:e.includes("geolite-essential")?.46:.468]:i.group===1?e.includes("riff")?["alto",.181]:e.includes("yyk")?["ancho",.082]:e.includes("m113")?["ancho",.07]:["alto",.158]:i.group===2?e.includes("teclado")?["ancho",e.includes("mini")?.225:e.includes("plegable")?.31:.44]:["alto",e.includes("mini")?.078:e.includes("m317")?.095:.102]:i.group===3?["alto",.132]:i.group===4?["alto",e.includes("hdmi")?.205:.16]:e.includes("smartwatch")?["ancho",e.includes("h59")?.081:.083]:e.includes("remera")?["alto",.31]:e.includes("soporte-tv")?["ancho",.408]:e.includes("aspiradora")?["ancho",.307]:["alto",e.includes("gopro")?.135:.174]}function D1(i,e,t,n){return i(400,576,(s,r,o)=>{let a=e==="SanDisk"?"#ce0e28":e==="Lexar"?"#155496":e==="belkin"?"#297952":"#232731",l=s.createLinearGradient(0,0,r,o);l.addColorStop(0,"#dedde1"),l.addColorStop(.4,"#fff"),l.addColorStop(1,"#e3dfd6"),s.fillStyle=l,s.fillRect(0,0,r,o),s.fillStyle=a,s.fillRect(0,0,r,119),s.fillRect(0,o-9,r,9),s.fillStyle="#fff",s.textAlign="center",s.font="bold 80px Arial",s.fillText(e,200,89,346),s.fillStyle="#262637",s.font="bold 46px Arial",s.fillText(t,200,533,366),n&&(s.fillStyle=a,s.beginPath(),s.roundRect(203,267,182,86,20),s.fill(),s.fillStyle="#fff",s.font="bold 55px Arial",s.fillText(n,294,329,156))})}function $h(i,e,t,{box:n,art:s,pane:r,mesh:o,group:a,black:l,satin:c}){let[u,h,p,d,g,_,m,f]=Ca[e.id],[v,y]=Ts(e),x=u!==2,E=y*.694,T=x?y*.558/(g-p):y/(v==="alto"?g-p:d-h),I=(d-h)*T,R=(g-p)*T,S=a(i,0,.005,0);if(S.rotation.x=-.105,x){n(S,c,0,y/2,-.012,E+.003,y+.003,.016,.005),r(S,D1(s,_,m,f),0,y/2,-.003,E,y);for(let k of[-1,1])n(i,l,k*E*.344,.003,-.012,.013,.009,.066,.003)}else e.id.includes("smartwatch")&&n(S,c,0,.024,-.003,.012,.048,.013,.003);let b=t.newItems[u],{width:P,height:D}=b.map.image,G=new dn(I,R,16,16),{uv:N,position:B}=G.attributes;for(let k=0;k<N.count;k++){let Q=N.getX(k),he=N.getY(k);N.setXY(k,(h-.75+Q*(d-h+1.5))/P,1-(p-.75+(1-he)*(g-p+1.5))/D);let pe=Math.max(0,1-(Q*2-1)**4-(he*2-1)**4);B.setZ(k,Math.min(I,R)*(x?.044:e.id==="soporte-tv"?.018:.135)*pe)}let z=f?-E*.205:0,K=x?y*.472:R*.5+(e.id.includes("smartwatch")?.042:0),W=x?.008:Math.min(.036,R*.19);for(let k=0;k<4;k++)o(S,G,t.rims[u],z+.001,K-.001,.001-W*k/4);o(S,G,b,z,K,.002)}function Kh(i,e,t,n,s){let r=s.pieces[e.id];if(!r)throw new Error("Falta la imagen de "+e.id);let{left:o,right:a,top:l,bottom:c,width:u,height:h,rows:p,tile:d}=r,g=e.id.startsWith("funda-"),_=g?t/(a-o):n/(c-l),m=g?.014:.078,f=[],v=[],y=[],x=[],E=20,T=E+5;function I(b,P,D,G,N,B){f.push((b-(o+a)*.5)*_,P,D),v.push((d%2+(G+.5)/u)/2,1-(Math.floor(d/2)+(N+.5)/h)/2),y.push(B,B,B)}for(let b=0;b<p.length;b++){let P=b/(p.length-1),D=P*(c-l)*_,G=c-P*(c-l),[N,B]=p[b],z=B-N,K=g?1:1-.83*Nt.smoothstep(P,.82,.96),W=m*K,k=Math.min(8,z*.07),Q=g?.68:.55;I(N+z*.1,D,-W*.84,N+k,G,.42),I(N,D,-W*.32,N+k,G,Q);for(let he=0;he<=E;he++){let pe=he/E,Ee=(pe-.5)*2,Fe=W*(.19+.81*Math.sqrt(Math.max(0,1-Ee**4))),ce=N+z*pe;I(ce,D,Fe,Nt.clamp(ce,N+1,B-1),G,1.13-.25*Ee**6)}if(I(B,D,-W*.32,B-k,G,Q),I(B-z*.1,D,-W*.84,B-k,G,.42),b>0)for(let he=0;he<T-1;he++){let pe=(b-1)*T+he;x.push(pe,pe+1,pe+T,pe+1,pe+T+1,pe+T)}}let R=new ht;R.setAttribute("position",new qe(f,3)),R.setAttribute("uv",new qe(v,2)),R.setAttribute("color",new qe(y,3)),R.setIndex(x),R.computeVertexNormals();let S=new _t(R,s.material);S.position.z=g?.041:.01,i.add(S)}function jh(i,e,t,n,s){let r=[[e,42,.774,.422,.56,1.78],[n,31,.5,.365,.389,.84],[t,28,.5,.319,.394,1.17],[s,34,.5,.368,.38,.84]];for(let[o,[a,l,c,u,h,p]]of r.entries()){let d=o*Math.PI*.5,g=new wt({uniforms:{photo:{value:a.map},radius:{value:l},normalView:{value:new Se(-Math.sin(d),-Math.cos(d))},mapping:{value:new st(c,u,h,p)}},side:Tt,vertexShader:`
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
    }`}),_=new Qt(7.028,7.028,5.5,72,1,!0,Math.PI*(.75+o*.5),Math.PI*.5),m=new _t(_,g);m.position.y=2.75,i.add(m)}}var Qh={"mochila-targus-intellect-15-6-16l":{tile:0,width:1254,height:1254,left:147,right:491,top:47,bottom:584,rows:[[271,327],[192,455],[172,472],[162,480],[156,485],[152,488],[150,489],[149,490],[149,491],[148,491],[148,491],[148,491],[147,491],[147,491],[147,491],[147,490],[147,490],[147,490],[147,489],[147,489],[148,488],[148,488],[148,487],[149,486],[149,486],[150,485],[151,484],[152,483],[153,482],[155,480],[157,478],[160,476],[163,473],[167,469],[171,465],[177,459],[185,452],[195,442],[208,430],[229,408],[294,341]]},"mochila-targus-intellect-essential-15-6":{tile:0,width:1254,height:1254,left:775,right:1099,top:28,bottom:580,rows:[[848,980],[801,1073],[788,1086],[782,1092],[779,1096],[777,1098],[776,1099],[775,1099],[775,1099],[776,1099],[776,1099],[777,1098],[777,1098],[778,1097],[778,1097],[778,1096],[778,1096],[779,1097],[778,1097],[779,1096],[779,1096],[779,1095],[780,1095],[780,1095],[781,1094],[781,1093],[782,1093],[783,1092],[784,1090],[787,1088],[791,1084],[797,1078],[807,1068],[822,1052],[827,1045],[826,1045],[827,1045],[866,985],[897,978],[908,968],[934,943]]},"mochila-targus-intellect-essential-carga-superior":{tile:0,width:1254,height:1254,left:138,right:500,top:663,bottom:1222,rows:[[285,363],[171,469],[155,484],[147,491],[143,495],[140,498],[139,499],[139,500],[139,500],[139,500],[139,500],[140,499],[140,499],[142,498],[143,497],[144,496],[146,493],[146,492],[147,490],[148,489],[150,488],[151,486],[152,485],[153,483],[155,482],[156,480],[157,479],[159,477],[160,476],[161,474],[163,471],[165,469],[167,466],[170,463],[174,459],[179,454],[186,446],[196,435],[210,422],[232,402],[311,331]]},"mochila-targus-intellect-advanced-15-6":{tile:0,width:1254,height:1254,left:745,right:1135,top:655,bottom:1222,rows:[[831,1001],[765,1108],[757,1123],[752,1128],[749,1131],[747,1133],[746,1134],[745,1135],[745,1135],[746,1135],[747,1134],[749,1132],[751,1130],[753,1127],[757,1123],[760,1122],[764,1119],[765,1118],[765,1118],[765,1117],[762,1117],[762,1116],[762,1115],[760,1114],[759,1113],[761,1112],[767,1111],[766,1110],[770,1109],[771,1107],[772,1106],[770,1104],[774,1101],[782,1097],[789,1092],[800,1081],[828,1060],[837,1043],[900,980],[913,967],[934,945]]},"mochila-targus-intellect-advanced-nuevomodelo":{tile:1,width:1254,height:1254,left:134,right:519,top:28,bottom:575,rows:[[233,369],[169,487],[160,495],[154,500],[150,505],[146,508],[143,512],[141,514],[139,515],[138,516],[136,518],[135,518],[134,519],[134,519],[134,518],[135,517],[137,515],[141,512],[144,508],[148,503],[149,503],[150,502],[151,501],[152,500],[154,499],[156,497],[158,496],[160,494],[163,491],[167,488],[171,484],[176,480],[169,474],[177,468],[189,461],[206,451],[219,438],[243,413],[261,392],[277,376],[305,348]]},"mochila-targus-sport-15-6":{tile:1,width:1254,height:1254,left:755,right:1127,top:20,bottom:574,rows:[[841,1044],[781,1100],[782,1098],[772,1108],[766,1114],[762,1118],[759,1121],[757,1123],[756,1125],[755,1126],[755,1126],[755,1126],[755,1126],[757,1124],[759,1122],[763,1118],[768,1111],[771,1108],[772,1107],[772,1106],[772,1106],[772,1105],[773,1104],[773,1103],[774,1102],[775,1101],[777,1099],[779,1097],[782,1094],[786,1091],[789,1088],[794,1083],[800,1078],[809,1071],[814,1066],[817,1063],[823,1056],[853,1024],[867,1010],[886,990],[931,947]]},"mochila-targus-ascend-16":{tile:1,width:1254,height:1254,left:117,right:531,top:659,bottom:1219,rows:[[330,361],[147,498],[138,508],[131,516],[126,521],[122,524],[120,525],[119,527],[118,529],[117,530],[117,531],[117,531],[117,531],[118,530],[120,529],[122,528],[124,525],[127,522],[130,518],[131,514],[134,512],[135,509],[136,508],[137,506],[138,505],[139,504],[140,502],[141,501],[143,500],[145,499],[147,497],[151,494],[154,491],[159,487],[164,482],[172,476],[183,467],[197,455],[219,436],[261,401],[321,344]]},"mochila-targus-geolite-essential-15-16":{tile:1,width:1254,height:1254,left:740,right:1136,top:650,bottom:1217,rows:[[782,1093],[759,1119],[753,1125],[749,1129],[747,1131],[745,1132],[744,1133],[743,1134],[742,1135],[741,1135],[740,1136],[741,1136],[741,1136],[741,1136],[742,1136],[742,1135],[742,1135],[743,1135],[742,1134],[743,1134],[743,1133],[743,1133],[744,1132],[744,1132],[745,1131],[745,1130],[746,1129],[747,1127],[749,1125],[751,1122],[753,1118],[757,1113],[762,1108],[767,1102],[775,1094],[787,1084],[804,1068],[837,1041],[876,1004],[895,987],[933,949]]},"mochila-targus-geolite-advanced-ecosmart-16":{tile:2,width:1254,height:1254,left:117,right:524,top:25,bottom:583,rows:[[188,436],[154,489],[146,498],[139,505],[133,511],[128,515],[124,519],[121,521],[119,522],[118,523],[117,524],[118,524],[119,524],[121,522],[123,517],[129,512],[130,511],[130,511],[131,511],[132,510],[133,509],[134,508],[136,507],[137,505],[139,504],[140,502],[142,500],[145,498],[147,496],[150,493],[153,489],[157,485],[162,480],[169,473],[178,464],[189,454],[204,438],[230,413],[244,400],[264,379],[310,332]]},"mochila-targus-city-16-negro":{tile:2,width:1254,height:1254,left:740,right:1119,top:23,bottom:584,rows:[[857,994],[794,1079],[783,1092],[770,1098],[762,1104],[756,1108],[752,1111],[748,1113],[745,1115],[743,1117],[741,1118],[741,1119],[741,1119],[741,1119],[743,1119],[745,1118],[751,1116],[754,1115],[758,1114],[759,1114],[759,1113],[760,1111],[761,1110],[762,1109],[763,1107],[765,1105],[768,1102],[771,1099],[775,1095],[779,1092],[784,1087],[790,1082],[796,1076],[803,1069],[812,1061],[824,1049],[843,1033],[855,1021],[864,1012],[882,995],[923,954]]},"mochila-targus-classic-negra-16":{tile:2,width:1254,height:1254,left:111,right:539,top:653,bottom:1239,rows:[[202,272],[165,491],[149,505],[137,518],[129,523],[123,527],[119,530],[115,533],[113,536],[112,538],[111,538],[111,539],[112,538],[114,536],[118,532],[124,525],[129,520],[136,515],[136,514],[137,513],[138,512],[138,511],[139,510],[140,509],[140,508],[141,507],[142,506],[144,504],[145,503],[147,500],[150,498],[153,494],[157,489],[162,483],[170,476],[179,466],[191,455],[209,436],[243,402],[315,331],[320,326]]},"mochila-targus-terra-ecosmart-15-16":{tile:2,width:1254,height:1254,left:735,right:1136,top:657,bottom:1239,rows:[[825,1052],[788,1086],[781,1094],[775,1100],[771,1104],[766,1109],[762,1113],[758,1116],[755,1119],[752,1122],[749,1125],[746,1127],[743,1130],[747,1126],[747,1126],[747,1126],[746,1126],[747,1126],[737,1136],[737,1135],[739,1133],[756,1118],[758,1117],[756,1118],[758,1116],[759,1117],[758,1117],[764,1111],[767,1108],[770,1105],[773,1102],[777,1098],[782,1094],[787,1090],[796,1082],[802,1075],[799,1078],[796,1080],[794,1083],[792,1085],[835,1044]]},"mochila-targus-avila-15-16":{tile:3,width:1254,height:1254,left:129,right:502,top:44,bottom:606,rows:[[332,377],[153,478],[138,493],[134,497],[132,499],[130,501],[130,501],[129,502],[129,501],[130,501],[130,500],[131,500],[132,499],[132,499],[133,498],[134,497],[135,496],[136,495],[137,494],[138,493],[139,492],[139,491],[140,490],[141,489],[142,488],[144,487],[145,489],[147,489],[149,483],[152,480],[155,477],[160,472],[166,467],[174,460],[185,450],[202,435],[227,410],[252,384],[263,374],[278,359],[311,328]]},"funda-targus-intellect-pocket-negra-16":{tile:3,width:1254,height:1254,left:670,right:1210,top:183,bottom:562,rows:[[719,1165],[694,1189],[684,1199],[679,1204],[676,1207],[674,1209],[673,1209],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1210],[672,1209],[672,1209],[672,1209],[671,1209],[671,1209],[671,1209],[671,1209],[671,1209],[670,1209],[670,1209],[670,1209],[671,1208],[671,1208],[671,1208],[671,1208],[671,1208],[672,1208],[672,1206],[672,1206],[672,1206],[673,1206],[675,1205],[678,1204],[682,1201],[677,1197],[690,1190],[705,1177],[719,1145]]},"funda-targus-puffer-negra":{tile:3,width:1254,height:1254,left:34,right:589,top:773,bottom:1141,rows:[[72,541],[50,574],[42,581],[38,586],[36,588],[35,588],[34,589],[34,589],[34,589],[34,589],[35,589],[35,589],[35,589],[35,589],[35,589],[35,588],[35,589],[35,588],[35,589],[35,589],[35,588],[35,589],[35,588],[35,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,588],[36,587],[36,587],[37,586],[37,586],[38,585],[39,584],[42,582],[46,578],[54,570],[68,557],[142,472]]},"funda-targus-puffer-azul":{tile:3,width:1254,height:1254,left:663,right:1217,top:773,bottom:1141,rows:[[702,1176],[679,1202],[671,1209],[667,1214],[664,1215],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[663,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1216],[664,1215],[665,1215],[666,1215],[668,1213],[671,1211],[676,1207],[684,1201],[697,1188],[766,1121]]}};var Lr=new U;function tn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();let c=.5*o/(o+a),u=1-Lr.angleTo(i)/l;return Math.sign(Lr[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ua=class i extends yn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new U,m=.5/o;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),d[v+0]=tn(_,c,"z","y",r,n),d[v+1]=1-tn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-tn(_,c,"z","y",r,n),d[v+1]=1-tn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-tn(_,c,"x","z",r,e),d[v+1]=tn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-tn(_,c,"x","z",r,e),d[v+1]=1-tn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-tn(_,c,"x","y",r,e),d[v+1]=1-tn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=tn(_,c,"x","y",r,e),d[v+1]=1-tn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Es=class i extends _t{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new St;let n=this,s=t.color!==void 0?new Ye(t.color):new Ye(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Bt,h=new U,p=new U,d=new U,g=new at,_=new U(0,0,-1),m=new st,f=new U,v=new U,y=new st,x=new at,E=this.camera,T=new jt(r,o,{samples:c,type:li}),I=new wt({name:l.name!==void 0?l.name:"unspecified",uniforms:ba.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=T.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=x,this.material=I,this.onBeforeRender=function(R,S,b){if(p.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(p,d),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(p),g.extractRotation(b.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),v.subVectors(p,_),v.reflect(h).negate(),v.add(p),E.position.copy(f),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(h),E.lookAt(v),E.far=b.far,E.updateMatrixWorld(),E.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(E.projectionMatrix),x.multiply(E.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,p),u.applyMatrix4(E.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=E.projectionMatrix;y.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],y.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],y.z=-1,y.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(y)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let G=R.getRenderTarget(),N=R.xr.enabled,B=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(T),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,E),R.xr.enabled=N,R.shadowMap.autoUpdate=B,R.setRenderTarget(G);let z=b.viewport;z!==void 0&&R.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Es.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function td(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ht,c=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ed(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][p]);let g=ed(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let p=0,d=u.count;p<d;p++)for(let g=0;g<t;g++){let _=u.getComponent(p,g);a.setComponent(p+h,g,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var{PI:Oa,sin:Wy,cos:Xy}=Math,An=(i,e=.12,t=.48)=>new fn({color:i,metalness:e,roughness:t}),za=i=>new Gt({color:i}),nd=i=>(i.colorSpace=Lt,i.anisotropy=4,new Gt({map:i})),N1=An(2697520),id=An(4737105,.55),sd=za(16768426),F1=za(16718121),B1=An(9474198,.74,.25);function Ba(i,e,t,n,s){return i.add(e),e.position.set(t,n,s),e}function Xt(i,...e){return Ba(i,new cn,...e)}function En(i,e,t,...n){return Ba(i,new _t(e,t),...n)}var O1=new yn(1,1,1),z1=new dn(1,1);function et(i,e,t,n,s,r,o,a,l=0){if(l)return En(i,new Ua(r,o,a,1,l),e,t,n,s);let c=En(i,O1,e,t,n,s);return c.scale.set(r,o,a),c}function nn(i,e,t,n,s,r,o){let a=En(i,z1,e,t,n,s);return a.scale.set(r,o,1),a}function Na(i,e,t,n,s,r,o,a=72,l=r){return En(i,new Qt(r,l,o,a),e,t,n,s)}function k1(i,e,t,n,s,r,o,a=80){let l=En(i,new ur(r,o,8,a),e,t,n,s);return l.rotation.x=Oa/2,l}function Cs(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");return t(s,i,e),nd(new Ks(n))}function Fa(i,e,t,n,s=!0){let r=i.createLinearGradient(0,0,s?0:e,s?t:0);n.forEach((o,a)=>r.addColorStop(a/(n.length-1),o)),i.fillStyle=r,i.fillRect(0,0,e,t)}function V1(i,e,t){let n=Math.round((t+.04)*740),r=Cs(n,230,(a,l,c)=>{a.save(),a.translate(40,45),a.scale(5.85,5.85),a.strokeStyle="#ffe1a5",a.lineWidth=1.42,a.lineCap="round",a.lineJoin="round",a.stroke(new Path2D(yc[Pa[e]])),a.restore(),a.textBaseline="middle",a.textAlign="center";let u=146;do a.font="bold "+u+'px "Segoe UI",Arial,sans-serif',u-=2;while(a.measureText(i).width>l-424&&u>80);let h=a.createLinearGradient(0,40,0,176);h.addColorStop(0,"#ffffff"),h.addColorStop(.78,"#fffaf1"),h.addColorStop(1,"#b9b4ab"),a.fillStyle=h,a.fillText(i,l/2+18,108,l-395),a.fillStyle="#ffdc97",a.font='600 86px "Segoe UI",Arial',a.fillText("0"+(e+1),l-101,112)});r.alphaTest=.42;let o=new Gt({map:r.map,alphaTest:.43,color:4794127});return{face:r,edge:o}}function G1(i,e){function t(s,r,o){Fa(s,r,o,["#eeeae0","#fffefa","#ecebe5"]),s.fillStyle="#cf1326",s.fillRect(0,0,10,o),s.textAlign="left",s.textBaseline="middle",s.fillStyle="#33353b",s.font="bold 84px Arial",s.fillText("$",26,67),s.fillStyle="#080a0e",s.font="bold 101px Arial",s.textAlign="right",s.fillText(gn(i).replace(/^\$ /,""),494,66,403)}let n=Cs(512,124,t);return e.push(()=>{let s=n.map.image;t(s.getContext("2d"),s.width,s.height),n.map.needsUpdate=!0}),n}function Mc(i,e,t,n,s,r){let o=nn(i,Tc,e,t,n,s,r);return o.rotation.x=-Oa/2,o}var Tc=Cs(128,128,i=>{let e=i.createRadialGradient(64,64,8,64,64,64);e.addColorStop(0,"#100812c0"),e.addColorStop(.58,"#17090e75"),e.addColorStop(1,"#0000"),i.fillStyle=e,i.fillRect(0,0,128,128)});Tc.transparent=!0;Tc.depthWrite=!1;function rd(i){let e=new Map;i.updateMatrixWorld(),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry.clone();e.has(t.material)||e.set(t.material,[]),e.get(t.material).push((n.index?n.toNonIndexed():n).applyMatrix4(t.matrixWorld))}),i.clear();for(let[t,n]of e){let s=td(n);i.add(new _t(s,t)),n.forEach(r=>r.dispose())}}var Sc=An(1908260,.18,.33),H1=An(2565418,0,.75),As={group:Xt,mesh:En,box:et,pane:nn,art:Cs,drum:Na,shadow:Mc,loop:k1,mat:An,lit:za,compact:rd,led:sd,scarlet:F1,black:Sc},Fi=An(12035469,.75,.32),Wn=An(3158329,.66,.27),wc=An(14933716,.18,.36);function W1(i,e,t,n,s){let[r,o]=Ar[e.id],a=r?3:2,l=r?1:2,c=!r&&o<2,u=Ts(e)[1],h=r?u:c?u/.91:u/(o===2?.78:.87);t=r?.19:c?.215:.17;let p=new dn(h,h,14,12),{uv:d,position:g}=p.attributes;for(let y=0;y<d.count;y++){let x=d.getX(y),E=d.getY(y),T=.0015;d.setXY(y,(o%a+T+x*(1-2*T))/a,1-(Math.floor(o/a)+T+(1-E)*(1-2*T))/l),g.setZ(y,(r?.007:c?.024:.012)*(1-(x*2-1)**2)*(1-(E*2-1)**2))}p.computeVertexNormals();let _=r?h+.048:h,m=r?.049:c?.038:.086,f=m+h*(r?.61:c?.49:.458),v=Na(i,Wn,0,m*.5,0,t*.435,m,48);if(v.scale.z=.416,Na(i,Fi,0,m-.007,0,t*.44,.009,48).scale.z=.422,Na(i,wc,0,m,0,t*.399,.009,48).scale.z=.401,r){et(i,Wn,0,m+_/2,-.068,h*.97,_,.042,.018),et(i,wc,0,m+_/2,-.04,h*.937,_-.028,.021,.01);for(let y of[-1,1])et(i,B1,y*h*.198,m+_-.045,-.023,.011,.011,.021,.004);En(i,p,s.shades[r],.004,f-.005,-.028)}else c?(et(i,id,0,m+h*.44,-.04,.012,h*.89,.014,.004),et(i,H1,0,m+h*.859,-.019,.048,.012,.059,.004)):et(i,Wn,0,m+.018,-.021,t*.35,.036,.038,.007);En(i,p,s.audio[r],0,f,r?-.025:.004)}function X1(i,e,t,n,s){let[,r]=Ts(e);if(e.group===0)Kh(i,e,r,r,s);else if(e.group===1)W1(i,e,t,n,s);else if(e.group===2){let[o,a,l,c,u]=Er[e.id],h=s.peripherals[o],{width:p,height:d}=h.map.image,g=o===2,_=r/(g?c-a:u-l),m=(c-a)*_,f=(u-l)*_,v=Xt(i,0,.012+f*.49,0);v.rotation.x=-.31;let y=new dn(m,f,g?1:20,g?1:24),{uv:x,position:E}=y.attributes;for(let T=0;T<x.count;T++){let I=x.getX(T),R=x.getY(T);x.setXY(T,(a+.5+I*(c-a))/p,1-(l+.5+(1-R)*(u-l))/d),g||E.setZ(T,.19*f*Math.sqrt(Math.max(0,1-((I-.5)*2)**2-((R-.5)*2)**2)))}if(g){et(v,Sc,0,0,-.008,m*.985,f*.93,.015,.006);for(let T of[-1,1])et(i,Wn,T*m*.31,.015,0,.012,.03,.077,.004)}else En(v,new ii(1,16,12),Sc,0,-f*.016,-.005).scale.set(m*.435,f*.437,.009),et(i,Wn,0,.017,-.009,m*.45,.035,.048,.005);En(v,y,h,0,0,0)}else $h(i,e,s,As)}function q1(i){let e=Es.ReflectorShader;i.wrapT=i.wrapS=ts;let t={...e,vertexShader:`varying vec2 pos;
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
 `)},n=new Es(new bi(7.8,96),{shader:t,textureWidth:640,textureHeight:360,multisample:0});n.material.uniforms.stone={value:i},n.rotation.x=-Oa/2;let s=n.onBeforeRender,r="";return n.onBeforeRender=function(o,a,l,...c){let u=l.matrixWorld.elements.join()+l.aspect+l.fov;r!==u&&(r=u,s.call(this,o,a,l,...c))},n}function Y1(){return new Promise((i,e)=>{let t=document.createElement("script");t.src="./texturas-locales.js",t.onload=()=>{let n=window.stcLocalTextures;delete window.stcLocalTextures,t.remove(),n?i(n):e(new Error("Faltan las texturas locales"))},t.onerror=()=>e(new Error("No se pudo cargar "+t.src)),document.head.append(t)})}async function od(i,e,t){let n=[],s=new pr,r=location.protocol==="file:"?await Y1():null,[o,a,l,c,u,h,p,d,g,_,m,f,...v]=await Promise.all(Ah.map(F=>s.loadAsync(r?r[F]:F).then(nd)));g.alphaTest=.38,g.vertexColors=!0,g.side=dt;let y=[_,m];for(let F of y)F.alphaTest=.46,F.side=dt;let x=y.map(F=>new Gt({map:F.map,color:1576713,opacity:.27,transparent:!0,depthWrite:!1}));for(let F of v)F.alphaTest=.41,F.side=dt;let E=[h,p,d];for(let F of E)F.alphaTest=.39,F.side=dt;let T=E.map(F=>new Gt({map:F.map,side:dt,alphaTest:.46,color:7565940})),I={newItems:E,rims:T,peripherals:v,material:g,pieces:Qh,audio:y,shades:x},R=Xt(i,0,0,0),S=[],b=[],P=(F,Z,fe,re,Ae)=>{let C=et(F,N1,0,fe/2,.025,Z,fe,re);return C.userData=Ae,S.push(C),C},D=Xt(i,0,0,0);i.background=new Ye(8296914);let G=new gr(16774374,16768430,1.57);i.add(G),Ba(i,new ps(16773343,1.62),4,7,2),Ba(i,new ps(16770754,1.36),-4,3,-4);let N=Cs(1024,512,(F,Z,fe)=>{Fa(F,Z,fe,["#fefefe","#747782","#212331","#e5d5ce","#8e8994"]);for(let re of[50,330,490,701,755,938])F.fillStyle="#ffffff",F.fillRect(re,62,re===330?100:34,239)}).map;N.mapping=ms,i.environment=N,i.environmentIntensity=.72,jh(R,o,a,l,c);let B=qh({art:Cs,grad:Fa,mat:An,lit:za}),z=Yh(R,{...As,grad:Fa,satin:Fi},B);Wh(R,As,Ss);let K=Zh(R,u,{...As,satin:Fi}),{fondo:W,puerta:k,perfil:Q,oro:he,oak:pe,luz:Ee}=B;for(let F=0;F<6;F++){let[Z,fe,re]=Xh[F],Ae=F<3?-1:1,C=Ae*Oa/2,se=(Z+fe)*.5,oe=fe-Z,j=oe-.126,le=2.484,ge=[.612,.602,.551,.561,.55,.55][F],_e=le-re*ge,de=Xt(R,Da*Ae,0,se);de.rotation.y=-C;let Oe=e.filter(ne=>ne.group===F);F===2&&Oe.sort((ne,$)=>Number($.id.includes("teclado"))-Number(ne.id.includes("teclado")));let ke={a:C,idx:F,items:Oe,width:j,top:le,bottom:_e,step:ge,front:Da-.595,along:se*Ae,point:de.localToWorld(new U(0,1.54,.37))};b.push(ke);let A=Xt(D,de.position.x,0,de.position.z);A.rotation.y=-C,P(Xt(A,0,le,.21),j+.12,.38,.4,{zone:ke});let M=j/2,H=le+.18;et(de,pe,0,1.48,.048,oe-.004,2.75,.365,.006);for(let ne of[-1,1]){let $=ne*(M+.031);et(de,pe,$,1.481,.356,.061,2.748,.5,.006),nn(de,B.lateral,$,1.48,.607,.059,2.744),et(de,he,$+ne*.028,1.48,.607,.004,2.742,.004),et(de,Ee,ne*(M-.004),_e+re*ge/2,.271,.009,ge*re,.02)}et(de,Q,0,.073,.203,j+.052,.146,.252);let ee=_e-.213,L=4;for(let ne=0;ne<L;ne++){let $=j*((ne+.5)/L-.5);et(de,pe,$,.116+ee/2,.4,j/L-.004,ee,.322,.005),nn(de,k,$,.116+ee/2,.562,j/L-.006,ee-.01),et(de,he,$,_e-.127,.567,.16,.009,.019,.002)}et(de,pe,0,H,.292,j,.36,.474,.009),nn(de,B.lateral,0,H,.532,j,.36);let V=V1(t[F],F,j);nn(de,V.edge,0,H,.535,j-.04,.304),nn(de,V.face,0,H,.539,j-.04,.304),et(de,Ee,0,le,.391,j,.011,.311),et(de,he,0,le+.015,.534,j,.017,.016),nn(de,z,0,le-.011,.556,j,.115);for(let ne=0;ne<re;ne++){let $=le-ge*(ne+1);nn(de,W,0,$+ge/2,.235,j,ge),et(de,pe,0,$-.022,.389,j+.017,.048,.351,.008),et(de,pe,0,$-.039,.554,j+.034,.059,.027,.006),nn(de,B.canto,0,$-.039,.568,j+.022,.059),et(de,he,0,$-.016,.567,j+.018,.006,.009),et(de,Ee,0,$-.068,.548,j,.012,.016),nn(de,z,0,$-.07,.569,j,.109),et(de,sd,0,$-.057,.439,j-.02,.014,.115);for(let Ce of[-1,1])et(de,Fi,Ce*(M-.017),$-.059,.367,.03,.031,.245,.006),et(de,id,Ce*(M-.017),$-.088,.247,.028,.09,.022,.004);let be=Ce=>F===1?[0,3,7][Ce]:Math.round(Oe.length*Ce/re),we=be(ne),ae=be(ne+1),me=j/(ae-we);for(let Ce=we;Ce<ae;Ce++){let Le=(Ce-we+.5)*me-j/2,xe=Oe[Ce],Be=Xt(de,Le,$+.004,.37),O=Ts(xe)[1],ve=F!==0&&F!==1,Te=F===2&&xe.id.includes("teclado")?.077:ve?Math.max(.025,Math.min(.112,(ge-.144-O)*.55)):0,Ie=Math.min(me*.79,Math.max(.165,O+.064));ve&&(et(Be,Wn,0,Te/2-.001,.015,Ie,Te,.189,.011),et(Be,Fi,0,Te-.005,.015,Ie+.001,.006,.19,.002),et(Be,wc,0,Te+.001,.015,Ie-.009,.009,.179,.003));let ye=ve?Te+.006:0;Mc(Be,0,5e-4,.013,Math.min(me*.96,Ie*1.36),.274);let ue=Xt(Be,0,ye,.019);ve&&Mc(ue,0,.001,.001,Ie*.95,.168),X1(ue,xe,Math.min(.8,me*.91),ge-.108,I);let De=Math.min(.37,me*.87);et(Be,Wn,0,-.048,.213,De,.096,.024,.008),nn(Be,G1(xe,n),0,-.048,.226,De-.013,.083),P(Xt(A,Le,$-.098,.406),me*.99,ge-.001,.38,{product:xe,zone:ke,offset:Le,base:$,stand:$+.004+ye,size:O})}}}D.updateMatrixWorld(),D.visible=!1;for(let F of S)F.userData.point=F.getWorldPosition(new U);for(let F of b)F.focus=S.find(Z=>Z.userData.product===F.items[Math.floor(F.items.length/2)]).userData.point;let Fe=e.find(F=>F.id==="skullcandy-riff-gray-miami"),ce=Xt(i,0,1.64,0);ce.scale.setScalar(.7);let X=Xt(R,0,0,0);X.scale.x=1.22,Jh(X,ce,{...As,graphite:Wn,satin:Fi,bloom:z}),Ss&&Hh(R,{...As,graphite:Wn,satin:Fi});let J=P(Xt(D,0,1.17,0),.92,.94,.62,{featured:Fe});return D.updateMatrixWorld(),rd(R),i.add(q1(f.map)),{targets:S,zones:b,spin:ce,featured:Fe,heroHit:J,neonTime:K,actualizarEtiquetas(){for(let F of n)F()}}}var ka=[{id:"skullcandy-method-active",name:"Skullcandy Method Active",usd:59,description:"Up to 10 Hours of Battery + Rapid Charge IPX7 Sweat and Waterproof Secure FitFin\u2122 Ear Gels Magnetic Earbuds Encuentra tus aud\xEDfonos Contenido Aud\xEDfonos Method\xAE Active Wireless Earbuds Gomitas de Gel (S, M) Cable de Carga",group:1,images:["fotos/0-0.webp","fotos/0-1.webp","fotos/0-2.webp"]},{id:"skullcandy-jib-bluetooth",name:"Skullcandy Jib Bluetooth",usd:35.92,description:"Microfono Liviano Color: Negro c/verdeAgua CARACTER\xCDSTICAS LO MEJOR DEL BLUETOOTH\xAE Bluetooth te permite descubrir la libertad de recibir llamadas y escuchar tu m\xFAsica de forma inal\xE1mbrica. LISTOS PARA TODO Un micr\xF3fono y",group:1,images:["fotos/1-0.webp","fotos/1-1.webp","fotos/1-2.webp"]},{id:"skullcandy-jib-active-ipx4",name:"Skullcandy Jib + Active IPx4",usd:31.68,description:"Tecnolog\xEDa Bluetooth\xAE Wireless 8 horas de bater\xEDa Secure FitFin\u2122 Gels Resistente al agua y al sudor (IPX4) Control de llamad as y Tracks Activate Assistant",group:1,images:["fotos/2-0.webp","fotos/2-1.webp","fotos/2-2.webp"]},{id:"skullcandy-riff-blanco",name:"Skullcandy Riff Blanco",usd:71.15,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/3-0.webp","fotos/3-1.webp","fotos/3-2.webp"]},{id:"skullcandy-riff-gray-miami",name:"Skullcandy Riff Gray Miami",usd:69.24,description:"- Tecnolog\xEDa inal\xE1mbrica Bluetooth - Hasta 12 hrs de duraci\xF3n - Carga r\xE1pida - 10 minutos de carga = 2 hrs - Dise\xF1o plegable - Almohadillas de espuma con memoria - Micr\xF3fono Integrado - Control de llamad as, pistas y vol",group:1,images:["fotos/4-0.webp","fotos/4-1.webp","fotos/4-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-m113",name:"Auricular Inalambrico+Traductor Idiomas M113",usd:24.05,description:"Auricular inal\xE1mbrico con funci\xF3n traductor de idiomas. Posee activaci\xF3n de por vida en la app. Distancia: 10m. Carga en 2hrs. Uso: 4-5 hrs. 40mAh. Interpretaci\xF3n simult\xE1nea. Asistente de reuniones.",group:1,images:["fotos/5-0.webp","fotos/5-1.webp","fotos/5-2.webp"]},{id:"auricular-inalambrico-traductor-idiomas-yyk-q65",name:"Auricular Inalambrico+ Traductor Idiomas YYK-Q65",usd:18.54,description:"Auricular Bluetooth + Traductor de idiomas. Distancia: 10m. Touch. Carga en 1.5hrs. Uso de m\xFAsica hasta 6hrs.",group:1,images:["fotos/6-0.webp","fotos/6-1.webp","fotos/6-2.webp"]},{id:"pendrive-lexar-s80-128gb",name:"Pendrive Lexar S80 128GB",usd:22.6,description:"Pendrive Lexar S80 JumpDri ve 128Gb USB 3.1 Lectura hasta 150 MB/s",group:3,images:["fotos/8-0.webp","fotos/8-1.webp","fotos/8-2.webp"]},{id:"pendrive-lexar-s60-64gb",name:"Pendrive Lexar S60 64GB",usd:9.35,description:"Pendrive Lexar S60 JUMPDRIVE 64 Gb USB 2.1",group:3,images:["fotos/9-0.webp","fotos/9-1.webp","fotos/9-2.webp"]},{id:"pendrive-sandisk-cruzer-blade-64gb",name:"Pendrive Sandisk Cruzer Blade 64GB",usd:12.58,description:"Pendrive Sandisk Cruzer Blade de 64GB.",group:3,images:["fotos/10-0.webp","fotos/10-1.webp","fotos/10-2.webp"]},{id:"pendrive-lexar-v40-64gb",name:"Pendrive Lexar V40 64GB",usd:11.33,description:"Pendrive Lexar V40 de 64GB.",group:3,images:["fotos/11-0.webp","fotos/11-1.webp","fotos/11-2.webp"]},{id:"mochila-targus-intellect-15-6-16l",name:'Mochila Targus Intellect 15-16 "',usd:17.16,description:'Mochila Targus Intellect 15-16 ".',group:0,images:["fotos/12-0.webp","fotos/12-1.webp","fotos/12-2.webp"]},{id:"mochila-targus-intellect-essential-15-6",name:"Mochila Targus Intellect Essential 15.6",usd:15.89,description:"Mochila con compartimiento especial para notebook hasta 15.6. Dise\xF1o compacto y elegante con tres bolsillos principales, incluyendo acceso lateral para la laptop. Liviana y c\xF3moda, con panel trasero de malla respirable y correas contorneadas para mejor distribuci\xF3n del peso.",group:0,images:["fotos/13-0.webp","fotos/13-1.webp","fotos/13-2.webp"]},{id:"mochila-targus-intellect-essential-carga-superior",name:"Mochila Targus Intellect Essential Carga Superior",usd:15.57,description:"Mochila Targus Intellect Essential Carga Superior.",group:0,images:["fotos/14-0.webp","fotos/14-1.webp","fotos/14-2.webp"]},{id:"mouse-logitech-m317c-chirpy-bird",name:"Mouse Logitech M317c Chirpy Bird",usd:24.66,description:"Mouse M317c CHIRPY BIRD DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniforme",group:2,images:["fotos/15-0.webp","fotos/15-1.webp","fotos/15-2.webp"]},{id:"mouse-logitech-m240-bluetooth",name:"Mouse Logitech M240 Bluetooth",usd:18.2,description:"Mouse M240 for Business Silencioso Bluetooth",group:2,images:["fotos/16-0.webp","fotos/16-1.webp","fotos/16-2.webp"]},{id:"mouse-logitech-m317c-floral",name:"Mouse Logitech M317c Floral",usd:24.66,description:"Dimensiones Mouse Altura: 95 mm Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico uniform e de Logitech Resoluci\xF3n de sensor: 1000 dpi N\xFAmero de",group:2,images:["fotos/17-0.webp","fotos/17-1.webp","fotos/17-2.webp"]},{id:"mouse-logitech-m317c-golden-garden",name:"Mouse Logitech M317c Golden Garden",usd:24.66,description:"Mouse M317c GOLDEN GARDEN DESIGN COLLECTION LIMITED EDITION WIRELESS MOUSE Altura: 95 m m Ancho: 55 mm Profundidad: 38 mm Peso (con bater\xEDas): 84 g Especificaciones t\xE9cnicas Tecnolog\xEDa de sensor: Seguimiento \xF3ptico unifo",group:2,images:["fotos/18-0.webp","fotos/18-1.webp","fotos/18-2.webp"]},{id:"mouse-targus-mini",name:"Mouse Targus Mini",usd:5.51,description:"Mouse TRAGUS Mini Blue Trace Modelo: Amus75US Sensor Optico Con cable Adaptado a tus movimientos Este mouse es ideal para las personas que se movilizan constantemente para trabajar, ya que su dise\xF1o permite transportarlo",group:2,images:["fotos/19-0.webp","fotos/19-1.webp","fotos/19-2.webp"]},{id:"mouse-targus-w839",name:"Mouse Targus MTG W839",usd:5.85,description:"Es inal\xE1mbrico. Orientaci\xF3n de la mano: ambidiestro. Cuenta con 3 botones para un mayor control. Con sensor \xF3ptico. Resoluci\xF3n de 1200dpi.",group:2,images:["fotos/20-0.webp","fotos/20-1.webp","fotos/20-2.webp"]},{id:"alpinestar-remera-linea-combo-tee-talle-m",name:"Alpinestar Remera - Linea Combo Tee (talle M)",usd:13,description:"Alpinestar - Original - Remera color Blanco Linea Combo Tee Talle: M",group:5,images:["fotos/21-0.webp","fotos/21-1.webp","fotos/21-2.webp"]},{id:"gopro-bolsa-de-soportes-diversos",name:"Gopro Bolsa de soportes diversos",usd:26,description:"Ampl\xEDa tus opciones de montaje GoPro Un recurso muy pr\xE1ctico para soportes y piezas de recambio o repuesto Incluye soportes y accesorios de montaje para varios usos Incluye: Soporte adhesivo curvo Soporte adhesivo plano",group:5,images:["fotos/22-0.webp","fotos/22-1.webp","fotos/22-2.webp"]},{id:"gopro-carcasa-para-muneca",name:"Gopro carcasa para mu\xF1eca",usd:70.58,description:"CARCASA GOPRO DE MU\xD1ECA Ahdwh -301 100% ORIGINAL Lleva la GoPro en la mu\xF1eca como si fuera un re loj. Compatibilidad: HERO4 Black, HERO4 Silver, HERO3+ y HERO3. No es posible acceder a la funcionalidad de pantalla t\xE1ctil",group:5,images:["fotos/23-0.webp","fotos/23-1.webp","fotos/23-2.webp"]},{id:"gopro-soportes-removibles",name:"Gopro soportes removibles",usd:21.45,description:"Este paquete de soportes de instrumentos extra\xEDbles de GoPro le permite montar su GoPro HERO a su guitarra, bater\xEDa, tocadiscos, teclado u otros instrumentos para capturar im\xE1genes de inmersi\xF3n durante la pr\xE1ctica o el r",group:5,images:["fotos/24-0.webp","fotos/24-1.webp","fotos/24-2.webp"]},{id:"soporte-tv",name:"Soporte TV",usd:31.46,description:"Soporte de TV Universal \u2013 Resistente y F\xE1cil de Instalar Soporte para TV ideal para montar tu pantalla en la pared de forma segura y elegante. Compatible con la mayor\xEDa de televisores LED, LCD y Smart TV. Fabricado con m",group:5,images:["fotos/25-0.webp","fotos/25-1.webp"]},{id:"soporte-celular-moto-bici-wa1",name:"Soporte celular Moto-Bici wa1",usd:14.16,description:"Sporte para manillar de motos y bicicletas, hasta 6,5 pulgadas",group:5,images:["fotos/26-0.webp"]},{id:"aspiradora-solpadora-aire-portatil-hogar-auto",name:"Aspiradora Solpadora Aire Portatil Hogar Auto",usd:55.38,description:"Aspiradora inal\xE1mbrica de 3 velocidades con funci\xF3n de soplador. Paquete incluido: 1 aspiradora; 1 boquilla de succi\xF3n larga; 1 cepillo de boca plana; 1 boquilla de succi\xF3n gruesa; 1 boquilla de soplado corta; 1 cable USB; 1 manual de instrucciones.",group:5,images:["fotos/27-0.webp","fotos/27-1.webp","fotos/27-2.webp"]},{id:"cable-belkin-usd-to-microusb",name:"Cable Belkin USB to MicroUSB",usd:6.29,description:"Cable de carga y transferencia de datos Belkin con conexi\xF3n USB A a Micro -USB, ideal para smartphones, tablets, parlantes y otros dispositivos compatibles. Dise\xF1o flexible y resistente para uso diario sin complicaciones",group:4,images:["fotos/28-0.webp","fotos/28-1.webp","fotos/28-2.webp"]},{id:"cable-de-datos-carga-usb-a-to-type-c-oculus",name:"Cable de Datos-Carga USB-A to Type-C Oculus",usd:6.5,description:"Cable de datos para Mete Quest Oculus de alta velocidad Realidad Virtual",group:4,images:["fotos/29-0.webp","fotos/29-1.webp","fotos/29-2.webp"]},{id:"cable-hdmi-1-8-metros-ob80",name:"Cable HDMI 1.8 metros OB80",usd:11.8,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/30-0.webp","fotos/30-1.webp","fotos/30-2.webp"]},{id:"cable-hdmi-3-0-metros-ob80",name:"Cable HDMI 3.0 metros OB80",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/31-0.webp","fotos/31-1.webp","fotos/31-2.webp"]},{id:"cable-hdmi-3-0-metros-ob90",name:"Cable HDMI 3.0 metros OB90",usd:12.58,description:"Alta calidad, ideal para conectar televisores, consolas, laptops y proyectores con excelente transmisi\xF3n de audio y video digital. Ofrece imagen clara en alta definici\xF3n y sonido n\xEDtido, garantizando una conexi\xF3n estable",group:4,images:["fotos/32-0.webp","fotos/32-1.webp","fotos/32-2.webp"]},{id:"cable-hdmi-1-8-metros-ob360",name:"Cable HDMI 1.8 metros OB360",usd:15.6,description:"Conector HDMI con giro 360\xB0, ideal para TVs, consolas, laptops y proyectores. Permite conexi\xF3n flexible sin tensionar el cable, con transmisi\xF3n estable de audio y video en Full HD y 4K. Perfecto para espacios reducidos y \xE1ngulos dif\xEDciles.",group:4,images:["fotos/33-0.webp","fotos/33-1.webp","fotos/33-2.webp"]},{id:"cable-hdmi-3-0-metros-ob360",name:"Cable HDMI 3.0 metros OB360",usd:15.73,description:"Conector giratorio 360\xB0, ideal para conectar televisores, consolas, laptops y proyectores con comodidad y sin tensionar el cable. Ofrece excelente transmisi\xF3n d e audio y video digital en alta definici\xF3n, con una conexi\xF3",group:4,images:["fotos/34-0.webp","fotos/34-1.webp","fotos/34-2.webp"]},{id:"Cable carga-datos USB to Type C",name:"Cable carga-datos USB to Type C",usd:15.73,description:"Cable para carga y datos 480 MBPS sporte para carga rapida 1.0m ",group:4,images:["fotos/35-0.webp","fotos/35-1.webp","fotos/35-2.webp"]},{id:"cable-datos-carga-soporte",name:"Cable Datos_Carga Soporte",usd:10.4,description:"Cable de Carga Rapida 2 en 1 con Base. Tipo C a Tipo C, 240W, soporte para telefono.",group:4,images:["fotos/36-0.webp","fotos/36-1.webp","fotos/36-2.webp"]},{id:"cable-carga-con-luz",name:"Cable Carga con Luz",usd:1.3,description:"USB to Tipo C, USB2.0. Compatible con reproductor de MP3 / MP4, consola, camara, telefono movil, multimedia, auricular y reloj inteligente.",group:4,images:["fotos/37-0.webp","fotos/37-1.webp","fotos/37-2.webp"]},{id:"estuche-multicable",name:"Estuche Multicable",usd:2.42,description:"Juego de cables mini estuche, 6 en 1 cable de datos set caja de almacenamiento 60W Digital USB Tipo C.",group:4,images:["fotos/38-0.webp","fotos/38-1.webp","fotos/38-2.webp"]},{id:"mini-teclado-plegable",name:"Mini Teclado Plegable",usd:19.12,description:"Teclado plegable con multiples dispositivos. Conexion inalambrica BT, compatible con dispositivos con Bluetooth. Ultra delgado.",group:2,images:["fotos/39-0.webp","fotos/39-1.webp","fotos/39-2.webp"]},{id:"smartwatch-inteligente-h59",name:"Smartwatch Inteligente H59",usd:37.99,description:"SmartBand H59, diseno deportivo y minimalista. Monitoreo deportivo, control de salud, resistente al agua, medicion de oxigeno en sangre y monitor de ritmo cardiaco.",group:5,images:["fotos/40-0.webp","fotos/40-1.webp","fotos/40-2.webp"]},{id:"smartwatch-tank-m1",name:"Smartwatch Tank M1",usd:58.44,description:"Reloj inteligente TANK M1 con cronografo, despertador, reserva de energia, control remoto, rastreador de sueno, actividad fisica, pasometro, recordatorio de llamadas y mensajes, rastreador de frecuencia cardiaca y resistencia 3ATM.",group:5,images:["fotos/41-0.webp","fotos/41-1.webp","fotos/41-2.webp"]},{id:"mochila-targus-intellect-advanced-15-6",name:"Mochila Targus Intellect Advanced 15.6",usd:21.85,description:"Mochila pr\xE1ctica y elegante para uso diario. Ideal para trabajo, viajes o salidas, combina estilo y funcionalidad. Cuenta con compartimiento acolchado para notebook que brinda protecci\xF3n segura durante el traslado.",group:0,images:["fotos/42-0.webp","fotos/42-1.webp","fotos/42-2.webp"]},{id:"mochila-targus-intellect-advanced-nuevomodelo",name:"Mochila Targus Intellect Advanced NuevoModelo",usd:20.59,description:"Mochila Targus Intellect Advanced NuevoModelo.",group:0,images:["fotos/43-0.webp","fotos/43-1.webp","fotos/43-2.webp"]},{id:"mochila-targus-sport-15-6",name:"Mochila Targus Sport 15.6",usd:37.23,description:"Mochila deportiva 15.6, dise\xF1ada para profesionales en movimiento. Liviana, c\xF3moda y moderna, cuenta con bolsillo frontal con cremallera, compartimientos para botellas, manija reforzada, correas contorneadas y detalles reflectantes para mayor visibilidad.",group:0,images:["fotos/44-0.webp","fotos/44-1.webp","fotos/44-2.webp"]},{id:"mochila-targus-ascend-16",name:'Mochila Targus Ascend 16"',usd:31.46,description:"Compartimento principal amplio con soporte suspendido para notebook, compatible con notebooks de 15 a 16 pulgadas. Bolsillo frontal oculto de acceso r\xE1pido. Bolsillo de seguridad oculto en la parte baja del panel trasero. Bolsillo especial para Notebook. Dos bolsillos laterales para botellas de agua. Correas de hombro contorneadas y ajustables, y manija superior reforzada.",group:0,images:["fotos/45-0.webp","fotos/45-1.webp","fotos/45-2.webp"]},{id:"mochila-targus-geolite-essential-15-16",name:'Mochila Targus Geolite Essential 15-16"',usd:20.21,description:'La mochila GeoLite EcoSmart Essentials de 15-16" ofrece una protecci\xF3n pr\xE1ctica en un dise\xF1o estilizado. El panel trasero acolchado y las correas ajustables para los hombros a\xF1aden comodidad personal. Bolsillo frontal con cremallera ofrece un f\xE1cil acceso a los accesorios. Con su exterior resistente al agua y su interior respetuoso con el medio ambiente, esta mochila ofrece estilo, funcionalidad y sostenibilidad, manteni\xE9ndote a ti y a tu equipo preparados para el largo plazo.',group:0,images:["fotos/46-0.webp","fotos/46-1.webp","fotos/46-2.webp"]},{id:"mochila-targus-geolite-advanced-ecosmart-16",name:'Mochila Targus Geolite Advanced EcoSmart 16"',usd:37.01,description:'EcoSmart. Compartimento espec\xEDfico para port\xE1til con soporte multiajuste para port\xE1tiles de 14-16". Gran compartimento principal secundario. Amplia organizaci\xF3n con dos bolsillos delanteros de acceso r\xE1pido con cremallera y un bolsillo interior de malla. Dos pr\xE1cticos bolsillos para botellas de agua.',group:0,images:["fotos/47-0.webp","fotos/47-1.webp","fotos/47-2.webp"]},{id:"teclado-plegable-ergo",name:"Teclado Inalambrico Targus Plegable Negro",usd:22.65,description:"Despliega este teclado ligero de bolsillo, alimentado por una bater\xEDa recargable con autonom\xEDa de 36 horas, y estar\xE1s listo para todo durante muchas horas seguidas. Dotado de un dise\xF1o ergon\xF3mico dividido que permite una posici\xF3n natural de las mu\xF1ecas, evitando as\xED tener que forzar las manos y las mu\xF1ecas a enderezarse. Gracias a la fiable conexi\xF3n Bluetooth 5.1, empareja y guarda tu smartphone iOS, Android o Windows, tablet o port\xE1til.",group:2,images:["fotos/48-0.webp","fotos/48-1.webp","fotos/48-2.webp"]},{id:"mochila-targus-city-16-negro",name:'Mochila Targus City 16" Negro',usd:19.9,description:"La Targus City es una mochila negra de 22 litros dise\xF1ada para transportar ordenadores port\xE1tiles. Llevar accesorios tecnol\xF3gicos de forma segura y organizada. Con un dise\xF1o moderno y profesional, es ideal para estudiantes, profesionales y viajeros que necesitan un accesorio funcional y duradero en su rutina diaria.",group:0,images:["fotos/49-0.webp","fotos/49-1.webp","fotos/49-2.webp"]},{id:"mochila-targus-classic-negra-16",name:'Mochila Targus Classic Negra 16"',usd:39.33,description:'Mochila Targus Classic Negra 16".',group:0,images:["fotos/50-0.webp","fotos/50-1.webp","fotos/50-2.webp"]},{id:"mouse-logitech-m170-negro",name:"Mouse Logitech M170 Negro",usd:9,description:"Mouse Logitech M170 Negro.",group:2,images:["fotos/51-0.webp","fotos/51-1.webp","fotos/51-2.webp"]},{id:"teclado-logitech-k250-inalambrico-negro",name:"Teclado Logitech K250 Bluetooth Negro",usd:19.37,description:"Teclado inal\xE1mbrico con conexi\xF3n Bluetooth. Color negro.",group:2,images:["fotos/52-0.webp","fotos/52-1.webp","fotos/52-2.webp"]},{id:"teclado-logitech-k270-espanol-negro",name:"Teclado Logitech K270 Espa\xF1ol Negro",usd:20.24,description:"Teclado Logitech K270 Espa\xF1ol Negro. Distribuci\xF3n en espa\xF1ol con tecla \xD1.",group:2,images:["fotos/53-0.webp","fotos/53-1.webp","fotos/53-2.webp"]},{id:"mochila-targus-terra-ecosmart-15-16",name:'Mochila Targus Terra EcoSmart 15-16"',usd:34.08,description:"La mochila complementa tu look profesional a la vez que te permite hacer la transici\xF3n sin problemas a los senderos los fines de semana. Protege tu equipo mientras te mueves por las abarrotadas calles de la ciudad gracias a los cierres antirrobo integrados en los bolsillos principales. Cuenta con cubierta para la lluvia y arn\xE9s frontal para el casco. Con un forro interior fabricado con materiales reciclados, esta mochila se ha dise\xF1ado para proteger tus objetos esenciales y el medio ambiente. Duradera y cuidadosamente dise\xF1ada, te permite seguir aventur\xE1ndote con estilo durante a\xF1os.",group:0,images:["fotos/54-0.webp","fotos/54-1.webp","fotos/54-2.webp"]},{id:"mochila-targus-avila-15-16",name:'Mochila Targus Avila 15-16"',usd:57.19,description:'La mochila \xC1vila de 15-16" es perfecta para llevar a diario y atraer todas las miradas. Cremallera para el port\xE1til que mantiene tu tecnolog\xEDa segura, adem\xE1s de un compartimento principal secundario con multitud de bolsillos para una organizaci\xF3n sin esfuerzo. Un bolsillo oculto en la parte posterior a\xF1ade una capa de seguridad para tus objetos de valor, mientras que las correas acolchadas ajustables para los hombros te ofrecen comodidad incluso en los d\xEDas m\xE1s largos. Herrajes met\xE1licos de primera calidad con detalles de piel vegana. Fabricado con 14 botellas de agua recicladas y otros materiales reciclados.',group:0,images:["fotos/55-0.webp","fotos/55-1.webp","fotos/55-2.webp"]},{id:"funda-targus-intellect-pocket-negra-16",name:'Funda Targus Intellect Pocket Negra 16"',usd:13.42,description:'Funda Targus Intellect Pocket Negra 16".',group:0,images:["fotos/56-0.webp","fotos/56-1.webp","fotos/56-2.webp"]},{id:"funda-targus-puffer-negra",name:"Funda Targus Puffer Negra",usd:24.93,description:"Funda Targus Puffer Negra.",group:0,images:["fotos/57-0.webp","fotos/57-1.webp","fotos/57-2.webp"]},{id:"funda-targus-puffer-azul",name:"Funda Targus Puffer Azul",usd:24.93,description:"Funda Targus Puffer Azul.",group:0,images:["fotos/58-0.webp","fotos/58-1.webp","fotos/58-2.webp"]}];var{sin:Yt,cos:sn,PI:Dr,hypot:qt,atan2:Rs}=Math,Cn=Nt.clamp,Ur=i=>Rs(Yt(i),sn(i)),Is=kh(ka,(...i)=>Bi(...i));Oh();var Bi=i=>Is.catalog(Math.max(-1,i));J1().catch(i=>{console.error(i),He("loading").innerHTML='<strong>No se pudo iniciar el recorrido 3D.</strong><button class="act" id="alt">Abrir cat\xE1logo de productos</button>',He("plaza").hidden=!0,He("alt").onclick=()=>Is.catalog(),He("hint").hidden=!0});async function J1(){let i=He("world"),e=He("feature"),t=He("markers"),n=He("tip"),s=new $s,r=new Ea({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new St(53,1,.04,55),a=new xr,l=new Se,{targets:c,zones:u,spin:h,featured:p,neonTime:d,actualizarEtiquetas:g}=await od(s,ka,Hn),_=Gh(u,c,F,Is.openItem),m=new Set,f=matchMedia("(prefers-reduced-motion: reduce)").matches,v={x:0,z:6.45,y:1.68,a:0,pitch:-.035},y=!1,x=null,E=-1,T=null,I=null,R=!0,S,b,P,D=!0;Lh(()=>{g(),T&&_.select(E,T),P=null,n.hidden=!0,R=!0});let G=.59,N=0,B=0,z=0,K=performance.now(),W=0,k=1;function Q(){return Cn(2*Math.atan(.82/o.aspect)*180/Dr,47,104)}function he(){return Cn(2*Math.atan(1.04/o.aspect)*180/Dr,62,88)}function pe(L){v.fov=o.fov=L,o.updateProjectionMatrix()}function Ee(){S=innerWidth,b=innerHeight,o.aspect=S/b,k=Math.min(devicePixelRatio,1.6,Math.sqrt(23e5/(S*b))),r.setPixelRatio(k),r.setSize(S,b,!1),pe(y?he():Q()),R=!0,(E>=0||E===-3)&&!D&&F(E,T,!0)}function Fe(L,V=null){E=L,T=V,Is.select(L),_.select(L,V),D=!1,R=!0,He("hint").hidden=L!==-3,n.hidden=!0,P=null}let ce=1.84,X=6.45;function J(L,V){let ne=Math.abs(Yt(L)),$=sn(L),be=Math.min(X,3.89/Math.max(.001,ne));if($>0){let we=Ss?1.19:.71,ae=3.06*ne+4.48*$,me=3.06*$-4.48*ne;Math.abs(me)<we&&(be=Math.min(be,ae-Math.sqrt(we*we-me*me)))}return Math.min(be,V)}function F(L,V=null,ne=!1){let $=E;Fe(L,V),m.clear();let be=L===-2;y=be;let we=L<0?Dr:u[L].a,ae=L===-3,me=L>=0?_.framing(L,V,S,b):null,Ce=(me?.offset??0)+(u[L]?.along??0),Le=ae?Cn(2*Math.atan(.33/o.aspect)*180/Dr,45,82):me?me.lens:be?he():Q(),xe=ae?2.26:me?qt(me.front,Ce):be?2.32:6.45,Be=Rs(v.x,-v.z),O=L===-1||ae?0:we,ve=Ur(we+Rs(Ce,me?.front??1)-Be),Te=Ur(O-v.a);x={time:0,duration:ne||f?0:(V&&$===L?.48:.6)+Math.max(Math.abs(ve)*.36,Math.abs(Te)*.23),move:ue=>{pe(Nt.lerp(Ie.fov,Le,ue));let De=Be+ve*ue,Xe=J(De,Nt.lerp(ye,xe,ue));v.x=Xe*Yt(De),v.z=-Xe*sn(De),v.y=Nt.lerp(Ie.y,ae?2.04:me?me.eye:1.68,ue),v.a=Ie.a+Te*ue,v.pitch=Nt.lerp(Ie.pitch,ae?-.216:me?0:be?.151:-.035,ue)},end:()=>{D=L===-1}};let Ie={...v},ye=qt(v.x,v.z)}Bi=F,Ee();function Z(){!location.hash&&E!==-1&&F(-1,null,!0),location.hash==="#mochilas"&&F(0,null,!0),location.hash==="#audio"&&F(1,null,!0),location.hash==="#destacado"&&F(-3,null,!0),location.hash==="#perifericos"&&F(2,null,!0),location.hash==="#memorias"&&F(3,null,!0),location.hash==="#cables"&&F(4,null,!0),location.hash==="#accesorios"&&F(5,null,!0),location.hash==="#plaza"&&F(-2,null,!0)}Z();let fe=ka.find(L=>L.id===new URLSearchParams(location.search).get("producto"));fe&&F(fe.group,fe,!0),addEventListener("hashchange",Z),addEventListener("resize",Ee);let re=(L,V,ne)=>new U(L,V,ne);function Ae(L,V,ne){let $=document.createElement("button");return $.className=V,$.title=L,$.setAttribute("aria-label",L),$.innerHTML=V==="floor"?lt("up"):"+",t.append($),$.onclick=ne,$}let C=u.map(L=>Ae("Ir a "+Hn[L.idx],"spot",()=>Bi(L.idx))),se=[-1,1].map(L=>({v:re(2.22,.01,1.39),s:L,b:Ae("Avanzar por la "+(L<0?"izquierda":"derecha"),"floor",()=>_e(2.82*L,.18))}));se[0].v.x*=-1;let oe=new U;function j(L,V,ne=!0,$=24){oe.copy(V).project(o);let be=(oe.x+1)*S/2,we=(1-oe.y)*b/2,ae=ne&&oe.z<1&&oe.z>0&&be>$&&be<S-$&&we>65&&we<b-91;L.hidden=!ae,ae&&(L.style.left=be+"px",L.style.top=we+"px")}function le(){let L=D&&!x,V=qt(v.x,v.z),ne=He("hint").querySelector("span"),$=E===-3;ne.dataset.hero!==String($)&&(ne.dataset.hero=String($),ne.textContent=$?"Arrastr\xE1 el auricular para girarlo \xB7 Toc\xE1 para ver la ficha":"Arrastr\xE1 para mirar \xB7 Toc\xE1 el piso para avanzar");let we=D&&(o.aspect<.72||o.aspect<1.08&&b>620)?o.aspect<.72?-.82:-1.13:.955;j(e,re(0,we,0),!x&&E<0&&V>2.7,100);let ae=S<660,me=S/b;for(let Ce of u){let Le=C[Ce.idx],xe=Ce.point.clone();xe.y=.495,j(Le,xe,L&&(!ae||Ce.idx===2||Ce.idx===3))}for(let{b:Ce,s:Le,v:xe}of se)xe.x=Le*(ae?1.49:2.63),xe.z=ae?.99:1.25,j(Ce,xe,L&&me>.6)}e.onclick=()=>Is.openItem(p);function ge(L,V){let ne=qt(L,V)||.001,$=J(Rs(L,-V),Cn(ne,ce,X))/ne;v.x=L*$,v.z=V*$,R=!0}function _e(L,V){let ne=qt(L,V);if(ne<1.3){Bi(-1);return}let $=Rs(L,-V),be=Cn(ne,ce+.1,X),we={...v},ae=qt(v.x,v.z),me=Rs(v.x,-v.z),Ce=Ur($-me);Fe(-1);let Le=Math.abs(Ce)<Dr*.5&&Math.min(be,ae)*sn(Ce/2)>ce;x={time:0,duration:f?0:Cn(.32+qt(L-v.x,V-v.z)*.105,.4,1.65),move:xe=>{let Be=Nt.lerp(ae,be,xe);Le?ge(Nt.lerp(we.x,be*Yt($),xe),Nt.lerp(we.z,-be*sn($),xe)):ge(Be*Yt(me+xe*Ce),-Be*sn(me+xe*Ce)),v.pitch=we.pitch*(1-xe)-.04*xe}}}let de=new Bt(new U(0,1,0),0);function Oe(L,V){l.set(2*L/S-1,1-2*V/b),a.setFromCamera(l,o);let ne=a.intersectObjects(c,!1)[0],$=a.ray.intersectPlane(de,new U);if(ne&&!ne.object.userData.featured)for(let be of[-1,1]){let we=new ti(re(be*3.06,1.17,-4.48),Ss?be<0?1.03:.85:.48),ae=a.ray.intersectSphere(we,new U);if(ae&&ae.distanceTo(o.position)<ne.distance)return}if(ne&&(!$||ne.distance<$.distanceTo(o.position)))return ne.object.userData;if($&&qt($.x,$.z)<=6.3)return{floor:$}}function ke(L,V){let ne=Oe(L,V);ne&&(ne.featured||ne.product?(x=null,Is.openItem(ne.product||ne.featured)):ne.zone?Bi(ne.zone.idx):ne.floor&&_e(ne.floor.x,ne.floor.z))}function A(L){let V=Oe(L.clientX,L.clientY),ne=V?.product||V?.featured;if(i.style.cursor=V?"pointer":"grab",n.hidden=!!x||ne===T||!ne&&!V?.zone,n.hidden){P=null;return}if(P!==V){P=V;let be=!!V.product&&S>=580&&qt(v.x-V.point.x,v.z-V.point.z)<4.5;n.classList.toggle("photo",be);let we=ne?Gn(ne.name)+"<b>"+gn(ne)+"</b>"+Cr(ne):"Ir a "+Hn[V.zone.idx];n.innerHTML=be?Ra(ne)+"<div>"+we+"</div>":we}let $=n.classList.contains("photo")?48:16;n.style.left=Cn(L.clientX+$+n.offsetWidth<S-8?L.clientX+$:L.clientX-$-n.offsetWidth,8,S-n.offsetWidth-8)+"px",n.style.top=Cn(L.clientY-n.offsetHeight-14,8,b-n.offsetHeight-8)+"px"}i.onpointerdown=L=>{L.button!==0||I||(i.setPointerCapture(L.pointerId),I={id:L.pointerId,x:L.clientX,y:L.clientY,a:v.a,pitch:v.pitch,spin:Oe(L.clientX,L.clientY)?.featured,angle:G},n.hidden=!0)},i.onmousemove=L=>{!I&&!L.sourceCapabilities?.firesTouchEvents&&A(L)},i.onpointermove=L=>{if(!I||I.id!==L.pointerId)return;let V=L.clientX-I.x,ne=L.clientY-I.y;!I.moved&&qt(V,ne)<5||(I.moved||(x=null,I.spin||Fe(-1),I.moved=!0,i.style.cursor="grabbing"),I.spin?(G=I.angle+V*.013,B=performance.now()+2800):(v.a=I.a-V*2.18/Math.min(1040,S),v.pitch=Cn(I.pitch+ne*1.38/b,-.71,.61)),R=!0)},i.onpointerup=L=>{if(I?.id!==L.pointerId)return;let V=!I.moved;I=null,i.style.cursor="grab",V&&ke(L.clientX,L.clientY)},i.onpointercancel=()=>I=null,i.onpointerleave=()=>n.hidden=!0,i.addEventListener("wheel",L=>{if(L.preventDefault(),L.ctrlKey||!L.deltaY||x&&E>=0)return;if(T&&L.deltaY>0){Bi(E);return}let V=Oe(L.clientX,L.clientY),ne=V?.product;if(ne&&L.deltaY<0&&(E>=0||qt(v.x-V.point.x,v.z-V.point.z)<4.5)){ne!==T&&Bi(ne.group,ne);return}if(T)return;x=null,Fe(-1);let $=Cn(-L.deltaY*.006,-.65,.65);ge(v.x+Yt(v.a)*$,v.z-sn(v.a)*$)},{passive:!1});let M=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];addEventListener("keydown",L=>{if(!(!M.includes(L.code)||document.querySelector("dialog[open]")||L.ctrlKey||L.metaKey||L.altKey)&&(L.preventDefault(),!L.repeat))if(x=null,Fe(-1),m.add(L.code),L.code==="ArrowLeft"||L.code==="ArrowRight")v.a+=L.code==="ArrowLeft"?-.06:.06;else{let V=H("ArrowUp","KeyW")-H("ArrowDown","KeyS"),ne=H("KeyD")-H("KeyA");ge(v.x+.1*(V*Yt(v.a)+ne*sn(v.a)),v.z+.1*(-V*sn(v.a)+ne*Yt(v.a)))}}),addEventListener("keyup",L=>m.delete(L.code)),addEventListener("blur",()=>{I=null,m.clear()});let H=(...L)=>Number(L.some(V=>m.has(V)));function ee(L){requestAnimationFrame(ee);let V=Math.min(.09,(L-K)/1e3);if(K=L,document.querySelector("dialog[open]")){m.clear(),n.hidden=!0;return}if(x){x.time+=V;let ae=x.duration?Math.min(1,x.time/x.duration):1;x.move(ae*ae*(3-2*ae)),R=!0,ae>=1&&(x.end?.(),x=null)}if(m.size){v.a+=V*1.62*(H("ArrowRight")-H("ArrowLeft"));let ae=H("ArrowUp","KeyW")-H("ArrowDown","KeyS"),me=H("KeyD")-H("KeyA"),Ce=V*2.62/Math.max(1,qt(ae,me));ge(v.x+(Yt(v.a)*ae+sn(v.a)*me)*Ce,v.z+(-sn(v.a)*ae+Yt(v.a)*me)*Ce)}let ne=y?he():Q();E===-1&&!x&&!D&&Math.abs(v.fov-ne)>.05&&(pe(Nt.lerp(v.fov,ne,Math.min(1,V*6))),R=!0),E===-1&&!x&&!D&&Math.abs(v.y-1.68)>.001&&(v.y=Nt.lerp(v.y,1.68,Math.min(1,V*7)),R=!0),R&&(o.position.set(v.x,v.y,v.z),o.rotation.set(v.pitch,-v.a,0,"YXZ"),o.updateMatrixWorld(),le());let $=-(v.x*Yt(v.a)-v.z*sn(v.a))/qt(v.x,v.z),be=!f&&!I?.spin&&L>B&&$>.16&&L-W>=32,we=!f&&E<0&&Math.abs(Ur(v.a))<1.23&&L-W>=40;if(!(!R&&!be&&!we)){if(f||(d.value=L*.001),we&&!be&&(W=L),be){let ae=Math.min(.065,(L-W)/1e3);N+=ae*.43,G+=Ur(.65+.33*Yt(N)-G)*ae*3.8,W=L}h.rotation.y=G,h.position.y=1.64+.009*Yt(N*2),r.render(s,o),R=!1,z++===0&&(He("loading").hidden=!0)}}requestAnimationFrame(ee)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
