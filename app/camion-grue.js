(()=>{var xl="170";var au=0,sc=1,ou=2;var uh=1,_l=2,Vn=3,ui=0,kt=1,$n=2,ci=0,rs=1,rc=2,ac=3,oc=4,lu=5,Ei=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,no=204,io=205,vu=206,xu=207,_u=208,yu=209,bu=210,Mu=211,Su=212,wu=213,Eu=214,so=0,ro=1,ao=2,cs=3,oo=4,lo=5,co=6,ho=7,dh=0,Tu=1,Au=2,hi=0,Cu=1,Ru=2,Lu=3,yl=4,Pu=5,Iu=6,Du=7;var fh=300,hs=301,us=302,uo=303,fo=304,oa=306,po=1e3,Ci=1001,mo=1002,gn=1003,Uu=1004;var fr=1005;var En=1006,Ta=1007;var Ri=1008;var Xn=1009,ph=1010,mh=1011,qs=1012,bl=1013,Li=1014,Gn=1015,Qs=1016,Ml=1017,Sl=1018,ds=1020,gh=35902,vh=1021,xh=1022,mn=1023,_h=1024,yh=1025,as=1026,fs=1027,bh=1028,wl=1029,Mh=1030,El=1031;var Tl=1033,Nr=33776,zr=33777,kr=33778,Fr=33779,go=35840,vo=35841,xo=35842,_o=35843,yo=36196,bo=37492,Mo=37496,So=37808,wo=37809,Eo=37810,To=37811,Ao=37812,Co=37813,Ro=37814,Lo=37815,Po=37816,Io=37817,Do=37818,Uo=37819,No=37820,zo=37821,Or=36492,ko=36494,Fo=36495,Sh=36283,Oo=36284,Bo=36285,Vo=36286;var Br=2300,Ho=2301,Aa=2302,lc=2400,cc=2401,hc=2402;var Nu=3200,zu=3201;var wh=0,ku=1,li="",At="srgb",xs="srgb-linear",la="linear",rt="srgb";var $i=7680;var uc=519,Fu=512,Ou=513,Bu=514,Eh=515,Vu=516,Hu=517,$u=518,Gu=519,dc=35044;var fc="300 es",Wn=2e3,Vr=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,$s=Math.PI/180,Xs=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Al(i,e){return(i%e+e)%e}function Wu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qu(i,e,t){return i!==e?(t-i)/(e-i):0}function Gs(i,e,t){return(1-t)*i+t*e}function Xu(i,e,t,n){return Gs(i,e,1-Math.exp(-t*n))}function Yu(i,e=1){return e-Math.abs(Al(i,e*2)-e)}function Zu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ju(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ku(i,e){return i+Math.random()*(e-i)}function Qu(i){return i*(.5-Math.random())}function ed(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function td(i){return i*$s}function nd(i){return i*Xs}function id(i){return(i&i-1)===0&&i!==0}function sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Th={DEG2RAD:$s,RAD2DEG:Xs,generateUUID:_s,clamp:Ht,euclideanModulo:Al,mapLinear:Wu,inverseLerp:qu,lerp:Gs,damp:Xu,pingpong:Yu,smoothstep:Zu,smootherstep:Ju,randInt:ju,randFloat:Ku,randFloatSpread:Qu,seededRandom:ed,degToRad:td,radToDeg:nd,isPowerOfTwo:id,ceilPowerOfTwo:sd,floorPowerOfTwo:rd,setQuaternionFromProperEuler:ad,normalize:Bt,denormalize:is},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],E=s[1],S=s[4],y=s[7],N=s[2],A=s[5],C=s[8];return r[0]=a*v+o*E+l*N,r[3]=a*m+o*S+l*A,r[6]=a*f+o*y+l*C,r[1]=c*v+h*E+u*N,r[4]=c*m+h*S+u*A,r[7]=c*f+h*y+u*C,r[2]=d*v+p*E+g*N,r[5]=d*m+p*S+g*A,r[8]=d*f+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new Fe;function Ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Hr("canvas");return i.style.display="block",i}var mc={};function Vs(i){i in mc||(mc[i]=!0,console.warn(i))}function ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var je={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?la:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gc=[.64,.33,.3,.6,.15,.06],vc=[.2126,.7152,.0722],xc=[.3127,.329],_c=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[xs]:{primaries:gc,whitePoint:xc,transfer:la,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:vc,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:gc,whitePoint:xc,transfer:rt,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:vc,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var Gi,$o=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=Hr("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ud=0,$r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ra(s[a].image)):r.push(Ra(s[a]))}else r=Ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,tn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=En,a=Ri,o=mn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=_s(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=fh;tn.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,N=(f+1)/2,A=(h+d)/4,C=(u+v)/4,D=(g+m)/4;return S>y&&S>N?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=C/n):y>N?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=D/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new $r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let N=Math.sqrt(S),A=Math.atan2(N,f*E);m=Math.sin(m*A)/N,o=Math.sin(o*A)/N}let y=o*E;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return La.copy(this).projectOnVector(e),this.sub(La)}reflect(e){return this.sub(La.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new R,bc=new fi,vn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),mr.subVectors(this.max,zs),Wi.subVectors(e.a,zs),qi.subVectors(e.b,zs),Xi.subVectors(e.c,zs),ni.subVectors(qi,Wi),ii.subVectors(Xi,qi),xi.subVectors(Wi,Xi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-xi.z,xi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,xi.z,0,-xi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-xi.y,xi.x,0];return!Pa(t,Wi,qi,Xi,mr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Wi,qi,Xi,mr))?!1:(gr.crossVectors(ni,ii),t=[gr.x,gr.y,gr.z],Pa(t,Wi,qi,Xi,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new R,new R,new R,new R,new R,new R,new R,new R],dn=new R,pr=new vn,Wi=new R,qi=new R,Xi=new R,ni=new R,ii=new R,xi=new R,zs=new R,mr=new R,gr=new R,_i=new R;function Pa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fd=new vn,ks=new R,Ia=new R,Ys=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Ia)),this.expandByPoint(ks.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new R,Da=new R,vr=new R,si=new R,Ua=new R,xr=new R,Na=new R,Wr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Da.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Da);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=si.dot(this.direction),l=-si.dot(vr),c=si.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(vr,d),p}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){Ua.subVectors(t,e),xr.subVectors(n,e),Na.crossVectors(Ua,xr);let a=this.direction.dot(Na),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);let l=o*this.direction.dot(xr.crossVectors(si,xr));if(l<0)return null;let c=o*this.direction.dot(Ua.cross(si));if(c<0||l+c>a)return null;let h=-o*si.dot(Na);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pd,e,md)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ri.crossVectors(n,Qt),ri.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ri.crossVectors(n,Qt)),ri.normalize(),_r.crossVectors(Qt,ri),s[0]=ri.x,s[4]=_r.x,s[8]=Qt.x,s[1]=ri.y,s[5]=_r.y,s[9]=Qt.y,s[2]=ri.z,s[6]=_r.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],E=n[3],S=n[7],y=n[11],N=n[15],A=s[0],C=s[4],D=s[8],M=s[12],_=s[1],T=s[5],F=s[9],z=s[13],$=s[2],j=s[6],W=s[10],ne=s[14],G=s[3],le=s[7],me=s[11],Te=s[15];return r[0]=a*A+o*_+l*$+c*G,r[4]=a*C+o*T+l*j+c*le,r[8]=a*D+o*F+l*W+c*me,r[12]=a*M+o*z+l*ne+c*Te,r[1]=h*A+u*_+d*$+p*G,r[5]=h*C+u*T+d*j+p*le,r[9]=h*D+u*F+d*W+p*me,r[13]=h*M+u*z+d*ne+p*Te,r[2]=g*A+v*_+m*$+f*G,r[6]=g*C+v*T+m*j+f*le,r[10]=g*D+v*F+m*W+f*me,r[14]=g*M+v*z+m*ne+f*Te,r[3]=E*A+S*_+y*$+N*G,r[7]=E*C+S*T+y*j+N*le,r[11]=E*D+S*F+y*W+N*me,r[15]=E*M+S*z+y*ne+N*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],E=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,y=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,N=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=t*E+n*S+s*y+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=E*C,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*C,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*C,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*C,e[4]=S*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*C,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*f-t*u*f)*C,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=N*C,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,E=l*c,S=l*h,y=l*u,N=n.x,A=n.y,C=n.z;return s[0]=(1-(v+f))*N,s[1]=(p+y)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-E)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),a=Yi.set(s[4],s[5],s[6]).length(),o=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);let c=1/r,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Wn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,v;if(o===Wn)g=(a+r)*u,v=-2*u;else if(o===Vr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new R,fn=new bt,pd=new R(0,0,0),md=new R(1,1,1),ri=new R,_r=new R,Qt=new R,Mc=new bt,Sc=new fi,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gd=0,wc=new R,Zi=new fi,Fn=new bt,yr=new R,Fs=new R,vd=new R,xd=new fi,Ec=new R(1,0,0),Tc=new R(0,1,0),Ac=new R(0,0,1),Cc={type:"added"},_d={type:"removed"},Ji={type:"childadded",child:null},za={type:"childremoved",child:null},Gt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Tn,n=new fi,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Fe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Fs,yr,this.up):Fn.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_d),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new R(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new R,On=new R,ka=new R,Bn=new R,ji=new R,Ki=new R,Rc=new R,Fa=new R,Oa=new R,Ba=new R,Va=new at,Ha=new at,$a=new at,Ti=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),On.subVectors(n,t),ka.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(On),l=pn.dot(ka),c=On.dot(On),h=On.dot(ka),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Va.setScalar(0),Ha.setScalar(0),$a.setScalar(0),Va.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),On.subVectors(e,t),pn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),Ki.subVectors(r,n),Fa.subVectors(e,n);let l=ji.dot(Fa),c=Ki.dot(Fa);if(l<=0&&c<=0)return t.copy(n);Oa.subVectors(e,s);let h=ji.dot(Oa),u=Ki.dot(Oa);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ji,a);Ba.subVectors(e,r);let p=ji.dot(Ba),g=Ki.dot(Ba);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ki,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Rc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Rc,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(ji,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},br={h:0,s:0,l:0};function Ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Al(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ga(a,r,e+1/3),this.g=Ga(a,r,e),this.b=Ga(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return je.fromWorkingColorSpace(zt.copy(this),e),Math.round(Ht(zt.r*255,0,255))*65536+Math.round(Ht(zt.g*255,0,255))*256+Math.round(Ht(zt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=At){je.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(br);let n=Gs(ai.h,br.h,t),s=Gs(ai.s,br.s,t),r=Gs(ai.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new He;He.NAMES=Ch;var yd=0,Pi=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=_s(),this.name="",this.blending=rs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new R,Mr=new Oe,ln=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var qr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},bd=0,on=new bt,Wa=new Gt,Qi=new R,en=new vn,Os=new vn,Pt=new R,Zn=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?Xr:qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(en.min,Os.min),en.expandByPoint(Pt),Pt.addVectors(en.max,Os.max),en.expandByPoint(Pt)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),Pt.add(Qi)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;let c=new R,h=new R,u=new R,d=new Oe,p=new Oe,g=new Oe,v=new R,m=new R;function f(D,M,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[D].add(v),o[M].add(v),o[_].add(v),l[D].add(m),l[M].add(m),l[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,M=E.length;D<M;++D){let _=E[D],T=_.start,F=_.count;for(let z=T,$=T+F;z<$;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new R,y=new R,N=new R,A=new R;function C(D){N.fromBufferAttribute(s,D),A.copy(N);let M=o[D];S.copy(M),S.sub(N.multiplyScalar(N.dot(M))).normalize(),y.crossVectors(A,M);let T=y.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,T)}for(let D=0,M=E.length;D<M;++D){let _=E[D],T=_.start,F=_.count;for(let z=T,$=T+F;z<$;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ln(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new bt,yi=new Wr,Sr=new Ys,Pc=new R,wr=new R,Er=new R,Tr=new R,qa=new R,Ar=new R,Ic=new R,Cr=new R,Ue=class extends Gt{constructor(e=new Zn,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,e),a?Ar.addScaledVector(qa,h):Ar.addScaledVector(qa.sub(t),h))}t.add(Ar)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Sr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Sr,Pc)===null||yi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Lc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,N=S;y<N;y+=3){let A=o.getX(y),C=o.getX(y+1),D=o.getX(y+2);s=Rr(this,f,e,n,c,h,u,A,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Rr(this,a,e,n,c,h,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,N=S;y<N;y+=3){let A=y,C=y+1,D=y+2;s=Rr(this,f,e,n,c,h,u,A,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=m,S=m+1,y=m+2;s=Rr(this,a,e,n,c,h,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Md(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cr);return c<t.near||c>t.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Tr);let h=Md(i,e,t,n,wr,Er,Tr,Ic);if(h){let u=new R;Ti.getBarycoord(Ic,wr,Er,Tr,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,l,c,u,new Oe)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,u,new Oe)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Ti.getNormal(wr,Er,Tr,d.normal),h.face=d,h.barycoord=u}return h}var _n=class i extends Zn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(v,m,f,E,S,y,N,A,C,D,M){let _=y/C,T=N/D,F=y/2,z=N/2,$=A/2,j=C+1,W=D+1,ne=0,G=0,le=new R;for(let me=0;me<W;me++){let Te=me*T-z;for(let Ge=0;Ge<j;Ge++){let lt=Ge*_-F;le[v]=lt*E,le[m]=Te*S,le[f]=$,c.push(le.x,le.y,le.z),le[v]=0,le[m]=0,le[f]=A>0?1:-1,h.push(le.x,le.y,le.z),u.push(Ge/C),u.push(1-me/D),ne+=1}}for(let me=0;me<D;me++)for(let Te=0;Te<C;Te++){let Ge=d+Te+j*me,lt=d+Te+j*(me+1),Y=d+(Te+1)+j*(me+1),ie=d+(Te+1)+j*me;l.push(Ge,lt,ie),l.push(lt,Y,ie),G+=6}o.addGroup(p,G,M),p+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var wd={clone:ps,merge:Vt},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Pi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new R,Dc=new Oe,Uc=new Oe,Ct=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Uc),t.subVectors(Uc,Dc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},es=-90,ts=1,qo=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Ct(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Ct(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Ct(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new Ct(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new Ct(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zr=class extends tn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:ci});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=En),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Xa=new R,Ad=new R,Cd=new Fe,Hn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xa.subVectors(n,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cd.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new Ys,Lr=new R,Js=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],E=s[13],S=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+a,d+h,m+g,y+E).normalize(),n[3].setComponents(l-a,d-h,m-g,y-E).normalize(),n[4].setComponents(l-o,d-u,m-v,y-S).normalize(),t===Wn)n[5].setComponents(l+o,d+u,m+v,y+S).normalize();else if(t===Vr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wt=class i extends Zn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let E=f*d-a;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-E,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let S=E+c*f,y=E+c*(f+1),N=E+1+c*(f+1),A=E+1+c*f;p.push(S,y,A),p.push(y,N,A)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Rf=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Ld,alphahash_pars_fragment:Pd,alphamap_fragment:Id,alphamap_pars_fragment:Dd,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Fd,batching_vertex:Od,begin_vertex:Bd,beginnormal_vertex:Vd,bsdfs:Hd,iridescence_fragment:$d,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:jd,color_vertex:Kd,common:Qd,cube_uv_reflection_fragment:ef,defaultnormal_vertex:tf,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:rf,emissivemap_pars_fragment:af,colorspace_fragment:of,colorspace_pars_fragment:lf,envmap_fragment:cf,envmap_common_pars_fragment:hf,envmap_pars_fragment:uf,envmap_pars_vertex:df,envmap_physical_pars_fragment:Sf,envmap_vertex:ff,fog_vertex:pf,fog_pars_vertex:mf,fog_fragment:gf,fog_pars_fragment:vf,gradientmap_pars_fragment:xf,lightmap_pars_fragment:_f,lights_lambert_fragment:yf,lights_lambert_pars_fragment:bf,lights_pars_begin:Mf,lights_toon_fragment:wf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:Af,lights_physical_fragment:Cf,lights_physical_pars_fragment:Rf,lights_fragment_begin:Lf,lights_fragment_maps:Pf,lights_fragment_end:If,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Ff,map_particle_fragment:Of,map_particle_pars_fragment:Bf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:$f,morphcolor_vertex:Gf,morphnormal_vertex:Wf,morphtarget_pars_vertex:qf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:Zf,normal_pars_fragment:Jf,normal_pars_vertex:jf,normal_vertex:Kf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:ap,project_vertex:op,dithering_fragment:lp,dithering_pars_fragment:cp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:fp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:vp,skinning_vertex:xp,skinnormal_vertex:_p,specularmap_fragment:yp,specularmap_pars_fragment:bp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:wp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:Cp,worldpos_vertex:Rp,background_vert:Lp,background_frag:Pp,backgroundCube_vert:Ip,backgroundCube_frag:Dp,cube_vert:Up,cube_frag:Np,depth_vert:zp,depth_frag:kp,distanceRGBA_vert:Fp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:Vp,linedashed_vert:Hp,linedashed_frag:$p,meshbasic_vert:Gp,meshbasic_frag:Wp,meshlambert_vert:qp,meshlambert_frag:Xp,meshmatcap_vert:Yp,meshmatcap_frag:Zp,meshnormal_vert:Jp,meshnormal_frag:jp,meshphong_vert:Kp,meshphong_frag:Qp,meshphysical_vert:em,meshphysical_frag:tm,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:am,shadow_frag:om,sprite_vert:lm,sprite_frag:cm},ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},wn={basic:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Vt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Vt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Vt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Vt([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Vt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Vt([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Vt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Vt([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Vt([ae.common,ae.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Vt([ae.lights,ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};wn.physical={uniforms:Vt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Pr={r:0,b:0,g:0},Mi=new Tn,hm=new bt;function um(i,e,t,n,s,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,y=g(E);y===null?f(o,l):y&&y.isColor&&(f(y,1),S=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let y=g(S);y&&(y.isCubeTexture||y.mapping===oa)?(h===void 0&&(h=new Ue(new _n(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ps(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(S.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Mi)),h.material.toneMapped=je.getTransfer(y.colorSpace)!==rt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ue(new Wt(2,2),new An({name:"BackgroundMaterial",uniforms:ps(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=je.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,S){E.getRGB(Pr,Rh(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:v,addToRenderList:m}}function dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,T,F,z,$){let j=!1,W=u(z,F,T);r!==W&&(r=W,c(r.object)),j=p(_,z,F,$),j&&g(_,z,F,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(_,T,F,z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,T,F){let z=F.wireframe===!0,$=n[_.id];$===void 0&&($={},n[_.id]=$);let j=$[T.id];j===void 0&&(j={},$[T.id]=j);let W=j[z];return W===void 0&&(W=d(l()),j[z]=W),W}function d(_){let T=[],F=[],z=[];for(let $=0;$<t;$++)T[$]=0,F[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:z,object:_,attributes:{},index:null}}function p(_,T,F,z){let $=r.attributes,j=T.attributes,W=0,ne=F.getAttributes();for(let G in ne)if(ne[G].location>=0){let me=$[G],Te=j[G];if(Te===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),me===void 0||me.attribute!==Te||Te&&me.data!==Te.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(_,T,F,z){let $={},j=T.attributes,W=0,ne=F.getAttributes();for(let G in ne)if(ne[G].location>=0){let me=j[G];me===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(me=_.instanceColor));let Te={};Te.attribute=me,me&&me.data&&(Te.data=me.data),$[G]=Te,W++}r.attributes=$,r.attributesNum=W,r.index=z}function v(){let _=r.newAttributes;for(let T=0,F=_.length;T<F;T++)_[T]=0}function m(_){f(_,0)}function f(_,T){let F=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;F[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),$[_]!==T&&(i.vertexAttribDivisor(_,T),$[_]=T)}function E(){let _=r.newAttributes,T=r.enabledAttributes;for(let F=0,z=T.length;F<z;F++)T[F]!==_[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function S(_,T,F,z,$,j,W){W===!0?i.vertexAttribIPointer(_,T,F,$,j):i.vertexAttribPointer(_,T,F,z,$,j)}function y(_,T,F,z){v();let $=z.attributes,j=F.getAttributes(),W=T.defaultAttributeValues;for(let ne in j){let G=j[ne];if(G.location>=0){let le=$[ne];if(le===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),le!==void 0){let me=le.normalized,Te=le.itemSize,Ge=e.get(le);if(Ge===void 0)continue;let lt=Ge.buffer,Y=Ge.type,ie=Ge.bytesPerElement,Se=Y===i.INT||Y===i.UNSIGNED_INT||le.gpuType===bl;if(le.isInterleavedBufferAttribute){let ce=le.data,Le=ce.stride,Ne=le.offset;if(ce.isInstancedInterleavedBuffer){for(let We=0;We<G.locationSize;We++)f(G.location+We,ce.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let We=0;We<G.locationSize;We++)m(G.location+We);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let We=0;We<G.locationSize;We++)S(G.location+We,Te/G.locationSize,Y,me,Le*ie,(Ne+Te/G.locationSize*We)*ie,Se)}else{if(le.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)f(G.location+ce,le.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ce=0;ce<G.locationSize;ce++)S(G.location+ce,Te/G.locationSize,Y,me,Te*ie,Te/G.locationSize*ce*ie,Se)}}else if(W!==void 0){let me=W[ne];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(G.location,me);break;case 3:i.vertexAttrib3fv(G.location,me);break;case 4:i.vertexAttrib4fv(G.location,me);break;default:i.vertexAttrib1fv(G.location,me)}}}}E()}function N(){D();for(let _ in n){let T=n[_];for(let F in T){let z=T[F];for(let $ in z)h(z[$].object),delete z[$];delete T[F]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let F in T){let z=T[F];for(let $ in z)h(z[$].object),delete z[$];delete T[F]}delete n[_.id]}function C(_){for(let T in n){let F=n[T];if(F[_.id]===void 0)continue;let z=F[_.id];for(let $ in z)h(z[$].object),delete z[$];delete F[_.id]}}function D(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function fm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:N,maxSamples:A}}function mm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,S=E*4,y=f.clippingState||null;l.value=y,y=h(g,d,S,p);for(let N=0;N!==S;++N)y[N]=t[N];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function gm(i){let e=new WeakMap;function t(a,o){return o===uo?a.mapping=hs:o===fo&&(a.mapping=us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===uo||o===fo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jr=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=4,Nc=[.125,.215,.35,.446,.526,.582],Ai=20,Ya=new Jr,zc=new He,Za=null,Ja=0,ja=0,Ka=!1,wi=(1+Math.sqrt(5))/2,ns=1/wi,kc=[new R(-wi,ns,0),new R(wi,ns,0),new R(-ns,0,wi),new R(ns,0,wi),new R(0,wi,-ns),new R(0,wi,ns),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ja,ja),this._renderer.xr.enabled=Ka,e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Qs,format:mn,colorSpace:xs,depthBuffer:!1},s=Fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=xm(r,e,t)}return s}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,n,s){let o=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zc),h.toneMapping=hi,h.autoClear=!1;let p=new xn({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new Ue(new _n,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(zc),v=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let S=this._cubeSize;Ir(s,E*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ya)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ue(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ai-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);let f=[],E=0;for(let C=0;C<Ai;++C){let D=C/v,M=Math.exp(-D*D/2);f.push(M),C===0?E+=M:C<m&&(E+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],N=3*y*(s>S-ss?s-S+ss:0),A=4*(this._cubeSize-y);Ir(t,N,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Ya)}};function vm(i){let e=[],t=[],n=[],s=i,r=i-ss+1+Nc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ss?l=Nc[a-i+ss-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,E=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,D=A>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];E.set(M,v*g*A),S.set(d,m*g*A);let _=[A,A,A,A,A,A];y.set(_,f*g*A)}let N=new Zn;N.setAttribute("position",new ln(E,v)),N.setAttribute("uv",new ln(S,m)),N.setAttribute("faceIndex",new ln(y,f)),e.push(N),s>ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fc(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xm(i,e,t){let n=new Float32Array(Ai),s=new R(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Oc(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Bc(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function _m(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===uo||l===fo,h=l===hs||l===us;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let S=0,y=E.length;S<y;S+=3){let N=E[S+0],A=E[S+1],C=E[S+2];d.push(N,A,A,C,C,N)}}else if(g!==void 0){let E=g.array;v=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){let N=S+0,A=S+1,C=S+2;d.push(N,A,A,C,C,N)}}else return;let m=new(Ah(d)?Xr:qr)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Mm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*v[E];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,N=1;y>e.maxTextureSize&&(N=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*N*4*u),C=new Gr(A,y,N,u);C.type=Gn,C.needsUpdate=!0;let D=S*4;for(let _=0;_<u;_++){let T=m[_],F=f[_],z=E[_],$=y*N*4*_;for(let j=0;j<T.count;j++){let W=j*D;p===!0&&(s.fromBufferAttribute(T,j),A[$+W+0]=s.x,A[$+W+1]=s.y,A[$+W+2]=s.z,A[$+W+3]=0),g===!0&&(s.fromBufferAttribute(F,j),A[$+W+4]=s.x,A[$+W+5]=s.y,A[$+W+6]=s.z,A[$+W+7]=0),v===!0&&(s.fromBufferAttribute(z,j),A[$+W+8]=s.x,A[$+W+9]=s.y,A[$+W+10]=s.z,A[$+W+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Oe(y,N)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Em(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var jr=class extends tn{constructor(e,t,n,s,r,a,o,l,c,h=as){if(h!==as&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Li),n===void 0&&h===fs&&(n=ds),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ph=new tn,Vc=new jr(1,1),Ih=new Gr,Dh=new Wo,Uh=new Zr,Hc=[],$c=[],Gc=new Float32Array(16),Wc=new Float32Array(9),qc=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=$c[e];t===void 0&&(t=new Int32Array(e),$c[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),Lt(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),Lt(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),Lt(t,n)}}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vc.compareFunction=Eh,r=Vc):r=Ph,t.setTexture2D(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dh,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uh,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ih,s)}function Wm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Lm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Gm}}function qm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Ym(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Jm(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jm(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Km(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qm(i,e){i.uniform1iv(this.addr,e)}function eg(i,e){i.uniform2iv(this.addr,e)}function tg(i,e){i.uniform3iv(this.addr,e)}function ng(i,e){i.uniform4iv(this.addr,e)}function ig(i,e){i.uniform1uiv(this.addr,e)}function sg(i,e){i.uniform2uiv(this.addr,e)}function rg(i,e){i.uniform3uiv(this.addr,e)}function ag(i,e){i.uniform4uiv(this.addr,e)}function og(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ph,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uh,r[a])}function hg(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ih,r[a])}function ug(i){switch(i){case 5126:return qm;case 35664:return Xm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return jm;case 35676:return Km;case 5124:case 35670:return Qm;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var Yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},Jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Xc(i,e){i.seq.push(e),i.map[e.id]=e}function dg(i,e,t){let n=i.name,s=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),a=Qa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xc(t,c===void 0?new Yo(o,i,e):new Zo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jo(o),Xc(t,u)),t=u}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fg=37297,pg=0;function mg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zc=new Fe;function gg(i){je._getMatrix(Zc,je.workingColorSpace,i);let e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mg(i.getShaderSource(e),a)}else return s}function vg(i,e){let t=gg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xg(i,e){let t;switch(e){case Cu:t="Linear";break;case Ru:t="Reinhard";break;case Lu:t="Cineon";break;case yl:t="ACESFilmic";break;case Iu:t="AgX";break;case Du:t="Neutral";break;case Pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dr=new R;function _g(){je.getLuminanceCoefficients(Dr);let i=Dr.x.toFixed(4),e=Dr.y.toFixed(4),t=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function bg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function jc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(Sg,Eg)}var wg=new Map;function Eg(i,e){let t=Ve[e];if(t===void 0){let n=wg.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jo(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(Tg,Ag)}function Ag(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case us:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function Pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Au:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Cg(t),c=Rg(t),h=Lg(t),u=Pg(t),d=Ig(t),p=yg(t),g=bg(r),v=s.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),f.length>0&&(f+=`
`)):(m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),f=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==hi?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),_g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=jo(a),a=jc(a,t),a=Kc(a,t),o=jo(o),o=jc(o,t),o=Kc(o,t),a=Qc(a),o=Qc(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+m+a,y=E+f+o,N=Yc(s,s.VERTEX_SHADER,S),A=Yc(s,s.FRAGMENT_SHADER,y);s.attachShader(v,N),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(N).trim(),$=s.getShaderInfoLog(A).trim(),j=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,A);else{let ne=Jc(s,N,"vertex"),G=Jc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+ne+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||$==="")&&(W=!1);W&&(T.diagnostics={runnable:j,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(N),s.deleteShader(A),D=new ls(s,v),M=Mg(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,fg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=A,this}var Ug=0,Ko=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qo(e),t.set(e,n)),n}},Qo=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Ng(i,e,t,n,s,r,a){let o=new Zs,l=new Ko,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,T,F,z){let $=F.fog,j=z.geometry,W=M.isMeshStandardMaterial?F.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),G=ne&&ne.mapping===oa?ne.image.height:null,le=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=me!==void 0?me.length:0,Ge=0;j.morphAttributes.position!==void 0&&(Ge=1),j.morphAttributes.normal!==void 0&&(Ge=2),j.morphAttributes.color!==void 0&&(Ge=3);let lt,Y,ie,Se;if(le){let it=wn[le];lt=it.vertexShader,Y=it.fragmentShader}else lt=M.vertexShader,Y=M.fragmentShader,l.update(M),ie=l.getVertexShaderID(M),Se=l.getFragmentShaderID(M);let ce=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ne=z.isInstancedMesh===!0,We=z.isBatchedMesh===!0,yt=!!M.map,Ze=!!M.matcap,St=!!ne,U=!!M.aoMap,rn=!!M.lightMap,qe=!!M.bumpMap,Xe=!!M.normalMap,Ce=!!M.displacementMap,dt=!!M.emissiveMap,Ae=!!M.metalnessMap,w=!!M.roughnessMap,x=M.anisotropy>0,k=M.clearcoat>0,Z=M.dispersion>0,K=M.iridescence>0,q=M.sheen>0,we=M.transmission>0,he=x&&!!M.anisotropyMap,ge=k&&!!M.clearcoatMap,Je=k&&!!M.clearcoatNormalMap,ee=k&&!!M.clearcoatRoughnessMap,ve=K&&!!M.iridescenceMap,Re=K&&!!M.iridescenceThicknessMap,Pe=q&&!!M.sheenColorMap,xe=q&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,Be=!!M.specularColorMap,ht=!!M.specularIntensityMap,L=we&&!!M.transmissionMap,oe=we&&!!M.thicknessMap,H=!!M.gradientMap,J=!!M.alphaMap,fe=M.alphaTest>0,ue=!!M.alphaHash,ze=!!M.extensions,Mt=hi;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Ut={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:Y,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:We,batchingColor:We&&z._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&z.instanceColor!==null,instancingMorph:Ne&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xs,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:Ze,envMap:St,envMapMode:St&&ne.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:rn,bumpMap:qe,normalMap:Xe,displacementMap:d&&Ce,emissiveMap:dt,normalMapObjectSpace:Xe&&M.normalMapType===ku,normalMapTangentSpace:Xe&&M.normalMapType===wh,metalnessMap:Ae,roughnessMap:w,anisotropy:x,anisotropyMap:he,clearcoat:k,clearcoatMap:ge,clearcoatNormalMap:Je,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:K,iridescenceMap:ve,iridescenceThicknessMap:Re,sheen:q,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:Ye,specularColorMap:Be,specularIntensityMap:ht,transmission:we,transmissionMap:L,thicknessMap:oe,gradientMap:H,opaque:M.transparent===!1&&M.blending===rs&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:ue,combine:M.combine,mapUv:yt&&v(M.map.channel),aoMapUv:U&&v(M.aoMap.channel),lightMapUv:rn&&v(M.lightMap.channel),bumpMapUv:qe&&v(M.bumpMap.channel),normalMapUv:Xe&&v(M.normalMap.channel),displacementMapUv:Ce&&v(M.displacementMap.channel),emissiveMapUv:dt&&v(M.emissiveMap.channel),metalnessMapUv:Ae&&v(M.metalnessMap.channel),roughnessMapUv:w&&v(M.roughnessMap.channel),anisotropyMapUv:he&&v(M.anisotropyMap.channel),clearcoatMapUv:ge&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ye&&v(M.specularMap.channel),specularColorMapUv:Be&&v(M.specularColorMap.channel),specularIntensityMapUv:ht&&v(M.specularIntensityMap.channel),transmissionMapUv:L&&v(M.transmissionMap.channel),thicknessMapUv:oe&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xe||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(yt||J),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$n,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(E(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function E(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=g[M.type],T;if(_){let F=wn[_];T=wd.clone(F.uniforms)}else T=M.uniforms;return T}function N(M,_){let T;for(let F=0,z=h.length;F<z;F++){let $=h[F];if($.cacheKey===_){T=$,++T.usedTimes;break}}return T===void 0&&(T=new Dg(i,_,M,r),h.push(T)),T}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:N,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:D}}function zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||kg),n.length>1&&n.sort(d||th),s.length>1&&s.sort(d||th)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Fg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nh,i.set(n,[a])):s>=r.length?(a=new nh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new He};break;case"SpotLight":t={position:new R,direction:new R,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){let e=new Og,t=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new bt,a=new bt;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,E=0,S=0,y=0,N=0,A=0,C=0;c.sort(Hg);for(let M=0,_=c.length;M<_;M++){let T=c[M],F=T.color,z=T.intensity,$=T.distance,j=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=F.r*z,u+=F.g*z,d+=F.b*z;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],z);C++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ne=T.shadow,G=t.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=W,p++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=$,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[v]=W;let ne=T.shadow;if(T.map&&(n.spotLightMap[N]=T.map,N++,ne.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[v]=ne.matrix,T.castShadow){let G=t.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=j,y++}v++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let ne=T.shadow,G=t.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(z),W.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==y||D.numSpotMaps!==N||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=N,D.numLightProbes=C,n.version=Vg++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let S=c[f];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ih(i){let e=new $g(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ih(i),e.set(s,[o])):r>=a.length?(o=new ih(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var el=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,e,t){let n=new Js,s=new Oe,r=new Oe,a=new at,o=new el({depthPacking:zu}),l=new tl,c={},h=t.maxTextureSize,u={[ui]:kt,[kt]:ui,[$n]:$n},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Wg,fragmentShader:qg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Zn;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let f=this.type;this.render=function(A,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ci),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=f!==Vn&&this.type===Vn,$=f===Vn&&this.type!==Vn;for(let j=0,W=A.length;j<W;j++){let ne=A[j],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let le=G.getFrameExtents();if(s.multiply(le),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,G.mapSize.y=r.y)),G.map===null||z===!0||$===!0){let Te=this.type!==Vn?{minFilter:gn,magFilter:gn}:{};G.map!==null&&G.map.dispose(),G.map=new Yn(s.x,s.y,Te),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let me=G.getViewportCount();for(let Te=0;Te<me;Te++){let Ge=G.getViewport(Te);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),F.viewport(a),G.updateMatrices(ne,Te),n=G.getFrustum(),y(C,D,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Vn&&E(G,D),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,T)};function E(A,C){let D=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,D,p,v,null)}function S(A,C,D,M){let _=null,T=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)_=T;else if(_=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=_.uuid,z=C.uuid,$=c[F];$===void 0&&($={},c[F]=$);let j=$[z];j===void 0&&(j=_.clone(),$[z]=j,C.addEventListener("dispose",N)),_=j}if(_.visible=C.visible,_.wireframe=C.wireframe,M===Vn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=D}return _}function y(A,C,D,M,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let z=e.update(A),$=A.material;if(Array.isArray($)){let j=z.groups;for(let W=0,ne=j.length;W<ne;W++){let G=j[W],le=$[G.materialIndex];if(le&&le.visible){let me=S(A,le,M,_);A.onBeforeShadow(i,A,C,D,z,me,G),i.renderBufferDirect(D,null,z,me,A,G),A.onAfterShadow(i,A,C,D,z,me,G)}}}else if($.visible){let j=S(A,$,M,_);A.onBeforeShadow(i,A,C,D,z,j,null),i.renderBufferDirect(D,null,z,j,A,null),A.onAfterShadow(i,A,C,D,z,j,null)}}let F=A.children;for(let z=0,$=F.length;z<$;z++)y(F[z],C,D,M,_)}function N(A){A.target.removeEventListener("dispose",N);for(let D in c){let M=c[D],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Yg={[so]:ro,[ao]:co,[oo]:ho,[cs]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:cs};function Zg(i,e){function t(){let L=!1,oe=new at,H=null,J=new at(0,0,0,0);return{setMask:function(fe){H!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),H=fe)},setLocked:function(fe){L=fe},setClear:function(fe,ue,ze,Mt,Ut){Ut===!0&&(fe*=Mt,ue*=Mt,ze*=Mt),oe.set(fe,ue,ze,Mt),J.equals(oe)===!1&&(i.clearColor(fe,ue,ze,Mt),J.copy(oe))},reset:function(){L=!1,H=null,J.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,H=null,J=null,fe=null;return{setReversed:function(ue){if(oe!==ue){let ze=e.get("EXT_clip_control");oe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let Mt=fe;fe=null,this.setClear(Mt)}oe=ue},getReversed:function(){return oe},setTest:function(ue){ue?ce(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ue){H!==ue&&!L&&(i.depthMask(ue),H=ue)},setFunc:function(ue){if(oe&&(ue=Yg[ue]),J!==ue){switch(ue){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ue}},setLocked:function(ue){L=ue},setClear:function(ue){fe!==ue&&(oe&&(ue=1-ue),i.clearDepth(ue),fe=ue)},reset:function(){L=!1,H=null,J=null,fe=null,oe=!1}}}function s(){let L=!1,oe=null,H=null,J=null,fe=null,ue=null,ze=null,Mt=null,Ut=null;return{setTest:function(it){L||(it?ce(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(it){oe!==it&&!L&&(i.stencilMask(it),oe=it)},setFunc:function(it,hn,Un){(H!==it||J!==hn||fe!==Un)&&(i.stencilFunc(it,hn,Un),H=it,J=hn,fe=Un)},setOp:function(it,hn,Un){(ue!==it||ze!==hn||Mt!==Un)&&(i.stencilOp(it,hn,Un),ue=it,ze=hn,Mt=Un)},setLocked:function(it){L=it},setClear:function(it){Ut!==it&&(i.clearStencil(it),Ut=it)},reset:function(){L=!1,oe=null,H=null,J=null,fe=null,ue=null,ze=null,Mt=null,Ut=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,y=null,N=null,A=null,C=new He(0,0,0),D=0,M=!1,_=null,T=null,F=null,z=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=ne>=2);let le=null,me={},Te=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),lt=new at().fromArray(Te),Y=new at().fromArray(Ge);function ie(L,oe,H,J){let fe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(L,ue),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<H;ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(oe+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ue}let Se={};Se[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(cs),qe(!1),Xe(sc),ce(i.CULL_FACE),U(ci);function ce(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Le(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ne(L,oe){return u[L]!==oe?(i.bindFramebuffer(L,oe),u[L]=oe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function We(L,oe){let H=p,J=!1;if(L){H=d.get(oe),H===void 0&&(H=[],d.set(oe,H));let fe=L.textures;if(H.length!==fe.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ze=fe.length;ue<ze;ue++)H[ue]=i.COLOR_ATTACHMENT0+ue;H.length=fe.length,J=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,J=!0);J&&i.drawBuffers(H)}function yt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ze={[Ei]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};Ze[uu]=i.MIN,Ze[du]=i.MAX;let St={[fu]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[vu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(L,oe,H,J,fe,ue,ze,Mt,Ut,it){if(L===ci){v===!0&&(Le(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),L!==lu){if(L!==m||it!==M){if((f!==Ei||y!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,y=Ei),it)switch(L){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,S=null,N=null,A=null,C.set(0,0,0),D=0,m=L,M=it}return}fe=fe||oe,ue=ue||H,ze=ze||J,(oe!==f||fe!==y)&&(i.blendEquationSeparate(Ze[oe],Ze[fe]),f=oe,y=fe),(H!==E||J!==S||ue!==N||ze!==A)&&(i.blendFuncSeparate(St[H],St[J],St[ue],St[ze]),E=H,S=J,N=ue,A=ze),(Mt.equals(C)===!1||Ut!==D)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Ut),C.copy(Mt),D=Ut),m=L,M=!1}function rn(L,oe){L.side===$n?Le(i.CULL_FACE):ce(i.CULL_FACE);let H=L.side===kt;oe&&(H=!H),qe(H),L.blending===rs&&L.transparent===!1?U(ci):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function Xe(L){L!==au?(ce(i.CULL_FACE),L!==T&&(L===sc?i.cullFace(i.BACK):L===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),T=L}function Ce(L){L!==F&&(W&&i.lineWidth(L),F=L)}function dt(L,oe,H){L?(ce(i.POLYGON_OFFSET_FILL),(z!==oe||$!==H)&&(i.polygonOffset(oe,H),z=oe,$=H)):Le(i.POLYGON_OFFSET_FILL)}function Ae(L){L?ce(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+j-1),le!==L&&(i.activeTexture(L),le=L)}function x(L,oe,H){H===void 0&&(le===null?H=i.TEXTURE0+j-1:H=le);let J=me[H];J===void 0&&(J={type:void 0,texture:void 0},me[H]=J),(J.type!==L||J.texture!==oe)&&(le!==H&&(i.activeTexture(H),le=H),i.bindTexture(L,oe||Se[L]),J.type=L,J.texture=oe)}function k(){let L=me[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(L){lt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),lt.copy(L))}function xe(L){Y.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Ye(L,oe){let H=c.get(oe);H===void 0&&(H=new WeakMap,c.set(oe,H));let J=H.get(L);J===void 0&&(J=i.getUniformBlockIndex(oe,L.name),H.set(L,J))}function Be(L,oe){let J=c.get(oe).get(L);l.get(oe)!==J&&(i.uniformBlockBinding(oe,J,L.__bindingPointIndex),l.set(oe,J))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,me={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,y=null,N=null,A=null,C=new He(0,0,0),D=0,M=!1,_=null,T=null,F=null,z=null,$=null,lt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Le,bindFramebuffer:Ne,drawBuffers:We,useProgram:yt,setBlending:U,setMaterial:rn,setFlipSided:qe,setCullFace:Xe,setLineWidth:Ce,setPolygonOffset:dt,setScissorTest:Ae,activeTexture:w,bindTexture:x,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:ve,texImage3D:Re,updateUBOMapping:Ye,uniformBlockBinding:Be,texStorage2D:Je,texStorage3D:ee,texSubImage2D:q,texSubImage3D:we,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Pe,viewport:xe,reset:ht}}function sh(i,e,t,n){let s=Jg(n);switch(t){case vh:return i*e;case _h:return i*e;case yh:return i*e*2;case bh:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case Mh:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case xh:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Nr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:case _o:return Math.max(i,16)*Math.max(e,8)/4;case go:case xo:return Math.max(i,8)*Math.max(e,8)/2;case yo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Or:case ko:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sh:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case Xn:case ph:return{byteLength:1,components:1};case qs:case mh:case Qs:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Li:case bl:case Gn:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Hr("canvas")}function v(w,x,k){let Z=1,K=Ae(w);if((K.width>k||K.height>k)&&(Z=k/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let q=Math.floor(Z*K.width),we=Math.floor(Z*K.height);u===void 0&&(u=g(q,we));let he=x?g(q,we):u;return he.width=q,he.height=we,he.getContext("2d").drawImage(w,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+we+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,x,k,Z,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=x;if(x===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),x===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),x===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let we=K?la:je.getTransfer(Z);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=we===rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(w,x){let k;return w?x===null||x===Li||x===ds?k=i.DEPTH24_STENCIL8:x===Gn?k=i.DEPTH32F_STENCIL8:x===qs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Li||x===ds?k=i.DEPTH_COMPONENT24:x===Gn?k=i.DEPTH_COMPONENT32F:x===qs&&(k=i.DEPTH_COMPONENT16),k}function N(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==gn&&w.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function A(w){let x=w.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function C(w){let x=w.target;x.removeEventListener("dispose",C),_(x)}function D(w){let x=n.get(w);if(x.__webglInit===void 0)return;let k=w.source,Z=d.get(k);if(Z){let K=Z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(w),Object.keys(Z).length===0&&d.delete(k)}n.remove(w)}function M(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let k=w.source,Z=d.get(k);delete Z[x.__cacheKey],a.memory.textures--}function _(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let K=0;K<x.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=w.textures;for(let Z=0,K=k.length;Z<K;Z++){let q=n.get(k[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(w)}let T=0;function F(){T=0}function z(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function $(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function j(w,x){let k=n.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,w,x);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function W(w,x){let k=n.get(w);if(w.version>0&&k.__version!==w.version){Y(k,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function ne(w,x){let k=n.get(w);if(w.version>0&&k.__version!==w.version){Y(k,w,x);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function G(w,x){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ie(k,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let le={[po]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},me={[gn]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Te={[Fu]:i.NEVER,[Gu]:i.ALWAYS,[Ou]:i.LESS,[Eh]:i.LEQUAL,[Bu]:i.EQUAL,[$u]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function Ge(w,x){if(x.type===Gn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===En||x.magFilter===Ta||x.magFilter===fr||x.magFilter===Ri||x.minFilter===En||x.minFilter===Ta||x.minFilter===fr||x.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,le[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,le[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,le[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,me[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Te[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gn||x.minFilter!==fr&&x.minFilter!==Ri||x.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function lt(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",A));let Z=x.source,K=d.get(Z);K===void 0&&(K={},d.set(Z,K));let q=$(x);if(q!==w.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[q].usedTimes++;let we=K[w.__cacheKey];we!==void 0&&(K[w.__cacheKey].usedTimes--,we.usedTimes===0&&M(x)),w.__cacheKey=q,w.__webglTexture=K[q].texture}return k}function Y(w,x,k){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let K=lt(w,x),q=x.source;t.bindTexture(Z,w.__webglTexture,i.TEXTURE0+k);let we=n.get(q);if(q.version!==we.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let he=je.getPrimaries(je.workingColorSpace),ge=x.colorSpace===li?null:je.getPrimaries(x.colorSpace),Je=x.colorSpace===li||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ee=v(x.image,!1,s.maxTextureSize);ee=dt(x,ee);let ve=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),Pe=S(x.internalFormat,ve,Re,x.colorSpace,x.isVideoTexture);Ge(Z,x);let xe,Ye=x.mipmaps,Be=x.isVideoTexture!==!0,ht=we.__version===void 0||K===!0,L=q.dataReady,oe=N(x,ee);if(x.isDepthTexture)Pe=y(x.format===fs,x.type),ht&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Pe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,ve,Re,null));else if(x.isDataTexture)if(Ye.length>0){Be&&ht&&t.texStorage2D(i.TEXTURE_2D,oe,Pe,Ye[0].width,Ye[0].height);for(let H=0,J=Ye.length;H<J;H++)xe=Ye[H],Be?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,xe.width,xe.height,ve,Re,xe.data):t.texImage2D(i.TEXTURE_2D,H,Pe,xe.width,xe.height,0,ve,Re,xe.data);x.generateMipmaps=!1}else Be?(ht&&t.texStorage2D(i.TEXTURE_2D,oe,Pe,ee.width,ee.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,ve,Re,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,ve,Re,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Be&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Pe,Ye[0].width,Ye[0].height,ee.depth);for(let H=0,J=Ye.length;H<J;H++)if(xe=Ye[H],x.format!==mn)if(ve!==null)if(Be){if(L)if(x.layerUpdates.size>0){let fe=sh(xe.width,xe.height,x.format,x.type);for(let ue of x.layerUpdates){let ze=xe.data.subarray(ue*fe/xe.data.BYTES_PER_ELEMENT,(ue+1)*fe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ue,xe.width,xe.height,1,ve,ze)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,xe.width,xe.height,ee.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Pe,xe.width,xe.height,ee.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,xe.width,xe.height,ee.depth,ve,Re,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,Pe,xe.width,xe.height,ee.depth,0,ve,Re,xe.data)}else{Be&&ht&&t.texStorage2D(i.TEXTURE_2D,oe,Pe,Ye[0].width,Ye[0].height);for(let H=0,J=Ye.length;H<J;H++)xe=Ye[H],x.format!==mn?ve!==null?Be?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,H,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,xe.width,xe.height,ve,Re,xe.data):t.texImage2D(i.TEXTURE_2D,H,Pe,xe.width,xe.height,0,ve,Re,xe.data)}else if(x.isDataArrayTexture)if(Be){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Pe,ee.width,ee.height,ee.depth),L)if(x.layerUpdates.size>0){let H=sh(ee.width,ee.height,x.format,x.type);for(let J of x.layerUpdates){let fe=ee.data.subarray(J*H/ee.data.BYTES_PER_ELEMENT,(J+1)*H/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,ve,Re,fe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Re,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ee.width,ee.height,ee.depth,0,ve,Re,ee.data);else if(x.isData3DTexture)Be?(ht&&t.texStorage3D(i.TEXTURE_3D,oe,Pe,ee.width,ee.height,ee.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Re,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ee.width,ee.height,ee.depth,0,ve,Re,ee.data);else if(x.isFramebufferTexture){if(ht)if(Be)t.texStorage2D(i.TEXTURE_2D,oe,Pe,ee.width,ee.height);else{let H=ee.width,J=ee.height;for(let fe=0;fe<oe;fe++)t.texImage2D(i.TEXTURE_2D,fe,Pe,H,J,0,ve,Re,null),H>>=1,J>>=1}}else if(Ye.length>0){if(Be&&ht){let H=Ae(Ye[0]);t.texStorage2D(i.TEXTURE_2D,oe,Pe,H.width,H.height)}for(let H=0,J=Ye.length;H<J;H++)xe=Ye[H],Be?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,ve,Re,xe):t.texImage2D(i.TEXTURE_2D,H,Pe,ve,Re,xe);x.generateMipmaps=!1}else if(Be){if(ht){let H=Ae(ee);t.texStorage2D(i.TEXTURE_2D,oe,Pe,H.width,H.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Re,ee)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ve,Re,ee);m(x)&&f(Z),we.__version=q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ie(w,x,k){if(x.image.length!==6)return;let Z=lt(w,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let q=n.get(K);if(K.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let we=je.getPrimaries(je.workingColorSpace),he=x.colorSpace===li?null:je.getPrimaries(x.colorSpace),ge=x.colorSpace===li||we===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Je=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Je&&!ee?ve[J]=v(x.image[J],!0,s.maxCubemapSize):ve[J]=ee?x.image[J].image:x.image[J],ve[J]=dt(x,ve[J]);let Re=ve[0],Pe=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),Ye=S(x.internalFormat,Pe,xe,x.colorSpace),Be=x.isVideoTexture!==!0,ht=q.__version===void 0||Z===!0,L=K.dataReady,oe=N(x,Re);Ge(i.TEXTURE_CUBE_MAP,x);let H;if(Je){Be&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ye,Re.width,Re.height);for(let J=0;J<6;J++){H=ve[J].mipmaps;for(let fe=0;fe<H.length;fe++){let ue=H[fe];x.format!==mn?Pe!==null?Be?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,Pe,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Ye,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,Pe,xe,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Ye,ue.width,ue.height,0,Pe,xe,ue.data)}}}else{if(H=x.mipmaps,Be&&ht){H.length>0&&oe++;let J=Ae(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(ee){Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Pe,xe,ve[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,ve[J].width,ve[J].height,0,Pe,xe,ve[J].data);for(let fe=0;fe<H.length;fe++){let ze=H[fe].image[J].image;Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,ze.width,ze.height,Pe,xe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Ye,ze.width,ze.height,0,Pe,xe,ze.data)}}else{Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,xe,ve[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Pe,xe,ve[J]);for(let fe=0;fe<H.length;fe++){let ue=H[fe];Be?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Pe,xe,ue.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Ye,Pe,xe,ue.image[J])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Se(w,x,k,Z,K,q){let we=r.convert(k.format,k.colorSpace),he=r.convert(k.type),ge=S(k.internalFormat,we,he,k.colorSpace),Je=n.get(x),ee=n.get(k);if(ee.__renderTarget=x,!Je.__hasExternalTextures){let ve=Math.max(1,x.width>>q),Re=Math.max(1,x.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,ge,ve,Re,x.depth,0,we,he,null):t.texImage2D(K,q,ge,ve,Re,0,we,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,ee.__webglTexture,0,qe(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,ee.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(w,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let Z=x.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,q=y(x.stencilBuffer,K),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=qe(x);Xe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,q,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{let Z=x.textures;for(let K=0;K<Z.length;K++){let q=Z[K],we=r.convert(q.format,q.colorSpace),he=r.convert(q.type),ge=S(q.internalFormat,we,he,q.colorSpace),Je=qe(x);k&&Xe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,ge,x.width,x.height):Xe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ge,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let K=Z.__webglTexture,q=qe(x);if(x.depthTexture.format===as)Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===fs)Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ne(w){let x=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Z}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Le(x.__webglFramebuffer,w)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),ce(x.__webglDepthbuffer[Z],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ce(x.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(w,x,k){let Z=n.get(w);x!==void 0&&Se(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ne(w)}function yt(w){let x=w.texture,k=n.get(w),Z=n.get(x);w.addEventListener("dispose",C);let K=w.textures,q=w.isWebGLCubeRenderTarget===!0,we=K.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),q){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let ge=0;ge<x.mipmaps.length;ge++)k.__webglFramebuffer[he][ge]=i.createFramebuffer()}else k.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)k.__webglFramebuffer[he]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(we)for(let he=0,ge=K.length;he<ge;he++){let Je=n.get(K[he]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Xe(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){let ge=K[he];k.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[he]);let Je=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),ve=S(ge.internalFormat,Je,ee,ge.colorSpace,w.isXRRenderTarget===!0),Re=qe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,k.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)Se(k.__webglFramebuffer[he][ge],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else Se(k.__webglFramebuffer[he],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let he=0,ge=K.length;he<ge;he++){let Je=K[he],ee=n.get(Je);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),Ge(i.TEXTURE_2D,Je),Se(k.__webglFramebuffer,w,Je,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Je)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Ge(he,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)Se(k.__webglFramebuffer[ge],w,x,i.COLOR_ATTACHMENT0,he,ge);else Se(k.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,he,0);m(x)&&f(he),t.unbindTexture()}w.depthBuffer&&Ne(w)}function Ze(w){let x=w.textures;for(let k=0,Z=x.length;k<Z;k++){let K=x[k];if(m(K)){let q=E(w),we=n.get(K).__webglTexture;t.bindTexture(q,we),f(q),t.unbindTexture()}}}let St=[],U=[];function rn(w){if(w.samples>0){if(Xe(w)===!1){let x=w.textures,k=w.width,Z=w.height,K=i.COLOR_BUFFER_BIT,q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),he=x.length>1;if(he)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);let Je=n.get(x[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,K,i.NEAREST),l===!0&&(St.length=0,U.length=0,St.push(i.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.resolveDepthBuffer===!1&&(St.push(q),U.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);let Je=n.get(x[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function qe(w){return Math.min(s.maxSamples,w.samples)}function Xe(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function dt(w,x){let k=w.colorSpace,Z=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==xs&&k!==li&&(je.getTransfer(k)===rt?(Z!==mn||K!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Ae(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=We,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Xe}function Kg(i,e){function t(n,s=li){let r,a=je.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===xh)return i.RGB;if(n===mn)return i.RGBA;if(n===_h)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Nr||n===zr||n===kr||n===Fr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===xo||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===bo||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===bo)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===So||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Lo||n===Po||n===Io||n===Do||n===Uo||n===No||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===ko||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Or)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===Oo||n===Bo||n===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nl=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t0=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:e0,fragmentShader:t0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new il,m=t.getContextAttributes(),f=null,E=null,S=[],y=[],N=new Oe,A=null,C=new Ct;C.viewport=new at;let D=new Ct;D.viewport=new at;let M=[C,D],_=new nl,T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=S[Y];return ie===void 0&&(ie=new Ws,S[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=S[Y];return ie===void 0&&(ie=new Ws,S[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=S[Y];return ie===void 0&&(ie=new Ws,S[Y]=ie),ie.getHandSpace()};function z(Y){let ie=y.indexOf(Y.inputSource);if(ie===-1)return;let Se=S[ie];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||a),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<S.length;Y++){let ie=y[Y];ie!==null&&(y[Y]=null,S[Y].disconnect(ie))}T=null,F=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Yn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Se=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?fs:as,Se=m.stencil?ds:Li);let Le={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Yn(d.textureWidth,d.textureHeight,{format:mn,type:Xn,depthTexture:new jr(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(Y){for(let ie=0;ie<Y.removed.length;ie++){let Se=Y.removed[ie],ce=y.indexOf(Se);ce>=0&&(y[ce]=null,S[ce].disconnect(Se))}for(let ie=0;ie<Y.added.length;ie++){let Se=Y.added[ie],ce=y.indexOf(Se);if(ce===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=y.length){y.push(Se),ce=Ne;break}else if(y[Ne]===null){y[Ne]=Se,ce=Ne;break}if(ce===-1)break}let Le=S[ce];Le&&Le.connect(Se)}}let W=new R,ne=new R;function G(Y,ie,Se){W.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(Se.matrixWorld);let ce=W.distanceTo(ne),Le=ie.projectionMatrix.elements,Ne=Se.projectionMatrix.elements,We=Le[14]/(Le[10]-1),yt=Le[14]/(Le[10]+1),Ze=(Le[9]+1)/Le[5],St=(Le[9]-1)/Le[5],U=(Le[8]-1)/Le[0],rn=(Ne[8]+1)/Ne[0],qe=We*U,Xe=We*rn,Ce=ce/(-U+rn),dt=Ce*-U;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(Ce),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ae=We+Ce,w=yt+Ce,x=qe-dt,k=Xe+(ce-dt),Z=Ze*yt/w*Ae,K=St*yt/w*Ae;Y.projectionMatrix.makePerspective(x,k,Z,K,Ae,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function le(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,Se=Y.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),_.near=D.near=C.near=ie,_.far=D.far=C.far=Se,(T!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,F=_.far),C.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,_.layers.mask=C.layers.mask|D.layers.mask;let ce=Y.parent,Le=_.cameras;le(_,ce);for(let Ne=0;Ne<Le.length;Ne++)le(Le[Ne],ce);Le.length===2?G(_,C,D):_.projectionMatrix.copy(C.projectionMatrix),me(Y,_,ce)};function me(Y,ie,Se){Se===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Te=null;function Ge(Y,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ce=!1;Se.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Ne=0;Ne<Se.length;Ne++){let We=Se[Ne],yt=null;if(p!==null)yt=p.getViewport(We);else{let St=u.getViewSubImage(d,We);yt=St.viewport,Ne===0&&(e.setRenderTargetTextures(E,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(E))}let Ze=M[Ne];Ze===void 0&&(Ze=new Ct,Ze.layers.enable(Ne),Ze.viewport=new at,M[Ne]=Ze),Ze.matrix.fromArray(We.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(We.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(yt.x,yt.y,yt.width,yt.height),Ne===0&&(_.matrix.copy(Ze.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(Ze)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Ne=u.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(e,Ne,s.renderState)}}for(let Se=0;Se<S.length;Se++){let ce=y[Se],Le=S[Se];ce!==null&&Le!==void 0&&Le.update(ce,ie,c||a)}Te&&Te(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let lt=new Lh;lt.setAnimationLoop(Ge),this.setAnimationLoop=function(Y){Te=Y},this.dispose=function(){}}},Si=new Tn,n0=new bt;function i0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Rh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,Si.copy(y),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(Si)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let y=S.program;n.uniformBlockBinding(E,y)}function c(E,S){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));let N=S.program;n.updateUBOMapping(E,N);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let S=u();E.__bindingPointIndex=S;let y=i.createBuffer(),N=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],y=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,C=y.length;A<C;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,_=D.length;M<_;M++){let T=D[M];if(p(T,A,M,N)===!0){let F=T.__offset,z=Array.isArray(T.value)?T.value:[T.value],$=0;for(let j=0;j<z.length;j++){let W=z[j],ne=v(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+$,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,$),$+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,y,N){let A=E.value,C=S+"_"+y;if(N[C]===void 0)return typeof A=="number"||typeof A=="boolean"?N[C]=A:N[C]=A.clone(),!0;{let D=N[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return N[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(E){let S=E.uniforms,y=0,N=16;for(let C=0,D=S.length;C<D;C++){let M=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,T=M.length;_<T;_++){let F=M[_],z=Array.isArray(F.value)?F.value:[F.value];for(let $=0,j=z.length;$<j;$++){let W=z[$],ne=v(W),G=y%N,le=G%ne.boundary,me=G+le;y+=le,me!==0&&N-me<ne.storage&&(y+=N-me),F.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=ne.storage}}}let A=y%N;return A>0&&(y+=N-A),E.__size=y,E.__cache={},this}function v(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Kr=class{constructor(e={}){let{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=hi,this.toneMappingExposure=1;let y=this,N=!1,A=0,C=0,D=null,M=-1,_=null,T=new at,F=new at,z=null,$=new He(0),j=0,W=t.width,ne=t.height,G=1,le=null,me=null,Te=new at(0,0,W,ne),Ge=new at(0,0,W,ne),lt=!1,Y=new Js,ie=!1,Se=!1,ce=new bt,Le=new bt,Ne=new R,We=new at,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function St(){return D===null?G:1}let U=n;function rn(b,P){return t.getContext(b,P)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let P="webgl2";if(U=rn(P,b),U===null)throw rn(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let qe,Xe,Ce,dt,Ae,w,x,k,Z,K,q,we,he,ge,Je,ee,ve,Re,Pe,xe,Ye,Be,ht,L;function oe(){qe=new ym(U),qe.init(),Be=new Kg(U,qe),Xe=new pm(U,qe,e,Be),Ce=new Zg(U,qe),Xe.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),dt=new Sm(U),Ae=new zg,w=new jg(U,qe,Ce,Ae,Xe,Be,dt),x=new gm(y),k=new _m(y),Z=new Rd(U),ht=new dm(U,Z),K=new bm(U,Z,dt,ht),q=new Em(U,K,Z,dt),Pe=new wm(U,Xe,w),ee=new mm(Ae),we=new Ng(y,x,k,qe,Xe,ht,ee),he=new i0(y,Ae),ge=new Fg,Je=new Gg(qe),Re=new um(y,x,k,Ce,q,p,l),ve=new Xg(y,q,Xe),L=new s0(U,dt,Xe,Ce),xe=new fm(U,qe,dt),Ye=new Mm(U,qe,dt),dt.programs=we.programs,y.capabilities=Xe,y.extensions=qe,y.properties=Ae,y.renderLists=ge,y.shadowMap=ve,y.state=Ce,y.info=dt}oe();let H=new sl(y,U);this.xr=H,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(W,ne,!1))},this.getSize=function(b){return b.set(W,ne)},this.setSize=function(b,P,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,ne=P,t.width=Math.floor(b*G),t.height=Math.floor(P*G),O===!0&&(t.style.width=b+"px",t.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(W*G,ne*G).floor()},this.setDrawingBufferSize=function(b,P,O){W=b,ne=P,G=O,t.width=Math.floor(b*O),t.height=Math.floor(P*O),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,P,O,B){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,P,O,B),Ce.viewport(T.copy(Te).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(Ge)},this.setScissor=function(b,P,O,B){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,P,O,B),Ce.scissor(F.copy(Ge).multiplyScalar(G).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(b){Ce.setScissorTest(lt=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){me=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(b=!0,P=!0,O=!0){let B=0;if(b){let I=!1;if(D!==null){let te=D.texture.format;I=te===Tl||te===El||te===wl}if(I){let te=D.texture.type,de=te===Xn||te===Li||te===qs||te===ds||te===Ml||te===Sl,ye=Re.getClearColor(),be=Re.getClearAlpha(),De=ye.r,ke=ye.g,Me=ye.b;de?(g[0]=De,g[1]=ke,g[2]=Me,g[3]=be,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=De,v[1]=ke,v[2]=Me,v[3]=be,U.clearBufferiv(U.COLOR,0,v))}else B|=U.COLOR_BUFFER_BIT}P&&(B|=U.DEPTH_BUFFER_BIT),O&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ge.dispose(),Je.dispose(),Ae.dispose(),x.dispose(),k.dispose(),q.dispose(),ht.dispose(),L.dispose(),we.dispose(),H.dispose(),H.removeEventListener("sessionstart",Jl),H.removeEventListener("sessionend",jl),vi.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let b=dt.autoReset,P=ve.enabled,O=ve.autoUpdate,B=ve.needsUpdate,I=ve.type;oe(),dt.autoReset=b,ve.enabled=P,ve.autoUpdate=O,ve.needsUpdate=B,ve.type=I}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ze(b){let P=b.target;P.removeEventListener("dispose",ze),Mt(P)}function Mt(b){Ut(b),Ae.remove(b)}function Ut(b){let P=Ae.get(b).programs;P!==void 0&&(P.forEach(function(O){we.releaseProgram(O)}),b.isShaderMaterial&&we.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,O,B,I,te){P===null&&(P=yt);let de=I.isMesh&&I.matrixWorld.determinant()<0,ye=iu(b,P,O,B,I);Ce.setMaterial(B,de);let be=O.index,De=1;if(B.wireframe===!0){if(be=K.getWireframeAttribute(O),be===void 0)return;De=2}let ke=O.drawRange,Me=O.attributes.position,Qe=ke.start*De,ut=(ke.start+ke.count)*De;te!==null&&(Qe=Math.max(Qe,te.start*De),ut=Math.min(ut,(te.start+te.count)*De)),be!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,be.count)):Me!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Me.count));let ft=ut-Qe;if(ft<0||ft===1/0)return;ht.setup(I,B,ye,O,be);let Yt,et=xe;if(be!==null&&(Yt=Z.get(be),et=Ye,et.setIndex(Yt)),I.isMesh)B.wireframe===!0?(Ce.setLineWidth(B.wireframeLinewidth*St()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(I.isLine){let Ee=B.linewidth;Ee===void 0&&(Ee=1),Ce.setLineWidth(Ee*St()),I.isLineSegments?et.setMode(U.LINES):I.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else I.isPoints?et.setMode(U.POINTS):I.isSprite&&et.setMode(U.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)et.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))et.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Ee=I._multiDrawStarts,Nn=I._multiDrawCounts,tt=I._multiDrawCount,un=be?Z.get(be).bytesPerElement:1,Hi=Ae.get(B).currentProgram.getUniforms();for(let Kt=0;Kt<tt;Kt++)Hi.setValue(U,"_gl_DrawID",Kt),et.render(Ee[Kt]/un,Nn[Kt])}else if(I.isInstancedMesh)et.renderInstances(Qe,ft,I.count);else if(O.isInstancedBufferGeometry){let Ee=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Nn=Math.min(O.instanceCount,Ee);et.renderInstances(Qe,ft,Nn)}else et.render(Qe,ft)};function it(b,P,O){b.transparent===!0&&b.side===$n&&b.forceSinglePass===!1?(b.side=kt,b.needsUpdate=!0,dr(b,P,O),b.side=ui,b.needsUpdate=!0,dr(b,P,O),b.side=$n):dr(b,P,O)}this.compile=function(b,P,O=null){O===null&&(O=b),f=Je.get(O),f.init(P),S.push(f),O.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),b!==O&&b.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();let B=new Set;return b.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let te=I.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let ye=te[de];it(ye,O,I),B.add(ye)}else it(te,O,I),B.add(te)}),S.pop(),f=null,B},this.compileAsync=function(b,P,O=null){let B=this.compile(b,P,O);return new Promise(I=>{function te(){if(B.forEach(function(de){Ae.get(de).currentProgram.isReady()&&B.delete(de)}),B.size===0){I(b);return}setTimeout(te,10)}qe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let hn=null;function Un(b){hn&&hn(b)}function Jl(){vi.stop()}function jl(){vi.start()}let vi=new Lh;vi.setAnimationLoop(Un),typeof self!="undefined"&&vi.setContext(self),this.setAnimationLoop=function(b){hn=b,H.setAnimationLoop(b),b===null?vi.stop():vi.start()},H.addEventListener("sessionstart",Jl),H.addEventListener("sessionend",jl),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(P),P=H.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,P,D),f=Je.get(b,S.length),f.init(P),S.push(f),Le.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(Le),Se=this.localClippingEnabled,ie=ee.init(this.clippingPlanes,Se),m=ge.get(b,E.length),m.init(),E.push(m),H.enabled===!0&&H.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&Ea(te,P,-1/0,y.sortObjects)}Ea(b,P,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,me),Ze=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Ze&&Re.addToRenderList(m,b),this.info.render.frame++,ie===!0&&ee.beginShadows();let O=f.state.shadowsArray;ve.render(O,b,P),ie===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,I=m.transmissive;if(f.setupLights(),P.isArrayCamera){let te=P.cameras;if(I.length>0)for(let de=0,ye=te.length;de<ye;de++){let be=te[de];Ql(B,I,b,be)}Ze&&Re.render(b);for(let de=0,ye=te.length;de<ye;de++){let be=te[de];Kl(m,b,be,be.viewport)}}else I.length>0&&Ql(B,I,b,P),Ze&&Re.render(b),Kl(m,b,P);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(y,b,P),ht.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],ie===!0&&ee.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ea(b,P,O,B){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){B&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Le);let de=q.update(b),ye=b.material;ye.visible&&m.push(b,de,ye,O,We.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let de=q.update(b),ye=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),We.copy(de.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(Le)),Array.isArray(ye)){let be=de.groups;for(let De=0,ke=be.length;De<ke;De++){let Me=be[De],Qe=ye[Me.materialIndex];Qe&&Qe.visible&&m.push(b,de,Qe,O,We.z,Me)}}else ye.visible&&m.push(b,de,ye,O,We.z,null)}}let te=b.children;for(let de=0,ye=te.length;de<ye;de++)Ea(te[de],P,O,B)}function Kl(b,P,O,B){let I=b.opaque,te=b.transmissive,de=b.transparent;f.setupLightsView(O),ie===!0&&ee.setGlobalState(y.clippingPlanes,O),B&&Ce.viewport(T.copy(B)),I.length>0&&ur(I,P,O),te.length>0&&ur(te,P,O),de.length>0&&ur(de,P,O),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Ql(b,P,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new Yn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Qs:Xn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let te=f.state.transmissionRenderTarget[B.id],de=B.viewport||T;te.setSize(de.z,de.w);let ye=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor($),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&Re.render(O);let be=y.toneMapping;y.toneMapping=hi;let De=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),ie===!0&&ee.setGlobalState(y.clippingPlanes,B),ur(b,O,B),w.updateMultisampleRenderTarget(te),w.updateRenderTargetMipmap(te),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Me=0,Qe=P.length;Me<Qe;Me++){let ut=P[Me],ft=ut.object,Yt=ut.geometry,et=ut.material,Ee=ut.group;if(et.side===$n&&ft.layers.test(B.layers)){let Nn=et.side;et.side=kt,et.needsUpdate=!0,ec(ft,O,B,Yt,et,Ee),et.side=Nn,et.needsUpdate=!0,ke=!0}}ke===!0&&(w.updateMultisampleRenderTarget(te),w.updateRenderTargetMipmap(te))}y.setRenderTarget(ye),y.setClearColor($,j),De!==void 0&&(B.viewport=De),y.toneMapping=be}function ur(b,P,O){let B=P.isScene===!0?P.overrideMaterial:null;for(let I=0,te=b.length;I<te;I++){let de=b[I],ye=de.object,be=de.geometry,De=B===null?de.material:B,ke=de.group;ye.layers.test(O.layers)&&ec(ye,P,O,be,De,ke)}}function ec(b,P,O,B,I,te){b.onBeforeRender(y,P,O,B,I,te),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),I.onBeforeRender(y,P,O,B,b,te),I.transparent===!0&&I.side===$n&&I.forceSinglePass===!1?(I.side=kt,I.needsUpdate=!0,y.renderBufferDirect(O,P,B,I,b,te),I.side=ui,I.needsUpdate=!0,y.renderBufferDirect(O,P,B,I,b,te),I.side=$n):y.renderBufferDirect(O,P,B,I,b,te),b.onAfterRender(y,P,O,B,I,te)}function dr(b,P,O){P.isScene!==!0&&(P=yt);let B=Ae.get(b),I=f.state.lights,te=f.state.shadowsArray,de=I.state.version,ye=we.getParameters(b,I.state,te,P,O),be=we.getProgramCacheKey(ye),De=B.programs;B.environment=b.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(b.isMeshStandardMaterial?k:x).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",ze),De=new Map,B.programs=De);let ke=De.get(be);if(ke!==void 0){if(B.currentProgram===ke&&B.lightsStateVersion===de)return nc(b,ye),ke}else ye.uniforms=we.getUniforms(b),b.onBeforeCompile(ye,y),ke=we.acquireProgram(ye,be),De.set(be,ke),B.uniforms=ye.uniforms;let Me=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Me.clippingPlanes=ee.uniform),nc(b,ye),B.needsLights=ru(b),B.lightsStateVersion=de,B.needsLights&&(Me.ambientLightColor.value=I.state.ambient,Me.lightProbe.value=I.state.probe,Me.directionalLights.value=I.state.directional,Me.directionalLightShadows.value=I.state.directionalShadow,Me.spotLights.value=I.state.spot,Me.spotLightShadows.value=I.state.spotShadow,Me.rectAreaLights.value=I.state.rectArea,Me.ltc_1.value=I.state.rectAreaLTC1,Me.ltc_2.value=I.state.rectAreaLTC2,Me.pointLights.value=I.state.point,Me.pointLightShadows.value=I.state.pointShadow,Me.hemisphereLights.value=I.state.hemi,Me.directionalShadowMap.value=I.state.directionalShadowMap,Me.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Me.spotShadowMap.value=I.state.spotShadowMap,Me.spotLightMatrix.value=I.state.spotLightMatrix,Me.spotLightMap.value=I.state.spotLightMap,Me.pointShadowMap.value=I.state.pointShadowMap,Me.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=ke,B.uniformsList=null,ke}function tc(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=ls.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function nc(b,P){let O=Ae.get(b);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function iu(b,P,O,B,I){P.isScene!==!0&&(P=yt),w.resetTextureUnits();let te=P.fog,de=B.isMeshStandardMaterial?P.environment:null,ye=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xs,be=(B.isMeshStandardMaterial?k:x).get(B.envMap||de),De=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,ke=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!O.morphAttributes.position,Qe=!!O.morphAttributes.normal,ut=!!O.morphAttributes.color,ft=hi;B.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=y.toneMapping);let Yt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,et=Yt!==void 0?Yt.length:0,Ee=Ae.get(B),Nn=f.state.lights;if(ie===!0&&(Se===!0||b!==_)){let an=b===_&&B.id===M;ee.setState(B,b,an)}let tt=!1;B.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Nn.state.version||Ee.outputColorSpace!==ye||I.isBatchedMesh&&Ee.batching===!1||!I.isBatchedMesh&&Ee.batching===!0||I.isBatchedMesh&&Ee.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ee.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ee.instancing===!1||!I.isInstancedMesh&&Ee.instancing===!0||I.isSkinnedMesh&&Ee.skinning===!1||!I.isSkinnedMesh&&Ee.skinning===!0||I.isInstancedMesh&&Ee.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ee.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ee.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ee.instancingMorph===!1&&I.morphTexture!==null||Ee.envMap!==be||B.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ee.numPlanes||Ee.numIntersection!==ee.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==ke||Ee.morphTargets!==Me||Ee.morphNormals!==Qe||Ee.morphColors!==ut||Ee.toneMapping!==ft||Ee.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ee.__version=B.version);let un=Ee.currentProgram;tt===!0&&(un=dr(B,P,I));let Hi=!1,Kt=!1,Us=!1,pt=un.getUniforms(),Sn=Ee.uniforms;if(Ce.useProgram(un.program)&&(Hi=!0,Kt=!0,Us=!0),B.id!==M&&(M=B.id,Kt=!0),Hi||_!==b){Ce.buffers.depth.getReversed()?(ce.copy(b.projectionMatrix),cd(ce),hd(ce),pt.setValue(U,"projectionMatrix",ce)):pt.setValue(U,"projectionMatrix",b.projectionMatrix),pt.setValue(U,"viewMatrix",b.matrixWorldInverse);let ei=pt.map.cameraPosition;ei!==void 0&&ei.setValue(U,Ne.setFromMatrixPosition(b.matrixWorld)),Xe.logarithmicDepthBuffer&&pt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Kt=!0,Us=!0)}if(I.isSkinnedMesh){pt.setOptional(U,I,"bindMatrix"),pt.setOptional(U,I,"bindMatrixInverse");let an=I.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),pt.setValue(U,"boneTexture",an.boneTexture,w))}I.isBatchedMesh&&(pt.setOptional(U,I,"batchingTexture"),pt.setValue(U,"batchingTexture",I._matricesTexture,w),pt.setOptional(U,I,"batchingIdTexture"),pt.setValue(U,"batchingIdTexture",I._indirectTexture,w),pt.setOptional(U,I,"batchingColorTexture"),I._colorsTexture!==null&&pt.setValue(U,"batchingColorTexture",I._colorsTexture,w));let Ns=O.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Pe.update(I,O,un),(Kt||Ee.receiveShadow!==I.receiveShadow)&&(Ee.receiveShadow=I.receiveShadow,pt.setValue(U,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Sn.envMap.value=be,Sn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&(Sn.envMapIntensity.value=P.environmentIntensity),Kt&&(pt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ee.needsLights&&su(Sn,Us),te&&B.fog===!0&&he.refreshFogUniforms(Sn,te),he.refreshMaterialUniforms(Sn,B,G,ne,f.state.transmissionRenderTarget[b.id]),ls.upload(U,tc(Ee),Sn,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ls.upload(U,tc(Ee),Sn,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pt.setValue(U,"center",I.center),pt.setValue(U,"modelViewMatrix",I.modelViewMatrix),pt.setValue(U,"normalMatrix",I.normalMatrix),pt.setValue(U,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let an=B.uniformsGroups;for(let ei=0,ti=an.length;ei<ti;ei++){let ic=an[ei];L.update(ic,un),L.bind(ic,un)}}return un}function su(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function ru(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,P,O){Ae.get(b.texture).__webglTexture=P,Ae.get(b.depthTexture).__webglTexture=O;let B=Ae.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,P){let O=Ae.get(b);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,O=0){D=b,A=P,C=O;let B=!0,I=null,te=!1,de=!1;if(b){let be=Ae.get(b);if(be.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(be.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(be.__hasExternalTextures)w.rebindTextures(b,Ae.get(b.texture).__webglTexture,Ae.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Me=b.depthTexture;if(be.__boundDepthTexture!==Me){if(Me!==null&&Ae.has(Me)&&(b.width!==Me.image.width||b.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}let De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(de=!0);let ke=Ae.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[P])?I=ke[P][O]:I=ke[P],te=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?I=Ae.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?I=ke[O]:I=ke,T.copy(b.viewport),F.copy(b.scissor),z=b.scissorTest}else T.copy(Te).multiplyScalar(G).floor(),F.copy(Ge).multiplyScalar(G).floor(),z=lt;if(Ce.bindFramebuffer(U.FRAMEBUFFER,I)&&B&&Ce.drawBuffers(b,I),Ce.viewport(T),Ce.scissor(F),Ce.setScissorTest(z),te){let be=Ae.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,be.__webglTexture,O)}else if(de){let be=Ae.get(b.texture),De=P||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,O||0,De)}M=-1},this.readRenderTargetPixels=function(b,P,O,B,I,te,de){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ye=ye[de]),ye){Ce.bindFramebuffer(U.FRAMEBUFFER,ye);try{let be=b.texture,De=be.format,ke=be.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-B&&O>=0&&O<=b.height-I&&U.readPixels(P,O,B,I,Be.convert(De),Be.convert(ke),te)}finally{let be=D!==null?Ae.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,P,O,B,I,te,de){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ye=ye[de]),ye){let be=b.texture,De=be.format,ke=be.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=b.width-B&&O>=0&&O<=b.height-I){Ce.bindFramebuffer(U.FRAMEBUFFER,ye);let Me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),U.readPixels(P,O,B,I,Be.convert(De),Be.convert(ke),0);let Qe=D!==null?Ae.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,Qe);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ld(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(Me),U.deleteSync(ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,P=null,O=0){b.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,b=arguments[1]);let B=Math.pow(2,-O),I=Math.floor(b.image.width*B),te=Math.floor(b.image.height*B),de=P!==null?P.x:0,ye=P!==null?P.y:0;w.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,de,ye,I,te),Ce.unbindTexture()},this.copyTextureToTexture=function(b,P,O=null,B=null,I=0){b.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],P=arguments[2],I=arguments[3]||0,O=null);let te,de,ye,be,De,ke,Me,Qe,ut,ft=b.isCompressedTexture?b.mipmaps[I]:b.image;O!==null?(te=O.max.x-O.min.x,de=O.max.y-O.min.y,ye=O.isBox3?O.max.z-O.min.z:1,be=O.min.x,De=O.min.y,ke=O.isBox3?O.min.z:0):(te=ft.width,de=ft.height,ye=ft.depth||1,be=0,De=0,ke=0),B!==null?(Me=B.x,Qe=B.y,ut=B.z):(Me=0,Qe=0,ut=0);let Yt=Be.convert(P.format),et=Be.convert(P.type),Ee;P.isData3DTexture?(w.setTexture3D(P,0),Ee=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(w.setTexture2DArray(P,0),Ee=U.TEXTURE_2D_ARRAY):(w.setTexture2D(P,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let Nn=U.getParameter(U.UNPACK_ROW_LENGTH),tt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),un=U.getParameter(U.UNPACK_SKIP_PIXELS),Hi=U.getParameter(U.UNPACK_SKIP_ROWS),Kt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,be),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ke);let Us=b.isDataArrayTexture||b.isData3DTexture,pt=P.isDataArrayTexture||P.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Sn=Ae.get(b),Ns=Ae.get(P),an=Ae.get(Sn.__renderTarget),ei=Ae.get(Ns.__renderTarget);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,an.__webglFramebuffer),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ti=0;ti<ye;ti++)Us&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(b).__webglTexture,I,ke+ti),b.isDepthTexture?(pt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,I,ut+ti),U.blitFramebuffer(be,De,te,de,Me,Qe,te,de,U.DEPTH_BUFFER_BIT,U.NEAREST)):pt?U.copyTexSubImage3D(Ee,I,Me,Qe,ut+ti,be,De,te,de):U.copyTexSubImage2D(Ee,I,Me,Qe,ut+ti,be,De,te,de);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pt?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ee,I,Me,Qe,ut,te,de,ye,Yt,et,ft.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,I,Me,Qe,ut,te,de,ye,Yt,ft.data):U.texSubImage3D(Ee,I,Me,Qe,ut,te,de,ye,Yt,et,ft):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,I,Me,Qe,te,de,Yt,et,ft.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,I,Me,Qe,ft.width,ft.height,Yt,ft.data):U.texSubImage2D(U.TEXTURE_2D,I,Me,Qe,te,de,Yt,et,ft);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,un),U.pixelStorei(U.UNPACK_SKIP_ROWS,Hi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt),I===0&&P.generateMipmaps&&U.generateMipmap(Ee),Ce.unbindTexture()},this.copyTextureToTexture3D=function(b,P,O=null,B=null,I=0){return b.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,b=arguments[2],P=arguments[3],I=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,P,O,B,I)},this.initRenderTarget=function(b){Ae.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,Ce.reset(),ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Cn=class extends tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class i extends Zn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function E(){let y=new R,N=new R,A=0,C=(t-e)/n;for(let D=0;D<=r;D++){let M=[],_=D/r,T=_*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,$=z*l+o,j=Math.sin($),W=Math.cos($);N.x=T*j,N.y=-_*n+m,N.z=T*W,u.push(N.x,N.y,N.z),y.set(j,C,W).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-_),M.push(g++)}v.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let _=v[M][D],T=v[M+1][D],F=v[M+1][D+1],z=v[M][D+1];(e>0||M!==0)&&(h.push(_,T,z),A+=3),(t>0||M!==r-1)&&(h.push(T,F,z),A+=3)}c.addGroup(f,A,0),f+=A}function S(y){let N=g,A=new Oe,C=new R,D=0,M=y===!0?e:t,_=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let T=g;for(let F=0;F<=s;F++){let $=F/s*l+o,j=Math.cos($),W=Math.sin($);C.x=M*W,C.y=m*_,C.z=M*j,u.push(C.x,C.y,C.z),d.push(0,_,0),A.x=j*.5+.5,A.y=W*.5*_+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){let z=N+F,$=T+F;y===!0?h.push($,$+1,z):h.push($+1,$,z),D+=3}c.addGroup(f,D,y===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var js=class i extends Zn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(v,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qt=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ur(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=e,o=2*t-n;break;case hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=e,l=2*n-t;break;case hc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,E=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let N=0;N!==o;++N)r[N]=f*a[h+N]+E*a[c+N]+S*a[l+N]+y*a[u+N];return r}},al=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ol=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&r0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ho;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Br;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends yn{};ll.prototype.ValueTypeName="color";var cl=class extends yn{};cl.prototype.ValueTypeName="number";var hl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends yn{InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends yn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Br;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends yn{};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},a0=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eo=new bt,rh=new R,ah=new R,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var oh=new bt,Bs=new R,to=new R,pl=class extends na{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bs),to.copy(n.position),to.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(to),n.updateMatrixWorld(),s.makeTranslation(-Bs.x,-Bs.y,-Bs.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh)}},ia=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ml=class extends na{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ra=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=lh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function lh(){return performance.now()}var Rl="\\[\\]\\.:\\/",o0=new RegExp("["+Rl+"]","g"),Ll="[^"+Rl+"]",l0="[^"+Rl.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Ll),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],gl=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=gl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z0=new Float32Array(1);var ch=new bt,aa=class{constructor(e,t,n=0,s=1/0){this.ray=new Wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return vl(e,this,n,t),n.sort(hh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vl(e[s],this,n,t);return n.sort(hh),n}};function hh(i,e){return i.distance-e.distance}function vl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);var ha=class extends gs{constructor(){super();let e=new _n;e.deleteAttribute("uv");let t=new qt({side:kt}),n=new qt,s=new ia(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ue(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ue(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ue(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ue(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ue(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ue(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ue(e,bs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Ue(e,bs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Ue(e,bs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Ue(e,bs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Ue(e,bs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Ue(e,bs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bs(i){let e=new xn;return e.color.setScalar(i),e}var Nh="0.2.1";var se={cab:15330543,cabDark:2830390,frame:1908772,crane:12597547,craneDark:9316896,steel:9278619,rubber:1447963,rim:12107460,deck:7035461,wood:12160338,glass:2240829,yellow:15906565,black:1118997,hose:1052947,chrome:13225683,grey:7173243},Rn=.95,tr=1.42,Ms=.85,cn=2,pi=2.3,zh=6.2,kh=4,m0=1.55,wt={stabH:0,stabV:0,slew:0,a1:1.15,a2:-2.72,ext:0,drop:.25},Ft={stabH:1,stabV:1,slew:1.25,a1:.75,a2:-.55,ext:.5,drop:3.6};function g0(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((d,p)=>{let g=o?o[p]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(d,e/2,t/(h+1)*(p+1))});let u=new Cn(l);return u.colorSpace=At,u.anisotropy=4,u}function v0(i){let e=document.createElement("canvas");e.width=512,e.height=320;let t=e.getContext("2d");t.fillStyle="#fbfaf7",t.fillRect(0,0,512,320),t.strokeStyle="#16181b",t.lineWidth=6,t.strokeRect(3,3,506,314),t.fillStyle="#16181b",t.font="700 40px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("TABLEAU DE CHARGE",256,46),t.font="600 26px Barlow Condensed, Arial Narrow, sans-serif";let n=i.length,s=470/n;i.forEach(([a,o],l)=>{let c=21+l*s;t.strokeStyle="#16181b",t.lineWidth=2,t.strokeRect(c,80,s,200),t.save(),t.translate(c+s/2,180),t.rotate(-Math.PI/2),t.fillText(`${a} m : ${o} kg`,0,8),t.restore()});let r=new Cn(e);return r.colorSpace=At,r}var ua=class{constructor(e,t=[]){this.scene=e,this.parts={},this.root=new gt,e.add(this.root),this.chartRows=t,this.buildChassis(),this.buildCab(),this.buildDeck(),this.buildStabilizers(),this.buildCrane(),this.buildControls(),this.state={...wt},this.target={...wt},this.limit="off",this.update(0,0)}mat(e,t={}){var n,s,r,a,o;return new qt({color:e,roughness:(n=t.roughness)!=null?n:.6,metalness:(s=t.metalness)!=null?s:.2,map:t.map||null,transparent:!!t.transparent,opacity:(r=t.opacity)!=null?r:1,emissive:(a=t.emissive)!=null?a:0,emissiveIntensity:(o=t.ei)!=null?o:1})}reg(e,...t){e&&(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=new Ue(new _n(e,t,n),this.mat(s,h));return u.position.set(o,l,c),u.castShadow=h.shadow!==!1,u.receiveShadow=!0,a.add(u),this.reg(r,u),u}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var d;let u=new Ue(new Ii((d=h.r2)!=null?d:e,e,t,h.seg||20),this.mat(n,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),this.reg(s,u),u}rod(e,t,n,s,r={}){let a=new Ue(new Ii(e,e,1,r.seg||14),this.mat(t,r));return a.castShadow=!0,s.add(a),this.reg(n,a),a}setBetween(e,t,n){let s=n.clone().sub(t),r=Math.max(.001,s.length());e.position.copy(t).addScaledVector(s,.5),e.scale.set(1,r,1),e.quaternion.setFromUnitVectors(new R(0,1,0),s.normalize())}buildChassis(){let e=this.root;for(let n of[-1,1])this.box(9.3,.28,.1,se.frame,"chassis",e,-.3,.92,n*.45,{metalness:.4});for(let n of[4,2.3,.4,-1.6,-3.1,-4.6])this.box(.12,.2,.9,se.frame,"chassis",e,n,.92,0);this.box(.22,.32,2.4,se.chrome,"cabine",e,4.62,.78,0,{metalness:.7,roughness:.3});let t=(n,s,r)=>{this.cyl(.52,.3,se.rubber,r,e,n,.52,s,"z",{roughness:.9,metalness:0,seg:28}),this.cyl(.3,.32,se.rim,r,e,n,.52,s,"z",{metalness:.6,roughness:.35,seg:20})};for(let n of[-1,1]){t(3.45,n*1.02,"chassis");for(let s of[-2.35,-3.7])t(s,n*.84,"chassis"),t(s,n*1.16,"chassis")}for(let n of[3.45,-2.35,-3.7])this.cyl(.07,2.1,se.frame,"chassis",e,n,.52,0,"z");for(let n of[-1,1])this.box(2.6,.06,.72,se.black,"plateau",e,-3,1.18,n*1);this.box(.9,.5,.45,se.crane,"reservoir",e,-.9,.8,.78),this.cyl(.06,.08,se.black,"reservoir",e,-1.1,1.08,.78,"y"),this.cyl(.3,.9,se.chrome,"cabine",e,-.95,.75,-.82,"x",{metalness:.7,roughness:.3})}buildCab(){let e=this.root,t=new gt;e.add(t),this.box(1.4,.75,1.9,se.cab,"cabine",t,3.85,1.48,0),this.box(.06,.62,1.1,se.chrome,"cabine",t,4.57,1.45,0,{metalness:.7,roughness:.3});for(let a of[-1,1])this.box(.05,.16,.3,16774864,"cabine",t,4.57,1.3,a*.78,{emissive:3814176});for(let a of[-1,1])this.box(1.3,.1,.45,se.cab,"cabine",t,3.5,1.12,a*1.05);this.box(1.6,1.85,2.3,se.cab,"cabine",t,2.35,2,0),this.box(1.62,.12,2.32,se.cabDark,"cabine",t,2.35,1.1,0);let n=this.box(.04,.78,2.1,se.glass,"cabine",t,3.17,2.45,0,{metalness:.3,roughness:.15});n.rotation.z=.2;for(let a of[-1,1])this.box(.9,.7,.03,se.glass,"cabine",t,2.55,2.45,a*1.16,{metalness:.3,roughness:.15});for(let a of[-1,1])this.box(.04,.35,.18,se.black,"cabine",t,3.15,2.4,a*1.45),this.box(.3,.03,.03,se.black,"cabine",t,3.05,2.55,a*1.3);let s=new gt;s.position.set(2.85,1.95,-.48),s.rotation.z=-.55,t.add(s),this.cyl(.03,.5,se.black,"cabine",s,0,-.25,0,"y");let r=new Ue(new js(.2,.025,8,24),this.mat(se.black));r.rotation.x=Math.PI/2,s.add(r),this.reg("cabine",r);for(let a of[-1,1])for(let o of[.55,.9])this.box(.45,.04,.22,se.steel,"cabine",t,2.5,o,a*1.12,{metalness:.6});this.cyl(.07,1.6,se.chrome,"cabine",t,1.47,2.4,.95,"y",{metalness:.7,roughness:.3})}buildDeck(){let e=this.root;this.box(5.2,.12,2.45,se.deck,"plateau",e,-2.3,1.32,0,{roughness:.85});for(let t of[-1,1])this.box(5.2,.2,.08,se.frame,"plateau",e,-2.3,1.22,t*1.22);this.box(.08,.9,2.3,se.steel,"plateau",e,.25,1.85,0,{metalness:.5});for(let t of[-2,-3.4])this.box(1.1,.12,1.1,se.wood,"plateau",e,t,1.44,0),this.box(1,.75,1,10331046,"plateau",e,t,1.88,0,{roughness:.95}),this.box(.03,.02,2.48,se.yellow,"plateau",e,t,2.27,0,{shadow:!1});for(let t of[-1,1]){for(let n of[.5,.92])this.box(.4,.04,.22,se.steel,"acces",e,-.15,n,t*1.33,{metalness:.6});for(let n of[.07,-.37])this.box(.04,1,.04,se.frame,"acces",e,n,.75,t*1.43);this.box(.04,.7,.04,se.yellow,"acces",e,.12,1.75,t*1.2)}}buildStabilizers(){let e=this.root;this.stabs=[];for(let[t,n]of[[Rn,"embase"],[-4.6,"chassis"]]){this.box(.38,.32,2.3,se.crane,n,e,t,1,0);for(let s of[-1,1]){let r=new gt;e.add(r),r.userData={x:t,s},this.box(.3,.24,1.9,se.craneDark,"stab",r,0,0,-s*.6),this.box(.34,.34,.3,se.crane,"stab",r,0,.04,s*.3);let a=this.cyl(.09,1,se.crane,"verinstab",r,0,.05,s*.3,"y"),o=new gt;r.add(o),this.cyl(.055,.85,se.chrome,"verinstab",o,0,-.475,0,"y",{metalness:.8,roughness:.25}),this.cyl(.2,.06,se.frame,"patins",o,0,-.92,0,"y",{seg:24}),o.position.set(0,-.1,s*.3);let l=this.box(.55,.08,.55,4147794,"calage",e,t,.04,0,{roughness:.8});this.stabs.push({arm:r,leg:o,barrel:a,crib:l,x:t,s})}}}buildCrane(){let e=this.root;this.box(.9,.3,.9,se.crane,"embase",e,Rn,1.27,0),this.cyl(.42,.12,se.frame,"couronne",e,Rn,tr-.02,0,"y",{metalness:.5,seg:32});for(let h=0;h<12;h++){let u=h/12*Math.PI*2;this.cyl(.03,.05,se.steel,"couronne",e,Rn+Math.cos(u)*.36,tr+.05,Math.sin(u)*.36,"y",{metalness:.7})}let t=this.slew=new gt;t.position.set(Rn,tr,0),e.add(t);let n=this.arm=new gt;n.rotation.y=Math.PI,t.add(n),this.cyl(.4,.14,se.crane,"colonne",n,0,.07,0,"y",{seg:32}),this.box(.5,Ms,.5,se.crane,"colonne",n,0,Ms/2,0);for(let h of[-1,1])this.box(.42,.45,.06,se.craneDark,"colonne",n,.12,Ms-.05,h*.22);this.cyl(.07,.56,se.steel,"colonne",n,.12,Ms-.05,0,"z",{metalness:.7});let s=this.boom1=new gt;s.position.set(.12,Ms-.05,0),n.add(s),this.box(cn+.2,.36,.32,se.crane,"fleche1",s,cn/2,0,0);for(let h of[-1,1])this.box(.4,.5,.05,se.craneDark,"fleche1",s,cn,.02,h*.18);this.cyl(.06,.42,se.steel,"fleche1",s,cn,0,0,"z",{metalness:.7}),this.box(cn-.6,.04,.04,se.hose,"boyaux",s,cn/2,.06,.19,{shadow:!1}),this.box(cn-.6,.04,.04,se.hose,"boyaux",s,cn/2,-.04,.19,{shadow:!1});let r=this.boom2=new gt;r.position.set(cn,0,0),s.add(r);let a=.34;this.box(pi+.25,.3,.28,se.crane,"fleche2",r,pi/2-.1,a,0);for(let h of[-1,1])this.box(.5,.5,.05,se.craneDark,"fleche2",r,.05,a*.5,h*.17);this.box(pi-.4,.04,.04,se.hose,"boyaux",r,pi/2,a+.05,.16,{shadow:!1}),this.exts=[];for(let h=0;h<kh;h++){let u=new gt;r.add(u),this.box(pi-.3,.25-h*.035,.23-h*.035,h%2?se.crane:se.craneDark,"rallonges",u,0,0,0),this.exts.push(u)}this.tip=new gt,r.add(this.tip),this.box(.34,.3,.14,se.crane,"rallonges",this.tip,.1,-.05,0),this.sheave=this.cyl(.13,.06,se.steel,"cable",this.tip,.18,-.12,0,"z",{metalness:.7}),this.OFF=a,this.drum=this.cyl(.16,.36,se.frame,"treuil",r,.75,a+.32,0,"z",{metalness:.5}),this.cyl(.11,.12,se.grey,"treuil",r,.75,a+.32,.24,"z",{metalness:.5}),this.box(.3,.06,.44,se.craneDark,"treuil",r,.75,a+.16,0),this.v1a=this.rod(.11,se.crane,"verin1",n),this.v1b=this.rod(.06,se.chrome,"verin1",n,{metalness:.85,roughness:.2}),this.v2a=this.rod(.09,se.crane,"verin2",s),this.v2b=this.rod(.05,se.chrome,"verin2",s,{metalness:.85,roughness:.2}),this.ropeA=this.rod(.012,se.steel,"cable",r,{metalness:.8,roughness:.35,seg:6}),this.ropeB=this.rod(.012,se.steel,"cable",this.root,{metalness:.8,roughness:.35,seg:6});let o=this.hook=new gt;this.root.add(o),this.box(.28,.34,.18,se.yellow,"moufle",o,0,-.17,0),this.cyl(.1,.2,se.steel,"moufle",o,0,-.08,0,"z",{metalness:.7}),this.cyl(.03,.16,se.frame,"moufle",o,0,-.42,0,"y",{metalness:.6});let l=new Ue(new js(.1,.032,10,24,Math.PI*1.5),this.mat(se.frame,{metalness:.6,roughness:.35}));l.position.set(0,-.6,0),l.rotation.z=Math.PI*.5,l.castShadow=!0,o.add(l),this.reg("moufle",l);let c=this.box(.016,.13,.05,se.yellow,"linguet",o,.07,-.56,0);c.rotation.z=.5}buildControls(){let e=this.root,t=this.post=new gt;t.position.set(Rn,0,-1.05),e.add(t),this.box(.12,.24,.12,se.frame,"poste",t,0,1.25,.1),this.box(.95,.16,.2,se.grey,"poste",t,0,1.38,0,{metalness:.5}),this.levers=[];for(let r=0;r<6;r++){let a=new gt;a.position.set(.4-r*.16,1.46,-.02),t.add(a),this.cyl(.012,.38,se.black,"leviers",a,0,.19,0,"y",{metalness:.5}),this.cyl(.03,.08,se.black,"leviers",a,0,.4,0,"y",{roughness:.9}),this.levers.push(a)}let n=new Ue(new Wt(.95,.14),new qt({map:g0(["ROT \xB7 FL.1 \xB7 FL.2 \xB7 RALL. \xB7 TREUIL \xB7 STAB."],{w:1024,h:150,sizes:[44]}),roughness:.7}));n.position.set(0,1.27,-.105),n.rotation.y=Math.PI,t.add(n),this.reg("leviers",n),this.box(.14,.14,.1,se.yellow,"urgence",t,.52,1.44,0),this.cyl(.05,.05,13639706,"urgence",t,.52,1.47,-.06,"z",{r2:.055}),this.box(.3,.26,.1,15001314,"limiteur",t,-.62,1.62,.02),this.box(.2,.13,.01,1847360,"limiteur",t,-.62,1.64,-.035,{emissive:663600}),this.lights={},[["vert",2071893],["jaune",16103424],["rouge",13639706]].forEach(([r,a],o)=>{this.lights[r]=this.cyl(.045,.09,a,"temoins",t,-.62,1.82+o*.1,.02,"y",{emissive:0,transparent:!0,opacity:.9}),this.lights[r].userData.col=a});let s=new Ue(new Wt(.5,.31),new qt({map:v0(this.chartRows.filter((r,a)=>a%2===0)),roughness:.7}));s.position.set(.15,1.75,0),s.rotation.y=Math.PI,t.add(s),this.reg("tableau",s),this.box(.54,.35,.02,se.grey,"tableau",t,.15,1.75,.015),this.box(.04,.3,.04,se.frame,"tableau",t,.15,1.5,.02)}tipLocal(e){let t=new Oe(.12,Ms-.05),n=e.a1,s=e.a1+e.a2,r=new Oe(t.x+Math.cos(n)*cn,t.y+Math.sin(n)*cn),a=new Oe(-Math.sin(s)*this.OFF,Math.cos(s)*this.OFF),o=pi+e.ext*zh+.2;return new Oe(r.x+a.x+Math.cos(s)*o,r.y+a.y+Math.sin(s)*o)}reach(e=this.state){return Math.max(0,this.tipLocal(e).x)}setTarget(e){Object.assign(this.target,e)}atTarget(){return Object.keys(this.target).every(e=>Math.abs(this.target[e]-this.state[e])<.003)}update(e,t){let n=this.state,s=this.target,r={stabH:.5,stabV:.6,slew:.45,a1:.28,a2:.4,ext:.3,drop:1.1},a=y=>{let N=s[y]-n[y],A=r[y]*e;n[y]+=Math.abs(N)<=A?N:Math.sign(N)*A};e>0&&(s.stabV<n.stabV?a("stabV"):s.stabH!==n.stabH?a("stabH"):a("stabV"),s.stabH<n.stabH&&n.stabV>.001,["slew","a1","a2","ext","drop"].forEach(a));for(let y of this.stabs){let N=1.32+n.stabH*m0;y.arm.position.set(y.x,1,y.s*(N-.3)),y.leg.position.y=.55-n.stabV*.52,y.crib.position.set(y.x,.04,y.s*N),y.crib.visible=n.stabH>.98}this.slew.rotation.y=n.slew,this.boom1.rotation.z=n.a1,this.boom2.rotation.z=n.a2;let o=n.ext*zh;this.exts.forEach((y,N)=>y.position.set(pi/2+o*(N+1)/kh,this.OFF,0)),this.tip.position.set(pi+o-.1,this.OFF,0),this.root.updateMatrixWorld(!0);let l=new R(.3,.2,0),c=this.boom1.localToWorld(new R(cn*.55,-.2,0)),h=this.arm.worldToLocal(c.clone());this.cylinder(this.v1a,this.v1b,l,h,.55);let u=new R(.45,.22,0),d=this.boom2.localToWorld(new R(-.35,this.OFF+.05,0)),p=this.boom1.worldToLocal(d.clone());this.cylinder(this.v2a,this.v2b,u,p,.5);let g=this.tip.localToWorld(new R(.3,-.12,0)),v=this.boom2.localToWorld(new R(.75,this.OFF+.45,0)),m=this.boom2.worldToLocal(g.clone());if(this.setBetween(this.ropeA,this.boom2.worldToLocal(v.clone()),m.clone().add(new R(0,.12,0))),this.tipW=g,this.hook.rotation.y=n.slew,!this.freeHook){let y=new R(g.x,Math.max(.75,g.y-n.drop),g.z);this.placeHook(y)}this.drum.rotation.y=0,this.drum.rotation.z=Math.PI/2,this.drum.rotation.x=Math.PI/2+n.drop*3;let f=y=>Math.sign(s[y]-n[y])*(Math.abs(s[y]-n[y])>.003?1:0),E=this.leverTilt||[f("slew"),f("a1"),-f("a2"),f("ext"),f("drop"),f("stabH")||f("stabV")];e>0&&this.levers.forEach((y,N)=>{y.rotation.x+=(E[N]*.35-y.rotation.x)*Math.min(1,e*10)});let S=this.limit;for(let[y,N]of Object.entries(this.lights)){let A=S===y||S==="off"&&!1;N.material.emissive.setHex(A?N.userData.col:0),N.material.emissiveIntensity=A?1.4:1}}placeHook(e){this.setBetween(this.ropeB,this.tipW,e),this.hook.position.copy(e)}cylinder(e,t,n,s,r){let a=s.clone().sub(n),o=a.length(),l=Math.min(o*r+.15,o-.1);this.setBetween(e,n,n.clone().addScaledVector(a.clone().normalize(),l)),this.setBetween(t,n.clone().addScaledVector(a.clone().normalize(),l-.1),s)}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=s.material;if(!r||!r.emissive)continue;r.userData.base===void 0&&(r.userData.base=r.emissive.getHex());let a=e&&(t===e||e==="camion");t==="temoins"&&!a||(r.emissive.setHex(a&&e!=="camion"?2780415:r.userData.base),r.emissiveIntensity=a&&e!=="camion"?.55:1)}}partBox(e){let t=new vn;return e==="camion"?(t.expandByObject(this.root),t):((this.parts[e]||[]).forEach(n=>t.expandByObject(n)),t)}partCenter(e){let t=this.partBox(e);return t.isEmpty()?new R(0,2,0):t.getCenter(new R)}partSize(e){let t=this.partBox(e);return t.isEmpty()?6:t.getSize(new R).length()}};var bn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"Lois et responsabilit\xE9s",icon:"loi",goal:"Conna\xEEtre ses obligations",min:25,lead:"Objectif : conna\xEEtre les obligations du travailleur et de l\u2019employeur, le droit de refus et les normes qui encadrent le camion-grue.",voice:"\xC9tape 1 : les lois et les responsabilit\xE9s. Objectif : conna\xEEtre vos obligations, celles de l'employeur, le droit de refus, et les normes qui encadrent le camion-grue."},{tab:"accidents",n:2,title:"\xC9tudes d\u2019accidents",icon:"enquete",goal:"Relier cause et pr\xE9vention",min:25,lead:"Objectif : analyser des accidents r\xE9els et choisir la mesure de pr\xE9vention qui aurait prot\xE9g\xE9 le travailleur.",voice:"\xC9tape 2 : les \xE9tudes d'accidents. Chaque cas vient d'un rapport d'enqu\xEAte de la CNESST. Lisez ce qui s'est pass\xE9. Ensuite, choisissez la mesure qui aurait prot\xE9g\xE9 le travailleur."},{tab:"safety",n:3,title:"S\xE9curit\xE9 g\xE9n\xE9rale",icon:"securite",goal:"Appliquer les r\xE8gles",min:60,lead:"Objectif : planifier un levage, installer le camion-grue et l\u2019utiliser selon les r\xE8gles de s\xE9curit\xE9.",voice:"\xC9tape 3 : la s\xE9curit\xE9 g\xE9n\xE9rale. Objectif : planifier un levage, installer le camion-grue de fa\xE7on stable, et l'utiliser selon les r\xE8gles. Chaque vignette pr\xE9sente un risque, puis les r\xE8gles qui le contr\xF4lent."},{tab:"discover",n:4,title:"Le camion-grue",icon:"grue",goal:"Conna\xEEtre ses pi\xE8ces",min:25,lead:"Objectif : nommer les pi\xE8ces du camion-grue, savoir \xE0 quoi elles servent et voir leurs mouvements.",voice:"\xC9tape 4 : le camion-grue. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le mod\xE8le. Utilisez les boutons de mouvement pour d\xE9ployer les stabilisateurs, tourner la grue, lever les fl\xE8ches et descendre le crochet."},{tab:"signals",n:5,title:"Signaux et communication",icon:"signaux",goal:"Guider l\u2019op\xE9rateur",min:30,lead:"Objectif : faire et reconna\xEEtre les signaux \xE0 bras normalis\xE9s, et guider l\u2019op\xE9rateur par radio.",voice:"\xC9tape 5 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Faites le geste debout, avec le groupe. Ensuite, faites le quiz des signaux."},{tab:"synth",n:6,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",min:25,lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 6 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les r\xE8gles d'or et v\xE9rifiez si vous \xEAtes pr\xEAt pour la pratique sur un vrai camion-grue."},{tab:"grue",practice:!0,title:"Grue libre",icon:"manette",goal:"Man\u0153uvrer la grue",lead:"Man\u0153uvrez le camion-grue dans une cour. Sortez les stabilisateurs, levez une charge et d\xE9posez-la. Aucun point, aucun exercice impos\xE9.",voice:"Grue libre. Vous \xEAtes au poste de commande, du c\xF4t\xE9 gauche du camion. Sortez d'abord les stabilisateurs. Ensuite, placez le crochet au-dessus d'une charge, accrochez-la et levez-la. Surveillez la port\xE9e et le pourcentage de la capacit\xE9."}],Fh=6,Ni=i=>bn.find(e=>e.tab===i),Pl=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de camion-grue.",path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e. Activez la narration pour vous guider.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un camion-grue.",path:"Chaque \xE9tape commence par son quiz. Un quiz r\xE9ussi (80 %) termine l'\xE9tape. Si vous \xE9chouez, lisez les vignettes, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un camion-grue depuis plusieurs ann\xE9es.",path:"Faites d'abord le quiz de r\xE9vision sur toute la mati\xE8re. Si vous le r\xE9ussissez (80 %), toutes les \xE9tapes s'ouvrent. Revoyez ensuite les sujets de votre choix.",start:"Faire le quiz de r\xE9vision"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],Il=i=>Pl.find(e=>e.id===i)||null,da="Bienvenue dans la formation sur l'op\xE9ration s\xE9curitaire d'un camion-grue. Une charge suspendue, une fl\xE8che qui tourne et un camion mal stabilis\xE9 peuvent tuer. La formation pr\xE9sente les lois, des accidents r\xE9els, les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du camion-grue en trois dimensions et les signaux \xE0 bras.",Oh=[{t:"Pourquoi cette formation",w:"Formation",d:"Un camion-grue l\xE8ve des charges de plusieurs tonnes au-dessus du sol. Une erreur peut **renverser** le camion, faire **tomber** la charge ou **\xE9craser** une personne.",p:["La loi oblige l'employeur \xE0 vous **former** et \xE0 vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9).","Cette formation donne la **th\xE9orie**. La pratique se fait sur le camion-grue, avec votre formateur.","Le **manuel du fabricant** donne les limites et les m\xE9thodes de votre grue. La loi et les normes s'appliquent aussi. Lisez le manuel et gardez-le dans le camion.","Une question sans r\xE9ponse ? Cherchez dans le site de la **CNESST** ou dans le texte de la loi. Vous pouvez aussi t\xE9l\xE9phoner \xE0 la CNESST."],img:"Trois sources de r\xE8gles : la loi et les r\xE8glements, les normes CSA, le manuel du fabricant."},{t:"Diligence raisonnable",w:"Diligence",d:"Apr\xE8s un accident, l'employeur doit **prouver** qu'il a pris toutes les pr\xE9cautions raisonnables. C'est la **diligence raisonnable**. Elle a 3 devoirs.",p:["**Devoir de pr\xE9voyance** : trouver les dangers, puis les \xE9liminer ou les contr\xF4ler. Former et superviser les travailleurs.","**Devoir d'efficacit\xE9** : donner des directives claires et des m\xE9thodes de travail \xE9crites, puis v\xE9rifier qu'elles sont appliqu\xE9es. Encourager la prudence ne suffit pas.","**Devoir d'autorit\xE9** : intervenir quand une r\xE8gle de s\xE9curit\xE9 n'est pas respect\xE9e. L'employeur ne tol\xE8re pas un comportement dangereux.","Une personne qui dirige le travail a aussi une **obligation l\xE9gale** de prendre des mesures pour \xE9viter les blessures (Code criminel, art. 217.1)."],img:"Les 3 devoirs de la diligence raisonnable : pr\xE9voir, v\xE9rifier, intervenir."},{t:"Vos obligations",w:"Travailleur",d:"La s\xE9curit\xE9 n'est pas seulement l'affaire de l'employeur. La loi donne aussi des **obligations au travailleur** (LSST, art. 49).",p:["Prenez connaissance du **programme de pr\xE9vention** qui s'applique \xE0 votre travail.","Prenez les mesures n\xE9cessaires pour **prot\xE9ger votre sant\xE9**, votre s\xE9curit\xE9 et votre int\xE9grit\xE9 physique.","Ne mettez **pas en danger les autres personnes** sur le lieu de travail ou pr\xE8s de celui-ci.","**Participez** \xE0 trouver et \xE0 \xE9liminer les risques d'accident et de maladie."],img:"L'op\xE9rateur prot\xE8ge sa s\xE9curit\xE9 et celle des personnes autour du camion-grue."},{t:"Les obligations de l'employeur",w:"Employeur",d:"L'employeur doit prendre les **mesures n\xE9cessaires** pour prot\xE9ger la sant\xE9 et la s\xE9curit\xE9 du travailleur (LSST, art. 51).",p:["Organiser le travail avec des **m\xE9thodes s\xE9curitaires** (LSST, art. 51, par. 3).","Fournir un **mat\xE9riel s\xE9curitaire** et le garder en bon \xE9tat : inspections et entretien de la grue (LSST, art. 51, par. 7).","**Informer** le travailleur des risques et lui donner la **formation**, l'entra\xEEnement et la **supervision** n\xE9cessaires (LSST, art. 51, par. 9).","Autoriser seulement des **personnes qualifi\xE9es** \xE0 utiliser la grue (CSA Z150.3)."],img:"L'employeur fournit une grue s\xE9curitaire, une m\xE9thode de travail et la formation."},{t:"Le droit de refus",w:"Refus",d:"Vous avez le droit de **refuser un travail** si vous avez des motifs raisonnables de croire qu'il vous expose, ou expose une autre personne, \xE0 un **danger** (LSST, art. 12).",p:["**Avisez tout de suite** votre sup\xE9rieur imm\xE9diat. Expliquez le danger (LSST, art. 15).","Restez disponible : on peut vous donner une **autre t\xE2che** pendant l'analyse.","Le refus n'est pas un conflit. C'est le moment d'**analyser la situation** et de trouver une solution s\xE9curitaire.","Exemple : la grue est trop pr\xE8s d'une **ligne \xE9lectrique** et le limiteur de port\xE9e ne fonctionne pas. Vous refusez de lever."],img:"Danger constat\xE9 : l'op\xE9rateur arr\xEAte, avise son sup\xE9rieur, puis ils trouvent une solution ensemble."},{t:"R\xE8glements et normes",w:"Normes",d:"Plusieurs textes encadrent le camion-grue. Sur un chantier de construction, le **Code de s\xE9curit\xE9 pour les travaux de construction** s'applique.",p:["**Code de s\xE9curit\xE9 pour les travaux de construction** (CSTC) : r\xE8gles sur les appareils de levage et sur la distance des lignes \xE9lectriques (CSTC, section 3.10 et art. 5.2.1).","**Norme CSA Z150.3** : grues articul\xE9es. Elle donne les r\xE8gles d'utilisation, d'inspection et de qualification.","**Norme CSA Z150 et ASME B30.5** : grues mobiles et signaux \xE0 bras normalis\xE9s.","**Manuel du fabricant** et **tableau de charge** de votre grue : ils donnent les limites exactes de votre appareil."],img:"Les textes \xE0 conna\xEEtre : r\xE8glement (CSTC), normes (CSA Z150.3), manuel et tableau de charge."}],Bh=[{t:"Planifier le levage",w:"Planifier",d:"Un levage mal planifi\xE9 oblige \xE0 **improviser** sous la charge. Les surcharges et les renversements commencent souvent ainsi.",p:["Connaissez le **poids de la charge**, plus le poids du moufle et des accessoires.","Trouvez la **port\xE9e** maximale : la distance horizontale entre l'axe de rotation de la grue et la charge.","Choisissez **o\xF9 d\xE9poser** la charge avant de lever. V\xE9rifiez que le tableau de charge le permet.","Placez le camion **le plus pr\xE8s possible** de la charge et du point de d\xE9p\xF4t : moins de port\xE9e, plus de capacit\xE9."],img:"Avant de lever : le poids, la port\xE9e au point de prise et au point de d\xE9p\xF4t."},{t:"Zone de travail et \xC9PI",w:"Zone",d:"La **zone de danger** est l'espace que la fl\xE8che, le crochet et la charge peuvent atteindre. Une personne dans cette zone peut \xEAtre **frapp\xE9e ou \xE9cras\xE9e**.",p:["Portez vos \xC9PI : **casque**, **bottes** de s\xE9curit\xE9, **gants**, **lunettes** de s\xE9curit\xE9 et **dossard** haute visibilit\xE9.","Avant d'installer le camion, **examinez l'endroit** : sol, pente, obstacles, lignes \xE9lectriques, circulation.","**D\xE9limitez la zone** avec des c\xF4nes ou un ruban si des v\xE9hicules ou des pi\xE9tons passent pr\xE8s.","Personne n'entre dans la zone de danger **sans votre accord**."],img:"La zone de danger couvre la rotation compl\xE8te de la fl\xE8che. Des c\xF4nes la d\xE9limitent."},{t:"Lignes \xE9lectriques",w:"\xC9lectricit\xE9",d:"Un contact, ou un **arc \xE9lectrique**, entre la grue et une ligne \xE9lectrique peut **\xE9lectrocuter** l'op\xE9rateur et toute personne qui touche au camion.",p:["Gardez la grue, la charge et le c\xE2ble **hors de la distance d'approche minimale**. Moins de 125 000 V : **3 m** (CSTC, art. 5.2.1).","De 125 000 \xE0 250 000 V : **5 m**. De 250 000 \xE0 550 000 V : **8 m**. Plus de 550 000 V : **12 m** (CSTC, art. 5.2.1).","Placez le camion pour que la fl\xE8che **ne puisse pas atteindre** cette distance, m\xEAme toute d\xE9ploy\xE9e. Sinon, r\xE9glez le **limiteur de port\xE9e**.","Tension inconnue ? Communiquez avec le **distributeur d'\xE9lectricit\xE9**. Ne levez pas avant sa r\xE9ponse."],img:"Toute la port\xE9e de la fl\xE8che reste \xE0 l'ext\xE9rieur de la distance d'approche minimale.",tool:"lignes"},{t:"Stabilisateurs",w:"Stabilisateurs",d:"Sans stabilisateurs, le camion **se renverse** avec une charge bien plus petite que celle du tableau. Pendant leur sortie, les stabilisateurs peuvent **\xE9craser un pied**.",p:["Sortez les stabilisateurs **au complet**, des **2 c\xF4t\xE9s**, sauf si le tableau de charge pr\xE9voit une autre position.","Les stabilisateurs sortent en 2 temps : d'abord **\xE0 l'horizontale**, puis les v\xE9rins **descendent** au sol.","Pendant la man\u0153uvre, restez **loin des stabilisateurs**. Ne mettez jamais un pied dessous.","Mettez le camion **de niveau**. V\xE9rifiez l'indicateur de niveau avant de lever."],img:"\xC9tape 1 : le bras sort \xE0 l'horizontale. \xC9tape 2 : le v\xE9rin descend sur le patin et le calage."},{t:"Capacit\xE9 du sol et calage",w:"Sol",d:"Un patin concentre une **force \xE9norme** sur une petite surface. Si le sol c\xE8de, le camion penche et **se renverse**.",p:["V\xE9rifiez le sol : **remblai frais**, tranch\xE9e, foss\xE9, \xE9gout ou cavit\xE9 sous l'asphalte peuvent c\xE9der.","Placez toujours un **calage** sous chaque patin. Il r\xE9partit la force sur une plus grande surface.","Surface de calage n\xE9cessaire = **force sur le patin \xF7 capacit\xE9 du sol**. Exemple : 60 kN sur un sol de 20 N/cm\xB2 demande 3 000 cm\xB2, environ **55 cm \xD7 55 cm**.","Gardez les patins **loin du bord** d'une excavation ou d'un foss\xE9."],img:"M\xEAme force, plus grande surface : le calage r\xE9duit la pression sur le sol.",tool:"calage"},{t:"Vent et m\xE9t\xE9o",w:"Vent",d:"Le vent pousse sur la charge et sur la fl\xE8che. Une grande charge l\xE9g\xE8re, comme un panneau, devient une **voile**. Elle peut **balancer** ou renverser le camion.",p:["Respectez la **vitesse de vent maximale** du manuel du fabricant.","Le vent est plus fort **en hauteur** qu'au sol. \xC9valuez-le \xE0 la hauteur de la charge.","R\xE9duisez la charge ou **arr\xEAtez** si les rafales font bouger la charge.","Orage : arr\xEAtez les levages, rangez la grue et **\xE9loignez-vous** du camion."],img:"Le vent pousse sur la surface de la charge : la charge s'\xE9loigne et la port\xE9e augmente."},{t:"Limiteur de moment de charge",w:"Limiteur",d:"Le **limiteur de moment de charge** surveille la force dans la grue. Pr\xE8s de la limite, il **bloque** les mouvements qui augmentent le risque de surcharge.",p:["T\xE9moin **vert** : la grue est dans sa capacit\xE9.","T\xE9moin **jaune** : la charge approche de la capacit\xE9. Sur plusieurs grues, il s'allume vers **90 %**. Ralentissez.","T\xE9moin **rouge** : capacit\xE9 atteinte. Seuls les mouvements qui **r\xE9duisent la charge** sont possibles : rentrer les rallonges, relever la fl\xE8che, descendre la charge.","Ne **contournez jamais** le limiteur. S'il est d\xE9fectueux, n'utilisez pas la grue."],img:"Les t\xE9moins du limiteur : vert, jaune vers 90 %, rouge \xE0 la capacit\xE9 maximale."},{t:"Tableau de charge",w:"Capacit\xE9",d:"Plus la charge est **loin**, plus la grue est **faible**. Une charge permise pr\xE8s du camion peut \xEAtre une surcharge au bout de la fl\xE8che.",p:["Lisez la capacit\xE9 dans le **tableau de charge** de votre grue, pour la **port\xE9e** r\xE9elle.","Entre 2 port\xE9es du tableau, prenez la capacit\xE9 de la **port\xE9e plus grande**. Ne faites pas de moyenne.","Le tableau s'applique avec les **stabilisateurs sortis** comme indiqu\xE9 sur le tableau.","Pensez \xE0 votre bras : un poids tenu **bras tendu** est plus lourd qu'un poids tenu **pr\xE8s du corps**. La grue r\xE9agit de la m\xEAme fa\xE7on."],img:"Exemple de tableau : la capacit\xE9 diminue quand la port\xE9e augmente.",tool:"tableau"},{t:"Position de l'op\xE9rateur",w:"Op\xE9rateur",d:"Au poste de commande, l'op\xE9rateur peut \xEAtre **\xE9cras\xE9** entre la charge et la grue, ou entre la grue et un mur.",p:["Choisissez un poste d'o\xF9 vous **voyez la charge** pendant tout le levage.","Gardez un **chemin de fuite** : pas de foss\xE9 derri\xE8re vous, pas de mur ou de v\xE9hicule contre votre dos.","Ne d\xE9placez jamais la charge **vers vous**. Ne vous placez pas entre la charge et la grue.","Avec une **t\xE9l\xE9commande**, placez-vous hors de la zone de danger et sur un sol stable."],img:"Bonne position : l'op\xE9rateur voit la charge et garde un chemin libre derri\xE8re lui."},{t:"Personne sous la charge",w:"Sous la charge",d:"Une charge peut **glisser** des \xE9lingues ou des fourches et tomber. Une personne dessous peut **mourir**.",p:["Ne passez **jamais** une charge au-dessus d'une personne (CSTC, section 3.10).","Personne ne reste sur le **plateau** pendant que la grue d\xE9charge le plateau.","Levez la charge de **quelques centim\xE8tres**, puis arr\xEAtez. V\xE9rifiez qu'elle est bien **\xE9quilibr\xE9e** et attach\xE9e (CSA Z150.3).","Ne laissez **jamais** une charge suspendue sans surveillance."],img:"Le travailleur attend hors de la zone. La charge passe loin de lui."},{t:"Fuites hydrauliques",w:"Hydraulique",d:"L'huile hydraulique est sous **tr\xE8s haute pression**. Un jet tr\xE8s fin peut **percer la peau** et injecter l'huile dans le corps. La plaie semble petite, mais la blessure est grave.",p:["Ne cherchez **jamais** une fuite avec la main, m\xEAme avec des gants. Utilisez un **carton**.","Ne touchez pas un **boyau sous pression**. La pression peut rester m\xEAme quand la pompe est arr\xEAt\xE9e.","Portez des **lunettes de s\xE9curit\xE9** et des **gants** pr\xE8s des v\xE9rins et des boyaux.","Huile inject\xE9e sous la peau : allez **tout de suite \xE0 l'h\xF4pital**. Dites que c'est une injection d'huile hydraulique."],img:"Cherchez une fuite avec un carton, jamais avec la main."},{t:"Acc\xE8s au plateau",w:"Acc\xE8s",d:"Les chutes du plateau ou du marchepied sont **fr\xE9quentes**. Le plateau est haut, souvent glissant et encombr\xE9.",p:["Montez et descendez par les **marchepieds et les poign\xE9es** pr\xE9vus \xE0 cet effet.","Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.","Ne sautez **jamais** du plateau. Descendez face au camion.","Ne montez pas sur le plateau pendant un **mouvement de la grue**."],img:"Trois points d'appui sur le marchepied et la poign\xE9e."},{t:"Cargaison et arrimage",w:"Arrimage",d:"Une pi\xE8ce d\xE9pos\xE9e sur le plateau sans appui peut **basculer** ou **glisser**. Pendant le transport, une charge mal arrim\xE9e peut tomber sur la route.",p:["**R\xE9partissez** la charge sur le plateau. Placez les articles lourds pr\xE8s de l'axe du camion.","Placez les articles **dans l'ordre de livraison** : moins de man\u0153uvres chez le client.","**Bloquez** chaque pi\xE8ce instable avant de retirer les \xE9lingues. Utilisez des cales.","Arrimez selon la **Norme 10 du Code canadien de s\xE9curit\xE9** (arrimage des cargaisons). Prot\xE9gez les sangles avec des **coins de protection**."],img:"Pi\xE8ces bloqu\xE9es et arrim\xE9es, sangles prot\xE9g\xE9es par des coins."},{t:"D\xE9poser la charge",w:"D\xE9p\xF4t",d:"Quand l'op\xE9rateur **ne voit pas** le point de d\xE9p\xF4t, il ne voit pas les personnes, les fils \xE9lectriques ni l'\xE9tat de la structure.",p:["D\xE9posez la charge **au sol**, sur une surface stable et de niveau, sauf si le levage est **planifi\xE9** autrement.","Un d\xE9p\xF4t sur un **toit** exige de conna\xEEtre la capacit\xE9 de la structure et de voir le point de d\xE9p\xF4t. Sinon, refusez.","Si vous ne voyez pas le point de d\xE9p\xF4t, travaillez avec un **signaleur qualifi\xE9**.","Posez la charge sur des **madriers** pour retirer les \xE9lingues ou les fourches sans danger."],img:"D\xE9p\xF4t au sol, sur des madriers, \xE0 l'endroit pr\xE9vu."},{t:"Inspection quotidienne",w:"Inspection",d:"Un boyau fissur\xE9, un crochet d\xE9form\xE9 ou une commande coinc\xE9e **c\xE8dent sans avertir**. L'inspection les trouve avant le levage.",p:["Chaque jour, avant d'utiliser la grue, v\xE9rifiez les **commandes**, l'**arr\xEAt d'urgence** et les **dispositifs de s\xE9curit\xE9**.","V\xE9rifiez les **boyaux** et les **v\xE9rins**, le **niveau d'huile**, les **axes** et leurs goupilles, le **crochet** et son **linguet**.","V\xE9rifiez les **stabilisateurs**, les **fl\xE8ches**, les **\xE9tiquettes** et le **tableau de charge** : lisibles et en place.","Remplissez la **fiche d'inspection** : date, nom, grue, points v\xE9rifi\xE9s, commentaires, signature. Une d\xE9fectuosit\xE9 ? N'utilisez pas la grue."],img:"Points de l'inspection quotidienne, du crochet aux stabilisateurs."},{t:"Inspection p\xE9riodique et annuelle",w:"Entretien",d:"L'usure des soudures, des axes et des boulons **ne se voit pas** au quotidien. Elle exige une inspection plus compl\xE8te.",p:["Le **propri\xE9taire** fait faire des inspections p\xE9riodiques, selon le **fabricant** et la norme CSA Z150.3.","Une **inspection annuelle** compl\xE8te est faite par une **personne qualifi\xE9e** (CSA Z150.3).","Elle v\xE9rifie la structure : **colonne**, **fl\xE8ches**, **stabilisateurs**, **ch\xE2ssis**, supports de v\xE9rins, **soudures** et **boulons**.","Les r\xE9sultats sont **\xE9crits et conserv\xE9s**. Le registre suit la grue."],img:"Inspection annuelle de la structure par une personne qualifi\xE9e."},{t:"Limiteur de port\xE9e",w:"Port\xE9e",d:"Pr\xE8s d'une ligne \xE9lectrique ou d'un b\xE2timent, une erreur de commande peut amener la fl\xE8che **trop loin**. Un **limiteur de port\xE9e** arr\xEAte la fl\xE8che avant la zone interdite.",p:["Avant le levage, r\xE9glez la **zone de travail permise** : hauteur, port\xE9e et angle de rotation.","Le limiteur **ralentit**, puis **arr\xEAte** la grue \xE0 la limite. Une alarme avertit l'op\xE9rateur.","V\xE9rifiez le r\xE9glage **\xE0 vide et lentement**, avant de lever la charge.","Le limiteur aide l'op\xE9rateur. Il ne remplace **pas votre attention** ni la distance d'approche minimale."],img:"La zone permise (bleu) arr\xEAte la fl\xE8che avant la distance d'approche de la ligne."}],zi={title:"Exemple de tableau de charge",note:"Exemple pour la formation. Stabilisateurs sortis au complet des 2 c\xF4t\xE9s. N\u2019utilisez jamais ce tableau sur une vraie grue.",rows:[[3,7200],[4,5600],[5,4500],[6,3700],[7,3150],[8,2700],[9,2350],[10,2050],[11,1800]]};function Ss(i){let e=zi.rows.find(([t])=>t>=i-1e-6);return e?e[1]:0}var Jn=[{id:"poste",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004136",year:2016,place:"Amos",title:"Op\xE9rateur \xE9cras\xE9 \xE0 son poste de commande",facts:["Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue \xE0 fl\xE8che articul\xE9e muni d'un manipulateur.","Il se tient au **poste de commande** de la fl\xE8che, sur le c\xF4t\xE9 du camion.","Sa main actionne un **levier** qui am\xE8ne le manipulateur **vers lui**. Le manipulateur le pousse contre le poste de commande et la fl\xE8che continue sa course.","Le travailleur est **\xE9cras\xE9** entre la roue et le poste de commande. La CNESST met en cause la **m\xE9thode de travail**."],q:"Quelle mesure aurait prot\xE9g\xE9 ce travailleur ?",a:["Ne jamais amener la charge vers le poste de commande et garder un chemin de fuite","Faire le travail plus vite pour r\xE9duire l'exposition","Porter des gants plus \xE9pais","Monter la charge plus haut"],c:0,e:"La charge ne doit jamais venir vers l'op\xE9rateur. Placez la charge et le poste de commande pour qu'une erreur de levier n'am\xE8ne pas la charge sur vous.",lessons:["Ne d\xE9placez jamais la charge vers vous.","Gardez un chemin de fuite derri\xE8re vous.","Apprenez le sens de chaque levier \xE0 vide, avant le levage."]},{id:"fourches",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004130",year:2016,place:"Livraison de mat\xE9riaux",title:"Paquet tomb\xE9 des fourches sur un travailleur",facts:["Un camion-grue livre des **mat\xE9riaux de construction**. La grue articul\xE9e l\xE8ve un paquet avec une **fourche \xE0 palettes**.","Un travailleur reste **debout sur le plateau** du camion, sous le trajet de la charge.","\xC0 environ **7,9 m** au-dessus du plateau, le paquet **tombe des fourches**.","Il frappe le travailleur, qui meurt de ses blessures. La CNESST rel\xE8ve le danger d'\xE9crasement pour un travailleur **plac\xE9 sous la charge**."],q:"Quelle r\xE8gle aurait \xE9vit\xE9 ce d\xE9c\xE8s ?",a:["Personne ne reste sur le plateau ni sous la charge pendant le levage","Lever plus lentement","Klaxonner avant de lever","Utiliser une fourche plus large"],c:0,e:"La charge peut toujours tomber. La seule protection s\xFBre : personne sous la charge, m\xEAme sur le plateau.",lessons:["Personne sur le plateau pendant le d\xE9chargement.","V\xE9rifiez que la charge est stable sur la fourche avant de monter.","Levez de quelques centim\xE8tres et v\xE9rifiez l'\xE9quilibre."]},{id:"remorque",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004300",year:2020,place:"Parc \xE9olien de Lac-Alfred",title:"Pi\xE8ce bascul\xE9e de la remorque",facts:["Une \xE9quipe **d\xE9monte une grue** et charge ses pi\xE8ces sur des **remorques**.","Un travailleur fait le **gr\xE9age** des pi\xE8ces au sol, puis il marche le long de la remorque.","Une pi\xE8ce de fl\xE8che, **d\xE9pos\xE9e avant** sur la remorque, **bascule** et tombe.","Le travailleur est **\xE9cras\xE9**. Le rapport met en cause la **m\xE9thode de chargement** des pi\xE8ces de fl\xE8che."],q:"Quelle mesure de pr\xE9vention s\u2019applique ici ?",a:["Bloquer chaque pi\xE8ce instable avant de retirer le gr\xE9age, et rester loin des pi\xE8ces non bloqu\xE9es","Charger les pi\xE8ces plus vite","D\xE9poser les pi\xE8ces plus haut sur la remorque","Porter un dossard plus visible"],c:0,e:"Une pi\xE8ce d\xE9pos\xE9e n'est pas stable tant qu'elle n'est pas bloqu\xE9e ou arrim\xE9e. Gardez la grue attach\xE9e jusqu'au blocage et restez hors de la zone de basculement.",lessons:["Bloquez ou arrimez chaque pi\xE8ce avant de retirer les \xE9lingues.","Ne marchez pas le long d'une charge non bloqu\xE9e.","Planifiez l'ordre de chargement."]},{id:"balancier",ref:"Rapport d\u2019enqu\xEAte de la CNESST (Pronex Excavation)",year:null,place:"Chargement de barges",title:"Charge en balancier contre le ch\xE2ssis de la grue",facts:["Deux barges doivent \xEAtre charg\xE9es sur une remorque. La m\xE9thode utilise **en m\xEAme temps** une grue mobile et une **chargeuse sur roues**.","La chargeuse soul\xE8ve un peu la barge. Le travailleur monte sur la barge pour installer le **gr\xE9age** de la grue, puis il descend.","Le **moufle n'est pas \xE0 la verticale** du centre de gravit\xE9 de la barge. La barge part en **balancier**.","Elle \xE9crase le travailleur contre le **ch\xE2ssis de la grue**. Le rapport rel\xE8ve aussi une grue d\xE9fectueuse, un gr\xE9age inad\xE9quat et l'**absence de formation**."],q:"Quel principe de base explique le balancier ?",a:["La charge se d\xE9place toujours sous le crochet : placez le crochet \xE0 la verticale du centre de gravit\xE9","Une charge lourde ne bouge pas","Le balancier vient seulement du vent","Deux machines rendent la charge plus stable"],c:0,e:"Au d\xE9collage, la charge se place sous le crochet. Si le crochet est d\xE9cal\xE9, la charge part de c\xF4t\xE9 et balance vers les personnes.",lessons:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","N'utilisez pas 2 machines sur une charge sans m\xE9thode \xE9crite.","Restez hors du trajet possible de la charge."]}],ws=[{id:"principal",t:"Treuil principal",d:"Tapez le dessus de votre t\xEAte avec le poing ferm\xE9. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"auxiliaire",t:"Treuil auxiliaire",d:"Tapez votre coude avec l'autre main. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"monter",t:"Monter la charge",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles horizontaux.",src:"norme"},{id:"descendre",t:"Descendre la charge",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles horizontaux.",src:"norme"},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re. Exemple : monter lentement.",src:"norme"},{id:"leverfleche",t:"Lever la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le haut.",src:"norme"},{id:"baisserfleche",t:"Abaisser la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le bas.",src:"norme"},{id:"rotation",t:"Rotation",d:"Le bras est tendu \xE0 l'horizontale. L'index pointe dans le sens de la rotation. La charge va du c\xF4t\xE9 que vous montrez.",src:"norme"},{id:"sortir",t:"Sortir les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent vers l'ext\xE9rieur.",src:"norme"},{id:"rentrer",t:"Rentrer les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent l'un vers l'autre.",src:"norme"},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu \xE0 l'horizontale, la paume vers le bas. Le bras bouge de l'avant vers l'arri\xE8re.",src:"norme"},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus \xE0 l'horizontale, les paumes vers le bas. Les bras bougent vite de l'avant vers l'arri\xE8re. Toute personne peut donner ce signal.",src:"norme"},{id:"tout",t:"Tout arr\xEAter",d:"Les mains sont jointes devant le corps. Tous les mouvements restent arr\xEAt\xE9s jusqu'au prochain signal.",src:"norme"},{id:"distance",t:"Distance restante",d:"Les mains sont face \xE0 face, devant le corps. L'espace entre les mains montre la distance qui reste entre la charge et l'objet.",src:"usage"}],Dl=["**Une seule personne** donne les signaux : le signaleur d\xE9sign\xE9. L'op\xE9rateur suit seulement ses signaux.","Le signaleur se place o\xF9 l'op\xE9rateur **le voit bien**, hors de la zone de danger, et o\xF9 il voit la charge.","**Toute personne** peut donner l'**arr\xEAt d'urgence**. L'op\xE9rateur arr\xEAte tout de suite.","Un signal n'est **pas clair** ? L'op\xE9rateur arr\xEAte le mouvement et attend un signal clair.","Donnez un **arr\xEAt** entre deux mouvements. Exemple : lever la fl\xE8che, arr\xEAt, puis rotation."],fa={rules:["Utilisez un **canal r\xE9serv\xE9** au levage. Nommez la grue au d\xE9but de chaque message.","Donnez des consignes **courtes et pr\xE9cises** : le mouvement, le sens, la distance.","Parlez **sans arr\xEAt** pendant un mouvement que l'op\xE9rateur ne voit pas. Si l'op\xE9rateur n'entend plus le signaleur, il **arr\xEAte**.","Avant le levage, r\xE9sumez le **trajet** : du point de prise au point de d\xE9p\xF4t."],example:[["Avant","Grue 2, on l\xE8ve le paquet \xE0 4 m\xE8tres, rotation vers la droite, puis d\xE9p\xF4t \xE0 c\xF4t\xE9 du tas de gravier. Je te guide jusqu'au d\xE9p\xF4t."],["Pendant","Rotation \xE0 droite. Continue. Continue. Arr\xEAt."],["\xC0 l\u2019arriv\xE9e","Descends lentement. 2 m\xE8tres. 1 m\xE8tre. 50 centim\xE8tres. 10 centim\xE8tres. Arr\xEAt. Ne bouge plus, je d\xE9tache la charge."]]},nr=["Vue d\u2019ensemble","Camion porteur","Grue articul\xE9e","Levage","Stabilisation","Commandes et s\xE9curit\xE9"],nt=[{id:"camion",g:0,s:!0,n:"Camion-grue (vue d\u2019ensemble)",d:"Le camion-grue est un camion porteur avec une grue \xE0 fl\xE8che articul\xE9e, fix\xE9e derri\xE8re la cabine. La grue l\xE8ve et d\xE9place des charges autour du camion.",r:"Le camion-grue est stable seulement sur ses stabilisateurs, sur un sol solide. Planifiez chaque levage."},{id:"cabine",g:1,s:!1,n:"Cabine",d:"La cabine sert \xE0 conduire le camion. Elle n'est pas un poste de commande de la grue.",r:"Avant de conduire, rangez la grue en position de transport et rentrez les stabilisateurs."},{id:"chassis",g:1,s:!0,n:"Ch\xE2ssis",d:"Le ch\xE2ssis porte la grue, le plateau et les essieux. Il re\xE7oit les forces de la grue pendant le levage.",r:"Une fissure dans le ch\xE2ssis ou dans le support de la grue retire le camion du service."},{id:"plateau",g:1,s:!1,n:"Plateau",d:"Le plateau transporte la cargaison derri\xE8re la grue.",r:"Personne ne reste sur le plateau pendant que la grue d\xE9charge."},{id:"acces",g:1,s:!0,n:"Marchepied et poign\xE9es",d:"Le marchepied et les poign\xE9es permettent de monter sur le plateau de fa\xE7on s\xE9curitaire.",r:"Gardez 3 points d'appui. Ne sautez jamais du plateau."},{id:"embase",g:2,s:!0,n:"Base de la grue",d:"La base fixe la grue au ch\xE2ssis. Elle porte la couronne d'orientation et les bo\xEEtiers des stabilisateurs avant.",r:"V\xE9rifiez les boulons de fixation et les soudures de la base pendant l'inspection."},{id:"couronne",g:2,s:!0,n:"Couronne d\u2019orientation",d:"La couronne d'orientation permet \xE0 la colonne de tourner sur la base.",r:"Un jeu ou un bruit anormal \xE0 la rotation indique une usure. Avisez votre superviseur."},{id:"colonne",g:2,s:!0,n:"Colonne",d:"La colonne tourne sur la couronne. Elle porte la fl\xE8che principale et son v\xE9rin.",r:"Pendant la rotation, la fl\xE8che peut coincer une personne contre le camion. Gardez la zone libre.",anim:"rotation"},{id:"fleche1",g:2,s:!0,n:"Fl\xE8che principale",d:"La fl\xE8che principale est articul\xE9e en haut de la colonne. Elle monte et descend.",r:"Une fl\xE8che basse donne une grande port\xE9e et moins de capacit\xE9. V\xE9rifiez le tableau de charge.",anim:"fleches"},{id:"fleche2",g:2,s:!0,n:"Fl\xE8che secondaire",d:"La fl\xE8che secondaire est articul\xE9e au bout de la fl\xE8che principale. Elle se plie et se d\xE9plie comme un coude.",r:"Pliez et d\xE9pliez la fl\xE8che secondaire lentement pr\xE8s des obstacles et des lignes \xE9lectriques.",anim:"fleches"},{id:"rallonges",g:2,s:!0,n:"Rallonges t\xE9lescopiques",d:"Les rallonges sortent de la fl\xE8che secondaire. Elles augmentent la port\xE9e.",r:"Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9. Rentrez les rallonges autant que possible.",anim:"rallonges"},{id:"verin1",g:2,s:!0,n:"V\xE9rin de la fl\xE8che principale",d:"Le v\xE9rin hydraulique l\xE8ve et abaisse la fl\xE8che principale.",r:"V\xE9rifiez les fuites et l'\xE9tat de la tige. Ne cherchez jamais une fuite avec la main.",anim:"fleches"},{id:"verin2",g:2,s:!1,n:"V\xE9rin de la fl\xE8che secondaire",d:"Ce v\xE9rin plie et d\xE9plie la fl\xE8che secondaire.",r:"Un v\xE9rin qui descend seul sous charge indique une fuite interne. Arr\xEAtez et avisez."},{id:"boyaux",g:2,s:!1,n:"Boyaux hydrauliques",d:"Les boyaux am\xE8nent l'huile sous pression aux v\xE9rins.",r:"Un boyau fissur\xE9, gonfl\xE9 ou qui fuit retire la grue du service. Ne touchez pas un boyau sous pression."},{id:"treuil",g:3,s:!0,n:"Treuil",d:"Le treuil enroule le c\xE2ble de levage. Il monte et descend le moufle.",r:"Gardez sur le tambour le nombre minimal de tours de c\xE2ble du fabricant quand le moufle est au plus bas.",anim:"crochet"},{id:"cable",g:3,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le treuil au moufle. Il passe sur la poulie au bout de la fl\xE8che.",r:"Fils cass\xE9s, \xE9crasement, boucle ou rouille : n'utilisez pas la grue.",anim:"crochet"},{id:"moufle",g:3,s:!0,n:"Moufle et crochet",d:"Le moufle porte la poulie et le crochet. Le crochet re\xE7oit les \xE9lingues.",r:"Le crochet est retir\xE9 du service s'il est ouvert, tordu ou fissur\xE9. Placez l'\xE9lingue au fond du crochet.",anim:"crochet"},{id:"linguet",g:3,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche l'\xE9lingue de sortir.",r:"Linguet absent, cass\xE9 ou bloqu\xE9 ouvert : n'utilisez pas le crochet."},{id:"stab",g:4,s:!0,n:"Bras stabilisateurs",d:"Les bras stabilisateurs sortent \xE0 l'horizontale des 2 c\xF4t\xE9s du camion. Ils \xE9largissent la base d'appui.",r:"Sortez les bras au complet, des 2 c\xF4t\xE9s. Restez loin des bras pendant leur sortie.",anim:"stab"},{id:"verinstab",g:4,s:!0,n:"V\xE9rins des stabilisateurs",d:"Les v\xE9rins verticaux descendent les patins au sol et mettent le camion de niveau.",r:"Ne mettez jamais un pied sous un patin. V\xE9rifiez le niveau avant de lever.",anim:"stab"},{id:"patins",g:4,s:!0,n:"Patins",d:"Les patins sont au bout des v\xE9rins. Ils appuient sur le sol.",r:"Placez toujours un calage sous chaque patin.",anim:"stab"},{id:"calage",g:4,s:!0,n:"Calage",d:"Le calage est une plaque large sous le patin. Il r\xE9partit la force sur une plus grande surface de sol.",r:"Calculez la surface du calage selon la force du patin et la capacit\xE9 du sol."},{id:"poste",g:5,s:!0,n:"Poste de commande",d:"Le poste de commande, sur le c\xF4t\xE9 du camion, porte les leviers de la grue et des stabilisateurs.",r:"Choisissez un poste d'o\xF9 vous voyez la charge, avec un chemin de fuite libre."},{id:"leviers",g:5,s:!0,n:"Leviers de commande",d:"Chaque levier commande un mouvement : rotation, fl\xE8che principale, fl\xE8che secondaire, rallonges, treuil. Une \xE9tiquette indique le sens.",r:"Lisez l'\xE9tiquette avant de bouger un levier. Rel\xE2ch\xE9, le levier revient au neutre et le mouvement s'arr\xEAte."},{id:"urgence",g:5,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge arr\xEAte tous les mouvements de la grue.",r:"Faites l'essai chaque jour. En cas de doute, appuyez."},{id:"limiteur",g:5,s:!0,n:"Limiteur de moment de charge",d:"Le limiteur mesure la force dans la grue. Pr\xE8s de la capacit\xE9 maximale, il bloque les mouvements qui augmentent la surcharge.",r:"Ne contournez jamais le limiteur. T\xE9moin rouge : faites seulement les mouvements qui r\xE9duisent la charge."},{id:"temoins",g:5,s:!0,n:"T\xE9moins lumineux",d:"Les t\xE9moins vert, jaune et rouge montrent la charge par rapport \xE0 la capacit\xE9.",r:"T\xE9moin jaune : ralentissez et v\xE9rifiez la port\xE9e. T\xE9moin rouge : arr\xEAtez d'augmenter la charge."},{id:"tableau",g:5,s:!0,n:"Tableau de charge",d:"Le tableau de charge donne la capacit\xE9 de la grue pour chaque port\xE9e.",r:"Le tableau doit \xEAtre en place et lisible. Lisez la capacit\xE9 \xE0 la port\xE9e r\xE9elle."},{id:"reservoir",g:5,s:!1,n:"R\xE9servoir hydraulique",d:"Le r\xE9servoir contient l'huile de la grue. Une pompe entra\xEEn\xE9e par le moteur du camion envoie l'huile aux v\xE9rins.",r:"V\xE9rifiez le niveau d'huile chaque jour, grue rang\xE9e."}],Es=[{s:"theory",q:"Que doit faire l'employeur avant de vous confier le camion-grue ?",a:["Vous informer des risques, vous former et vous superviser","Vous remettre les cl\xE9s","Vous faire signer un formulaire seulement","Rien si vous avez un permis de conduire"],c:0,e:"LSST, art. 51, par. 9 : informer, former, entra\xEEner et superviser le travailleur."},{s:"theory",q:"Quels sont les 3 devoirs de la diligence raisonnable ?",a:["Pr\xE9voyance, efficacit\xE9, autorit\xE9","Vitesse, prudence, politesse","Inspection, conduite, livraison","Pr\xE9vention, r\xE9paration, assurance"],c:0,e:"Pr\xE9voir les dangers, v\xE9rifier que les r\xE8gles sont appliqu\xE9es, intervenir quand elles ne le sont pas."},{s:"theory",q:"Encourager les employ\xE9s \xE0 \xEAtre prudents suffit-il au devoir d'efficacit\xE9 ?",a:["Non : il faut des directives claires, des m\xE9thodes \xE9crites et une v\xE9rification","Oui, si on le r\xE9p\xE8te souvent","Oui, avec une affiche","Non, il faut seulement un superviseur"],c:0,e:"Le devoir d'efficacit\xE9 exige un syst\xE8me : directives, m\xE9thodes, communication, formation, supervision et \xE9valuation."},{s:"theory",q:"Quand pouvez-vous exercer le droit de refus ?",a:["Si vous avez des motifs raisonnables de croire qu'un travail vous expose, ou expose une autre personne, \xE0 un danger","Si la t\xE2che est d\xE9sagr\xE9able","Si vous n'\xEAtes pas d'accord avec votre salaire","Seulement avec l'accord du syndicat"],c:0,e:"LSST, art. 12. Avisez tout de suite votre sup\xE9rieur imm\xE9diat (art. 15)."},{s:"theory",q:"Selon la LSST, que doit faire le travailleur ?",a:["Prot\xE9ger sa sant\xE9 et ne pas mettre en danger les autres personnes","R\xE9parer lui-m\xEAme la grue","Travailler seul pour \xE9viter les erreurs","Seulement respecter les heures pr\xE9vues"],c:0,e:"LSST, art. 49 : programme de pr\xE9vention, protection de soi et des autres, participation \xE0 l'\xE9limination des risques."},{s:"theory",q:"Quelle norme CSA porte sur les grues articul\xE9es ?",a:["CSA Z150.3","CSA B167","CSA Z94.1","CSA W59"],c:0,e:"CSA Z150.3 : code de s\xE9curit\xE9 des grues articul\xE9es. La norme B167 vise les ponts roulants."},{s:"safety",q:"Quelle est la distance d'approche minimale d'une ligne de moins de 125 000 V ?",a:["3 m","1 m","5 m","50 cm"],c:0,e:"CSTC, art. 5.2.1 : 3 m sous 125 000 V, 5 m jusqu'\xE0 250 000 V, 8 m jusqu'\xE0 550 000 V, 12 m au-del\xE0."},{s:"safety",q:"La grue est \xE0 10 m d'une ligne, mais la fl\xE8che d\xE9ploy\xE9e peut l'atteindre. Est-ce s\xE9curitaire ?",a:["Non : la fl\xE8che ne doit pas pouvoir atteindre la distance d'approche","Oui : le camion est \xE0 10 m","Oui, si l'op\xE9rateur est prudent","Oui, si la ligne semble isol\xE9e"],c:0,e:"C'est la port\xE9e de la fl\xE8che qui compte. D\xE9placez le camion ou r\xE9glez le limiteur de port\xE9e."},{s:"safety",q:"Dans quel ordre sortent les stabilisateurs ?",a:["D'abord \xE0 l'horizontale, puis les v\xE9rins descendent au sol","D'abord les v\xE9rins, puis les bras","Les deux en m\xEAme temps, vite","Un seul c\xF4t\xE9 suffit"],c:0,e:"Les bras sortent, puis les v\xE9rins descendent sur les patins et le calage."},{s:"safety",q:"Pourquoi placer un calage sous chaque patin ?",a:["Pour r\xE9partir la force sur une plus grande surface de sol","Pour prot\xE9ger la peinture","Pour lever le camion plus haut","Pour r\xE9duire le bruit"],c:0,e:"Surface n\xE9cessaire = force \xF7 capacit\xE9 du sol. Plus de surface, moins de pression."},{s:"safety",q:"Une force de 60 kN sur un sol de 20 N/cm\xB2. Quelle surface de calage faut-il ?",a:["3 000 cm\xB2, environ 55 cm \xD7 55 cm","300 cm\xB2","30 cm\xB2","Aucune sur l'asphalte"],c:0,e:"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2."},{s:"safety",q:"Le t\xE9moin rouge du limiteur s'allume. Que pouvez-vous faire ?",a:["Seulement les mouvements qui r\xE9duisent la charge","Continuer lentement","Contourner le limiteur","Sortir les rallonges"],c:0,e:"Rentrez les rallonges, relevez la fl\xE8che ou descendez la charge."},{s:"safety",q:"Le tableau donne 2 700 kg \xE0 8 m et 2 350 kg \xE0 9 m. La port\xE9e est de 8,5 m. Quelle capacit\xE9 utilisez-vous ?",a:["2 350 kg","2 525 kg","2 700 kg","3 000 kg"],c:0,e:"Prenez la capacit\xE9 de la port\xE9e plus grande. Ne faites pas de moyenne."},{s:"safety",q:"Que se passe-t-il quand la port\xE9e augmente ?",a:["La capacit\xE9 de la grue diminue","La capacit\xE9 augmente","Rien ne change","La grue devient plus stable"],c:0,e:"Comme un poids tenu bras tendu : plus la charge est loin, plus elle p\xE8se sur la grue."},{s:"safety",q:"Comment chercher une fuite hydraulique ?",a:["Avec un carton, jamais avec la main","Avec la main gant\xE9e","Avec un doigt mouill\xE9","En serrant le boyau"],c:0,e:"Un jet tr\xE8s fin peut percer la peau, m\xEAme \xE0 travers un gant."},{s:"safety",q:"Comment monter sur le plateau ?",a:["Par le marchepied, avec 3 points d'appui","Par la roue arri\xE8re","En sautant","Par le stabilisateur"],c:0,e:"Utilisez les marchepieds et les poign\xE9es pr\xE9vus. Gardez 3 points d'appui."},{s:"safety",q:"Un travailleur reste sur le plateau pendant que vous d\xE9chargez. Que faites-vous ?",a:["J'arr\xEAte et je le fais descendre hors de la zone","Je l\xE8ve plus haut au-dessus de lui","Je klaxonne et je continue","Je l\xE8ve plus lentement"],c:0,e:"Personne sous la charge. Une charge peut tomber des fourches ou des \xE9lingues."},{s:"safety",q:"Avant de lever la charge au complet, que faites-vous ?",a:["Je la l\xE8ve de quelques centim\xE8tres et je v\xE9rifie l'\xE9quilibre et l'attache","Je la l\xE8ve \xE0 hauteur des yeux","Je fais une rotation rapide","Je sors les rallonges"],c:0,e:"La norme CSA Z150.3 demande de v\xE9rifier l'\xE9quilibre et l'attache avant de lever plus haut."},{s:"safety",q:"Qui fait l'inspection annuelle de la grue ?",a:["Une personne qualifi\xE9e, \xE0 la demande du propri\xE9taire","Le conducteur, seul","Le client","Personne si la grue est neuve"],c:0,e:"CSA Z150.3 : inspection compl\xE8te, \xE9crite et conserv\xE9e, faite par une personne qualifi\xE9e."},{s:"safety",q:"Pendant l'inspection quotidienne, le linguet du crochet est cass\xE9. Que faites-vous ?",a:["Je n'utilise pas le crochet et j'avise mon superviseur","Je l'attache avec du fil","Je l'utilise pour les charges l\xE9g\xE8res","Je continue sans rien dire"],c:0,e:"Une d\xE9fectuosit\xE9 retire l'\xE9quipement du service jusqu'\xE0 la r\xE9paration."},{s:"signals",q:"Qui peut donner le signal d'arr\xEAt d'urgence ?",a:["Toute personne","Seulement le signaleur d\xE9sign\xE9","Seulement le superviseur","Seulement le client"],c:0,e:"Un seul signaleur donne les mouvements. Toute personne peut demander l'arr\xEAt d'urgence."},{s:"signals",q:"Le signal n'est pas clair. Que fait l'op\xE9rateur ?",a:["Il arr\xEAte et attend un signal clair","Il devine le mouvement","Il continue le mouvement en cours","Il fait le mouvement inverse"],c:0,e:"Un mouvement impr\xE9vu peut frapper le signaleur ou une autre personne."},{s:"signals",q:"Pendant un guidage par radio, l'op\xE9rateur n'entend plus le signaleur. Que fait-il ?",a:["Il arr\xEAte tous les mouvements","Il termine le mouvement","Il l\xE8ve la charge plus haut","Il klaxonne et continue"],c:0,e:"Sans communication, aucun mouvement."}],Ul="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",pa=[{r:"Inspectez la grue chaque jour et remplissez la fiche",art:{th:"Inspection quotidienne"}},{r:"Connaissez le poids et la port\xE9e avant de lever",art:{th:"Planifier le levage"}},{r:"Respectez le tableau de charge \xE0 la port\xE9e r\xE9elle",art:{th:"Tableau de charge"}},{r:"Sortez les stabilisateurs au complet, avec un calage",art:{th:"Stabilisateurs"}},{r:"Restez hors de la distance d\u2019approche des lignes \xE9lectriques",art:{th:"Lignes \xE9lectriques"}},{r:"Personne sous la charge, personne sur le plateau",art:{th:"Personne sous la charge"}},{r:"Ne d\xE9placez jamais la charge vers vous",art:{th:"Position de l'op\xE9rateur"}},{r:"Ne contournez jamais le limiteur",art:{th:"Limiteur de moment de charge"}},{r:"Un seul signaleur ; arr\xEAtez si le signal n\u2019est pas clair",art:{sig:"arret"}},{r:"Bloquez chaque pi\xE8ce avant de retirer le gr\xE9age",art:{th:"Cargaison et arrimage"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),Vh=[{s:"Je connais mes obligations, celles de l\u2019employeur et le droit de refus.",tab:"theory"},{s:"Je relie chaque accident \xE9tudi\xE9 \xE0 sa mesure de pr\xE9vention.",tab:"accidents"},{s:"Je lis un tableau de charge et je calcule un calage.",tab:"safety"},{s:"Je connais les distances d\u2019approche des lignes \xE9lectriques.",tab:"safety"},{s:"Je nomme les pi\xE8ces essentielles du camion-grue et leur r\xF4le.",tab:"discover"},{s:"Je fais et je reconnais les signaux \xE0 bras normalis\xE9s.",tab:"signals"}],Hh=[{t:"Pratique supervis\xE9e",d:"Sur le camion-grue, avec votre formateur : inspection, installation, levages \xE0 vide, puis avec charge."},{t:"\xC9valuation",d:"Le formateur \xE9value l'inspection, l'installation, les man\u0153uvres et la communication."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les grues de son milieu de travail."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur, une nouvelle grue ou un nouvel accessoire."}],Nl=[["La s\xE9curit\xE9 d\u2019abord","Respectez les proc\xE9dures et les consignes. En cas de doute, arr\xEAtez."],["Inspection r\xE9guli\xE8re","Inspectez avant chaque utilisation. Remplissez la fiche avec des commentaires pr\xE9cis."],["Distance des lignes","La grue ne doit jamais pouvoir atteindre la distance d'approche d'une ligne \xE9lectrique."],["Formation et qualification","Op\xE9rateurs et signaleurs sont form\xE9s et autoris\xE9s pour leur t\xE2che."],["Communication","Un signaleur, des signaux normalis\xE9s, une radio claire."],["Urgence","Connaissez l'arr\xEAt d'urgence et le plan d'urgence du chantier."],["Utilisation correcte","Suivez le manuel du fabricant. R\xE9glez les limiteurs pour chaque t\xE2che."],["Documentation","\xC9crivez les inspections et les d\xE9fectuosit\xE9s. Informez votre superviseur."]],$h=[{id:"blocs",n:"Palette de blocs",kg:900,size:[1.1,.9,1.1],at:[1.4,5.2],kind:"blocs"},{id:"madriers",n:"Paquet de madriers",kg:1400,size:[3,.55,.9],at:[-3.2,5.6],kind:"bois"},{id:"poutre",n:"Poutre d\u2019acier",kg:2400,size:[4,.35,.35],at:[-4.4,-4.6],kind:"acier"},{id:"beton",n:"Bloc de b\xE9ton",kg:3e3,size:[1.2,1,1.2],at:[3.6,8.2],kind:"beton"}],It={start:"Sortez d\u2019abord les stabilisateurs. Aucun mouvement de grue sans stabilisateurs.",stabFirst:"Sortez d\u2019abord les stabilisateurs : sans eux, le camion peut se renverser.",stabOut:"Les bras sortent, puis les v\xE9rins descendent sur le calage. Vous pouvez maintenant utiliser la grue.",stowFirst:"Rangez la grue avant de rentrer les stabilisateurs. Utilisez le bouton Ranger la grue.",loadFirst:"D\xE9posez et d\xE9crochez la charge avant de ranger la grue.",stabIn:"Les v\xE9rins remontent, puis les bras rentrent. Le camion peut rouler.",stowing:"La grue revient en position de transport.",overload:"Surcharge : le limiteur bloque ce mouvement. R\xE9duisez la port\xE9e ou descendez la charge.",side:"C\xE2ble inclin\xE9 : placez la t\xEAte de fl\xE8che \xE0 la verticale de la charge avant de lever.",ground:"Mouvement bloqu\xE9 : la fl\xE8che ou la charge touche un obstacle.",hookFar:"Le crochet est trop loin. Placez le crochet juste au-dessus de la charge, puis descendez-le.",hooked:"Charge accroch\xE9e. Levez lentement et v\xE9rifiez le t\xE9moin du limiteur.",released:"Charge d\xE9croch\xE9e.",notDown:"D\xE9posez la charge au sol avant de la d\xE9crocher.",stop:"Arr\xEAt : tous les mouvements sont arr\xEAt\xE9s."};var $e=i=>document.querySelector(i),Ln=i=>[...document.querySelectorAll(i)],jn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ki=i=>jn(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Ts=(i,e,t)=>Math.max(e,Math.min(t,i)),zl=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Gh=["Le camion-grue de la formation est un **camion porteur \xE0 plateau**. Une **grue \xE0 fl\xE8che articul\xE9e** est fix\xE9e derri\xE8re la cabine.","La grue fait **5 mouvements** : la rotation, la fl\xE8che principale, la fl\xE8che secondaire, les rallonges et le treuil. Les **stabilisateurs** sortent avant tout levage.","L'op\xE9rateur commande la grue avec les **leviers** du poste de commande, sur le c\xF4t\xE9 du camion. Le **limiteur de moment de charge** surveille la capacit\xE9.","Utilisez les boutons de mouvement sous la vue : stabilisateurs, rotation, fl\xE8ches, rallonges et crochet. Le bouton Transport range la grue."],kl=i=>`${i.n}. ${i.d} ${i.r}`,ma=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:.7,pitch:.35,dist:18,target:new R(0,2.5,0)},this.cam={yaw:.7,pitch:.35,dist:18,target:new R(0,2.5,0)},this.buildAnim(),this.buildList(),this.bindPointer(),$e("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),$e("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),Ln("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)}))}buildList(){let e=nt.filter(s=>s.s).length;this.ref=new Map;let t=0;nr.forEach((s,r)=>nt.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${jn(Ni("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le camion-grue.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${nt.length}</small></button></div>`;nr.forEach((s,r)=>{let a=nt.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${jn(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${jn(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),$e("#xp-list").innerHTML=n,$e("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),$e("#xp-list").classList.toggle("only-key",e==="key"),Ln(".xp-filter [data-filter]").forEach(n=>{let s=n.dataset.filter===e;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return nr.forEach((t,n)=>nt.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=nt.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;$e("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${nt.length} en tout`,$e("#xp-bar").style.width=`${t/e.length*100}%`,Ln(".xp-sec").forEach(r=>{let a=nt.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);$e("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return nt.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.showScreen(null),$e("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,nt.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),$e("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),$e("#xp-label").style.display="none",t.truck.highlight(null),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.userZoom=!1,this.app.truck.highlight(null),Object.assign(this.orbit,{yaw:.75,pitch:.3,dist:19}),this.orbit.target.set(-.5,2.6,0),$e("#xp-label").style.display="none",Ln(".xp-detail").forEach(e=>e.remove()),Ln(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.viewMode="iso",this.syncViewBtns(),this.fillSheet())}select(e){this.hideLabel=!1,this.userZoom=!1;let t=nt.length;this.idx=(e+t)%t;let n=nt[this.idx],s=this.app.truck;n.anim&&!document.body.classList.contains("xp-quiz")&&this.anim(n.anim,!0),s.highlight(n.id);let r=s.partSize(n.id);this.orbit.target.copy(s.partCenter(n.id)),this.orbit.dist=Ts(r*1.5,2.2,30),n.id==="camion"&&(this.orbit.target.set(-.5,2.6,0),this.orbit.dist=19),["poste","leviers","urgence","limiteur","temoins","tableau"].includes(n.id)&&(this.orbit.yaw=Math.PI,this.orbit.pitch=.15,this.orbit.dist=Math.max(this.orbit.dist,2.6)),$e("#xp-label").textContent=n.n,Ln(".xp-detail").forEach(o=>o.remove()),Ln(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let a=$e(".xp-item.active");if(this.catalog()){this.syncProgress(),this.viewMode=r<2.2?"proche":this.viewMode&&this.viewMode!=="proche"?this.viewMode:"iso",this.applyView(),this.fillSheet(),a&&requestAnimationFrame(()=>a.scrollIntoView({block:"nearest"}));return}if(a){let o=document.createElement("div");o.className="xp-detail",o.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${ki(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${ki(n.r)}</p></div>`,a.after(o),requestAnimationFrame(()=>{a.scrollIntoView({block:"nearest"}),o.scrollIntoView({block:"nearest"})})}this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(kl(nt[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=$e(`.xp-item[data-part="${nt.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz($e("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.userZoom=!1,this.applyView()}applyView(){let e={iso:[.75,.3],avant:[Math.PI/2,.12],arriere:[-Math.PI/2,.15],gauche:[Math.PI,.12],droite:[0,.12],dessus:[-Math.PI/2,1.35]};if(this.viewMode!=="proche"){let[t,n]=e[this.viewMode]||e.iso;this.orbit.yaw=t,this.orbit.pitch=n,this.idx<0||nt[this.idx].id==="camion"?(this.orbit.dist=19,this.orbit.target.set(-.5,2.6,0)):this.orbit.dist=Math.max(this.orbit.dist,9)}else this.idx>=0&&(this.orbit.pitch=.2,this.orbit.dist=Ts(this.app.truck.partSize(nt[this.idx].id)*1.6,1.8,6));this.syncViewBtns()}syncViewBtns(){Ln("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e)return;let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+s,l=Ts(t*.19,290,380),c=o+l+s,h=t-c-s,u=Math.round(h*.6),d=h-u-s,p=Math.round((n-3*s)*.74),g=(m,f,E,S,y)=>Object.assign($e(m).style,{left:`${f}px`,top:`${E}px`,width:`${S}px`,height:`${y}px`});g("#xp-right",o,s,l,n-2*s),g("#xp-sheet",c,s,d,p),g("#xp-view",c+d+s,s,u,p),g("#xp-foot",c,2*s+p,h,n-3*s-p);let v={l:c+d+s,t:s,w:u,h:p};Object.assign($e("#xp-anim").style,{left:`${v.l+8}px`,top:`${v.t+v.h-$e("#xp-anim").offsetHeight-8}px`,width:`${v.w-16}px`})}fillSheet(){let e=$e("#xp-sheet"),t=$e("#xp-foot"),n=nt[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${jn($e("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le camion-grue</h2>${Gh.slice(0,2).map(r=>`<p>${ki(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Gh.slice(2).map(r=>`<p>${ki(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le camion-grue.</p></div>${s}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${jn(nr[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${jn(n.n)}</h2><h4>Fonction</h4><p>${ki(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${ki(n.r)}</p></div>${s}</div>`}buildAnim(){let e=document.createElement("div");e.id="xp-anim",e.className="xp-anim",e.setAttribute("role","group"),e.setAttribute("aria-label","Mouvements du camion-grue"),e.innerHTML=`<div class="xa-btns">${[["stab","Stabilisateurs"],["rotation","Rotation"],["fleches","Fl\xE8ches"],["rallonges","Rallonges"],["crochet","Crochet"],["transport","Transport"]].map(([t,n])=>`<button data-anim="${t}">${n}</button>`).join("")}</div>
      <div class="xa-read"><span>Port\xE9e <b id="xa-reach">\u2013</b></span><span>Capacit\xE9 <b id="xa-cap">\u2013</b></span><span class="xa-lim" id="xa-lim"></span></div><div class="xa-msg" id="xa-msg"></div>`,document.getElementById("explore").appendChild(e),e.addEventListener("click",t=>{let n=t.target.closest("[data-anim]");n&&(t.stopPropagation(),this.anim(n.dataset.anim))})}anim(e,t=!1){let n=this.app.truck,s=n.target,r=l=>{$e("#xa-msg").textContent=l},a=s.stabH>.99&&s.stabV>.99;if(e==="transport"){n.setTarget({...wt}),r("La grue revient en position de transport. Les stabilisateurs rentrent en dernier.");return}if(e==="stab"){if(a&&!t){if(Math.abs(s.a1-wt.a1)>.01||Math.abs(s.a2-wt.a2)>.01){r("Rangez la grue avant de rentrer les stabilisateurs.");return}n.setTarget({stabH:0,stabV:0}),r("Les v\xE9rins remontent, puis les bras rentrent.")}else n.setTarget({stabH:1,stabV:1}),r("Les bras sortent \xE0 l\u2019horizontale, puis les v\xE9rins descendent sur le calage.");return}a||(n.setTarget({stabH:1,stabV:1}),r("Les stabilisateurs sortent d\u2019abord : aucun mouvement de grue sans stabilisateurs."));let o=()=>{Math.abs(s.a2-wt.a2)<.01&&n.setTarget({a1:Ft.a1,a2:Ft.a2})};if(e==="rotation"&&(o(),n.setTarget({slew:!t&&Math.abs(s.slew-Ft.slew)<.01?-Ft.slew:Ft.slew}),a&&r("La colonne tourne sur la couronne d\u2019orientation.")),e==="fleches"){let l=!t&&Math.abs(s.a2-wt.a2)>.01&&Math.abs(s.a1-.25)>.01;n.setTarget(l?{a1:.25,a2:-.05}:{a1:Ft.a1,a2:Ft.a2}),a&&r(l?"Fl\xE8ches basses : la port\xE9e augmente, la capacit\xE9 diminue.":"La fl\xE8che principale monte, la fl\xE8che secondaire se d\xE9plie.")}e==="rallonges"&&(o(),n.setTarget({ext:!t&&s.ext>.9?0:1}),a&&r("Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9.")),e==="crochet"&&(o(),n.setTarget({drop:!t&&s.drop>3?1:4.5}),a&&r("Le treuil d\xE9roule le c\xE2ble : le moufle descend."))}syncAnim(){let e=this.app.truck,t=e.state,n=Math.abs(t.a2-wt.a2)<.05,s=e.reach(),r=Ss(s),a=c=>c.toFixed(1).replace(".",",");$e("#xa-reach").textContent=n?"\u2013":`${a(s)} m`,$e("#xa-cap").textContent=n?"\u2013":`${r.toLocaleString("fr-CA")} kg`;let o=n||!r?0:1800/r;e.limit=n?"off":o>=1?"rouge":o>=.9?"jaune":"vert";let l=$e("#xa-lim");l.className=`xa-lim ${e.limit}`,l.textContent=n?"Grue rang\xE9e":`Charge 1 800 kg : ${Math.round(o*100)} %`}centerInFrame(e,t,n){let s=$e("#xp-view");if(!s)return;let r=s.getBoundingClientRect();if(r.height<40)return;let a=s.querySelector(".xv-views"),o=$e("#xp-anim"),l=s.querySelector(".xv-hint"),c=a?a.getBoundingClientRect().bottom-r.top+6:0,h=r.bottom;for(let F of[o,l])if(F&&F.offsetParent!==null){let z=F.getBoundingClientRect();z.height&&z.top>r.top+r.height*.4&&(h=Math.min(h,z.top))}let u=r.bottom-h+4,d=1-2*c/r.height,p=-1+2*u/r.height;if(d-p<.3)return;let g=this.idx<0?"camion":nt[this.idx].id,v=this.app.truck.partBox(g);if(v.isEmpty())return;let m=new R,f=9,E=-9,S=9,y=-9;for(let F=0;F<8;F++){if(m.set(F&1?v.max.x:v.min.x,F&2?v.max.y:v.min.y,F&4?v.max.z:v.min.z).project(e),m.z>1)return;f=Math.min(f,m.x),E=Math.max(E,m.x),S=Math.min(S,m.y),y=Math.max(y,m.y)}let N=(f+E)/2,A=(S+y)/2-(p+d)/2,C=Math.tan(Th.degToRad(e.fov)/2),D=new R().setFromMatrixColumn(e.matrixWorld,0),M=new R().setFromMatrixColumn(e.matrixWorld,1),_=Math.min(1,n*1.5);if(this.frameAdj.addScaledVector(D,N*t*C*e.aspect*_).addScaledVector(M,A*t*C*_),this.frameAdj.length()>6&&this.frameAdj.setLength(6),this.userZoom)return;let T=Math.max((E-f)/2,(y-S)/(d-p))/.8;Number.isFinite(T)&&T>.05&&(this.fitScale=Ts((this.fitScale||1)*(1+(T-1)*_*.6),.25,3))}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=zl(nt.filter(n=>n.s&&n.id!=="camion")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),$e("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,$e("#xq-again").onclick=()=>this.startQuiz(),$e("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(nt.indexOf(t)),$e("#xp-label").style.display="none",this.hideLabel=!0;let n=zl([t,...zl(nt.filter(s=>s!==t&&s.id!=="camion")).slice(0,3)]);$e("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${nt.indexOf(s)}">${jn(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,Ln("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===nt.indexOf(t);r&&e.good++,Ln("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===nt.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),$e("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,$e("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${jn(t.n)}.</b>`} ${ki(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,$e("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}bindPointer(){let e=this.app.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{this.app.mode==="explore"&&(t={x:n.clientX,y:n.clientY,moved:0})}),window.addEventListener("pointermove",n=>{if(!t||this.app.mode!=="explore")return;let s=n.clientX-t.x,r=n.clientY-t.y;t.moved+=Math.abs(s)+Math.abs(r),t.x=n.clientX,t.y=n.clientY,this.orbit.yaw-=s*.006,this.orbit.pitch=Ts(this.orbit.pitch+r*.005,-.6,1.35)}),window.addEventListener("pointerup",n=>{t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(n),t=null}),e.addEventListener("wheel",n=>{this.app.mode==="explore"&&(this.userZoom=!0,this.orbit.dist=Ts(this.orbit.dist*(n.deltaY>0?1.1:.9),1.5,40))},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?$e("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new Oe((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new aa;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,d]of Object.entries(t.truck.parts))for(let p of d)a.push(p),o.set(p,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=nt.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!nt[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*4);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist+=(n.dist-t.dist)*s,t.target.lerp(n.target,s);let a=this.app.camera,o=document.body.classList.contains("xp-catalog");this.frameAdj||(this.frameAdj=new R),o||(this.frameAdj.set(0,0,0),this.fitScale=1);let l=t.target.clone().add(this.frameAdj),c=t.dist*(this.fitScale||1);if(a.position.set(l.x+Math.sin(t.yaw)*Math.cos(t.pitch)*c,Math.max(.3,l.y+Math.sin(t.pitch)*c),l.z+Math.cos(t.yaw)*Math.cos(t.pitch)*c),a.lookAt(l),o){let m=$e("#xp-view").getBoundingClientRect();m.height>40&&(a.aspect=m.width/m.height,a.updateProjectionMatrix()),a.updateMatrixWorld(),this.centerInFrame(a,c,this.snapFrame?1:Math.min(1,e*4)),this.snapFrame=!1}this.layoutCatalog(),this.syncAnim();let h=$e("#xp-label");if(this.idx<0||this.hideLabel){h.style.display="none";return}let u=nt[this.idx].id,d=this.app.truck.partBox(u);if(d.isEmpty())return;let p=d.getCenter(new R);a.updateMatrixWorld();let g=new R(p.x,d.max.y,p.z).project(a),v=document.body.classList.contains("xp-catalog")?$e("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};h.style.left=`${v.left+(g.x*.5+.5)*v.width}px`,h.style.top=`${v.top+(-g.y*.5+.5)*v.height}px`,h.style.display=g.z<1&&Math.abs(g.x)<.98&&Math.abs(g.y)<.98?"block":"none"}};var x0=/xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;function _0(i){return!i||/pupitre/i.test(i.id)?!1:i.mapping==="standard"||x0.test(i.id)}var Wh=new Map,Fi=(i,e)=>({pressed:!!i,value:e==null?i?1:0:e,touched:!!i});function y0(i){if(!i||i.mapping==="standard")return i;let e=r=>i.buttons[r]||Fi(!1),t=r=>i.axes[r]||0,n,s;if(i.axes.length>=6){let r=i.index+"|"+i.id,a=Wh.get(r)||{};Wh.set(r,a);let o=d=>{let p=t(d);return p!==0&&(a[d]=!0),a[d]?Math.min(1,Math.max(0,(p+1)/2)):0},l=o(2),c=o(5),h=t(6),u=t(7);n=[e(0),e(1),e(2),e(3),e(4),e(5),Fi(l>.1,l),Fi(c>.1,c),e(6),e(7),e(9),e(10),Fi(u<-.5||e(11).pressed),Fi(u>.5||e(12).pressed),Fi(h<-.5||e(13).pressed),Fi(h>.5||e(14).pressed),e(8)],s=[t(0),t(1),t(3),t(4)]}else n=Array.from({length:17},(r,a)=>e(a)),s=[t(0),t(1),t(2),t(3)];return{id:i.id,index:i.index,connected:i.connected,mapping:"standard",buttons:n,axes:s,original:i}}function qh(i){let e=[...navigator.getGamepads?navigator.getGamepads():[]].filter(n=>n&&n.connected&&n!==i&&!/pupitre/i.test(n.id)),t=e.find(n=>n.mapping==="standard")||e.find(n=>_0(n))||e[0];return t?y0(t):null}var Et=i=>document.querySelector(i),Xh=i=>[...document.querySelectorAll(i)],As=(i,e,t)=>Math.max(e,Math.min(t,i)),b0=(i,e=1)=>i.toFixed(e).replace(".",","),Fl=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,M0=9.81,Yh=.73,Zh=.66,Cs=[{k:"slew",n:"Rotation",pos:"\u25C0 Gauche",neg:"Droite \u25B6",keys:["ArrowLeft","ArrowRight"],kl:["\u2190","\u2192"],v:.35,min:-3,max:3,c:"rot",tip:"Rotation de la colonne. Gauche et droite : vues du poste de commande, quand vous regardez la charge."},{k:"a1",n:"Fl\xE8che principale",s:"Fl\xE8che 1",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["ArrowUp","ArrowDown"],kl:["\u2191","\u2193"],v:.2,min:-.2,max:1.3,c:"f1"},{k:"a2",n:"Fl\xE8che secondaire",s:"Fl\xE8che 2",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["r","f"],kl:["R","F"],v:.3,min:-2.75,max:.3,c:"f2"},{k:"ext",n:"Rallonges",pos:"Sortir",neg:"Rentrer",keys:["t","g"],kl:["T","G"],v:.1,min:0,max:1,c:"ral"},{k:"drop",n:"Treuil",pos:"\u25BC Descendre",neg:"\u25B2 Monter",keys:["h","y"],kl:["H","Y"],v:.7,min:.25,max:14,c:"tr",flip:!0}],ir=[["poste","Poste","1","Vue du poste de commande, c\xF4t\xE9 gauche du camion"],["dessus","Dessus","2","Vue de dessus, l'avant du camion en haut"],["orbite","Orbite","3","Vue libre : glissez pour tourner autour du camion"]],ga=class{constructor(e){this.app=e,this.on=!1,this.keys=new Set,this.hold={},this.vel={},this.cam="orbite",this.orbit={yaw:-.75,pitch:.42,dist:19,target:new R(-1,1.6,1.5)},this.look=new R(0,2,3),this.pad={prev:[]},this.buildLoads(),this.buildUI(),this.bindKeys(),this.bindPointer()}buildLoads(){let e=this.group=new gt;e.visible=!1,this.app.scene.add(e);let t=(a,o={})=>{var l,c;return new qt({color:a,roughness:(l=o.r)!=null?l:.8,metalness:(c=o.m)!=null?c:.05})},n=(a,o,l,c,h,u=0,d=0,p=0)=>{let g=new Ue(new _n(a,o,l),c);return g.position.set(u,d,p),g.castShadow=!0,g.receiveShadow=!0,h.add(g),g};this.loads=$h.map(a=>{let[o,l,c]=a.size,h=new gt;if(a.kind==="blocs"){n(o,.14,c,t(12160338),h,0,.07,0);for(let d=0;d<2;d++)for(let p=0;p<2;p++)n(o/2-.03,l-.16,c/2-.03,t(10331046,{r:.95}),h,(d-.5)*o/2,.14+(l-.14)/2,(p-.5)*c/2)}else if(a.kind==="bois"){for(let d=0;d<3;d++)for(let p=0;p<4;p++)n(o,l/3-.01,c/4-.01,t(d%2?13805930:13146970),h,0,(d+.5)*l/3,(p-1.5)*c/4);for(let d of[-o/3,o/3])n(.04,l+.01,c+.02,t(2841994),h,d,l/2,0)}else if(a.kind==="acier"){let d=t(6055536,{m:.6,r:.5});n(o,.04,c,d,h,0,.02,0),n(o,.04,c,d,h,0,l-.02,0),n(o,l-.08,.04,d,h,0,l/2,0)}else n(o,l,c,t(12039341,{r:.95}),h,0,l/2,0),n(.06,.25,.06,t(7173243,{m:.5}),h,0,l+.1,0);let u=new Ue(new Wt(1.5,.5),new xn({map:this.tagTex(`${a.kg.toLocaleString("fr-CA")} kg`),transparent:!0}));u.position.set(0,l+.6,0),h.add(u),u.userData.bill=!0,e.add(h);for(let d of[-1,1])n(.1,.08,Math.max(c,1)+.2,t(9071168),e,a.at[0]+d*o*.3,.04,a.at[1]);return{def:a,obj:h,tag:u,w:o,h:l,d:c,x:0,y:0,z:0}});let s=new qt({color:3112242,roughness:.7});this.slings=[0,1,2,3].map(()=>{let a=new Ue(new Ii(.018,.018,1,6),s);return a.visible=!1,e.add(a),a});let r=new Ue(new Wt(3.2,3.2),new xn({map:this.zoneTex(),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.set(-.6,.012,8.8),e.add(r)}tagTex(e){let t=document.createElement("canvas");t.width=256,t.height=86;let n=t.getContext("2d");n.fillStyle="#1e516d",n.fillRect(0,0,256,86),n.fillStyle="#fff",n.font="700 52px Barlow Condensed, Arial Narrow, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,128,46);let s=new Cn(t);return s.colorSpace=At,s}zoneTex(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.strokeStyle="#f2b705",t.lineWidth=14,t.strokeRect(10,10,236,236),t.fillStyle="#f2b705",t.font="700 44px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("D\xC9P\xD4T",128,140);let n=new Cn(e);return n.colorSpace=At,n}buildUI(){let e=document.createElement("div");e.id="free",e.className="hidden";let t=n=>`<div class="fr-grp fr-${n.c}" title="${n.tip||n.n}"><span class="fr-lab"><span class="fr-full">${n.n}</span><span class="fr-short">${n.s||n.n}</span></span>
      <button type="button" class="fr-hold" data-ax="${n.k}" data-dir="${n.flip?-1:1}">${n.flip?n.neg:n.pos}<kbd>${n.flip?n.kl[1]:n.kl[0]}</kbd></button>
      <button type="button" class="fr-hold" data-ax="${n.k}" data-dir="${n.flip?1:-1}">${n.flip?n.pos:n.neg}<kbd>${n.flip?n.kl[0]:n.kl[1]}</kbd></button></div>`;e.innerHTML=`
      <div class="fr-info panel">
        <h3>Grue libre</h3>
        <p class="fr-msg" id="fr-msg" role="status" aria-live="polite"></p>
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
        ${Cs.map(t).join("")}
        <div class="fr-grp fr-hk"><span class="fr-lab">Crochet</span>
          <button type="button" data-fr="hook" id="fr-hook">Accrocher<kbd>Espace</kbd></button>
          <button type="button" data-fr="stow" title="La grue revient seule en position de transport">Ranger la grue<kbd>P</kbd></button></div>
        <div class="fr-grp fr-ctl"><span class="fr-lab">Vue</span>
          <div class="fr-cams">${ir.map(([n,s,r,a])=>`<button type="button" data-cam="${n}" title="${a}">${s}<kbd>${r}</kbd></button>`).join("")}</div>
          <div class="fr-cams"><button type="button" class="fr-stop" data-fr="stop" title="Arr\xEAt : tous les mouvements s'arr\xEAtent">Arr\xEAt<kbd>\xC9chap</kbd></button><button type="button" data-fr="reset">Recommencer</button></div></div>
      </div>
      <div class="fr-rotate panel" role="status"><b>Tournez votre appareil \xE0 l'horizontale</b><span>\xC0 l'horizontale, le poste de commande est sous la vue du camion-grue.</span></div>
      <p class="fr-hint" id="fr-hint">Glissez pour tourner la vue \xB7 molette ou pincement pour zoomer</p>`,document.body.appendChild(e),e.addEventListener("click",n=>{let s=n.target.closest("[data-fr]");s&&this.action(s.dataset.fr);let r=n.target.closest("[data-cam]");r&&this.setCam(r.dataset.cam)}),e.querySelectorAll(".fr-hold").forEach(n=>{let s=n.dataset.ax,r=+n.dataset.dir,a=l=>{l.preventDefault();try{n.setPointerCapture(l.pointerId)}catch{}this.hold[s]=r,n.classList.add("on")},o=()=>{this.hold[s]===r&&(this.hold[s]=0),n.classList.remove("on")};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())})}bindKeys(){let e={};for(let t of Cs)e[t.keys[0]]=[t.k,1],e[t.keys[1]]=[t.k,-1];this.keymap=e,addEventListener("keydown",t=>{if(!this.on||t.target.closest&&t.target.closest("input, select, textarea"))return;let n=t.key.length===1?t.key.toLowerCase():t.key;if(e[n]){this.keys.add(n),t.preventDefault();return}t.repeat||(n==="s"?this.action(this.stabOutT()?"stab-in":"stab-out"):n===" "?(t.preventDefault(),this.action("hook")):n==="p"?this.action("stow"):n==="Escape"?this.action("stop"):n==="1"||n==="2"||n==="3"?this.setCam(ir[+n-1][0]):n==="c"&&this.nextCam())}),addEventListener("keyup",t=>{let n=t.key.length===1?t.key.toLowerCase():t.key;this.keys.delete(n)}),addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}bindPointer(){let e=this.app.renderer.domElement,t=new Map,n=0;e.addEventListener("pointerdown",r=>{this.on&&(t.set(r.pointerId,{x:r.clientX,y:r.clientY}),n=0)}),addEventListener("pointermove",r=>{if(!this.on||!t.has(r.pointerId))return;let a=t.get(r.pointerId),o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,t.size>=2){let[c,h]=[...t.values()],u=Math.hypot(c.x-h.x,c.y-h.y);n&&(this.orbit.dist=As(this.orbit.dist*n/u,6,45)),n=u;return}this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.yaw-=o*.006,this.orbit.pitch=As(this.orbit.pitch+l*.005,.05,1.4)});let s=r=>{t.delete(r.pointerId),n=0};addEventListener("pointerup",s),addEventListener("pointercancel",s),e.addEventListener("wheel",r=>{this.on&&(this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.dist=As(this.orbit.dist*(r.deltaY>0?1.1:.9),6,45))},{passive:!0})}start(){let e=this.app;this.on=!0,e.mode="free",e.showScreen(null),Et("#free").classList.remove("hidden"),document.body.classList.add("free-on"),this.group.visible=!0,this.started||this.reset(),this.app.truck.freeHook=!0,this.setCam(this.cam),this.layoutKey=null}exit(){this.on=!1,Et("#free").classList.add("hidden"),document.body.classList.remove("free-on"),this.group.visible=!1,this.keys.clear(),this.hold={};let e=this.app.truck;e.freeHook=!1,e.limit="off",e.leverTilt=null,this.load&&(this.load=null,this.syncSlings()),this.started=!1,e.setTarget({...Ft})}reset(){this.started=!0;let e=this.app.truck;Object.assign(e.state,wt),Object.assign(e.target,wt),e.update(0,0);for(let n of this.loads)n.x=n.def.at[0],n.z=n.def.at[1],n.y=0,n.obj.position.set(n.x,n.y,n.z);this.load=null,this.loadRest=!0,this.stowing=!1,this.vel={};let t=e.tipW.clone();this.hk={x:t.x,y:t.y-e.state.drop,z:t.z,vx:0,vz:0,rest:!1},this.syncSlings(),this.msg(It.start,!0)}msg(e,t=!1){if(e===this.lastMsg){this.msgT=4;return}this.lastMsg=e,this.msgT=4,Et("#fr-msg").textContent=e,Et("#fr-msg").classList.remove("flash"),Et("#fr-msg").offsetWidth,Et("#fr-msg").classList.add("flash"),t&&this.app.speakPage(e)}setCam(e,t=!1){this.cam=e,Xh("#free [data-cam]").forEach(n=>n.classList.toggle("on",n.dataset.cam===e)),Et("#fr-hint").style.visibility=e==="orbite"?"visible":"hidden",t||(this.snap=!0)}nextCam(){let e=ir.findIndex(([t])=>t===this.cam);this.setCam(ir[(e+1)%ir.length][0])}stabOutT(){let e=this.app.truck.target;return e.stabH>.99&&e.stabV>.99}stabReady(){let e=this.app.truck.state;return e.stabH>.99&&e.stabV>.99}stowed(e=this.app.truck.state){return Math.abs(e.slew-wt.slew)<.03&&Math.abs(e.a1-wt.a1)<.03&&Math.abs(e.a2-wt.a2)<.05&&e.ext<.02}tipOf(e){let t=this.app.truck.tipLocal(e),n=e.slew;return new R(Rn-t.x*Math.cos(n),tr+t.y-.12,t.x*Math.sin(n))}floorAt(e,t,n=null,s=!1){let r=0,a=Math.abs(t);if(e>-4.9&&e<.25&&a<1.22&&(r=1.38),s)return a<1.2&&e>1.5&&e<4.7?2.4:r;a<.55&&(e>-2.55&&e<-1.45||e>-3.95&&e<-2.85)&&(r=2.27),a<1.2&&e>1.5&&e<3.2&&(r=2.95),a<1.2&&e>=3.2&&e<4.7&&(r=1.9),a<.5&&e>.45&&e<1.45&&(r=Math.max(r,2.3));for(let o of this.loads)o!==n&&Math.abs(e-o.x)<o.w/2&&Math.abs(t-o.z)<o.d/2&&(r=Math.max(r,o.y+o.h));return r}floorUnder(e,t,n){let s=0;for(let[r,a]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]])s=Math.max(s,this.floorAt(t+r*(e.w/2-.05),n+a*(e.d/2-.05),e));return s}hookFloor(e,t){return this.floorAt(e,t)+Yh}evalState(e){let t=this.tipOf(e),n=Math.max(0,this.app.truck.reach(e)),s=0,r=0,a=0,o=this.load;if(o)if(this.loadRest){let u=t.y-e.drop,d=o.y+o.h+this.sling;r=Math.hypot(t.x-o.x,t.z-o.z),u>=d-.002&&(s=o.def.kg)}else{s=o.def.kg;let u=t.y-e.drop-this.sling-o.h,d=this.floorUnder(o,t.x,t.z);d>o.y+.05&&u<d&&(a=d-u)}let l=this.floorAt(t.x,t.z,null,!0)+.1;a+=Math.max(0,l-t.y);let c=Ss(n),h=s?c?s/c:9:0;return{tip:t,r:n,lifted:s,side:r,hit:a,pct:h,cap:c}}action(e){let t=this.app.truck;if(e==="stab-out"){if(this.stabOutT())return;t.setTarget({stabH:1,stabV:1}),this.msg(It.stabOut,!0);return}if(e==="stab-in"){if(!this.stabOutT())return;if(this.load){this.msg(It.loadFirst,!0);return}if(!this.stowed()){this.msg(It.stowFirst,!0);return}t.setTarget({stabH:0,stabV:0}),this.msg(It.stabIn,!0);return}if(e==="stow"){if(this.load){this.msg(It.loadFirst,!0);return}if(!this.stabReady()){this.msg(It.stabFirst,!0);return}this.stowing=!0,this.msg(It.stowing);return}if(e==="stop"){this.stopAll(),this.msg(It.stop);return}if(e==="reset"){this.reset();return}if(e==="hook"){if(this.load){if(!this.loadRest){this.msg(It.notDown,!0);return}this.load=null,this.syncSlings(),this.msg(It.released);return}let n=this.hk,s=n.y-Yh,r=null,a=1e9;for(let o of this.loads){let l=Math.hypot(n.x-o.x,n.z-o.z),c=s-(o.y+o.h);l<.7&&c>-.25&&c<.9&&l<a&&(r=o,a=l)}if(!r){this.msg(It.hookFar,!0);return}this.load=r,this.loadRest=!0,this.sling=Math.max(.6+Zh,n.y-(r.y+r.h)),this.syncSlings(),this.msg(`${r.def.n} : ${Fl(r.def.kg)}. ${It.hooked}`,!0)}}stopAll(){let e=this.app.truck;this.stowing=!1,this.vel={},this.hold={},this.keys.clear(),Xh("#free .fr-hold.on").forEach(t=>t.classList.remove("on"));for(let t of Cs)e.target[t.k]=e.state[t.k]}inputs(){let e={};for(let n of Cs){let s=this.hold[n.k]||0;this.keys.has(n.keys[0])&&(s+=1),this.keys.has(n.keys[1])&&(s-=1),e[n.k]=s}let t=typeof navigator!="undefined"&&navigator.getGamepads?qh():null;if(t){let n=c=>Math.abs(c)<.15?0:c,s=t.axes,r=c=>t.buttons[c]?t.buttons[c].value||(t.buttons[c].pressed?1:0):0;e.slew+=-n(s[0]||0),e.a1+=-n(s[1]||0),e.a2+=-n(s[3]||0),e.ext+=n(s[2]||0),e.drop+=n(r(7))-n(r(6));let a=this.pad.prev,o=t.buttons.map(c=>!!(c&&c.pressed)),l=c=>o[c]&&!a[c];l(0)&&this.action("hook"),l(1)&&this.action("stop"),l(2)&&this.action("stow"),l(3)&&this.action(this.stabOutT()?"stab-in":"stab-out"),l(8)&&this.nextCam(),this.pad.prev=o}for(let n of Object.keys(e))e[n]=As(e[n],-1,1);return e}update(e){if(!this.on)return;let t=this.app.truck,n=t.state,s=t.target,r=this.inputs();if(Cs.some(c=>r[c.k]!==0)&&this.stowing&&(this.stowing=!1),this.stowing)t.setTarget({slew:wt.slew,a1:wt.a1,a2:wt.a2,ext:0,drop:Math.min(n.drop,1.2)}),Math.abs(n.ext)<.005&&Math.abs(n.slew)<.005&&t.setTarget({drop:wt.drop}),this.stowed()&&Math.abs(n.drop-wt.drop)<.01&&(this.stowing=!1,this.msg("Grue rang\xE9e. Vous pouvez rentrer les stabilisateurs."));else{let c=null;for(let h of Cs){let u=r[h.k]*h.v,d=this.vel[h.k]||0,p=h.v*3*e,g=d+As(u-d,-p,p);if(Math.abs(g)<1e-5&&(g=0),this.vel[h.k]=g,!g){s[h.k]=n[h.k];continue}if(!this.stabReady()){this.vel[h.k]=0,c=c||"stab",s[h.k]=n[h.k];continue}let v=this.evalState(n),m={...n,[h.k]:As(n[h.k]+g*e,h.min,h.max)},f=this.evalState(m),E=null;if(f.hit>v.hit+1e-6?E="ground":f.pct>=1&&(f.pct>v.pct+1e-9||f.r>v.r+1e-5||f.lifted>v.lifted)?E="overload":f.lifted>v.lifted&&f.side>.5&&(E="side"),E==="overload"&&(this.tried={pct:f.pct,kg:f.lifted,t:1.5}),E){this.vel[h.k]=0,c=c||E,s[h.k]=n[h.k];continue}n[h.k]=m[h.k],s[h.k]=n[h.k]}c==="stab"?this.msg(It.stabFirst):c==="overload"?this.msg(It.overload):c==="side"?this.msg(It.side):c==="ground"&&this.msg(It.ground)}let o=c=>Math.sign(this.vel[c]||0),l=Math.abs(s.stabH-n.stabH)>.003||Math.abs(s.stabV-n.stabV)>.003?1:0;t.leverTilt=this.stowing?null:[o("slew"),o("a1"),-o("a2"),o("ext"),o("drop"),l],t.update(0,0),this.updateHook(e),this.updateCam(e),this.syncHud(),this.layout()}updateHook(e){let t=this.app.truck,n=t.state,s=t.tipW,r=this.hk,a=this.load;if(a&&this.loadRest||!a&&r.rest){let u=Math.max(wt.drop,s.y-r.y+.3);n.drop>u&&(n.drop=u,t.target.drop=u)}let o=n.drop+(a?this.sling+a.h*.5:.3),l=Math.max(1,Math.ceil(e/.004)),c=e/l,h=a&&!this.loadRest;for(let u=0;u<l;u++){if(a&&this.loadRest){let S=a.y+a.h+this.sling,y=s.y-n.drop;r.x=a.x,r.z=a.z,r.vx=0,r.vz=0,y>S+.001&&Math.hypot(s.x-a.x,s.z-a.z)<=.5&&(this.loadRest=!1),r.y=S;break}let d=M0/Math.max(.3,o),p=h?.35:.8;r.vx+=(-(r.x-s.x)*d-r.vx*p)*c,r.vz+=(-(r.z-s.z)*d-r.vz*p)*c;let g=r.x+r.vx*c,v=r.z+r.vz*c,m=Math.hypot(g-s.x,v-s.z),f=Math.max(.05,n.drop*.6);m>f&&(g=s.x+(g-s.x)*f/m,v=s.z+(v-s.z)*f/m,m=f);let E=s.y-Math.sqrt(Math.max(0,n.drop*n.drop-m*m));if(a){let S=E-this.sling-a.h,y=this.floorUnder(a,g,v);y>a.y+.05&&S<y&&y-S>.25&&(r.vx=0,r.vz=0,g=r.x,v=r.z);let N=this.floorUnder(a,g,v);if(E-this.sling-a.h<=N){a.x=g,a.z=v,a.y=N,this.loadRest=!0,r.x=g,r.z=v,r.y=a.y+a.h+this.sling,r.vx=0,r.vz=0;break}r.x=g,r.z=v,r.y=E,a.x=g,a.z=v,a.y=E-this.sling-a.h}else{let S=this.hookFloor(g,v);if(E<S){r.x=s.x,r.z=s.z,r.y=S,r.vx=0,r.vz=0,r.rest=!0;break}r.rest=!1,r.x=g,r.z=v,r.y=E}}t.placeHook(new R(r.x,r.y,r.z));for(let u of this.loads)u.obj.position.set(u.x,u.y,u.z);a&&h!==!this.loadRest&&this.msg(this.loadRest?"Charge pos\xE9e.":"La charge d\xE9colle. Gardez-la basse et loin des personnes."),this.syncSlings()}syncSlings(){let e=this.load;this.slings.forEach((t,n)=>{if(t.visible=!!e,!e)return;let s=new R(this.hk.x,this.hk.y-Zh,this.hk.z),r=new R(e.x+(n&1?1:-1)*e.w*.4,e.y+e.h,e.z+(n&2?1:-1)*e.d*.4);this.app.truck.setBetween(t,s,r)})}updateCam(e){let t=this.app.camera,n=this.snap?1:Math.min(1,e*4);this.snap=!1;let s=this.load?new R(this.load.x,this.load.y+this.load.h/2,this.load.z):new R(this.hk.x,this.hk.y-.4,this.hk.z),r,a;if(this.cam==="poste")r=new R(Rn-.9,2.7,-3.6),a=s.clone(),a.z<-.5&&(a.z=-.5),Math.hypot(a.x-r.x,a.z-r.z)<2&&a.set(Rn-2,1.2,2);else if(this.cam==="dessus")r=new R(-1.8,27,1.2),a=new R(-1.2,0,1.2);else{let o=this.orbit,l=o.target;r=new R(l.x+Math.sin(o.yaw)*Math.cos(o.pitch)*o.dist,l.y+Math.sin(o.pitch)*o.dist,l.z+Math.cos(o.yaw)*Math.cos(o.pitch)*o.dist),a=l.clone()}this.camPos||(this.camPos=r.clone(),this.look.copy(a)),this.camPos.lerp(r,n),this.look.lerp(a,this.cam==="poste"?Math.min(1,e*3):n),n===1&&this.look.copy(a),t.position.copy(this.camPos),t.lookAt(this.look);for(let o of this.loads)o.tag.quaternion.copy(t.quaternion)}syncHud(){let e=this.app.truck,t=e.state,n=this.evalState(t),s=this.stowed(),r=this.tried;r&&r.t>0&&(r.t-=1/60,r.pct>n.pct&&(n.pct=r.pct,n.lifted=r.kg));let a=s?"off":n.pct>=1?"rouge":n.pct>=.9?"jaune":"vert";e.limit=a,Et("#fr-reach").textContent=s?"\u2013":`${b0(n.r)} m`,Et("#fr-cap").textContent=s?"\u2013":n.cap?Fl(n.cap):"hors tableau",Et("#fr-load").textContent=this.load?`${Fl(n.lifted)}${n.lifted?"":" (pos\xE9e)"}`:"0 kg";let o=Math.round(n.pct*100);Et("#fr-pct").textContent=s?"Grue rang\xE9e":`${o} % de la capacit\xE9${n.pct>=1?" : bloqu\xE9":""}`,Et("#fr-bar").style.width=`${Math.min(100,n.pct*100)}%`,Et("#fr-bar").className=a,Et("#fr-lamp").className=`fr-lamp ${a}`;let l=t.stabH,c=t.stabV;Et("#fr-stab").textContent=l>.99&&c>.99?"Sortis, au sol":l<.01?"Rentr\xE9s":"En mouvement",Et("#fr-stab").className=l>.99&&c>.99?"ok":"no",Et("#fr-hook").innerHTML=`${this.load?"D\xE9crocher":"Accrocher"}<kbd>Espace</kbd>`;let h=this.stabOutT();Et('#free [data-fr="stab-out"]').classList.toggle("on",h),Et("#free .fr-pad").classList.toggle("locked",!this.stabReady())}viewRect(){let e=Et("#side-nav").getBoundingClientRect(),t=e.height<innerHeight*.5?Math.max(0,e.bottom):0,n=t?0:Math.max(0,e.right);return{left:n,top:t,width:innerWidth-n,height:innerHeight-t}}layout(){let e=this.viewRect(),t=`${e.left}|${e.top}|${innerWidth}|${innerHeight}`;if(t===this.layoutKey)return;this.layoutKey=t;let n=Et("#free");n.style.left=`${e.left}px`,n.style.top=`${e.top}px`}};var va=7,S0=40,Ol=.32,Jh=30,w0=Math.PI/180,E0=i=>i<=0?0:i>=1?1:i*i*(3-2*i),jh=[{key:"slew",d:9,keys:[[0,0],[3.5,.45],[5.5,.45],[9,0]]},{key:"a1",d:8,keys:[[0,0],[3,.14],[5,.14],[8,0]]},{key:"ext",d:9,keys:[[0,0],[3.5,.35],[5.5,.35],[9,0]]},{key:"lamp",d:5}];function T0(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*E0((e-n)/(r-n))}return i[i.length-1][1]}var xa=class{constructor(e){this.app=e,this.cam=new Ct(Jh,1,.1,80),this.cam.layers.set(va),this.angle=.6,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app;e.truck.root.traverse(a=>a.layers.enable(va)),e.scene.traverse(a=>{a.isLight&&a.layers.enable(va)});let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(0,0,0,.38)"),s.addColorStop(.55,"rgba(0,0,0,.16)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Cn(t);this.shadow=new Ue(new Wt(1,1),new xn({map:r,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.2,.005,.4),this.shadow.scale.set(12,8,1),this.shadow.layers.set(va),e.scene.add(this.shadow),this.ready=!0}measure(){let e=this.app.truck;e.root.updateMatrixWorld(!0);let t=new vn().expandByObject(e.root);t.min.y=Math.max(0,t.min.y),this.center=t.getCenter(new R);let n=t.getSize(new R);this.radius=Math.max(3,Math.hypot(n.x,n.z)/2),this.height=n.y}update(e){if(!this.active()){this.rest&&this.restore();return}let t=this.app,n=t.truck,s=t.renderer;try{this.ready||this.setup(),this.rest||(this.rest={...Ft},Object.assign(n.state,this.rest),Object.assign(n.target,this.rest),n.update(0,0),this.measure());let r=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||(this.angle+=e*(Math.PI*2/S0)),this.animate(r?0:e),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let a=this.el(),o=a.getBoundingClientRect(),l=s.getPixelRatio(),c=Math.max(40,Math.round(o.width)),h=Math.max(40,Math.round(o.height));if(h>innerHeight||c>innerWidth)return;(a.width!==Math.round(c*l)||a.height!==Math.round(h*l))&&(a.width=Math.round(c*l),a.height=Math.round(h*l));let u=this.cam;u.aspect=c/h;let d=Math.tan(Jh*w0/2),p=d*Math.min(1,u.aspect),g=Math.max(this.radius,this.height*.55),v=g/p*.8+g*.15,m=this.center;u.position.set(m.x+Math.sin(this.angle)*Math.cos(Ol)*v,m.y+Math.sin(Ol)*v,m.z+Math.cos(this.angle)*Math.cos(Ol)*v),u.lookAt(m.x,m.y-.2,m.z),u.updateProjectionMatrix();let f=t.scene,E=f.background,S=f.fog;f.background=null,f.fog=null;let y=s.getClearColor(new He),N=s.getClearAlpha();s.setClearColor(this.paper(),1),s.setViewport(0,0,c,h),s.setScissor(0,0,c,h),s.setScissorTest(!0),s.clear(),s.render(f,u),s.setScissorTest(!1),s.setViewport(0,0,innerWidth,innerHeight),s.setClearColor(y,N),f.background=E,f.fog=S;let A=a.getContext("2d"),C=Math.round(h*l),D=Math.round(c*l);A.drawImage(s.domElement,0,s.domElement.height-C,D,C,0,0,D,C),a.parentElement.classList.add("live")}catch(r){console.warn("Accueil 3D indisponible",r),this.failed=!0;let a=this.el();a&&a.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new He(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}animate(e){let t=this.rest,n={...t},s="off";if(e&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:jh[this.n++%jh.length],t:0})),this.move)){let{m:r}=this.move;this.move.t+=e;let a=this.move.t;r.keys?n[r.key]+=T0(r.keys,a):s=a<1.6?"vert":a<3.2?"jaune":"vert",a>=r.d&&(this.move=null,this.next=5+Math.random()*5)}this.apply(n,s)}apply(e,t){let n=this.app.truck;Object.assign(n.state,e),Object.assign(n.target,e),n.limit=t,n.update(0,0)}restore(){let e=this.rest;this.rest=null,this.move=null,this.next=3,(this.app.mode==="menu"||this.app.mode==="explore")&&this.apply(e,"off")}};function sr(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function _a(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function ya(i){let e=_a(sr(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var A0=1.1,Ma=[.8,.9,1,1.15,1.3,1.5],Kh="assets/voix/";function Bl(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var ba=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>Bl(r)>=0).sort((r,a)=>Bl(a)-Bl(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[ya(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return sr(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=ya(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=Kh+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=sr(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>sr(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=ya(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=Kh+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=_a(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[_a(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=A0*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Rs="\xA0",Qh="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",C0=[[/(\S) :(?=\s|$)/g,`$1${Rs}:`],[/« /g,`\xAB${Rs}`],[/ »/g,`${Rs}\xBB`],[new RegExp(`(\\d) (?=${Qh}(?![\\w\xC0-\xFF]))`,"g"),`$1${Rs}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Rs}${Qh}(?![\\w\xC0-\xFF]))`,"g"),`$1${Rs}$2`]];function R0(i){let e=i;for(let[t,n]of C0)e=e.replace(t,n);return e}var eu=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function Sa(i){if(i.nodeType===3){let t=i.parentNode;if(!t||eu.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=R0(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||eu.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())Sa(t)}function tu(i=document.body){Sa(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?Sa(n.target):n.addedNodes.forEach(Sa)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var V="#23272b",Jt="#4a4f55",jt="#f5b800",Mn="#fbfaf7",Kn="#e2cfa8",L0="#e4dfd5",ot="#c62828",vt="#2e7d32",Pn="#1f4e79",or="#e8c4a0",Is="#ff8a1f",Xt="#c0392b",Hl="#eef0f2",Dt="#2b7399",re=i=>Math.round(i*100)/100;function pe(i,e,t,{size:n=7.5,fill:s=V,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${re(i)}" y="${re(e)}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function $l(i,e,t,n,s=V,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,d=o*r*.36;return`<path d="M${re(i)} ${re(e)} L${re(c+u)} ${re(h+d)} L${re(c-u)} ${re(h-d)} Z" fill="${s}"/>`}function st(i,e,t,n,{c:s=Pn,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,d=o?i+c*u:i,p=o?e+h*u:e;return`<path d="M${re(d)} ${re(p)} L${re(t-c*u)} ${re(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+$l(t,n,t-i,n-e,s,a)+(o?$l(i,e,i-t,e-n,s,a):"")}var mi=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${Mn}" stroke="${V}" stroke-width=".8"/>${pe(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function nn(i,e,t,{d:n=4,step:s=5}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${re(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${V}" stroke-width=".5"/><path d="M${i} ${t} H${e}" stroke="${V}" stroke-width="1.4"/>`}var Bi=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${vt}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,Ds=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${ot}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,ct=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`,Gl=(i,e,t=1)=>`<path d="M${i} ${e} l${-4*t} ${8*t} h${4*t} l${-3*t} ${8*t} l${9*t} ${-11*t} h${-4.5*t} l${3*t} ${-5*t} z" fill="${jt}" stroke="${V}" stroke-width=".7"/>`;function In(i,e,t=34,{vest:n=Is}={}){let s=t/34,r=e-t;return`<g stroke="${V}" stroke-width="${re(s)}" stroke-linecap="round"><path d="M${re(i-2*s)} ${e} L${re(i-s)} ${re(r+20*s)} M${re(i+2*s)} ${e} L${re(i+s)} ${re(r+20*s)}" stroke-width="${re(2.6*s)}"/><rect x="${re(i-3.6*s)}" y="${re(r+7*s)}" width="${re(7.2*s)}" height="${re(14*s)}" rx="${re(1.5*s)}" fill="${n}"/><circle cx="${i}" cy="${re(r+3.6*s)}" r="${re(2.9*s)}" fill="${or}"/><path d="M${re(i-3.4*s)} ${re(r+3*s)} a${re(3.4*s)} ${re(3.2*s)} 0 0 1 ${re(6.8*s)} 0 z" fill="${jt}"/><path d="M${i} ${re(r+9*s)} L${re(i+1.5*s)} ${re(r+19*s)}" stroke-width="${re(2*s)}" fill="none"/></g>`}function Qn(i,e,t,{a1:n=.7,a2:s=-.4,len2:r=4.6,dir:a=-1,stab:o=!0,drop:l=2,hookOn:c=!0,load:h=null}={}){let u=T=>re(i+T*t),d=T=>re(e-T*t),p="";p+=`<rect x="${u(.3)}" y="${d(1.05)}" width="${re(9.2*t)}" height="${re(.25*t)}" fill="${Jt}" stroke="${V}" stroke-width=".6"/>`,p+=`<rect x="${u(0)}" y="${d(1.4)}" width="${re(5.2*t)}" height="${re(.15*t)}" fill="#8a7458" stroke="${V}" stroke-width=".7"/>`,p+=`<path d="M${u(6.45)} ${d(1.05)} V${d(2.95)} H${u(7.75)} L${u(8.05)} ${d(1.95)} H${u(9.45)} L${u(9.5)} ${d(1.05)} Z" fill="${Hl}" stroke="${V}" stroke-width=".8"/>`,p+=`<path d="M${u(6.75)} ${d(2.85)} H${u(7.65)} L${u(7.9)} ${d(2.05)} H${u(6.75)} Z" fill="#5b7182" stroke="${V}" stroke-width=".5"/>`;for(let T of[1.2,2.55,8.35])p+=`<circle cx="${u(T)}" cy="${d(.52)}" r="${re(.52*t)}" fill="${V}"/><circle cx="${u(T)}" cy="${d(.52)}" r="${re(.25*t)}" fill="#b8bec4"/>`;for(let T of[5.85,.3]){let F=o?.08:.55;p+=`<rect x="${u(T-.12)}" y="${d(1.15)}" width="${re(.24*t)}" height="${re((1.15-F)*t)}" fill="${Xt}" stroke="${V}" stroke-width=".5"/>`,p+=`<rect x="${u(T-.3)}" y="${d(F)}" width="${re(.6*t)}" height="${re(.07*t+1)}" fill="${V}"/>`,o&&(p+=`<rect x="${u(T-.4)}" y="${d(.08)}" width="${re(.8*t)}" height="${re(.08*t)}" fill="#3f4a52"/>`)}let g=5.85,v=3.1;p+=`<rect x="${u(g-.35)}" y="${d(v)}" width="${re(.7*t)}" height="${re((v-1.3)*t)}" fill="${Xt}" stroke="${V}" stroke-width=".7"/>`;let m=g+a*Math.cos(n)*4.1,f=v+Math.sin(n)*4.1,E=n+s,S=m+a*Math.cos(E)*r,y=f+Math.sin(E)*r,N=(T,F,z,$,j)=>`<path d="M${u(T)} ${d(F)} L${u(z)} ${d($)}" stroke="${V}" stroke-width="${re(j*t+1.4)}" stroke-linecap="round"/><path d="M${u(T)} ${d(F)} L${u(z)} ${d($)}" stroke="${Xt}" stroke-width="${re(j*t)}" stroke-linecap="round"/>`;p+=N(g,v,m,f,.38)+N(m,f,S,y,.28);let A=g+a*.35,C=1.9,D=g+a*Math.cos(n)*1.5,M=v+Math.sin(n)*1.5-.2;p+=`<path d="M${u(A)} ${d(C)} L${u(D)} ${d(M)}" stroke="${V}" stroke-width="${re(.16*t+1)}" stroke-linecap="round"/><path d="M${u(A)} ${d(C)} L${u(D)} ${d(M)}" stroke="#d6d6d0" stroke-width="${re(.16*t)}"/>`,p+=`<circle cx="${u(g)}" cy="${d(v)}" r="${re(.12*t+.6)}" fill="${Mn}" stroke="${V}" stroke-width=".6"/><circle cx="${u(m)}" cy="${d(f)}" r="${re(.12*t+.6)}" fill="${Mn}" stroke="${V}" stroke-width=".6"/>`;let _=d(y-l);if(c&&(p+=`<path d="M${u(S)} ${d(y)} V${_}" stroke="${Jt}" stroke-width=".8"/>`,p+=`<rect x="${re(u(S)-2.4)}" y="${_}" width="4.8" height="5" fill="${jt}" stroke="${V}" stroke-width=".6"/>`,p+=`<path d="M${u(S)} ${re(_+5)} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${V}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,h)){let[T,F,z]=h;p+=`<path d="M${u(S)} ${re(_+11)} L${re(u(S)-T*t*.4)} ${re(_+18)} M${u(S)} ${re(_+11)} L${re(u(S)+T*t*.4)} ${re(_+18)}" stroke="${V}" stroke-width=".7"/>`,p+=`<rect x="${re(u(S)-T*t/2)}" y="${re(_+18)}" width="${re(T*t)}" height="${re(F*t)}" fill="${z||Kn}" stroke="${V}" stroke-width=".8"/>`,_=re(_+18+F*t)}return{s:p,tip:[u(S),d(y)],hook:[u(S),_],axis:u(g)}}var Ls=(i,e,t,n,s,r)=>`<path d="M${i} ${e} h${t-8} l8 8 v${n-8} h${-t} z" fill="#fff" stroke="${V}" stroke-width="1"/><path d="M${i+t-8} ${e} v8 h8" stroke="${V}" stroke-width=".7"/>`+pe(i+5,e+16,s,{size:7,weight:800})+`<path d="M${i+5} ${e+24} h${t-12} M${i+5} ${e+30} h${t-18} M${i+5} ${e+36} h${t-12} M${i+5} ${e+42} h${t-22}" stroke="${V}" stroke-width=".5"/>`+(r?pe(i+t/2,e+n+11,r,{size:6.5,anchor:"middle",weight:700}):""),Wl={"Pourquoi cette formation":ct(pe(120,16,"Trois sources de r\xE8gles",{anchor:"middle",size:9,weight:700})+Ls(14,30,60,80,"LSST \xB7 CSTC","Loi et r\xE8glements")+mi(14,30,1)+Ls(90,30,60,80,"CSA Z150.3","Normes")+mi(90,30,2)+Ls(166,30,60,80,"Manuel","Fabricant")+mi(166,30,3)+pe(120,148,"Respectez les 3 sources en m\xEAme temps",{anchor:"middle",size:7,upper:!1,fill:Dt,weight:700})),"Diligence raisonnable":ct([["Pr\xE9voyance","Trouver les dangers",40],["Efficacit\xE9","V\xE9rifier les r\xE8gles",120],["Autorit\xE9","Intervenir",200]].map(([i,e,t],n)=>`<rect x="${t-34}" y="26" width="68" height="90" fill="${Mn}" stroke="${V}" stroke-width="1.1"/>`+mi(t-34,26,n+1)+(n===0?`<circle cx="${t-3}" cy="58" r="13" fill="#fff" stroke="${V}" stroke-width="1.6"/><path d="M${t+6} 67 l10 10" stroke="${V}" stroke-width="3" stroke-linecap="round"/>${pe(t-3,63,"!",{anchor:"middle",size:14,weight:800,fill:ot})}`:n===1?`<rect x="${t-15}" y="42" width="30" height="36" fill="#fff" stroke="${V}" stroke-width="1"/><path class="th-draw" d="M${t-10} 52 l3 3 6 -6 M${t-10} 64 l3 3 6 -6" stroke="${vt}" stroke-width="1.6"/><path d="M${t+1} 52 h8 M${t+1} 64 h8" stroke="${V}" stroke-width=".7"/>`:`<path d="M${t} 78 V52" stroke="${V}" stroke-width="2"/><path d="M${t-14} 78 h28" stroke="${V}" stroke-width="2"/><rect x="${t-14}" y="44" width="28" height="12" fill="${ot}" stroke="${V}"/>${pe(t,53,"Arr\xEAt",{anchor:"middle",size:6.5,fill:"#fff",weight:800})}`)+pe(t,96,i,{anchor:"middle",size:8,weight:800})+pe(t,107,e,{anchor:"middle",size:5.8,upper:!1,fill:Jt})).join("")+pe(120,140,"Pr\xE9voir \xB7 v\xE9rifier \xB7 intervenir",{anchor:"middle",size:8,weight:700,fill:Dt})),"Vos obligations":(()=>{let i=Qn(10,130,11,{a1:.75,a2:-.6,drop:3,load:[1.6,1]});return ct(i.s+nn(4,236,130)+In(165,130,30)+`<circle cx="165" cy="112" r="28" stroke="${vt}" stroke-width="1" stroke-dasharray="3 2"/>`+In(214,130,30,{vest:"#9aa0a6"})+Bi(226,90)+pe(120,152,"Je me prot\xE8ge et je prot\xE8ge les autres",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Les obligations de l'employeur":ct([["Grue inspect\xE9e",40],["M\xE9thode \xE9crite",120],["Formation",200]].map(([i,e],t)=>`<rect x="${e-34}" y="26" width="68" height="86" fill="${Mn}" stroke="${V}" stroke-width="1.1"/>`+mi(e-34,26,t+1)+(t===0?`<path d="M${e-20} 92 h40 M${e-14} 92 v-28 l20 -14" stroke="${Xt}" stroke-width="4" stroke-linecap="round"/>${Bi(e+18,56,.8)}`:t===1?`<rect x="${e-16}" y="42" width="32" height="46" fill="#fff" stroke="${V}"/><path d="M${e-11} 52 h22 M${e-11} 58 h18 M${e-11} 64 h22 M${e-11} 70 h14 M${e-11} 76 h20" stroke="${V}" stroke-width=".6"/>`:In(e-10,94,36)+In(e+12,94,30,{vest:"#9aa0a6"}))+pe(e,126,i,{anchor:"middle",size:7.4,weight:800})).join("")+pe(120,146,"LSST, art. 51",{anchor:"middle",size:7,fill:Jt})),"Le droit de refus":ct([["Danger",30],["Aviser",95],["Analyser",160],["Solution",215]].map(([i,e],t)=>`<circle cx="${e}" cy="62" r="20" fill="${t===0?"#fdeaea":t===3?"#e6f3e8":Mn}" stroke="${V}" stroke-width="1.1"/>`+(t<3?st(e+22,62,e+41,62,{c:V}):"")+pe(e,98,i,{anchor:"middle",size:7.5,weight:800})).join("")+Gl(32,48,1.3)+In(89,78,26)+In(101,78,24,{vest:Dt})+`<path d="M150 56 h20 M150 62 h20 M150 68 h14" stroke="${V}" stroke-width=".8"/>`+Bi(215,62,1.3)+pe(120,128,"LSST, art. 12 et 15",{anchor:"middle",size:7,fill:Jt})+pe(120,144,"Le refus est un moment d\u2019analyse",{anchor:"middle",size:7,upper:!1,weight:700,fill:Dt})),"R\xE8glements et normes":ct(Ls(10,24,50,72,"CSTC","R\xE8glement")+Ls(68,24,50,72,"Z150.3","Norme CSA")+Ls(126,24,50,72,"B30.5","Signaux")+`<rect x="184" y="24" width="48" height="72" fill="#fff" stroke="${V}" stroke-width="1"/>`+pe(208,36,"Tableau",{anchor:"middle",size:6.5,weight:800})+[0,1,2,3,4].map(i=>`<rect x="${189+i*8}" y="${88-(40-i*7)}" width="6" height="${40-i*7}" fill="${Dt}"/>`).join("")+pe(208,107,"Fabricant",{anchor:"middle",size:6.5,weight:700})+pe(120,140,"Sur un chantier : CSTC, section 3.10",{anchor:"middle",size:7,weight:700,fill:Dt}))},ql={"Planifier le levage":(()=>{let i=Qn(4,134,10,{a1:.55,a2:-.3,len2:5.8,drop:3.4,load:[1.2,1.2]});return ct(i.s+nn(2,238,134)+st(i.hook[0],22,i.axis,22,{c:Dt,both:!0})+`<path d="M${i.axis} 18 V134 M${i.hook[0]} 18 V${i.hook[1]-30}" stroke="${Dt}" stroke-width=".6" stroke-dasharray="3 2"/>`+pe((i.axis+i.hook[0])/2,15,"Port\xE9e",{anchor:"middle",size:7,fill:Dt,weight:800})+`<rect x="164" y="16" width="70" height="52" fill="${Mn}" stroke="${V}"/>`+["Poids","Port\xE9e","D\xE9p\xF4t","Tableau"].map((e,t)=>pe(170,28+t*11,e,{size:6.5,weight:800})+`<path class="th-draw" d="M218 ${25+t*11} l3 3 6 -6" stroke="${vt}" stroke-width="1.5"/>`).join(""))})(),"Zone de travail et \xC9PI":(()=>{let i=[];for(let e=0;e<14;e++){let t=e/14*Math.PI*2;i.push([92+Math.cos(t)*70,80+Math.sin(t)*60])}return ct(`<ellipse cx="92" cy="80" rx="62" ry="52" fill="#fdeaea" stroke="${ot}" stroke-dasharray="4 3"/><rect x="52" y="70" width="90" height="20" fill="#8a7458" stroke="${V}"/><rect x="142" y="70" width="22" height="20" fill="${Hl}" stroke="${V}"/><g class="cg-sweep" style="transform-origin:130px 80px"><path d="M130 80 L72 44" stroke="${Xt}" stroke-width="5" stroke-linecap="round"/></g><circle cx="130" cy="80" r="4" fill="${V}"/>`+i.map(([e,t])=>`<path d="M${re(e)} ${re(t-4)} l3 7 h-6 z" fill="${Is}" stroke="${V}" stroke-width=".5"/>`).join("")+pe(92,154,"Zone de danger",{anchor:"middle",size:7.5,weight:800,fill:ot})+["Casque","Bottes","Gants","Lunettes","Dossard"].map((e,t)=>`<rect x="176" y="${22+t*24}" width="58" height="19" fill="${Mn}" stroke="${V}" stroke-width=".8"/>`+pe(181,35+t*24,e,{size:6.5,weight:700})+`<path d="M222 ${29+t*24} l2.5 2.5 5 -5" stroke="${vt}" stroke-width="1.4"/>`).join(""))})(),"Lignes \xE9lectriques":(()=>{let i=Qn(2,136,8.5,{a1:.9,a2:-.25,len2:6.2,drop:2.5});return ct(`<rect x="160" y="2" width="76" height="60" fill="${ot}" opacity=".1"/><path d="M160 2 V62 H236" stroke="${ot}" stroke-dasharray="3 2"/><path d="M222 22 V136" stroke="${V}" stroke-width="3"/><path d="M210 28 h24" stroke="${V}" stroke-width="2"/><path d="M184 28 Q205 31 222 28 M184 33 Q205 36 222 33" stroke="${V}" stroke-width="1.1"/>`+Gl(196,38,.8)+st(160,70,184,70,{c:ot,both:!0})+pe(172,82,"3 m",{anchor:"middle",size:8,weight:800,fill:ot})+i.s+nn(2,238,136)+Bi(i.tip[0]-4,i.tip[1]-12)+pe(120,153,"Moins de 125 000 V : 3 m (CSTC, art. 5.2.1)",{anchor:"middle",size:6.5,upper:!1,weight:700}))})(),Stabilisateurs:ct(`<rect x="84" y="40" width="72" height="44" fill="${Hl}" stroke="${V}"/><rect x="78" y="84" width="84" height="10" fill="${Jt}" stroke="${V}"/><circle cx="96" cy="106" r="11" fill="${V}"/><circle cx="144" cy="106" r="11" fill="${V}"/><rect x="64" y="86" width="112" height="8" fill="${Xt}" stroke="${V}"/><rect x="26" y="87" width="50" height="6" fill="#8e2a20" stroke="${V}" stroke-width=".6"/><rect x="24" y="84" width="9" height="20" fill="${Xt}" stroke="${V}" stroke-width=".6"/><rect x="26" y="100" width="5" height="12" fill="#ccc" stroke="${V}" stroke-width=".5"/><rect x="20" y="111" width="17" height="4" fill="${V}"/><rect x="164" y="87" width="50" height="6" fill="#8e2a20" stroke="${V}" stroke-width=".6"/><rect x="207" y="84" width="9" height="20" fill="${Xt}" stroke="${V}" stroke-width=".6"/><rect x="209" y="100" width="5" height="12" fill="#ccc" stroke="${V}" stroke-width=".5"/><rect x="203" y="111" width="17" height="4" fill="${V}"/><rect x="14" y="115" width="29" height="4" fill="#3f4a52"/><rect x="197" y="115" width="29" height="4" fill="#3f4a52"/>`+nn(4,236,119)+mi(44,66,1)+st(58,78,34,78,{c:Dt})+mi(194,60,2)+st(226,70,226,84,{c:Dt})+pe(120,140,"1. Sortir \xE0 l\u2019horizontale \xB7 2. Descendre au sol",{anchor:"middle",size:6.8,upper:!1,weight:700})),"Capacit\xE9 du sol et calage":ct([[60,"Sans calage",10,!0],[180,"Avec calage",40,!1]].map(([i,e,t,n])=>`<rect x="${i-5}" y="30" width="10" height="56" fill="#ccc" stroke="${V}"/><rect x="${i-12}" y="86" width="24" height="5" fill="${V}"/>`+(n?"":`<rect x="${i-t}" y="91" width="${t*2}" height="7" fill="#3f4a52"/>`)+st(i,12,i,28,{c:V,w:2})+pe(i+8,16,"60 kN",{size:7,weight:800,upper:!1})+`<path d="M${i-(n?12:t)} ${n?91:98} q${n?12:t} ${n?24:8} ${n?24:t*2} 0" fill="${n?"#f3c7c2":"#d8ecd9"}" stroke="${n?ot:vt}" stroke-width=".8"/>`+pe(i,136,e,{anchor:"middle",size:7.5,weight:800,fill:n?ot:vt})).join("")+`<path d="M4 98 H236" stroke="${V}" stroke-width="1.2"/>`+pe(120,152,"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2",{anchor:"middle",size:7,upper:!1,weight:700})),"Vent et m\xE9t\xE9o":(()=>{let i=Qn(2,136,10,{a1:.8,a2:-.3,len2:5.2,drop:3,hookOn:!1}),[e,t]=i.tip;return ct(i.s+nn(2,238,136)+`<g class="th-wobble" style="transform-origin:${e}px ${t}px"><path d="M${e} ${t} L${e+6} ${t+40}" stroke="${Jt}" stroke-width=".8"/><rect x="${e-12}" y="${t+40}" width="36" height="22" fill="${Kn}" stroke="${V}"/></g>`+[40,56,72].map(n=>st(176,n,222,n+4,{c:Dt,w:1.4})).join("")+pe(200,30,"Vent",{anchor:"middle",size:8,weight:800,fill:Dt})+pe(120,153,"Limite : manuel du fabricant",{anchor:"middle",size:7,upper:!1,weight:700}))})(),"Limiteur de moment de charge":ct([["Vert",vt,"Dans la capacit\xE9"],["Jaune",jt,"Vers 90 %"],["Rouge",ot,"Capacit\xE9 atteinte"]].map(([i,e,t],n)=>`<circle class="${n===2?"th-blink":""}" cx="36" cy="${36+n*42}" r="13" fill="${e}" stroke="${V}" stroke-width="1.2"/>`+pe(58,34+n*42,i,{size:9,weight:800})+pe(58,46+n*42,t,{size:7,upper:!1,fill:Jt})).join("")+`<rect x="150" y="22" width="78" height="112" fill="${Mn}" stroke="${V}"/>`+pe(189,36,"Charge / capacit\xE9",{anchor:"middle",size:6,weight:800})+`<rect x="170" y="46" width="20" height="78" fill="#eee" stroke="${V}" stroke-width=".7"/><rect x="170" y="54" width="20" height="70" fill="${jt}"/><path d="M166 53.8 h28" stroke="${ot}" stroke-width="1.2"/>`+pe(196,57,"90 %",{size:6.5,fill:ot,weight:800,upper:!1})+pe(196,49,"100 %",{size:6.5,weight:800,upper:!1})),"Tableau de charge":ct(`<rect x="12" y="14" width="216" height="112" fill="${Mn}" stroke="${V}"/>`+[[3,7200],[5,4500],[7,3150],[9,2350],[11,1800],[13,1400]].map(([i,e],t)=>{let n=26+t*33,s=e/7200*74;return`<rect x="${n}" y="${110-s}" width="24" height="${s}" fill="${Dt}" opacity="${re(1-t*.1)}"/>`+pe(n+12,106-s,`${e}`,{anchor:"middle",size:6,weight:800,upper:!1})+pe(n+12,120,`${i} m`,{anchor:"middle",size:6.5,upper:!1})}).join("")+st(40,138,200,138,{c:V})+pe(120,153,"Port\xE9e plus grande : capacit\xE9 plus petite",{anchor:"middle",size:7,upper:!1,weight:700})),"Position de l'op\xE9rateur":ct([[60,!0],[180,!1]].map(([i,e])=>`<rect x="${i-40}" y="26" width="80" height="26" fill="#8a7458" stroke="${V}"/><circle cx="${i}" cy="39" r="5" fill="${Xt}" stroke="${V}"/><rect x="${i-8}" y="52" width="16" height="5" fill="${Jt}"/><circle cx="${i}" cy="66" r="5" fill="${Is}" stroke="${V}"/><circle cx="${i}" cy="66" r="2.5" fill="${jt}"/>`+(e?`<path d="M${i} 39 L${i+46} 70" stroke="${Xt}" stroke-width="4"/><rect x="${i+40}" y="68" width="14" height="10" fill="${Kn}" stroke="${V}"/>${st(i,74,i,102,{c:vt})}${pe(i,116,"Chemin libre",{anchor:"middle",size:6.5,weight:700,fill:vt})}${Bi(i+30,98)}`:`<path d="M${i} 39 L${i-10} 74" stroke="${Xt}" stroke-width="4"/><rect x="${i-18}" y="72" width="14" height="10" fill="${Kn}" stroke="${V}"/>${st(i-24,70,i-9,68,{c:ot})}<rect x="${i-40}" y="80" width="80" height="6" fill="${Jt}"/>${pe(i,100,"Mur derri\xE8re",{anchor:"middle",size:6.5,weight:700,fill:ot})}${Ds(i+30,98)}`)).join("")+pe(120,145,"La charge ne vient jamais vers vous",{anchor:"middle",size:7,upper:!1,weight:700})),"Personne sous la charge":(()=>{let i=Qn(2,134,10,{a1:.85,a2:-.25,len2:5.2,drop:1.4,load:[1.4,.8,"#9da3a6"]});return ct(`<rect x="${i.hook[0]-14}" y="${i.hook[1]}" width="28" height="${re(134-i.hook[1])}" fill="${ot}" opacity=".1"/>`+i.s+nn(2,238,134)+`<path d="M${i.hook[0]-14} 134 V${i.hook[1]} M${i.hook[0]+14} 134 V${i.hook[1]}" stroke="${ot}" stroke-dasharray="3 2"/>`+In(212,134,30)+Bi(224,96)+pe(120,153,"Personne sous la charge, m\xEAme sur le plateau",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Fuites hydrauliques":ct(`<rect x="20" y="62" width="120" height="16" rx="8" fill="${V}"/><path class="th-blink" d="M84 62 q2 -6 6 -42" stroke="#b07800" stroke-width=".9"/><g transform="rotate(-8 117 40)"><rect x="100" y="16" width="34" height="46" fill="${Kn}" stroke="${V}"/>${pe(117,42,"Carton",{anchor:"middle",size:6,weight:800})}</g>`+Bi(150,36)+`<g transform="translate(176 80)"><path d="M0 0 c6 -14 20 -14 26 0 v16 h-26 z" fill="${or}" stroke="${V}"/></g>`+Ds(204,72)+pe(120,116,"Un jet fin perce la peau",{anchor:"middle",size:7.5,upper:!1,weight:700})+pe(120,132,"Injection : \xE0 l\u2019h\xF4pital tout de suite",{anchor:"middle",size:7.5,upper:!1,weight:800,fill:ot})),"Acc\xE8s au plateau":ct(`<rect x="40" y="50" width="160" height="12" fill="#8a7458" stroke="${V}"/><rect x="40" y="62" width="160" height="8" fill="${Jt}"/><path d="M120 62 V128 M138 62 V128" stroke="${V}" stroke-width="1.6"/><path d="M118 92 h22 M118 118 h22" stroke="${V}" stroke-width="3"/><path d="M118 16 V62" stroke="${jt}" stroke-width="3"/>`+nn(4,236,128)+`<g stroke="${V}" stroke-linecap="round"><path d="M132 80 L119 30 M132 82 L119 52" stroke-width="2"/><rect x="128" y="64" width="9" height="22" rx="2" fill="${Is}"/><circle cx="133" cy="58" r="5" fill="${or}"/><path d="M128 56 a5 5 0 0 1 10 0 z" fill="${jt}"/><path d="M131 86 L121 92 M135 86 L139 118" stroke-width="2.6"/></g>`+[[119,30],[119,52],[121,92]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="5" stroke="${vt}" stroke-width="1.4"/>`).join("")+pe(160,92,"3 points",{size:8.5,weight:800,fill:vt})+pe(160,103,"d\u2019appui",{size:8.5,weight:800,fill:vt})),"Cargaison et arrimage":ct(`<rect x="20" y="90" width="200" height="10" fill="#8a7458" stroke="${V}"/><rect x="40" y="54" width="50" height="36" fill="#9da3a6" stroke="${V}"/><rect x="110" y="40" width="20" height="50" fill="${Kn}" stroke="${V}"/><rect x="103" y="82" width="7" height="8" fill="${V}"/><rect x="130" y="82" width="7" height="8" fill="${V}"/><rect x="150" y="62" width="56" height="28" fill="#9da3a6" stroke="${V}"/><path d="M36 100 L44 54 H86 L94 100" stroke="${jt}" stroke-width="2"/><path d="M146 100 L154 62 H202 L210 100" stroke="${jt}" stroke-width="2"/>`+[[42,56,1],[88,56,-1],[152,64,1],[204,64,-1]].map(([i,e,t])=>`<path d="M${i} ${e+7} v-7 h${7*t}" stroke="${V}" stroke-width="2.2"/>`).join("")+pe(120,120,"Pi\xE8ces bloqu\xE9es, sangles et coins de protection",{anchor:"middle",size:6.8,upper:!1,weight:700})+pe(120,134,"Norme 10, Code canadien de s\xE9curit\xE9",{anchor:"middle",size:6.5,fill:Jt,upper:!1})),"D\xE9poser la charge":(()=>{let i=Qn(2,134,9,{a1:.6,a2:-.25,len2:5.4,drop:3.3,load:[1.4,.9]});return ct(i.s+nn(2,238,134)+`<rect x="${i.hook[0]-10}" y="130" width="6" height="4" fill="${Kn}" stroke="${V}" stroke-width=".5"/><rect x="${i.hook[0]+4}" y="130" width="6" height="4" fill="${Kn}" stroke="${V}" stroke-width=".5"/><rect x="176" y="50" width="58" height="84" fill="${L0}" stroke="${V}"/><path d="M172 50 h66" stroke="${V}" stroke-width="2"/>`+Ds(205,36)+pe(205,74,"Toit :",{anchor:"middle",size:6.5,weight:800})+pe(205,84,"pas sans plan",{anchor:"middle",size:6,upper:!1})+pe(90,153,"Au sol, sur des madriers",{anchor:"middle",size:7,upper:!1,weight:700,fill:vt}))})(),"Inspection quotidienne":(()=>{let i=Qn(14,120,11,{a1:.8,a2:-.45,len2:4.6,drop:2.4}),e=[[i.hook[0],i.hook[1]-4,1],[i.axis-18,92,2],[i.axis-22,58,3],[i.axis+8,104,4],[18,112,5]];return ct(i.s+nn(4,236,120)+e.map(([t,n,s])=>`<circle cx="${t}" cy="${n}" r="7" stroke="${Dt}" stroke-width="1.4"/>`+mi(t+6,n-15,s)).join("")+pe(120,139,"1 crochet \xB7 2 v\xE9rins et boyaux \xB7 3 fl\xE8ches et axes",{anchor:"middle",size:6.2,upper:!1,weight:700})+pe(120,151,"4 commandes et arr\xEAt d\u2019urgence \xB7 5 stabilisateurs",{anchor:"middle",size:6.2,upper:!1,weight:700}))})(),"Inspection p\xE9riodique et annuelle":ct(`<rect x="20" y="22" width="96" height="106" fill="${Mn}" stroke="${V}"/>`+pe(68,37,"Registre",{anchor:"middle",size:8,weight:800})+[0,1,2,3,4,5].map(i=>`<path d="M30 ${52+i*12} h52" stroke="${V}" stroke-width=".5"/><path d="M90 ${48+i*12} l3 3 5 -5" stroke="${vt}" stroke-width="1.3"/>`).join("")+`<circle cx="170" cy="68" r="30" fill="#fff" stroke="${V}" stroke-width="2"/><path d="M191 89 l20 20" stroke="${V}" stroke-width="5" stroke-linecap="round"/><path d="M148 68 h44 M170 46 v44" stroke="${Xt}" stroke-width="6"/><path d="M163 61 l14 14 M177 61 l-14 14" stroke="${V}" stroke-width=".8"/>`+pe(170,140,"Soudures, axes, boulons",{anchor:"middle",size:7,upper:!1,weight:700})),"Limiteur de port\xE9e":(()=>{let i=Qn(2,136,8.5,{a1:.9,a2:-.3,len2:6,drop:2});return ct(`<path d="M${i.axis} 136 V22 H164 V136" fill="${Dt}" opacity=".12"/><path d="M164 18 V136" stroke="${Dt}" stroke-width="1.4"/><path d="M222 22 V136" stroke="${V}" stroke-width="3"/><path d="M190 30 H222 M190 35 H222" stroke="${V}"/>`+Gl(198,40,.8)+i.s+nn(2,238,136)+pe(164,14,"Limite r\xE9gl\xE9e",{anchor:"middle",size:7,weight:800,fill:Dt}))})()},Xl={poste:ct(`<rect x="20" y="40" width="130" height="30" fill="#8a7458" stroke="${V}"/><circle cx="85" cy="55" r="7" fill="${Xt}" stroke="${V}"/><path d="M85 55 L126 102" stroke="${Xt}" stroke-width="6"/><circle cx="134" cy="110" r="16" fill="${V}"/><circle cx="134" cy="110" r="7" fill="#b8bec4"/><rect x="96" y="70" width="30" height="6" fill="${Jt}"/><circle cx="110" cy="86" r="6" fill="${Is}" stroke="${V}"/><circle cx="110" cy="86" r="3" fill="${jt}"/>`+st(150,124,126,96,{c:ot,w:1.6})+Ds(168,86)+pe(120,148,"Vue de dessus : la charge vient vers le poste",{anchor:"middle",size:6.6,upper:!1,weight:700})),fourches:(()=>{let i=Qn(2,136,10,{a1:1,a2:-.6,len2:4.2,drop:1.2,hookOn:!1}),[e,t]=i.tip;return ct(i.s+nn(2,238,136)+`<path d="M${e} ${t} V${t+16} H${e+18}" stroke="${V}" stroke-width="1.6"/><g class="cg-fall"><rect x="${e+1}" y="${t+3}" width="18" height="12" fill="#9da3a6" stroke="${V}"/></g>`+In(e+10,120,24)+st(e+26,t+6,e+26,t+36,{c:ot})+Ds(e+40,t+20)+pe(120,153,"Personne sur le plateau, sous la charge",{anchor:"middle",size:6.6,upper:!1,weight:700}))})(),remorque:ct(`<rect x="20" y="84" width="170" height="10" fill="#8a7458" stroke="${V}"/><circle cx="160" cy="104" r="9" fill="${V}"/><circle cx="180" cy="104" r="9" fill="${V}"/><g class="th-wobble" style="transform-origin:90px 84px"><rect x="60" y="36" width="60" height="48" fill="${Xt}" stroke="${V}"/><path d="M60 36 l60 48 M120 36 l-60 48" stroke="${V}" stroke-width=".6"/></g>`+st(126,46,150,70,{c:ot,w:1.6})+nn(4,236,113)+In(206,113,30)+Ds(214,62)+pe(120,140,"Pi\xE8ce d\xE9pos\xE9e sans blocage",{anchor:"middle",size:7,upper:!1,weight:700})),balancier:ct(`<path d="M150 10 L70 40" stroke="${V}" stroke-width="4"/><path d="M70 40 V70" stroke="${Jt}"/><rect x="66" y="66" width="8" height="6" fill="${jt}" stroke="${V}" stroke-width=".6"/><path d="M70 72 L100 96 M70 72 L166 96" stroke="${V}" stroke-width=".8"/><rect x="96" y="96" width="74" height="22" fill="${Kn}" stroke="${V}"/><circle cx="133" cy="107" r="3.5" fill="${jt}" stroke="${V}"/><path d="M70 72 V130" stroke="${Pn}" stroke-dasharray="3 2"/><path d="M133 107 V130" stroke="${ot}" stroke-dasharray="3 2"/>`+st(126,126,80,126,{c:ot,w:1.6})+nn(4,236,130)+In(38,130,30)+pe(120,150,"Crochet d\xE9cal\xE9 : la charge part vers le crochet",{anchor:"middle",size:6.6,upper:!1,weight:700}))},Ie=120,ar=150,X=ar-64+18;function Zt(i="",e=""){let t=ar-64;return`<g stroke="${V}" stroke-width="1" stroke-linecap="round"><path d="M${Ie-5} ${ar} L${Ie-3} ${t+38} M${Ie+5} ${ar} L${Ie+3} ${t+38}" stroke-width="3.2"/><rect x="${Ie-7}" y="${t+14}" width="14" height="25" rx="3" fill="${Is}"/><path d="M${Ie-7} ${t+24} h14 M${Ie-7} ${t+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${Ie}" cy="${t+7}" r="5.2" fill="${or}"/><path d="M${Ie-6.5} ${t+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${jt}"/><path d="M${Ie-8} ${t+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${i}</g></g>${e}`}var rr=(i,e)=>`<circle cx="${i}" cy="${e}" r="2.8" fill="${or}" stroke="${V}" stroke-width=".8"/>`,Vl=(i,e)=>`<path d="M${i-6} ${e} a6 3.5 0 1 0 6 -3.5" stroke="${Pn}" stroke-width="1.2" fill="none"/>`+$l(i,e-3.5,1,0,Pn,4),Ps=(i,e,t,n)=>rr(i,e)+`<path d="M${i} ${e} l${t} ${n}" stroke="${V}" stroke-width="1.8" stroke-linecap="round"/>`,Ot=Ie-7,_e=Ie+7,Oi=`<path d="M${Ot} ${X} L${Ot-5} ${X+22}"/>`,P0={principal:()=>Zt(`<path d="M${_e} ${X} L${_e+10} ${X-10} L${Ie+3} ${X-25}"/>`+Oi,rr(Ie+2,X-27)+st(Ie+20,X-34,Ie+7,X-29,{c:Pn})+pe(Ie+22,X-33,"\xD7 2",{size:7,fill:Pn,upper:!1})),auxiliaire:()=>Zt(`<path d="M${_e} ${X} L${_e+14} ${X+8} L${_e+14} ${X-14}"/><path d="M${Ot} ${X} L${Ie} ${X+14} L${_e+12} ${X+9}"/>`,rr(_e+14,X-16)+st(_e+30,X+16,_e+17,X+10,{c:Pn})+pe(_e+26,X+26,"\xD7 2",{size:7,fill:Pn,upper:!1})),monter:()=>Zt(`<path d="M${_e} ${X} L${_e+14} ${X+12} L${_e+14} ${X-12}"/>`+Oi,`<path d="M${_e+14} ${X-12} v-7" stroke="${V}" stroke-width="1.6" stroke-linecap="round"/>`+Vl(_e+14,X-24)+st(_e+30,X,_e+30,X-26,{c:vt})),descendre:()=>Zt(`<path d="M${_e} ${X} L${_e+16} ${X+26}"/>`+Oi,`<path d="M${_e+16} ${X+26} l2 7" stroke="${V}" stroke-width="1.6" stroke-linecap="round"/>`+Vl(_e+19,X+40)+st(_e+34,X+8,_e+34,X+34,{c:vt})),lentement:()=>Zt(`<path d="M${_e} ${X} L${_e+14} ${X+12} L${_e+14} ${X-12}"/><path d="M${Ot} ${X} L${Ie+2} ${X+6} L${_e+10} ${X-4}"/>`,`<path d="M${_e+14} ${X-12} v-7" stroke="${V}" stroke-width="1.6" stroke-linecap="round"/><path d="M${_e+6} ${X-4} h14" stroke="${V}" stroke-width="2.4" stroke-linecap="round"/>`+Vl(_e+14,X-24)+pe(_e+30,X-2,"Lent",{size:7,fill:Pn})),leverfleche:()=>Zt(`<path d="M${_e} ${X} L${_e+34} ${X}"/>`+Oi,Ps(_e+36,X,0,-7)+st(_e+46,X-2,_e+46,X-24,{c:vt})),baisserfleche:()=>Zt(`<path d="M${_e} ${X} L${_e+34} ${X}"/>`+Oi,Ps(_e+36,X,0,7)+st(_e+46,X-4,_e+46,X+18,{c:vt})),rotation:()=>Zt(`<path d="M${_e} ${X} L${_e+34} ${X}"/>`+Oi,rr(_e+36,X)+`<path d="M${_e+38} ${X} h7" stroke="${V}" stroke-width="1.6" stroke-linecap="round"/>`+st(_e+32,X-12,_e+58,X-12,{c:vt})),sortir:()=>Zt(`<path d="M${_e} ${X} L${_e+4} ${X+16} L${Ie+7} ${X+16}"/><path d="M${Ot} ${X} L${Ot-4} ${X+16} L${Ie-7} ${X+16}"/>`,Ps(Ie+8,X+16,7,0)+Ps(Ie-8,X+16,-7,0)+st(Ie+18,X+4,Ie+36,X+4,{c:vt})+st(Ie-18,X+4,Ie-36,X+4,{c:vt})),rentrer:()=>Zt(`<path d="M${_e} ${X} L${_e+10} ${X+16} L${Ie+13} ${X+16}"/><path d="M${Ot} ${X} L${Ot-10} ${X+16} L${Ie-13} ${X+16}"/>`,Ps(Ie+14,X+16,-7,0)+Ps(Ie-14,X+16,7,0)+st(Ie+38,X+4,Ie+20,X+4,{c:vt})+st(Ie-38,X+4,Ie-20,X+4,{c:vt})),arret:()=>Zt(`<path d="M${_e} ${X} L${_e+34} ${X}"/>`+Oi,st(_e+22,X-10,_e+46,X-10,{c:ot,both:!0})),urgence:()=>Zt(`<path d="M${_e} ${X} L${_e+34} ${X}"/><path d="M${Ot} ${X} L${Ot-34} ${X}"/>`,st(_e+20,X-10,_e+44,X-10,{c:ot,both:!0})+st(Ot-44,X-10,Ot-20,X-10,{c:ot,both:!0})),tout:()=>Zt(`<path d="M${_e} ${X} L${_e+4} ${X+16} L${Ie+2} ${X+19}"/><path d="M${Ot} ${X} L${Ot-4} ${X+16} L${Ie-2} ${X+19}"/>`,rr(Ie,X+19)+pe(Ie+22,X+22,"Tout",{size:7,fill:ot,weight:800})),distance:()=>Zt(`<path d="M${_e} ${X} L${_e+4} ${X+14} L${Ie+12} ${X+12}"/><path d="M${Ot} ${X} L${Ot-4} ${X+14} L${Ie-12} ${X+12}"/>`,`<path d="M${Ie+13} ${X+6} v12 M${Ie-13} ${X+6} v12" stroke="${V}" stroke-width="2.4" stroke-linecap="round"/>`+st(Ie-10,X-2,Ie+10,X-2,{c:Pn,both:!0,s:3.5}))},lr=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${ar} H198" stroke="${V}" stroke-width="1.2"/>${P0[i]()}</svg>`;var Q=i=>document.querySelector(i),xt=i=>[...document.querySelectorAll(i)],Ke=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Vi=i=>Ke(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Dn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},wa=(i,e=1)=>i.toFixed(e).replace(".",","),cr=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,I0=(i,e,t)=>Math.max(e,Math.min(t,i)),_t={get(i,e){try{let t=localStorage.getItem("camiongrue-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("camiongrue-"+i,JSON.stringify(e))}catch{}}},D0=i=>[i.t+".",i.d,...i.p].join(" "),gi=[.8,.9,1,1.15,1.3,1.5,1.75],hr=(i,e="")=>`<svg class="sec-ico${e?" "+e:""}" aria-hidden="true"><use href="#ic-${i}"/></svg>`,sn={theory:{list:Oh,illus:Wl,quiz:"theory"},safety:{list:Bh,illus:ql,quiz:"safety"}},nu=[["Remblai frais, non compact\xE9",0],["Argile molle",4],["Argile ferme",10],["Sable et gravier compact\xE9s",20],["Argile dure",30],["Roc sain",100]],Yl=[["Moins de 125 000 V",3],["125 000 V \xE0 250 000 V",5],["250 000 V \xE0 550 000 V",8],["Plus de 550 000 V",12]],U0={tableau(i){i.innerHTML=`<div class="cg-tin">
        <label>Poids de la charge <span><input type="range" id="t-load" min="200" max="6000" step="50" value="1500"><b id="t-load-t"></b></span></label>
        <label>Accessoires (\xE9lingues, fourche, moufle) <span><input type="range" id="t-acc" min="0" max="600" step="10" value="150"><b id="t-acc-t"></b></span></label>
        <label>Port\xE9e (axe de rotation \u2192 crochet) <span><input type="range" id="t-r" min="2" max="12" step="0.25" value="8.5"><b id="t-r-t"></b></span></label>
      </div>
      <div class="cg-tout"><table class="cg-chart"><caption>${Ke(zi.title)}</caption><thead><tr><th>Port\xE9e</th><th>Capacit\xE9</th></tr></thead><tbody>${zi.rows.map(([t,n])=>`<tr data-m="${t}"><td>${t} m</td><td>${cr(n)}</td></tr>`).join("")}</tbody></table>
      <div id="t-res" class="cg-res"></div></div>
      <p class="note">${Ke(zi.note)}</p>`;let e=()=>{let t=+Q("#t-load").value,n=+Q("#t-acc").value,s=+Q("#t-r").value,r=t+n,a=Ss(s),o=a?r/a:9;Q("#t-load-t").textContent=cr(t),Q("#t-acc-t").textContent=cr(n),Q("#t-r-t").textContent=`${wa(s,2)} m`;let l=zi.rows.find(([h])=>h>=s-1e-6);i.querySelectorAll("tr[data-m]").forEach(h=>h.classList.toggle("on",!!l&&+h.dataset.m===l[0]));let c=o>=1?"rouge":o>=.9?"jaune":"vert";Q("#t-res").innerHTML=`<div class="calc-key"><span>Charge totale</span><b>${cr(r)}</b></div>
        <div class="calc-key"><span>Capacit\xE9 \xE0 ${l?l[0]:"\u2013"} m</span><b>${a?cr(a):"hors tableau"}</b></div>
        <div class="calc-key"><span>Utilisation</span><b>${a?Math.round(o*100)+" %":"\u2013"}</b></div>
        <p class="cg-lamp ${c}"><i></i><b>${a?c==="rouge"?"\u2716 Surcharge : r\xE9duisez la port\xE9e ou la charge.":c==="jaune"?"\u26A0 Pr\xE8s de la capacit\xE9 : ralentissez. N'augmentez pas la port\xE9e.":"\u2714 Dans la capacit\xE9 de la grue.":"\u2716 Port\xE9e hors du tableau : ne levez pas."}</b></p>
        ${l&&l[0]!==s?`<p class="note">Port\xE9e de ${wa(s,2)} m : lisez la ligne de ${l[0]} m, la port\xE9e plus grande.</p>`:""}`};i.addEventListener("input",e),e()},calage(i){i.innerHTML=`<div class="cg-tin">
        <label>Force sur le patin (manuel du fabricant) <span><input type="range" id="c-f" min="20" max="200" step="5" value="60"><b id="c-f-t"></b></span></label>
        <label>Type de sol <span><select id="c-s">${nu.map(([t,n],s)=>`<option value="${s}"${n===20?" selected":""}>${t}${n?` (${n} N/cm\xB2)`:""}</option>`).join("")}</select></span></label>
      </div><div class="cg-tout"><svg id="c-svg" class="cg-pad" viewBox="0 0 220 150" aria-hidden="true"></svg><div id="c-res" class="cg-res"></div></div>
      <p class="note">Capacit\xE9s du sol indicatives. En cas de doute, faites \xE9valuer le sol par une personne comp\xE9tente. La force sur le patin vient du fabricant de la grue.</p>`;let e=()=>{let t=+Q("#c-f").value,n=nu[+Q("#c-s").value][1];if(Q("#c-f-t").textContent=`${t} kN`,!n){Q("#c-svg").innerHTML='<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><path d="M60 40 L160 90 M160 40 L60 90" stroke="#c62828" stroke-width="10" stroke-linecap="round"/>',Q("#c-res").innerHTML='<p class="cg-lamp rouge"><i></i><b>\u2716 Ce sol peut c\xE9der. Ne placez pas de stabilisateur sur un remblai frais : d\xE9placez le camion.</b></p>';return}let s=t*1e3/n,r=Math.sqrt(s),a=40*40,o=I0(r/160*180,18,190);Q("#c-svg").innerHTML=`<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><rect x="${110-o/2}" y="88" width="${o}" height="12" fill="#c8a36a" stroke="#5b4a2e"/>
        <rect x="94" y="78" width="32" height="10" fill="#4590b7" stroke="#1e516d"/><rect x="104" y="22" width="12" height="56" fill="#2b7399"/>
        <path d="M110 4 V20 M104 14 L110 21 L116 14" stroke="#1e516d" stroke-width="2" fill="none"/><text x="122" y="14" font-size="11" font-weight="700" fill="#1e516d">${t} kN</text>
        <text x="110" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#3b2f1c">${Math.round(r)} cm \xD7 ${Math.round(r)} cm</text>`,Q("#c-res").innerHTML=`<div class="calc-key"><span>Calcul</span><b>${(t*1e3).toLocaleString("fr-CA")} N \xF7 ${n} N/cm\xB2</b></div>
        <div class="calc-key"><span>Surface de calage</span><b>${Math.round(s).toLocaleString("fr-CA")} cm\xB2</b></div>
        <div class="calc-key"><span>Calage carr\xE9</span><b>${Math.round(r)} cm \xD7 ${Math.round(r)} cm</b></div>
        <p class="cg-lamp ${s>a?"jaune":"vert"}"><i></i><b>${s>a?`\u26A0 Le patin de 40 cm \xD7 40 cm est trop petit : placez un calage d'au moins ${Math.round(r)} cm de c\xF4t\xE9.`:"\u2714 Le patin suffit. Placez quand m\xEAme un calage pour prot\xE9ger la surface."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()},lignes(i){i.innerHTML=`<div class="cg-tin">
        <label>Tension de la ligne <span><select id="l-v">${Yl.map(([t],n)=>`<option value="${n}">${t}</option>`).join("")}</select></span></label>
        <label>Distance entre la ligne et le point le plus proche que la grue peut atteindre (fl\xE8che, c\xE2ble, charge) <span><input type="range" id="l-d" min="0" max="15" step="0.5" value="4"><b id="l-d-t"></b></span></label>
      </div><div class="cg-tout"><table class="cg-chart"><thead><tr><th>Tension</th><th>Distance minimale</th></tr></thead><tbody>${Yl.map(([t,n],s)=>`<tr data-i="${s}"><td>${t}</td><td>${n} m</td></tr>`).join("")}</tbody></table><div id="l-res" class="cg-res"></div></div>
      <p class="note">Code de s\xE9curit\xE9 pour les travaux de construction, art. 5.2.1. Tension inconnue : communiquez avec le distributeur d'\xE9lectricit\xE9.</p>`;let e=()=>{let t=+Q("#l-v").value,n=Yl[t][1],s=+Q("#l-d").value,r=s>=n;Q("#l-d-t").textContent=`${wa(s)} m`,i.querySelectorAll("tr[data-i]").forEach(a=>a.classList.toggle("on",+a.dataset.i===t)),Q("#l-res").innerHTML=`<div class="calc-key"><span>Distance minimale</span><b>${n} m</b></div><div class="calc-key"><span>Distance possible</span><b>${wa(s)} m</b></div>
        <p class="cg-lamp ${r?"vert":"rouge"}"><i></i><b>${r?"\u2714 La grue ne peut pas entrer dans la distance d'approche.":"\u2716 La grue peut entrer dans la distance d'approche. D\xE9placez le camion, r\xE9glez le limiteur de port\xE9e ou faites mettre la ligne hors tension."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()}},N0={tableau:"Calculer la capacit\xE9",calage:"Calculer le calage",lignes:"V\xE9rifier la distance"},Zl=class{constructor(){this.settings=Object.assign({quality:"high",scale:"auto",narrSlides:!1,student:!1},_t.get("settings",{})),this.store=_t,this.mode="menu",this.progress=_t.get("progress",{})||{},this.read={theory:_t.get("read-theory",{})||{},safety:_t.get("read-safety",{})||{}},this.casesDone=_t.get("casesDone",{})||{},this.deckIdx={},this.initRenderer(),this.truck=new ua(this.scene,zi.rows),this.narrator=new ba,this.narrator.setEnabled(!0),this.explorer=new ma(this),this.free=new ga(this),this.home3d=new xa(this),this.bindUI(),this.applyLook(),this.applyTouch(),this.homePicture(),this.truck.setTarget({...Ft}),this.buildMenu(),this.clock=new ra,Q("#loading").classList.add("hidden"),this.syncNav(),this.loop()}initRenderer(){let e=this.renderer=new Kr({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=_l,e.outputColorSpace=At,e.toneMapping=yl,e.toneMappingExposure=1.05,Q("#app").appendChild(e.domElement);let t=this.scene=new gs;t.background=new He(13622244),t.fog=new Qr(13622244,40,100);let n=new ms(e);t.environment=n.fromScene(new ha,.04).texture,t.environmentIntensity=.6,t.add(new ta(16777215,8422538,1));let s=new sa(16777215,1.7);s.position.set(8,20,10),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:60}),s.shadow.bias=-6e-4,t.add(s);let r=new Ue(new Wt(200,200),new qt({color:12169891,roughness:.95}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);let a=new Ue(new Wt(40,7),new qt({color:7172212,roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(-1,.005,0),a.receiveShadow=!0,t.add(a),this.camera=new Ct(50,innerWidth/innerHeight,.05,200),this.camera.position.set(-14,6,12),this.camera.lookAt(0,2.5,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()})}homePicture(){let e=this.truck,t={...e.state};Object.assign(e.state,Ft),Object.assign(e.target,Ft),e.limit="vert",e.update(0,0);let n=960,s=640,r=this.renderer,a=new Ct(40,n/s,.1,200);a.position.set(9,8,17),a.lookAt(-1.6,2,2.4);let o=new Oe;r.getSize(o);let l=r.getPixelRatio();r.setPixelRatio(1),r.setSize(n,s,!1),r.render(this.scene,a);let c="";try{c=r.domElement.toDataURL("image/jpeg",.88)}catch{c=""}r.setPixelRatio(l),r.setSize(o.x,o.y),Object.assign(e.state,t),Object.assign(e.target,t),e.limit="off",e.update(0,0),this.homeImg=c}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.truck.update(e,t),this.mode==="explore"?this.explorer.update(e):this.mode==="free"?this.free.update(e):this.idleCamera(t),this.home3d.update(e),this.render()}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=Q("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear(),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}if(this.mode==="free"){let t=this.free.viewRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear();let s=t.width/Math.max(1,t.height);Math.abs(this.camera.aspect-s)>1e-4&&(this.camera.aspect=s,this.camera.updateProjectionMatrix()),e.setViewport(t.left,0,t.width,t.height),e.setScissor(t.left,0,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.05;this.camera.position.set(-1+Math.sin(t)*17,7,Math.cos(t)*15),this.camera.lookAt(-1,2.6,0)}showScreen(e){xt(".screen").forEach(t=>t.classList.add("hidden")),e&&Q(e).classList.remove("hidden"),this.syncNav()}syncNav(){document.body.classList.add("with-nav"),document.body.classList.remove("in-play","demo")}navWidth(){return!document.body.classList.contains("with-nav")||innerWidth<=800?0:Q("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=bn.findIndex(r=>r.tab===e),s=bn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),this.closeQuizInvite(),e==="discover"||e==="grue"){xt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,e==="discover"?(this.mode==="free"&&this.free.exit(),this.mode!=="explore"&&this.explorer.start(null)):(this.mode==="explore"&&this.explorer.exit(null),this.mode!=="free"&&this.free.start()),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,xt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),xt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=Q(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),sn[e]&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Ni(e);this.stepsSeen=this.stepsSeen||_t.get("stepsSeen",{}),t&&(t.n||t.practice)&&(this.stepsSeen[e]=!0,_t.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?da:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=Q("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=Q("#nav-toggle .nt-cur"),t=Q(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=s=>sn[s].list.every(r=>this.read[s][r.t]);if(this.settings.level==="connais"){let s={theory:"theoryQuiz",accidents:"accidentsQuiz",safety:"safetyQuiz",discover:"partsQuiz",signals:"signalsQuiz",synth:"review"}[e];if(s&&t[s])return{done:!0,text:""}}return e==="theory"?{done:n("theory")&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de l'\xE9tape"}:e==="accidents"?{done:Jn.every(s=>this.casesDone[s.id]),text:"r\xE9pondre \xE0 la question de chaque accident"}:e==="safety"?{done:n("safety")&&!!t.safetyQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de l'\xE9tape"}:e==="discover"?{done:!!this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="signals"?{done:!!t.signalsQuiz,text:"r\xE9ussir le quiz des signaux"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;let t=Ni(e);if(t&&t.practice||this.settings.level==="experimente"&&(this.progress.review||e==="synth"))return!0;let n=bn.findIndex(s=>s.tab===e);return bn.slice(1,n).every(s=>this.stepReq(s.tab).done)}progressSet(e){e&&(this.progress[e]=!0,_t.set("progress",this.progress),this.syncSteps())}syncSteps(){for(let e of bn){let t=Q(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=(e.n||e.practice)&&(this.settings.student&&!e.practice?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=Q(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)))}document.body.classList.toggle("student",!!this.settings.student)}setLevel(e){Il(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",_t.set("settings",this.settings),xt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncLevel(),this.syncMode())}syncLevel(){let e=this.settings.level,t=Il(e);xt("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=Q("#level-path"),s=Q("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"Commencer l'\xE9tape 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e||this.setLevel("decouvre"),e==="connais"?this.startQuiz("theory","theory"):e==="experimente"?this.startQuiz("review","synth"):this.selectTab("theory")}narrSheet(){let e=this.currentTab||"home",t=Ni(e),n=[],s=a=>({h:a.t,p:[a.d,...a.p,a.img].filter(Boolean)});return e==="home"&&(n.push({h:"Bienvenue",p:[da]}),n.push({h:"Votre parcours",p:bn.filter(a=>a.voice).map(a=>a.voice)})),sn[e]&&(t.voice&&n.push({h:"Pr\xE9sentation",p:[t.voice]}),sn[e].list.forEach(a=>n.push(s(a)))),e==="accidents"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),Jn.forEach(a=>n.push({h:a.title,p:[{sub:"Ce qui s'est pass\xE9"},...a.facts,{sub:"Question"},a.q,{sub:"R\xE9ponse"},a.e,{sub:"Mesures de pr\xE9vention"},...a.lessons]}))),e==="signals"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les signaux \xE0 bras",p:ws.map(a=>`**${a.t}** : ${a.d}`)}),n.push({h:"R\xE8gles des signaux",p:Dl}),n.push({h:"Guider par radio",p:fa.rules})),e==="synth"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les 10 r\xE8gles d'or",p:pa.map(a=>a.v)}),n.push({h:"Les 8 principes \xE0 retenir",p:Nl.map(([a,o])=>`**${a}** : ${o}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les pi\xE8ces",p:nt.map(kl)})),{title:e==="home"?"Accueil":e==="help"?"Outils de l'animateur":t?t.practice?t.title:`${t.n}. ${t.title}`:"",sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet();Q("#ns-sub").textContent=e;let n=t.length?t.map(c=>`<section class="ns-sec"><h3>${Ke(c.h)}</h3>${c.p.map(h=>typeof h=="object"?`<h4>${Ke(h.sub)}</h4>`:`<p>${Vi(h)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",s=Q("#ns-body"),r=n.replace(/<[^>]+>/g,"").length,a=innerWidth>800,o=a&&t.length>2;s.className="ns-body"+(o?" ns-grid":""),s.innerHTML=o?n:`<div class="ns-flow">${n}</div>`;let l=s.querySelector(".ns-flow");l&&(l.style.columnCount=a?r>2600?"3":r>900?"2":"1":"1"),Q("#narr-sheet").classList.remove("hidden"),s.scrollTop=0,Q("#narr-sheet .ns-close").focus()}closeNarrSheet(){Q("#narr-sheet").classList.add("hidden")}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=gi.find(o=>o>t+.001))!=null?r:gi[gi.length-1]):e<0&&(n=String((a=[...gi].reverse().find(o=>o<t-.001))!=null?a:gi[0])),this.settings.scale=n,_t.set("settings",this.settings);let s=Q("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitSlideText()}flash(e){let t=Q("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=Q("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){xt(".app-version").forEach(t=>{t.textContent=`v${Nh}`}),Q("#home-fig").innerHTML=this.homeImg?`<canvas id="home-3d" aria-hidden="true"></canvas><img src="${this.homeImg}" alt="Le camion-grue de la formation, stabilisateurs sortis et grue d\xE9pli\xE9e"><figcaption>Le camion-grue de la formation, en 3D : stabilisateurs sortis, grue d\xE9pli\xE9e sur le c\xF4t\xE9 droit du camion.</figcaption>`:"",Q("#course-path").innerHTML=bn.filter(t=>t.tab!=="home").map(t=>`<li data-step="${t.tab}"${t.practice?' class="practice"':""}><button data-goto="${t.tab}">${hr(t.icon)}${t.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${t.practice?"":t.n+". "}${t.title}</span><span class="p-goal">${t.goal}${t.min?` \xB7 ${t.min} min`:""}</span></button></li>`).join(""),Q("#level-row").innerHTML=Pl.map(t=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${t.id}"><b>${Ke(t.t)}</b><span>${Ke(t.d)}</span></button>`).join(""),xt("#level-row [data-level]").forEach(t=>t.addEventListener("click",()=>this.setLevel(t.dataset.level))),this.syncLevel();let e=bn.reduce((t,n)=>t+(n.min||0),0);Q("#home-total").textContent=`Dur\xE9e totale : environ ${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}, en classe.`;for(let t of bn){let n=Q(`#tab-${t.tab} .sec-head`);if(!n||t.practice)continue;let s=`<span class="step-num" aria-hidden="true">${String(t.n).padStart(2,"0")}</span>`,r=sn[t.tab]?`<div class="sec-tools"><button class="sec-reset" data-reset="${t.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>`:"";n.classList.toggle("teal",t.n%2===0),n.innerHTML=`${hr(t.icon)}${s}<div><span class="kicker">\xC9tape ${t.n} sur ${Fh} \xB7 ${t.min} min</span><h2 class="tab-title">${t.title}</h2><p class="lead">${t.lead}</p></div>${r}`}xt("[data-reset]").forEach(t=>t.addEventListener("click",()=>this.resetDeck(t.dataset.reset))),this.buildDeck("theory"),this.buildDeck("safety"),this.buildAccidents(),this.buildSignals(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildDeck(e){let t=sn[e],n=this.read[e];Q("#"+e).innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${t.list.map((s,r)=>`<button class="sec-thumb${n[s.t]?" read":""}" role="tab" data-slide="${r}" title="${Ke(s.t)}">
        <span class="th-mini">${t.illus[s.t]||""}</span><span class="th-word">${Ke(s.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="${t.quiz}" data-from="${e}" title="Quiz de l'\xE9tape"><span class="th-mini">${hr("quiz")}</span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="slide-${e}"></div>
    </div>`,xt(`#${e} .sec-thumb[data-slide]`).forEach(s=>s.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,+s.dataset.slide)})),this.showSlide(e,0)}resetDeck(e){this.read[e]={},_t.set("read-"+e,{}),xt(`#${e} .sec-thumb[data-slide]`).forEach(t=>t.classList.remove("read")),this.markRead(e,sn[e].list[this.deckIdx[e]])}showSlide(e,t){let n=sn[e].list,s=n.length;t=(t+s)%s,this.deckIdx[e]=t;let r=n[t],a=Q("#slide-"+e),o=`<figure class="th-fig">${sn[e].illus[r.t]||""}${r.img?`<figcaption>${Ke(r.img)}</figcaption>`:""}</figure>`,l=r.tool?`<div class="cg-figtabs" role="tablist"><button class="on" data-fig="img">Illustration</button><button data-fig="tool">${N0[r.tool]}</button></div>`:"";a.classList.toggle("with-tool",!!r.tool),a.innerHTML=`<div class="cg-figcol">${l}<div class="cg-figbox">${o}</div></div>
      <div class="sec-text"><h3>${Ke(r.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${Vi(r.d)}</span></p><ul>${r.p.map(c=>`<li>${Vi(c)}</li>`).join("")}</ul>
      <div class="cg-slnav"><button data-step-slide="-1">\u25C0 Pr\xE9c\xE9dente</button><span>${t+1} / ${s}</span><button class="primary" data-step-slide="1">Suivante \u25B6</button></div></div>`,xt(`#${e} .sec-thumb[data-slide]`).forEach(c=>{let h=+c.dataset.slide===t;c.classList.toggle("on",h),c.setAttribute("aria-selected",String(h))}),a.querySelectorAll("[data-step-slide]").forEach(c=>c.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,t+ +c.dataset.stepSlide)})),a.querySelectorAll("[data-fig]").forEach(c=>c.addEventListener("click",()=>{a.querySelectorAll("[data-fig]").forEach(u=>u.classList.toggle("on",u===c));let h=a.querySelector(".cg-figbox");c.dataset.fig==="img"?h.innerHTML=o:(h.innerHTML='<div class="cg-tool"></div>',U0[r.tool](h.firstChild))})),this.markRead(e,r),requestAnimationFrame(()=>this.fitSlideText()),this.deckUser&&this.speakPage(D0(r))}fitSlideText(){for(let e of Object.keys(sn)){let t=Q(`#slide-${e} .sec-text`);if(!t||t.offsetParent===null)continue;if(innerWidth<=1e3){t.style.fontSize="";continue}let n=1.25;for(t.style.fontSize=n+"em";t.scrollHeight>t.clientHeight+1&&n>.68;)n-=.03,t.style.fontSize=n.toFixed(2)+"em"}}markRead(e,t){let n=sn[e].list,s=this.read[e],r=n.every(o=>s[o.t]);s[t.t]=!0,_t.set("read-"+e,s);let a=Q(`#${e} .sec-thumb[data-slide="${n.indexOf(t)}"]`);a&&a.classList.add("read"),this.settings.student&&this.syncSteps(),!r&&n.every(o=>s[o.t])&&this.inviteQuiz(Q(`#slide-${e} .cg-figcol`)||Q(`#slide-${e}`),sn[e].quiz,e)}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog");let r=t==="xq-start"?'data-act="xq-start"':`data-act="quiz" data-kind="${t}" data-from="${n}"`;s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${Ke(Ul)}</p>
      <div class="qi-acts"><button class="primary" ${r}>Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",a=>{let o=a.target.closest("[data-act]");if(o&&o.dataset.act==="xq-start"){a.stopPropagation(),this.closeQuizInvite(),this.explorer.startQuiz();return}(o||a.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(Ul)}closeQuizInvite(){xt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}buildAccidents(){Q("#accidents").innerHTML=`<div class="sec-deck">
      <div class="sec-strip cg-cases" role="tablist">${Jn.map((e,t)=>`<button class="sec-thumb${this.casesDone[e.id]?" read":""}" role="tab" data-case="${t}" title="${Ke(e.title)}">
        <span class="th-mini">${Xl[e.id]||""}</span><span class="th-word">Cas ${t+1}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="accidents" data-from="accidents" title="Quiz des accidents"><span class="th-mini">${hr("quiz")}</span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide cg-case" id="case-slide"></div></div>`,xt("#accidents [data-case]").forEach(e=>e.addEventListener("click",()=>this.showCase(+e.dataset.case,!0))),this.showCase(0)}showCase(e,t=!1){let n=Jn[e],s=Q("#case-slide");this.caseIdx=e;let r=Dn(n.a.map((o,l)=>l));s.innerHTML=`<figure class="th-fig">${Xl[n.id]||""}<figcaption>Sch\xE9ma de la situation, fait pour la formation. Ce n'est pas une image de l'accident.</figcaption></figure>
      <div class="sec-text cg-case-text"><div class="xs-ref">${Ke(n.ref)} \xB7 ${n.year}</div><h3>${Ke(n.title)}</h3>
        <h4>Ce qui s'est pass\xE9</h4><ol class="cg-facts">${n.facts.map(o=>`<li>${Vi(o)}</li>`).join("")}</ol>
        <div class="cg-q"><h4>${Ke(n.q)}</h4><div class="quiz-a">${r.map(o=>`<button data-k="${o}">${Ke(n.a[o])}</button>`).join("")}</div><div class="cg-qe"></div></div>
        <div class="cg-slnav"><button data-case-step="-1">\u25C0 Cas pr\xE9c\xE9dent</button><span>${e+1} / ${Jn.length}</span><button class="primary" data-case-step="1">Cas suivant \u25B6</button></div>
      </div>`,xt("#accidents [data-case]").forEach(o=>{let l=+o.dataset.case===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),s.querySelectorAll("[data-case-step]").forEach(o=>o.addEventListener("click",()=>this.showCase((e+ +o.dataset.caseStep+Jn.length)%Jn.length,!0)));let a=s.querySelector(".quiz-a");a.querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>{if(a.classList.contains("answered"))return;let l=+o.dataset.k,c=l===n.c;a.querySelectorAll("button").forEach(u=>{+u.dataset.k===n.c&&u.classList.add("right")}),c||o.classList.add("wrong"),a.classList.add("answered"),s.querySelector(".cg-qe").innerHTML=`<div class="quiz-e">${c?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Ke(n.e)}</div>
        <h4>Mesures de pr\xE9vention</h4><ul class="cg-lessons">${n.lessons.map(u=>`<li>${Vi(u)}</li>`).join("")}</ul>`,this.casesDone[n.id]=!0,_t.set("casesDone",this.casesDone);let h=Q(`#accidents [data-case="${e}"]`);h&&h.classList.add("read"),this.syncSteps(),this.speakPage(`${n.e} ${n.lessons.join(" ")}`)})),t&&this.speakPage(`${n.title}. ${n.facts.join(" ")} ${n.q}`)}buildSignals(){Q("#signals").innerHTML=`<div class="cg-sig">
      <div class="cg-sig-grid">${ws.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${Ke(e.t)}"><span class="gold-pic">${lr(e.id)}</span><span class="gold-r">${Ke(e.t)}${e.src==="usage"?' <em class="cg-usage">usage courant</em>':""}</span></button>`).join("")}
        <button class="gold sig sig-quiz" data-act="quiz" data-kind="signals" data-from="signals"><span class="gold-pic">${hr("quiz","big")}</span><span class="gold-r">Quiz des signaux</span></button></div>
      <div class="cg-sig-side">
        <div class="cg-sig-cur" id="sig-cur"></div>
        <details class="fold" open><summary>R\xE8gles des signaux</summary><ul class="cg-rules">${Dl.map(e=>`<li>${Vi(e)}</li>`).join("")}</ul></details>
        <details class="fold"><summary>Guider par radio</summary><ul class="cg-rules">${fa.rules.map(e=>`<li>${Vi(e)}</li>`).join("")}</ul>
          <h4>Exemple de dialogue</h4><dl class="cg-radio">${fa.example.map(([e,t])=>`<dt>${Ke(e)}</dt><dd>\xAB ${Ke(t)} \xBB</dd>`).join("")}</dl></details>
        <p class="note">Signaux selon ASME B30.5 et CSA Z150.3. Le signal \xAB Distance restante \xBB est un usage courant : confirmez-le avec l'op\xE9rateur avant le levage.</p>
      </div></div>`,xt("#signals [data-sig]").forEach(e=>e.addEventListener("click",()=>this.showSignal(e.dataset.sig,!0))),this.showSignal(ws[0].id)}showSignal(e,t=!1){let n=ws.find(s=>s.id===e);xt("#signals [data-sig]").forEach(s=>s.classList.toggle("on",s.dataset.sig===e)),Q("#sig-cur").innerHTML=`<div class="cg-sig-pic">${lr(e)}</div><div><h3>${Ke(n.t)}</h3><p>${Ke(n.d)}</p>${n.src==="usage"?'<p class="note">Usage courant, pas un signal normalis\xE9.</p>':""}</div>`,t&&this.speakPage(`${n.t}. ${n.d}`)}buildSynth(){let e=n=>n.sig?lr(n.sig):ql[n.th]||Wl[n.th]||"";Q("#gold-grid").innerHTML=pa.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${Ke(n.r)}</span></button>`).join(""),xt("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{xt("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(pa[+n.dataset.gold].v)}));let t=_t.get("ready",{})||{};Q("#ready-list").innerHTML=Vh.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${Ke(n.s)}</button><button class="ready-back" data-goto="${n.tab}">Revoir</button></li>`).join(""),xt("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),_t.set("ready",t)})),Q("#next-path").innerHTML=Hh.map(n=>`<li><b>${Ke(n.t)}</b><span>${Ke(n.d)}</span></li>`).join(""),Q("#conclusion").innerHTML=Nl.map(([n,s],r)=>`<li><span class="cg-n">${r+1}</span><b>${Ke(n)}</b><span>${Ke(s)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest("#free")&&this.uiAct(o.dataset.act,o)}),Q("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),Q("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),Q("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=Q("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");if(s){let r=()=>{s.textContent=`${String(this.narrator.rate).replace(".",",")}\xD7`};this.narrator.setRate(+_t.get("narrRate",1)||1),r(),s.addEventListener("click",()=>{let a=Ma.indexOf(this.narrator.rate);this.narrator.setRate(Ma[(a+1)%Ma.length]),_t.set("narrRate",this.narrator.rate),r()})}}let t=this.settings,n=()=>_t.set("settings",t);Q("#opt-scale").value=t.scale,Q("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},Q("#opt-quality").value=t.quality,Q("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer.shadowMap.enabled=t.quality!=="low",n()},Q("#opt-narr-slides").checked=t.narrSlides,Q("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},xt('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>{t.student=s.value==="student",n(),this.syncMode()}}),Q("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",Q("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!Q("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),this.syncMode(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn()),addEventListener("keydown",s=>{if(s.key==="Escape"&&this.mode==="quiz"){this.backToMenu(this.quizFrom||"synth");return}this.mode!=="menu"||s.target.closest&&s.target.closest("input, select, textarea")||sn[this.currentTab]&&(s.key==="ArrowRight"||s.key==="ArrowLeft")&&(this.deckUser=!0,this.showSlide(this.currentTab,this.deckIdx[this.currentTab]+(s.key==="ArrowRight"?1:-1)))})}syncMode(){let e=Q("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=e.speaking,n=this.mode==="menu";Q("#narr-ctl").classList.toggle("hidden",!t||n),Q("#narr-ctl").classList.toggle("paused",!!e.paused);let s=Q("#nc-inline");s&&(s.classList.toggle("hidden",!t||!n),s.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;xt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=Q("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),Q("#menu .tt-a-down").disabled=e<=gi[0]+.001,Q("#menu .tt-a-up").disabled=e>=gi[gi.length-1]-.001)}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(e){case"quiz":this.startQuiz(t.dataset.kind,t.dataset.from);break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,_t.set("settings",this.settings),Q("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Ni(this.currentTab||"home");this.speakPage(this.currentTab==="home"?da:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"mode-toggle":this.settings.student=!this.settings.student,_t.set("settings",this.settings),xt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncMode();break;case"level-go":this.levelGo();break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"reset-progress":this.progress={},_t.set("progress",{}),this.stepsSeen={},_t.set("stepsSeen",{}),this.casesDone={},_t.set("casesDone",{}),xt("#accidents [data-case]").forEach(n=>n.classList.remove("read")),this.syncSteps(),this.flash("Progression effac\xE9e.");break;default:break}}quizBase(e){let t=ws.filter(r=>r.src==="norme"),n=()=>t.map(r=>({q:"Quel est ce signal ?",svg:lr(r.id),a:[r.t,...Dn(t.filter(a=>a!==r)).slice(0,3).map(a=>a.t)],c:0,e:r.d})),s=()=>Jn.map(r=>({q:`${r.title} : ${r.q.charAt(0).toLowerCase()}${r.q.slice(1)}`,a:r.a,c:r.c,e:r.e}));return e==="theory"||e==="safety"?Es.filter(r=>r.s===e):e==="signals"?[...Es.filter(r=>r.s==="signals"),...Dn(n()).slice(0,7)]:e==="accidents"?s():[...Dn(Es.filter(r=>r.s==="theory")).slice(0,2),...Dn(Es.filter(r=>r.s==="safety")).slice(0,4),...Dn(s()).slice(0,1),...Dn(Es.filter(r=>r.s==="signals")).slice(0,1),...Dn(n()).slice(0,2)]}startQuiz(e,t){this.quizFrom=t,this.quizKind=e,this.closeQuizInvite();let n=Dn(this.quizBase(e)).slice(0,10).map(s=>({...s,order:Dn(s.a.map((r,a)=>a))}));this.quiz={qs:n,i:0,good:0},this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=Q("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({theory:"theoryQuiz",safety:"safetyQuiz",review:"review",signals:"signalsQuiz",accidents:"accidentsQuiz"}[this.quizKind]),t.innerHTML=`<h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${r?"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu.":"Revoyez ensemble les points manqu\xE9s. Ensuite, refaites le quiz."}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,Q("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),Q("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${Ke(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Ke(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,Q("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),Q("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Ke(n.e)}</div>`,Q("#qz-next").classList.remove("hidden")})),Q("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.mode="menu",this.showScreen("#menu"),this.selectTab(e)}};addEventListener("DOMContentLoaded",()=>{try{window.app=new Zl,tu()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
