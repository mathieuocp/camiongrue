(()=>{var kl="170";var Fu=0,Tc=1,Ou=2;var Dh=1,Nl=2,Jn=3,gi=0,Xt=1,An=2,pi=0,ps=1,Ac=2,Cc=3,Rc=4,Bu=5,zi=100,Hu=101,Vu=102,$u=103,Gu=104,qu=200,Wu=201,Xu=202,Yu=203,bo=204,Mo=205,Zu=206,Ju=207,ju=208,Ku=209,Qu=210,ed=211,td=212,nd=213,id=214,So=0,wo=1,Eo=2,xs=3,To=4,Ao=5,Co=6,Ro=7,zh=0,sd=1,rd=2,mi=0,ad=1,od=2,ld=3,Fl=4,cd=5,hd=6,ud=7;var Uh=300,ys=301,_s=302,Lo=303,Po=304,pa=306,Io=1e3,Ni=1001,Do=1002,Rn=1003,dd=1004;var _r=1005;var Un=1006,Ga=1007;var Fi=1008;var ti=1009,kh=1010,Nh=1011,nr=1012,Ol=1013,Oi=1014,Kn=1015,cr=1016,Bl=1017,Hl=1018,bs=1020,Fh=35902,Oh=1021,Bh=1022,Cn=1023,Hh=1024,Vh=1025,ms=1026,Ms=1027,$h=1028,Vl=1029,Gh=1030,$l=1031;var Gl=1033,Vr=33776,$r=33777,Gr=33778,qr=33779,zo=35840,Uo=35841,ko=35842,No=35843,Fo=36196,Oo=37492,Bo=37496,Ho=37808,Vo=37809,$o=37810,Go=37811,qo=37812,Wo=37813,Xo=37814,Yo=37815,Zo=37816,Jo=37817,jo=37818,Ko=37819,Qo=37820,el=37821,Wr=36492,tl=36494,nl=36495,qh=36283,il=36284,sl=36285,rl=36286;var Xr=2300,al=2301,qa=2302,Lc=2400,Pc=2401,Ic=2402;var fd=3200,pd=3201;var Wh=0,md=1,fi="",Pt="srgb",Cs="srgb-linear",ma="linear",ft="srgb";var Ki=7680;var Dc=519,gd=512,vd=513,xd=514,Xh=515,yd=516,_d=517,bd=518,Md=519,zc=35044;var Uc="300 es",Qn=2e3,Yr=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Qs=Math.PI/180,ir=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function ql(i,e){return(i%e+e)%e}function Sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wd(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function Ed(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function Td(i,e=1){return e-Math.abs(ql(i,e*2)-e)}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ld(i,e){return i+Math.random()*(e-i)}function Pd(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(kc=i);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dd(i){return i*Qs}function zd(i){return i*ir}function Ud(i){return(i&i-1)===0&&i!==0}function kd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ds(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ga={DEG2RAD:Qs,RAD2DEG:ir,generateUUID:Rs,clamp:Kt,euclideanModulo:ql,mapLinear:Sd,inverseLerp:wd,lerp:er,damp:Ed,pingpong:Td,smoothstep:Ad,smootherstep:Cd,randInt:Rd,randFloat:Ld,randFloatSpread:Pd,seededRandom:Id,degToRad:Dd,radToDeg:zd,isPowerOfTwo:Ud,ceilPowerOfTwo:kd,floorPowerOfTwo:Nd,setQuaternionFromProperEuler:Fd,normalize:Jt,denormalize:ds},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],w=s[1],S=s[4],x=s[7],L=s[2],T=s[5],A=s[8];return r[0]=a*v+o*w+l*L,r[3]=a*m+o*S+l*T,r[6]=a*f+o*x+l*A,r[1]=c*v+h*w+u*L,r[4]=c*m+h*S+u*T,r[7]=c*f+h*x+u*A,r[2]=d*v+p*w+g*L,r[5]=d*m+p*S+g*T,r[8]=d*f+p*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new $e;function Yh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=Zr("canvas");return i.style.display="block",i}var Nc={};function js(i){i in Nc||(Nc[i]=!0,console.warn(i))}function Bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fc=[.64,.33,.3,.6,.15,.06],Oc=[.2126,.7152,.0722],Bc=[.3127,.329],Hc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Cs]:{primaries:Fc,whitePoint:Bc,transfer:ma,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:Oc,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Fc,whitePoint:Bc,transfer:ft,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:Oc,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var Qi,ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=Zr("canvas")),Qi.width=e.width,Qi.height=e.height;let n=Qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,dn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Un,a=Fi,o=Cn,l=ti,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Rs(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Uh;dn.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(p+1)/2,L=(f+1)/2,T=(h+d)/4,A=(u+v)/4,D=(g+m)/4;return S>x&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):x>L?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let L=Math.sqrt(S),T=Math.atan2(L,f*w);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}let x=o*w;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new R,$c=new xi,Ht=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Mr.subVectors(this.max,Ws),es.subVectors(e.a,Ws),ts.subVectors(e.b,Ws),ns.subVectors(e.c,Ws),oi.subVectors(ts,es),li.subVectors(ns,ts),Ai.subVectors(es,ns);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,li.z,0,-li.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ai.y,Ai.x,0];return!Za(t,es,ts,ns,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,es,ts,ns,Mr))?!1:(Sr.crossVectors(oi,li),t=[Sr.x,Sr.y,Sr.z],Za(t,es,ts,ns,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new R,new R,new R,new R,new R,new R,new R,new R],wn=new R,br=new Ht,es=new R,ts=new R,ns=new R,oi=new R,li=new R,Ai=new R,Ws=new R,Mr=new R,Sr=new R,Ci=new R;function Za(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qd=new Ht,Xs=new R,Ja=new R,sr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Ja)),this.expandByPoint(Xs.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new R,ja=new R,wr=new R,ci=new R,Ka=new R,Er=new R,Qa=new R,Kr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ja.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(ja);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=ci.dot(this.direction),l=-ci.dot(wr),c=ci.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ja).addScaledVector(wr,d),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){Ka.subVectors(t,e),Er.subVectors(n,e),Qa.crossVectors(Ka,Er);let a=this.direction.dot(Qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,e);let l=o*this.direction.dot(Er.crossVectors(ci,Er));if(l<0)return null;let c=o*this.direction.dot(Ka.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(Qa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),hi.crossVectors(n,hn),hi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),hi.crossVectors(n,hn)),hi.normalize(),Tr.crossVectors(hn,hi),s[0]=hi.x,s[4]=Tr.x,s[8]=hn.x,s[1]=hi.y,s[5]=Tr.y,s[9]=hn.y,s[2]=hi.z,s[6]=Tr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],w=n[3],S=n[7],x=n[11],L=n[15],T=s[0],A=s[4],D=s[8],M=s[12],_=s[1],C=s[5],P=s[9],I=s[13],O=s[2],q=s[6],B=s[10],K=s[14],V=s[3],re=s[7],me=s[11],Ee=s[15];return r[0]=a*T+o*_+l*O+c*V,r[4]=a*A+o*C+l*q+c*re,r[8]=a*D+o*P+l*B+c*me,r[12]=a*M+o*I+l*K+c*Ee,r[1]=h*T+u*_+d*O+p*V,r[5]=h*A+u*C+d*q+p*re,r[9]=h*D+u*P+d*B+p*me,r[13]=h*M+u*I+d*K+p*Ee,r[2]=g*T+v*_+m*O+f*V,r[6]=g*A+v*C+m*q+f*re,r[10]=g*D+v*P+m*B+f*me,r[14]=g*M+v*I+m*K+f*Ee,r[3]=w*T+S*_+x*O+L*V,r[7]=w*A+S*C+x*q+L*re,r[11]=w*D+S*P+x*B+L*me,r[15]=w*M+S*I+x*K+L*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],w=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,L=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=t*w+n*S+s*x+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=w*A,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*A,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*A,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=x*A,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*f-t*u*f)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=L*A,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,w=l*c,S=l*h,x=l*u,L=n.x,T=n.y,A=n.z;return s[0]=(1-(v+f))*L,s[1]=(p+x)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(d+f))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(m-w)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Qn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,v;if(o===Qn)g=(a+r)*u,v=-2*u;else if(o===Yr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new R,En=new Tt,Wd=new R(0,0,0),Xd=new R(1,1,1),hi=new R,Tr=new R,hn=new R,Gc=new Tt,qc=new xi,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yd=0,Wc=new R,ss=new xi,Xn=new Tt,Ar=new R,Ys=new R,Zd=new R,Jd=new xi,Xc=new R(1,0,0),Yc=new R(0,1,0),Zc=new R(0,0,1),Jc={type:"added"},jd={type:"removed"},rs={type:"childadded",child:null},eo={type:"childremoved",child:null},Qt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new kn,n=new xi,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new $e}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Xc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Wc.copy(e).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ys,Ar,this.up):Xn.lookAt(Ar,Ys,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Xn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new R(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new R,Yn=new R,to=new R,Zn=new R,as=new R,os=new R,jc=new R,no=new R,io=new R,so=new R,ro=new pt,ao=new pt,oo=new pt,Ui=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Yn.subVectors(n,t),to.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(to),c=Yn.dot(Yn),h=Yn.dot(to),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,n),oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),no.subVectors(e,n);let l=as.dot(no),c=os.dot(no);if(l<=0&&c<=0)return t.copy(n);io.subVectors(e,s);let h=as.dot(io),u=os.dot(io);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);so.subVectors(e,r);let p=as.dot(so),g=os.dot(so);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(os,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return jc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(jc,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ql(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lo(a,r,e+1/3),this.g=lo(a,r,e),this.b=lo(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return nt.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Kt(Wt.r*255,0,255))*65536+Math.round(Kt(Wt.g*255,0,255))*256+Math.round(Kt(Wt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Pt){nt.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Cr);let n=er(ui.h,Cr.h,t),s=er(ui.s,Cr.s,t),r=er(ui.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Xe;Xe.NAMES=Zh;var Kd=0,Bi=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Rs(),this.name="",this.blending=ps,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=Mo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new R,Rr=new ze,xn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ds(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var Qr=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qd=0,vn=new Tt,co=new Qt,ls=new R,un=new Ht,Zs=new Ht,Ot=new R,Nn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?ea:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(un.min,Zs.min),un.expandByPoint(Ot),Ot.addVectors(un.max,Zs.max),un.expandByPoint(Ot)):(un.expandByPoint(Zs.min),un.expandByPoint(Zs.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),Ot.add(ls)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;let c=new R,h=new R,u=new R,d=new ze,p=new ze,g=new ze,v=new R,m=new R;function f(D,M,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[D].add(v),o[M].add(v),o[_].add(v),l[D].add(m),l[M].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,M=w.length;D<M;++D){let _=w[D],C=_.start,P=_.count;for(let I=C,O=C+P;I<O;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new R,x=new R,L=new R,T=new R;function A(D){L.fromBufferAttribute(s,D),T.copy(L);let M=o[D];S.copy(M),S.sub(L.multiplyScalar(L.dot(M))).normalize(),x.crossVectors(T,M);let C=x.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,C)}for(let D=0,M=w.length;D<M;++D){let _=w[D],C=_.start,P=_.count;for(let I=C,O=C+P;I<O;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new xn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new Tt,Ri=new Kr,Lr=new sr,Qc=new R,Pr=new R,Ir=new R,Dr=new R,ho=new R,zr=new R,eh=new R,Ur=new R,ke=class extends Qt{constructor(e=new Nn,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ho.fromBufferAttribute(u,e),a?zr.addScaledVector(ho,h):zr.addScaledVector(ho.sub(t),h))}t.add(zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Lr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Lr,Qc)===null||Ri.origin.distanceToSquared(Qc)>(e.far-e.near)**2))&&(Kc.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,L=S;x<L;x+=3){let T=o.getX(x),A=o.getX(x+1),D=o.getX(x+2);s=kr(this,f,e,n,c,h,u,T,A,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=kr(this,a,e,n,c,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,L=S;x<L;x+=3){let T=x,A=x+1,D=x+2;s=kr(this,f,e,n,c,h,u,T,A,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=m,S=m+1,x=m+2;s=kr(this,a,e,n,c,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ef(i,e,t,n,s,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Dr);let h=ef(i,e,t,n,Pr,Ir,Dr,eh);if(h){let u=new R;Ui.getBarycoord(eh,Pr,Ir,Dr,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,l,c,u,new ze)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,l,c,u,new ze)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Ui.getNormal(Pr,Ir,Dr,d.normal),h.face=d,h.barycoord=u}return h}var Ln=class i extends Nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,m,f,w,S,x,L,T,A,D,M){let _=x/A,C=L/D,P=x/2,I=L/2,O=T/2,q=A+1,B=D+1,K=0,V=0,re=new R;for(let me=0;me<B;me++){let Ee=me*C-I;for(let Oe=0;Oe<q;Oe++){let at=Oe*_-P;re[v]=at*w,re[m]=Ee*S,re[f]=O,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[f]=T>0?1:-1,h.push(re.x,re.y,re.z),u.push(Oe/A),u.push(1-me/D),K+=1}}for(let me=0;me<D;me++)for(let Ee=0;Ee<A;Ee++){let Oe=d+Ee+q*me,at=d+Ee+q*(me+1),X=d+(Ee+1)+q*(me+1),ne=d+(Ee+1)+q*me;l.push(Oe,at,ne),l.push(at,X,ne),V+=6}o.addGroup(p,V,M),p+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function tf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var nf={clone:Ss,merge:jt},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ta=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new R,th=new ze,nh=new ze,It=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=-90,hs=1,hl=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new It(cs,hs,e,t);r.layers=this.layers,this.add(r);let a=new It(cs,hs,e,t);a.layers=this.layers,this.add(a);let o=new It(cs,hs,e,t);o.layers=this.layers,this.add(o);let l=new It(cs,hs,e,t);l.layers=this.layers,this.add(l);let c=new It(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},na=class extends dn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:pi});r.uniforms.tEquirect.value=t;let a=new ke(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Un),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uo=new R,af=new R,of=new $e,jn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uo.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||of.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new sr,Nr=new R,ar=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],w=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-p,x-f).normalize(),n[1].setComponents(l+r,d+c,m+p,x+f).normalize(),n[2].setComponents(l+a,d+h,m+g,x+w).normalize(),n[3].setComponents(l-a,d-h,m-g,x-w).normalize(),n[4].setComponents(l-o,d-u,m-v,x-S).normalize(),t===Qn)n[5].setComponents(l+o,d+u,m+v,x+S).normalize();else if(t===Yr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var en=class i extends Nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-w,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let S=w+c*f,x=w+c*(f+1),L=w+1+c*(f+1),T=w+1+c*f;p.push(S,x,T),p.push(x,L,T)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,op=`struct PhysicalMaterial {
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Um=`#define TOON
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
}`,km=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:cf,alphahash_pars_fragment:hf,alphamap_fragment:uf,alphamap_pars_fragment:df,alphatest_fragment:ff,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:vf,batching_vertex:xf,begin_vertex:yf,beginnormal_vertex:_f,bsdfs:bf,iridescence_fragment:Mf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:Af,color_fragment:Cf,color_pars_fragment:Rf,color_pars_vertex:Lf,color_vertex:Pf,common:If,cube_uv_reflection_fragment:Df,defaultnormal_vertex:zf,displacementmap_pars_vertex:Uf,displacementmap_vertex:kf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:Hf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:$f,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:tp,envmap_vertex:qf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:Yf,fog_pars_fragment:Zf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:jf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Qf,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:op,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:vp,map_particle_pars_fragment:xp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:_p,morphinstance_vertex:bp,morphcolor_vertex:Mp,morphnormal_vertex:Sp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ep,normal_fragment_begin:Tp,normal_fragment_maps:Ap,normal_pars_fragment:Cp,normal_pars_vertex:Rp,normal_vertex:Lp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Up,opaque_fragment:kp,packing:Np,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:Hp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:qp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:Yp,skinning_pars_vertex:Zp,skinning_vertex:Jp,skinnormal_vertex:jp,specularmap_fragment:Kp,specularmap_pars_fragment:Qp,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:am,worldpos_vertex:om,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:dm,cube_frag:fm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:vm,equirect_vert:xm,equirect_frag:ym,linedashed_vert:_m,linedashed_frag:bm,meshbasic_vert:Mm,meshbasic_frag:Sm,meshlambert_vert:wm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Cm,meshnormal_frag:Rm,meshphong_vert:Lm,meshphong_frag:Pm,meshphysical_vert:Im,meshphysical_frag:Dm,meshtoon_vert:zm,meshtoon_frag:Um,points_vert:km,points_frag:Nm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:Hm},ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},zn={basic:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:jt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:jt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:jt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:jt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:jt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:jt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:jt([ce.common,ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:jt([ce.lights,ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};zn.physical={uniforms:jt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Fr={r:0,b:0,g:0},Pi=new kn,Vm=new Tt;function $m(i,e,t,n,s,r,a){let o=new Xe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function v(w){let S=!1,x=g(w);x===null?f(o,l):x&&x.isColor&&(f(x,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let x=g(S);x&&(x.isCubeTexture||x.mapping===pa)?(h===void 0&&(h=new ke(new Ln(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ss(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(S.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(Pi)),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ke(new en(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ss(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,S){w.getRGB(Fr,Jh(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:v,addToRenderList:m}}function Gm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,C,P,I,O){let q=!1,B=u(I,P,C);r!==B&&(r=B,c(r.object)),q=p(_,I,P,O),q&&g(_,I,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(_,C,P,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,P){let I=P.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let q=O[C.id];q===void 0&&(q={},O[C.id]=q);let B=q[I];return B===void 0&&(B=d(l()),q[I]=B),B}function d(_){let C=[],P=[],I=[];for(let O=0;O<t;O++)C[O]=0,P[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:I,object:_,attributes:{},index:null}}function p(_,C,P,I){let O=r.attributes,q=C.attributes,B=0,K=P.getAttributes();for(let V in K)if(K[V].location>=0){let me=O[V],Ee=q[V];if(Ee===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Ee=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Ee=_.instanceColor)),me===void 0||me.attribute!==Ee||Ee&&me.data!==Ee.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(_,C,P,I){let O={},q=C.attributes,B=0,K=P.getAttributes();for(let V in K)if(K[V].location>=0){let me=q[V];me===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(me=_.instanceColor));let Ee={};Ee.attribute=me,me&&me.data&&(Ee.data=me.data),O[V]=Ee,B++}r.attributes=O,r.attributesNum=B,r.index=I}function v(){let _=r.newAttributes;for(let C=0,P=_.length;C<P;C++)_[C]=0}function m(_){f(_,0)}function f(_,C){let P=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;P[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),O[_]!==C&&(i.vertexAttribDivisor(_,C),O[_]=C)}function w(){let _=r.newAttributes,C=r.enabledAttributes;for(let P=0,I=C.length;P<I;P++)C[P]!==_[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function S(_,C,P,I,O,q,B){B===!0?i.vertexAttribIPointer(_,C,P,O,q):i.vertexAttribPointer(_,C,P,I,O,q)}function x(_,C,P,I){v();let O=I.attributes,q=P.getAttributes(),B=C.defaultAttributeValues;for(let K in q){let V=q[K];if(V.location>=0){let re=O[K];if(re===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),re!==void 0){let me=re.normalized,Ee=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;let at=Oe.buffer,X=Oe.type,ne=Oe.bytesPerElement,_e=X===i.INT||X===i.UNSIGNED_INT||re.gpuType===Ol;if(re.isInterleavedBufferAttribute){let le=re.data,Ce=le.stride,De=re.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<V.locationSize;Be++)f(V.location+Be,le.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Be=0;Be<V.locationSize;Be++)S(V.location+Be,Ee/V.locationSize,X,me,Ce*ne,(De+Ee/V.locationSize*Be)*ne,_e)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)f(V.location+le,re.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,at);for(let le=0;le<V.locationSize;le++)S(V.location+le,Ee/V.locationSize,X,me,Ee*ne,Ee/V.locationSize*le*ne,_e)}}else if(B!==void 0){let me=B[K];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(V.location,me);break;case 3:i.vertexAttrib3fv(V.location,me);break;case 4:i.vertexAttrib4fv(V.location,me);break;default:i.vertexAttrib1fv(V.location,me)}}}}w()}function L(){D();for(let _ in n){let C=n[_];for(let P in C){let I=C[P];for(let O in I)h(I[O].object),delete I[O];delete C[P]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let P in C){let I=C[P];for(let O in I)h(I[O].object),delete I[O];delete C[P]}delete n[_.id]}function A(_){for(let C in n){let P=n[C];if(P[_.id]===void 0)continue;let I=P[_.id];for(let O in I)h(I[O].object),delete I[O];delete P[_.id]}}function D(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function qm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let D=A===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ti&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Kn&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:L,maxSamples:T}}function Xm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,x=f.clippingState||null;l.value=x,x=h(g,d,S,p);for(let L=0;L!==S;++L)x[L]=t[L];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,x=p;S!==v;++S,x+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ym(i){let e=new WeakMap;function t(a,o){return o===Lo?a.mapping=ys:o===Po&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lo||o===Po)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ul(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ia=class extends ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fs=4,ih=[.125,.215,.35,.446,.526,.582],ki=20,fo=new ia,sh=new Xe,po=null,mo=0,go=0,vo=!1,Di=(1+Math.sqrt(5))/2,us=1/Di,rh=[new R(-Di,us,0),new R(Di,us,0),new R(-us,0,Di),new R(us,0,Di),new R(0,Di,-us),new R(0,Di,us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=vo,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:cr,format:Cn,colorSpace:Cs,depthBuffer:!1},s=ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=Jm(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,n,s){let o=new It(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sh),h.toneMapping=mi,h.autoClear=!1;let p=new fn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new ke(new Ln,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(sh),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let S=this._cubeSize;Or(s,w*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rh[(s-r-1)%rh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let f=[],w=0;for(let A=0;A<ki;++A){let D=A/v,M=Math.exp(-D*D/2);f.push(M),A===0?w+=M:A<m&&(w+=2*M)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let x=this._sizeLods[s],L=3*x*(s>S-fs?s-S+fs:0),T=4*(this._cubeSize-x);Or(t,L,T,3*x,2*x),l.setRenderTarget(t),l.render(u,fo)}};function Zm(i){let e=[],t=[],n=[],s=i,r=i-fs+1+ih.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-fs?l=ih[a-i+fs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),S=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,D=T>2?0:-1,M=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];w.set(M,v*g*T),S.set(d,m*g*T);let _=[T,T,T,T,T,T];x.set(_,f*g*T)}let L=new Nn;L.setAttribute("position",new xn(w,v)),L.setAttribute("uv",new xn(S,m)),L.setAttribute("faceIndex",new xn(x,f)),e.push(L),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ah(i,e,t){let n=new ni(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jm(i,e,t){let n=new Float32Array(ki),s=new R(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function oh(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function lh(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function jm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Lo||l===Po,h=l===ys||l===_s;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ws(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ws(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let S=0,x=w.length;S<x;S+=3){let L=w[S+0],T=w[S+1],A=w[S+2];d.push(L,T,T,A,A,L)}}else if(g!==void 0){let w=g.array;v=g.version;for(let S=0,x=w.length/3-1;S<x;S+=3){let L=S+0,T=S+1,A=S+2;d.push(L,T,T,A,A,L)}}else return;let m=new(Yh(d)?ea:Qr)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function eg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=o.attributes.position.count*S,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*L*4*u),A=new jr(T,x,L,u);A.type=Kn,A.needsUpdate=!0;let D=S*4;for(let _=0;_<u;_++){let C=m[_],P=f[_],I=w[_],O=x*L*4*_;for(let q=0;q<C.count;q++){let B=q*D;p===!0&&(s.fromBufferAttribute(C,q),T[O+B+0]=s.x,T[O+B+1]=s.y,T[O+B+2]=s.z,T[O+B+3]=0),g===!0&&(s.fromBufferAttribute(P,q),T[O+B+4]=s.x,T[O+B+5]=s.y,T[O+B+6]=s.z,T[O+B+7]=0),v===!0&&(s.fromBufferAttribute(I,q),T[O+B+8]=s.x,T[O+B+9]=s.y,T[O+B+10]=s.z,T[O+B+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ze(x,L)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ig(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var sa=class extends dn{constructor(e,t,n,s,r,a,o,l,c,h=ms){if(h!==ms&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Oi),n===void 0&&h===Ms&&(n=bs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new dn,ch=new sa(1,1),Qh=new jr,eu=new cl,tu=new na,hh=[],uh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Dt(t,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),zt(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Dt(t,n))return;fh.set(n),i.uniformMatrix3fv(this.addr,!1,fh),zt(t,n)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Dt(t,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),zt(t,n)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ch.compareFunction=Xh,r=ch):r=Kh,t.setTexture2D(e||r,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||eu,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||tu,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qh,s)}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}}function wg(i,e){i.uniform1fv(this.addr,e)}function Eg(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Tg(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Cg(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rg(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Dg(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Ng(i,e){i.uniform3uiv(this.addr,e)}function Fg(i,e){i.uniform4uiv(this.addr,e)}function Og(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function Bg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||eu,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||tu,r[a])}function Vg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qh,r[a])}function $g(i){switch(i){case 5126:return wg;case 35664:return Eg;case 35665:return Tg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Lg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Dg;case 35669:case 35673:return zg;case 5125:return Ug;case 36294:return kg;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}var dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xo=/(\w+)(\])?(\[|\.)?/g;function mh(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,s=n.length;for(xo.lastIndex=0;;){let r=xo.exec(n),a=xo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mh(t,c===void 0?new dl(o,i,e):new fl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pl(o),mh(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Gg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=37297,Wg=0;function Xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vh=new $e;function Yg(i){nt._getMatrix(vh,nt.workingColorSpace,i);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(e),a)}else return s}function Zg(i,e){let t=Yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jg(i,e){let t;switch(e){case ad:t="Linear";break;case od:t="Reinhard";break;case ld:t="Cineon";break;case Fl:t="ACESFilmic";break;case hd:t="AgX";break;case ud:t="Neutral";break;case cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Br=new R;function jg(){nt.getLuminanceCoefficients(Br);let i=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ks(i){return i!==""}function yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(t0,i0)}var n0=new Map;function i0(i,e){let t=We[e];if(t===void 0){let n=n0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(s0,r0)}function r0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function a0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case _s:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:e="ENVMAP_MODE_REFRACTION";break}return e}function c0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case sd:e="ENVMAP_BLENDING_MIX";break;case rd:e="ENVMAP_BLENDING_ADD";break}return e}function h0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function u0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a0(t),c=o0(t),h=l0(t),u=c0(t),d=h0(t),p=Kg(t),g=Qg(r),v=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),f.length>0&&(f+=`
`)):(m=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),f=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?We.tonemapping_pars_fragment:"",t.toneMapping!==mi?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Zg("linearToOutputTexel",t.outputColorSpace),jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=ml(a),a=yh(a,t),a=_h(a,t),o=ml(o),o=yh(o,t),o=_h(o,t),a=bh(a),o=bh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+a,x=w+f+o,L=gh(s,s.VERTEX_SHADER,S),T=gh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(L).trim(),O=s.getShaderInfoLog(T).trim(),q=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,T);else{let K=xh(s,L,"vertex"),V=xh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+K+`
`+V)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||O==="")&&(B=!1);B&&(C.diagnostics={runnable:q,programLog:P,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(L),s.deleteShader(T),D=new vs(s,v),M=e0(s,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,qg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}var d0=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vl(e),t.set(e,n)),n}},vl=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function f0(i,e,t,n,s,r,a){let o=new rr,l=new gl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,C,P,I){let O=P.fog,q=I.geometry,B=M.isMeshStandardMaterial?P.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),V=K&&K.mapping===pa?K.image.height:null,re=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=me!==void 0?me.length:0,Oe=0;q.morphAttributes.position!==void 0&&(Oe=1),q.morphAttributes.normal!==void 0&&(Oe=2),q.morphAttributes.color!==void 0&&(Oe=3);let at,X,ne,_e;if(re){let ht=zn[re];at=ht.vertexShader,X=ht.fragmentShader}else at=M.vertexShader,X=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);let le=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,vt=!!M.map,Ze=!!M.matcap,be=!!K,U=!!M.aoMap,sn=!!M.lightMap,Ye=!!M.bumpMap,Ge=!!M.normalMap,Le=!!M.displacementMap,bt=!!M.emissiveMap,Re=!!M.metalnessMap,E=!!M.roughnessMap,y=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,Te=M.transmission>0,ue=y&&!!M.anisotropyMap,ge=H&&!!M.clearcoatMap,tt=H&&!!M.clearcoatNormalMap,ie=H&&!!M.clearcoatRoughnessMap,ve=Q&&!!M.iridescenceMap,Ie=Q&&!!M.iridescenceThicknessMap,Ue=Y&&!!M.sheenColorMap,xe=Y&&!!M.sheenRoughnessMap,Ke=!!M.specularMap,qe=!!M.specularColorMap,xt=!!M.specularIntensityMap,z=Te&&!!M.transmissionMap,he=Te&&!!M.thicknessMap,W=!!M.gradientMap,j=!!M.alphaMap,pe=M.alphaTest>0,de=!!M.alphaHash,He=!!M.extensions,At=mi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(At=i.toneMapping);let Gt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:at,fragmentShader:X,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:vt,matcap:Ze,envMap:be,envMapMode:be&&K.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:sn,bumpMap:Ye,normalMap:Ge,displacementMap:d&&Le,emissiveMap:bt,normalMapObjectSpace:Ge&&M.normalMapType===md,normalMapTangentSpace:Ge&&M.normalMapType===Wh,metalnessMap:Re,roughnessMap:E,anisotropy:y,anisotropyMap:ue,clearcoat:H,clearcoatMap:ge,clearcoatNormalMap:tt,clearcoatRoughnessMap:ie,dispersion:J,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:Ie,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:Ke,specularColorMap:qe,specularIntensityMap:xt,transmission:Te,transmissionMap:z,thicknessMap:he,gradientMap:W,opaque:M.transparent===!1&&M.blending===ps&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:pe,alphaHash:de,combine:M.combine,mapUv:vt&&v(M.map.channel),aoMapUv:U&&v(M.aoMap.channel),lightMapUv:sn&&v(M.lightMap.channel),bumpMapUv:Ye&&v(M.bumpMap.channel),normalMapUv:Ge&&v(M.normalMap.channel),displacementMapUv:Le&&v(M.displacementMap.channel),emissiveMapUv:bt&&v(M.emissiveMap.channel),metalnessMapUv:Re&&v(M.metalnessMap.channel),roughnessMapUv:E&&v(M.roughnessMap.channel),anisotropyMapUv:ue&&v(M.anisotropyMap.channel),clearcoatMapUv:ge&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:tt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ke&&v(M.specularMap.channel),specularColorMapUv:qe&&v(M.specularColorMap.channel),specularIntensityMapUv:xt&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:he&&v(M.thicknessMap.channel),alphaMapUv:j&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ge||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(vt||j),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Oe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:vt&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)_.push(C),_.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(w(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function w(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=g[M.type],C;if(_){let P=zn[_];C=nf.clone(P.uniforms)}else C=M.uniforms;return C}function L(M,_){let C;for(let P=0,I=h.length;P<I;P++){let O=h[P];if(O.cacheKey===_){C=O,++C.usedTimes;break}}return C===void 0&&(C=new u0(i,_,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:D}}function p0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||m0),n.length>1&&n.sort(d||Sh),s.length>1&&s.sort(d||Sh)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function g0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Xe};break;case"SpotLight":t={position:new R,direction:new R,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y0=0;function _0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b0(i){let e=new v0,t=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Tt,a=new Tt;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,S=0,x=0,L=0,T=0,A=0;c.sort(_0);for(let M=0,_=c.length;M<_;M++){let C=c[M],P=C.color,I=C.intensity,O=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*I,u+=P.g*I,d+=P.b*I;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],I);A++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=B,p++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(P).multiplyScalar(I),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;let K=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,K.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=q,x++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(P).multiplyScalar(I),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(I),B.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==L||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=L,D.numLightProbes=A,n.version=y0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let S=c[f];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Eh(i){let e=new b0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Eh(i),e.set(s,[o])):r>=a.length?(o=new Eh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xl=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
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
}`;function E0(i,e,t){let n=new ar,s=new ze,r=new ze,a=new pt,o=new xl({depthPacking:pd}),l=new yl,c={},h=t.maxTextureSize,u={[gi]:Xt,[Xt]:gi,[An]:An},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:S0,fragmentShader:w0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nn;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let f=this.type;this.render=function(T,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(pi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=f!==Jn&&this.type===Jn,O=f===Jn&&this.type!==Jn;for(let q=0,B=T.length;q<B;q++){let K=T[q],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let re=V.getFrameExtents();if(s.multiply(re),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,V.mapSize.y=r.y)),V.map===null||I===!0||O===!0){let Ee=this.type!==Jn?{minFilter:Rn,magFilter:Rn}:{};V.map!==null&&V.map.dispose(),V.map=new ni(s.x,s.y,Ee),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let me=V.getViewportCount();for(let Ee=0;Ee<me;Ee++){let Oe=V.getViewport(Ee);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),P.viewport(a),V.updateMatrices(K,Ee),n=V.getFrustum(),x(A,D,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&w(V,D),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,C)};function w(T,A){let D=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,D,p,v,null)}function S(T,A,D,M){let _=null,C=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=D.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=_.uuid,I=A.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let q=O[I];q===void 0&&(q=_.clone(),O[I]=q,A.addEventListener("dispose",L)),_=q}if(_.visible=A.visible,_.wireframe=A.wireframe,M===Jn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=D}return _}function x(T,A,D,M,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let I=e.update(T),O=T.material;if(Array.isArray(O)){let q=I.groups;for(let B=0,K=q.length;B<K;B++){let V=q[B],re=O[V.materialIndex];if(re&&re.visible){let me=S(T,re,M,_);T.onBeforeShadow(i,T,A,D,I,me,V),i.renderBufferDirect(D,null,I,me,T,V),T.onAfterShadow(i,T,A,D,I,me,V)}}}else if(O.visible){let q=S(T,O,M,_);T.onBeforeShadow(i,T,A,D,I,q,null),i.renderBufferDirect(D,null,I,q,T,null),T.onAfterShadow(i,T,A,D,I,q,null)}}let P=T.children;for(let I=0,O=P.length;I<O;I++)x(P[I],A,D,M,_)}function L(T){T.target.removeEventListener("dispose",L);for(let D in c){let M=c[D],_=T.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var T0={[So]:wo,[Eo]:Co,[To]:Ro,[xs]:Ao,[wo]:So,[Co]:Eo,[Ro]:To,[Ao]:xs};function A0(i,e){function t(){let z=!1,he=new pt,W=null,j=new pt(0,0,0,0);return{setMask:function(pe){W!==pe&&!z&&(i.colorMask(pe,pe,pe,pe),W=pe)},setLocked:function(pe){z=pe},setClear:function(pe,de,He,At,Gt){Gt===!0&&(pe*=At,de*=At,He*=At),he.set(pe,de,He,At),j.equals(he)===!1&&(i.clearColor(pe,de,He,At),j.copy(he))},reset:function(){z=!1,W=null,j.set(-1,0,0,0)}}}function n(){let z=!1,he=!1,W=null,j=null,pe=null;return{setReversed:function(de){if(he!==de){let He=e.get("EXT_clip_control");he?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let At=pe;pe=null,this.setClear(At)}he=de},getReversed:function(){return he},setTest:function(de){de?le(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(de){W!==de&&!z&&(i.depthMask(de),W=de)},setFunc:function(de){if(he&&(de=T0[de]),j!==de){switch(de){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=de}},setLocked:function(de){z=de},setClear:function(de){pe!==de&&(he&&(de=1-de),i.clearDepth(de),pe=de)},reset:function(){z=!1,W=null,j=null,pe=null,he=!1}}}function s(){let z=!1,he=null,W=null,j=null,pe=null,de=null,He=null,At=null,Gt=null;return{setTest:function(ht){z||(ht?le(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ht){he!==ht&&!z&&(i.stencilMask(ht),he=ht)},setFunc:function(ht,Mn,$n){(W!==ht||j!==Mn||pe!==$n)&&(i.stencilFunc(ht,Mn,$n),W=ht,j=Mn,pe=$n)},setOp:function(ht,Mn,$n){(de!==ht||He!==Mn||At!==$n)&&(i.stencilOp(ht,Mn,$n),de=ht,He=Mn,At=$n)},setLocked:function(ht){z=ht},setClear:function(ht){Gt!==ht&&(i.clearStencil(ht),Gt=ht)},reset:function(){z=!1,he=null,W=null,j=null,pe=null,de=null,He=null,At=null,Gt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,S=null,x=null,L=null,T=null,A=new Xe(0,0,0),D=0,M=!1,_=null,C=null,P=null,I=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=K>=2);let re=null,me={},Ee=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),at=new pt().fromArray(Ee),X=new pt().fromArray(Oe);function ne(z,he,W,j){let pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(z,de),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<W;He++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(he+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return de}let _e={};_e[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(xs),Ye(!1),Ge(Tc),le(i.CULL_FACE),U(pi);function le(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ce(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function De(z,he){return u[z]!==he?(i.bindFramebuffer(z,he),u[z]=he,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Be(z,he){let W=p,j=!1;if(z){W=d.get(he),W===void 0&&(W=[],d.set(he,W));let pe=z.textures;if(W.length!==pe.length||W[0]!==i.COLOR_ATTACHMENT0){for(let de=0,He=pe.length;de<He;de++)W[de]=i.COLOR_ATTACHMENT0+de;W.length=pe.length,j=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,j=!0);j&&i.drawBuffers(W)}function vt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Ze={[zi]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};Ze[$u]=i.MIN,Ze[Gu]=i.MAX;let be={[qu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,he,W,j,pe,de,He,At,Gt,ht){if(z===pi){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),z!==Bu){if(z!==m||ht!==M){if((f!==zi||x!==zi)&&(i.blendEquation(i.FUNC_ADD),f=zi,x=zi),ht)switch(z){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,S=null,L=null,T=null,A.set(0,0,0),D=0,m=z,M=ht}return}pe=pe||he,de=de||W,He=He||j,(he!==f||pe!==x)&&(i.blendEquationSeparate(Ze[he],Ze[pe]),f=he,x=pe),(W!==w||j!==S||de!==L||He!==T)&&(i.blendFuncSeparate(be[W],be[j],be[de],be[He]),w=W,S=j,L=de,T=He),(At.equals(A)===!1||Gt!==D)&&(i.blendColor(At.r,At.g,At.b,Gt),A.copy(At),D=Gt),m=z,M=!1}function sn(z,he){z.side===An?Ce(i.CULL_FACE):le(i.CULL_FACE);let W=z.side===Xt;he&&(W=!W),Ye(W),z.blending===ps&&z.transparent===!1?U(pi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let j=z.stencilWrite;o.setTest(j),j&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function Ge(z){z!==Fu?(le(i.CULL_FACE),z!==C&&(z===Tc?i.cullFace(i.BACK):z===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),C=z}function Le(z){z!==P&&(B&&i.lineWidth(z),P=z)}function bt(z,he,W){z?(le(i.POLYGON_OFFSET_FILL),(I!==he||O!==W)&&(i.polygonOffset(he,W),I=he,O=W)):Ce(i.POLYGON_OFFSET_FILL)}function Re(z){z?le(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function E(z){z===void 0&&(z=i.TEXTURE0+q-1),re!==z&&(i.activeTexture(z),re=z)}function y(z,he,W){W===void 0&&(re===null?W=i.TEXTURE0+q-1:W=re);let j=me[W];j===void 0&&(j={type:void 0,texture:void 0},me[W]=j),(j.type!==z||j.texture!==he)&&(re!==W&&(i.activeTexture(W),re=W),i.bindTexture(z,he||_e[z]),j.type=z,j.texture=he)}function H(){let z=me[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(z){at.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),at.copy(z))}function xe(z){X.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function Ke(z,he){let W=c.get(he);W===void 0&&(W=new WeakMap,c.set(he,W));let j=W.get(z);j===void 0&&(j=i.getUniformBlockIndex(he,z.name),W.set(z,j))}function qe(z,he){let j=c.get(he).get(z);l.get(he)!==j&&(i.uniformBlockBinding(he,j,z.__bindingPointIndex),l.set(he,j))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,me={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,S=null,x=null,L=null,T=null,A=new Xe(0,0,0),D=0,M=!1,_=null,C=null,P=null,I=null,O=null,at.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ce,bindFramebuffer:De,drawBuffers:Be,useProgram:vt,setBlending:U,setMaterial:sn,setFlipSided:Ye,setCullFace:Ge,setLineWidth:Le,setPolygonOffset:bt,setScissorTest:Re,activeTexture:E,bindTexture:y,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Ie,updateUBOMapping:Ke,uniformBlockBinding:qe,texStorage2D:tt,texStorage3D:ie,texSubImage2D:Y,texSubImage3D:Te,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:Ue,viewport:xe,reset:xt}}function Th(i,e,t,n){let s=C0(n);switch(t){case Oh:return i*e;case Hh:return i*e;case Vh:return i*e*2;case $h:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case Gh:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case Vr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:case No:return Math.max(i,16)*Math.max(e,8)/4;case zo:case ko:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wr:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qh:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(i){switch(i){case ti:case kh:return{byteLength:1,components:1};case nr:case Nh:case cr:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case Oi:case Ol:case Kn:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function R0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):Zr("canvas")}function v(E,y,H){let J=1,Q=Re(E);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let Y=Math.floor(J*Q.width),Te=Math.floor(J*Q.height);u===void 0&&(u=g(Y,Te));let ue=y?g(Y,Te):u;return ue.width=Y,ue.height=Te,ue.getContext("2d").drawImage(E,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Te+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,H,J,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let Te=Q?ma:nt.getTransfer(J);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=Te===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,y){let H;return E?y===null||y===Oi||y===bs?H=i.DEPTH24_STENCIL8:y===Kn?H=i.DEPTH32F_STENCIL8:y===nr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Oi||y===bs?H=i.DEPTH_COMPONENT24:y===Kn?H=i.DEPTH_COMPONENT32F:y===nr&&(H=i.DEPTH_COMPONENT16),H}function L(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rn&&E.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),D(y),y.isVideoTexture&&h.delete(y)}function A(E){let y=E.target;y.removeEventListener("dispose",A),_(y)}function D(E){let y=n.get(E);if(y.__webglInit===void 0)return;let H=E.source,J=d.get(H);if(J){let Q=J[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(E),Object.keys(J).length===0&&d.delete(H)}n.remove(E)}function M(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let H=E.source,J=d.get(H);delete J[y.__cacheKey],a.memory.textures--}function _(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let Q=0;Q<y.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=E.textures;for(let J=0,Q=H.length;J<Q;J++){let Y=n.get(H[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(E)}let C=0;function P(){C=0}function I(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function O(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function q(E,y){let H=n.get(E);if(E.isVideoTexture&&Le(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,E,y);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function B(E,y){let H=n.get(E);if(E.version>0&&H.__version!==E.version){X(H,E,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function K(E,y){let H=n.get(E);if(E.version>0&&H.__version!==E.version){X(H,E,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function V(E,y){let H=n.get(E);if(E.version>0&&H.__version!==E.version){ne(H,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let re={[Io]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},me={[Rn]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Ee={[gd]:i.NEVER,[Md]:i.ALWAYS,[vd]:i.LESS,[Xh]:i.LEQUAL,[xd]:i.EQUAL,[bd]:i.GEQUAL,[yd]:i.GREATER,[_d]:i.NOTEQUAL};function Oe(E,y){if(y.type===Kn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Un||y.magFilter===Ga||y.magFilter===_r||y.magFilter===Fi||y.minFilter===Un||y.minFilter===Ga||y.minFilter===_r||y.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,re[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,re[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,re[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,me[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rn||y.minFilter!==_r&&y.minFilter!==Fi||y.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function at(E,y){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let J=y.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Y=O(y);if(Y!==E.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[Y].usedTimes++;let Te=Q[E.__cacheKey];Te!==void 0&&(Q[E.__cacheKey].usedTimes--,Te.usedTimes===0&&M(y)),E.__cacheKey=Y,E.__webglTexture=Q[Y].texture}return H}function X(E,y,H){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let Q=at(E,y),Y=y.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+H);let Te=n.get(Y);if(Y.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let ue=nt.getPrimaries(nt.workingColorSpace),ge=y.colorSpace===fi?null:nt.getPrimaries(y.colorSpace),tt=y.colorSpace===fi||ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ie=v(y.image,!1,s.maxTextureSize);ie=bt(y,ie);let ve=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),Ue=S(y.internalFormat,ve,Ie,y.colorSpace,y.isVideoTexture);Oe(J,y);let xe,Ke=y.mipmaps,qe=y.isVideoTexture!==!0,xt=Te.__version===void 0||Q===!0,z=Y.dataReady,he=L(y,ie);if(y.isDepthTexture)Ue=x(y.format===Ms,y.type),xt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,Ie,null));else if(y.isDataTexture)if(Ke.length>0){qe&&xt&&t.texStorage2D(i.TEXTURE_2D,he,Ue,Ke[0].width,Ke[0].height);for(let W=0,j=Ke.length;W<j;W++)xe=Ke[W],qe?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,W,Ue,xe.width,xe.height,0,ve,Ie,xe.data);y.generateMipmaps=!1}else qe?(xt&&t.texStorage2D(i.TEXTURE_2D,he,Ue,ie.width,ie.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,ve,Ie,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,Ie,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qe&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ue,Ke[0].width,Ke[0].height,ie.depth);for(let W=0,j=Ke.length;W<j;W++)if(xe=Ke[W],y.format!==Cn)if(ve!==null)if(qe){if(z)if(y.layerUpdates.size>0){let pe=Th(xe.width,xe.height,y.format,y.type);for(let de of y.layerUpdates){let He=xe.data.subarray(de*pe/xe.data.BYTES_PER_ELEMENT,(de+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,de,xe.width,xe.height,1,ve,He)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ie.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ue,xe.width,xe.height,ie.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ie.depth,ve,Ie,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ue,xe.width,xe.height,ie.depth,0,ve,Ie,xe.data)}else{qe&&xt&&t.texStorage2D(i.TEXTURE_2D,he,Ue,Ke[0].width,Ke[0].height);for(let W=0,j=Ke.length;W<j;W++)xe=Ke[W],y.format!==Cn?ve!==null?qe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,W,Ue,xe.width,xe.height,0,ve,Ie,xe.data)}else if(y.isDataArrayTexture)if(qe){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ue,ie.width,ie.height,ie.depth),z)if(y.layerUpdates.size>0){let W=Th(ie.width,ie.height,y.format,y.type);for(let j of y.layerUpdates){let pe=ie.data.subarray(j*W/ie.data.BYTES_PER_ELEMENT,(j+1)*W/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,ve,Ie,pe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,Ie,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,ve,Ie,ie.data);else if(y.isData3DTexture)qe?(xt&&t.texStorage3D(i.TEXTURE_3D,he,Ue,ie.width,ie.height,ie.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,Ie,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,ve,Ie,ie.data);else if(y.isFramebufferTexture){if(xt)if(qe)t.texStorage2D(i.TEXTURE_2D,he,Ue,ie.width,ie.height);else{let W=ie.width,j=ie.height;for(let pe=0;pe<he;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ue,W,j,0,ve,Ie,null),W>>=1,j>>=1}}else if(Ke.length>0){if(qe&&xt){let W=Re(Ke[0]);t.texStorage2D(i.TEXTURE_2D,he,Ue,W.width,W.height)}for(let W=0,j=Ke.length;W<j;W++)xe=Ke[W],qe?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ve,Ie,xe):t.texImage2D(i.TEXTURE_2D,W,Ue,ve,Ie,xe);y.generateMipmaps=!1}else if(qe){if(xt){let W=Re(ie);t.texStorage2D(i.TEXTURE_2D,he,Ue,W.width,W.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ie,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ve,Ie,ie);m(y)&&f(J),Te.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ne(E,y,H){if(y.image.length!==6)return;let J=at(E,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let Y=n.get(Q);if(Q.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+H);let Te=nt.getPrimaries(nt.workingColorSpace),ue=y.colorSpace===fi?null:nt.getPrimaries(y.colorSpace),ge=y.colorSpace===fi||Te===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let tt=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let j=0;j<6;j++)!tt&&!ie?ve[j]=v(y.image[j],!0,s.maxCubemapSize):ve[j]=ie?y.image[j].image:y.image[j],ve[j]=bt(y,ve[j]);let Ie=ve[0],Ue=r.convert(y.format,y.colorSpace),xe=r.convert(y.type),Ke=S(y.internalFormat,Ue,xe,y.colorSpace),qe=y.isVideoTexture!==!0,xt=Y.__version===void 0||J===!0,z=Q.dataReady,he=L(y,Ie);Oe(i.TEXTURE_CUBE_MAP,y);let W;if(tt){qe&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ke,Ie.width,Ie.height);for(let j=0;j<6;j++){W=ve[j].mipmaps;for(let pe=0;pe<W.length;pe++){let de=W[pe];y.format!==Cn?Ue!==null?qe?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,de.width,de.height,Ue,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,Ke,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,de.width,de.height,Ue,xe,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,Ke,de.width,de.height,0,Ue,xe,de.data)}}}else{if(W=y.mipmaps,qe&&xt){W.length>0&&he++;let j=Re(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ke,j.width,j.height)}for(let j=0;j<6;j++)if(ie){qe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ve[j].width,ve[j].height,Ue,xe,ve[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ke,ve[j].width,ve[j].height,0,Ue,xe,ve[j].data);for(let pe=0;pe<W.length;pe++){let He=W[pe].image[j].image;qe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,He.width,He.height,Ue,xe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,Ke,He.width,He.height,0,Ue,xe,He.data)}}else{qe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ue,xe,ve[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ke,Ue,xe,ve[j]);for(let pe=0;pe<W.length;pe++){let de=W[pe];qe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,Ue,xe,de.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,Ke,Ue,xe,de.image[j])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function _e(E,y,H,J,Q,Y){let Te=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),ge=S(H.internalFormat,Te,ue,H.colorSpace),tt=n.get(y),ie=n.get(H);if(ie.__renderTarget=y,!tt.__hasExternalTextures){let ve=Math.max(1,y.width>>Y),Ie=Math.max(1,y.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,ge,ve,Ie,y.depth,0,Te,ue,null):t.texImage2D(Q,Y,ge,ve,Ie,0,Te,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ie.__webglTexture,0,Ye(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ie.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(E,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let J=y.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=x(y.stencilBuffer,Q),Te=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Ye(y);Ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Y,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,E)}else{let J=y.textures;for(let Q=0;Q<J.length;Q++){let Y=J[Q],Te=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),ge=S(Y.internalFormat,Te,ue,Y.colorSpace),tt=Ye(y);H&&Ge(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,ge,y.width,y.height):Ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ge,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let Q=J.__webglTexture,Y=Ye(y);if(y.depthTexture.format===ms)Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Ms)Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function De(E){let y=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=J}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ce(y.__webglFramebuffer,E)}else if(H){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),le(y.__webglDepthbuffer[J],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),le(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(E,y,H){let J=n.get(E);y!==void 0&&_e(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&De(E)}function vt(E){let y=E.texture,H=n.get(E),J=n.get(y);E.addEventListener("dispose",A);let Q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let ge=0;ge<y.mipmaps.length;ge++)H.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else H.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)H.__webglFramebuffer[ue]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ue=0,ge=Q.length;ue<ge;ue++){let tt=n.get(Q[ue]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ge(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){let ge=Q[ue];H.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);let tt=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),ve=S(ge.internalFormat,tt,ie,ge.colorSpace,E.isXRRenderTarget===!0),Ie=Ye(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),le(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)_e(H.__webglFramebuffer[ue][ge],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else _e(H.__webglFramebuffer[ue],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,ge=Q.length;ue<ge;ue++){let tt=Q[ue],ie=n.get(tt);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Oe(i.TEXTURE_2D,tt),_e(H.__webglFramebuffer,E,tt,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(tt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Oe(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)_e(H.__webglFramebuffer[ge],E,y,i.COLOR_ATTACHMENT0,ue,ge);else _e(H.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ue,0);m(y)&&f(ue),t.unbindTexture()}E.depthBuffer&&De(E)}function Ze(E){let y=E.textures;for(let H=0,J=y.length;H<J;H++){let Q=y[H];if(m(Q)){let Y=w(E),Te=n.get(Q).__webglTexture;t.bindTexture(Y,Te),f(Y),t.unbindTexture()}}}let be=[],U=[];function sn(E){if(E.samples>0){if(Ge(E)===!1){let y=E.textures,H=E.width,J=E.height,Q=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(E),ue=y.length>1;if(ue)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let tt=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,Q,i.NEAREST),l===!0&&(be.length=0,U.length=0,be.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(Y),U.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let tt=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ye(E){return Math.min(s.maxSamples,E.samples)}function Ge(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function bt(E,y){let H=E.colorSpace,J=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Cs&&H!==fi&&(nt.getTransfer(H)===ft?(J!==Cn||Q!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Re(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ge}function L0(i,e){function t(n,s=fi){let r,a=nt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Cn)return i.RGBA;if(n===Hh)return i.LUMINANCE;if(n===Vh)return i.LUMINANCE_ALPHA;if(n===ms)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===$h)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Gh)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Vr||n===$r||n===Gr||n===qr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Uo||n===ko||n===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Vo||n===$o||n===Go||n===qo||n===Wo||n===Xo||n===Yo||n===Zo||n===Jo||n===jo||n===Ko||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _l=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:I0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new bl,m=t.getContextAttributes(),f=null,w=null,S=[],x=[],L=new ze,T=null,A=new It;A.viewport=new pt;let D=new It;D.viewport=new pt;let M=[A,D],_=new _l,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=S[X];return ne===void 0&&(ne=new tr,S[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=S[X];return ne===void 0&&(ne=new tr,S[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=S[X];return ne===void 0&&(ne=new tr,S[X]=ne),ne.getHandSpace()};function I(X){let ne=x.indexOf(X.inputSource);if(ne===-1)return;let _e=S[ne];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||a),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let X=0;X<S.length;X++){let ne=x[X];ne!==null&&(x[X]=null,S[X].disconnect(ne))}C=null,P=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ni(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,_e=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Ms:ms,_e=m.stencil?bs:Oi);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new ni(d.textureWidth,d.textureHeight,{format:Cn,type:ti,depthTexture:new sa(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(X){for(let ne=0;ne<X.removed.length;ne++){let _e=X.removed[ne],le=x.indexOf(_e);le>=0&&(x[le]=null,S[le].disconnect(_e))}for(let ne=0;ne<X.added.length;ne++){let _e=X.added[ne],le=x.indexOf(_e);if(le===-1){for(let De=0;De<S.length;De++)if(De>=x.length){x.push(_e),le=De;break}else if(x[De]===null){x[De]=_e,le=De;break}if(le===-1)break}let Ce=S[le];Ce&&Ce.connect(_e)}}let B=new R,K=new R;function V(X,ne,_e){B.setFromMatrixPosition(ne.matrixWorld),K.setFromMatrixPosition(_e.matrixWorld);let le=B.distanceTo(K),Ce=ne.projectionMatrix.elements,De=_e.projectionMatrix.elements,Be=Ce[14]/(Ce[10]-1),vt=Ce[14]/(Ce[10]+1),Ze=(Ce[9]+1)/Ce[5],be=(Ce[9]-1)/Ce[5],U=(Ce[8]-1)/Ce[0],sn=(De[8]+1)/De[0],Ye=Be*U,Ge=Be*sn,Le=le/(-U+sn),bt=Le*-U;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(bt),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Re=Be+Le,E=vt+Le,y=Ye-bt,H=Ge+(le-bt),J=Ze*vt/E*Re,Q=be*vt/E*Re;X.projectionMatrix.makePerspective(y,H,J,Q,Re,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,_e=X.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),_.near=D.near=A.near=ne,_.far=D.far=A.far=_e,(C!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,P=_.far),A.layers.mask=X.layers.mask|2,D.layers.mask=X.layers.mask|4,_.layers.mask=A.layers.mask|D.layers.mask;let le=X.parent,Ce=_.cameras;re(_,le);for(let De=0;De<Ce.length;De++)re(Ce[De],le);Ce.length===2?V(_,A,D):_.projectionMatrix.copy(A.projectionMatrix),me(X,_,le)};function me(X,ne,_e){_e===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ir*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Ee=null;function Oe(X,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let le=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let De=0;De<_e.length;De++){let Be=_e[De],vt=null;if(p!==null)vt=p.getViewport(Be);else{let be=u.getViewSubImage(d,Be);vt=be.viewport,De===0&&(e.setRenderTargetTextures(w,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(w))}let Ze=M[De];Ze===void 0&&(Ze=new It,Ze.layers.enable(De),Ze.viewport=new pt,M[De]=Ze),Ze.matrix.fromArray(Be.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Be.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(vt.x,vt.y,vt.width,vt.height),De===0&&(_.matrix.copy(Ze.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(Ze)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let De=u.getDepthInformation(_e[0]);De&&De.isValid&&De.texture&&v.init(e,De,s.renderState)}}for(let _e=0;_e<S.length;_e++){let le=x[_e],Ce=S[_e];le!==null&&Ce!==void 0&&Ce.update(le,ne,c||a)}Ee&&Ee(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let at=new jh;at.setAnimationLoop(Oe),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},Ii=new kn,z0=new Tt;function U0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,x=w.envMapRotation;S&&(m.envMap.value=S,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Ii)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let x=S.program;n.uniformBlockBinding(w,x)}function c(w,S){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(w,L);let T=e.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function h(w){let S=u();w.__bindingPointIndex=S;let x=i.createBuffer(),L=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],x=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=x.length;T<A;T++){let D=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,_=D.length;M<_;M++){let C=D[M];if(p(C,T,M,L)===!0){let P=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],O=0;for(let q=0;q<I.length;q++){let B=I[q],K=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+O,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,x,L){let T=w.value,A=S+"_"+x;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{let D=L[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return L[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(w){let S=w.uniforms,x=0,L=16;for(let A=0,D=S.length;A<D;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let _=0,C=M.length;_<C;_++){let P=M[_],I=Array.isArray(P.value)?P.value:[P.value];for(let O=0,q=I.length;O<q;O++){let B=I[O],K=v(B),V=x%L,re=V%K.boundary,me=V+re;x+=re,me!==0&&L-me<K.storage&&(x+=L-me),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=K.storage}}}let T=x%L;return T>0&&(x+=L-T),w.__size=x,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ra=class{constructor(e={}){let{canvas:t=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=mi,this.toneMappingExposure=1;let x=this,L=!1,T=0,A=0,D=null,M=-1,_=null,C=new pt,P=new pt,I=null,O=new Xe(0),q=0,B=t.width,K=t.height,V=1,re=null,me=null,Ee=new pt(0,0,B,K),Oe=new pt(0,0,B,K),at=!1,X=new ar,ne=!1,_e=!1,le=new Tt,Ce=new Tt,De=new R,Be=new pt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function be(){return D===null?V:1}let U=n;function sn(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){let k="webgl2";if(U=sn(k,b),U===null)throw sn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ye,Ge,Le,bt,Re,E,y,H,J,Q,Y,Te,ue,ge,tt,ie,ve,Ie,Ue,xe,Ke,qe,xt,z;function he(){Ye=new Km(U),Ye.init(),qe=new L0(U,Ye),Ge=new Wm(U,Ye,e,qe),Le=new A0(U,Ye),Ge.reverseDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),bt=new tg(U),Re=new p0,E=new R0(U,Ye,Le,Re,Ge,qe,bt),y=new Ym(x),H=new jm(x),J=new lf(U),xt=new Gm(U,J),Q=new Qm(U,J,bt,xt),Y=new ig(U,Q,J,bt),Ue=new ng(U,Ge,E),ie=new Xm(Re),Te=new f0(x,y,H,Ye,Ge,xt,ie),ue=new U0(x,Re),ge=new g0,tt=new M0(Ye),Ie=new $m(x,y,H,Le,Y,p,l),ve=new E0(x,Y,Ge),z=new k0(U,bt,Ge,Le),xe=new qm(U,Ye,bt),Ke=new eg(U,Ye,bt),bt.programs=Te.programs,x.capabilities=Ge,x.extensions=Ye,x.properties=Re,x.renderLists=ge,x.shadowMap=ve,x.state=Le,x.info=bt}he();let W=new Ml(x,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(B,K,!1))},this.getSize=function(b){return b.set(B,K)},this.setSize=function(b,k,$=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,K=k,t.width=Math.floor(b*V),t.height=Math.floor(k*V),$===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(B*V,K*V).floor()},this.setDrawingBufferSize=function(b,k,$){B=b,K=k,V=$,t.width=Math.floor(b*$),t.height=Math.floor(k*$),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,k,$,G){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,k,$,G),Le.viewport(C.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Oe)},this.setScissor=function(b,k,$,G){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,k,$,G),Le.scissor(P.copy(Oe).multiplyScalar(V).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(b){Le.setScissorTest(at=b)},this.setOpaqueSort=function(b){re=b},this.setTransparentSort=function(b){me=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(b=!0,k=!0,$=!0){let G=0;if(b){let N=!1;if(D!==null){let se=D.texture.format;N=se===Gl||se===$l||se===Vl}if(N){let se=D.texture.type,fe=se===ti||se===Oi||se===nr||se===bs||se===Bl||se===Hl,Me=Ie.getClearColor(),Se=Ie.getClearAlpha(),Fe=Me.r,Ve=Me.g,we=Me.b;fe?(g[0]=Fe,g[1]=Ve,g[2]=we,g[3]=Se,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Fe,v[1]=Ve,v[2]=we,v[3]=Se,U.clearBufferiv(U.COLOR,0,v))}else G|=U.COLOR_BUFFER_BIT}k&&(G|=U.DEPTH_BUFFER_BIT),$&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),tt.dispose(),Re.dispose(),y.dispose(),H.dispose(),Y.dispose(),xt.dispose(),z.dispose(),Te.dispose(),W.dispose(),W.removeEventListener("sessionstart",xc),W.removeEventListener("sessionend",yc),Ti.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=bt.autoReset,k=ve.enabled,$=ve.autoUpdate,G=ve.needsUpdate,N=ve.type;he(),bt.autoReset=b,ve.enabled=k,ve.autoUpdate=$,ve.needsUpdate=G,ve.type=N}function de(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function He(b){let k=b.target;k.removeEventListener("dispose",He),At(k)}function At(b){Gt(b),Re.remove(b)}function Gt(b){let k=Re.get(b).programs;k!==void 0&&(k.forEach(function($){Te.releaseProgram($)}),b.isShaderMaterial&&Te.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,$,G,N,se){k===null&&(k=vt);let fe=N.isMesh&&N.matrixWorld.determinant()<0,Me=Uu(b,k,$,G,N);Le.setMaterial(G,fe);let Se=$.index,Fe=1;if(G.wireframe===!0){if(Se=Q.getWireframeAttribute($),Se===void 0)return;Fe=2}let Ve=$.drawRange,we=$.attributes.position,st=Ve.start*Fe,yt=(Ve.start+Ve.count)*Fe;se!==null&&(st=Math.max(st,se.start*Fe),yt=Math.min(yt,(se.start+se.count)*Fe)),Se!==null?(st=Math.max(st,0),yt=Math.min(yt,Se.count)):we!=null&&(st=Math.max(st,0),yt=Math.min(yt,we.count));let Mt=yt-st;if(Mt<0||Mt===1/0)return;xt.setup(N,G,Me,$,Se);let rn,ot=xe;if(Se!==null&&(rn=J.get(Se),ot=Ke,ot.setIndex(rn)),N.isMesh)G.wireframe===!0?(Le.setLineWidth(G.wireframeLinewidth*be()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(N.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),Le.setLineWidth(Ae*be()),N.isLineSegments?ot.setMode(U.LINES):N.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else N.isPoints?ot.setMode(U.POINTS):N.isSprite&&ot.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ot.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))ot.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ae=N._multiDrawStarts,Gn=N._multiDrawCounts,lt=N._multiDrawCount,Sn=Se?J.get(Se).bytesPerElement:1,ji=Re.get(G).currentProgram.getUniforms();for(let cn=0;cn<lt;cn++)ji.setValue(U,"_gl_DrawID",cn),ot.render(Ae[cn]/Sn,Gn[cn])}else if(N.isInstancedMesh)ot.renderInstances(st,Mt,N.count);else if($.isInstancedBufferGeometry){let Ae=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Gn=Math.min($.instanceCount,Ae);ot.renderInstances(st,Mt,Gn)}else ot.render(st,Mt)};function ht(b,k,$){b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=Xt,b.needsUpdate=!0,yr(b,k,$),b.side=gi,b.needsUpdate=!0,yr(b,k,$),b.side=An):yr(b,k,$)}this.compile=function(b,k,$=null){$===null&&($=b),f=tt.get($),f.init(k),S.push(f),$.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),b!==$&&b.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let G=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let Me=se[fe];ht(Me,$,N),G.add(Me)}else ht(se,$,N),G.add(se)}),S.pop(),f=null,G},this.compileAsync=function(b,k,$=null){let G=this.compile(b,k,$);return new Promise(N=>{function se(){if(G.forEach(function(fe){Re.get(fe).currentProgram.isReady()&&G.delete(fe)}),G.size===0){N(b);return}setTimeout(se,10)}Ye.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Mn=null;function $n(b){Mn&&Mn(b)}function xc(){Ti.stop()}function yc(){Ti.start()}let Ti=new jh;Ti.setAnimationLoop($n),typeof self!="undefined"&&Ti.setContext(self),this.setAnimationLoop=function(b){Mn=b,W.setAnimationLoop(b),b===null?Ti.stop():Ti.start()},W.addEventListener("sessionstart",xc),W.addEventListener("sessionend",yc),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,k,D),f=tt.get(b,S.length),f.init(k),S.push(f),Ce.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Ce),_e=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,_e),m=ge.get(b,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&$a(se,k,-1/0,x.sortObjects)}$a(b,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(re,me),Ze=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ze&&Ie.addToRenderList(m,b),this.info.render.frame++,ne===!0&&ie.beginShadows();let $=f.state.shadowsArray;ve.render($,b,k),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(f.setupLights(),k.isArrayCamera){let se=k.cameras;if(N.length>0)for(let fe=0,Me=se.length;fe<Me;fe++){let Se=se[fe];bc(G,N,b,Se)}Ze&&Ie.render(b);for(let fe=0,Me=se.length;fe<Me;fe++){let Se=se[fe];_c(m,b,Se,Se.viewport)}}else N.length>0&&bc(G,N,b,k),Ze&&Ie.render(b),_c(m,b,k);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(x,b,k),xt.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],ne===!0&&ie.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function $a(b,k,$,G){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){G&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let fe=Y.update(b),Me=b.material;Me.visible&&m.push(b,fe,Me,$,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){let fe=Y.update(b),Me=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Be.copy(fe.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(Me)){let Se=fe.groups;for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){let we=Se[Fe],st=Me[we.materialIndex];st&&st.visible&&m.push(b,fe,st,$,Be.z,we)}}else Me.visible&&m.push(b,fe,Me,$,Be.z,null)}}let se=b.children;for(let fe=0,Me=se.length;fe<Me;fe++)$a(se[fe],k,$,G)}function _c(b,k,$,G){let N=b.opaque,se=b.transmissive,fe=b.transparent;f.setupLightsView($),ne===!0&&ie.setGlobalState(x.clippingPlanes,$),G&&Le.viewport(C.copy(G)),N.length>0&&xr(N,k,$),se.length>0&&xr(se,k,$),fe.length>0&&xr(fe,k,$),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function bc(b,k,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new ni(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?cr:ti,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let se=f.state.transmissionRenderTarget[G.id],fe=G.viewport||C;se.setSize(fe.z,fe.w);let Me=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(O),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Ze&&Ie.render($);let Se=x.toneMapping;x.toneMapping=mi;let Fe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),ne===!0&&ie.setGlobalState(x.clippingPlanes,G),xr(b,$,G),E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let we=0,st=k.length;we<st;we++){let yt=k[we],Mt=yt.object,rn=yt.geometry,ot=yt.material,Ae=yt.group;if(ot.side===An&&Mt.layers.test(G.layers)){let Gn=ot.side;ot.side=Xt,ot.needsUpdate=!0,Mc(Mt,$,G,rn,ot,Ae),ot.side=Gn,ot.needsUpdate=!0,Ve=!0}}Ve===!0&&(E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se))}x.setRenderTarget(Me),x.setClearColor(O,q),Fe!==void 0&&(G.viewport=Fe),x.toneMapping=Se}function xr(b,k,$){let G=k.isScene===!0?k.overrideMaterial:null;for(let N=0,se=b.length;N<se;N++){let fe=b[N],Me=fe.object,Se=fe.geometry,Fe=G===null?fe.material:G,Ve=fe.group;Me.layers.test($.layers)&&Mc(Me,k,$,Se,Fe,Ve)}}function Mc(b,k,$,G,N,se){b.onBeforeRender(x,k,$,G,N,se),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(x,k,$,G,b,se),N.transparent===!0&&N.side===An&&N.forceSinglePass===!1?(N.side=Xt,N.needsUpdate=!0,x.renderBufferDirect($,k,G,N,b,se),N.side=gi,N.needsUpdate=!0,x.renderBufferDirect($,k,G,N,b,se),N.side=An):x.renderBufferDirect($,k,G,N,b,se),b.onAfterRender(x,k,$,G,N,se)}function yr(b,k,$){k.isScene!==!0&&(k=vt);let G=Re.get(b),N=f.state.lights,se=f.state.shadowsArray,fe=N.state.version,Me=Te.getParameters(b,N.state,se,k,$),Se=Te.getProgramCacheKey(Me),Fe=G.programs;G.environment=b.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(b.isMeshStandardMaterial?H:y).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",He),Fe=new Map,G.programs=Fe);let Ve=Fe.get(Se);if(Ve!==void 0){if(G.currentProgram===Ve&&G.lightsStateVersion===fe)return wc(b,Me),Ve}else Me.uniforms=Te.getUniforms(b),b.onBeforeCompile(Me,x),Ve=Te.acquireProgram(Me,Se),Fe.set(Se,Ve),G.uniforms=Me.uniforms;let we=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=ie.uniform),wc(b,Me),G.needsLights=Nu(b),G.lightsStateVersion=fe,G.needsLights&&(we.ambientLightColor.value=N.state.ambient,we.lightProbe.value=N.state.probe,we.directionalLights.value=N.state.directional,we.directionalLightShadows.value=N.state.directionalShadow,we.spotLights.value=N.state.spot,we.spotLightShadows.value=N.state.spotShadow,we.rectAreaLights.value=N.state.rectArea,we.ltc_1.value=N.state.rectAreaLTC1,we.ltc_2.value=N.state.rectAreaLTC2,we.pointLights.value=N.state.point,we.pointLightShadows.value=N.state.pointShadow,we.hemisphereLights.value=N.state.hemi,we.directionalShadowMap.value=N.state.directionalShadowMap,we.directionalShadowMatrix.value=N.state.directionalShadowMatrix,we.spotShadowMap.value=N.state.spotShadowMap,we.spotLightMatrix.value=N.state.spotLightMatrix,we.spotLightMap.value=N.state.spotLightMap,we.pointShadowMap.value=N.state.pointShadowMap,we.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ve,G.uniformsList=null,Ve}function Sc(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=vs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function wc(b,k){let $=Re.get(b);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Uu(b,k,$,G,N){k.isScene!==!0&&(k=vt),E.resetTextureUnits();let se=k.fog,fe=G.isMeshStandardMaterial?k.environment:null,Me=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cs,Se=(G.isMeshStandardMaterial?H:y).get(G.envMap||fe),Fe=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,yt=!!$.morphAttributes.color,Mt=mi;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let rn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ot=rn!==void 0?rn.length:0,Ae=Re.get(G),Gn=f.state.lights;if(ne===!0&&(_e===!0||b!==_)){let gn=b===_&&G.id===M;ie.setState(G,b,gn)}let lt=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Gn.state.version||Ae.outputColorSpace!==Me||N.isBatchedMesh&&Ae.batching===!1||!N.isBatchedMesh&&Ae.batching===!0||N.isBatchedMesh&&Ae.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ae.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ae.instancing===!1||!N.isInstancedMesh&&Ae.instancing===!0||N.isSkinnedMesh&&Ae.skinning===!1||!N.isSkinnedMesh&&Ae.skinning===!0||N.isInstancedMesh&&Ae.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ae.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ae.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ae.instancingMorph===!1&&N.morphTexture!==null||Ae.envMap!==Se||G.fog===!0&&Ae.fog!==se||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==Ve||Ae.morphTargets!==we||Ae.morphNormals!==st||Ae.morphColors!==yt||Ae.toneMapping!==Mt||Ae.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,Ae.__version=G.version);let Sn=Ae.currentProgram;lt===!0&&(Sn=yr(G,k,N));let ji=!1,cn=!1,Gs=!1,St=Sn.getUniforms(),Dn=Ae.uniforms;if(Le.useProgram(Sn.program)&&(ji=!0,cn=!0,Gs=!0),G.id!==M&&(M=G.id,cn=!0),ji||_!==b){Le.buffers.depth.getReversed()?(le.copy(b.projectionMatrix),Hd(le),Vd(le),St.setValue(U,"projectionMatrix",le)):St.setValue(U,"projectionMatrix",b.projectionMatrix),St.setValue(U,"viewMatrix",b.matrixWorldInverse);let ri=St.map.cameraPosition;ri!==void 0&&ri.setValue(U,De.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&St.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,cn=!0,Gs=!0)}if(N.isSkinnedMesh){St.setOptional(U,N,"bindMatrix"),St.setOptional(U,N,"bindMatrixInverse");let gn=N.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),St.setValue(U,"boneTexture",gn.boneTexture,E))}N.isBatchedMesh&&(St.setOptional(U,N,"batchingTexture"),St.setValue(U,"batchingTexture",N._matricesTexture,E),St.setOptional(U,N,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",N._indirectTexture,E),St.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",N._colorsTexture,E));let qs=$.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Ue.update(N,$,Sn),(cn||Ae.receiveShadow!==N.receiveShadow)&&(Ae.receiveShadow=N.receiveShadow,St.setValue(U,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Dn.envMap.value=Se,Dn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(Dn.envMapIntensity.value=k.environmentIntensity),cn&&(St.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ae.needsLights&&ku(Dn,Gs),se&&G.fog===!0&&ue.refreshFogUniforms(Dn,se),ue.refreshMaterialUniforms(Dn,G,V,K,f.state.transmissionRenderTarget[b.id]),vs.upload(U,Sc(Ae),Dn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vs.upload(U,Sc(Ae),Dn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&St.setValue(U,"center",N.center),St.setValue(U,"modelViewMatrix",N.modelViewMatrix),St.setValue(U,"normalMatrix",N.normalMatrix),St.setValue(U,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let gn=G.uniformsGroups;for(let ri=0,ai=gn.length;ri<ai;ri++){let Ec=gn[ri];z.update(Ec,Sn),z.bind(Ec,Sn)}}return Sn}function ku(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Nu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,k,$){Re.get(b.texture).__webglTexture=k,Re.get(b.depthTexture).__webglTexture=$;let G=Re.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=$===void 0,G.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){let $=Re.get(b);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,$=0){D=b,T=k,A=$;let G=!0,N=null,se=!1,fe=!1;if(b){let Se=Re.get(b);if(Se.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(Se.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Se.__hasExternalTextures)E.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let we=b.depthTexture;if(Se.__boundDepthTexture!==we){if(we!==null&&Re.has(we)&&(b.width!==we.image.width||b.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);let Ve=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[k])?N=Ve[k][$]:N=Ve[k],se=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?N=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[$]:N=Ve,C.copy(b.viewport),P.copy(b.scissor),I=b.scissorTest}else C.copy(Ee).multiplyScalar(V).floor(),P.copy(Oe).multiplyScalar(V).floor(),I=at;if(Le.bindFramebuffer(U.FRAMEBUFFER,N)&&G&&Le.drawBuffers(b,N),Le.viewport(C),Le.scissor(P),Le.setScissorTest(I),se){let Se=Re.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,$)}else if(fe){let Se=Re.get(b.texture),Fe=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,$||0,Fe)}M=-1},this.readRenderTargetPixels=function(b,k,$,G,N,se,fe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){Le.bindFramebuffer(U.FRAMEBUFFER,Me);try{let Se=b.texture,Fe=Se.format,Ve=Se.type;if(!Ge.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-G&&$>=0&&$<=b.height-N&&U.readPixels(k,$,G,N,qe.convert(Fe),qe.convert(Ve),se)}finally{let Se=D!==null?Re.get(D).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(b,k,$,G,N,se,fe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){let Se=b.texture,Fe=Se.format,Ve=Se.type;if(!Ge.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-G&&$>=0&&$<=b.height-N){Le.bindFramebuffer(U.FRAMEBUFFER,Me);let we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(k,$,G,N,qe.convert(Fe),qe.convert(Ve),0);let st=D!==null?Re.get(D).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,st);let yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(we),U.deleteSync(yt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,$=0){b.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);let G=Math.pow(2,-$),N=Math.floor(b.image.width*G),se=Math.floor(b.image.height*G),fe=k!==null?k.x:0,Me=k!==null?k.y:0;E.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,fe,Me,N,se),Le.unbindTexture()},this.copyTextureToTexture=function(b,k,$=null,G=null,N=0){b.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],k=arguments[2],N=arguments[3]||0,$=null);let se,fe,Me,Se,Fe,Ve,we,st,yt,Mt=b.isCompressedTexture?b.mipmaps[N]:b.image;$!==null?(se=$.max.x-$.min.x,fe=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Se=$.min.x,Fe=$.min.y,Ve=$.isBox3?$.min.z:0):(se=Mt.width,fe=Mt.height,Me=Mt.depth||1,Se=0,Fe=0,Ve=0),G!==null?(we=G.x,st=G.y,yt=G.z):(we=0,st=0,yt=0);let rn=qe.convert(k.format),ot=qe.convert(k.type),Ae;k.isData3DTexture?(E.setTexture3D(k,0),Ae=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Ae=U.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Ae=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Gn=U.getParameter(U.UNPACK_ROW_LENGTH),lt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Sn=U.getParameter(U.UNPACK_SKIP_PIXELS),ji=U.getParameter(U.UNPACK_SKIP_ROWS),cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Se),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);let Gs=b.isDataArrayTexture||b.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Dn=Re.get(b),qs=Re.get(k),gn=Re.get(Dn.__renderTarget),ri=Re.get(qs.__renderTarget);Le.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let ai=0;ai<Me;ai++)Gs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,N,Ve+ai),b.isDepthTexture?(St&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(k).__webglTexture,N,yt+ai),U.blitFramebuffer(Se,Fe,se,fe,we,st,se,fe,U.DEPTH_BUFFER_BIT,U.NEAREST)):St?U.copyTexSubImage3D(Ae,N,we,st,yt+ai,Se,Fe,se,fe):U.copyTexSubImage2D(Ae,N,we,st,yt+ai,Se,Fe,se,fe);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else St?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ae,N,we,st,yt,se,fe,Me,rn,ot,Mt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,N,we,st,yt,se,fe,Me,rn,Mt.data):U.texSubImage3D(Ae,N,we,st,yt,se,fe,Me,rn,ot,Mt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,we,st,se,fe,rn,ot,Mt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,we,st,Mt.width,Mt.height,rn,Mt.data):U.texSubImage2D(U.TEXTURE_2D,N,we,st,se,fe,rn,ot,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Sn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,cn),N===0&&k.generateMipmaps&&U.generateMipmap(Ae),Le.unbindTexture()},this.copyTextureToTexture3D=function(b,k,$=null,G=null,N=0){return b.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,G=arguments[1]||null,b=arguments[2],k=arguments[3],N=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,$,G,N)},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Le.unbindTexture()},this.resetState=function(){T=0,A=0,D=null,Le.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var On=class extends dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class i extends Nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function w(){let x=new R,L=new R,T=0,A=(t-e)/n;for(let D=0;D<=r;D++){let M=[],_=D/r,C=_*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,O=I*l+o,q=Math.sin(O),B=Math.cos(O);L.x=C*q,L.y=-_*n+m,L.z=C*B,u.push(L.x,L.y,L.z),x.set(q,A,B).normalize(),d.push(x.x,x.y,x.z),p.push(I,1-_),M.push(g++)}v.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let _=v[M][D],C=v[M+1][D],P=v[M+1][D+1],I=v[M][D+1];(e>0||M!==0)&&(h.push(_,C,I),T+=3),(t>0||M!==r-1)&&(h.push(C,P,I),T+=3)}c.addGroup(f,T,0),f+=T}function S(x){let L=g,T=new ze,A=new R,D=0,M=x===!0?e:t,_=x===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let O=P/s*l+o,q=Math.cos(O),B=Math.sin(O);A.x=M*B,A.y=m*_,A.z=M*q,u.push(A.x,A.y,A.z),d.push(0,_,0),T.x=q*.5+.5,T.y=B*.5*_+.5,p.push(T.x,T.y),g++}for(let P=0;P<s;P++){let I=L+P,O=C+P;x===!0?h.push(O,O+1,I):h.push(O+1,O,I),D+=3}c.addGroup(f,D,x===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=class i extends Nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new R,g=new ze;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let w=f+m,S=w,x=w+n+1,L=w+n+2,T=w+1;o.push(S,x,T),o.push(x,L,T)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var or=class i extends Nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;a.push(v,m,w),a.push(m,f,w)}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tn=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Hr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-n;break;case Ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,l=2*n-t;break;case Ic:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let L=0;L!==o;++L)r[L]=f*a[h+L]+w*a[c+L]+S*a[l+L]+x*a[u+L];return r}},wl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},El=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case al:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=al;var Hi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Xr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Pn{};Tl.prototype.ValueTypeName="color";var Al=class extends Pn{};Al.prototype.ValueTypeName="number";var Cl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Pn{InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Xr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Pn{};Rl.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},F0=new Ll,Pl=class{constructor(e){this.manager=e!==void 0?e:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ca=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yo=new Tt,Ah=new R,Ch=new R,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rh=new Tt,Js=new R,_o=new R,Il=class extends ha{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(e.matrixWorld),n.position.copy(Js),_o.copy(n.position),_o.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_o),n.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}},ua=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dl=class extends ha{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Lh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Lh(){return performance.now()}var Xl="\\[\\]\\.:\\/",O0=new RegExp("["+Xl+"]","g"),Yl="[^"+Xl+"]",B0="[^"+Xl.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",Yl),V0=/(WCOD+)?/.source.replace("WCOD",B0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),q0=new RegExp("^"+H0+V0+$0+G0+"$"),W0=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=q0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=zl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Ph=new Tt,As=class{constructor(e,t,n=0,s=1/0){this.ray=new Kr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(Ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(Ih),n}};function Ih(i,e){return i.distance-e.distance}function Ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ul(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);var Je=(i,e=document)=>e.querySelector(i),Ut=(i,e=document)=>[...e.querySelectorAll(i)],ct=(i,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${i}"/></svg>`,iu={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},Jl='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.3v3.4c0 .6.4 1 1 1h2.2l7.8 4.3V5L6.2 9.3H4c-.6 0-1 .4-1 1z"/><path d="M6.6 14.7 8 19.2h2.1l-1-4.5"/><path class="talk-w1" d="M17 9.6a3.2 3.2 0 0 1 0 4.8"/><path class="talk-w2" d="M19.6 7a6.6 6.6 0 0 1 0 10"/></svg>';function X0(){if(Je("#i-play"))return;let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.innerHTML=Object.entries(iu).map(([t,n])=>`<symbol id="i-${t}" viewBox="0 0 24 24">${n}</symbol>`).join(""),document.body.prepend(e)}function Y0(){let i=(e,t)=>Ut(e).forEach(n=>{let s=n.querySelector("svg");s&&(s.outerHTML=ct(t))});Ut("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=Jl}),i(".nci-prev, #nc-prev","prev"),i(".nci-next, #nc-next","next"),i(".nci-stop, #nc-stop","stop"),i(".narr-text-btn","text"),i(".gear-btn","gear"),Ut(".nci-toggle, #nc-toggle").forEach(e=>{Ut("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",ct("pause","i-pause")+ct("play","i-play"))}),Ut("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var Z0={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function nu(i){for(let e of[...i.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",s="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=Z0[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(s="forward",t=t.slice(0,a.index)),!n&&!s)continue;let o=document.createElement("span");o.innerHTML=(n?ct(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),s){let c=document.createElement("span");c.innerHTML=(t?" ":"")+ct(s),l.push(...c.childNodes)}e.replaceWith(...l)}}function Zl(i){if(i.nodeType!==1&&(i=i.parentElement),!i)return;let e=i.closest("button");e&&nu(e),i.querySelectorAll&&i.querySelectorAll("button").forEach(nu)}function su(i,e){X0(),Y0(),Zl(document.body),new MutationObserver(P=>{for(let I of P)I.type==="characterData"?Zl(I.target):I.addedNodes.forEach(O=>{(O.nodeType===1||O.parentElement&&O.parentElement.closest("button"))&&Zl(O)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=Je("#side-nav"),s=Je("#nav-tabs"),r=Je("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${Jl}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${ct("more")}</button></div>`),s.setAttribute("aria-label","Sections de la formation"),s.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${ct("close")}</button></div><p class="nd-title">${e.title||""}</p>`),s.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.webp" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let P=Je(`.tabs button[data-tab="${e.machine}"] .ico`);return P?P.innerHTML:ct("gear")})(),o=(()=>{let P=Je(`.tabs button[data-tab="${e.practice}"] .ico`);return P?P.innerHTML:ct("gamepad")})(),l=(()=>{let P=Je('.tabs button[data-tab="home"] .ico');return P?P.innerHTML:""})(),c=P=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iu[P]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${Jl}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${ct("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${ct("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${ct("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${ct("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${ct("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${ct("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(Je(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=Je("#m-sheet"),u=Je("#ab-more"),d=Je("#narr-dock"),p=Je("#nc-inline"),g=p?{parent:p.parentNode,next:p.nextSibling}:null,v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,m=()=>{let P=Je(".menu-main");P&&i.mode==="menu"&&P.scrollTo({top:0,behavior:v()?"auto":"smooth"})},f=P=>{t.classList.toggle("nav-open",P),r.setAttribute("aria-expanded",String(P)),P&&(s.tabIndex=-1,s.focus({preventScroll:!0}))},w=P=>{let I=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",P),h.hidden=!P,u.setAttribute("aria-expanded",String(P)),P?(S(),h.tabIndex=-1,h.focus({preventScroll:!0})):I&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(i.setNavOpen){let P=i.setNavOpen.bind(i);i.setNavOpen=I=>{P(I),f(I)}}function S(){let P=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==P&&t.classList.toggle("phone-ui",P);let I=Je(".tabs button[data-tab].active"),O=Je(".ab-sec",n),q=Je(".ab-kicker",n);if(I){let be=(Je(".step-n",I)||{}).textContent||"",U=[...I.childNodes].filter(Ge=>Ge.nodeType===3).map(Ge=>Ge.textContent).join("").trim(),sn=Ut(".tabs button[data-tab] .step-n").filter(Ge=>/\d/.test(Ge.textContent)).length;O.textContent!==U&&(O.textContent=U);let Ye=be?`Section ${be} sur ${sn}`:e.kicker;q.textContent!==Ye&&(q.textContent=Ye)}else i.currentTab==="help"&&O.textContent!=="Outils et r\xE9glages"&&(O.textContent="Outils et r\xE9glages",q.textContent=e.kicker);let B=Ut(".tabs button[data-tab]").filter(be=>be.dataset.tab!=="home"),K=B.length?Math.round(100*B.filter(be=>be.classList.contains("visited")).length/B.length):0,V=Je(".ab-prog",n);V.getAttribute("aria-valuenow")!==String(K)&&(V.setAttribute("aria-valuenow",String(K)),V.firstElementChild.style.width=`${K}%`);let re=I?I.dataset.tab:i.currentTab,me=re==="home"||re===e.machine||re==="help"?re:e.practiceTabs.includes(re)?e.practice:"cours";Ut("#m-tabbar [data-tb]").forEach(be=>{let U=be.dataset.tb===me;be.classList.contains("on")!==U&&(be.classList.toggle("on",U),U?be.setAttribute("aria-current","page"):be.removeAttribute("aria-current"))});let Ee=Je("#voice-btn"),Oe=Ee?!Ee.classList.contains("off"):!1;Ut(".ab-voice").forEach(be=>{be.classList.contains("off")===Oe&&(be.classList.toggle("off",!Oe),be.setAttribute("aria-pressed",String(Oe)))}),Ut(".ms-voice").forEach(be=>{be.getAttribute("aria-checked")!==String(Oe)&&be.setAttribute("aria-checked",String(Oe))});let at=Je("#mode-badge"),X=at?/Individuel/.test(at.textContent):!1,ne=X?"Individuel":"En classe",_e=X?"L'\xE9l\xE8ve ouvre les sections dans l'ordre.":"Toutes les sections sont ouvertes.";Ut(".ms-mode .ms-val").forEach(be=>{be.textContent!==ne&&(be.textContent=ne)}),Ut(".ms-mode .ms-mode-sub").forEach(be=>{be.textContent!==_e&&(be.textContent=_e)});let le=Je("#nav-tools .tt-pct");le&&Ut(".ms-pct").forEach(be=>{be.innerHTML!==le.innerHTML&&(be.innerHTML=le.innerHTML)});let Ce=Je("#nav-tools .tt-a-down"),De=Je("#nav-tools .tt-a-up");Ut(".ms-a-down").forEach(be=>{Ce&&be.disabled!==Ce.disabled&&(be.disabled=Ce.disabled)}),Ut(".ms-a-up").forEach(be=>{De&&be.disabled!==De.disabled&&(be.disabled=De.disabled)});let Be=!1,vt=Je(".menu-main"),Ze=Je("#menu");if(P&&i.mode==="menu"&&Ze&&!Ze.classList.contains("hidden")&&vt){let be=Je(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");be&&be.offsetParent!==null&&(Be=be.getBoundingClientRect().bottom>vt.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Be&&t.classList.toggle("ab-top",Be),x(P)}function x(P){if(!p)return;let I=P?Je(".ab-actions",n):t.classList.contains("with-nav")?g.parent:d,O=!p.classList.contains("hidden");d.classList.contains("on")!==(I===d&&O)&&d.classList.toggle("on",I===d&&O),p.parentNode!==I&&(I===g.parent?I.insertBefore(p,g.next):I.insertBefore(p,I.firstChild));let q=p.classList.contains("paused");if(Ut(".voice-btn, .ab-voice").forEach(B=>{let K=O&&!q;B.classList.contains("speaking")!==K&&B.classList.toggle("speaking",K)}),I===d&&O){let B="",K=Je("#xp-right");if(i.mode==="explore"&&K&&K.offsetParent!==null){let V=K.getBoundingClientRect(),re=d.getBoundingClientRect();V.width>0&&V.top<re.bottom+6&&V.left<re.right+6&&V.right>re.left-6&&(B=`${Math.round(innerWidth-V.left+12)}px`)}d.style.right!==B&&(d.style.right=B)}}let L=0,T=()=>{L||(L=requestAnimationFrame(()=>{L=0,S()}))},A=new MutationObserver(T);A.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let D=Je("#nav-tools");D&&A.observe(D,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",T);let M=Je(".menu-main");M&&M.addEventListener("scroll",T,{passive:!0}),Ut("[data-nav-close]").forEach(P=>P.addEventListener("click",()=>i.setNavOpen?i.setNavOpen(!1):f(!1))),u.addEventListener("click",P=>{P.stopPropagation(),f(!1),w(!t.classList.contains("sheet-open"))}),Je("#m-scrim").addEventListener("click",()=>{i.setNavOpen?i.setNavOpen(!1):f(!1),w(!1)}),Ut("[data-sheet-close]",h).forEach(P=>P.addEventListener("click",()=>w(!1))),document.addEventListener("keydown",P=>{P.key==="Escape"&&t.classList.contains("sheet-open")&&(P.stopPropagation(),w(!1))},!0),Je(".ab-title",n).addEventListener("click",m),Ut("#m-tabbar [data-tb]").forEach(P=>P.addEventListener("click",I=>{I.stopPropagation(),w(!1);let O=P.dataset.tb;if(O==="cours"){let q=!t.classList.contains("nav-open");i.setNavOpen?i.setNavOpen(q):f(q);return}if(i.setNavOpen?i.setNavOpen(!1):f(!1),O===i.currentTab&&i.mode==="menu"){m();return}i.selectTab(O)}));let _=(P,I,O)=>{let q=null,B=0;I.style.touchAction="none",I.addEventListener("pointerdown",V=>{V.target.closest("button")||V.button>0||(q=V.clientY,B=0,P.style.transition="none",I.setPointerCapture(V.pointerId))}),I.addEventListener("pointermove",V=>{q!=null&&(B=Math.max(0,V.clientY-q),P.style.transform=`translateY(${B}px)`)});let K=()=>{q!=null&&(q=null,P.style.transition="",P.style.transform="",B>70&&O())};I.addEventListener("pointerup",K),I.addEventListener("pointercancel",K)},C=()=>i.setNavOpen?i.setNavOpen(!1):f(!1);if(_(h,Je(".ms-grip",h),()=>w(!1)),_(h,Je(".ms-head",h),()=>w(!1)),_(s,Je(".nd-grip",s),C),_(s,Je(".nd-head",s),C),M&&e.slide){let P=null,I=null;M.addEventListener("touchstart",q=>{I=q.target.closest(".sec-slide");let B=q.touches.length===1?q.touches[0].clientX:-1;P=I&&B>24&&B<innerWidth-24&&!q.target.closest("button, a, input, select")?{x:B,y:q.touches[0].clientY,dir:null}:null},{passive:!0}),M.addEventListener("touchmove",q=>{if(!P||q.touches.length!==1)return;let B=q.touches[0].clientX-P.x,K=q.touches[0].clientY-P.y;!P.dir&&Math.hypot(B,K)>8&&(P.dir=Math.abs(B)>Math.abs(K)?"x":"y"),!(P.dir!=="x"||v())&&(I.style.transition="none",I.style.transform=`translateX(${B}px)`)},{passive:!0});let O=q=>{if(!P)return;let B=q.changedTouches&&q.changedTouches[0],K=B?B.clientX-P.x:0,V=B?B.clientY-P.y:0;P=null,I.style.transition=v()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",I.style.transform="",Math.abs(K)>=50&&Math.abs(K)>=1.5*Math.abs(V)&&e.slide(K<0?1:-1)};M.addEventListener("touchend",O,{passive:!0}),M.addEventListener("touchcancel",O,{passive:!0})}return S(),{sync:S,setSheet:w}}var xa=class extends Es{constructor(){super();let e=new Ln;e.deleteAttribute("uv");let t=new tn({side:Xt}),n=new tn,s=new ua(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ke(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ke(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ke(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ke(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ke(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ke(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ke(e,Is(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ke(e,Is(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ke(e,Is(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new ke(e,Is(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new ke(e,Is(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ke(e,Is(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Is(i){let e=new fn;return e.color.setScalar(i),e}var ru="0.6.0";var oe={cab:15330543,cabDark:2830390,frame:1908772,crane:12597547,craneDark:9316896,steel:9278619,rubber:1447963,rim:12107460,deck:7035461,wood:12160338,glass:2240829,yellow:15906565,black:1118997,hose:1052947,chrome:13225683,grey:7173243},pn=.95,Ds=1.42,$i=.85,an=2,_i=2.3,au=6.2,ou=4,J0=1.55,Ct={stabH:0,stabV:0,slew:0,a1:1.15,a2:-2.72,ext:0,drop:.25},Yt={stabH:1,stabV:1,slew:1.25,a1:.75,a2:-.55,ext:.5,drop:3.6};function j0(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((d,p)=>{let g=o?o[p]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(d,e/2,t/(h+1)*(p+1))});let u=new On(l);return u.colorSpace=Pt,u.anisotropy=4,u}function K0(i){let e=document.createElement("canvas");e.width=512,e.height=320;let t=e.getContext("2d");t.fillStyle="#fbfaf7",t.fillRect(0,0,512,320),t.strokeStyle="#16181b",t.lineWidth=6,t.strokeRect(3,3,506,314),t.fillStyle="#16181b",t.font="700 40px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("TABLEAU DE CHARGE",256,46),t.font="600 26px Barlow Condensed, Arial Narrow, sans-serif";let n=i.length,s=470/n;i.forEach(([a,o],l)=>{let c=21+l*s;t.strokeStyle="#16181b",t.lineWidth=2,t.strokeRect(c,80,s,200),t.save(),t.translate(c+s/2,180),t.rotate(-Math.PI/2),t.fillText(`${a} m : ${o} kg`,0,8),t.restore()});let r=new On(e);return r.colorSpace=Pt,r}var ya=class{constructor(e,t=[]){this.scene=e,this.parts={},this.root=new Et,e.add(this.root),this.chartRows=t,this.buildChassis(),this.buildCab(),this.buildDeck(),this.buildStabilizers(),this.buildCrane(),this.buildControls(),this.state={...Ct},this.target={...Ct},this.limit="off",this.update(0,0)}mat(e,t={}){var n,s,r,a,o;return new tn({color:e,roughness:(n=t.roughness)!=null?n:.6,metalness:(s=t.metalness)!=null?s:.2,map:t.map||null,transparent:!!t.transparent,opacity:(r=t.opacity)!=null?r:1,emissive:(a=t.emissive)!=null?a:0,emissiveIntensity:(o=t.ei)!=null?o:1})}reg(e,...t){e&&(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=new ke(new Ln(e,t,n),this.mat(s,h));return u.position.set(o,l,c),u.castShadow=h.shadow!==!1,u.receiveShadow=!0,a.add(u),this.reg(r,u),u}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var d;let u=new ke(new yi((d=h.r2)!=null?d:e,e,t,h.seg||20),this.mat(n,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),this.reg(s,u),u}rod(e,t,n,s,r={}){let a=new ke(new yi(e,e,1,r.seg||14),this.mat(t,r));return a.castShadow=!0,s.add(a),this.reg(n,a),a}setBetween(e,t,n){let s=n.clone().sub(t),r=Math.max(.001,s.length());e.position.copy(t).addScaledVector(s,.5),e.scale.set(1,r,1),e.quaternion.setFromUnitVectors(new R(0,1,0),s.normalize())}buildChassis(){let e=this.root;for(let n of[-1,1])this.box(9.3,.28,.1,oe.frame,"chassis",e,-.3,.92,n*.45,{metalness:.4});for(let n of[4,2.3,.4,-1.6,-3.1,-4.6])this.box(.12,.2,.9,oe.frame,"chassis",e,n,.92,0);this.box(.22,.32,2.4,oe.chrome,"cabine",e,4.62,.78,0,{metalness:.7,roughness:.3});let t=(n,s,r)=>{this.cyl(.52,.3,oe.rubber,r,e,n,.52,s,"z",{roughness:.9,metalness:0,seg:28}),this.cyl(.3,.32,oe.rim,r,e,n,.52,s,"z",{metalness:.6,roughness:.35,seg:20})};for(let n of[-1,1]){t(3.45,n*1.02,"chassis");for(let s of[-2.35,-3.7])t(s,n*.84,"chassis"),t(s,n*1.16,"chassis")}for(let n of[3.45,-2.35,-3.7])this.cyl(.07,2.1,oe.frame,"chassis",e,n,.52,0,"z");for(let n of[-1,1])this.box(2.6,.06,.72,oe.black,"plateau",e,-3,1.18,n*1);this.box(.9,.5,.45,oe.crane,"reservoir",e,-.9,.8,.78),this.cyl(.06,.08,oe.black,"reservoir",e,-1.1,1.08,.78,"y"),this.cyl(.3,.9,oe.chrome,"cabine",e,-.95,.75,-.82,"x",{metalness:.7,roughness:.3})}buildCab(){let e=this.root,t=new Et;e.add(t),this.box(1.4,.75,1.9,oe.cab,"cabine",t,3.85,1.48,0),this.box(.06,.62,1.1,oe.chrome,"cabine",t,4.57,1.45,0,{metalness:.7,roughness:.3});for(let a of[-1,1])this.box(.05,.16,.3,16774864,"cabine",t,4.57,1.3,a*.78,{emissive:3814176});for(let a of[-1,1])this.box(1.3,.1,.45,oe.cab,"cabine",t,3.5,1.12,a*1.05);this.box(1.6,1.85,2.3,oe.cab,"cabine",t,2.35,2,0),this.box(1.62,.12,2.32,oe.cabDark,"cabine",t,2.35,1.1,0);let n=this.box(.04,.78,2.1,oe.glass,"cabine",t,3.17,2.45,0,{metalness:.3,roughness:.15});n.rotation.z=.2;for(let a of[-1,1])this.box(.9,.7,.03,oe.glass,"cabine",t,2.55,2.45,a*1.16,{metalness:.3,roughness:.15});for(let a of[-1,1])this.box(.04,.35,.18,oe.black,"cabine",t,3.15,2.4,a*1.45),this.box(.3,.03,.03,oe.black,"cabine",t,3.05,2.55,a*1.3);let s=new Et;s.position.set(2.85,1.95,-.48),s.rotation.z=-.55,t.add(s),this.cyl(.03,.5,oe.black,"cabine",s,0,-.25,0,"y");let r=new ke(new or(.2,.025,8,24),this.mat(oe.black));r.rotation.x=Math.PI/2,s.add(r),this.reg("cabine",r);for(let a of[-1,1])for(let o of[.55,.9])this.box(.45,.04,.22,oe.steel,"cabine",t,2.5,o,a*1.12,{metalness:.6});this.cyl(.07,1.6,oe.chrome,"cabine",t,1.47,2.4,.95,"y",{metalness:.7,roughness:.3})}buildDeck(){let e=this.root;this.box(5.2,.12,2.45,oe.deck,"plateau",e,-2.3,1.32,0,{roughness:.85});for(let t of[-1,1])this.box(5.2,.2,.08,oe.frame,"plateau",e,-2.3,1.22,t*1.22);this.box(.08,.9,2.3,oe.steel,"plateau",e,.25,1.85,0,{metalness:.5});for(let t of[-2,-3.4])this.box(1.1,.12,1.1,oe.wood,"plateau",e,t,1.44,0),this.box(1,.75,1,10331046,"plateau",e,t,1.88,0,{roughness:.95}),this.box(.03,.02,2.48,oe.yellow,"plateau",e,t,2.27,0,{shadow:!1});for(let t of[-1,1]){for(let n of[.5,.92])this.box(.4,.04,.22,oe.steel,"acces",e,-.15,n,t*1.33,{metalness:.6});for(let n of[.07,-.37])this.box(.04,1,.04,oe.frame,"acces",e,n,.75,t*1.43);this.box(.04,.7,.04,oe.yellow,"acces",e,.12,1.75,t*1.2)}}buildStabilizers(){let e=this.root;this.stabs=[];for(let[t,n]of[[pn,"embase"],[-4.6,"chassis"]]){this.box(.38,.32,2.3,oe.crane,n,e,t,1,0);for(let s of[-1,1]){let r=new Et;e.add(r),r.userData={x:t,s},this.box(.3,.24,1.9,oe.craneDark,"stab",r,0,0,-s*.6),this.box(.34,.34,.3,oe.crane,"stab",r,0,.04,s*.3);let a=this.cyl(.09,1,oe.crane,"verinstab",r,0,.05,s*.3,"y"),o=new Et;r.add(o),this.cyl(.055,.85,oe.chrome,"verinstab",o,0,-.475,0,"y",{metalness:.8,roughness:.25}),this.cyl(.2,.06,oe.frame,"patins",o,0,-.92,0,"y",{seg:24}),o.position.set(0,-.1,s*.3);let l=this.box(.55,.08,.55,4147794,"calage",e,t,.04,0,{roughness:.8});this.stabs.push({arm:r,leg:o,barrel:a,crib:l,x:t,s})}}}buildCrane(){let e=this.root;this.box(.9,.3,.9,oe.crane,"embase",e,pn,1.27,0),this.cyl(.42,.12,oe.frame,"couronne",e,pn,Ds-.02,0,"y",{metalness:.5,seg:32});for(let h=0;h<12;h++){let u=h/12*Math.PI*2;this.cyl(.03,.05,oe.steel,"couronne",e,pn+Math.cos(u)*.36,Ds+.05,Math.sin(u)*.36,"y",{metalness:.7})}let t=this.slew=new Et;t.position.set(pn,Ds,0),e.add(t);let n=this.arm=new Et;n.rotation.y=Math.PI,t.add(n),this.cyl(.4,.14,oe.crane,"colonne",n,0,.07,0,"y",{seg:32}),this.box(.5,$i,.5,oe.crane,"colonne",n,0,$i/2,0);for(let h of[-1,1])this.box(.42,.45,.06,oe.craneDark,"colonne",n,.12,$i-.05,h*.22);this.cyl(.07,.56,oe.steel,"colonne",n,.12,$i-.05,0,"z",{metalness:.7});let s=this.boom1=new Et;s.position.set(.12,$i-.05,0),n.add(s),this.box(an+.2,.36,.32,oe.crane,"fleche1",s,an/2,0,0);for(let h of[-1,1])this.box(.4,.5,.05,oe.craneDark,"fleche1",s,an,.02,h*.18);this.cyl(.06,.42,oe.steel,"fleche1",s,an,0,0,"z",{metalness:.7}),this.box(an-.6,.04,.04,oe.hose,"boyaux",s,an/2,.06,.19,{shadow:!1}),this.box(an-.6,.04,.04,oe.hose,"boyaux",s,an/2,-.04,.19,{shadow:!1});let r=this.boom2=new Et;r.position.set(an,0,0),s.add(r);let a=.34;this.box(_i+.25,.3,.28,oe.crane,"fleche2",r,_i/2-.1,a,0);for(let h of[-1,1])this.box(.5,.5,.05,oe.craneDark,"fleche2",r,.05,a*.5,h*.17);this.box(_i-.4,.04,.04,oe.hose,"boyaux",r,_i/2,a+.05,.16,{shadow:!1}),this.exts=[];for(let h=0;h<ou;h++){let u=new Et;r.add(u),this.box(_i-.3,.25-h*.035,.23-h*.035,h%2?oe.crane:oe.craneDark,"rallonges",u,0,0,0),this.exts.push(u)}this.tip=new Et,r.add(this.tip),this.box(.34,.3,.14,oe.crane,"rallonges",this.tip,.1,-.05,0),this.sheave=this.cyl(.13,.06,oe.steel,"cable",this.tip,.18,-.12,0,"z",{metalness:.7}),this.OFF=a,this.drum=this.cyl(.16,.36,oe.frame,"treuil",r,.75,a+.32,0,"z",{metalness:.5}),this.cyl(.11,.12,oe.grey,"treuil",r,.75,a+.32,.24,"z",{metalness:.5}),this.box(.3,.06,.44,oe.craneDark,"treuil",r,.75,a+.16,0),this.v1a=this.rod(.11,oe.crane,"verin1",n),this.v1b=this.rod(.06,oe.chrome,"verin1",n,{metalness:.85,roughness:.2}),this.v2a=this.rod(.09,oe.crane,"verin2",s),this.v2b=this.rod(.05,oe.chrome,"verin2",s,{metalness:.85,roughness:.2}),this.ropeA=this.rod(.012,oe.steel,"cable",r,{metalness:.8,roughness:.35,seg:6}),this.ropeB=this.rod(.012,oe.steel,"cable",this.root,{metalness:.8,roughness:.35,seg:6});let o=this.hook=new Et;this.root.add(o),this.box(.28,.34,.18,oe.yellow,"moufle",o,0,-.17,0),this.cyl(.1,.2,oe.steel,"moufle",o,0,-.08,0,"z",{metalness:.7}),this.cyl(.03,.16,oe.frame,"moufle",o,0,-.42,0,"y",{metalness:.6});let l=new ke(new or(.1,.032,10,24,Math.PI*1.5),this.mat(oe.frame,{metalness:.6,roughness:.35}));l.position.set(0,-.6,0),l.rotation.z=Math.PI*.5,l.castShadow=!0,o.add(l),this.reg("moufle",l);let c=this.box(.016,.13,.05,oe.yellow,"linguet",o,.07,-.56,0);c.rotation.z=.5}buildControls(){let e=this.root,t=this.post=new Et;t.position.set(pn,0,-1.05),e.add(t),this.box(.12,.24,.12,oe.frame,"poste",t,0,1.25,.1),this.box(.95,.16,.2,oe.grey,"poste",t,0,1.38,0,{metalness:.5}),this.levers=[];for(let r=0;r<6;r++){let a=new Et;a.position.set(.4-r*.16,1.46,-.02),t.add(a),this.cyl(.012,.38,oe.black,"leviers",a,0,.19,0,"y",{metalness:.5}),this.cyl(.03,.08,oe.black,"leviers",a,0,.4,0,"y",{roughness:.9}),this.levers.push(a)}let n=new ke(new en(.95,.14),new tn({map:j0(["ROT \xB7 FL.1 \xB7 FL.2 \xB7 RALL. \xB7 TREUIL \xB7 STAB."],{w:1024,h:150,sizes:[44]}),roughness:.7}));n.position.set(0,1.27,-.105),n.rotation.y=Math.PI,t.add(n),this.reg("leviers",n),this.box(.14,.14,.1,oe.yellow,"urgence",t,.52,1.44,0),this.cyl(.05,.05,13639706,"urgence",t,.52,1.47,-.06,"z",{r2:.055}),this.box(.3,.26,.1,15001314,"limiteur",t,-.62,1.62,.02),this.box(.2,.13,.01,1847360,"limiteur",t,-.62,1.64,-.035,{emissive:663600}),this.lights={},[["vert",2071893],["jaune",16103424],["rouge",13639706]].forEach(([r,a],o)=>{this.lights[r]=this.cyl(.045,.09,a,"temoins",t,-.62,1.82+o*.1,.02,"y",{emissive:0,transparent:!0,opacity:.9}),this.lights[r].userData.col=a});let s=new ke(new en(.5,.31),new tn({map:K0(this.chartRows.filter((r,a)=>a%2===0)),roughness:.7}));s.position.set(.15,1.75,0),s.rotation.y=Math.PI,t.add(s),this.reg("tableau",s),this.box(.54,.35,.02,oe.grey,"tableau",t,.15,1.75,.015),this.box(.04,.3,.04,oe.frame,"tableau",t,.15,1.5,.02)}tipLocal(e){let t=new ze(.12,$i-.05),n=e.a1,s=e.a1+e.a2,r=new ze(t.x+Math.cos(n)*an,t.y+Math.sin(n)*an),a=new ze(-Math.sin(s)*this.OFF,Math.cos(s)*this.OFF),o=_i+e.ext*au+.2;return new ze(r.x+a.x+Math.cos(s)*o,r.y+a.y+Math.sin(s)*o)}reach(e=this.state){return Math.max(0,this.tipLocal(e).x)}boomLocal(e){let t=new ze(.12,$i-.05),n=new ze(t.x+Math.cos(e.a1)*an,t.y+Math.sin(e.a1)*an);return{p1:t,k:n,tip:this.tipLocal(e)}}setTarget(e){Object.assign(this.target,e)}atTarget(){return Object.keys(this.target).every(e=>Math.abs(this.target[e]-this.state[e])<.003)}update(e,t){let n=this.state,s=this.target,r={stabH:.5,stabV:.6,slew:.45,a1:.28,a2:.4,ext:.3,drop:1.1},a=x=>{let L=s[x]-n[x],T=r[x]*e;n[x]+=Math.abs(L)<=T?L:Math.sign(L)*T};if(e>0){let x=(_,C=.004)=>Math.abs(s[_]-n[_])>C,L=["slew","a1","a2","ext","drop"].some(_=>x(_,5e-4)),T=s.stabH<n.stabH-1e-4||s.stabV<n.stabV-1e-4,A=()=>n.stabH>.995&&n.stabV>.995,D=()=>{s.stabV<n.stabV?a("stabV"):s.stabH!==n.stabH?a("stabH"):a("stabV")},M=()=>{if(s.ext<n.ext-1e-4||s.drop<n.drop-1e-4&&s.drop<=1.2)a("ext"),a("drop");else if(x("a2",.01)&&s.a2<n.a2&&s.a2<-2)x("slew")?a("slew"):x("a1",.01)&&s.a1>n.a1?a("a1"):(a("a1"),a("a2"));else{a("a2"),n.a2<-1.6&&s.a2>n.a2+.01||a("a1"),n.a2<-2&&s.a2>n.a2+.01||a("slew");let _=!x("a1",.02)&&!x("a2",.02);(s.ext<n.ext||_)&&a("ext"),(s.drop<n.drop||_)&&a("drop")}};T&&L?M():!A()&&(s.stabH>n.stabH||s.stabV>n.stabV)?D():!A()&&L&&!T||(D(),A()&&M())}for(let x of this.stabs){let L=1.32+n.stabH*J0;x.arm.position.set(x.x,1,x.s*(L-.3)),x.leg.position.y=.55-n.stabV*.52,x.crib.position.set(x.x,.04,x.s*L),x.crib.visible=n.stabH>.98}this.slew.rotation.y=n.slew,this.boom1.rotation.z=n.a1,this.boom2.rotation.z=n.a2;let o=n.ext*au;this.exts.forEach((x,L)=>x.position.set(_i/2+o*(L+1)/ou,this.OFF,0)),this.tip.position.set(_i+o-.1,this.OFF,0),this.root.updateMatrixWorld(!0);let l=new R(.3,.2,0),c=this.boom1.localToWorld(new R(an*.55,-.2,0)),h=this.arm.worldToLocal(c.clone());this.cylinder(this.v1a,this.v1b,l,h,.55);let u=new R(.45,.22,0),d=this.boom2.localToWorld(new R(-.35,this.OFF+.05,0)),p=this.boom1.worldToLocal(d.clone());this.cylinder(this.v2a,this.v2b,u,p,.5);let g=this.tip.localToWorld(new R(.3,-.12,0)),v=this.boom2.localToWorld(new R(.75,this.OFF+.45,0)),m=this.boom2.worldToLocal(g.clone());if(this.setBetween(this.ropeA,this.boom2.worldToLocal(v.clone()),m.clone().add(new R(0,.12,0))),this.tipW=g,this.hook.rotation.y=n.slew,!this.freeHook){let x=new R(g.x,Math.max(.75,g.y-n.drop),g.z);this.placeHook(x)}this.drum.rotation.y=0,this.drum.rotation.z=Math.PI/2,this.drum.rotation.x=Math.PI/2+n.drop*3;let f=x=>Math.sign(s[x]-n[x])*(Math.abs(s[x]-n[x])>.003?1:0),w=this.leverTilt||[f("slew"),f("a1"),-f("a2"),f("ext"),f("drop"),f("stabH")||f("stabV")];e>0&&this.levers.forEach((x,L)=>{x.rotation.x+=(w[L]*.35-x.rotation.x)*Math.min(1,e*10)});let S=this.limit;for(let[x,L]of Object.entries(this.lights)){let T=S===x||S==="off"&&!1;L.material.emissive.setHex(T?L.userData.col:0),L.material.emissiveIntensity=T?1.4:1}}placeHook(e){this.setBetween(this.ropeB,this.tipW,e),this.hook.position.copy(e)}cylinder(e,t,n,s,r){let a=s.clone().sub(n),o=a.length(),l=Math.min(o*r+.15,o-.1);this.setBetween(e,n,n.clone().addScaledVector(a.clone().normalize(),l)),this.setBetween(t,n.clone().addScaledVector(a.clone().normalize(),l-.1),s)}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=s.material;if(!r||!r.emissive)continue;r.userData.base===void 0&&(r.userData.base=r.emissive.getHex());let a=e&&(t===e||e==="camion");t==="temoins"&&!a||(r.emissive.setHex(a&&e!=="camion"?2780415:r.userData.base),r.emissiveIntensity=a&&e!=="camion"?.55:1)}}partBox(e){let t=new Ht;return e==="camion"?(t.expandByObject(this.root),t):((this.parts[e]||[]).forEach(n=>t.expandByObject(n)),t)}partCenter(e){let t=this.partBox(e);return t.isEmpty()?new R(0,2,0):t.getCenter(new R)}partSize(e){let t=this.partBox(e);return t.isEmpty()?6:t.getSize(new R).length()}};var F="#23272b",kt="#4a4f55",$t="#f5b800",_n="#fbfaf7",nn="#e2cfa8",Q0="#e4dfd5",je="#c62828",rt="#2e7d32",ln="#1f4e79",fr="#e8c4a0",Ns="#ff8a1f",Nt="#c0392b",ur="#eef0f2",Vt="#2b7399",ae=i=>Math.round(i*100)/100;function te(i,e,t,{size:n=7.5,fill:s=F,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${ae(i)}" y="${ae(e)}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function _a(i,e,t,n,s=F,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,d=o*r*.36;return`<path d="M${ae(i)} ${ae(e)} L${ae(c+u)} ${ae(h+d)} L${ae(c-u)} ${ae(h-d)} Z" fill="${s}"/>`}function Qe(i,e,t,n,{c:s=ln,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,d=o?i+c*u:i,p=o?e+h*u:e;return`<path d="M${ae(d)} ${ae(p)} L${ae(t-c*u)} ${ae(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+_a(t,n,t-i,n-e,s,a)+(o?_a(i,e,i-t,e-n,s,a):"")}var qi=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${_n}" stroke="${F}" stroke-width=".8"/>${te(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function Rt(i,e,t,{d:n=4,step:s=5}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${ae(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${F}" stroke-width=".5"/><path d="M${i} ${t} H${e}" stroke="${F}" stroke-width="1.4"/>`}var ii=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${rt}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,Hn=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${je}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,ut=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`,ba=(i,e,t=1)=>`<path d="M${i} ${e} l${-4*t} ${8*t} h${4*t} l${-3*t} ${8*t} l${9*t} ${-11*t} h${-4.5*t} l${3*t} ${-5*t} z" fill="${$t}" stroke="${F}" stroke-width=".7"/>`;function yn(i,e,t=34,{vest:n=Ns}={}){let s=t/34,r=e-t;return`<g stroke="${F}" stroke-width="${ae(s)}" stroke-linecap="round"><path d="M${ae(i-2*s)} ${e} L${ae(i-s)} ${ae(r+20*s)} M${ae(i+2*s)} ${e} L${ae(i+s)} ${ae(r+20*s)}" stroke-width="${ae(2.6*s)}"/><rect x="${ae(i-3.6*s)}" y="${ae(r+7*s)}" width="${ae(7.2*s)}" height="${ae(14*s)}" rx="${ae(1.5*s)}" fill="${n}"/><circle cx="${i}" cy="${ae(r+3.6*s)}" r="${ae(2.9*s)}" fill="${fr}"/><path d="M${ae(i-3.4*s)} ${ae(r+3*s)} a${ae(3.4*s)} ${ae(3.2*s)} 0 0 1 ${ae(6.8*s)} 0 z" fill="${$t}"/><path d="M${i} ${ae(r+9*s)} L${ae(i+1.5*s)} ${ae(r+19*s)}" stroke-width="${ae(2*s)}" fill="none"/></g>`}function mn(i,e,t,{a1:n=.7,a2:s=-.4,len2:r=4.6,dir:a=-1,stab:o=!0,drop:l=2,hookOn:c=!0,load:h=null}={}){let u=C=>ae(i+C*t),d=C=>ae(e-C*t),p="";p+=`<rect x="${u(.3)}" y="${d(1.05)}" width="${ae(9.2*t)}" height="${ae(.25*t)}" fill="${kt}" stroke="${F}" stroke-width=".6"/>`,p+=`<rect x="${u(0)}" y="${d(1.4)}" width="${ae(5.2*t)}" height="${ae(.15*t)}" fill="#8a7458" stroke="${F}" stroke-width=".7"/>`,p+=`<path d="M${u(6.45)} ${d(1.05)} V${d(2.95)} H${u(7.75)} L${u(8.05)} ${d(1.95)} H${u(9.45)} L${u(9.5)} ${d(1.05)} Z" fill="${ur}" stroke="${F}" stroke-width=".8"/>`,p+=`<path d="M${u(6.75)} ${d(2.85)} H${u(7.65)} L${u(7.9)} ${d(2.05)} H${u(6.75)} Z" fill="#5b7182" stroke="${F}" stroke-width=".5"/>`;for(let C of[1.2,2.55,8.35])p+=`<circle cx="${u(C)}" cy="${d(.52)}" r="${ae(.52*t)}" fill="${F}"/><circle cx="${u(C)}" cy="${d(.52)}" r="${ae(.25*t)}" fill="#b8bec4"/>`;for(let C of[5.85,.3]){let P=o?.08:.55;p+=`<rect x="${u(C-.12)}" y="${d(1.15)}" width="${ae(.24*t)}" height="${ae((1.15-P)*t)}" fill="${Nt}" stroke="${F}" stroke-width=".5"/>`,p+=`<rect x="${u(C-.3)}" y="${d(P)}" width="${ae(.6*t)}" height="${ae(.07*t+1)}" fill="${F}"/>`,o&&(p+=`<rect x="${u(C-.4)}" y="${d(.08)}" width="${ae(.8*t)}" height="${ae(.08*t)}" fill="#3f4a52"/>`)}let g=5.85,v=3.1;p+=`<rect x="${u(g-.35)}" y="${d(v)}" width="${ae(.7*t)}" height="${ae((v-1.3)*t)}" fill="${Nt}" stroke="${F}" stroke-width=".7"/>`;let m=g+a*Math.cos(n)*4.1,f=v+Math.sin(n)*4.1,w=n+s,S=m+a*Math.cos(w)*r,x=f+Math.sin(w)*r,L=(C,P,I,O,q)=>`<path d="M${u(C)} ${d(P)} L${u(I)} ${d(O)}" stroke="${F}" stroke-width="${ae(q*t+1.4)}" stroke-linecap="round"/><path d="M${u(C)} ${d(P)} L${u(I)} ${d(O)}" stroke="${Nt}" stroke-width="${ae(q*t)}" stroke-linecap="round"/>`;p+=L(g,v,m,f,.38)+L(m,f,S,x,.28);let T=g+a*.35,A=1.9,D=g+a*Math.cos(n)*1.5,M=v+Math.sin(n)*1.5-.2;p+=`<path d="M${u(T)} ${d(A)} L${u(D)} ${d(M)}" stroke="${F}" stroke-width="${ae(.16*t+1)}" stroke-linecap="round"/><path d="M${u(T)} ${d(A)} L${u(D)} ${d(M)}" stroke="#d6d6d0" stroke-width="${ae(.16*t)}"/>`,p+=`<circle cx="${u(g)}" cy="${d(v)}" r="${ae(.12*t+.6)}" fill="${_n}" stroke="${F}" stroke-width=".6"/><circle cx="${u(m)}" cy="${d(f)}" r="${ae(.12*t+.6)}" fill="${_n}" stroke="${F}" stroke-width=".6"/>`;let _=d(x-l);if(c&&(p+=`<path d="M${u(S)} ${d(x)} V${_}" stroke="${kt}" stroke-width=".8"/>`,p+=`<rect x="${ae(u(S)-2.4)}" y="${_}" width="4.8" height="5" fill="${$t}" stroke="${F}" stroke-width=".6"/>`,p+=`<path d="M${u(S)} ${ae(_+5)} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${F}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,h)){let[C,P,I]=h;p+=`<path d="M${u(S)} ${ae(_+11)} L${ae(u(S)-C*t*.4)} ${ae(_+18)} M${u(S)} ${ae(_+11)} L${ae(u(S)+C*t*.4)} ${ae(_+18)}" stroke="${F}" stroke-width=".7"/>`,p+=`<rect x="${ae(u(S)-C*t/2)}" y="${ae(_+18)}" width="${ae(C*t)}" height="${ae(P*t)}" fill="${I||nn}" stroke="${F}" stroke-width=".8"/>`,_=ae(_+18+P*t)}return{s:p,tip:[u(S),d(x)],hook:[u(S),_],axis:u(g)}}var zs=(i,e,t,n,s,r)=>`<path d="M${i} ${e} h${t-8} l8 8 v${n-8} h${-t} z" fill="#fff" stroke="${F}" stroke-width="1"/><path d="M${i+t-8} ${e} v8 h8" stroke="${F}" stroke-width=".7"/>`+te(i+5,e+16,s,{size:7,weight:800})+`<path d="M${i+5} ${e+24} h${t-12} M${i+5} ${e+30} h${t-18} M${i+5} ${e+36} h${t-12} M${i+5} ${e+42} h${t-22}" stroke="${F}" stroke-width=".5"/>`+(r?te(i+t/2,e+n+11,r,{size:6.5,anchor:"middle",weight:700}):"");function lu(i=""){let e=mn(110,136,8.5,{a1:.9,a2:-.25,len2:6.2,drop:2.2}),[t,n]=e.tip;return`<path d="M18 ${n-12} V136" stroke="${F}" stroke-width="3"/><path d="M8 ${n-6} h22" stroke="${F}" stroke-width="2"/><path d="M18 ${n} Q${(18+t)/2} ${n+3} ${t+30} ${n}" stroke="${F}" stroke-width="1.1"/>`+e.s+`<circle class="th-blink" cx="${t}" cy="${n}" r="6" fill="${$t}" opacity=".7"/>`+ba(t+4,n-22,.9)+i}var Kl={"Pourquoi cette formation":ut(te(120,16,"Trois sources de r\xE8gles",{anchor:"middle",size:9,weight:700})+zs(14,30,60,80,"LSST \xB7 CSTC","Loi et r\xE8glements")+qi(14,30,1)+zs(90,30,60,80,"CSA \xB7 ASME","Normes")+qi(90,30,2)+zs(166,30,60,80,"Manuel","Fabricant")+qi(166,30,3)+te(120,148,"Respectez les 3 sources en m\xEAme temps",{anchor:"middle",size:7,upper:!1,fill:Vt,weight:700})),"Vos obligations":(()=>{let i=mn(10,130,11,{a1:.75,a2:-.6,drop:3,load:[1.6,1]});return ut(i.s+Rt(4,236,130)+yn(165,130,30)+`<circle cx="165" cy="112" r="28" stroke="${rt}" stroke-width="1" stroke-dasharray="3 2"/>`+yn(214,130,30,{vest:"#9aa0a6"})+ii(226,90)+te(120,152,"Je me prot\xE8ge et je prot\xE8ge les autres",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Les obligations de l'employeur":ut([["Grue inspect\xE9e",40],["M\xE9thode \xE9crite",120],["Formation",200]].map(([i,e],t)=>`<rect x="${e-34}" y="26" width="68" height="86" fill="${_n}" stroke="${F}" stroke-width="1.1"/>`+qi(e-34,26,t+1)+(t===0?`<path d="M${e-20} 92 h40 M${e-14} 92 v-28 l20 -14" stroke="${Nt}" stroke-width="4" stroke-linecap="round"/>${ii(e+18,56,.8)}`:t===1?`<rect x="${e-16}" y="42" width="32" height="46" fill="#fff" stroke="${F}"/><path d="M${e-11} 52 h22 M${e-11} 58 h18 M${e-11} 64 h22 M${e-11} 70 h14 M${e-11} 76 h20" stroke="${F}" stroke-width=".6"/>`:yn(e-10,94,36)+yn(e+12,94,30,{vest:"#9aa0a6"}))+te(e,126,i,{anchor:"middle",size:7.4,weight:800})).join("")+te(120,146,"LSST, art. 51",{anchor:"middle",size:7,fill:kt})),"Le droit de refus":ut([["Danger",30],["Aviser",95],["Analyser",160],["Solution",215]].map(([i,e],t)=>`<circle cx="${e}" cy="62" r="20" fill="${t===0?"#fdeaea":t===3?"#e6f3e8":_n}" stroke="${F}" stroke-width="1.1"/>`+(t<3?Qe(e+22,62,e+41,62,{c:F}):"")+te(e,98,i,{anchor:"middle",size:7.5,weight:800})).join("")+ba(32,48,1.3)+yn(89,78,26)+yn(101,78,24,{vest:Vt})+`<path d="M150 56 h20 M150 62 h20 M150 68 h14" stroke="${F}" stroke-width=".8"/>`+ii(215,62,1.3)+te(120,128,"LSST, art. 12 et 15",{anchor:"middle",size:7,fill:kt})+te(120,144,"Le refus est un moment d\u2019analyse",{anchor:"middle",size:7,upper:!1,weight:700,fill:Vt})),"R\xE8glements et normes":ut(zs(10,24,50,72,"CSTC","R\xE8glement")+zs(68,24,50,72,"Z150.3","Norme CSA")+zs(126,24,50,72,"B30.22","Norme ASME")+`<rect x="184" y="24" width="48" height="72" fill="#fff" stroke="${F}" stroke-width="1"/>`+te(208,36,"Tableau",{anchor:"middle",size:6.5,weight:800})+[0,1,2,3,4].map(i=>`<rect x="${189+i*8}" y="${88-(40-i*7)}" width="6" height="${40-i*7}" fill="${Vt}"/>`).join("")+te(208,107,"Fabricant",{anchor:"middle",size:6.5,weight:700})+te(120,140,"Chantier : CSTC \xB7 ailleurs : RSST",{anchor:"middle",size:7,weight:700,fill:Vt}))},Ql={"Contact avec une ligne \xE9lectrique : que faire":ut(`<rect x="40" y="132" width="196" height="4" fill="${je}" opacity=".35"/><path d="M40 128 V140" stroke="${je}" stroke-width="1.2" stroke-dasharray="2 2"/>`+lu()+Rt(2,238,136)+yn(24,136,26)+ii(34,100)+Qe(150,146,58,146,{c:je,w:1.2})+te(54,149,"10 m",{anchor:"end",size:7.5,weight:800,fill:je,upper:!1})+te(120,156,"Personne \xE0 moins de 10 m \xB7 feu : sauter pieds joints",{anchor:"middle",size:6.2,upper:!1,weight:700})),"\xC9lingues et accessoires":ut([[52,26,60,!0,"60\xB0"],[166,70,30,!1,"30\xB0"]].map(([i,e,t,n,s])=>{let r=104-e,a=ae(r/Math.tan(t*Math.PI/180));return`<path d="M${i} 12 V${e-6}" stroke="${kt}" stroke-width=".8"/><path d="M${i} ${e-6} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${F}" stroke-width="1.1" fill="none"/><path d="M${i} ${e} L${i-a} 104 M${i} ${e} L${i+a} 104" stroke="${n?rt:je}" stroke-width="1.8"/><rect x="${i-a-4}" y="104" width="${2*a+8}" height="16" fill="${nn}" stroke="${F}"/><path d="M${i+a-16} 104 A16 16 0 0 0 ${ae(i+a-16*Math.cos(t*Math.PI/180))} ${ae(104-16*Math.sin(t*Math.PI/180))}" stroke="${F}" stroke-width=".8"/>`+te(i+a-24,100,s,{size:7,weight:800,upper:!1,anchor:"end"})+(n?ii(i+30,34):Hn(i+40,44))+te(i,136,n?"60\xB0 ou plus":"Chaque \xE9lingue",{anchor:"middle",size:7,weight:800,fill:n?rt:je,upper:!1})+te(i,146,n?"Force normale":"porte toute la charge",{anchor:"middle",size:6.5,weight:700,fill:n?rt:je,upper:!1})}).join("")),"Gestes interdits":ut(`<path d="M40 8 V40" stroke="${kt}" stroke-width=".8"/><path d="M40 40 L26 56 M40 40 L54 56" stroke="${F}" stroke-width=".8"/><rect x="22" y="56" width="36" height="12" fill="${nn}" stroke="${F}"/>`+yn(40,56,22)+Hn(64,30)+Rt(4,76,104)+te(40,122,"Personne",{anchor:"middle",size:6.5,weight:800})+te(40,132,"sur la charge",{anchor:"middle",size:6.2,upper:!1})+`<path d="M104 14 L130 14" stroke="${Nt}" stroke-width="4"/><path d="M118 14 L146 88" stroke="${kt}" stroke-width=".9"/><rect x="142" y="88" width="22" height="16" fill="${nn}" stroke="${F}"/><path d="M118 14 V104" stroke="${ln}" stroke-dasharray="3 2"/>`+Qe(168,96,146,96,{c:je})+Hn(156,50)+Rt(84,156,104)+te(120,122,"Traction",{anchor:"middle",size:6.5,weight:800})+te(120,132,"de c\xF4t\xE9",{anchor:"middle",size:6.2,upper:!1})+`<rect x="170" y="80" width="44" height="12" fill="#8a7458" stroke="${F}"/><rect x="214" y="70" width="18" height="22" fill="${ur}" stroke="${F}"/><circle cx="182" cy="96" r="6" fill="${F}"/><circle cx="222" cy="96" r="6" fill="${F}"/><path d="M206 80 L196 44 L176 40" stroke="${Nt}" stroke-width="3.5" stroke-linecap="round"/><path d="M176 40 V62" stroke="${kt}" stroke-width=".8"/><rect x="170" y="62" width="12" height="9" fill="${nn}" stroke="${F}"/>`+Qe(196,112,232,112,{c:je})+Hn(220,48)+Rt(164,238,102)+te(200,122,"Rouler",{anchor:"middle",size:6.5,weight:800})+te(200,132,"grue sortie",{anchor:"middle",size:6.2,upper:!1})+te(120,152,"Levage vertical, camion arr\xEAt\xE9 et stabilis\xE9",{anchor:"middle",size:7,upper:!1,weight:700,fill:Vt})),"Planifier le levage":(()=>{let i=mn(4,134,10,{a1:.55,a2:-.3,len2:5.8,drop:3.4,load:[1.2,1.2]});return ut(i.s+Rt(2,238,134)+Qe(i.hook[0],22,i.axis,22,{c:Vt,both:!0})+`<path d="M${i.axis} 18 V134 M${i.hook[0]} 18 V${i.hook[1]-30}" stroke="${Vt}" stroke-width=".6" stroke-dasharray="3 2"/>`+te((i.axis+i.hook[0])/2,15,"Port\xE9e",{anchor:"middle",size:7,fill:Vt,weight:800})+`<rect x="164" y="16" width="70" height="52" fill="${_n}" stroke="${F}"/>`+["Poids","Port\xE9e","D\xE9p\xF4t","Tableau"].map((e,t)=>te(170,28+t*11,e,{size:6.5,weight:800})+`<path class="th-draw" d="M218 ${25+t*11} l3 3 6 -6" stroke="${rt}" stroke-width="1.5"/>`).join(""))})(),"Zone de travail et \xC9PI":(()=>{let i=[];for(let e=0;e<14;e++){let t=e/14*Math.PI*2;i.push([92+Math.cos(t)*70,80+Math.sin(t)*60])}return ut(`<ellipse cx="92" cy="80" rx="62" ry="52" fill="#fdeaea" stroke="${je}" stroke-dasharray="4 3"/><rect x="52" y="70" width="90" height="20" fill="#8a7458" stroke="${F}"/><rect x="142" y="70" width="22" height="20" fill="${ur}" stroke="${F}"/><g class="cg-sweep" style="transform-origin:130px 80px"><path d="M130 80 L72 44" stroke="${Nt}" stroke-width="5" stroke-linecap="round"/></g><circle cx="130" cy="80" r="4" fill="${F}"/>`+i.map(([e,t])=>`<path d="M${ae(e)} ${ae(t-4)} l3 7 h-6 z" fill="${Ns}" stroke="${F}" stroke-width=".5"/>`).join("")+te(92,154,"Zone de danger",{anchor:"middle",size:7.5,weight:800,fill:je})+["Casque","Bottes","Gants","Lunettes","Dossard"].map((e,t)=>`<rect x="176" y="${22+t*24}" width="58" height="19" fill="${_n}" stroke="${F}" stroke-width=".8"/>`+te(181,35+t*24,e,{size:6.5,weight:700})+`<path d="M222 ${29+t*24} l2.5 2.5 5 -5" stroke="${rt}" stroke-width="1.4"/>`).join(""))})(),"Lignes \xE9lectriques":(()=>{let i=mn(2,136,8.5,{a1:.9,a2:-.25,len2:6.2,drop:2.5});return ut(`<rect x="160" y="2" width="76" height="60" fill="${je}" opacity=".1"/><path d="M160 2 V62 H236" stroke="${je}" stroke-dasharray="3 2"/><path d="M222 22 V136" stroke="${F}" stroke-width="3"/><path d="M210 28 h24" stroke="${F}" stroke-width="2"/><path d="M184 28 Q205 31 222 28 M184 33 Q205 36 222 33" stroke="${F}" stroke-width="1.1"/>`+ba(196,38,.8)+Qe(160,70,184,70,{c:je,both:!0})+te(172,82,"3 m",{anchor:"middle",size:8,weight:800,fill:je})+i.s+Rt(2,238,136)+ii(i.tip[0]-4,i.tip[1]-12)+te(120,153,"Moins de 125 000 V : 3 m (CSTC, art. 5.2.1)",{anchor:"middle",size:6.5,upper:!1,weight:700}))})(),Stabilisateurs:ut(`<rect x="84" y="40" width="72" height="44" fill="${ur}" stroke="${F}"/><rect x="78" y="84" width="84" height="10" fill="${kt}" stroke="${F}"/><circle cx="96" cy="106" r="11" fill="${F}"/><circle cx="144" cy="106" r="11" fill="${F}"/><rect x="64" y="86" width="112" height="8" fill="${Nt}" stroke="${F}"/><rect x="26" y="87" width="50" height="6" fill="#8e2a20" stroke="${F}" stroke-width=".6"/><rect x="24" y="84" width="9" height="20" fill="${Nt}" stroke="${F}" stroke-width=".6"/><rect x="26" y="100" width="5" height="12" fill="#ccc" stroke="${F}" stroke-width=".5"/><rect x="20" y="111" width="17" height="4" fill="${F}"/><rect x="164" y="87" width="50" height="6" fill="#8e2a20" stroke="${F}" stroke-width=".6"/><rect x="207" y="84" width="9" height="20" fill="${Nt}" stroke="${F}" stroke-width=".6"/><rect x="209" y="100" width="5" height="12" fill="#ccc" stroke="${F}" stroke-width=".5"/><rect x="203" y="111" width="17" height="4" fill="${F}"/><rect x="14" y="115" width="29" height="4" fill="#3f4a52"/><rect x="197" y="115" width="29" height="4" fill="#3f4a52"/>`+Rt(4,236,119)+qi(44,66,1)+Qe(58,78,34,78,{c:Vt})+qi(194,60,2)+Qe(226,70,226,84,{c:Vt})+te(120,140,"1. Sortir \xE0 l\u2019horizontale \xB7 2. Descendre au sol",{anchor:"middle",size:6.8,upper:!1,weight:700})),"Capacit\xE9 du sol et calage":ut([[60,"Sans calage",10,!0],[180,"Avec calage",40,!1]].map(([i,e,t,n])=>`<rect x="${i-5}" y="30" width="10" height="56" fill="#ccc" stroke="${F}"/><rect x="${i-12}" y="86" width="24" height="5" fill="${F}"/>`+(n?"":`<rect x="${i-t}" y="91" width="${t*2}" height="7" fill="#3f4a52"/>`)+Qe(i,12,i,28,{c:F,w:2})+te(i+8,16,"60 kN",{size:7,weight:800,upper:!1})+`<path d="M${i-(n?12:t)} ${n?91:98} q${n?12:t} ${n?24:8} ${n?24:t*2} 0" fill="${n?"#f3c7c2":"#d8ecd9"}" stroke="${n?je:rt}" stroke-width=".8"/>`+te(i,136,e,{anchor:"middle",size:7.5,weight:800,fill:n?je:rt})).join("")+`<path d="M4 98 H236" stroke="${F}" stroke-width="1.2"/>`+te(120,152,"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2",{anchor:"middle",size:7,upper:!1,weight:700})),"Vent et m\xE9t\xE9o":(()=>{let i=mn(2,136,10,{a1:.8,a2:-.3,len2:5.2,drop:3,hookOn:!1}),[e,t]=i.tip;return ut(i.s+Rt(2,238,136)+`<g class="th-wobble" style="transform-origin:${e}px ${t}px"><path d="M${e} ${t} L${e+6} ${t+40}" stroke="${kt}" stroke-width=".8"/><rect x="${e-12}" y="${t+40}" width="36" height="22" fill="${nn}" stroke="${F}"/></g>`+[40,56,72].map(n=>Qe(176,n,222,n+4,{c:Vt,w:1.4})).join("")+te(200,30,"Vent",{anchor:"middle",size:8,weight:800,fill:Vt})+te(120,153,"Limite : manuel du fabricant",{anchor:"middle",size:7,upper:!1,weight:700}))})(),"Limiteur de moment de charge":ut([["Vert",rt,"Dans la capacit\xE9"],["Jaune",$t,"Vers 90 %"],["Rouge",je,"Capacit\xE9 atteinte"]].map(([i,e,t],n)=>`<circle class="${n===2?"th-blink":""}" cx="36" cy="${36+n*42}" r="13" fill="${e}" stroke="${F}" stroke-width="1.2"/>`+te(58,34+n*42,i,{size:9,weight:800})+te(58,46+n*42,t,{size:7,upper:!1,fill:kt})).join("")+`<rect x="150" y="22" width="78" height="112" fill="${_n}" stroke="${F}"/>`+te(189,36,"Charge / capacit\xE9",{anchor:"middle",size:6,weight:800})+`<rect x="170" y="46" width="20" height="78" fill="#eee" stroke="${F}" stroke-width=".7"/><rect x="170" y="54" width="20" height="70" fill="${$t}"/><path d="M166 53.8 h28" stroke="${je}" stroke-width="1.2"/>`+te(196,57,"90 %",{size:6.5,fill:je,weight:800,upper:!1})+te(196,49,"100 %",{size:6.5,weight:800,upper:!1})),"Tableau de charge":ut(`<rect x="12" y="14" width="216" height="112" fill="${_n}" stroke="${F}"/>`+[[3,7200],[5,4500],[7,3150],[9,2350],[11,1800],[13,1400]].map(([i,e],t)=>{let n=26+t*33,s=e/7200*74;return`<rect x="${n}" y="${110-s}" width="24" height="${s}" fill="${Vt}" opacity="${ae(1-t*.1)}"/>`+te(n+12,106-s,`${e}`,{anchor:"middle",size:6,weight:800,upper:!1})+te(n+12,120,`${i} m`,{anchor:"middle",size:6.5,upper:!1})}).join("")+Qe(40,138,200,138,{c:F})+te(120,153,"Port\xE9e plus grande : capacit\xE9 plus petite",{anchor:"middle",size:7,upper:!1,weight:700})),"Position de l'op\xE9rateur":ut([[60,!0],[180,!1]].map(([i,e])=>`<rect x="${i-40}" y="26" width="80" height="26" fill="#8a7458" stroke="${F}"/><circle cx="${i}" cy="39" r="5" fill="${Nt}" stroke="${F}"/><rect x="${i-8}" y="52" width="16" height="5" fill="${kt}"/><circle cx="${i}" cy="66" r="5" fill="${Ns}" stroke="${F}"/><circle cx="${i}" cy="66" r="2.5" fill="${$t}"/>`+(e?`<path d="M${i} 39 L${i+46} 70" stroke="${Nt}" stroke-width="4"/><rect x="${i+40}" y="68" width="14" height="10" fill="${nn}" stroke="${F}"/>${Qe(i,74,i,102,{c:rt})}${te(i,116,"Chemin libre",{anchor:"middle",size:6.5,weight:700,fill:rt})}${ii(i+30,98)}`:`<path d="M${i} 39 L${i-10} 74" stroke="${Nt}" stroke-width="4"/><rect x="${i-18}" y="72" width="14" height="10" fill="${nn}" stroke="${F}"/>${Qe(i-24,70,i-9,68,{c:je})}<rect x="${i-40}" y="80" width="80" height="6" fill="${kt}"/>${te(i,100,"Mur derri\xE8re",{anchor:"middle",size:6.5,weight:700,fill:je})}${Hn(i+30,98)}`)).join("")+te(120,145,"La charge ne vient jamais vers vous",{anchor:"middle",size:7,upper:!1,weight:700})),"Personne sous la charge":(()=>{let i=mn(2,134,10,{a1:.85,a2:-.25,len2:5.2,drop:1.4,load:[1.4,.8,"#9da3a6"]});return ut(`<rect x="${i.hook[0]-14}" y="${i.hook[1]}" width="28" height="${ae(134-i.hook[1])}" fill="${je}" opacity=".1"/>`+i.s+Rt(2,238,134)+`<path d="M${i.hook[0]-14} 134 V${i.hook[1]} M${i.hook[0]+14} 134 V${i.hook[1]}" stroke="${je}" stroke-dasharray="3 2"/>`+yn(212,134,30)+ii(224,96)+te(120,153,"Personne sous la charge, m\xEAme sur le plateau",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Fuites hydrauliques":ut(`<rect x="20" y="62" width="120" height="16" rx="8" fill="${F}"/><path class="th-blink" d="M84 62 q2 -6 6 -42" stroke="#b07800" stroke-width=".9"/><g transform="rotate(-8 117 40)"><rect x="100" y="16" width="34" height="46" fill="${nn}" stroke="${F}"/>${te(117,42,"Carton",{anchor:"middle",size:6,weight:800})}</g>`+ii(150,36)+`<g transform="translate(176 80)"><path d="M0 0 c6 -14 20 -14 26 0 v16 h-26 z" fill="${fr}" stroke="${F}"/></g>`+Hn(204,72)+te(120,116,"Un jet fin perce la peau",{anchor:"middle",size:7.5,upper:!1,weight:700})+te(120,132,"Injection : \xE0 l\u2019h\xF4pital tout de suite",{anchor:"middle",size:7.5,upper:!1,weight:800,fill:je})),"Acc\xE8s au plateau":ut(`<rect x="40" y="50" width="160" height="12" fill="#8a7458" stroke="${F}"/><rect x="40" y="62" width="160" height="8" fill="${kt}"/><path d="M120 62 V128 M138 62 V128" stroke="${F}" stroke-width="1.6"/><path d="M118 92 h22 M118 118 h22" stroke="${F}" stroke-width="3"/><path d="M118 16 V62" stroke="${$t}" stroke-width="3"/>`+Rt(4,236,128)+`<g stroke="${F}" stroke-linecap="round"><path d="M132 80 L119 30 M132 82 L119 52" stroke-width="2"/><rect x="128" y="64" width="9" height="22" rx="2" fill="${Ns}"/><circle cx="133" cy="58" r="5" fill="${fr}"/><path d="M128 56 a5 5 0 0 1 10 0 z" fill="${$t}"/><path d="M131 86 L121 92 M135 86 L139 118" stroke-width="2.6"/></g>`+[[119,30],[119,52],[121,92]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="5" stroke="${rt}" stroke-width="1.4"/>`).join("")+te(160,92,"3 points",{size:8.5,weight:800,fill:rt})+te(160,103,"d\u2019appui",{size:8.5,weight:800,fill:rt})),"Cargaison et arrimage":ut(`<rect x="20" y="90" width="200" height="10" fill="#8a7458" stroke="${F}"/><rect x="40" y="54" width="50" height="36" fill="#9da3a6" stroke="${F}"/><rect x="110" y="40" width="20" height="50" fill="${nn}" stroke="${F}"/><rect x="103" y="82" width="7" height="8" fill="${F}"/><rect x="130" y="82" width="7" height="8" fill="${F}"/><rect x="150" y="62" width="56" height="28" fill="#9da3a6" stroke="${F}"/><path d="M36 100 L44 54 H86 L94 100" stroke="${$t}" stroke-width="2"/><path d="M146 100 L154 62 H202 L210 100" stroke="${$t}" stroke-width="2"/>`+[[42,56,1],[88,56,-1],[152,64,1],[204,64,-1]].map(([i,e,t])=>`<path d="M${i} ${e+7} v-7 h${7*t}" stroke="${F}" stroke-width="2.2"/>`).join("")+te(120,120,"Pi\xE8ces bloqu\xE9es, sangles et coins de protection",{anchor:"middle",size:6.8,upper:!1,weight:700})+te(120,134,"Norme 10, Code canadien de s\xE9curit\xE9",{anchor:"middle",size:6.5,fill:kt,upper:!1})),"D\xE9poser la charge":(()=>{let i=mn(2,134,9,{a1:.6,a2:-.25,len2:5.4,drop:3.3,load:[1.4,.9]});return ut(i.s+Rt(2,238,134)+`<rect x="${i.hook[0]-10}" y="130" width="6" height="4" fill="${nn}" stroke="${F}" stroke-width=".5"/><rect x="${i.hook[0]+4}" y="130" width="6" height="4" fill="${nn}" stroke="${F}" stroke-width=".5"/><rect x="176" y="50" width="58" height="84" fill="${Q0}" stroke="${F}"/><path d="M172 50 h66" stroke="${F}" stroke-width="2"/>`+Hn(205,36)+te(205,74,"Toit :",{anchor:"middle",size:6.5,weight:800})+te(205,84,"pas sans plan",{anchor:"middle",size:6,upper:!1})+te(90,153,"Au sol, sur des madriers",{anchor:"middle",size:7,upper:!1,weight:700,fill:rt}))})(),"Inspection quotidienne":(()=>{let i=mn(14,120,11,{a1:.8,a2:-.45,len2:4.6,drop:2.4}),e=[[i.hook[0],i.hook[1]-4,1],[i.axis-18,92,2],[i.axis-22,58,3],[i.axis+8,104,4],[18,112,5]];return ut(i.s+Rt(4,236,120)+e.map(([t,n,s])=>`<circle cx="${t}" cy="${n}" r="7" stroke="${Vt}" stroke-width="1.4"/>`+qi(t+6,n-15,s)).join("")+te(120,139,"1 crochet \xB7 2 v\xE9rins et boyaux \xB7 3 fl\xE8ches et axes",{anchor:"middle",size:6.2,upper:!1,weight:700})+te(120,151,"4 commandes et arr\xEAt d\u2019urgence \xB7 5 stabilisateurs",{anchor:"middle",size:6.2,upper:!1,weight:700}))})(),"Inspection p\xE9riodique et annuelle":ut(`<rect x="20" y="22" width="96" height="106" fill="${_n}" stroke="${F}"/>`+te(68,37,"Registre",{anchor:"middle",size:8,weight:800})+[0,1,2,3,4,5].map(i=>`<path d="M30 ${52+i*12} h52" stroke="${F}" stroke-width=".5"/><path d="M90 ${48+i*12} l3 3 5 -5" stroke="${rt}" stroke-width="1.3"/>`).join("")+`<circle cx="170" cy="68" r="30" fill="#fff" stroke="${F}" stroke-width="2"/><path d="M191 89 l20 20" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M148 68 h44 M170 46 v44" stroke="${Nt}" stroke-width="6"/><path d="M163 61 l14 14 M177 61 l-14 14" stroke="${F}" stroke-width=".8"/>`+te(170,140,"Soudures, axes, boulons",{anchor:"middle",size:7,upper:!1,weight:700})),"Limiteur de port\xE9e":(()=>{let i=mn(2,136,8.5,{a1:.9,a2:-.3,len2:6,drop:2});return ut(`<path d="M${i.axis} 136 V22 H164 V136" fill="${Vt}" opacity=".12"/><path d="M164 18 V136" stroke="${Vt}" stroke-width="1.4"/><path d="M222 22 V136" stroke="${F}" stroke-width="3"/><path d="M190 30 H222 M190 35 H222" stroke="${F}"/>`+ba(198,40,.8)+i.s+Rt(2,238,136)+te(164,14,"Limite r\xE9gl\xE9e",{anchor:"middle",size:7,weight:800,fill:Vt}))})()},ec={poste:ut(`<rect x="20" y="40" width="130" height="30" fill="#8a7458" stroke="${F}"/><circle cx="85" cy="55" r="7" fill="${Nt}" stroke="${F}"/><path d="M85 55 L126 102" stroke="${Nt}" stroke-width="6"/><circle cx="134" cy="110" r="16" fill="${F}"/><circle cx="134" cy="110" r="7" fill="#b8bec4"/><rect x="96" y="70" width="30" height="6" fill="${kt}"/><circle cx="110" cy="86" r="6" fill="${Ns}" stroke="${F}"/><circle cx="110" cy="86" r="3" fill="${$t}"/>`+Qe(150,124,126,96,{c:je,w:1.6})+Hn(168,86)+te(120,148,"Vue de dessus : la charge vient vers le poste",{anchor:"middle",size:6.6,upper:!1,weight:700})),fourches:(()=>{let i=mn(2,136,10,{a1:1,a2:-.6,len2:4.2,drop:1.2,hookOn:!1}),[e,t]=i.tip;return ut(i.s+Rt(2,238,136)+`<path d="M${e} ${t} V${t+16} H${e+18}" stroke="${F}" stroke-width="1.6"/><g class="cg-fall"><rect x="${e+1}" y="${t+3}" width="18" height="12" fill="#9da3a6" stroke="${F}"/></g>`+yn(e+10,120,24)+Qe(e+26,t+6,e+26,t+36,{c:je})+Hn(e+40,t+20)+te(120,153,"Personne sur le plateau, sous la charge",{anchor:"middle",size:6.6,upper:!1,weight:700}))})(),ligne:ut(lu()+Rt(2,238,136)+yn(212,136,26)+Hn(226,98)+te(120,153,"D\xE9chargement sous une ligne sous tension",{anchor:"middle",size:6.6,upper:!1,weight:700})),balancier:ut(`<path d="M150 10 L70 40" stroke="${F}" stroke-width="4"/><path d="M70 40 V70" stroke="${kt}"/><rect x="66" y="66" width="8" height="6" fill="${$t}" stroke="${F}" stroke-width=".6"/><path d="M70 72 L100 96 M70 72 L166 96" stroke="${F}" stroke-width=".8"/><rect x="96" y="96" width="74" height="22" fill="${nn}" stroke="${F}"/><circle cx="133" cy="107" r="3.5" fill="${$t}" stroke="${F}"/><path d="M70 72 V130" stroke="${ln}" stroke-dasharray="3 2"/><path d="M133 107 V130" stroke="${je}" stroke-dasharray="3 2"/>`+Qe(126,126,80,126,{c:je,w:1.6})+Rt(4,236,130)+yn(38,130,30)+te(120,150,"Crochet d\xE9cal\xE9 : la charge part vers le crochet",{anchor:"middle",size:6.6,upper:!1,weight:700}))},Ne=120,dr=150,Z=dr-64+18;function on(i="",e=""){let t=dr-64;return`<g stroke="${F}" stroke-width="1" stroke-linecap="round"><path d="M${Ne-5} ${dr} L${Ne-3} ${t+38} M${Ne+5} ${dr} L${Ne+3} ${t+38}" stroke-width="3.2"/><rect x="${Ne-7}" y="${t+14}" width="14" height="25" rx="3" fill="${Ns}"/><path d="M${Ne-7} ${t+24} h14 M${Ne-7} ${t+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${Ne}" cy="${t+7}" r="5.2" fill="${fr}"/><path d="M${Ne-6.5} ${t+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${$t}"/><path d="M${Ne-8} ${t+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${i}</g></g>${e}`}var hr=(i,e)=>`<circle cx="${i}" cy="${e}" r="2.8" fill="${fr}" stroke="${F}" stroke-width=".8"/>`,jl=(i,e)=>`<path d="M${i-6} ${e} a6 3.5 0 1 0 6 -3.5" stroke="${ln}" stroke-width="1.2" fill="none"/>`+_a(i,e-3.5,1,0,ln,4),Us=(i,e,t,n)=>hr(i,e)+`<path d="M${i} ${e} l${t} ${n}" stroke="${F}" stroke-width="1.8" stroke-linecap="round"/>`,Zt=Ne-7,ye=Ne+7,Gi=`<path d="M${Zt} ${Z} L${Zt-5} ${Z+22}"/>`,ev={principal:()=>on(`<path d="M${ye} ${Z} L${ye+10} ${Z-10} L${Ne+3} ${Z-25}"/>`+Gi,hr(Ne+2,Z-27)+Qe(Ne+20,Z-34,Ne+7,Z-29,{c:ln})+te(Ne+22,Z-33,"\xD7 2",{size:7,fill:ln,upper:!1})),auxiliaire:()=>on(`<path d="M${ye} ${Z} L${ye+14} ${Z+8} L${ye+14} ${Z-14}"/><path d="M${Zt} ${Z} L${Ne} ${Z+14} L${ye+12} ${Z+9}"/>`,hr(ye+14,Z-16)+Qe(ye+30,Z+16,ye+17,Z+10,{c:ln})+te(ye+26,Z+26,"\xD7 2",{size:7,fill:ln,upper:!1})),monter:()=>on(`<path d="M${ye} ${Z} L${ye+14} ${Z+12} L${ye+14} ${Z-12}"/>`+Gi,`<path d="M${ye+14} ${Z-12} v-7" stroke="${F}" stroke-width="1.6" stroke-linecap="round"/>`+jl(ye+14,Z-24)+Qe(ye+30,Z,ye+30,Z-26,{c:rt})),descendre:()=>on(`<path d="M${ye} ${Z} L${ye+16} ${Z+26}"/>`+Gi,`<path d="M${ye+16} ${Z+26} l2 7" stroke="${F}" stroke-width="1.6" stroke-linecap="round"/>`+jl(ye+19,Z+40)+Qe(ye+34,Z+8,ye+34,Z+34,{c:rt})),lentement:()=>on(`<path d="M${ye} ${Z} L${ye+14} ${Z+12} L${ye+14} ${Z-12}"/><path d="M${Zt} ${Z} L${Ne+2} ${Z+6} L${ye+10} ${Z-4}"/>`,`<path d="M${ye+14} ${Z-12} v-7" stroke="${F}" stroke-width="1.6" stroke-linecap="round"/><path d="M${ye+6} ${Z-4} h14" stroke="${F}" stroke-width="2.4" stroke-linecap="round"/>`+jl(ye+14,Z-24)+te(ye+30,Z-2,"Lent",{size:7,fill:ln})),leverfleche:()=>on(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Gi,Us(ye+36,Z,0,-7)+Qe(ye+46,Z-2,ye+46,Z-24,{c:rt})),baisserfleche:()=>on(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Gi,Us(ye+36,Z,0,7)+Qe(ye+46,Z-4,ye+46,Z+18,{c:rt})),rotation:()=>on(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Gi,hr(ye+36,Z)+`<path d="M${ye+38} ${Z} h7" stroke="${F}" stroke-width="1.6" stroke-linecap="round"/>`+Qe(ye+32,Z-12,ye+58,Z-12,{c:rt})),sortir:()=>on(`<path d="M${ye} ${Z} L${ye+4} ${Z+16} L${Ne+7} ${Z+16}"/><path d="M${Zt} ${Z} L${Zt-4} ${Z+16} L${Ne-7} ${Z+16}"/>`,Us(Ne+8,Z+16,7,0)+Us(Ne-8,Z+16,-7,0)+Qe(Ne+18,Z+4,Ne+36,Z+4,{c:rt})+Qe(Ne-18,Z+4,Ne-36,Z+4,{c:rt})),rentrer:()=>on(`<path d="M${ye} ${Z} L${ye+10} ${Z+16} L${Ne+13} ${Z+16}"/><path d="M${Zt} ${Z} L${Zt-10} ${Z+16} L${Ne-13} ${Z+16}"/>`,Us(Ne+14,Z+16,-7,0)+Us(Ne-14,Z+16,7,0)+Qe(Ne+38,Z+4,Ne+20,Z+4,{c:rt})+Qe(Ne-38,Z+4,Ne-20,Z+4,{c:rt})),arret:()=>on(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Gi,Qe(ye+22,Z-10,ye+46,Z-10,{c:je,both:!0})),urgence:()=>on(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/><path d="M${Zt} ${Z} L${Zt-34} ${Z}"/>`,Qe(ye+20,Z-10,ye+44,Z-10,{c:je,both:!0})+Qe(Zt-44,Z-10,Zt-20,Z-10,{c:je,both:!0})),tout:()=>on(`<path d="M${ye} ${Z} L${ye+4} ${Z+16} L${Ne+2} ${Z+19}"/><path d="M${Zt} ${Z} L${Zt-4} ${Z+16} L${Ne-2} ${Z+19}"/>`,hr(Ne,Z+19)+te(Ne+22,Z+22,"Tout",{size:7,fill:je,weight:800})),distance:()=>on(`<path d="M${ye} ${Z} L${ye+4} ${Z+14} L${Ne+12} ${Z+12}"/><path d="M${Zt} ${Z} L${Zt-4} ${Z+14} L${Ne-12} ${Z+12}"/>`,`<path d="M${Ne+13} ${Z+6} v12 M${Ne-13} ${Z+6} v12" stroke="${F}" stroke-width="2.4" stroke-linecap="round"/>`+Qe(Ne-10,Z-2,Ne+10,Z-2,{c:ln,both:!0,s:3.5}))},Ma=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${dr} H198" stroke="${F}" stroke-width="1.2"/>${ev[i]()}</svg>`,ks=(i,e)=>`<svg class="th-svg" viewBox="0 0 240 120" fill="none" stroke-linejoin="round" role="img" aria-label="${e}">${i}</svg>`,Bn=(i,e,t,n)=>`<path d="M${i} ${e} L${t} ${n}" stroke="${F}" stroke-width=".6"/><circle cx="${i}" cy="${e}" r="1.4" fill="${F}"/>`,cu=[(()=>{let n=mn(64,108,13.5,{a1:.75,a2:-.55,len2:4.4,drop:1.6}),s=64+(5.85-Math.cos(.75)*2.2)*13.5,r=108-(3.1+Math.sin(.75)*2.2)*13.5;return ks(Rt(6,234,108)+n.s+Bn(ae(s),ae(r),150,22)+te(152,22,"Grue",{size:9})+Bn(94,108-19.5,30,72)+te(8,68,"Plateau",{size:9})+Bn(64+5.85*13.5,105,162,112)+te(164,118,"Stabilisateurs",{size:8}),"Vue d'ensemble du camion-grue")})(),(()=>{let i=mn(40,104,18,{a1:.06,a2:3.05,len2:3.6,stab:!1,hookOn:!1});return ks(Rt(6,234,104)+i.s+Bn(196,56,206,28)+te(188,24,"Cabine",{size:9})+Bn(80,79,60,50)+te(26,46,"Plateau",{size:9})+Bn(120,84,130,112)+te(134,116,"Ch\xE2ssis",{size:8}),"Camion porteur")})(),(()=>{let i=mn(-12,146,20,{a1:.7,a2:-.5,len2:3.4,hookOn:!1}),e=i.axis;return ks(i.s+`<ellipse cx="${e}" cy="86" rx="22" ry="5" stroke="${ln}" stroke-width="1.3"/>`+_a(e+21,87.5,1,.4,ln,5)+te(e-26,104,"Colonne",{size:9,anchor:"end"})+te(232,16,"Fl\xE8ches",{size:9,anchor:"end"})+te(232,27,"articul\xE9es",{size:9,anchor:"end"}),"Grue articul\xE9e")})(),ks(Rt(6,234,112)+`<rect x="28" y="12" width="150" height="9" fill="${Nt}" stroke="${F}" stroke-width=".8"/><circle cx="40" cy="16.5" r="7" fill="${_n}" stroke="${F}"/><circle cx="40" cy="16.5" r="2.5" fill="${F}"/><circle cx="170" cy="16.5" r="5" fill="${_n}" stroke="${F}"/><path d="M40 9.5 H170 M175 16.5 V48" stroke="${kt}" stroke-width="1"/><rect x="170" y="48" width="10" height="10" fill="${$t}" stroke="${F}" stroke-width=".8"/><path d="M175 58 v4 c0 4 -5 5 -5 9 c0 3 5 4 7.5 1" stroke="${F}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M175 70 L150 88 M175 70 L200 88" stroke="${F}" stroke-width=".9"/><rect x="144" y="88" width="62" height="24" fill="${nn}" stroke="${F}"/>`+Qe(218,96,218,64,{c:rt,w:1.6,s:6})+Bn(40,24,30,40)+te(8,50,"Treuil",{size:9})+Bn(170,62,126,58)+te(86,62,"Crochet",{size:9})+Bn(160,80,120,86)+te(76,90,"\xC9lingues",{size:9}),"Levage"),ks(Rt(6,234,108)+`<rect x="10" y="40" width="90" height="22" fill="${kt}" stroke="${F}"/>`+te(16,55,"Ch\xE2ssis",{size:8,fill:"#fff"})+`<rect x="100" y="44" width="92" height="12" fill="${Nt}" stroke="${F}"/><rect x="182" y="44" width="12" height="46" fill="${Nt}" stroke="${F}"/><rect x="174" y="90" width="28" height="5" fill="${F}"/><rect x="164" y="95" width="48" height="13" fill="${nn}" stroke="${F}"/>`+Qe(120,34,172,34,{c:rt,w:1.6,s:6})+Qe(212,52,212,84,{c:rt,w:1.6,s:6})+te(104,24,"Sortir",{size:8,fill:rt})+Bn(186,101,150,84)+te(96,84,"Calage",{size:9}),"Stabilisation"),ks(`<rect x="12" y="62" width="118" height="44" fill="${ur}" stroke="${F}"/>`+[30,54,78,102].map((i,e)=>`<path d="M${i} 62 L${i+(e%2?4:-4)} 30" stroke="${F}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${i+(e%2?4:-4)}" cy="28" r="5" fill="${[je,ln,rt,$t][e]}" stroke="${F}"/>`).join("")+te(20,96,"Leviers",{size:9})+`<rect x="146" y="20" width="58" height="40" rx="3" fill="${F}"/><rect x="151" y="25" width="48" height="22" fill="#cfe8d4"/><path d="M155 42 h14 M155 36 h26" stroke="${rt}" stroke-width="3"/>`+te(175,72,"Limiteur",{size:8.5,anchor:"middle"})+`<circle cx="214" cy="96" r="12" fill="${$t}" stroke="${F}"/><circle cx="214" cy="96" r="8" fill="${je}" stroke="${F}"/>`+te(198,116,"Arr\xEAt",{size:8,anchor:"middle"}),"Commandes et s\xE9curit\xE9")];var bn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"Lois et responsabilit\xE9s",icon:"loi",goal:"Expliquer ses obligations",min:15,lead:"Objectif : expliquer vos obligations et celles de l\u2019employeur, dire quand exercer le droit de refus et nommer la qualification exig\xE9e.",voice:"Section 1 : les lois et les responsabilit\xE9s. Objectif : expliquer vos obligations et celles de l'employeur, dire quand exercer le droit de refus, et nommer la qualification exig\xE9e."},{tab:"accidents",n:2,title:"\xC9tudes d\u2019accidents",icon:"enquete",goal:"Relier cause et pr\xE9vention",min:25,lead:"Objectif : pour chaque accident r\xE9el, choisir la mesure de pr\xE9vention qui aurait prot\xE9g\xE9 le travailleur.",voice:"Section 2 : les \xE9tudes d'accidents. Chaque cas vient d'un rapport d'enqu\xEAte de la CNESST. Lisez ce qui s'est pass\xE9. Ensuite, choisissez la mesure qui aurait prot\xE9g\xE9 le travailleur."},{tab:"safety",n:3,title:"S\xE9curit\xE9 g\xE9n\xE9rale",icon:"securite",goal:"D\xE9cider si le levage est s\xFBr",min:75,lead:"Objectif : lire le tableau de charge, calculer un calage, choisir la distance d\u2019une ligne \xE9lectrique et d\xE9cider si un levage est s\xE9curitaire.",voice:"Section 3 : la s\xE9curit\xE9 g\xE9n\xE9rale. Objectif : lire le tableau de charge, calculer un calage, choisir la distance d'une ligne \xE9lectrique, et d\xE9cider si un levage est s\xE9curitaire. Chaque vignette pr\xE9sente un risque, puis les r\xE8gles qui le contr\xF4lent."},{tab:"discover",n:4,title:"Le camion-grue",icon:"grue",goal:"Nommer les pi\xE8ces",min:20,lead:"Objectif : nommer les pi\xE8ces du camion-grue, dire \xE0 quoi elles servent et montrer leurs mouvements dans le bon ordre.",voice:"Section 4 : le camion-grue. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le mod\xE8le. Utilisez les boutons de mouvement pour d\xE9ployer les stabilisateurs, tourner la grue, lever les fl\xE8ches et descendre le crochet."},{tab:"signals",n:5,title:"Signaux et communication",icon:"signaux",goal:"Guider l\u2019op\xE9rateur",min:30,lead:"Objectif : faire et reconna\xEEtre les signaux \xE0 bras normalis\xE9s, et guider l\u2019op\xE9rateur par radio.",voice:"Section 5 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Faites le geste debout, avec le groupe. Ensuite, faites le quiz des signaux."},{tab:"synth",n:6,title:"R\xE9vision",icon:"synthese",goal:"V\xE9rifier ses acquis",min:20,lead:"Objectif : r\xE9ussir le quiz de r\xE9vision avec 80 % ou plus, puis v\xE9rifier si vous \xEAtes pr\xEAt pour la pratique.",voice:"Section 6 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les r\xE8gles d'or et v\xE9rifiez si vous \xEAtes pr\xEAt pour la pratique sur un vrai camion-grue."},{tab:"grue",practice:!0,title:"Grue libre",icon:"manette",goal:"Man\u0153uvrer la grue",lead:"Man\u0153uvrez le camion-grue dans une cour. Sortez les stabilisateurs, levez une charge et d\xE9posez-la. Aucun point, aucun exercice impos\xE9.",voice:"Grue libre. Vous \xEAtes au poste de commande, du c\xF4t\xE9 gauche du camion. Sortez d'abord les stabilisateurs. Ensuite, placez le crochet au-dessus d'une charge, accrochez-la et levez-la. Surveillez la port\xE9e et le pourcentage de la capacit\xE9."}];var Wi=i=>bn.find(e=>e.tab===i),tc=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de camion-grue.",path:"Faites les sections dans l'ordre. Chaque section s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e. Activez la narration pour vous guider.",start:"D\xE9buter la section 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un camion-grue.",path:"Chaque section commence par son quiz. Un quiz r\xE9ussi (80 %) termine la section. Si vous \xE9chouez, lisez les vignettes, puis refaites le quiz.",start:"Faire le quiz de la section 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un camion-grue depuis plusieurs ann\xE9es.",path:"Faites d'abord le quiz de r\xE9vision sur toute la mati\xE8re. Si vous le r\xE9ussissez (80 %), toutes les sections s'ouvrent. Revoyez ensuite les sujets de votre choix.",start:"Faire le quiz de r\xE9vision"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les sections sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir la section 1"}],nc=i=>tc.find(e=>e.id===i)||null,Sa="Bienvenue dans la formation sur l'op\xE9ration s\xE9curitaire d'un camion-grue. Une charge suspendue, une fl\xE8che qui tourne et un camion mal stabilis\xE9 peuvent tuer. La formation pr\xE9sente les lois, des accidents r\xE9els, les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du camion-grue en trois dimensions et les signaux \xE0 bras.",hu=[{t:"Pourquoi cette formation",w:"Formation",d:"Un camion-grue l\xE8ve des charges de plusieurs tonnes au-dessus du sol. Une erreur peut **renverser** le camion, faire **tomber** la charge, **\xE9craser** ou **\xE9lectrocuter** une personne.",p:["La loi oblige l'employeur \xE0 vous **former** et \xE0 vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9).","Cette formation donne la **th\xE9orie**. La pratique se fait sur le camion-grue, avec votre formateur.","Le **manuel du fabricant** donne les limites et les m\xE9thodes de votre grue. Lisez le manuel et gardez-le dans le camion.","Apr\xE8s un accident, l'employeur doit prouver qu'il a pris toutes les **pr\xE9cautions raisonnables**. C'est la **diligence raisonnable** : pr\xE9voir les dangers, v\xE9rifier les m\xE9thodes, intervenir.","Une personne qui dirige le travail doit aussi prendre des mesures pour \xE9viter les blessures (Code criminel, art. 217.1)."],img:"Trois sources de r\xE8gles : la loi et les r\xE8glements, les normes, le manuel du fabricant."},{t:"Vos obligations",w:"Travailleur",d:"La s\xE9curit\xE9 n'est pas seulement l'affaire de l'employeur. La loi donne aussi des **obligations au travailleur** (LSST, art. 49).",p:["Prenez connaissance du **programme de pr\xE9vention** qui s'applique \xE0 votre travail.","Prenez les mesures n\xE9cessaires pour **prot\xE9ger votre sant\xE9**, votre s\xE9curit\xE9 et votre int\xE9grit\xE9 physique.","Ne mettez **pas en danger les autres personnes** sur le lieu de travail ou pr\xE8s de celui-ci.","**Participez** \xE0 trouver et \xE0 \xE9liminer les risques d'accident et de maladie."],img:"L'op\xE9rateur prot\xE8ge sa s\xE9curit\xE9 et celle des personnes autour du camion-grue."},{t:"Les obligations de l'employeur",w:"Employeur",d:"L'employeur doit prendre les **mesures n\xE9cessaires** pour prot\xE9ger la sant\xE9 et la s\xE9curit\xE9 du travailleur (LSST, art. 51).",p:["Organiser le travail avec des **m\xE9thodes s\xE9curitaires** (LSST, art. 51, par. 3).","Fournir un **mat\xE9riel s\xE9curitaire** et le garder en bon \xE9tat : inspections et entretien de la grue (LSST, art. 51, par. 7).","**Informer** le travailleur des risques et lui donner la **formation**, l'entra\xEEnement et la **supervision** n\xE9cessaires (LSST, art. 51, par. 9).","Hors d'un chantier de construction, l'employeur **autorise** seulement un op\xE9rateur form\xE9 et \xE9valu\xE9 sur cette grue (CSA Z150.3).","Sur un **chantier de construction**, il faut aussi un **certificat de comp\xE9tence** de la CCQ. Exemple : grutier, ou l'activit\xE9 partag\xE9e \xAB camion-fl\xE8che \xBB pour une grue de 30 t ou moins."],img:"L'employeur fournit une grue s\xE9curitaire, une m\xE9thode de travail et la formation."},{t:"Le droit de refus",w:"Refus",d:"Vous avez le droit de **refuser un travail** si vous avez des motifs raisonnables de croire qu'il vous expose, ou expose une autre personne, \xE0 un **danger** (LSST, art. 12).",p:["**Avisez tout de suite** votre sup\xE9rieur imm\xE9diat. Expliquez le danger (LSST, art. 15).","Restez disponible : on peut vous donner une **autre t\xE2che** pendant l'analyse.","Le refus n'est pas un conflit. C'est le moment d'**analyser la situation** et de trouver une solution s\xE9curitaire.","Exemple : la grue est trop pr\xE8s d'une **ligne \xE9lectrique** et le limiteur de port\xE9e ne fonctionne pas. Vous refusez de lever."],img:"Danger constat\xE9 : l'op\xE9rateur arr\xEAte, avise son sup\xE9rieur imm\xE9diat, puis ils trouvent une solution ensemble."},{t:"R\xE8glements et normes",w:"Normes",d:"Plusieurs textes encadrent le camion-grue. Sur un chantier de construction, le **CSTC** s'applique. Ailleurs, par exemple dans une cour ou chez un client, c'est le **RSST**.",p:["**Code de s\xE9curit\xE9 pour les travaux de construction** : appareils de levage et distances des lignes \xE9lectriques (CSTC, section 3.10 et art. 5.2.1).","**R\xE8glement sur la sant\xE9 et la s\xE9curit\xE9 du travail** : r\xE8gles g\xE9n\xE9rales des lieux de travail hors des chantiers (RSST).","**Normes des grues articul\xE9es** : utilisation, inspection et qualification (CSA Z150.3 et ASME B30.22).","**Normes des grues mobiles** : elles donnent aussi les **signaux \xE0 bras** (CSA Z150 et ASME B30.5).","**Manuel du fabricant** et **tableau de charge** de votre grue : ils donnent les limites exactes de votre appareil."],img:"Les textes \xE0 conna\xEEtre : r\xE8glements (CSTC, RSST), normes (CSA, ASME), manuel et tableau de charge."}],uu=[{t:"Planifier le levage",w:"Planifier",d:"Un levage mal planifi\xE9 oblige \xE0 **improviser** sous la charge. Les surcharges et les renversements commencent souvent ainsi.",p:["Connaissez le **poids de la charge**, plus le poids du moufle et des accessoires.","Trouvez la **port\xE9e** maximale : la distance horizontale entre l'axe de rotation de la grue et la charge.","Choisissez **o\xF9 d\xE9poser** la charge avant de lever. V\xE9rifiez que le tableau de charge le permet.","Placez le camion **le plus pr\xE8s possible** de la charge et du point de d\xE9p\xF4t : moins de port\xE9e, plus de capacit\xE9."],img:"Avant de lever : le poids, la port\xE9e au point de prise et au point de d\xE9p\xF4t."},{t:"Zone de travail et \xC9PI",w:"Zone",d:"La **zone de danger** est l'espace que la fl\xE8che, le crochet et la charge peuvent atteindre. Une personne dans cette zone peut \xEAtre **frapp\xE9e ou \xE9cras\xE9e**.",p:["Portez vos \xC9PI : **casque**, **bottes** de s\xE9curit\xE9, **gants**, **lunettes** de s\xE9curit\xE9 et **dossard** haute visibilit\xE9.","Avant d'installer le camion, **examinez l'endroit** : sol, pente, obstacles, lignes \xE9lectriques, circulation.","**D\xE9limitez la zone** avec des c\xF4nes ou un ruban si des v\xE9hicules ou des pi\xE9tons passent pr\xE8s.","Personne n'entre dans la zone de danger **sans votre accord**."],img:"La zone de danger couvre la rotation compl\xE8te de la fl\xE8che. Des c\xF4nes la d\xE9limitent."},{t:"Lignes \xE9lectriques",w:"\xC9lectricit\xE9",d:"Un contact, ou un **arc \xE9lectrique**, entre la grue et une ligne \xE9lectrique peut **\xE9lectrocuter** l'op\xE9rateur et toute personne qui touche au camion.",p:["Gardez la grue, la charge et le c\xE2ble **hors de la distance d'approche minimale**. Moins de 125 000 V : **3 m** (CSTC, art. 5.2.1).","De 125 000 \xE0 250 000 V : **5 m**. De 250 000 \xE0 550 000 V : **8 m**. Plus de 550 000 V : **12 m** (CSTC, art. 5.2.1).","Placez le camion pour que la fl\xE8che **ne puisse pas atteindre** cette distance, m\xEAme toute d\xE9ploy\xE9e. Sinon, r\xE9glez le **limiteur de port\xE9e**.","**Hors d'un chantier**, par exemple pour une livraison chez un client, respectez les m\xEAmes distances. C'est la bonne pratique.","Tension inconnue ou travail plus pr\xE8s ? Communiquez avec le **distributeur d'\xE9lectricit\xE9**, par exemple Hydro-Qu\xE9bec. Ne levez pas avant sa r\xE9ponse."],img:"Toute la port\xE9e de la fl\xE8che reste \xE0 l'ext\xE9rieur de la distance d'approche minimale.",tool:"lignes"},{t:"Contact avec une ligne \xE9lectrique : que faire",w:"Contact",d:"Apr\xE8s un contact, le camion, la charge et le sol autour du camion **restent sous tension**. Une personne qui touche au camion, ou qui marche pr\xE8s de lui, peut \xEAtre **\xE9lectrocut\xE9e**.",p:["**Restez au poste de commande** si c'est possible. Si la grue r\xE9pond encore, \xE9loignez la fl\xE8che de la ligne.","Faites \xE9loigner **tout le monde \xE0 au moins 10 m**. Personne ne touche au camion ni \xE0 la charge.","Appelez le **911** et **Hydro-Qu\xE9bec**. Attendez la confirmation que la ligne est **hors tension**.","Avec une **t\xE9l\xE9commande**, ne retournez pas au camion. Par exemple, n'allez pas arr\xEAter le moteur.","Quittez le poste seulement s'il y a un **feu**. Sautez **pieds joints**, sans toucher au camion et au sol en m\xEAme temps.","Ensuite, \xE9loignez-vous \xE0 **petits pas**, les pieds coll\xE9s, ou en sautant pieds joints. Ne revenez pas vers le camion."],img:"Personne n'entre \xE0 moins de 10 m du camion. S'il y a un feu, l'op\xE9rateur saute pieds joints, puis s'\xE9loigne \xE0 petits pas."},{t:"Stabilisateurs",w:"Stabilisateurs",d:"Sans stabilisateurs, le camion **se renverse** avec une charge bien plus petite que celle du tableau. Pendant leur sortie, les stabilisateurs peuvent **\xE9craser un pied**.",p:["Sortez les stabilisateurs **au complet**, des **2 c\xF4t\xE9s**, sauf si le tableau de charge pr\xE9voit une autre position.","Les stabilisateurs sortent en 2 temps : d'abord **\xE0 l'horizontale**, puis les v\xE9rins **descendent** au sol.","Pendant la man\u0153uvre, restez **loin des stabilisateurs**. Ne mettez jamais un pied dessous.","Mettez le camion **de niveau**. V\xE9rifiez l'indicateur de niveau avant de lever."],img:"\xC9tape 1 : le bras sort \xE0 l'horizontale. \xC9tape 2 : le v\xE9rin descend sur le patin et le calage."},{t:"Capacit\xE9 du sol et calage",w:"Sol",d:"Un patin concentre une **force \xE9norme** sur une petite surface. Si le sol c\xE8de, le camion penche et **se renverse**.",p:["V\xE9rifiez le sol : **remblai frais**, tranch\xE9e, foss\xE9, \xE9gout ou cavit\xE9 sous l'asphalte peuvent c\xE9der.","Placez toujours un **calage** sous chaque patin. Il r\xE9partit la force sur une plus grande surface.","Surface de calage n\xE9cessaire = **force sur le patin \xF7 capacit\xE9 du sol**. Exemple : 60 kN sur un sol de 20 N/cm\xB2 demande 3 000 cm\xB2, environ **55 cm \xD7 55 cm**.","Gardez les patins **loin du bord** d'une excavation ou d'un foss\xE9."],img:"M\xEAme force, plus grande surface : le calage r\xE9duit la pression sur le sol.",tool:"calage"},{t:"Vent et m\xE9t\xE9o",w:"Vent",d:"Le vent pousse sur la charge et sur la fl\xE8che. Une grande charge l\xE9g\xE8re, comme un panneau, devient une **voile**. Elle peut **balancer** ou renverser le camion.",p:["Respectez la **vitesse de vent maximale** du manuel du fabricant.","Le vent est plus fort **en hauteur** qu'au sol. \xC9valuez-le \xE0 la hauteur de la charge.","R\xE9duisez la charge ou **arr\xEAtez** si les rafales font bouger la charge.","Orage : arr\xEAtez les levages, rangez la grue et **\xE9loignez-vous** du camion."],img:"Le vent pousse sur la surface de la charge : la charge s'\xE9loigne et la port\xE9e augmente."},{t:"Limiteur de moment de charge",w:"Limiteur",d:"Le **limiteur de moment de charge** surveille la force dans la grue. Pr\xE8s de la limite, il **bloque** les mouvements qui augmentent le risque de surcharge.",p:["T\xE9moin **vert** : la grue est dans sa capacit\xE9.","T\xE9moin **jaune** : la charge approche de la capacit\xE9. Sur plusieurs grues, il s'allume vers **90 %**. Ralentissez.","T\xE9moin **rouge** : capacit\xE9 atteinte. Seuls les mouvements qui **r\xE9duisent la charge** sont possibles : rentrer les rallonges, relever la fl\xE8che, descendre la charge.","Ne **contournez jamais** le limiteur. S'il est d\xE9fectueux, n'utilisez pas la grue."],img:"Les t\xE9moins du limiteur : vert, jaune vers 90 %, rouge \xE0 la capacit\xE9 maximale."},{t:"Tableau de charge",w:"Capacit\xE9",d:"Plus la charge est **loin**, plus la grue est **faible**. Une charge permise pr\xE8s du camion peut \xEAtre une surcharge au bout de la fl\xE8che.",p:["Lisez la capacit\xE9 dans le **tableau de charge** de votre grue, pour la **port\xE9e** r\xE9elle.","Entre 2 port\xE9es du tableau, prenez la capacit\xE9 de la **port\xE9e plus grande**. Ne faites pas de moyenne.","Le tableau s'applique avec les **stabilisateurs sortis** comme indiqu\xE9 sur le tableau.","Pensez \xE0 votre bras : un poids tenu **bras tendu** est plus lourd qu'un poids tenu **pr\xE8s du corps**. La grue r\xE9agit de la m\xEAme fa\xE7on."],img:"Exemple de tableau : la capacit\xE9 diminue quand la port\xE9e augmente.",tool:"tableau"},{t:"\xC9lingues et accessoires",w:"\xC9lingues",d:"Une **\xE9lingue** est une sangle, une cha\xEEne ou un c\xE2ble qui relie la charge au crochet. Le **gr\xE9age** est l'ensemble des \xE9lingues et des accessoires. Une \xE9lingue us\xE9e ou mal plac\xE9e peut **casser** ou laisser **glisser** la charge.",p:["Lisez la **capacit\xE9** sur l'\xE9tiquette de chaque \xE9lingue et de chaque accessoire. \xC9tiquette absente ou illisible : n'utilisez pas l'\xE9lingue.","Gardez un **angle de 60\xB0 ou plus** entre l'\xE9lingue et l'horizontale. \xC0 30\xB0, chaque \xE9lingue porte le poids de **toute la charge**.","Avant chaque utilisation, **inspectez** les \xE9lingues : coupure, usure, fils cass\xE9s, maillon d\xE9form\xE9, n\u0153ud. Retirez du service une \xE9lingue endommag\xE9e.","Placez des **coins de protection** entre l'\xE9lingue et les ar\xEAtes vives de la charge.","**Fourche \xE0 palettes** : centrez la charge et gardez la fourche de niveau. Retenez avec un filet ou une cha\xEEne les articles qui peuvent glisser.","Ajoutez le poids des \xE9lingues, de la fourche et du moufle au **poids de la charge**."],img:"Plus l'angle des \xE9lingues est petit, plus la force dans chaque \xE9lingue est grande."},{t:"Position de l'op\xE9rateur",w:"Op\xE9rateur",d:"Au poste de commande, l'op\xE9rateur peut \xEAtre **\xE9cras\xE9** entre la charge et la grue, ou entre la grue et un mur.",p:["Choisissez un poste d'o\xF9 vous **voyez la charge** pendant tout le levage.","Gardez un **chemin de fuite** : pas de foss\xE9 derri\xE8re vous, pas de mur ou de v\xE9hicule contre votre dos.","Ne d\xE9placez jamais la charge **vers vous**. Ne vous placez pas entre la charge et la grue.","Avec une **t\xE9l\xE9commande**, placez-vous hors de la zone de danger et sur un sol stable. Arr\xEAtez la t\xE9l\xE9commande avant de toucher \xE0 la charge."],img:"Bonne position : l'op\xE9rateur voit la charge et garde un chemin libre derri\xE8re lui."},{t:"Personne sous la charge",w:"Sous la charge",d:"Une charge peut **glisser** des \xE9lingues ou des fourches et tomber. Une personne dessous peut **mourir**.",p:["Ne passez **jamais** une charge au-dessus d'une personne (CSTC, section 3.10).","Personne ne reste sur le **plateau** pendant que la grue d\xE9charge le plateau.","Levez la charge de **quelques centim\xE8tres**, puis arr\xEAtez. V\xE9rifiez qu'elle est bien **\xE9quilibr\xE9e** et attach\xE9e (CSA Z150.3).","Ne laissez **jamais** une charge suspendue sans surveillance."],img:"Le travailleur attend hors de la zone. La charge passe loin de lui."},{t:"Gestes interdits",w:"Interdits",d:"La grue l\xE8ve une charge \xE0 la verticale du crochet, avec le camion arr\xEAt\xE9 et stabilis\xE9. Un autre usage peut **renverser** le camion, **casser** la grue ou faire **tomber** une personne.",p:["Ne levez **jamais une personne** avec le crochet, sur la charge ou sur la fourche. Une nacelle est permise seulement si le fabricant et la r\xE9glementation le permettent.","Ne tirez pas une charge **de c\xF4t\xE9** et ne la **tra\xEEnez** pas au sol. Placez d'abord le crochet \xE0 la verticale de la charge.","Ne levez pas une charge **retenue au sol**, gel\xE9e ou attach\xE9e. Lib\xE9rez-la avant le levage.","Ne d\xE9placez pas le camion avec la **grue sortie**, les **stabilisateurs** sortis ou une **charge suspendue**. Rangez tout, puis avancez."],img:"Interdit : une personne sur la charge, une traction de c\xF4t\xE9, un camion qui roule avec la grue sortie."},{t:"Fuites hydrauliques",w:"Hydraulique",d:"L'huile hydraulique est sous **tr\xE8s haute pression**. Un jet tr\xE8s fin peut **percer la peau** et injecter l'huile dans le corps. La plaie semble petite, mais la blessure est grave.",p:["Ne cherchez **jamais** une fuite avec la main, m\xEAme avec des gants. Utilisez un **carton**.","Ne touchez pas un **boyau sous pression**. La pression peut rester m\xEAme quand la pompe est arr\xEAt\xE9e.","Portez des **lunettes de s\xE9curit\xE9** et des **gants** pr\xE8s des v\xE9rins et des boyaux.","Huile inject\xE9e sous la peau : allez **tout de suite \xE0 l'h\xF4pital**. Dites que c'est une injection d'huile hydraulique."],img:"Cherchez une fuite avec un carton, jamais avec la main."},{t:"Acc\xE8s au plateau",w:"Acc\xE8s",d:"Les chutes du plateau ou du marchepied sont **fr\xE9quentes**. Le plateau est haut, souvent glissant et encombr\xE9.",p:["Montez et descendez par les **marchepieds et les poign\xE9es** pr\xE9vus \xE0 cet effet.","Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.","Ne sautez **jamais** du plateau. Descendez face au camion.","Ne montez pas sur le plateau pendant un **mouvement de la grue**."],img:"Trois points d'appui sur le marchepied et la poign\xE9e."},{t:"Cargaison et arrimage",w:"Arrimage",d:"Une pi\xE8ce d\xE9pos\xE9e sur le plateau sans appui peut **basculer** ou **glisser**. Pendant le transport, une charge mal arrim\xE9e peut tomber sur la route.",p:["**R\xE9partissez** la charge sur le plateau. Placez les articles lourds pr\xE8s de l'axe du camion.","Placez les articles **dans l'ordre de livraison**. Chez le client, vous faites moins de man\u0153uvres.","**Bloquez** chaque pi\xE8ce instable avant de retirer les \xE9lingues. Utilisez des cales.","Arrimez la cargaison selon la **Norme 10 du Code canadien de s\xE9curit\xE9**. Cette norme porte sur l'arrimage des cargaisons. Prot\xE9gez les sangles avec des **coins de protection**."],img:"Pi\xE8ces bloqu\xE9es et arrim\xE9es, sangles prot\xE9g\xE9es par des coins."},{t:"D\xE9poser la charge",w:"D\xE9p\xF4t",d:"Quand l'op\xE9rateur **ne voit pas** le point de d\xE9p\xF4t, il ne voit pas les personnes, les fils \xE9lectriques ni l'\xE9tat de la structure.",p:["D\xE9posez la charge **au sol**, sur une surface stable et de niveau, sauf si le levage est **planifi\xE9** autrement.","Un d\xE9p\xF4t sur un **toit** exige de conna\xEEtre la capacit\xE9 de la structure et de voir le point de d\xE9p\xF4t. Sinon, refusez.","Si vous ne voyez pas le point de d\xE9p\xF4t, travaillez avec un **signaleur qualifi\xE9**.","Posez la charge sur des **madriers** pour retirer les \xE9lingues ou les fourches sans danger."],img:"D\xE9p\xF4t au sol, sur des madriers, \xE0 l'endroit pr\xE9vu."},{t:"Inspection quotidienne",w:"Inspection",d:"Un boyau fissur\xE9, un crochet d\xE9form\xE9 ou une commande coinc\xE9e **c\xE8dent sans avertir**. L'inspection les trouve avant le levage.",p:["Chaque jour, avant d'utiliser la grue, faites l'essai des **commandes**, de l'**arr\xEAt d'urgence** et du **limiteur de moment de charge**.","V\xE9rifiez les **boyaux** et les **v\xE9rins**, le **niveau d'huile**, les **axes** et leurs goupilles, le **crochet** et son **linguet**.","V\xE9rifiez les **stabilisateurs**, les **fl\xE8ches**, les **\xE9tiquettes** et le **tableau de charge** : lisibles et en place.","Remplissez la **fiche d'inspection** : date, nom, grue, points v\xE9rifi\xE9s, commentaires, signature. Une d\xE9fectuosit\xE9 ? N'utilisez pas la grue et avisez votre sup\xE9rieur imm\xE9diat."],img:"Points de l'inspection quotidienne, du crochet aux stabilisateurs."},{t:"Inspection p\xE9riodique et annuelle",w:"Entretien",d:"L'usure des soudures, des axes et des boulons **ne se voit pas** au quotidien. Elle exige une inspection plus compl\xE8te.",p:["Le **propri\xE9taire** fait faire des inspections p\xE9riodiques, selon le **fabricant** et la norme CSA Z150.3.","Une **inspection annuelle** compl\xE8te est faite par une **personne qualifi\xE9e** (CSA Z150.3).","Elle v\xE9rifie la structure : **colonne**, **fl\xE8ches**, **stabilisateurs**, **ch\xE2ssis**, supports de v\xE9rins, **soudures** et **boulons**.","Les r\xE9sultats sont **\xE9crits et conserv\xE9s** dans le **registre**. Le registre reste avec la grue."],img:"Inspection annuelle de la structure par une personne qualifi\xE9e."},{t:"Limiteur de port\xE9e",w:"Port\xE9e",d:"Pr\xE8s d'une ligne \xE9lectrique ou d'un b\xE2timent, une erreur de commande peut amener la fl\xE8che **trop loin**. Un **limiteur de port\xE9e** arr\xEAte la fl\xE8che avant la zone interdite.",p:["Avant le levage, r\xE9glez la **zone de travail permise** : hauteur, port\xE9e et angle de rotation.","Le limiteur **ralentit**, puis **arr\xEAte** la grue \xE0 la limite. Une alarme avertit l'op\xE9rateur.","V\xE9rifiez le r\xE9glage **\xE0 vide et lentement**, avant de lever la charge.","Le limiteur aide l'op\xE9rateur. Il ne remplace **pas votre attention** ni la distance d'approche minimale."],img:"La zone permise (bleu) arr\xEAte la fl\xE8che avant la distance d'approche de la ligne."}],Xi={title:"Exemple de tableau de charge",note:"Exemple pour la formation. Stabilisateurs sortis au complet des 2 c\xF4t\xE9s. N\u2019utilisez jamais ce tableau sur une vraie grue.",rows:[[3,7200],[4,5600],[5,4500],[6,3700],[7,3150],[8,2700],[9,2350],[10,2050],[11,1800]]};function Fs(i){let e=Xi.rows.find(([t])=>t>=i-1e-6);return e?e[1]:0}var si=[{id:"poste",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004136",year:2016,place:"Amos",title:"Op\xE9rateur coinc\xE9 \xE0 son poste de commande",facts:["Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue. La grue articul\xE9e porte un manipulateur.","Il se tient au **poste de commande** de la grue, sur le c\xF4t\xE9 du camion.","Sa main actionne un **levier** qui am\xE8ne le manipulateur **vers lui**. Le manipulateur le pousse contre le poste de commande et la fl\xE8che continue sa course.","Le travailleur est **coinc\xE9** entre la **fl\xE8che articul\xE9e** et le poste de commande. La CNESST met en cause la **m\xE9thode de travail**."],q:"Quelle mesure aurait prot\xE9g\xE9 ce travailleur ?",a:["Placer le poste et la charge pour que la charge ne vienne jamais vers lui","Actionner les leviers plus lentement quand la charge est pr\xE8s de lui","Garder une main sur l'arr\xEAt d'urgence pendant tout le mouvement de la grue","Demander \xE0 un coll\xE8gue de guider la roue avec les mains"],c:0,e:"Une erreur de levier arrive vite, m\xEAme \xE0 basse vitesse, et la main n'a pas le temps d'atteindre l'arr\xEAt d'urgence. La seule protection s\xFBre : la charge ne vient jamais vers l'op\xE9rateur, et l'op\xE9rateur garde un chemin de fuite.",lessons:["Ne d\xE9placez jamais la charge vers vous.","Gardez un chemin de fuite derri\xE8re vous.","Apprenez le sens de chaque levier \xE0 vide, avant le levage."]},{id:"fourches",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004130",year:2016,place:"Livraison de mat\xE9riaux",title:"Paquet tomb\xE9 des fourches sur un travailleur",facts:["Un camion-grue livre des **mat\xE9riaux de construction**. La grue articul\xE9e l\xE8ve un paquet avec une **fourche \xE0 palettes**.","Un travailleur reste **debout sur le plateau** du camion, sous le trajet de la charge.","\xC0 environ **7,9 m** au-dessus du plateau, le paquet **tombe des fourches**.","Il frappe le travailleur, qui meurt de ses blessures. La CNESST rel\xE8ve le danger d'\xE9crasement pour un travailleur **plac\xE9 sous la charge**."],q:"Quelle r\xE8gle aurait \xE9vit\xE9 ce d\xE9c\xE8s ?",a:["Faire descendre le travailleur : personne sur le plateau ni sous la charge","Lever le paquet plus lentement pour qu'il reste stable sur la fourche","Demander au travailleur de surveiller le paquet pendant le levage","Passer le paquet assez haut pour qu'il reste loin du travailleur"],c:0,e:"Une charge peut tomber \xE0 tout moment, m\xEAme lev\xE9e lentement. Plus elle est haute, plus la chute est grave. La seule protection s\xFBre : personne sous la charge, m\xEAme sur le plateau.",lessons:["Personne sur le plateau pendant le d\xE9chargement.","V\xE9rifiez que la charge est stable sur la fourche avant de monter.","Levez de quelques centim\xE8tres et v\xE9rifiez l'\xE9quilibre."]},{id:"ligne",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004204",year:2018,place:"La R\xE9demption",title:"Op\xE9rateur \xE9lectrocut\xE9 pendant une livraison",facts:["Un op\xE9rateur livre des **mat\xE9riaux de construction** \xE0 un chantier r\xE9sidentiel avec un camion-grue.","Il d\xE9charge le camion avec la grue articul\xE9e **directement sous des lignes \xE9lectriques** sous tension.","La fl\xE8che **touche une ligne** d'Hydro-Qu\xE9bec. L'op\xE9rateur re\xE7oit une **d\xE9charge \xE9lectrique** et meurt.","La CNESST met en cause le d\xE9chargement sous les lignes. La **supervision** et la **formation** pour travailler pr\xE8s des lignes sont insuffisantes."],q:"Quelle mesure aurait prot\xE9g\xE9 ce travailleur ?",a:["Placer le camion pour que la fl\xE8che ne puisse pas atteindre la ligne","D\xE9charger plus lentement, avec un coll\xE8gue qui surveille la fl\xE8che","Porter des gants isolants pour actionner les leviers de la grue","Utiliser la t\xE9l\xE9commande pour rester plus loin du camion"],c:0,e:"Un coll\xE8gue, des gants ou une t\xE9l\xE9commande ne prot\xE8gent pas. Une seule erreur de mouvement suffit, et le sol autour du camion devient sous tension. La protection s\xFBre : la fl\xE8che ne peut pas atteindre la distance d'approche. Sinon, le distributeur met la ligne hors tension.",lessons:["Placez le camion hors de port\xE9e des lignes, fl\xE8che toute d\xE9ploy\xE9e.","Tension inconnue ou travail plus pr\xE8s : appelez le distributeur d'\xE9lectricit\xE9 avant le levage.","Apr\xE8s un contact : restez au poste, \xE9loignez tout le monde \xE0 10 m, ne touchez pas au camion."]},{id:"balancier",ref:"Rapport d\u2019enqu\xEAte de la CNESST (Pronex Excavation)",year:null,place:"Chargement de barges",title:"Charge en balancier contre le ch\xE2ssis de la grue",facts:["Deux barges doivent \xEAtre charg\xE9es sur une remorque. La m\xE9thode utilise **en m\xEAme temps** une grue mobile et une **chargeuse sur roues**.","La chargeuse soul\xE8ve un peu la barge. Le travailleur monte sur la barge pour installer le **gr\xE9age** de la grue, puis il descend.","Le **moufle n'est pas \xE0 la verticale** du centre de gravit\xE9 de la barge. La barge part en **balancier**.","Elle \xE9crase le travailleur contre le **ch\xE2ssis de la grue**. Le rapport rel\xE8ve aussi une grue d\xE9fectueuse, un gr\xE9age inad\xE9quat et l'**absence de formation**."],q:"Quel principe de base explique le balancier ?",a:["La charge se place sous le crochet : centrez le crochet d'abord","La barge \xE9tait trop l\xE9g\xE8re pour rester stable pendant le levage","Le vent a pouss\xE9 la barge d\xE8s qu'elle a quitt\xE9 le sol","La chargeuse a soulev\xE9 la barge trop vite pendant le levage de la grue"],c:0,e:"Au d\xE9collage, la charge se d\xE9place toujours pour se placer sous le crochet. Si le crochet est d\xE9cal\xE9, la charge part de c\xF4t\xE9 et balance vers les personnes. Placez le crochet \xE0 la verticale du centre de gravit\xE9 avant de lever.",lessons:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","N'utilisez pas 2 machines sur une charge sans m\xE9thode \xE9crite.","Restez hors du trajet possible de la charge."]}],pr=[{id:"principal",t:"Treuil principal",d:"Tapez le dessus de votre t\xEAte avec le poing ferm\xE9. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"auxiliaire",t:"Treuil auxiliaire",d:"Tapez votre coude avec l'autre main. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"monter",t:"Monter la charge",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles horizontaux.",src:"norme"},{id:"descendre",t:"Descendre la charge",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles horizontaux.",src:"norme"},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re. Exemple : monter lentement.",src:"norme"},{id:"leverfleche",t:"Lever la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le haut.",src:"norme"},{id:"baisserfleche",t:"Abaisser la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le bas.",src:"norme"},{id:"rotation",t:"Rotation",d:"Le bras est tendu \xE0 l'horizontale. L'index pointe dans le sens de la rotation. La charge va du c\xF4t\xE9 que vous montrez.",src:"norme"},{id:"sortir",t:"Sortir les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent vers l'ext\xE9rieur.",src:"norme"},{id:"rentrer",t:"Rentrer les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent l'un vers l'autre.",src:"norme"},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu \xE0 l'horizontale, la paume vers le bas. Le bras bouge de l'avant vers l'arri\xE8re.",src:"norme"},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus \xE0 l'horizontale, les paumes vers le bas. Les bras bougent vite de l'avant vers l'arri\xE8re. Toute personne peut donner ce signal.",src:"norme"},{id:"tout",t:"Tout arr\xEAter",d:"Les mains sont jointes devant le corps. Tous les mouvements restent arr\xEAt\xE9s jusqu'au prochain signal.",src:"norme"},{id:"distance",t:"Distance restante",d:"Les mains sont face \xE0 face, devant le corps. L'espace entre les mains montre la distance qui reste entre la charge et l'objet.",src:"usage"}],ic=["**Une seule personne** donne les signaux : le signaleur d\xE9sign\xE9. L'op\xE9rateur suit seulement ses signaux.","Le signaleur se place o\xF9 l'op\xE9rateur **le voit bien**, hors de la zone de danger, et o\xF9 il voit la charge.","**Toute personne** peut donner l'**arr\xEAt d'urgence**. L'op\xE9rateur arr\xEAte tout de suite.","Un signal n'est **pas clair** ? L'op\xE9rateur arr\xEAte le mouvement et attend un signal clair.","Donnez un **arr\xEAt** entre deux mouvements. Exemple : lever la fl\xE8che, arr\xEAt, puis rotation."],wa={rules:["Utilisez un **canal r\xE9serv\xE9** au levage. Nommez la grue au d\xE9but de chaque message.","Donnez des consignes **courtes et pr\xE9cises** : le mouvement, le sens, la distance.","Parlez **sans arr\xEAt** pendant un mouvement que l'op\xE9rateur ne voit pas. Si l'op\xE9rateur n'entend plus le signaleur, il **arr\xEAte**.","Avant le levage, r\xE9sumez le **trajet** : du point de prise au point de d\xE9p\xF4t."],example:[["Avant","Grue 2, on l\xE8ve le paquet \xE0 4 m\xE8tres, rotation vers la droite, puis d\xE9p\xF4t \xE0 c\xF4t\xE9 du tas de gravier. Je te guide jusqu'au d\xE9p\xF4t."],["Pendant","Rotation \xE0 droite. Continue. Continue. Arr\xEAt."],["\xC0 l\u2019arriv\xE9e","Descends lentement. 2 m\xE8tres. 1 m\xE8tre. 50 centim\xE8tres. 10 centim\xE8tres. Arr\xEAt. Ne bouge plus, je d\xE9tache la charge."]]},Os=["Vue d\u2019ensemble","Camion porteur","Grue articul\xE9e","Levage","Stabilisation","Commandes et s\xE9curit\xE9"],it=[{id:"camion",g:0,s:!0,n:"Camion-grue (vue d\u2019ensemble)",d:"Le camion-grue est un camion porteur avec une grue articul\xE9e, fix\xE9e derri\xE8re la cabine. Sa fl\xE8che se plie comme un bras. La grue l\xE8ve et d\xE9place des charges autour du camion.",r:"Le camion-grue est stable seulement sur ses stabilisateurs, sur un sol solide. Planifiez chaque levage."},{id:"cabine",g:1,s:!1,n:"Cabine",d:"La cabine sert \xE0 conduire le camion. Elle n'est pas un poste de commande de la grue.",r:"Avant de conduire, rangez la grue en position de transport et rentrez les stabilisateurs."},{id:"chassis",g:1,s:!0,n:"Ch\xE2ssis",d:"Le ch\xE2ssis porte la grue, le plateau et les essieux. Il re\xE7oit les forces de la grue pendant le levage.",r:"Une fissure dans le ch\xE2ssis ou dans le support de la grue retire le camion du service."},{id:"plateau",g:1,s:!1,n:"Plateau",d:"Le plateau transporte la cargaison derri\xE8re la grue.",r:"Personne ne reste sur le plateau pendant que la grue d\xE9charge."},{id:"acces",g:1,s:!0,n:"Marchepied et poign\xE9es",d:"Le marchepied et les poign\xE9es permettent de monter sur le plateau de fa\xE7on s\xE9curitaire.",r:"Gardez 3 points d'appui. Ne sautez jamais du plateau."},{id:"embase",g:2,s:!0,n:"Base de la grue",d:"La base fixe la grue au ch\xE2ssis. Elle porte la couronne d'orientation et les bo\xEEtiers des stabilisateurs avant.",r:"V\xE9rifiez les boulons de fixation et les soudures de la base pendant l'inspection."},{id:"couronne",g:2,s:!0,n:"Couronne d\u2019orientation",d:"La couronne d'orientation permet \xE0 la colonne de tourner sur la base.",r:"Un jeu ou un bruit anormal \xE0 la rotation indique une usure. Avisez votre sup\xE9rieur imm\xE9diat."},{id:"colonne",g:2,s:!0,n:"Colonne",d:"La colonne tourne sur la couronne. Elle porte la fl\xE8che principale et son v\xE9rin.",r:"Pendant la rotation, la fl\xE8che peut coincer une personne contre le camion. Gardez la zone libre.",anim:"rotation"},{id:"fleche1",g:2,s:!0,n:"Fl\xE8che principale",d:"La fl\xE8che principale est articul\xE9e en haut de la colonne. Elle monte et descend.",r:"Une fl\xE8che basse donne une grande port\xE9e et moins de capacit\xE9. V\xE9rifiez le tableau de charge.",anim:"fleches"},{id:"fleche2",g:2,s:!0,n:"Fl\xE8che secondaire",d:"La fl\xE8che secondaire est articul\xE9e au bout de la fl\xE8che principale. Elle se plie et se d\xE9plie comme un coude.",r:"Pliez et d\xE9pliez la fl\xE8che secondaire lentement pr\xE8s des obstacles et des lignes \xE9lectriques.",anim:"fleches"},{id:"rallonges",g:2,s:!0,n:"Rallonges t\xE9lescopiques",d:"Les rallonges sortent de la fl\xE8che secondaire. Elles augmentent la port\xE9e.",r:"Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9. Rentrez les rallonges autant que possible.",anim:"rallonges"},{id:"verin1",g:2,s:!0,n:"V\xE9rin de la fl\xE8che principale",d:"Le v\xE9rin hydraulique l\xE8ve et abaisse la fl\xE8che principale.",r:"V\xE9rifiez les fuites et l'\xE9tat de la tige. Ne cherchez jamais une fuite avec la main.",anim:"fleches"},{id:"verin2",g:2,s:!1,n:"V\xE9rin de la fl\xE8che secondaire",d:"Ce v\xE9rin plie et d\xE9plie la fl\xE8che secondaire.",r:"Un v\xE9rin qui descend seul sous charge indique une fuite interne. Arr\xEAtez et avisez."},{id:"boyaux",g:2,s:!1,n:"Boyaux hydrauliques",d:"Les boyaux am\xE8nent l'huile sous pression aux v\xE9rins.",r:"Un boyau fissur\xE9, gonfl\xE9 ou qui fuit retire la grue du service. Ne touchez pas un boyau sous pression."},{id:"treuil",g:3,s:!0,n:"Treuil",d:"Le treuil enroule le c\xE2ble de levage. Il monte et descend le moufle.",r:"Gardez sur le tambour le nombre minimal de tours de c\xE2ble du fabricant quand le moufle est au plus bas.",anim:"crochet"},{id:"cable",g:3,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le treuil au moufle. Il passe sur la poulie au bout de la fl\xE8che.",r:"Fils cass\xE9s, \xE9crasement, boucle ou rouille : n'utilisez pas la grue.",anim:"crochet"},{id:"moufle",g:3,s:!0,n:"Moufle et crochet",d:"Le moufle porte la poulie et le crochet. Le crochet re\xE7oit les \xE9lingues.",r:"Le crochet est retir\xE9 du service s'il est ouvert, tordu ou fissur\xE9. Placez l'\xE9lingue au fond du crochet.",anim:"crochet"},{id:"linguet",g:3,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche l'\xE9lingue de sortir.",r:"Linguet absent, cass\xE9 ou bloqu\xE9 ouvert : n'utilisez pas le crochet."},{id:"stab",g:4,s:!0,n:"Bras stabilisateurs",d:"Les bras stabilisateurs sortent \xE0 l'horizontale des 2 c\xF4t\xE9s du camion. Ils \xE9largissent la base d'appui.",r:"Sortez les bras au complet, des 2 c\xF4t\xE9s. Restez loin des bras pendant leur sortie.",anim:"stab"},{id:"verinstab",g:4,s:!0,n:"V\xE9rins des stabilisateurs",d:"Les v\xE9rins verticaux descendent les patins au sol et mettent le camion de niveau.",r:"Ne mettez jamais un pied sous un patin. V\xE9rifiez le niveau avant de lever.",anim:"stab"},{id:"patins",g:4,s:!0,n:"Patins",d:"Les patins sont au bout des v\xE9rins. Ils appuient sur le sol.",r:"Placez toujours un calage sous chaque patin.",anim:"stab"},{id:"calage",g:4,s:!0,n:"Calage",d:"Le calage est une plaque large sous le patin. Il r\xE9partit la force sur une plus grande surface de sol.",r:"Calculez la surface du calage selon la force du patin et la capacit\xE9 du sol."},{id:"poste",g:5,s:!0,n:"Poste de commande",d:"Le poste de commande, sur le c\xF4t\xE9 du camion, porte les leviers de la grue et des stabilisateurs.",r:"Choisissez un poste d'o\xF9 vous voyez la charge, avec un chemin de fuite libre."},{id:"leviers",g:5,s:!0,n:"Leviers de commande",d:"Chaque levier commande un mouvement : rotation, fl\xE8che principale, fl\xE8che secondaire, rallonges, treuil. Une \xE9tiquette indique le sens.",r:"Lisez l'\xE9tiquette avant de bouger un levier. Rel\xE2ch\xE9, le levier revient au neutre et le mouvement s'arr\xEAte."},{id:"urgence",g:5,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge arr\xEAte tous les mouvements de la grue.",r:"Faites l'essai chaque jour. En cas de doute, appuyez."},{id:"limiteur",g:5,s:!0,n:"Limiteur de moment de charge",d:"Le limiteur mesure la force dans la grue. Pr\xE8s de la capacit\xE9 maximale, il bloque les mouvements qui augmentent la surcharge.",r:"Ne contournez jamais le limiteur. T\xE9moin rouge : faites seulement les mouvements qui r\xE9duisent la charge."},{id:"temoins",g:5,s:!0,n:"T\xE9moins lumineux",d:"Les t\xE9moins vert, jaune et rouge montrent la charge par rapport \xE0 la capacit\xE9.",r:"T\xE9moin jaune : ralentissez et v\xE9rifiez la port\xE9e. T\xE9moin rouge : arr\xEAtez d'augmenter la charge."},{id:"tableau",g:5,s:!0,n:"Tableau de charge",d:"Le tableau de charge donne la capacit\xE9 de la grue pour chaque port\xE9e.",r:"Le tableau doit \xEAtre en place et lisible. Lisez la capacit\xE9 \xE0 la port\xE9e r\xE9elle."},{id:"reservoir",g:5,s:!1,n:"R\xE9servoir hydraulique",d:"Le r\xE9servoir contient l'huile de la grue. Une pompe entra\xEEn\xE9e par le moteur du camion envoie l'huile aux v\xE9rins.",r:"V\xE9rifiez le niveau d'huile chaque jour, grue rang\xE9e."}],Ea=[{s:"theory",q:"Que doit faire l'employeur avant de vous confier le camion-grue ?",a:["Vous informer des risques, vous former et vous superviser","Vous remettre le manuel du fabricant pour que vous le lisiez seul","V\xE9rifier que votre permis de conduire est valide","Vous faire signer une attestation de lecture"],c:0,e:"Lire un manuel, signer un papier ou avoir un permis de conduire ne suffit pas. L'employeur doit informer, former, entra\xEEner et superviser (LSST, art. 51, par. 9)."},{s:"theory",q:"Vous utilisez le camion-grue sur un chantier de construction. Quelle exigence s'ajoute ?",a:["Un certificat de comp\xE9tence de la CCQ","Aucune : l'autorisation de l'employeur suffit","Un permis de conduire de classe plus \xE9lev\xE9e","Une attestation du fabricant de la grue"],c:0,e:"Sur un chantier, la CCQ exige un certificat de comp\xE9tence. Exemple : grutier, ou l'activit\xE9 partag\xE9e \xAB camion-fl\xE8che \xBB pour une grue de 30 t ou moins. Hors chantier, l'employeur autorise un op\xE9rateur form\xE9."},{s:"theory",q:"Le limiteur de moment de charge est en panne. On vous demande \xAB juste un petit levage \xBB. Que faites-vous ?",a:["Je refuse et j'explique le danger \xE0 mon sup\xE9rieur","Je l\xE8ve lentement, avec un signaleur qui me guide de pr\xE8s","Je l\xE8ve seulement si la charge semble l\xE9g\xE8re","Je l\xE8ve, puis j'\xE9cris la panne dans la fiche"],c:0,e:"Sans limiteur, rien n'arr\xEAte une surcharge. C'est un danger : vous pouvez refuser. Avisez tout de suite votre sup\xE9rieur imm\xE9diat (LSST, art. 12 et 15)."},{s:"theory",q:"Un coll\xE8gue entre dans la zone de danger pendant un levage. Selon la LSST, que faites-vous ?",a:["J'arr\xEAte le mouvement jusqu'\xE0 sa sortie de la zone","Je continue : sa s\xE9curit\xE9 est sa responsabilit\xE9","Je finis le levage, puis j'avise mon sup\xE9rieur imm\xE9diat","Je klaxonne, puis je continue plus lentement"],c:0,e:"Le travailleur ne doit pas mettre en danger les autres personnes (LSST, art. 49). Arr\xEAtez d'abord. Ensuite, parlez au coll\xE8gue."},{s:"theory",q:"Quelles normes portent sur la grue articul\xE9e de votre camion-grue ?",a:["CSA Z150.3 et ASME B30.22","CSA B167 et ASME B30.2","CSA B335 et ASME B56.1","CSA Z150 et ASME B30.5"],c:0,e:"Z150.3 et B30.22 visent les grues articul\xE9es. Z150 et B30.5 visent les grues mobiles, mais leurs signaux \xE0 bras s'appliquent. B167 et B30.2 visent les ponts roulants ; B335 et B56.1, les chariots \xE9l\xE9vateurs."},{s:"theory",q:"Quel document donne la vitesse de vent maximale et la force sur les patins de votre grue ?",a:["Le manuel du fabricant de la grue","Le CSTC, \xE0 la section 3.10 sur les appareils de levage","La norme CSA Z150.3 des grues articul\xE9es","Le programme de pr\xE9vention de l'employeur"],c:0,e:"Les lois et les normes donnent des r\xE8gles g\xE9n\xE9rales. Les limites exactes d'une grue viennent de son fabricant : manuel et tableau de charge."},{s:"theory",q:"Apr\xE8s un accident, que doit prouver l'employeur ?",a:["Qu'il a pris toutes les pr\xE9cautions raisonnables","Que le travailleur a sign\xE9 une attestation de formation","Que la grue a pass\xE9 son inspection annuelle","Que le travailleur avait l'exp\xE9rience demand\xE9e"],c:0,e:"C'est la diligence raisonnable : pr\xE9voir les dangers, v\xE9rifier que les m\xE9thodes sont appliqu\xE9es, intervenir. Une attestation ou une inspection seule ne le prouve pas."},{s:"safety",k:"elec",q:"Une ligne de 230 000 V passe pr\xE8s du lieu de levage. Quelle distance d'approche minimale gardez-vous ?",a:["5 m","3 m","8 m","12 m"],c:0,e:"230 000 V est entre 125 000 et 250 000 V : 5 m. La distance de 3 m vaut seulement sous 125 000 V (CSTC, art. 5.2.1)."},{s:"safety",k:"elec",q:"Le camion est \xE0 10 m d'une ligne de 25 000 V. La fl\xE8che toute d\xE9ploy\xE9e atteint 11 m. Est-ce s\xE9curitaire ?",a:["Non : la fl\xE8che peut entrer dans la zone de 3 m","Oui : le camion lui-m\xEAme reste \xE0 plus de 3 m de la ligne","Oui, si un signaleur surveille la fl\xE8che","Oui, si la ligne a une gaine isolante"],c:0,e:"C'est la port\xE9e de la fl\xE8che qui compte, pas la position du camion. Une gaine ne prot\xE8ge pas contre un contact. D\xE9placez le camion ou r\xE9glez le limiteur de port\xE9e."},{s:"safety",k:"elec",q:"Vous livrez chez un client, hors d'un chantier. Une ligne passe au-dessus de l'entr\xE9e. Quelle distance gardez-vous ?",a:["Les m\xEAmes distances que sur un chantier","Aucune : le CSTC ne s'applique pas ici","La moiti\xE9 des distances d'un chantier","La distance que le client vous indique"],c:0,e:"L'\xE9lectricit\xE9 est aussi dangereuse hors d'un chantier. Respectez les m\xEAmes distances. En cas de doute, appelez le distributeur d'\xE9lectricit\xE9."},{s:"safety",k:"elec",q:"La fl\xE8che touche une ligne. Vous \xEAtes au poste de commande, sans blessure et sans feu. Que faites-vous ?",a:["Je reste au poste et j'\xE9loigne tout le monde \xE0 10 m","Je descends vite et je cours loin du camion","Je vais \xE0 la cabine pour arr\xEAter le moteur du camion","Je demande \xE0 un coll\xE8gue de m'aider \xE0 sortir"],c:0,e:"Le camion et le sol autour sont sous tension. Courir, marcher vers la cabine ou toucher l'op\xE9rateur peut \xE9lectrocuter. Restez au poste, \xE9loignez tout le monde, appelez le 911 et Hydro-Qu\xE9bec."},{s:"safety",k:"elec",q:"Un feu commence sur le camion en contact avec une ligne. Comment quittez-vous le poste ?",a:["Je saute pieds joints, puis je pars \xE0 petits pas","Je descends par le marchepied, avec 3 points d'appui","Je saute, puis je cours le plus vite possible","Je tiens la poign\xE9e et je pose un pied au sol"],c:0,e:"Toucher au camion et au sol en m\xEAme temps fait passer le courant par le corps. Un grand pas aussi, car la tension change d'un pied \xE0 l'autre. Sautez pieds joints, puis faites de petits pas."},{s:"safety",q:"Dans quel ordre sortent les stabilisateurs ?",a:["Les bras \xE0 l'horizontale, puis les v\xE9rins au sol","Les v\xE9rins au sol, puis les bras \xE0 l'horizontale","Seulement du c\xF4t\xE9 de la charge, puis la grue au complet","Les bras et les v\xE9rins en m\xEAme temps"],c:0,e:"Si les v\xE9rins descendent d'abord, le bras ne peut plus sortir et la base d'appui reste \xE9troite. Sortez les bras au complet, des 2 c\xF4t\xE9s, puis descendez les v\xE9rins."},{s:"safety",k:"charge",q:"Un patin pousse 60 kN sur un sol de 20 N/cm\xB2. Quel calage choisissez-vous ?",a:["Un calage d'au moins 55 cm \xD7 55 cm","Un calage de 40 cm \xD7 40 cm","Un calage de la taille du patin","Aucun calage, car le sol est compact\xE9"],c:0,e:"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2, environ 55 cm \xD7 55 cm. Un calage de 40 cm \xD7 40 cm donne seulement 1 600 cm\xB2 : le sol peut c\xE9der."},{s:"safety",k:"charge",q:"Un patin doit se poser sur un remblai frais. Que faites-vous ?",a:["Je d\xE9place le camion sur un sol ferme","J'ajoute un calage plus large sous le patin","Je sors moins le stabilisateur de ce c\xF4t\xE9","Je l\xE8ve seulement des charges l\xE9g\xE8res"],c:0,e:"Un remblai frais peut c\xE9der sous presque toute charge, m\xEAme avec un calage. Un stabilisateur sorti \xE0 moiti\xE9 r\xE9duit la capacit\xE9. Choisissez un sol ferme."},{s:"safety",q:"Le t\xE9moin rouge du limiteur s'allume. Quel mouvement est encore possible ?",a:["Rentrer les rallonges","Sortir les rallonges","Abaisser la fl\xE8che","Tourner vers le d\xE9p\xF4t"],c:0,e:"Seuls les mouvements qui r\xE9duisent la port\xE9e ou la charge sont possibles. Abaisser la fl\xE8che augmente la port\xE9e. Une rotation peut amener la charge dans une zone de capacit\xE9 plus faible."},{s:"safety",k:"charge",q:"Le tableau donne 2 700 kg \xE0 8 m et 2 350 kg \xE0 9 m. La port\xE9e est de 8,5 m. Quelle capacit\xE9 utilisez-vous ?",a:["2 350 kg","2 525 kg","2 700 kg","2 450 kg"],c:0,e:"Entre 2 port\xE9es, prenez la capacit\xE9 de la port\xE9e plus grande. La moyenne (2 525 kg) donne une capacit\xE9 trop grande."},{s:"safety",k:"charge",q:"Le paquet p\xE8se 2 200 kg, la fourche 120 kg et le moufle 40 kg. La capacit\xE9 est de 2 350 kg. Pouvez-vous lever ?",a:["Non : le poids total est de 2 360 kg","Oui : le paquet p\xE8se moins de 2 350 kg","Oui, si le t\xE9moin jaune reste allum\xE9","Oui, si vous levez tr\xE8s lentement"],c:0,e:"La grue porte le paquet et tous les accessoires : 2 200 + 120 + 40 = 2 360 kg. C'est plus que la capacit\xE9. Rapprochez le camion ou r\xE9duisez la charge."},{s:"safety",k:"charge",q:"Vous sortez les rallonges pour atteindre le d\xE9p\xF4t. Qu'arrive-t-il \xE0 la capacit\xE9 ?",a:["Elle diminue, car la port\xE9e augmente","Elle augmente, car la fl\xE8che est plus longue","Elle reste la m\xEAme, car la charge est la m\xEAme","Elle diminue seulement au-del\xE0 de 10 m"],c:0,e:"Comme un poids tenu bras tendu : plus la charge est loin, plus elle p\xE8se sur la grue. V\xE9rifiez la capacit\xE9 \xE0 la port\xE9e r\xE9elle."},{s:"safety",q:"Comment cherchez-vous une fuite sur un boyau hydraulique ?",a:["Avec un carton, jamais avec la main","Avec la main, avec des gants \xE9pais","Avec un chiffon pass\xE9 sur le boyau","Avec les doigts, pompe arr\xEAt\xE9e"],c:0,e:"Un jet tr\xE8s fin perce la peau, m\xEAme \xE0 travers un gant. La pression peut rester quand la pompe est arr\xEAt\xE9e. Utilisez un carton."},{s:"safety",q:"Comment montez-vous sur le plateau ?",a:["Par le marchepied, avec 3 points d'appui","Par le pneu arri\xE8re, avec les 2 mains","Par le stabilisateur sorti, en vous tenant","Par le marchepied, un outil dans la main"],c:0,e:"Avec un outil dans la main, il reste seulement 2 points d'appui. Utilisez le marchepied et les poign\xE9es, les mains libres."},{s:"safety",q:"Un travailleur reste sur le plateau pendant que vous d\xE9chargez. Que faites-vous ?",a:["J'arr\xEAte et je le fais descendre","Je passe la charge \xE0 3 m au-dessus de lui","Je l\xE8ve lentement et je klaxonne avant","Je lui demande de surveiller la charge"],c:0,e:"Une charge peut tomber des fourches ou des \xE9lingues \xE0 n'importe quelle hauteur. Personne sous la charge, m\xEAme sur le plateau."},{s:"safety",q:"Avant de lever la charge au complet, que faites-vous ?",a:["Je la l\xE8ve de quelques centim\xE8tres et je v\xE9rifie","Je la l\xE8ve \xE0 1 m pour voir si elle balance","Je fais une rotation lente pour tester le frein de rotation","Je sors les rallonges pour tester le limiteur"],c:0,e:"Quelques centim\xE8tres suffisent pour voir si la charge est \xE9quilibr\xE9e et bien attach\xE9e. Si elle tombe, elle tombe de tr\xE8s bas (CSA Z150.3)."},{s:"safety",q:"Qui fait l'inspection annuelle de la grue ?",a:["Une personne qualifi\xE9e, \xE0 la demande du propri\xE9taire","L'op\xE9rateur, pendant son inspection quotidienne du matin","Le fabricant, seulement pendant la garantie","Le client, avant la livraison de la grue"],c:0,e:"L'inspection annuelle v\xE9rifie la structure : soudures, axes, boulons. Elle exige une personne qualifi\xE9e. Les r\xE9sultats vont au registre (CSA Z150.3)."},{s:"safety",q:"Pendant l'inspection quotidienne, le linguet du crochet est cass\xE9. Que faites-vous ?",a:["Je n'utilise pas le crochet et j'avise mon sup\xE9rieur","Je l'utilise seulement pour les charges l\xE9g\xE8res","Je l'attache avec du fil de fer, puis je continue le travail","Je note le bris et je finis la journ\xE9e"],c:0,e:"Sans linguet, une \xE9lingue peut sortir du crochet, m\xEAme avec une charge l\xE9g\xE8re. Une d\xE9fectuosit\xE9 retire l'\xE9quipement du service jusqu'\xE0 la r\xE9paration."},{s:"safety",k:"charge",q:"Deux \xE9lingues de 1 000 kg chacune font un angle de 30\xB0 avec l'horizontale. Quelle charge maximale levez-vous ?",a:["1 000 kg","2 000 kg","1 730 kg","1 500 kg"],c:0,e:"\xC0 30\xB0, chaque \xE9lingue porte le poids de toute la charge. Additionner les capacit\xE9s (2 000 kg) vaut seulement pour des \xE9lingues verticales. Gardez un angle de 60\xB0 ou plus."},{s:"safety",q:"Une \xE9lingue en polyester a une coupure et son \xE9tiquette est illisible. Que faites-vous ?",a:["Je la retire du service","Je l'utilise sous 500 kg","Je tourne la coupure vers l'ext\xE9rieur","J'\xE9cris la capacit\xE9 au marqueur"],c:0,e:"Une coupure r\xE9duit la capacit\xE9 d'une fa\xE7on inconnue. Sans \xE9tiquette, la capacit\xE9 est inconnue. Retirez l'\xE9lingue du service."},{s:"safety",q:"Vous levez un paquet de mat\xE9riaux avec une fourche \xE0 palettes. Que v\xE9rifiez-vous ?",a:["Le paquet est centr\xE9, et retenu s'il peut glisser","La fourche est inclin\xE9e vers l'avant pour mieux voir","Le paquet d\xE9passe les fourches pour mieux s'\xE9quilibrer","Le paquet est plus haut que large pour moins de port\xE9e"],c:0,e:"Un paquet d\xE9centr\xE9 ou inclin\xE9 glisse des fourches. Gardez la fourche de niveau, centrez le paquet et retenez les articles qui peuvent glisser."},{s:"safety",q:"Un coll\xE8gue veut monter sur la charge pour la guider jusqu'au toit. Que r\xE9pondez-vous ?",a:["Non : la grue ne l\xE8ve jamais une personne","Oui, s'il attache son harnais au crochet","Oui, si la charge est stable et le levage lent","Oui, s'il se tient aux \xE9lingues et au crochet"],c:0,e:"La grue et ses accessoires ne sont pas faits pour lever des personnes. Une nacelle est permise seulement si le fabricant et la r\xE9glementation le permettent. Guidez la charge avec un c\xE2ble de guidage, du sol."},{s:"safety",q:"La charge est \xE0 2 m de la verticale du crochet. Pouvez-vous la tirer avec la grue ?",a:["Non : je place d'abord le crochet au-dessus","Oui, si je tire lentement avec le treuil","Oui, si la charge est sous la moiti\xE9 de la capacit\xE9","Oui, si je tire avec les rallonges"],c:0,e:"Une traction de c\xF4t\xE9 force la fl\xE8che dans un sens non pr\xE9vu. Le limiteur ne la mesure pas bien. Au d\xE9collage, la charge part en balancier."},{s:"safety",q:"Le client vous demande d'avancer le camion de 5 m avec la charge suspendue. Que faites-vous ?",a:["Je d\xE9pose la charge, je range tout, puis j'avance","J'avance lentement, en gardant la charge pr\xE8s du sol","J'avance avec un signaleur devant le camion","J'avance, les stabilisateurs \xE0 10 cm du sol"],c:0,e:"Sans stabilisateurs au sol, le camion se renverse avec une charge bien plus petite. Une charge suspendue balance quand le camion bouge. D\xE9posez, rangez, puis avancez."},{s:"signals",q:"Qui peut donner le signal d'arr\xEAt d'urgence ?",a:["Toute personne qui voit un danger","Seulement le signaleur d\xE9sign\xE9","Seulement le contrema\xEEtre du chantier","Seulement une personne qualifi\xE9e"],c:0,e:"Un seul signaleur donne les mouvements. Mais toute personne qui voit un danger peut demander l'arr\xEAt d'urgence, et l'op\xE9rateur arr\xEAte tout de suite."},{s:"signals",q:"Le signal n'est pas clair. Que fait l'op\xE9rateur ?",a:["Il arr\xEAte et attend un signal clair","Il fait le mouvement le plus probable","Il finit le mouvement en cours, puis arr\xEAte","Il klaxonne et continue lentement"],c:0,e:"Un mouvement devin\xE9 peut frapper le signaleur ou une autre personne. Sans signal clair, aucun mouvement."},{s:"signals",q:"Pendant un guidage par radio, l'op\xE9rateur n'entend plus le signaleur. Que fait-il ?",a:["Il arr\xEAte tous les mouvements","Il finit le mouvement, lentement","Il continue s'il voit la charge","Il rappelle et continue le mouvement"],c:0,e:"Le signaleur voit ce que l'op\xE9rateur ne voit pas : une personne, une ligne, un obstacle. Sans communication, aucun mouvement."},{s:"signals",q:"Deux personnes vous donnent des signaux diff\xE9rents. Que faites-vous ?",a:["J'arr\xEAte et je confirme qui est le signaleur","Je suis le signal de la personne la plus proche","Je suis le signal de mon sup\xE9rieur imm\xE9diat","Je fais le mouvement le plus s\xE9curitaire"],c:0,e:"Une seule personne donne les signaux : le signaleur d\xE9sign\xE9. Deux signaux diff\xE9rents : arr\xEAtez, puis confirmez qui guide le levage."},{s:"review",k:"scenario",q:"Sc\xE9nario : le paquet p\xE8se 2 200 kg ; la fourche et le moufle, 160 kg. La port\xE9e est de 8,5 m : le tableau donne 2 700 kg \xE0 8 m et 2 350 kg \xE0 9 m. Un patin doit se poser sur un remblai frais. Une ligne de 25 000 V passe \xE0 6 m du d\xE9p\xF4t. Que faites-vous ?",a:["Je ne l\xE8ve pas : je rapproche le camion sur un sol ferme","Je l\xE8ve : le paquet seul p\xE8se moins que les 2 350 kg permis","Je l\xE8ve avec un calage plus large sous chaque patin","Je l\xE8ve : la moyenne des port\xE9es donne 2 525 kg"],c:0,e:"3 erreurs \xE0 \xE9viter. Le poids total est de 2 360 kg, plus que 2 350 kg. On ne fait pas de moyenne. Un remblai frais c\xE8de, m\xEAme avec un calage. Rapprochez le camion sur un sol ferme : la port\xE9e diminue et la capacit\xE9 augmente. Ensuite, v\xE9rifiez que la fl\xE8che ne peut pas approcher la ligne \xE0 moins de 3 m."}],sc="Toutes les vignettes de la section sont vues. Faites le quiz de la section pour v\xE9rifier ce que vous avez retenu.",rc="Toutes les pi\xE8ces essentielles sont vues. Faites le quiz \xAB nommer la pi\xE8ce \xBB pour terminer la section.",Ta=[{r:"Inspectez la grue chaque jour et remplissez la fiche",art:{th:"Inspection quotidienne"}},{r:"Connaissez le poids total et la port\xE9e avant de lever",art:{th:"Planifier le levage"}},{r:"Respectez le tableau de charge \xE0 la port\xE9e r\xE9elle",art:{th:"Tableau de charge"}},{r:"Sortez les stabilisateurs au complet, avec un calage",art:{th:"Stabilisateurs"}},{r:"Restez hors de la distance d\u2019approche des lignes \xE9lectriques",art:{th:"Lignes \xE9lectriques"}},{r:"Contact avec une ligne : restez au poste et \xE9loignez tout le monde",art:{th:"Contact avec une ligne \xE9lectrique : que faire"}},{r:"Personne sous la charge, personne sur le plateau",art:{th:"Personne sous la charge"}},{r:"Ne d\xE9placez jamais la charge vers vous",art:{th:"Position de l'op\xE9rateur"}},{r:"Ne contournez jamais le limiteur",art:{th:"Limiteur de moment de charge"}},{r:"Un seul signaleur ; arr\xEAtez si le signal n\u2019est pas clair",art:{sig:"arret"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),du=[{s:"J\u2019explique mes obligations, celles de l\u2019employeur et le droit de refus.",tab:"theory"},{s:"Je relie chaque accident \xE9tudi\xE9 \xE0 sa mesure de pr\xE9vention.",tab:"accidents"},{s:"Je lis un tableau de charge et je calcule un calage.",tab:"safety"},{s:"Je choisis la distance d\u2019approche d\u2019une ligne \xE9lectrique.",tab:"safety"},{s:"Je sais quoi faire si la grue touche une ligne \xE9lectrique.",tab:"safety"},{s:"Je nomme les pi\xE8ces essentielles du camion-grue et leur r\xF4le.",tab:"discover"},{s:"Je fais et je reconnais les signaux \xE0 bras normalis\xE9s.",tab:"signals"}],fu=[{t:"Pratique supervis\xE9e",d:"Sur le camion-grue, avec votre formateur : inspection, installation, levages \xE0 vide, puis avec charge."},{t:"\xC9valuation",d:"Le formateur \xE9value l'inspection, l'installation, les man\u0153uvres et la communication."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les grues de son milieu de travail. Sur un chantier de construction, il faut aussi le certificat de comp\xE9tence de la CCQ."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur, une nouvelle grue ou un nouvel accessoire."}],pu=[{id:"blocs",n:"Palette de blocs",kg:900,size:[1.1,.9,1.1],at:[1.4,5.2],kind:"blocs"},{id:"madriers",n:"Paquet de madriers",kg:1400,size:[3,.55,.9],at:[-3.2,5.6],kind:"bois"},{id:"poutre",n:"Poutre d\u2019acier",kg:2400,size:[4,.35,.35],at:[-4.4,-4.6],kind:"acier"},{id:"beton",n:"Bloc de b\xE9ton",kg:3e3,size:[1.2,1,1.2],at:[3.6,8.2],kind:"beton"}],mt={start:"Sortez d\u2019abord les stabilisateurs. Aucun mouvement de grue sans stabilisateurs.",stabFirst:"Sortez d\u2019abord les stabilisateurs : sans eux, le camion peut se renverser.",stabOut:"Les bras sortent, puis les v\xE9rins descendent sur le calage. Vous pouvez maintenant utiliser la grue.",stowFirst:"Rangez la grue avant de rentrer les stabilisateurs. Utilisez le bouton Ranger la grue.",loadFirst:"D\xE9posez et d\xE9crochez la charge avant de ranger la grue.",stabIn:"Les v\xE9rins remontent, puis les bras rentrent. Le camion peut rouler.",stowing:"La grue revient en position de transport.",overload:"Surcharge : le limiteur bloque ce mouvement. R\xE9duisez la port\xE9e ou descendez la charge.",side:"C\xE2ble inclin\xE9 : placez la t\xEAte de fl\xE8che \xE0 la verticale de la charge avant de lever.",ground:"La fl\xE8che touche un obstacle : le mouvement est bloqu\xE9. Levez la fl\xE8che ou tournez dans l\u2019autre sens.",groundLoad:"La charge touche un obstacle : le mouvement est bloqu\xE9. Montez la charge avec le treuil, puis d\xE9placez-la.",swingHit:"La charge s\u2019est balanc\xE9e contre un obstacle. Arr\xEAtez, laissez-la se stabiliser, puis montez-la plus haut.",hookFar:"Le crochet est trop loin. Placez le crochet juste au-dessus de la charge, puis descendez-le.",hooked:"Charge accroch\xE9e. Levez lentement et v\xE9rifiez le t\xE9moin du limiteur.",released:"Charge d\xE9croch\xE9e.",notDown:"D\xE9posez la charge au sol avant de la d\xE9crocher.",stop:"Arr\xEAt : tous les mouvements sont arr\xEAt\xE9s.",hoistTop:"Treuil en but\xE9e haute : la charge ne monte plus. Levez la fl\xE8che secondaire, puis placez la t\xEAte de fl\xE8che au-dessus de la charge.",hookShort:"C\xE2ble trop court pour lever : levez d\u2019abord la fl\xE8che secondaire, puis descendez le crochet sur la charge.",overloadHold:"Surcharge : seule la descente de la charge est permise.",slack:"C\xE2ble trop inclin\xE9 : placez la t\xEAte de fl\xE8che au-dessus de la charge.",paused:"Pause. La grue est immobile.",padOn:"Manette connect\xE9e. Le bouton Menu \u2630 met la pratique en pause.",padOff:"Manette d\xE9branch\xE9e. Les mouvements de la manette sont arr\xEAt\xE9s."},ac=[{id:"palette",t:"Mission 1 : posez la palette de blocs (900 kg) dans l\u2019aire D\xC9P\xD4T.",ok:"Mission r\xE9ussie : palette pos\xE9e dans le D\xC9P\xD4T"},{id:"madriers",t:"Mission 2 : posez le paquet de madriers (1 400 kg) dans l\u2019aire D\xC9P\xD4T.",ok:"Mission r\xE9ussie : madriers pos\xE9s dans le D\xC9P\xD4T"},{id:"poutre",t:"Mission 3 : levez la poutre d\u2019acier (2 400 kg), puis essayez de l\u2019amener au D\xC9P\xD4T.",ok:"Mission r\xE9ussie : la poutre ne va pas au D\xC9P\xD4T. \xC0 environ 9 m, la capacit\xE9 est de 2 350 kg, moins que 2 400 kg. Posez la poutre plus pr\xE8s du camion."},{id:"beton",t:"Mission 4 : essayez de lever le bloc de b\xE9ton (3 000 kg). Lisez la jauge du limiteur.",ok:"Mission r\xE9ussie : le limiteur refuse le bloc. 3 000 kg d\xE9passe la capacit\xE9 \xE0 cette port\xE9e. D\xE9crochez le bloc."},{id:"ranger",t:"Mission 5 : d\xE9crochez la charge, rangez la grue, puis rentrez les stabilisateurs.",ok:"Mission r\xE9ussie : le camion est pr\xEAt \xE0 rouler. Toutes les missions sont termin\xE9es."}],Aa={initiation:{n:"Initiation",d:"Vitesses r\xE9duites de moiti\xE9, balancement amorti, rep\xE8re sous le crochet.",speed:.5,damp:1.6},normal:{n:"Normal",d:"Vitesses du poste r\xE9el, balancement normal.",speed:1,damp:.35}},mu=[["Manche gauche","rotation \u2190 \u2192, fl\xE8che principale \u2191 \u2193"],["Manche droit","fl\xE8che secondaire \u2191 \u2193, rallonges \u2190 \u2192"],["G\xE2chette gauche (LT)","treuil : monter"],["G\xE2chette droite (RT)","treuil : descendre"],["Bouton du haut (Y)","stabilisateurs"],["Bouton du bas (A)","accrocher ou d\xE9crocher"],["Bouton de gauche (X)","ranger la grue"],["Bouton de droite (B)","arr\xEAt"],["Bouton Affichage \u29C9","vue suivante"],["Bouton Menu \u2630","pause"]];var gu=i=>i<=0?0:i>=1?1:i*i*(3-2*i),vu=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);function xu(i,e,t=40){let n=i.width,s=i.height,r=[];for(let h of e){if(!h||h.width<2||h.height<2)continue;let u=Math.max(0,h.left-i.left),d=Math.max(0,h.top-i.top),p=Math.min(n,h.left+h.width-i.left),g=Math.min(s,h.top+h.height-i.top);p-u>1&&g-d>1&&r.push({l:u,t:d,r:p,b:g})}if(!r.length)return{x:0,y:0,w:n,h:s};let a=[...new Set([0,n,...r.flatMap(h=>[h.l,h.r])])].sort((h,u)=>h-u),o=[...new Set([0,s,...r.flatMap(h=>[h.t,h.b])])].sort((h,u)=>h-u),l=null,c=-1;for(let h=0;h<a.length;h++)for(let u=h+1;u<a.length;u++){let d=a[h],p=a[u];if(!(p-d<t))for(let g=0;g<o.length;g++)for(let v=g+1;v<o.length;v++){let m=o[g],f=o[v];if(f-m<t||r.some(L=>L.l<p-.5&&L.r>d+.5&&L.t<f-.5&&L.b>m+.5))continue;let w=p-d,S=f-m,x=w*S*Math.sqrt(Math.min(w,S)/Math.max(w,S));x>c&&(c=x,l={x:d,y:m,w,h:S})}}return l||{x:0,y:0,w:n,h:s}}function yu(i,e,t,n,s){let r=n.x+n.w/2,a=n.y+n.h/2,o=2*Math.max(r,e-r),l=2*Math.max(a,t-a);i.fov=2*ga.radToDeg(Math.atan(Math.tan(ga.degToRad(s)/2)*l/t)),i.aspect=o/l,i.setViewOffset(o,l,o/2-r,l/2-a,e,t),i.updateProjectionMatrix()}function _u(i,e,t){i.clearViewOffset(),i.fov=e,t&&(i.aspect=t),i.updateProjectionMatrix()}var oc=(i,e)=>new R(Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e));function Ca(i){let e=[],t=new Ht;return i.updateMatrixWorld(!0),i.traverse(n=>{if(!(!n.isMesh||n.visible===!1)&&(t.setFromObject(n),!t.isEmpty()))for(let s=0;s<8;s++)e.push(new R(s&1?t.max.x:t.min.x,s&2?t.max.y:t.min.y,s&4?t.max.z:t.min.z))}),e}var tv=i=>{let e=[];for(let t=0;t<8;t++)e.push(new R(t&1?i.max.x:i.min.x,t&2?i.max.y:i.min.y,t&4?i.max.z:i.min.z));return e};function Ra(i,e,t,n,s,r,a,o=.75,l=.4){let c=i.clone(),h=Array.isArray(e)?e:tv(e),u=r/(2*Math.tan(ga.degToRad(i.userData.baseFov||i.fov)/2)),d=Array.isArray(e)?new Ht().setFromPoints(h).getSize(new R).length():e.getSize(new R).length(),p=Math.max(l,d*u/Math.max(1,Math.min(a.w,a.h))/o),g=new R;for(let v=0;v<6;v++){c.position.copy(t).addScaledVector(n,p),c.up.set(0,1,0),Math.abs(n.y)>.999&&c.up.set(0,0,-1),c.lookAt(t),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert();let m=0,f=0,w=!1;for(let x of h){if(g.copy(x).applyMatrix4(c.matrixWorldInverse),-g.z<.05){w=!0;break}m=Math.max(m,Math.abs(g.x/-g.z)),f=Math.max(f,Math.abs(g.y/-g.z))}if(w){p*=1.6;continue}let S=Math.max(m*u/(a.w/2),f*u/(a.h/2))/o;if(Math.abs(S-1)<.01)break;p=Math.max(l,p*(.25+.75*S))}return p}var Bs=new As;function lc(i,e,t,n){let s=e.getCenter(new R),r=e.getSize(new R).multiplyScalar(.45),a=[s];for(let c=0;c<8;c++)a.push(new R(s.x+(c&1?r.x:-r.x),s.y+(c&2?r.y:-r.y),s.z+(c&4?r.z:-r.z)));let o=0,l=new R;for(let c of a){l.subVectors(c,i);let h=l.length();Bs.set(i,l.normalize()),Bs.far=h+.02;let u=Bs.intersectObjects(t,!1).find(d=>d.object.visible!==!1);(!u||n.has(u.object)||u.distance>h-.05)&&o++}return o/a.length}function bu(i,e,t,n,s=11){i.updateMatrixWorld();let r=new R,a=9,o=-9,l=9,c=-9;for(let d=0;d<8;d++)r.set(d&1?e.max.x:e.min.x,d&2?e.max.y:e.min.y,d&4?e.max.z:e.min.z).project(i),a=Math.min(a,r.x),o=Math.max(o,r.x),l=Math.min(l,r.y),c=Math.max(c,r.y);let h=0,u=new ze;Bs.far=1/0;for(let d=0;d<s;d++)for(let p=0;p<s;p++){u.set(a+(o-a)*(d+.5)/s,l+(c-l)*(p+.5)/s),Bs.setFromCamera(u,i);let g=Bs.intersectObjects(t,!1).find(v=>v.object.visible!==!1);g&&n.has(g.object)&&h++}return h}var Pe=i=>document.querySelector(i),Vn=i=>[...document.querySelectorAll(i)],In=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Yi=i=>In(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Zi=(i,e,t)=>Math.max(e,Math.min(t,i)),cc=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Mu=["Le camion-grue de la formation est un **camion porteur \xE0 plateau**. Une **grue articul\xE9e** est fix\xE9e derri\xE8re la cabine.","La grue fait **5 mouvements** : la rotation, la fl\xE8che principale, la fl\xE8che secondaire, les rallonges et le treuil. Les **stabilisateurs** sortent avant tout levage.","L'op\xE9rateur commande la grue avec les **leviers** du poste de commande, sur le c\xF4t\xE9 du camion. Le **limiteur de moment de charge** surveille la capacit\xE9.","Utilisez les boutons de mouvement sous la vue : stabilisateurs, rotation, fl\xE8ches, rallonges et crochet. Le bouton Transport range la grue."],nv=[null,null,null,null,null,"Commandes"],hc=i=>`${i.n}. ${i.d} ${i.r}`,La={yaw:.75,pitch:.3,fill:.76},Pa=new Set(["poste","leviers","urgence","limiteur","temoins","tableau"]),iv={reservoir:{yaw:.3}},Su=new Set(["stab","verinstab","patins","calage"]),sv=1.6,rv=.5,wu=.8,Ia=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:.7,pitch:.35,dist:18,target:new R(0,2.5,0)},this.cam={yaw:.7,pitch:.35,dist:18,target:new R(0,2.5,0)},this.zoomLim=[1,60],this.baseFov=e.camera.fov,e.camera.userData.baseFov=this.baseFov,this.buildHomeBtn(),this.buildAnim(),this.buildList(),this.bindPointer(),Pe("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Pe("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),Vn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)}))}buildList(){let e=it.filter(s=>s.s).length;this.ref=new Map;let t=0;Os.forEach((s,r)=>it.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${In(Wi("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le camion-grue.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${it.length}</small></button></div>`;Os.forEach((s,r)=>{let a=it.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${In(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${In(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Pe("#xp-list").innerHTML=n,Pe("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0),this.buildTop()}buildTop(){let e=Pe("#xp-top");if(!e)return;let t=it.filter(s=>s.s).length;e.querySelector(".xt-cats").innerHTML=Os.map((s,r)=>`<button class="xt-cat" role="tab" data-cat="${r}" title="${In(s)}"><span class="xt-pic">${cu[r]||""}</span><span class="xt-word">${In(nv[r]||s)}</span><span class="xt-n"></span></button>`).join("")+`<button class="xt-cat xt-qz" data-act="xq-start" title="Quiz : une pi\xE8ce s'allume, choisissez son nom parmi 4 noms"><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz</span></button>`;let n=document.createElement("div");n.className="xt-side",n.innerHTML=`<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter==="all"?" checked":""}><span>Afficher toutes les pi\xE8ces</span><small>(${it.length} au lieu de ${t} essentielles)</small></label>`,n.querySelector("input").addEventListener("change",s=>this.setFilter(s.target.checked?"all":"key")),this.sideEl=n,e.addEventListener("click",s=>{if(s.target.closest('[data-act="xq-start"]')){this.startQuiz();return}let r=s.target.closest("[data-cat]");if(r){let a=this.order().filter(o=>it[o].g===+r.dataset.cat);a.length?(this.select(a[0]),this.say()):(this.topCat=+r.dataset.cat,this.syncTop())}}),this.syncTop()}syncTop(){var n;let e=Pe("#xp-top");if(!e)return;let t=this.idx>=0?it[this.idx].g:(n=this.topCat)!=null?n:0;this.topCat=t,e.querySelectorAll(".xt-cat[data-cat]").forEach(s=>{let r=+s.dataset.cat,a=it.filter(c=>c.g===r&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r===t&&this.idx>=0;s.classList.toggle("on",l),s.setAttribute("aria-selected",String(l)),s.classList.toggle("done",o===a.length&&o>0),s.querySelector(".xt-n").textContent=`${o} / ${a.length}`})}placeSide(){let e=Pe("#xp-foot .xs-row");e&&this.sideEl&&e.prepend(this.sideEl)}fitSheet(){if(document.body.classList.contains("xp-catalog"))for(let e of[Pe("#xp-sheet"),Pe("#xp-foot")]){if(!e)continue;e.style.fontSize="";let t=parseFloat(getComputedStyle(e).fontSize),n=()=>{if(e.scrollHeight>e.clientHeight+1)return!0;let o=e.getBoundingClientRect().bottom-parseFloat(getComputedStyle(e).paddingBottom)*.5;return[...e.querySelectorAll("p, h2, h4, .xs-text")].some(l=>l.scrollHeight>l.clientHeight+1||l.getBoundingClientRect().bottom>o+1)};if(!n())continue;let s=t*.65,r=t;for(let o=0;o<7;o++){let l=(s+r)/2;e.style.fontSize=l+"px",n()?r=l:s=l}e.style.fontSize=s+"px";let a=e.querySelector(".xs-nav");a&&(a.style.fontSize=t*.8+"px")}}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Pe("#xp-list").classList.toggle("only-key",e==="key"),Vn(".xp-filter [data-filter]").forEach(s=>{let r=s.dataset.filter===e;s.classList.toggle("on",r),s.setAttribute("aria-pressed",String(r))});let n=document.getElementById("xt-all");n&&(n.checked=e==="all"),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return Os.forEach((t,n)=>it.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=it.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Pe("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${it.length} en tout`,Pe("#xp-bar").style.width=`${t/e.length*100}%`,Vn(".xp-sec").forEach(r=>{let a=it.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Pe("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`,this.syncTop()}allKeySeen(){return it.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.showScreen(null),Pe("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,this.frameKey=null,e===null){this.overview();return}this.select(Math.max(0,it.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Pe("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Pe("#xp-label").style.display="none",t.truck.highlight(null),this.idx=-1,Pe("#xp-home").hidden=!0,_u(t.camera,this.baseFov,innerWidth/innerHeight),t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.userZoom=!1,this.app.truck.highlight(null),this.viewMode="iso",this.goal(),Pe("#xp-label").style.display="none",Vn(".xp-detail").forEach(e=>e.remove()),Vn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.syncViewBtns(),this.catalog()&&this.fillSheet()}select(e){this.hideLabel=!1,this.userZoom=!1;let t=it.length;this.idx=(e+t)%t;let n=it[this.idx],s=this.app.truck;n.anim&&!document.body.classList.contains("xp-quiz")&&this.anim(n.anim,!0),s.highlight(n.id),this.viewMode=n.id==="camion"?"iso":"proche",this.goal(),Pe("#xp-label").textContent=n.n,Vn(".xp-detail").forEach(a=>a.remove()),Vn(".xp-item").forEach(a=>a.classList.toggle("active",+a.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let r=Pe(".xp-item.active");if(this.catalog()){this.syncProgress(),this.syncViewBtns(),this.fillSheet(),r&&requestAnimationFrame(()=>r.scrollIntoView({block:"nearest"}));return}if(r){let a=document.createElement("div");a.className="xp-detail",a.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${Yi(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Yi(n.r)}</p></div>`,r.after(a),requestAnimationFrame(()=>{r.scrollIntoView({block:"nearest"}),a.scrollIntoView({block:"nearest"})})}this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(hc(it[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Pe(`.xp-item[data-part="${it.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Pe("#explore"),"xq-start","discover")},1200)}partId(){return this.idx<0?"camion":it[this.idx].id}poseBox(e){let t=this.app.truck,n={...t.state};Object.assign(t.state,t.target),t.update(0,0);let s=this.viewBox(e);return e==="camion"&&(s.min.y=Math.max(0,s.min.y)),Object.assign(t.state,n),t.update(0,0),s}posePoints(){let e=this.app.truck,t={...e.state};Object.assign(e.state,e.target),e.update(0,0);let n=Ca(e.root).filter(s=>s.y>-.05);return Object.assign(e.state,t),e.update(0,0),n}viewBox(e){let t=this.app.truck,n=t.partBox(e);if(!Su.has(e)||this.viewMode!=="proche"||n.isEmpty())return n;let s=n.getCenter(new R),r=new Ht,a=new Ht,o=new R;for(let l of t.parts[e])a.setFromObject(l).getCenter(o),o.z<s.z&&o.x>s.x&&r.union(a);return r.isEmpty()?n:r}setView(e){this.viewMode=e,this.goal()}applyView(){this.goal()}goal(e=!1,t=!0){let n=this.frame(),s=this.partId(),r=s==="camion",a=this.poseBox(s);if(a.isEmpty())return;let o=a.getCenter(new R),l=this.app.camera,c=this.orbit,h=r?La.fill:rv,u=r?this.posePoints():a,d=(w,S)=>Ra(l,u,o,oc(w,S),n.vw,n.vh,n.fr,h,r?4:1.1),p={iso:[La.yaw,La.pitch],avant:[Math.PI/2,.12],arriere:[-Math.PI/2,.15],gauche:[Math.PI,.12],droite:[0,.12],dessus:[-Math.PI/2,1.35]},g,v,m;this.viewMode==="proche"&&!r?[g,v,m]=this.humanView(s,a,o,d):([g,v]=p[this.viewMode]||p.iso,m=d(g,v)),this.viewMode==="proche"&&r&&(this.viewMode="iso"),c.target.copy(o),c.yaw=g,c.pitch=v,this.userRot=!1,this.fitDist=m,this.zoomLim=[Math.max(.5,m*.35),Math.min(80,Math.max(m*3,12))],e&&this.userZoom||(c.dist=m,this.userZoom=!1),this.tween(t),this.syncViewBtns();let f=Pe("#xp-home");f&&(f.hidden=this.app.mode!=="explore"||this.idx<0||!!this.quiz)}humanView(e,t,n,s){let r=iv[e]||{},a=r.yaw;a===void 0&&Su.has(e)&&(a=Math.PI-.6),a===void 0&&(a=Pa.has(e)?Math.PI:n.z>.6?.45:n.z<-.6?Math.PI-.45:La.yaw);let o=m=>{if(r.pitch!==void 0)return r.pitch;let f=Math.max(sv,n.y+.25*m);return Zi(Math.asin(Zi((f-n.y)/m,-1,1)),Pa.has(e)?.05:-.2,.75)},l=this.app.truck,{meshes:c,own:h}=this.occluders(e),u={...l.state};Object.assign(l.state,l.target),l.update(0,0),l.root.updateMatrixWorld(!0);let d=c.filter(m=>!h.has(m)).map(m=>new Ht().setFromObject(m).expandByScalar(.08)),p=m=>d.some(f=>f.containsPoint(m)),g=null,v=[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,Math.PI];e:for(let m of[0,.35,.7])for(let f of v){let w=a+f,S=s(w,o(4)),x=Zi(o(S)+m,-.2,1.2);S=s(w,x);let L=n.clone().addScaledVector(oc(w,x),S);if(L.y<.25||p(L))continue;let T=lc(L,t,c,h);if((!g||T>g[3]+.05)&&(g=[w,x,S,T]),T>=.75)break e}return Object.assign(l.state,u),l.update(0,0),g?g.slice(0,3):[a,.3,s(a,.3)]}occluders(e){let t=this.app.truck,n=[],s=new Set(t.parts[e]||[]);if(Pa.has(e))for(let r of Pa)for(let a of t.parts[r]||[])s.add(a);for(let r of Object.values(t.parts))for(let a of r)a.isMesh&&n.push(a);return{meshes:n,own:s}}visibleShare(){let e=this.partId(),{meshes:t,own:n}=this.occluders(e);return this.app.truck.root.updateMatrixWorld(!0),lc(this.app.camera.position.clone(),this.viewBox(e),t,n)}visibleHits(){let e=this.partId(),{meshes:t,own:n}=this.occluders(e);return bu(this.app.camera,this.viewBox(e),t,n)}tween(e=!0){let t=this.cam;this.tw=e&&!this.snap&&!vu()?{t:0,from:{yaw:t.yaw,pitch:t.pitch,dist:t.dist,target:t.target.clone()}}:null,this.tw||(this.snap=!0)}frame(){let e=document.body.classList.contains("xp-catalog"),t,n=[],s=o=>o&&o.offsetParent!==null&&getComputedStyle(o).visibility!=="hidden"?o.getBoundingClientRect():null;if(e){let o=Pe("#xp-view").getBoundingClientRect();t={left:o.left,top:o.top,width:o.width,height:o.height},n=["#xp-view .xv-views","#xp-anim","#xp-view .xv-hint","#narr-dock"].map(l=>s(Pe(l)))}else t={left:0,top:0,width:innerWidth,height:innerHeight},n=["#side-nav","#m-tabbar","#xp-right","#xp-anim","#narr-dock","#xp-help"].map(o=>s(Pe(o))).filter(o=>o&&!(o.width>innerWidth*.9&&o.height>innerHeight*.9));(t.width<40||t.height<40)&&(t={left:0,top:0,width:Math.max(40,innerWidth),height:Math.max(40,innerHeight)});let r=xu(t,n.filter(Boolean)),a=Math.min(10,r.w*.04,r.h*.04);return{view:t,vw:t.width,vh:t.height,fr:{x:r.x+a,y:r.y+a,w:r.w-2*a,h:r.h-2*a},cat:e}}buildHomeBtn(){let e=document.createElement("button");e.id="xp-home",e.type="button",e.hidden=!0,e.title="Revenir \xE0 la vue d'ensemble du camion-grue",e.setAttribute("aria-label","Vue d'ensemble"),e.innerHTML=`${ct("fullscreen")}<span>Vue d'ensemble</span>`,e.addEventListener("click",t=>{t.stopPropagation(),this.quiz||this.overview()}),document.getElementById("explore").appendChild(e)}syncViewBtns(){Vn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e){if(this.layoutKey){for(let A of["#xp-right","#xp-sheet","#xp-view","#xp-foot","#xp-anim","#xp-top"]){let D=Pe(A);if(D)for(let M of["left","top","width","height","bottom"])D.style[M]=""}this.layoutKey=null}return}let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=this.app.uiScale||1,o=`${t}x${n}x${r}x${a}`;if(o===this.layoutKey)return;this.layoutKey=o;let l=Math.round(48*a),c=Math.round(22*a),h=Math.round(18*a),u=r+l,d=t-u-l,p=(A,D,M,_,C)=>Object.assign(Pe(A).style,{left:`${D}px`,top:`${M}px`,width:`${_}px`,height:`${C}px`}),g=Pe("#xp-top");Object.assign(g.style,{left:`${u/a}px`,top:`${c/a}px`,width:`${d/a}px`,height:"auto"});let v=Math.round(g.getBoundingClientRect().height),m=c+s+v,f=n-m-h,w=Math.round(d*.6),S=d-w-s,x=Math.round((f-s)*.68);p("#xp-sheet",u,m,S,x),p("#xp-view",u+S+s,m,w,x),p("#xp-foot",u,m+x+s,d,f-x-s);let L={l:u+S+s,t:m,w,h:x},T=Pe("#xp-anim");Object.assign(T.style,{left:`${L.l+8}px`,width:`${L.w-16}px`}),Object.assign(T.style,{top:"auto",bottom:`${T.offsetParent?T.offsetParent.getBoundingClientRect().bottom-(L.t+L.h)+8:8}px`}),requestAnimationFrame(()=>this.fitSheet()),document.fonts&&document.fonts.ready.then(()=>this.fitSheet())}fillSheet(){let e=Pe("#xp-sheet"),t=Pe("#xp-foot"),n=it[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${In(Pe("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le camion-grue</h2>${Mu.slice(0,3).map(r=>`<p>${Yi(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Mu.slice(3).map(r=>`<p>${Yi(r)}</p>`).join("")}<p>Choisissez une cat\xE9gorie en haut de l'\xE9cran, puis passez d'une pi\xE8ce \xE0 l'autre avec <b>Suivante</b>. Vous pouvez aussi cliquer sur une pi\xE8ce du camion-grue : elle s'\xE9claire.</p></div>${s}</div>`,this.placeSide(),this.fitSheet();return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${In(Os[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${In(n.n)}</h2><h4>Fonction</h4><p>${Yi(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Yi(n.r)}</p></div>${s}</div>`,this.placeSide(),this.fitSheet()}buildAnim(){let e=document.createElement("div");e.id="xp-anim",e.className="xp-anim",e.setAttribute("role","group"),e.setAttribute("aria-label","Mouvements du camion-grue"),e.innerHTML=`<div class="xa-btns">${[["stab","Stabilisateurs"],["rotation","Rotation"],["fleches","Fl\xE8ches"],["rallonges","Rallonges"],["crochet","Crochet"],["transport","Transport"]].map(([t,n])=>`<button data-anim="${t}">${n}</button>`).join("")}</div>
      <div class="xa-read"><span>Port\xE9e <b id="xa-reach">\u2013</b></span><span>Capacit\xE9 <b id="xa-cap">\u2013</b></span><span class="xa-lim" id="xa-lim"></span></div><div class="xa-msg" id="xa-msg"></div>`,document.getElementById("explore").appendChild(e),e.addEventListener("click",t=>{let n=t.target.closest("[data-anim]");n&&(t.stopPropagation(),this.anim(n.dataset.anim),this.goal(!0))})}anim(e,t=!1){let n=this.app.truck,s=n.target,r=l=>{Pe("#xa-msg").textContent=l},a=s.stabH>.99&&s.stabV>.99;if(e==="transport"){n.setTarget({...Ct}),r("La grue se replie d\u2019abord : rallonges, rotation, puis fl\xE8ches. Les stabilisateurs rentrent en dernier.");return}if(e==="stab"){if(a&&!t){if(Math.abs(s.a1-Ct.a1)>.01||Math.abs(s.a2-Ct.a2)>.01){r("Rangez la grue avant de rentrer les stabilisateurs.");return}n.setTarget({stabH:0,stabV:0}),r("Les v\xE9rins remontent, puis les bras rentrent.")}else n.setTarget({stabH:1,stabV:1}),r("Les bras sortent \xE0 l\u2019horizontale, puis les v\xE9rins descendent sur le calage.");return}a||(n.setTarget({stabH:1,stabV:1}),r("Les stabilisateurs sortent d\u2019abord : aucun mouvement de grue sans stabilisateurs."));let o=()=>{Math.abs(s.a2-Ct.a2)<.01&&n.setTarget({a1:Yt.a1,a2:Yt.a2})};if(e==="rotation"&&(o(),n.setTarget({slew:!t&&Math.abs(s.slew-Yt.slew)<.01?-Yt.slew:Yt.slew}),a&&r("La colonne tourne sur la couronne d\u2019orientation.")),e==="fleches"){let l=!t&&Math.abs(s.a2-Ct.a2)>.01&&Math.abs(s.a1-.25)>.01;n.setTarget(l?{a1:.25,a2:-.05}:{a1:Yt.a1,a2:Yt.a2}),a&&r(l?"Fl\xE8ches basses : la port\xE9e augmente, la capacit\xE9 diminue.":"La fl\xE8che principale monte, la fl\xE8che secondaire se d\xE9plie.")}e==="rallonges"&&(o(),n.setTarget({ext:!t&&s.ext>.9?0:1}),a&&r("Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9.")),e==="crochet"&&(o(),n.setTarget({drop:!t&&s.drop>3?1:4.5}),a&&r("Le treuil d\xE9roule le c\xE2ble : le moufle descend."))}syncAnim(){let e=this.app.truck,t=e.state,n=Math.abs(t.a2-Ct.a2)<.05,s=e.reach(),r=Fs(s),a=c=>c.toFixed(1).replace(".",",");Pe("#xa-reach").textContent=n?"\u2013":`${a(s)} m`,Pe("#xa-cap").textContent=n?"\u2013":`${r.toLocaleString("fr-CA")} kg`;let o=n||!r?0:1800/r;e.limit=n?"off":o>=1?"rouge":o>=.9?"jaune":"vert";let l=Pe("#xa-lim");l.className=`xa-lim ${e.limit}`,l.textContent=n?"Grue rang\xE9e":`Charge 1 800 kg : ${Math.round(o*100)} %`}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=cc(it.filter(n=>n.s&&n.id!=="camion")).slice(0,10);this.quiz={pool:t,k:0,good:0},Pe("#xp-home").hidden=!0,this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Pe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Pe("#xq-again").onclick=()=>this.startQuiz(),Pe("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(it.indexOf(t)),Pe("#xp-label").style.display="none",this.hideLabel=!0;let n=cc([t,...cc(it.filter(s=>s!==t&&s.id!=="camion")).slice(0,3)]);Pe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${it.indexOf(s)}">${In(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,Vn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===it.indexOf(t);r&&e.good++,Vn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===it.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Pe("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Pe("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${In(t.n)}.</b>`} ${Yi(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Pe("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}bindPointer(){let e=this.app.renderer.domElement,t=new Map,n=null,s=null,r=o=>{this.userZoom=!0,this.tw=null,this.orbit.dist=Zi(o,this.zoomLim[0],this.zoomLim[1])};e.addEventListener("pointerdown",o=>{if(this.app.mode==="explore"&&(t.set(o.pointerId,{x:o.clientX,y:o.clientY}),t.size===1&&(n={x:o.clientX,y:o.clientY,moved:0}),t.size===2)){let[l,c]=[...t.values()];s={d:Math.hypot(l.x-c.x,l.y-c.y),dist:this.orbit.dist},n&&(n.moved=99)}}),window.addEventListener("pointermove",o=>{if(!t.has(o.pointerId)||this.app.mode!=="explore")return;if(t.set(o.pointerId,{x:o.clientX,y:o.clientY}),s&&t.size>=2){let[h,u]=[...t.values()],d=Math.hypot(h.x-u.x,h.y-u.y);d>10&&r(s.dist*s.d/d);return}if(!n)return;let l=o.clientX-n.x,c=o.clientY-n.y;n.moved+=Math.abs(l)+Math.abs(c),n.x=o.clientX,n.y=o.clientY,!(n.moved<6)&&(this.endTween(),this.userRot=!0,this.orbit.yaw-=l*.006,this.orbit.pitch=Zi(this.orbit.pitch+c*.005,-.6,1.35))});let a=o=>{t.has(o.pointerId)&&(t.delete(o.pointerId),t.size<2&&(s=null),t.size===0&&(n&&n.moved<6&&this.app.mode==="explore"&&!this.quiz&&o.type==="pointerup"&&this.pick(o),n=null))};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),e.addEventListener("wheel",o=>{this.app.mode==="explore"&&r(this.orbit.dist*(o.deltaY>0?1.1:.9))},{passive:!0})}endTween(){if(!this.tw)return;let e=this.cam,t=this.orbit;this.tw=null,t.yaw=e.yaw,t.pitch=e.pitch,t.dist=e.dist,t.target.copy(e.target)}placeHomeBtn(e){let t=Pe("#xp-home");if(!t||t.hidden)return;let n=t.getBoundingClientRect();t.style.left=`${Math.round(e.view.left+e.fr.x+e.fr.w-n.width-4)}px`,t.style.top=`${Math.round(e.view.top+e.fr.y+4)}px`}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Pe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new ze((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new As;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,d]of Object.entries(t.truck.parts))for(let p of d)a.push(p),o.set(p,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=it.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!it[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){let t=this.cam,n=this.orbit;if(this.app.mode==="explore"&&this.frameKey){let x=this.partId(),L=this.viewBox(x);x==="camion"&&(L.min.y=Math.max(0,L.min.y)),L.isEmpty()||L.getCenter(n.target)}if(this.snap)this.tw=null,this.snap=!1,t.yaw=n.yaw,t.pitch=n.pitch,t.dist=n.dist,t.target.copy(n.target);else if(this.tw){let x=this.tw;x.t+=e;let L=gu(x.t/wu),T=x.from,A=n.yaw-T.yaw;for(;A>Math.PI;)A-=2*Math.PI;for(;A<-Math.PI;)A+=2*Math.PI;t.yaw=T.yaw+A*L,t.pitch=T.pitch+(n.pitch-T.pitch)*L,t.dist=T.dist*Math.pow(n.dist/T.dist,L),t.target.copy(T.target).lerp(n.target,L),x.t>=wu&&(this.tw=null)}else t.yaw=n.yaw,t.pitch=n.pitch,t.dist=n.dist,t.target.copy(n.target);let s=this.app.camera;this.layoutCatalog();let r=this.frame(),a=`${r.cat}|${Math.round(r.vw)}x${Math.round(r.vh)}|${Math.round(r.fr.x)},${Math.round(r.fr.y)},${Math.round(r.fr.w)},${Math.round(r.fr.h)}`;if(a!==this.frameKey){let x=!this.frameKey;this.frameKey=a,(x||!this.userRot)&&this.goal(!x,!1)}yu(s,r.vw,r.vh,r.fr,this.baseFov);let o=t.target;s.position.set(o.x+Math.sin(t.yaw)*Math.cos(t.pitch)*t.dist,Math.max(.3,o.y+Math.sin(t.pitch)*t.dist),o.z+Math.cos(t.yaw)*Math.cos(t.pitch)*t.dist),s.up.set(0,1,0),s.lookAt(o),s.updateMatrixWorld(),this.placeHomeBtn(r),this.syncAnim();let l=Pe("#xp-label");if(this.idx<0||this.hideLabel){l.style.display="none";return}let c=it[this.idx].id,h=this.viewBox(c);if(h.isEmpty())return;let u=h.getCenter(new R);s.updateMatrixWorld();let d=new R(u.x,h.max.y,u.z).project(s),p=r.view,g=p.left+r.fr.x,v=p.top+r.fr.y,m=l.offsetWidth||120,f=l.offsetHeight||28,w=Zi(p.left+(d.x*.5+.5)*r.vw,g+m/2,g+r.fr.w-m/2),S=Zi(p.top+(-d.y*.5+.5)*r.vh,v+f*1.35,v+r.fr.h);l.style.left=`${w}px`,l.style.top=`${S}px`,l.style.display=d.z<1?"block":"none"}};var av=/xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;function ov(i){return!i||/pupitre/i.test(i.id)?!1:i.mapping==="standard"||av.test(i.id)}var Eu=new Map,Ji=(i,e)=>({pressed:!!i,value:e==null?i?1:0:e,touched:!!i});function lv(i){if(!i||i.mapping==="standard")return i;let e=r=>i.buttons[r]||Ji(!1),t=r=>i.axes[r]||0,n,s;if(i.axes.length>=6){let r=i.index+"|"+i.id,a=Eu.get(r)||{};Eu.set(r,a);let o=d=>{let p=t(d);return p!==0&&(a[d]=!0),a[d]?Math.min(1,Math.max(0,(p+1)/2)):0},l=o(2),c=o(5),h=t(6),u=t(7);n=[e(0),e(1),e(2),e(3),e(4),e(5),Ji(l>.1,l),Ji(c>.1,c),e(6),e(7),e(9),e(10),Ji(u<-.5||e(11).pressed),Ji(u>.5||e(12).pressed),Ji(h<-.5||e(13).pressed),Ji(h>.5||e(14).pressed),e(8)],s=[t(0),t(1),t(3),t(4)]}else n=Array.from({length:17},(r,a)=>e(a)),s=[t(0),t(1),t(2),t(3)];return{id:i.id,index:i.index,connected:i.connected,mapping:"standard",buttons:n,axes:s,original:i}}function Tu(i){let e=[...navigator.getGamepads?navigator.getGamepads():[]].filter(n=>n&&n.connected&&n!==i&&!/pupitre/i.test(n.id)),t=e.find(n=>n.mapping==="standard")||e.find(n=>ov(n))||e[0];return t?lv(t):null}var _t=i=>document.querySelector(i),uc=i=>[...document.querySelectorAll(i)],bi=(i,e,t)=>Math.max(e,Math.min(t,i)),cv=(i,e=1)=>i.toFixed(e).replace(".",","),dc=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,hv=9.81,fc=.73,Au=.66,Mi={x:-.6,z:8.8,half:1.6},uv=.3,dv=.16,pc=1/120,Si=[{k:"slew",n:"Rotation",pos:"\u25C0 Gauche",neg:"Droite \u25B6",keys:["ArrowLeft","ArrowRight"],kl:["\u2190","\u2192"],v:.35,min:-3,max:3,c:"rot",tip:"Rotation de la colonne. Gauche et droite : vues du poste de commande, quand vous regardez la charge."},{k:"a1",n:"Fl\xE8che principale",s:"Fl\xE8che 1",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["ArrowUp","ArrowDown"],kl:["\u2191","\u2193"],v:.2,min:-.2,max:1.3,c:"f1"},{k:"a2",n:"Fl\xE8che secondaire",s:"Fl\xE8che 2",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["r","f"],kl:["R","F"],v:.3,min:-2.75,max:.3,c:"f2"},{k:"ext",n:"Rallonges",pos:"Sortir",neg:"Rentrer",keys:["t","g"],kl:["T","G"],v:.1,min:0,max:1,c:"ral"},{k:"drop",n:"Treuil",pos:"\u25BC Descendre",neg:"\u25B2 Monter",keys:["h","y"],kl:["H","Y"],v:.7,min:.25,max:14,c:"tr",flip:!0}],mr=[["poste","Poste","1","Vue du poste de commande, c\xF4t\xE9 gauche du camion"],["dessus","Dessus","2","Vue de dessus, l'avant du camion en haut"],["orbite","Orbite","3","Vue libre : glissez pour tourner autour du camion"]],Da=class{constructor(e){this.app=e,this.on=!1,this.keys=new Set,this.hold={},this.vel={},this.cam="orbite",this.orbit={yaw:-.75,pitch:.42,dist:19,target:new R(-1,1.6,1.5)},this.look=new R(0,2,3),this.pad={prev:[]},this.level=e.store.get("freeLevel","initiation")==="normal"?"normal":"initiation",this.mi=0,this.spoken=new Set,this.hits=[],this.wasHit={},this.buildLoads(),this.buildUI(),this.bindKeys(),this.bindPointer(),this.bindPad()}lvl(){return Aa[this.level]}bindPad(){let e=t=>{this.on?this.msg(t):this.app.flash(t)};addEventListener("gamepadconnected",()=>{document.body.classList.add("pad-on"),e(mt.padOn)}),addEventListener("gamepaddisconnected",()=>{let t=navigator.getGamepads&&[...navigator.getGamepads()].some(n=>n&&n.connected);document.body.classList.toggle("pad-on",!!t),this.pad.prev=[],this.on&&this.stopAll(),e(mt.padOff)})}buildLoads(){let e=this.group=new Et;e.visible=!1,this.app.scene.add(e);let t=(o,l={})=>{var c,h;return new tn({color:o,roughness:(c=l.r)!=null?c:.8,metalness:(h=l.m)!=null?h:.05})},n=(o,l,c,h,u,d=0,p=0,g=0)=>{let v=new ke(new Ln(o,l,c),h);return v.position.set(d,p,g),v.castShadow=!0,v.receiveShadow=!0,u.add(v),v};this.loads=pu.map(o=>{let[l,c,h]=o.size,u=new Et;if(o.kind==="blocs"){n(l,.14,h,t(12160338),u,0,.07,0);for(let p=0;p<2;p++)for(let g=0;g<2;g++)n(l/2-.03,c-.16,h/2-.03,t(10331046,{r:.95}),u,(p-.5)*l/2,.14+(c-.14)/2,(g-.5)*h/2)}else if(o.kind==="bois"){for(let p=0;p<3;p++)for(let g=0;g<4;g++)n(l,c/3-.01,h/4-.01,t(p%2?13805930:13146970),u,0,(p+.5)*c/3,(g-1.5)*h/4);for(let p of[-l/3,l/3])n(.04,c+.01,h+.02,t(2841994),u,p,c/2,0)}else if(o.kind==="acier"){let p=t(6055536,{m:.6,r:.5});n(l,.04,h,p,u,0,.02,0),n(l,.04,h,p,u,0,c-.02,0),n(l,c-.08,.04,p,u,0,c/2,0)}else n(l,c,h,t(12039341,{r:.95}),u,0,c/2,0),n(.06,.25,.06,t(7173243,{m:.5}),u,0,c+.1,0);let d=new ke(new en(1.5,.5),new fn({map:this.tagTex(`${o.kg.toLocaleString("fr-CA")} kg`),transparent:!0}));d.position.set(0,c+.6,0),u.add(d),d.userData.bill=!0,e.add(u);for(let p of[-1,1])n(.1,.08,Math.max(h,1)+.2,t(9071168),e,o.at[0]+p*l*.3,.04,o.at[1]);return{def:o,obj:u,tag:d,w:l,h:c,d:h,x:0,y:0,z:0}});let s=new tn({color:3112242,roughness:.7});this.slings=[0,1,2,3].map(()=>{let o=new ke(new yi(.018,.018,1,6),s);return o.visible=!1,e.add(o),o});let r=new ke(new en(3.2,3.2),new fn({map:this.zoneTex(),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.set(Mi.x,.012,Mi.z),e.add(r);let a=new fn({color:1986925,transparent:!0,opacity:.55,depthWrite:!1});this.guideLine=new ke(new yi(.015,.015,1,6),a),e.add(this.guideLine),this.guideRing=new ke(new oa(.28,.36,32),new fn({color:1986925,transparent:!0,opacity:.7,depthWrite:!1,side:An})),this.guideRing.rotation.x=-Math.PI/2,e.add(this.guideRing)}syncGuide(){let e=this.level==="initiation";if(this.guideLine.visible=this.guideRing.visible=e,!e)return;let t=this.load&&!this.loadRest?this.load:null,n=t?t.x:this.hk.x,s=t?t.z:this.hk.z,r=t?t.y:this.hk.y-fc,a=t?this.floorUnder(t,n,s):this.floorAt(n,s);this.guideRing.position.set(n,a+.02,s),r-a>.05?(this.guideLine.visible=!0,this.app.truck.setBetween(this.guideLine,new R(n,r,s),new R(n,a,s))):this.guideLine.visible=!1}tagTex(e){let t=document.createElement("canvas");t.width=256,t.height=86;let n=t.getContext("2d");n.fillStyle="#1e516d",n.fillRect(0,0,256,86),n.fillStyle="#fff",n.font="700 52px Barlow Condensed, Arial Narrow, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,128,46);let s=new On(t);return s.colorSpace=Pt,s}zoneTex(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.strokeStyle="#f2b705",t.lineWidth=14,t.strokeRect(10,10,236,236),t.fillStyle="#f2b705",t.font="700 44px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("D\xC9P\xD4T",128,140);let n=new On(e);return n.colorSpace=Pt,n}buildUI(){let e=document.createElement("div");e.id="free",e.className="hidden";let t=n=>`<div class="fr-grp fr-${n.c}" title="${n.tip||n.n}"><span class="fr-lab"><span class="fr-full">${n.n}</span><span class="fr-short">${n.s||n.n}</span></span>
      <button type="button" class="fr-hold" data-ax="${n.k}" data-dir="${n.flip?-1:1}">${n.flip?n.neg:n.pos}<kbd>${n.flip?n.kl[1]:n.kl[0]}</kbd></button>
      <button type="button" class="fr-hold" data-ax="${n.k}" data-dir="${n.flip?1:-1}">${n.flip?n.pos:n.neg}<kbd>${n.flip?n.kl[0]:n.kl[1]}</kbd></button></div>`;e.innerHTML=`
      <div class="fr-info panel">
        <div class="fr-head"><h3>Grue libre</h3><span class="fr-lvl" id="fr-lvl"></span>
          <button type="button" class="fr-ico" data-fr="pause" title="Pause : niveau, aide de la manette, quitter" aria-label="Pause">${ct("pause")}</button></div>
        <p class="fr-goal" id="fr-goal"></p>
        <p class="fr-msg" id="fr-msg" role="status" aria-live="polite"></p>
        <p class="fr-hint" id="fr-hint">Glissez pour tourner la vue \xB7 molette ou pincement pour zoomer</p>
      </div>
      <div class="fr-pause panel hidden" id="fr-pause" role="dialog" aria-modal="true" aria-labelledby="fr-pause-t">
        <h3 id="fr-pause-t">Pause</h3>
        <p class="fr-p-note">La grue est immobile.</p>
        <div class="fr-p-hits" id="fr-hits"></div>
        <div class="fr-p-lvl" role="radiogroup" aria-label="Niveau">${Object.entries(Aa).map(([n,s])=>`<button type="button" role="radio" data-lvl="${n}"><b>${s.n}</b><span>${s.d}</span></button>`).join("")}</div>
        <details class="fr-p-pad"><summary>Commandes de la manette</summary><dl>${mu.map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl></details>
        <div class="fr-p-acts"><button type="button" class="primary" data-fr="resume">${ct("play")}Reprendre</button><button type="button" data-fr="reset">${ct("replay")}Recommencer</button><button type="button" data-fr="quit">${ct("close")}Quitter la pratique</button></div>
      </div>
      <div class="fr-gauge panel" aria-label="Limiteur de moment de charge">
        <div class="fr-row"><span>Port\xE9e</span><b id="fr-reach">\u2013</b></div>
        <div class="fr-row"><span>Charge au crochet</span><b id="fr-load">0 kg</b></div>
        <div class="fr-row"><span>Capacit\xE9 \xE0 cette port\xE9e</span><b id="fr-cap">\u2013</b></div>
        <div class="fr-bar"><i id="fr-bar"></i><span class="fr-90"></span></div>
        <div class="fr-row fr-lim"><span class="fr-lamp" id="fr-lamp"></span><b id="fr-pct">\u2013</b></div>
        <div class="fr-row fr-st"><span>Stabilisateurs</span><b id="fr-stab">Rentr\xE9s</b></div>
      </div>
      <div class="fr-pad panel" role="group" aria-label="Poste de commande de la grue">
        <div class="fr-grp fr-stb"><span class="fr-lab"><span class="fr-full">Stabilisateurs</span><span class="fr-short">Stabilis.</span></span>
          <button type="button" data-fr="stab-out">Sortir<kbd>S</kbd></button><button type="button" data-fr="stab-in">Rentrer<kbd>S</kbd></button></div>
        ${Si.map(t).join("")}
        <div class="fr-grp fr-hk"><span class="fr-lab">Crochet</span>
          <button type="button" data-fr="hook" id="fr-hook">Accrocher<kbd>Espace</kbd></button>
          <button type="button" data-fr="stow" title="La grue revient seule en position de transport">Ranger la grue<kbd>P</kbd></button></div>
        <div class="fr-grp fr-ctl"><span class="fr-lab">Vue</span>
          <div class="fr-cams fr-cams-all">${mr.map(([n,s,r,a])=>`<button type="button" data-cam="${n}" title="${a}">${s}<kbd>${r}</kbd></button>`).join("")}</div>
          <div class="fr-cams"><button type="button" class="fr-cam1" data-fr="cam-next" title="Vue suivante : poste, dessus, orbite">Vue</button><button type="button" class="fr-stop" data-fr="stop" title="Arr\xEAt : tous les mouvements s'arr\xEAtent">Arr\xEAt<kbd>\xC9chap</kbd></button><button type="button" data-fr="reset">Recommencer</button></div></div>
      </div>
      <div class="fr-rotate panel" role="status"><b>Tournez votre appareil \xE0 l'horizontale</b><span>\xC0 l'horizontale, le poste de commande est sous la vue du camion-grue.</span></div>
`,document.body.appendChild(e),e.addEventListener("click",n=>{let s=n.target.closest("[data-fr]");s&&this.action(s.dataset.fr);let r=n.target.closest("[data-cam]");r&&this.setCam(r.dataset.cam);let a=n.target.closest("[data-lvl]");a&&this.setLevel(a.dataset.lvl)}),e.querySelectorAll(".fr-hold").forEach(n=>{let s=n.dataset.ax,r=+n.dataset.dir,a=l=>{l.preventDefault();try{n.setPointerCapture(l.pointerId)}catch{}this.hold[s]=r,n.classList.add("on")},o=()=>{this.hold[s]===r&&(this.hold[s]=0),n.classList.remove("on")};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())})}bindKeys(){let e={};for(let t of Si)e[t.keys[0]]=[t.k,1],e[t.keys[1]]=[t.k,-1];this.keymap=e,addEventListener("keydown",t=>{if(!this.on||t.target.closest&&t.target.closest("input, select, textarea"))return;let n=t.key.length===1?t.key.toLowerCase():t.key;if(this.slow=t.shiftKey,n==="Pause"){this.action(this.paused?"resume":"pause");return}if(this.paused){n==="Escape"&&this.action("resume");return}if(e[n]){this.keys.add(n),t.preventDefault();return}t.repeat||(n==="s"?this.action(this.stabOutT()?"stab-in":"stab-out"):n===" "?(t.preventDefault(),this.action("hook")):n==="p"?this.action("stow"):n==="Escape"?this.action("stop"):n==="1"||n==="2"||n==="3"?this.setCam(mr[+n-1][0]):n==="c"&&this.nextCam())}),addEventListener("keyup",t=>{let n=t.key.length===1?t.key.toLowerCase():t.key;this.keys.delete(n),this.slow=t.shiftKey}),addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}bindPointer(){let e=this.app.renderer.domElement,t=new Map,n=0;e.addEventListener("pointerdown",r=>{this.on&&(t.set(r.pointerId,{x:r.clientX,y:r.clientY}),n=0)}),addEventListener("pointermove",r=>{if(!this.on||!t.has(r.pointerId))return;let a=t.get(r.pointerId),o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,t.size>=2){let[c,h]=[...t.values()],u=Math.hypot(c.x-h.x,c.y-h.y);n&&(this.orbit.dist=bi(this.orbit.dist*n/u,6,45),this.userZoom=!0),n=u;return}this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.yaw-=o*.006,this.orbit.pitch=bi(this.orbit.pitch+l*.005,.05,1.4)});let s=r=>{t.delete(r.pointerId),n=0};addEventListener("pointerup",s),addEventListener("pointercancel",s),e.addEventListener("wheel",r=>{this.on&&(this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.dist=bi(this.orbit.dist*(r.deltaY>0?1.1:.9),6,45),this.userZoom=!0)},{passive:!0})}start(){let e=this.app;this.on=!0,e.mode="free",e.showScreen(null),_t("#free").classList.remove("hidden"),document.body.classList.add("free-on"),this.group.visible=!0;let t=this.app.truck;this.started?this.saved&&(Object.assign(t.state,this.saved),Object.assign(t.target,this.saved),t.update(0,0),this.showGoal()):this.reset(),this.saved=null,t.freeHook=!0,this.syncLevel(),this.setCam(this.cam),this.layoutKey=null}exit(){this.on=!1,_t("#free").classList.add("hidden"),document.body.classList.remove("free-on"),this.group.visible=!1,this.keys.clear(),this.hold={},this.vel={},this.stowing=!1,this.paused&&this.setPaused(!1);let e=this.app.truck;this.saved={...e.state},e.freeHook=!1,e.limit="off",e.leverTilt=null,e.setTarget({...Yt})}reset(){this.started=!0;let e=this.app.truck;Object.assign(e.state,Ct),Object.assign(e.target,Ct),e.update(0,0);for(let n of this.loads)n.x=n.def.at[0],n.z=n.def.at[1],n.y=0,n.obj.position.set(n.x,n.y,n.z);this.load=null,this.loadRest=!0,this.stowing=!1,this.vel={},this.mi=0,this.spoken.clear(),this.missionFlag=null,this.hits=[],this.acc=0,this.wasHit={},this.paused&&this.setPaused(!1);let t=e.tipW.clone();this.hk={x:t.x,y:t.y-e.state.drop,z:t.z,vx:0,vz:0,rest:!1},this.syncSlings(),this.showGoal(),this.msg(mt.start,!0)}showGoal(){let e=ac[this.mi];_t("#fr-goal").textContent=e?e.t:"Pratique libre : toutes les missions sont termin\xE9es."}setLevel(e){Aa[e]&&(this.level=e,this.app.store.set("freeLevel",e),this.syncLevel())}syncLevel(){_t("#fr-lvl").textContent=this.lvl().n,uc("#free [data-lvl]").forEach(e=>{let t=e.dataset.lvl===this.level;e.classList.toggle("on",t),e.setAttribute("aria-checked",String(t))})}setPaused(e){this.paused=e,e&&this.stopAll();let t=this.app.narrator;if(t&&e&&t.current&&!t.paused?(t.pause(),this.nrPaused=!0):t&&!e&&this.nrPaused&&(t.resume(),this.nrPaused=!1),e&&this.syncHits(),_t("#fr-pause").classList.toggle("hidden",!e),document.body.classList.toggle("free-paused",e),e){this.syncLevel();let n=_t('#fr-pause [data-fr="resume"]');n&&n.focus()}}noteHit(e){this.wasHit[e]||(this.wasHit[e]=!0,this.hits=this.hits||[],this.hits.push({what:e,t:performance.now()}))}syncHits(){let e=_t("#fr-hits");if(!e)return;let t=this.hits||[],n=s=>t.filter(r=>r.what===s).length;e.innerHTML=t.length?`<b>Contacts depuis le d\xE9but : ${t.length}</b><ul>${[["fleche","fl\xE8che contre un obstacle"],["charge","charge contre un obstacle"],["heurt","charge qui se balance contre un obstacle"]].filter(([s])=>n(s)).map(([s,r])=>`<li>${n(s)} \xD7 ${r}</li>`).join("")}</ul><p>Dans un vrai levage, chaque contact peut faire tomber la charge ou briser la grue. Levez plus haut et allez plus lentement pr\xE8s des obstacles.</p>`:"<b>Aucun contact avec un obstacle.</b>"}checkMission(){let e=ac[this.mi];if(!e)return;this.missionFlag&&this.missionFlag!==e.id&&(this.missionFlag=null);let t=null;if(e.id==="palette"||e.id==="madriers"){let n=this.loads.find(s=>s.def.id===(e.id==="palette"?"blocs":"madriers"));n&&this.load!==n&&Math.abs(n.x-Mi.x)<Mi.half&&Math.abs(n.z-Mi.z)<Mi.half&&(t=`${e.ok}, \xE0 ${Math.round(Math.hypot(n.x-Mi.x,n.z-Mi.z)*100)} cm du centre.`)}else if(e.id==="poutre"||e.id==="beton")this.missionFlag===e.id&&(t=e.ok);else if(e.id==="ranger"){let n=this.app.truck.state;!this.load&&this.stowed()&&n.stabH<.01&&n.stabV<.01&&(t=e.ok)}t&&(this.missionFlag=null,this.mi++,this.lastMsg=null,this.msg(t),this.msgT=8,this.app.speakPage(e.ok),this.showGoal())}msg(e,t=!1){if(e===this.lastMsg){this.msgT=4;return}this.lastMsg=e,this.msgT=4,_t("#fr-msg").textContent=e,_t("#fr-msg").classList.remove("flash"),_t("#fr-msg").offsetWidth,_t("#fr-msg").classList.add("flash"),t&&!this.spoken.has(e)&&(this.spoken.add(e),this.app.speakPage(e))}setCam(e,t=!1){this.cam=e,uc("#free [data-cam]").forEach(n=>n.classList.toggle("on",n.dataset.cam===e)),_t("#fr-hint").style.display=e==="orbite"?"":"none",t||(this.snap=!0)}nextCam(){let e=mr.findIndex(([t])=>t===this.cam);this.setCam(mr[(e+1)%mr.length][0])}stabOutT(){let e=this.app.truck.target;return e.stabH>.99&&e.stabV>.99}stabReady(){let e=this.app.truck.state;return e.stabH>.99&&e.stabV>.99}stowed(e=this.app.truck.state){return Math.abs(e.slew-Ct.slew)<.03&&Math.abs(e.a1-Ct.a1)<.03&&Math.abs(e.a2-Ct.a2)<.05&&e.ext<.02}tipOf(e){let t=this.app.truck.tipLocal(e),n=e.slew;return new R(pn-t.x*Math.cos(n),Ds+t.y-.12,t.x*Math.sin(n))}floorAt(e,t,n=null,s=!1,r=!1){let a=0,o=Math.abs(t);if(e>-4.9&&e<.25&&o<1.22&&(a=1.38),s)return o<1.2&&e>1.5&&e<4.7?2.4:a;if(r){o<.55&&(e>-2.55&&e<-1.45||e>-3.95&&e<-2.85)&&(a=2.27),o<1.2&&e>1.5&&e<3.2&&(a=2.95),o<1.2&&e>=3.2&&e<4.7&&(a=1.9);for(let l of this.loads)l!==n&&Math.abs(e-l.x)<l.w/2+.1&&Math.abs(t-l.z)<l.d/2+.1&&(a=Math.max(a,l.y+l.h));return a}o<.55&&(e>-2.55&&e<-1.45||e>-3.95&&e<-2.85)&&(a=2.27),o<1.2&&e>1.5&&e<3.2&&(a=2.95),o<1.2&&e>=3.2&&e<4.7&&(a=1.9),o<.5&&e>.45&&e<1.45&&(a=Math.max(a,2.3));for(let l of this.loads)l!==n&&Math.abs(e-l.x)<l.w/2&&Math.abs(t-l.z)<l.d/2&&(a=Math.max(a,l.y+l.h));return a}floorUnder(e,t,n){let s=0;for(let[r,a]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]])s=Math.max(s,this.floorAt(t+r*(e.w/2-.05),n+a*(e.d/2-.05),e));return s}hookFloor(e,t){return this.floorAt(e,t)+fc}evalState(e){let t=this.tipOf(e),n=Math.max(0,this.app.truck.reach(e)),s=0,r=0,a=0,o=this.load;if(o)if(this.loadRest){let v=t.y-e.drop,m=o.y+o.h+this.sling;r=Math.hypot(t.x-o.x,t.z-o.z),v>=m-.002&&(s=o.def.kg)}else{s=o.def.kg;let v=t.y-e.drop-this.sling-o.h,m=this.floorUnder(o,t.x,t.z);m>o.y+.05&&v<m&&(a=m-v)}let l=a,c=this.floorAt(t.x,t.z,null,!0)+.1;a+=Math.max(0,c-t.y);let h=this.app.truck.boomLocal(e),u=Math.cos(e.slew),d=Math.sin(e.slew);for(let[v,m,f]of[[h.p1,h.k,4],[h.k,h.tip,7]])for(let w=1;w<=f;w++){let S=w/f,x=v.x+(m.x-v.x)*S,L=v.y+(m.y-v.y)*S;if(x<.7)continue;let T=pn-x*u,A=x*d,D=Ds+L;a+=Math.max(0,this.floorAt(T,A,o,!1,!0)+dv-D)}let p=Fs(n),g=s?p?s/p:9:0;return{tip:t,r:n,lifted:s,side:r,hit:a,hitLoad:l,pct:g,cap:p}}action(e){let t=this.app.truck;if(e==="stab-out"){if(this.stabOutT())return;t.setTarget({stabH:1,stabV:1}),this.msg(mt.stabOut,!0);return}if(e==="stab-in"){if(!this.stabOutT())return;if(this.load){this.msg(mt.loadFirst,!0);return}if(!this.stowed()){this.msg(mt.stowFirst,!0);return}t.setTarget({stabH:0,stabV:0}),this.msg(mt.stabIn,!0);return}if(e==="stow"){if(this.load){this.msg(mt.loadFirst,!0);return}if(!this.stabReady()){this.msg(mt.stabFirst,!0);return}this.stowing=!0,this.msg(mt.stowing);return}if(e==="stop"){this.stopAll(),this.msg(mt.stop);return}if(e==="reset"){this.reset();return}if(e==="pause"){this.setPaused(!0);return}if(e==="cam-next"){this.nextCam();return}if(e==="resume"){this.setPaused(!1);return}if(e==="quit"){this.setPaused(!1),this.app.selectTab("home");return}if(!this.paused&&e==="hook"){if(this.load){if(!this.loadRest){this.msg(mt.notDown,!0);return}this.load=null,this.syncSlings(),this.msg(mt.released);return}let n=this.hk,s=n.y-fc,r=null,a=1e9;for(let o of this.loads){let l=Math.hypot(n.x-o.x,n.z-o.z),c=s-(o.y+o.h);l<.7&&c>-.25&&c<.9&&l<a&&(r=o,a=l)}if(!r){this.msg(mt.hookFar,!0);return}if(this.app.truck.state.drop<.9){this.msg(mt.hookShort,!0);return}this.load=r,this.loadRest=!0,this.sling=Math.max(.6+Au,n.y-(r.y+r.h)),this.syncSlings(),this.msg(`${r.def.n} : ${dc(r.def.kg)}. ${mt.hooked}`,!0)}}stopAll(){let e=this.app.truck;this.stowing=!1,this.vel={},this.hold={},this.keys.clear(),uc("#free .fr-hold.on").forEach(t=>t.classList.remove("on"));for(let t of Si)e.target[t.k]=e.state[t.k]}inputs(){let e={};for(let n of Si){let s=this.hold[n.k]||0,r=0;this.keys.has(n.keys[0])&&(r+=1),this.keys.has(n.keys[1])&&(r-=1),e[n.k]=s+r*(this.slow?uv:1)}let t=typeof navigator!="undefined"&&navigator.getGamepads?Tu():null;if(t){let n=c=>Math.abs(c)<.15?0:c,s=t.axes,r=c=>t.buttons[c]?t.buttons[c].value||(t.buttons[c].pressed?1:0):0;e.slew+=-n(s[0]||0),e.a1+=-n(s[1]||0),e.a2+=-n(s[3]||0),e.ext+=n(s[2]||0),e.drop+=n(r(7))-n(r(6));let a=this.pad.prev,o=t.buttons.map(c=>!!(c&&c.pressed)),l=c=>o[c]&&!a[c];if(l(9)&&this.action(this.paused?"resume":"pause"),this.paused){this.pad.prev=o;for(let c of Object.keys(e))e[c]=0;return e}l(0)&&this.action("hook"),l(1)&&this.action("stop"),l(2)&&this.action("stow"),l(3)&&this.action(this.stabOutT()?"stab-in":"stab-out"),l(8)&&this.nextCam(),this.pad.prev=o}for(let n of Object.keys(e))e[n]=bi(e[n],-1,1);return e}update(e){if(!this.on)return;let t=this.app.truck,n=t.state,s=t.target,r=this.inputs();if(this.paused){t.leverTilt=[0,0,0,0,0,0],this.updateCam(e),this.syncHud(),this.layout();return}for(this.acc=Math.min((this.acc||0)+e,.25);this.acc>=pc;)this.acc-=pc,this.step(r,pc);let a=l=>Math.sign(this.vel[l]||0),o=Math.abs(s.stabH-n.stabH)>.003||Math.abs(s.stabV-n.stabV)>.003?1:0;t.leverTilt=this.stowing?null:[a("slew"),a("a1"),-a("a2"),a("ext"),a("drop"),o],t.update(0,0),this.syncGuide(),this.checkMission(),this.updateCam(e),this.syncHud(),this.layout()}step(e,t){let n=this.app.truck,s=n.state,r=n.target,a=Si.some(c=>e[c.k]!==0),o=this.lvl().speed;if(a&&this.stowing&&(this.stowing=!1),this.stowing)n.setTarget({slew:Ct.slew,a1:Ct.a1,a2:Ct.a2,ext:0,drop:Math.min(s.drop,1.2)}),Math.abs(s.ext)<.005&&Math.abs(s.slew)<.005&&n.setTarget({drop:Ct.drop}),this.stowed()&&Math.abs(s.drop-Ct.drop)<.01&&(this.stowing=!1,this.msg("Grue rang\xE9e. Vous pouvez rentrer les stabilisateurs."));else{let c=null;for(let h of Si){let u=e[h.k]*h.v*o,d=this.vel[h.k]||0,p=h.v*3*t,g=d+bi(u-d,-p,p);if(Math.abs(g)<1e-5&&(g=0),this.vel[h.k]=g,!g){r[h.k]=s[h.k];continue}if(!this.stabReady()){this.vel[h.k]=0,c=c||"stab",r[h.k]=s[h.k];continue}let v=this.evalState(s),m={...s,[h.k]:bi(s[h.k]+g*t,h.min,h.max)},f=this.evalState(m),w=null,S=this.load&&!this.loadRest;if(f.hit>v.hit+1e-6?w=f.hitLoad>v.hitLoad+1e-6?"ground-load":"ground":S&&v.pct>=1&&!(h.k==="drop"&&g>0)?w="hold":f.pct>=1&&(f.pct>v.pct+1e-9||f.r>v.r+1e-5||f.lifted>v.lifted)?w="overload":f.lifted>v.lifted&&f.side>.5?w="side":this.load&&this.loadRest&&f.side>1&&f.side>v.side+1e-6&&(w="slack"),w==="overload"||w==="hold"){this.tried={pct:Math.max(f.pct,v.pct),kg:f.lifted||v.lifted,t:1.5};let x=this.load&&this.load.def.id;(x==="poutre"&&S||x==="beton")&&(this.missionFlag=x)}if(w){this.vel[h.k]=0,c=c||w,r[h.k]=s[h.k];continue}s[h.k]=m[h.k],r[h.k]=s[h.k]}c==="stab"?this.msg(mt.stabFirst,!0):c==="hold"?this.msg(mt.overloadHold,!0):c==="slack"?this.msg(mt.slack,!0):c==="overload"?this.msg(mt.overload,!0):c==="side"?this.msg(mt.side):c==="ground-load"?this.msg(mt.groundLoad,!0):c==="ground"&&this.msg(mt.ground,!0),c==="ground-load"?this.noteHit("charge"):c==="ground"?this.noteHit("fleche"):!c&&Si.some(h=>this.vel[h.k])&&(this.wasHit.charge=!1,this.wasHit.fleche=!1)}this.load&&this.loadRest&&e.drop<0&&s.drop<=Si[4].min+.01&&this.msg(mt.hoistTop,!0);let l=this.stabReady();l&&!this.wasReady&&(this.lastMsg===mt.stabFirst||this.lastMsg===mt.start)&&this.msg("Stabilisateurs sortis, au sol. Vous pouvez utiliser la grue."),this.wasReady=l,this.updateHook(t)}updateHook(e){let t=this.app.truck,n=t.state,s=this.tipOf(n),r=this.hk,a=this.load;if(a&&this.loadRest||!a&&r.rest){let u=Math.max(Ct.drop,s.y-r.y+.3);n.drop>u&&(n.drop=u,t.target.drop=u)}let o=n.drop+(a?this.sling+a.h*.5:.3),l=Math.max(1,Math.ceil(e/.004)),c=e/l,h=a&&!this.loadRest;for(let u=0;u<l;u++){if(a&&this.loadRest){let S=a.y+a.h+this.sling,x=s.y-n.drop;r.x=a.x,r.z=a.z,r.vx=0,r.vz=0,x>S+.001&&Math.hypot(s.x-a.x,s.z-a.z)<=.5&&this.evalState(n).pct<1&&(this.loadRest=!1),r.y=S;break}let d=hv/Math.max(.3,o),p=h?this.lvl().damp:.8;r.vx+=(-(r.x-s.x)*d-r.vx*p)*c,r.vz+=(-(r.z-s.z)*d-r.vz*p)*c;let g=r.x+r.vx*c,v=r.z+r.vz*c,m=Math.hypot(g-s.x,v-s.z),f=Math.max(.05,n.drop*.6);m>f&&(g=s.x+(g-s.x)*f/m,v=s.z+(v-s.z)*f/m,m=f);let w=s.y-Math.sqrt(Math.max(0,n.drop*n.drop-m*m));if(a){let S=w-this.sling-a.h,x=this.floorUnder(a,g,v);x>a.y+.05&&S<x&&x-S>.25?(Math.hypot(r.vx,r.vz)>.15&&(this.noteHit("heurt"),this.msg(mt.swingHit,!0)),r.vx=0,r.vz=0,g=r.x,v=r.z):this.wasHit&&(this.wasHit.heurt=!1);let L=this.floorUnder(a,g,v);if(w-this.sling-a.h<=L){a.x=g,a.z=v,a.y=L,this.loadRest=!0,r.x=g,r.z=v,r.y=a.y+a.h+this.sling,r.vx=0,r.vz=0;break}r.x=g,r.z=v,r.y=w,a.x=g,a.z=v,a.y=w-this.sling-a.h}else{let S=this.hookFloor(g,v);if(w<S){r.x=s.x,r.z=s.z,r.y=S,r.vx=0,r.vz=0,r.rest=!0;break}r.rest=!1,r.x=g,r.z=v,r.y=w}}t.placeHook(new R(r.x,r.y,r.z));for(let u of this.loads)u.obj.position.set(u.x,u.y,u.z);a&&h!==!this.loadRest&&this.msg(this.loadRest?"Charge pos\xE9e.":"La charge d\xE9colle. Gardez-la basse et loin des personnes."),this.syncSlings()}syncSlings(){let e=this.load;this.slings.forEach((t,n)=>{if(t.visible=!!e,!e)return;let s=new R(this.hk.x,this.hk.y-Au,this.hk.z),r=new R(e.x+(n&1?1:-1)*e.w*.4,e.y+e.h,e.z+(n&2?1:-1)*e.d*.4);this.app.truck.setBetween(t,s,r)})}updateCam(e){let t=this.app.camera,n=this.snap?1:Math.min(1,e*4);this.snap=!1;let s=this.load?new R(this.load.x,this.load.y+this.load.h/2,this.load.z):new R(this.hk.x,this.hk.y-.4,this.hk.z),r,a;if(this.cam==="poste")r=new R(pn-.9,2.7,-3.6),a=s.clone(),a.z<-.5&&(a.z=-.5),Math.hypot(a.x-r.x,a.z-r.z)<2&&a.set(pn-2,1.2,2);else if(this.cam==="dessus")r=new R(-1.8,27,1.2),a=new R(-1.2,0,1.2);else{let o=this.orbit,l=o.target;{let c=new R((pn+s.x)/2,bi((2.2+s.y)/2,1.2,4),s.z/2);l.lerp(c,Math.min(1,e*1.5));let h=Math.hypot(s.x-pn,s.z);this.userZoom||(o.dist+=(bi(15+h*.9,15,30)-o.dist)*Math.min(1,e*.8))}r=new R(l.x+Math.sin(o.yaw)*Math.cos(o.pitch)*o.dist,l.y+Math.sin(o.pitch)*o.dist,l.z+Math.cos(o.yaw)*Math.cos(o.pitch)*o.dist),a=l.clone()}this.camPos||(this.camPos=r.clone(),this.look.copy(a)),this.camPos.lerp(r,n),this.look.lerp(a,this.cam==="poste"?Math.min(1,e*3):n),n===1&&this.look.copy(a),t.position.copy(this.camPos),t.lookAt(this.look);for(let o of this.loads)o.tag.quaternion.copy(t.quaternion)}syncHud(){let e=this.app.truck,t=e.state,n=this.evalState(t),s=this.stowed(),r=this.tried;r&&r.t>0&&(r.t-=1/60,r.pct>n.pct&&(n.pct=r.pct,n.lifted=r.kg));let a=s?"off":n.pct>=1?"rouge":n.pct>=.9?"jaune":"vert";e.limit=a,_t("#fr-reach").textContent=s?"\u2013":`${cv(n.r)} m`,_t("#fr-cap").textContent=s?"\u2013":n.cap?dc(n.cap):"hors tableau",_t("#fr-load").textContent=this.load?`${dc(n.lifted)}${n.lifted?"":" (pos\xE9e)"}`:"0 kg";let o=Math.round(n.pct*100);_t("#fr-pct").textContent=s?"Grue rang\xE9e":`${o} % de la capacit\xE9${n.pct>=1?" : bloqu\xE9":""}`,_t("#fr-bar").style.width=`${Math.min(100,n.pct*100)}%`,_t("#fr-bar").className=a,_t("#fr-lamp").className=`fr-lamp ${a}`;let l=t.stabH,c=t.stabV;_t("#fr-stab").textContent=l>.99&&c>.99?"Sortis, au sol":l<.01?"Rentr\xE9s":"En mouvement",_t("#fr-stab").className=l>.99&&c>.99?"ok":"no",_t("#fr-hook").innerHTML=`${this.load?"D\xE9crocher":"Accrocher"}<kbd>Espace</kbd>`;let h=this.stabOutT();_t('#free [data-fr="stab-out"]').classList.toggle("on",h),_t("#free .fr-pad").classList.toggle("locked",!this.stabReady())}viewRect(){let e=_t("#side-nav").getBoundingClientRect(),t=e.height<innerHeight*.5?Math.max(0,e.bottom):0,n=t?0:Math.max(0,e.right);return{left:n,top:t,width:innerWidth-n,height:innerHeight-t}}layout(){let e=this.viewRect(),t=`${e.left}|${e.top}|${innerWidth}|${innerHeight}`;if(t===this.layoutKey)return;this.layoutKey=t;let n=_t("#free");n.style.left=`${e.left}px`,n.style.top=`${e.top}px`}};var za=7,fv=40,Hs=.32,Cu=30,pv=.86,mv=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ru=[{key:"slew",d:9,keys:[[0,0],[3.5,.45],[5.5,.45],[9,0]]},{key:"a1",d:8,keys:[[0,0],[3,.14],[5,.14],[8,0]]},{key:"ext",d:9,keys:[[0,0],[3.5,.35],[5.5,.35],[9,0]]},{key:"lamp",d:5}];function gv(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*mv((e-n)/(r-n))}return i[i.length-1][1]}var Ua=class{constructor(e){this.app=e,this.cam=new It(Cu,1,.1,80),this.cam.layers.set(za),this.angle=.6,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app;e.truck.root.traverse(a=>a.layers.enable(za)),e.scene.traverse(a=>{a.isLight&&a.layers.enable(za)});let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(0,0,0,.38)"),s.addColorStop(.55,"rgba(0,0,0,.16)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new On(t);this.shadow=new ke(new en(1,1),new fn({map:r,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.2,.005,.4),this.shadow.scale.set(12,8,1),this.shadow.layers.set(za),e.scene.add(this.shadow),this.ready=!0}measure(){let e=this.app.truck;e.root.updateMatrixWorld(!0);let t=new Ht().expandByObject(e.root);t.min.y=Math.max(0,t.min.y),this.box=t,this.pts=Ca(e.root).filter(s=>s.y>-.05),this.tKey=null,this.center=t.getCenter(new R);let n=t.getSize(new R);this.radius=Math.max(3,Math.hypot(n.x,n.z)/2),this.height=n.y}update(e){if(!this.active()){this.rest&&this.restore();return}let t=this.app,n=t.truck,s=t.renderer;try{this.ready||this.setup(),this.rest||(this.rest={...Yt},Object.assign(n.state,this.rest),Object.assign(n.target,this.rest),n.update(0,0),this.measure());let r=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||(this.angle+=e*(Math.PI*2/fv)),this.animate(r?0:e),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let a=this.el(),o=a.getBoundingClientRect(),l=s.getPixelRatio(),c=Math.max(40,Math.round(o.width)),h=Math.max(40,Math.round(o.height));if(h>innerHeight||c>innerWidth)return;(a.width!==Math.round(c*l)||a.height!==Math.round(h*l))&&(a.width=Math.round(c*l),a.height=Math.round(h*l));let u=this.cam;u.aspect=c/h,u.updateProjectionMatrix();let d=this.distAt(this.angle,c,h),p=this.center;u.position.set(p.x+Math.sin(this.angle)*Math.cos(Hs)*d,p.y+Math.sin(Hs)*d,p.z+Math.cos(this.angle)*Math.cos(Hs)*d),u.lookAt(p);let g=t.scene,v=g.background,m=g.fog;g.background=null,g.fog=null;let f=s.getClearColor(new Xe),w=s.getClearAlpha();s.setClearColor(this.paper(),1),s.setViewport(0,0,c,h),s.setScissor(0,0,c,h),s.setScissorTest(!0),s.clear(),s.render(g,u),s.setScissorTest(!1),s.setViewport(0,0,innerWidth,innerHeight),s.setClearColor(f,w),g.background=v,g.fog=m;let S=a.getContext("2d"),x=Math.round(h*l),L=Math.round(c*l);S.drawImage(s.domElement,0,s.domElement.height-x,L,x,0,0,L,x),a.parentElement.classList.add("live")}catch(r){console.warn("Accueil 3D indisponible",r),this.failed=!0;let a=this.el();a&&a.parentElement.classList.remove("live")}}distAt(e,t,n){let s=`${t}x${n}`;if(this.tKey!==s){this.tKey=s;let c=48,h=[],u=this.cam;u.userData.baseFov=Cu;for(let g=0;g<c;g++){let v=g/c*Math.PI*2,m=new R(Math.sin(v)*Math.cos(Hs),Math.sin(Hs),Math.cos(v)*Math.cos(Hs));h.push(Ra(u,this.pts,this.center,m,t,n,{x:0,y:0,w:t,h:n},pv,2))}let d=(g,v)=>g[(v%c+c)%c],p=h.map((g,v)=>Math.max(d(h,v-2),d(h,v-1),h[v],d(h,v+1),d(h,v+2)));this.table=p.map((g,v)=>(d(p,v-3)+d(p,v-2)+d(p,v-1)+p[v]+d(p,v+1)+d(p,v+2)+d(p,v+3))/7)}let r=this.table.length,a=(e/(Math.PI*2)%1+1)%1*r,o=Math.floor(a),l=a-o;return this.table[o%r]*(1-l)+this.table[(o+1)%r]*l}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new Xe(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}animate(e){let t=this.rest,n={...t},s="off";if(e&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:Ru[this.n++%Ru.length],t:0})),this.move)){let{m:r}=this.move;this.move.t+=e;let a=this.move.t;r.keys?n[r.key]+=gv(r.keys,a):s=a<1.6?"vert":a<3.2?"jaune":"vert",a>=r.d&&(this.move=null,this.next=5+Math.random()*5)}this.apply(n,s)}apply(e,t){let n=this.app.truck;Object.assign(n.state,e),Object.assign(n.target,e),n.limit=t,n.update(0,0)}restore(){let e=this.rest;this.rest=null,this.move=null,this.next=3,(this.app.mode==="menu"||this.app.mode==="explore")&&this.apply(e,"off")}};function gr(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function ka(i){return i.replace(/\s*\((?:RSST|LSST|CSTC|CSA|ASME|Code criminel|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|LSST|CSTC|CSA|CCQ|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function Na(i){let e=ka(gr(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var vv=1.1,Oa=[.8,.9,1,1.15,1.3,1.5],Lu="assets/voix/";function mc(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var Fa=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>mc(r)>=0).sort((r,a)=>mc(a)-mc(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[Na(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return gr(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=Na(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=Lu+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=gr(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>gr(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=Na(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=Lu+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=ka(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[ka(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=vv*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Vs="\xA0",Pu="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",xv=[[/(\S) :(?=\s|$)/g,`$1${Vs}:`],[/« /g,`\xAB${Vs}`],[/ »/g,`${Vs}\xBB`],[new RegExp(`(\\d) (?=${Pu}(?![\\w\xC0-\xFF]))`,"g"),`$1${Vs}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Vs}${Pu}(?![\\w\xC0-\xFF]))`,"g"),`$1${Vs}$2`]];function yv(i){let e=i;for(let[t,n]of xv)e=e.replace(t,n);return e}var Iu=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function Ba(i){if(i.nodeType===3){let t=i.parentNode;if(!t||Iu.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=yv(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||Iu.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())Ba(t)}function Du(i=document.body){Ba(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?Ba(n.target):n.addedNodes.forEach(Ba)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var ee=i=>document.querySelector(i),gt=i=>[...document.querySelectorAll(i)],et=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),$s=i=>et(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),wi=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Ha=(i,e=1)=>i.toFixed(e).replace(".",","),vr=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,_v=(i,e,t)=>Math.max(e,Math.min(t,i)),dt={get(i,e){try{let t=localStorage.getItem("camiongrue-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("camiongrue-"+i,JSON.stringify(e))}catch{}}},bv=i=>[i.t+".",i.d,...i.p].join(" "),Ei=[.8,.9,1,1.15,1.3,1.5],Va=(i,e="")=>`<svg class="sec-ico${e?" "+e:""}" aria-hidden="true"><use href="#ic-${i}"/></svg>`,Ft={theory:{list:hu,illus:Kl,quiz:"theory"},safety:{list:uu,illus:Ql,quiz:"safety"}},zu=[["Remblai frais, non compact\xE9",0],["Argile molle",4],["Argile ferme",10],["Sable et gravier compact\xE9s",20],["Argile dure",30],["Roc sain",100]],gc=[["Moins de 125 000 V",3],["125 000 V \xE0 250 000 V",5],["250 000 V \xE0 550 000 V",8],["Plus de 550 000 V",12]],Mv={tableau(i){i.innerHTML=`<div class="cg-tin">
        <label>Poids de la charge <span><input type="range" id="t-load" min="200" max="6000" step="50" value="1500"><b id="t-load-t"></b></span></label>
        <label>Accessoires (\xE9lingues, fourche, moufle) <span><input type="range" id="t-acc" min="0" max="600" step="10" value="150"><b id="t-acc-t"></b></span></label>
        <label>Port\xE9e (axe de rotation \u2192 crochet) <span><input type="range" id="t-r" min="2" max="12" step="0.25" value="8.5"><b id="t-r-t"></b></span></label>
      </div>
      <div class="cg-tout"><table class="cg-chart"><caption>${et(Xi.title)}</caption><thead><tr><th>Port\xE9e</th><th>Capacit\xE9</th></tr></thead><tbody>${Xi.rows.map(([t,n])=>`<tr data-m="${t}"><td>${t} m</td><td>${vr(n)}</td></tr>`).join("")}</tbody></table>
      <div id="t-res" class="cg-res"></div></div>
      <p class="note">${et(Xi.note)}</p>`;let e=()=>{let t=+ee("#t-load").value,n=+ee("#t-acc").value,s=+ee("#t-r").value,r=t+n,a=Fs(s),o=a?r/a:9;ee("#t-load-t").textContent=vr(t),ee("#t-acc-t").textContent=vr(n),ee("#t-r-t").textContent=`${Ha(s,2)} m`;let l=Xi.rows.find(([h])=>h>=s-1e-6);i.querySelectorAll("tr[data-m]").forEach(h=>h.classList.toggle("on",!!l&&+h.dataset.m===l[0]));let c=o>=1?"rouge":o>=.9?"jaune":"vert";ee("#t-res").innerHTML=`<div class="calc-key"><span>Charge totale</span><b>${vr(r)}</b></div>
        <div class="calc-key"><span>Capacit\xE9 \xE0 ${l?l[0]:"\u2013"} m</span><b>${a?vr(a):"hors tableau"}</b></div>
        <div class="calc-key"><span>Utilisation</span><b>${a?Math.round(o*100)+" %":"\u2013"}</b></div>
        <p class="cg-lamp ${c}"><i></i><b>${a?c==="rouge"?"\u2716 Surcharge : r\xE9duisez la port\xE9e ou la charge.":c==="jaune"?"\u26A0 Pr\xE8s de la capacit\xE9 : ralentissez. N'augmentez pas la port\xE9e.":"\u2714 Dans la capacit\xE9 de la grue.":"\u2716 Port\xE9e hors du tableau : ne levez pas."}</b></p>
        ${l&&l[0]!==s?`<p class="note">Port\xE9e de ${Ha(s,2)} m : lisez la ligne de ${l[0]} m, la port\xE9e plus grande.</p>`:""}`};i.addEventListener("input",e),e()},calage(i){i.innerHTML=`<div class="cg-tin">
        <label>Force sur le patin (manuel du fabricant) <span><input type="range" id="c-f" min="20" max="200" step="5" value="60"><b id="c-f-t"></b></span></label>
        <label>Type de sol <span><select id="c-s">${zu.map(([t,n],s)=>`<option value="${s}"${n===20?" selected":""}>${t}${n?` (${n} N/cm\xB2)`:""}</option>`).join("")}</select></span></label>
      </div><div class="cg-tout"><svg id="c-svg" class="cg-pad" viewBox="0 0 220 150" aria-hidden="true"></svg><div id="c-res" class="cg-res"></div></div>
      <p class="note">Capacit\xE9s du sol indicatives. En cas de doute, faites \xE9valuer le sol par une personne comp\xE9tente. La force sur le patin vient du fabricant de la grue.</p>`;let e=()=>{let t=+ee("#c-f").value,n=zu[+ee("#c-s").value][1];if(ee("#c-f-t").textContent=`${t} kN`,!n){ee("#c-svg").innerHTML='<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><path d="M60 40 L160 90 M160 40 L60 90" stroke="#c62828" stroke-width="10" stroke-linecap="round"/>',ee("#c-res").innerHTML='<p class="cg-lamp rouge"><i></i><b>\u2716 Ce sol peut c\xE9der. Ne placez pas de stabilisateur sur un remblai frais : d\xE9placez le camion.</b></p>';return}let s=t*1e3/n,r=Math.sqrt(s),a=40*40,o=_v(r/160*180,18,190);ee("#c-svg").innerHTML=`<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><rect x="${110-o/2}" y="88" width="${o}" height="12" fill="#c8a36a" stroke="#5b4a2e"/>
        <rect x="94" y="78" width="32" height="10" fill="#4590b7" stroke="#1e516d"/><rect x="104" y="22" width="12" height="56" fill="#2b7399"/>
        <path d="M110 4 V20 M104 14 L110 21 L116 14" stroke="#1e516d" stroke-width="2" fill="none"/><text x="122" y="14" font-size="11" font-weight="700" fill="#1e516d">${t} kN</text>
        <text x="110" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#3b2f1c">${Math.round(r)} cm \xD7 ${Math.round(r)} cm</text>`,ee("#c-res").innerHTML=`<div class="calc-key"><span>Calcul</span><b>${(t*1e3).toLocaleString("fr-CA")} N \xF7 ${n} N/cm\xB2</b></div>
        <div class="calc-key"><span>Surface de calage</span><b>${Math.round(s).toLocaleString("fr-CA")} cm\xB2</b></div>
        <div class="calc-key"><span>Calage carr\xE9</span><b>${Math.round(r)} cm \xD7 ${Math.round(r)} cm</b></div>
        <p class="cg-lamp ${s>a?"jaune":"vert"}"><i></i><b>${s>a?`\u26A0 Le patin de 40 cm \xD7 40 cm est trop petit : placez un calage d'au moins ${Math.round(r)} cm de c\xF4t\xE9.`:"\u2714 Le patin suffit. Placez quand m\xEAme un calage pour prot\xE9ger la surface."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()},lignes(i){i.innerHTML=`<div class="cg-tin">
        <label>Tension de la ligne <span><select id="l-v">${gc.map(([t],n)=>`<option value="${n}">${t}</option>`).join("")}</select></span></label>
        <label>Distance entre la ligne et le point le plus proche que la grue peut atteindre (fl\xE8che, c\xE2ble, charge) <span><input type="range" id="l-d" min="0" max="15" step="0.5" value="4"><b id="l-d-t"></b></span></label>
      </div><div class="cg-tout"><table class="cg-chart"><thead><tr><th>Tension</th><th>Distance minimale</th></tr></thead><tbody>${gc.map(([t,n],s)=>`<tr data-i="${s}"><td>${t}</td><td>${n} m</td></tr>`).join("")}</tbody></table><div id="l-res" class="cg-res"></div></div>
      <p class="note">Code de s\xE9curit\xE9 pour les travaux de construction, art. 5.2.1. Tension inconnue : communiquez avec le distributeur d'\xE9lectricit\xE9.</p>`;let e=()=>{let t=+ee("#l-v").value,n=gc[t][1],s=+ee("#l-d").value,r=s>=n;ee("#l-d-t").textContent=`${Ha(s)} m`,i.querySelectorAll("tr[data-i]").forEach(a=>a.classList.toggle("on",+a.dataset.i===t)),ee("#l-res").innerHTML=`<div class="calc-key"><span>Distance minimale</span><b>${n} m</b></div><div class="calc-key"><span>Distance possible</span><b>${Ha(s)} m</b></div>
        <p class="cg-lamp ${r?"vert":"rouge"}"><i></i><b>${r?"\u2714 La grue ne peut pas entrer dans la distance d'approche.":"\u2716 La grue peut entrer dans la distance d'approche. D\xE9placez le camion, r\xE9glez le limiteur de port\xE9e ou faites mettre la ligne hors tension."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()}},Sv={tableau:"Calculer la capacit\xE9",calage:"Calculer le calage",lignes:"V\xE9rifier la distance"},vc=class{constructor(){this.settings=Object.assign({quality:"high",scale:"auto",narrSlides:!1,student:!1},dt.get("settings",{})),this.store=dt,this.mode="menu",this.progress=dt.get("progress",{})||{},this.read={theory:dt.get("read-theory",{})||{},safety:dt.get("read-safety",{})||{}},this.casesDone=dt.get("casesDone",{})||{},this.deckIdx={},this.narrator=new Fa,this.narrator.setEnabled(!0),this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.phone=su(this,{kicker:"Camion-grue",title:"Op\xE9ration s\xE9curitaire d'un camion-grue",machine:"discover",machineLabel:"Le camion",practice:"grue",practiceTabs:["grue"],slide:t=>{let n=this.currentTab;this.mode==="menu"&&Ft[n]&&(this.deckUser=!0,this.showSlide(n,this.deckIdx[n]+t))}}),this.applyLook(),ee("#loading").classList.add("hidden"),this.syncNav(),addEventListener("resize",()=>{this.settings.scale==="auto"&&this.applyLook(),this.fitHome(),requestAnimationFrame(()=>this.fitSlideText())}),document.fonts&&document.fonts.ready.then(()=>{this.fitHome(),this.fitSlideText()}),requestAnimationFrame(()=>this.fitHome());let e=()=>{this.ready3D||this.ensure3D()};for(let t of["pointerdown","mousedown","touchstart","keydown","click","wheel"])addEventListener(t,e,{capture:!0,passive:!0});requestAnimationFrame(()=>setTimeout(()=>this.ensure3D(),0)),setTimeout(()=>this.ensure3D(),250)}ensure3D(){if(!this.ready3D){this.ready3D=!0;try{this.initRenderer(),this.truck=new ya(this.scene,Xi.rows),this.explorer=new Ia(this),this.free=new Da(this),this.home3d=new Ua(this),this.homePicture(),this.truck.setTarget({...Yt});let e=ee("#home-fig img");e&&this.homeImg&&(e.src=this.homeImg),this.syncSteps(),this.clock=new fa,this.loop()}catch(e){console.error(e),ee("#home-fig").classList.add("fallback");let t=ee("#loading");t.textContent="Erreur : impossible de d\xE9marrer la 3D. La formation exige WebGL. "+e.message,t.classList.remove("hidden")}}}initRenderer(){let e=this.renderer=new ra({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=Nl,e.outputColorSpace=Pt,e.toneMapping=Fl,e.toneMappingExposure=1.05,ee("#app").appendChild(e.domElement);let t=this.scene=new Es;t.background=new Xe(13622244),t.fog=new aa(13622244,40,100);let n=new ws(e);t.environment=n.fromScene(new xa,.04).texture,t.environmentIntensity=.6,t.add(new ca(16777215,8422538,1));let s=new da(16777215,1.7);s.position.set(8,20,10),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:60}),s.shadow.bias=-6e-4,t.add(s);let r=new ke(new en(200,200),new tn({color:12169891,roughness:.95}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);let a=new ke(new en(40,7),new tn({color:7172212,roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(-1,.005,0),a.receiveShadow=!0,t.add(a),this.camera=new It(50,innerWidth/innerHeight,.05,200),this.camera.position.set(-14,6,12),this.camera.lookAt(0,2.5,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()})}homePicture(){let e=this.truck,t={...e.state};Object.assign(e.state,Yt),Object.assign(e.target,Yt),e.limit="vert",e.update(0,0);let n=960,s=640,r=this.renderer,a=new It(40,n/s,.1,200);a.position.set(9,8,17),a.lookAt(-1.6,2,2.4);let o=new ze;r.getSize(o);let l=r.getPixelRatio();r.setPixelRatio(1),r.setSize(n,s,!1),r.render(this.scene,a);let c="";try{c=r.domElement.toDataURL("image/jpeg",.88)}catch{c=""}r.setPixelRatio(l),r.setSize(o.x,o.y),Object.assign(e.state,t),Object.assign(e.target,t),e.limit="off",e.update(0,0),this.homeImg=c}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.truck.update(e,t),this.mode==="explore"?this.explorer.update(e):this.mode==="free"?this.free.update(e):this.idleCamera(t),this.home3d.update(e),this.render()}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=ee("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}if(this.mode==="free"){this.camera.view&&this.camera.view.enabled&&(this.camera.clearViewOffset(),this.camera.fov=this.explorer.baseFov,this.camera.updateProjectionMatrix());let t=this.free.viewRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear();let s=t.width/Math.max(1,t.height);Math.abs(this.camera.aspect-s)>1e-4&&(this.camera.aspect=s,this.camera.updateProjectionMatrix()),e.setViewport(t.left,0,t.width,t.height),e.setScissor(t.left,0,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.mode!=="explore"&&this.camera.view&&this.camera.view.enabled&&(this.camera.clearViewOffset(),this.camera.fov=this.explorer.baseFov,this.camera.updateProjectionMatrix()),this.mode!=="explore"&&this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.05;this.camera.position.set(-1+Math.sin(t)*17,7,Math.cos(t)*15),this.camera.lookAt(-1,2.6,0)}showScreen(e){gt(".screen").forEach(t=>t.classList.add("hidden")),e&&ee(e).classList.remove("hidden"),this.syncNav()}syncNav(){document.body.classList.add("with-nav"),document.body.classList.remove("in-play","demo")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:ee("#side-nav").getBoundingClientRect().right}selectTab(e){if(e==="help"&&(this.currentTab!=="help"||this.mode!=="menu")){let n=this.mode==="explore",s=this.mode==="free";this.helpFrom={tab:n?"discover":s?"grue":this.quizFrom&&this.mode==="quiz"?this.quizFrom:this.currentTab||"home"}}if(!this.unlocked(e)){let n=bn.findIndex(r=>r.tab===e),s=bn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`Section verrouill\xE9e. Terminez d'abord la section ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),this.closeQuizInvite(),(e==="discover"||e==="grue")&&this.ensure3D(),e==="discover"||e==="grue"){gt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,e==="discover"?(this.mode==="free"&&this.free.exit(),this.mode!=="explore"&&this.explorer.start(null)):(this.mode==="explore"&&this.explorer.exit(null),this.mode!=="free"&&this.free.start()),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,gt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),gt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=ee(".menu-main");t&&(t.scrollTop=0),this.fitHome(),this.enterStep(e),(Ft[e]||e==="accidents"||e==="signals")&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Wi(e);this.stepsSeen=this.stepsSeen||dt.get("stepsSeen",{}),t&&(t.n||t.practice)&&(this.stepsSeen[e]=!0,dt.set("stepsSeen",this.stepsSeen)),this.syncSteps(),this.narrator.stop(),t&&this.speakPage(e==="home"?Sa:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=ee("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=ee("#nav-toggle .nt-cur"),t=ee(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=s=>Ft[s].list.every(r=>this.read[s][r.t]);if(this.settings.level==="connais"){let s={theory:"theoryQuiz",accidents:"accidentsQuiz",safety:"safetyQuiz",discover:"partsQuiz",signals:"signalsQuiz",synth:"review"}[e];if(s&&t[s])return{done:!0,text:""}}return e==="theory"?{done:n("theory")&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de la section"}:e==="accidents"?{done:si.every(s=>this.casesDone[s.id]),text:"r\xE9pondre \xE0 la question de chaque accident"}:e==="safety"?{done:n("safety")&&!!t.safetyQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de la section"}:e==="discover"?{done:!!this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="signals"?{done:!!t.signalsQuiz,text:"r\xE9ussir le quiz des signaux"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;let t=Wi(e);if(t&&t.practice||this.settings.level==="experimente"&&(this.progress.review||e==="synth"))return!0;let n=bn.findIndex(s=>s.tab===e);return n<0?!0:bn.slice(1,n).every(s=>this.stepReq(s.tab).done)}progressSet(e){e&&(this.progress[e]=!0,dt.set("progress",this.progress),this.syncSteps())}syncSteps(){for(let e of bn){let t=ee(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=(e.n||e.practice)&&(this.settings.student&&!e.practice?this.stepReq(e.tab).done&&e.tab!=="synth":(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=ee(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)))}document.body.classList.toggle("student",!!this.settings.student)}setLevel(e){nc(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",dt.set("settings",this.settings),gt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncLevel(),this.syncMode())}syncLevel(){let e=this.settings.level,t=nc(e);gt("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=ee("#level-path"),s=ee("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"D\xE9buter la section 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e||this.setLevel("decouvre"),e==="connais"?this.startQuiz("theory","theory"):e==="experimente"?this.startQuiz("review","synth"):this.selectTab("theory")}narrSheet(){let e=this.currentTab||"home",t=Wi(e),n=[],s=a=>({h:a.t,p:[a.d,...a.p,a.img].filter(Boolean)});return e==="home"&&(n.push({h:"Bienvenue",p:[Sa]}),n.push({h:"Votre parcours",p:bn.filter(a=>a.voice).map(a=>a.voice)})),Ft[e]&&(t.voice&&n.push({h:"Pr\xE9sentation",p:[t.voice]}),Ft[e].list.forEach(a=>n.push(s(a)))),e==="accidents"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),si.forEach(a=>n.push({h:a.title,p:[{sub:"Ce qui s'est pass\xE9"},...a.facts,{sub:"Question"},a.q,{sub:"R\xE9ponse"},a.e,{sub:"Mesures de pr\xE9vention"},...a.lessons]}))),e==="signals"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les signaux \xE0 bras",p:pr.map(a=>`**${a.t}** : ${a.d}`)}),n.push({h:"R\xE8gles des signaux",p:ic}),n.push({h:"Guider par radio",p:wa.rules})),e==="synth"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les 10 r\xE8gles d'or",p:Ta.map(a=>a.v)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les pi\xE8ces",p:it.map(hc)})),{title:e==="home"?"Accueil":e==="help"?"Outils de l'animateur":t?t.practice?t.title:`${t.n}. ${t.title}`:"",sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet();ee("#ns-sub").textContent=e;let n=t.length?t.map(c=>`<section class="ns-sec"><h3>${et(c.h)}</h3>${c.p.map(h=>typeof h=="object"?`<h4>${et(h.sub)}</h4>`:`<p>${$s(h)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",s=ee("#ns-body"),r=n.replace(/<[^>]+>/g,"").length,a=innerWidth>800,o=a&&t.length>2;s.className="ns-body"+(o?" ns-grid":""),s.innerHTML=o?n:`<div class="ns-flow">${n}</div>`;let l=s.querySelector(".ns-flow");l&&(l.style.columnCount=a?r>2600?"3":r>900?"2":"1":"1"),ee("#narr-sheet").classList.remove("hidden"),s.scrollTop=0,ee("#narr-sheet .ns-close").focus()}closeNarrSheet(){ee("#narr-sheet").classList.add("hidden")}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=Ei.find(o=>o>t+.001))!=null?r:Ei[Ei.length-1]):e<0&&(n=String((a=[...Ei].reverse().find(o=>o<t-.001))!=null?a:Ei[0])),this.settings.scale=n,dt.set("settings",this.settings);let s=ee("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitHome(),this.fitNav(),requestAnimationFrame(()=>this.fitSlideText())}flash(e){let t=ee("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=ee("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)),e.title=this.settings.narrSlides?"Narration activ\xE9e : la voix lit les pages et les diapositives. Cliquez pour la couper.":"Narration coup\xE9e : cliquez pour que la voix lise les pages et les diapositives.")}buildMenu(){gt(".app-version").forEach(t=>{t.textContent=`v${ru}`});let e="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22960%22 height=%22640%22/%3E";ee("#home-fig").innerHTML=`<img src="${this.homeImg||e}" width="960" height="640" decoding="async" alt="Le camion-grue de la formation, stabilisateurs sortis et grue d\xE9pli\xE9e"><canvas id="home-3d" role="img" aria-label="Le camion-grue de la formation, en 3D : stabilisateurs sortis, grue d\xE9pli\xE9e sur le c\xF4t\xE9 droit du camion."></canvas>`,ee("#level-row").innerHTML=tc.map(t=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${t.id}"><b>${et(t.t)}</b><span>${et(t.d)}</span></button>`).join(""),gt("#level-row [data-level]").forEach(t=>t.addEventListener("click",()=>this.setLevel(t.dataset.level))),this.syncLevel();for(let t of bn){let n=ee(`#tab-${t.tab} .sec-head`);if(!n||t.practice)continue;let s=`<span class="step-num" aria-hidden="true">${String(t.n).padStart(2,"0")}</span>`,r=Ft[t.tab]?`<div class="sec-tools"><button class="sec-reset" data-reset="${t.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>`:"";n.classList.toggle("teal",t.n%2===0),n.innerHTML=`${Va(t.icon)}${s}<div><h2 class="tab-title">${t.title}</h2><p class="lead">${t.lead}</p></div>${r}`}gt("[data-reset]").forEach(t=>t.addEventListener("click",()=>this.resetDeck(t.dataset.reset))),this.buildDeck("theory"),this.buildDeck("safety"),this.buildAccidents(),this.buildSignals(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildDeck(e){let t=Ft[e],n=this.read[e];ee("#"+e).innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${t.list.map((s,r)=>`<button class="sec-thumb${n[s.t]?" read":""}" role="tab" data-slide="${r}" title="${et(s.t)}">
        <span class="th-mini">${t.illus[s.t]||""}</span><span class="th-word">${et(s.w)}</span><i class="seen" aria-hidden="true">${ct("check")}</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="${t.quiz}" data-from="${e}" title="Quiz de la section"><span class="th-mini">${Va("quiz")}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${ct("check")}</i></button></div>
      <div class="sec-slide" id="slide-${e}"></div>
    </div>`,gt(`#${e} .sec-thumb[data-slide]`).forEach(s=>s.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,+s.dataset.slide)})),this.showSlide(e,0)}resetDeck(e){this.read[e]={},dt.set("read-"+e,{}),gt(`#${e} .sec-thumb[data-slide]`).forEach(t=>t.classList.remove("read")),this.markRead(e,Ft[e].list[this.deckIdx[e]])}showSlide(e,t){let n=Ft[e].list,s=n.length;t=(t+s)%s,this.deckIdx[e]=t;let r=n[t],a=ee("#slide-"+e),o=`<figure class="th-fig">${Ft[e].illus[r.t]||""}${r.img?`<figcaption>${et(r.img)}</figcaption>`:""}</figure>`,l=r.tool?`<div class="cg-figtabs" role="tablist"><button class="on" data-fig="img">Illustration</button><button data-fig="tool">${Sv[r.tool]}</button></div>`:"";a.classList.toggle("with-tool",!!r.tool),a.innerHTML=`<div class="cg-figcol">${l}<div class="cg-figbox">${o}</div></div>
      <div class="sec-text">${this.slideText(r,t,s)}</div>`,gt(`#${e} .sec-thumb[data-slide]`).forEach(c=>{let h=+c.dataset.slide===t;c.classList.toggle("on",h),c.setAttribute("aria-selected",String(h))}),a.querySelectorAll("[data-step-slide]").forEach(c=>c.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,t+ +c.dataset.stepSlide)})),a.querySelectorAll("[data-fig]").forEach(c=>c.addEventListener("click",()=>{a.querySelectorAll("[data-fig]").forEach(u=>u.classList.toggle("on",u===c));let h=a.querySelector(".cg-figbox");c.dataset.fig==="img"?h.innerHTML=o:(h.innerHTML='<div class="cg-tool"></div>',Mv[r.tool](h.firstChild))})),this.markRead(e,r),requestAnimationFrame(()=>this.fitSlideText()),this.deckUser&&this.speakPage(bv(r))}slideText(e,t,n){return`<h3>${et(e.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${$s(e.d)}</span></p><ul>${e.p.map(s=>`<li>${$s(s)}</li>`).join("")}</ul>
      <div class="cg-slnav"><button data-step-slide="-1">\u25C0 Pr\xE9c\xE9dente</button><span>${t+1} / ${n}</span><button class="primary" data-step-slide="1">Suivante \u25B6</button></div>`}fitSlideText(){let e=this.uiScale||1;this.secFit=this.secFit||{};for(let t of[...Object.keys(Ft),"accidents","signals"]){let n=ee(t==="accidents"?"#case-slide":t==="signals"?"#sig-slide":`#slide-${t}`),s=ee(`#tab-${t}`),r=n&&n.querySelector(":scope > .sec-text");if(!r||n.offsetParent===null)continue;let a=n.querySelector(".th-fig"),o=a&&a.querySelector("figcaption"),l=a&&(a.querySelector(".th-svg")||a.querySelector("svg")),c=()=>{r.style.fontSize="",r.style.removeProperty("--read"),n.style.removeProperty("--read"),n.classList.remove("fit-fig","sec-hug"),o&&(o.style.fontSize=""),l&&(l.style.maxHeight=""),s.classList.remove("sec-tight")};if(innerWidth<=1e3||innerWidth/e<=700||document.body.classList.contains("phone-ui")){document.body.classList.remove("sec-stack"),c();continue}document.body.classList.remove("sec-stack"),n.classList.remove("sec-hug"),n.classList.add("fit-fig");let h=()=>{let f=getComputedStyle(n);return n.clientHeight-parseFloat(f.paddingTop)-parseFloat(f.paddingBottom)},u=n.querySelector(".cg-figcol")||a,d=()=>{if(!l)return;l.style.maxHeight="";let f=u.scrollHeight-h();f>0&&(l.style.maxHeight=Math.max(80,l.getBoundingClientRect().height/(n.getBoundingClientRect().height/(n.offsetHeight||1)||1)-f)+"px")},p=()=>r.scrollHeight<=r.clientHeight+1&&(u===a||!u||u.scrollHeight<=h()+1),g=f=>{r.style.fontSize=f.toFixed(2)+"em",r.style.setProperty("--read",(18*f).toFixed(1)+"px"),n.style.setProperty("--read",(18*f).toFixed(1)+"px"),o&&(o.style.fontSize=(18*.88*Math.min(1,f+.1)).toFixed(1)+"px"),d()},v=`${innerWidth}x${innerHeight}@${e}`;if(Ft[t]&&(!this.secFit[t]||this.secFit[t].key!==v)){let f=r.innerHTML,w=Ft[t].list,S=()=>{let A=1;for(g(1);!p()&&A>.7;)A-=.04,g(A);return A},x=()=>Math.min(...w.map((A,D)=>(r.innerHTML=this.slideText(A,D,w.length),S())));s.classList.remove("sec-tight");let L=!1,T=x();T<1&&(s.classList.add("sec-tight"),L=!0,T=x()),r.innerHTML=f,r.querySelectorAll("[data-step-slide]").forEach(A=>A.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(t,this.deckIdx[t]+ +A.dataset.stepSlide)})),this.secFit[t]={key:v,z:T,tight:L}}let m=1;for(Ft[t]?(s.classList.toggle("sec-tight",this.secFit[t].tight),m=this.secFit[t].z):s.classList.remove("sec-tight"),g(m);!p()&&m>.62;)m-=.04,g(m);if(!Ft[t]&&m<.8)for(s.classList.add("sec-tight"),m=1,g(m);!p()&&m>.62;)m-=.04,g(m);t!=="accidents"&&n.classList.add("sec-hug")}}markRead(e,t){let n=Ft[e].list,s=this.read[e],r=n.every(o=>s[o.t]);s[t.t]=!0,dt.set("read-"+e,s);let a=ee(`#${e} .sec-thumb[data-slide="${n.indexOf(t)}"]`);a&&a.classList.add("read"),this.settings.student&&this.syncSteps(),!r&&n.every(o=>s[o.t])&&this.inviteQuiz(ee(`#slide-${e} .cg-figcol`)||ee(`#slide-${e}`),Ft[e].quiz,e)}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div"),r=t==="xq-start";s.className=r?"quiz-invite qi-fixed":"quiz-invite",s.setAttribute("role","dialog");let a=t==="xq-start"?'data-act="xq-start"':`data-act="quiz" data-kind="${t}" data-from="${n}"`;s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${et(r?rc:sc)}</p>
      <div class="qi-acts"><button class="primary" ${a}>Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",o=>{let l=o.target.closest("[data-act]");if(l&&l.dataset.act==="xq-start"){o.stopPropagation(),this.closeQuizInvite(),this.explorer.startQuiz();return}(l||o.target.closest(".qi-later"))&&this.closeQuizInvite()}),(r?document.body:e).appendChild(s),this.speakPage(r?rc:sc)}closeQuizInvite(){gt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}buildAccidents(){ee("#accidents").innerHTML=`<div class="sec-deck">
      <div class="sec-strip cg-cases" role="tablist">${si.map((e,t)=>`<button class="sec-thumb${this.casesDone[e.id]?" read":""}" role="tab" data-case="${t}" title="${et(e.title)}">
        <span class="th-mini">${ec[e.id]||""}</span><span class="th-word">Cas ${t+1}</span><i class="seen" aria-hidden="true">${ct("check")}</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="accidents" data-from="accidents" title="Quiz des accidents"><span class="th-mini">${Va("quiz")}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${ct("check")}</i></button></div>
      <div class="sec-slide cg-case" id="case-slide"></div></div>`,gt("#accidents [data-case]").forEach(e=>e.addEventListener("click",()=>this.showCase(+e.dataset.case,!0))),this.showCase(0)}showCase(e,t=!1){let n=si[e],s=ee("#case-slide");this.caseIdx=e;let r=wi(n.a.map((o,l)=>l));s.innerHTML=`<div class="cg-figcol"><figure class="th-fig" title="Sch\xE9ma fait pour la formation. Ce n'est pas une image de l'accident.">${ec[n.id]||""}<figcaption>Sch\xE9ma fait pour la formation. Ce n'est pas une image de l'accident.</figcaption></figure></div>
      <div class="sec-text cg-case-text"><div class="xs-ref">${et(n.ref)} \xB7 ${n.year}</div><h3>${et(n.title)}</h3>
        <h4>Ce qui s'est pass\xE9</h4><ol class="cg-facts">${n.facts.map(o=>`<li>${$s(o)}</li>`).join("")}</ol>
        <div class="cg-q"><h4>${et(n.q)}</h4><div class="quiz-a">${r.map(o=>`<button data-k="${o}">${et(n.a[o])}</button>`).join("")}</div></div>
        <div class="cg-qe"></div>
        <div class="cg-slnav"><button data-case-step="-1">\u25C0 Cas pr\xE9c\xE9dent</button><span>${e+1} / ${si.length}</span><button class="primary" data-case-step="1">Cas suivant \u25B6</button></div>
      </div>`,gt("#accidents [data-case]").forEach(o=>{let l=+o.dataset.case===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),s.querySelectorAll("[data-case-step]").forEach(o=>o.addEventListener("click",()=>this.showCase((e+ +o.dataset.caseStep+si.length)%si.length,!0)));let a=s.querySelector(".quiz-a");a.querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>{if(a.classList.contains("answered"))return;let l=+o.dataset.k,c=l===n.c;a.querySelectorAll("button").forEach(p=>{+p.dataset.k===n.c&&p.classList.add("right")}),c||o.classList.add("wrong"),a.classList.add("answered");let h=innerWidth>1e3&&!document.body.classList.contains("phone-ui")&&!document.body.classList.contains("sec-stack"),u=h?s.querySelector(".cg-figcol"):s.querySelector(".cg-qe");h&&(u.classList.add("cg-res"),u.insertAdjacentHTML("beforeend",'<div class="cg-qe"></div>')),(h?u.querySelector(".cg-qe"):u).innerHTML=`<div class="quiz-e">${c?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${et(n.e)}</div>
        <h4>Mesures de pr\xE9vention</h4><ul class="cg-lessons">${n.lessons.map(p=>`<li>${$s(p)}</li>`).join("")}</ul>`,this.casesDone[n.id]=!0,dt.set("casesDone",this.casesDone);let d=ee(`#accidents [data-case="${e}"]`);d&&d.classList.add("read"),this.syncSteps(),this.speakPage(`${n.e} ${n.lessons.join(" ")}`),requestAnimationFrame(()=>this.fitSlideText())})),t&&this.speakPage(`${n.title}. ${n.facts.join(" ")} ${n.q}`),requestAnimationFrame(()=>this.fitSlideText())}buildSignals(){this.sigSeen=dt.get("sigSeen",{})||{};let e='<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke="#1e516d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="92" y="44" width="56" height="96" rx="8" fill="#fff"/><path d="M104 44V18"/><rect x="102" y="58" width="36" height="26" rx="3" fill="#e4f1f8"/><circle cx="110" cy="100" r="4"/><circle cx="130" cy="100" r="4"/><circle cx="110" cy="118" r="4"/><circle cx="130" cy="118" r="4"/><path d="M160 70a18 18 0 0 1 0 30M172 60a32 32 0 0 1 0 50" stroke="#c4313a"/></svg>',t='<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke="#1e516d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="70" y="20" width="100" height="124" rx="4" fill="#fff"/><path d="M90 50h60M90 76h60M90 102h60M90 128h36"/><path d="m78 46 4 4 6-8M78 72l4 4 6-8M78 98l4 4 6-8" stroke="#2e9e5b"/></svg>';this.sigCards=[...pr.map(n=>({id:n.id,w:n.t,art:Ma(n.id),g:n})),{id:"regles",w:"R\xE8gles",art:t,t:"R\xE8gles des signaux",list:ic,note:"Signaux selon ASME B30.5 et B30.22, CSA Z150 et Z150.3."},{id:"radio",w:"Radio",art:e,t:"Guider par radio",list:wa.rules,radio:!0}],ee("#signals").innerHTML=`<div class="sec-deck">
      <div class="sec-strip cg-sigstrip" role="tablist">${this.sigCards.map(n=>`<button class="sec-thumb${this.sigSeen[n.id]?" read":""}" role="tab" data-sig="${n.id}" title="${et(n.w)}"><span class="th-mini">${n.art}</span><span class="th-word">${et(n.w)}</span><i class="seen" aria-hidden="true">${ct("check")}</i></button>`).join("")}
        <button class="sec-thumb sec-quiz${this.progress.signalsQuiz?" read":""}" data-act="quiz" data-kind="signals" data-from="signals" title="Quiz des signaux"><span class="th-mini">${Va("quiz")}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${ct("check")}</i></button></div>
      <div class="sec-slide cg-sig-slide" id="sig-slide"></div></div>`,gt("#signals [data-sig]").forEach(n=>n.addEventListener("click",()=>this.showSignal(n.dataset.sig,!0))),this.showSignal(pr[0].id)}showSignal(e,t=!1){let n=this.sigCards.find(o=>o.id===e),s=n.g;gt("#signals [data-sig]").forEach(o=>{let l=o.dataset.sig===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))});let r=s?`<h3>${et(s.t)}</h3><p>${et(s.d)}</p>${s.src==="usage"?`<p class="note">Usage courant, pas un signal normalis\xE9 : confirmez-le avec l'op\xE9rateur avant le levage.</p>`:""}`:`<h3>${et(n.t)}</h3><ul>${n.list.map(o=>`<li>${$s(o)}</li>`).join("")}</ul>${n.radio?`<h4>Exemple de dialogue</h4><dl class="cg-radio">${wa.example.map(([o,l])=>`<dt>${et(o)}</dt><dd>\xAB ${et(l)} \xBB</dd>`).join("")}</dl>`:""}${n.note?`<p class="note">${et(n.note)}</p>`:""}`;ee("#sig-slide").innerHTML=`<figure class="th-fig">${n.art}</figure><div class="sec-text">${r}</div>`,this.sigSeen[e]=!0,dt.set("sigSeen",this.sigSeen);let a=ee(`#signals [data-sig="${e}"]`);a&&a.classList.add("read"),t&&this.speakPage(s?`${s.t}. ${s.d}`:[n.t+".",...n.list].join(" ")),requestAnimationFrame(()=>this.fitSlideText())}buildSynth(){let e=n=>n.sig?Ma(n.sig):Ql[n.th]||Kl[n.th]||"";ee("#gold-grid").innerHTML=Ta.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${et(n.r)}</span></button>`).join(""),gt("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{gt("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(Ta[+n.dataset.gold].v)}));let t=dt.get("ready",{})||{};ee("#ready-list").innerHTML=du.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${et(n.s)}</button><button class="ready-back" data-goto="${n.tab}">Revoir</button></li>`).join(""),gt("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),dt.set("ready",t)})),ee("#next-path").innerHTML=fu.map(n=>`<li><b>${et(n.t)}</b><span>${et(n.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest("#free")&&this.uiAct(o.dataset.act,o)}),ee("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),ee("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),ee("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=ee("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");if(s){let r=()=>{s.textContent=`${String(this.narrator.rate).replace(".",",")}\xD7`};this.narrator.setRate(+dt.get("narrRate",1)||1),r(),s.addEventListener("click",()=>{let a=Oa.indexOf(this.narrator.rate);this.narrator.setRate(Oa[(a+1)%Oa.length]),dt.set("narrRate",this.narrator.rate),r()})}}let t=this.settings,n=()=>dt.set("settings",t);ee("#opt-scale").value=t.scale,ee("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),this.fitHome(),n(),requestAnimationFrame(()=>this.fitSlideText())},ee("#opt-quality").value=t.quality,ee("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer.shadowMap.enabled=t.quality!=="low",n()},ee("#opt-narr-slides").checked=t.narrSlides,ee("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},gt('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>{t.student=s.value==="student",n(),this.syncMode()}}),ee("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",ee("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!ee("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),this.syncMode(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn()),addEventListener("keydown",s=>{if(s.key==="Escape"&&this.mode==="quiz"){this.backToMenu(this.quizFrom||"synth");return}this.mode!=="menu"||s.target.closest&&s.target.closest("input, select, textarea")||Ft[this.currentTab]&&(s.key==="ArrowRight"||s.key==="ArrowLeft")&&(this.deckUser=!0,this.showSlide(this.currentTab,this.deckIdx[this.currentTab]+(s.key==="ArrowRight"?1:-1)))})}syncMode(){let e=ee("#mode-badge");if(e){let t=this.settings.student?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';e.innerHTML=`${t}<span>${this.settings.student?"Individuel":"En classe"}</span>`,e.title=this.settings.student?"Mode individuel : l'\xE9l\xE8ve ouvre les sections dans l'ordre. Cliquez pour passer en mode en classe.":"Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.",e.classList.toggle("student",!!this.settings.student)}this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=e.speaking;ee("#narr-ctl").classList.add("hidden"),ee("#narr-ctl").classList.toggle("paused",!!e.paused);let n=ee("#nc-inline");n&&(n.classList.toggle("hidden",!t),n.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;gt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale);e>1.5&&(e=1.5,this.settings.scale="1.5");let t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=1800?1.5:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t);let n=document.documentElement.style;n.setProperty("--ui-scale",e),n.setProperty("--hud-scale",Math.min(e,1.15)),n.setProperty("--page-scale",e),document.body.classList.toggle("big-ui",e>1.01),document.body.classList.toggle("ui-xl",e>=1.29),document.body.classList.toggle("ui-xxl",e>=1.45),this.uiScale=e,requestAnimationFrame(()=>this.fitNav());let s=ee("#nav-tools .tt-pct");s&&(s.innerHTML=`${Math.round(e*100)}&nbsp;%`,s.classList.toggle("manual",parseFloat(this.settings.scale)>0),ee("#nav-tools .tt-a-down").disabled=e<=Ei[0]+.001,ee("#nav-tools .tt-a-up").disabled=e>=Ei[Ei.length-1]-.001)}fitNav(){let e=ee("#side-nav"),t=document.body.classList,n=["nav-tight","nav-tight2","nav-tight3"];if(n.forEach(s=>t.toggle(s,!1)),!(!e||e.offsetParent===null)){for(let s of n){if(e.scrollHeight<=e.clientHeight+1)break;t.toggle(s,!0)}this.fitNavLabels()}}fitNavLabels(){let e=gt("#side-nav .tabs button[data-tab]").filter(s=>s.offsetParent!==null);if(e.forEach(s=>{s.style.fontSize=""}),!e.length||document.body.classList.contains("phone-ui"))return;let t=parseFloat(getComputedStyle(e[0]).fontSize),n=()=>e.some(s=>{let r=[...s.childNodes].reverse().find(c=>c.nodeType===3&&c.textContent.trim());if(!r)return!1;let a=document.createRange();a.selectNodeContents(r);let o=s.getBoundingClientRect(),l=o.width/(s.offsetWidth||1);return a.getBoundingClientRect().right>o.right-parseFloat(getComputedStyle(s).paddingRight)*l+1});for(let s=0;s<16&&n();s++)t-=.5,e.forEach(r=>{r.style.fontSize=t+"px"})}fitHome(){this.fitNav();let e=ee(".menu-main"),t=ee("#tab-home.active"),n=ee("#tab-home");if(n&&n!==t&&(n.style.zoom=""),!t||!e||e.offsetParent===null||(t.style.zoom="",innerWidth<=800||innerHeight<=500||document.body.classList.contains("mobile")))return;let s=()=>e.scrollHeight<=e.clientHeight+1;if(s())return;let r=.6,a=1;for(let o=0;o<7;o++){let l=(r+a)/2;t.style.zoom=String(l),s()?r=l:a=l}t.style.zoom=String(r)}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(e){case"quiz":this.startQuiz(t.dataset.kind,t.dataset.from);break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,dt.set("settings",this.settings),ee("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Wi(this.currentTab||"home");this.speakPage(this.currentTab==="home"?Sa:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"mode-toggle":this.settings.student=!this.settings.student,dt.set("settings",this.settings),gt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncMode();break;case"level-go":this.levelGo();break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"help-back":{let n=this.helpFrom||{tab:"home"};this.selectTab(n.tab==="help"?"home":n.tab);break}case"reset-all":window.confirm(`Recommencer la formation ?

Toute la progression est remise \xE0 z\xE9ro : sections consult\xE9es, vignettes, accidents, pi\xE8ces vues, r\xE9sultats des quiz et liste \xAB Suis-je pr\xEAt ? \xBB.`)&&(this.uiAct("reset-progress"),this.setNavOpen(!1),this.selectTab("home"));break;case"reset-progress":this.progress={},dt.set("progress",{}),this.stepsSeen={},dt.set("stepsSeen",{}),this.secFit={},this.casesDone={},dt.set("casesDone",{}),gt("#accidents [data-case]").forEach(n=>n.classList.remove("read"));for(let n of Object.keys(Ft))this.read[n]={},dt.set("read-"+n,{}),gt(`#${n} .sec-thumb[data-slide]`).forEach(s=>s.classList.remove("read"));dt.set("ready",{}),this.buildSynth(),dt.set("partsSeen",[]),this.explorer&&(this.explorer.seen.clear(),gt(".xp-item.seen").forEach(n=>n.classList.remove("seen")),this.explorer.syncProgress()),this.syncSteps(),this.flash("Progression effac\xE9e : sections, vignettes, accidents, pi\xE8ces, quiz et \xAB Suis-je pr\xEAt ? \xBB.");break;default:break}}quizBase(e){let t=pr.filter(o=>o.src==="norme"),n=()=>t.map(o=>({q:"Quel est ce signal ?",svg:Ma(o.id),a:[o.t,...wi(t.filter(l=>l!==o)).slice(0,3).map(l=>l.t)],c:0,e:o.d})),s=()=>si.map(o=>({q:`${o.title} : ${o.q.charAt(0).toLowerCase()}${o.q.slice(1)}`,a:o.a,c:o.c,e:o.e}));if(e==="theory"||e==="safety")return Ea.filter(o=>o.s===e);if(e==="signals")return[...Ea.filter(o=>o.s==="signals"),...wi(n()).slice(0,7)];if(e==="accidents")return s();let r=(o,l)=>wi(Ea.filter(o)).slice(0,l),a=[...r(o=>o.s==="review",1),...r(o=>o.k==="elec",1),...r(o=>o.k==="charge",1)];return[...a,...r(o=>o.s==="theory",2),...r(o=>o.s==="safety"&&!a.includes(o),2),...wi(s()).slice(0,1),...r(o=>o.s==="signals",1),...wi(n()).slice(0,1)]}nextSection(e){let t=bn.findIndex(n=>n.tab===e);return t>=0&&bn[t+1]?bn[t+1]:null}startQuiz(e,t){this.narrator.stop(),this.quizFrom=t,this.quizKind=e,this.closeQuizInvite();let n=wi(this.quizBase(e)).slice(0,10).map(s=>({...s,order:wi(s.a.map((r,a)=>a))}));this.quiz={qs:n,i:0,good:0},this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=ee("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({theory:"theoryQuiz",safety:"safetyQuiz",review:"review",signals:"signalsQuiz",accidents:"accidentsQuiz"}[this.quizKind]);let a=this.nextSection({theory:"theory",safety:"safety",review:"synth",signals:"signals",accidents:"accidents"}[this.quizKind]);t.innerHTML=`<h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${r?a?"Objectif atteint. Passez \xE0 la section suivante.":"Objectif atteint.":"Revoyez ensemble les points manqu\xE9s. Ensuite, refaites le quiz."}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${r&&a?`<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${et(a.title)} ${ct("forward")}</button>`:'<button id="qz-close" class="primary">Terminer</button>'}</div>`,ee("#qz-nextsec")&&(ee("#qz-nextsec").onclick=()=>{this.mode="menu",this.showScreen("#menu"),this.selectTab(a.tab)}),ee("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),ee("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${et(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${et(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,ee("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),ee("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${et(n.e)}</div>`,ee("#qz-next").classList.remove("hidden")})),ee("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.mode="menu",this.showScreen("#menu"),this.selectTab(e)}};addEventListener("DOMContentLoaded",()=>{try{window.app=new vc,Du()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
