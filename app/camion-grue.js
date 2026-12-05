(()=>{var bl="170";var pu=0,cc=1,mu=2;var gh=1,Ml=2,Gn=3,pi=0,Ot=1,qn=2,di=0,ls=1,hc=2,uc=3,dc=4,gu=5,Ci=100,vu=101,xu=102,yu=103,_u=104,bu=200,Mu=201,Su=202,wu=203,ro=204,ao=205,Eu=206,Tu=207,Au=208,Cu=209,Ru=210,Lu=211,Pu=212,Iu=213,Du=214,oo=0,lo=1,co=2,ds=3,ho=4,uo=5,fo=6,po=7,vh=0,Uu=1,Nu=2,fi=0,zu=1,ku=2,Fu=3,Sl=4,Ou=5,Bu=6,Vu=7;var xh=300,fs=301,ps=302,mo=303,go=304,ha=306,vo=1e3,Pi=1001,xo=1002,yn=1003,Hu=1004;var gr=1005;var Cn=1006,Ra=1007;var Ii=1008;var Jn=1009,yh=1010,_h=1011,Zs=1012,wl=1013,Di=1014,Xn=1015,nr=1016,El=1017,Tl=1018,ms=1020,bh=35902,Mh=1021,Sh=1022,xn=1023,wh=1024,Eh=1025,cs=1026,gs=1027,Th=1028,Al=1029,Ah=1030,Cl=1031;var Rl=1033,Fr=33776,Or=33777,Br=33778,Vr=33779,yo=35840,_o=35841,bo=35842,Mo=35843,So=36196,wo=37492,Eo=37496,To=37808,Ao=37809,Co=37810,Ro=37811,Lo=37812,Po=37813,Io=37814,Do=37815,Uo=37816,No=37817,zo=37818,ko=37819,Fo=37820,Oo=37821,Hr=36492,Bo=36494,Vo=36495,Ch=36283,Ho=36284,$o=36285,Go=36286;var $r=2300,Wo=2301,La=2302,fc=2400,pc=2401,mc=2402;var $u=3200,Gu=3201;var Rh=0,Wu=1,ui="",Ct="srgb",bs="srgb-linear",ua="linear",lt="srgb";var qi=7680;var gc=519,qu=512,Xu=513,Yu=514,Lh=515,Zu=516,Ju=517,ju=518,Ku=519,vc=35044;var xc="300 es",Yn=2e3,Gr=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,qs=Math.PI/180,Js=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function Qu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ed(i,e,t){return i!==e?(t-i)/(e-i):0}function Xs(i,e,t){return(1-t)*i+t*e}function td(i,e,t,n){return Xs(i,e,1-Math.exp(-t*n))}function nd(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ad(i,e){return i+Math.random()*(e-i)}function od(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(yc=i);let e=yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cd(i){return i*qs}function hd(i){return i*Js}function ud(i){return(i&i-1)===0&&i!==0}function dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ph={DEG2RAD:qs,RAD2DEG:Js,generateUUID:Ms,clamp:Gt,euclideanModulo:Ll,mapLinear:Qu,inverseLerp:ed,lerp:Xs,damp:td,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:rd,randFloat:ad,randFloatSpread:od,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:dd,floorPowerOfTwo:fd,setQuaternionFromProperEuler:pd,normalize:Ht,denormalize:as},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],E=s[1],S=s[4],_=s[7],k=s[2],C=s[5],R=s[8];return r[0]=a*v+o*E+l*k,r[3]=a*m+o*S+l*C,r[6]=a*f+o*_+l*R,r[1]=c*v+h*E+u*k,r[4]=c*m+h*S+u*C,r[7]=c*f+h*_+u*R,r[2]=d*v+p*E+g*k,r[5]=d*m+p*S+g*C,r[8]=d*f+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new Ve;function Ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Wr("canvas");return i.style.display="block",i}var _c={};function Gs(i){i in _c||(_c[i]=!0,console.warn(i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function vd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qe={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],Mc=[.2126,.7152,.0722],Sc=[.3127,.329],wc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[bs]:{primaries:bc,whitePoint:Sc,transfer:ua,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:Mc,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:bc,whitePoint:Sc,transfer:lt,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:Mc,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var Xi,qo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=Wr("canvas")),Xi.width=e.width,Xi.height=e.height;let n=Xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _d=0,on=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Cn,a=Ii,o=xn,l=Jn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ms(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=xh;on.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(p+1)/2,k=(f+1)/2,C=(h+d)/4,R=(u+v)/4,U=(g+m)/4;return S>_&&S>k?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=R/n):_>k?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=U/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=R/r,s=U/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let k=Math.sqrt(S),C=Math.atan2(k,f*E);m=Math.sin(m*C)/k,o=Math.sin(o*C)/k}let _=o*E;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){let k=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=k,c*=k,h*=k,u*=k}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new L,Tc=new gi,_n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),xr.subVectors(this.max,Os),Yi.subVectors(e.a,Os),Zi.subVectors(e.b,Os),Ji.subVectors(e.c,Os),ri.subVectors(Zi,Yi),ai.subVectors(Ji,Zi),bi.subVectors(Yi,Ji);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-bi.z,bi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!Ua(t,Yi,Zi,Ji,xr)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,Yi,Zi,Ji,xr))?!1:(yr.crossVectors(ri,ai),t=[yr.x,yr.y,yr.z],Ua(t,Yi,Zi,Ji,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},On=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,vr=new _n,Yi=new L,Zi=new L,Ji=new L,ri=new L,ai=new L,bi=new L,Os=new L,xr=new L,yr=new L,Mi=new L;function Ua(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bd=new _n,Bs=new L,Na=new L,js=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Na)),this.expandByPoint(Bs.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new L,za=new L,_r=new L,oi=new L,ka=new L,br=new L,Fa=new L,Yr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){za.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(za);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=oi.dot(this.direction),l=-oi.dot(_r),c=oi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(_r,d),p}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){ka.subVectors(t,e),br.subVectors(n,e),Fa.crossVectors(ka,br);let a=this.direction.dot(Fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);let l=o*this.direction.dot(br.crossVectors(oi,br));if(l<0)return null;let c=o*this.direction.dot(ka.cross(oi));if(c<0||l+c>a)return null;let h=-o*oi.dot(Fa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,Sd)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),Mr.crossVectors(rn,li),s[0]=li.x,s[4]=Mr.x,s[8]=rn.x,s[1]=li.y,s[5]=Mr.y,s[9]=rn.y,s[2]=li.z,s[6]=Mr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],E=n[3],S=n[7],_=n[11],k=n[15],C=s[0],R=s[4],U=s[8],M=s[12],y=s[1],T=s[5],A=s[9],P=s[13],F=s[2],G=s[6],B=s[10],K=s[14],V=s[3],se=s[7],ue=s[11],Ee=s[15];return r[0]=a*C+o*y+l*F+c*V,r[4]=a*R+o*T+l*G+c*se,r[8]=a*U+o*A+l*B+c*ue,r[12]=a*M+o*P+l*K+c*Ee,r[1]=h*C+u*y+d*F+p*V,r[5]=h*R+u*T+d*G+p*se,r[9]=h*U+u*A+d*B+p*ue,r[13]=h*M+u*P+d*K+p*Ee,r[2]=g*C+v*y+m*F+f*V,r[6]=g*R+v*T+m*G+f*se,r[10]=g*U+v*A+m*B+f*ue,r[14]=g*M+v*P+m*K+f*Ee,r[3]=E*C+S*y+_*F+k*V,r[7]=E*R+S*T+_*G+k*se,r[11]=E*U+S*A+_*B+k*ue,r[15]=E*M+S*P+_*K+k*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],E=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,_=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,k=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,C=t*E+n*S+s*_+r*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=E*R,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,e[4]=S*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=_*R,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*f-t*u*f)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=k*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,E=l*c,S=l*h,_=l*u,k=n.x,C=n.y,R=n.z;return s[0]=(1-(v+f))*k,s[1]=(p+_)*k,s[2]=(g-S)*k,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(d+f))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+S)*R,s[9]=(m-E)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let c=1/r,h=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Yn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,v;if(o===Yn)g=(a+r)*u,v=-2*u;else if(o===Gr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new L,gn=new St,Md=new L(0,0,0),Sd=new L(1,1,1),li=new L,Mr=new L,rn=new L,Ac=new St,Cc=new gi,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,Rc=new L,Ki=new gi,Vn=new St,Sr=new L,Vs=new L,Ed=new L,Td=new gi,Lc=new L(1,0,0),Pc=new L(0,1,0),Ic=new L(0,0,1),Dc={type:"added"},Ad={type:"removed"},Qi={type:"childadded",child:null},Oa={type:"childremoved",child:null},qt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Rn,n=new gi,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ve}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Vs,Sr,this.up):Vn.lookAt(Sr,Vs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new L(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new L,Hn=new L,Ba=new L,$n=new L,es=new L,ts=new L,Uc=new L,Va=new L,Ha=new L,$a=new L,Ga=new ct,Wa=new ct,qa=new ct,Ri=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Hn.subVectors(n,t),Ba.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(Hn),l=vn.dot(Ba),c=Hn.dot(Hn),h=Hn.dot(Ba),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),qa.setScalar(0),Ga.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(qa,r.z),a}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Hn.subVectors(e,t),vn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),vn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ts.subVectors(r,n),Va.subVectors(e,n);let l=es.dot(Va),c=ts.dot(Va);if(l<=0&&c<=0)return t.copy(n);Ha.subVectors(e,s);let h=es.dot(Ha),u=ts.dot(Ha);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(es,a);$a.subVectors(e,r);let p=es.dot($a),g=ts.dot($a);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ts,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Uc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Uc,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ll(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xa(a,r,e+1/3),this.g=Xa(a,r,e),this.b=Xa(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Qe.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Gt(Ft.r*255,0,255))*65536+Math.round(Gt(Ft.g*255,0,255))*256+Math.round(Gt(Ft.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ct){Qe.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(wr);let n=Xs(ci.h,wr.h,t),s=Xs(ci.s,wr.s,t),r=Xs(ci.l,wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new qe;qe.NAMES=Dh;var Cd=0,Ui=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ms(),this.name="",this.blending=ls,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new L,Er=new He,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=as(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=as(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=as(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=as(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=as(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}};var Zr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rd=0,hn=new St,Ya=new qt,ns=new L,an=new _n,Hs=new _n,Dt=new L,Kn=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?Jr:Zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(an.min,Hs.min),an.expandByPoint(Dt),Dt.addVectors(an.max,Hs.max),an.expandByPoint(Dt)):(an.expandByPoint(Hs.min),an.expandByPoint(Hs.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Dt.add(ns)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let c=new L,h=new L,u=new L,d=new He,p=new He,g=new He,v=new L,m=new L;function f(U,M,y){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[U].add(v),o[M].add(v),o[y].add(v),l[U].add(m),l[M].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,M=E.length;U<M;++U){let y=E[U],T=y.start,A=y.count;for(let P=T,F=T+A;P<F;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new L,_=new L,k=new L,C=new L;function R(U){k.fromBufferAttribute(s,U),C.copy(k);let M=o[U];S.copy(M),S.sub(k.multiplyScalar(k.dot(M))).normalize(),_.crossVectors(C,M);let T=_.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,T)}for(let U=0,M=E.length;U<M;++U){let y=E[U],T=y.start,A=y.count;for(let P=T,F=T+A;P<F;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new St,Si=new Yr,Tr=new js,zc=new L,Ar=new L,Cr=new L,Rr=new L,Za=new L,Lr=new L,kc=new L,Pr=new L,ke=class extends qt{constructor(e=new Kn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Za.fromBufferAttribute(u,e),a?Lr.addScaledVector(Za,h):Lr.addScaledVector(Za.sub(t),h))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Tr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Tr,zc)===null||Si.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,k=S;_<k;_+=3){let C=o.getX(_),R=o.getX(_+1),U=o.getX(_+2);s=Ir(this,f,e,n,c,h,u,C,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Ir(this,a,e,n,c,h,u,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,k=S;_<k;_+=3){let C=_,R=_+1,U=_+2;s=Ir(this,f,e,n,c,h,u,C,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=m,S=m+1,_=m+2;s=Ir(this,a,e,n,c,h,u,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ld(i,e,t,n,s,r,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pr);return c<t.near||c>t.far?null:{distance:c,point:Pr.clone(),object:i}}function Ir(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ar),i.getVertexPosition(l,Cr),i.getVertexPosition(c,Rr);let h=Ld(i,e,t,n,Ar,Cr,Rr,kc);if(h){let u=new L;Ri.getBarycoord(kc,Ar,Cr,Rr,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,u,new He)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ri.getNormal(Ar,Cr,Rr,d.normal),h.face=d,h.barycoord=u}return h}var Mn=class i extends Kn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(v,m,f,E,S,_,k,C,R,U,M){let y=_/R,T=k/U,A=_/2,P=k/2,F=C/2,G=R+1,B=U+1,K=0,V=0,se=new L;for(let ue=0;ue<B;ue++){let Ee=ue*T-P;for(let ze=0;ze<G;ze++){let nt=ze*y-A;se[v]=nt*E,se[m]=Ee*S,se[f]=F,c.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[f]=C>0?1:-1,h.push(se.x,se.y,se.z),u.push(ze/R),u.push(1-ue/U),K+=1}}for(let ue=0;ue<U;ue++)for(let Ee=0;Ee<R;Ee++){let ze=d+Ee+G*ue,nt=d+Ee+G*(ue+1),X=d+(Ee+1)+G*(ue+1),te=d+(Ee+1)+G*ue;l.push(ze,nt,te),l.push(nt,X,te),V+=6}o.addGroup(p,V,M),p+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Id={clone:vs,merge:$t},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new L,Fc=new He,Oc=new He,Rt=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Fc,Oc),t.subVectors(Oc,Fc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,Zo=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Rt(is,ss,e,t);r.layers=this.layers,this.add(r);let a=new Rt(is,ss,e,t);a.layers=this.layers,this.add(a);let o=new Rt(is,ss,e,t);o.layers=this.layers,this.add(o);let l=new Rt(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Rt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kr=class extends on{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:di});r.uniforms.tEquirect.value=t;let a=new ke(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Cn),new Zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ja=new L,Nd=new L,zd=new Ve,Wn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ja.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),s=this.coplanarPoint(Ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new js,Dr=new L,Qs=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],E=s[13],S=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-p,_-f).normalize(),n[1].setComponents(l+r,d+c,m+p,_+f).normalize(),n[2].setComponents(l+a,d+h,m+g,_+E).normalize(),n[3].setComponents(l-a,d-h,m-g,_-E).normalize(),n[4].setComponents(l-o,d-u,m-v,_-S).normalize(),t===Yn)n[5].setComponents(l+o,d+u,m+v,_+S).normalize();else if(t===Gr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xt=class i extends Kn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let E=f*d-a;for(let S=0;S<c;S++){let _=S*u-r;g.push(_,-E,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let S=E+c*f,_=E+c*(f+1),k=E+1+c*(f+1),C=E+1+c*f;p.push(S,_,C),p.push(_,k,C)}this.setIndex(p),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hf=`vec3 transformedNormal = objectNormal;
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
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:Vd,alphatest_fragment:Hd,alphatest_pars_fragment:$d,aomap_fragment:Gd,aomap_pars_fragment:Wd,batching_pars_vertex:qd,batching_vertex:Xd,begin_vertex:Yd,beginnormal_vertex:Zd,bsdfs:Jd,iridescence_fragment:jd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:tf,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:of,common:lf,cube_uv_reflection_fragment:cf,defaultnormal_vertex:hf,displacementmap_pars_vertex:uf,displacementmap_vertex:df,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:vf,envmap_common_pars_fragment:xf,envmap_pars_fragment:yf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Pf,envmap_vertex:bf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:wf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Rf,lights_pars_begin:Lf,lights_toon_fragment:If,lights_toon_pars_fragment:Df,lights_phong_fragment:Uf,lights_phong_pars_fragment:Nf,lights_physical_fragment:zf,lights_physical_pars_fragment:kf,lights_fragment_begin:Ff,lights_fragment_maps:Of,lights_fragment_end:Bf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Gf,map_fragment:Wf,map_pars_fragment:qf,map_particle_fragment:Xf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:jf,morphcolor_vertex:Kf,morphnormal_vertex:Qf,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:vp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:bp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Cp,specularmap_pars_fragment:Rp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Dp,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:zp,worldpos_vertex:kp,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:Vp,cube_vert:Hp,cube_frag:$p,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:qp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:jp,meshbasic_vert:Kp,meshbasic_frag:Qp,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},le={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},An={basic:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:$t([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:$t([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:$t([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:$t([le.points,le.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:$t([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:$t([le.common,le.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:$t([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:$t([le.sprite,le.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:$t([le.common,le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:$t([le.lights,le.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};An.physical={uniforms:$t([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ur={r:0,b:0,g:0},Ei=new Rn,xm=new St;function ym(i,e,t,n,s,r,a){let o=new qe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,_=g(E);_===null?f(o,l):_&&_.isColor&&(f(_,1),S=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let _=g(S);_&&(_.isCubeTexture||_.mapping===ha)?(h===void 0&&(h=new ke(new Mn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:vs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(S.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(Ei)),h.material.toneMapped=Qe.getTransfer(_.colorSpace)!==lt,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ke(new Xt(2,2),new Ln({name:"BackgroundMaterial",uniforms:vs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,S){E.getRGB(Ur,Uh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:v,addToRenderList:m}}function _m(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,T,A,P,F){let G=!1,B=u(P,A,T);r!==B&&(r=B,c(r.object)),G=p(y,P,A,F),G&&g(y,P,A,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(y,T,A,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,T,A){let P=A.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let G=F[T.id];G===void 0&&(G={},F[T.id]=G);let B=G[P];return B===void 0&&(B=d(l()),G[P]=B),B}function d(y){let T=[],A=[],P=[];for(let F=0;F<t;F++)T[F]=0,A[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:A,attributeDivisors:P,object:y,attributes:{},index:null}}function p(y,T,A,P){let F=r.attributes,G=T.attributes,B=0,K=A.getAttributes();for(let V in K)if(K[V].location>=0){let ue=F[V],Ee=G[V];if(Ee===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Ee=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Ee=y.instanceColor)),ue===void 0||ue.attribute!==Ee||Ee&&ue.data!==Ee.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(y,T,A,P){let F={},G=T.attributes,B=0,K=A.getAttributes();for(let V in K)if(K[V].location>=0){let ue=G[V];ue===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor));let Ee={};Ee.attribute=ue,ue&&ue.data&&(Ee.data=ue.data),F[V]=Ee,B++}r.attributes=F,r.attributesNum=B,r.index=P}function v(){let y=r.newAttributes;for(let T=0,A=y.length;T<A;T++)y[T]=0}function m(y){f(y,0)}function f(y,T){let A=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;A[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),F[y]!==T&&(i.vertexAttribDivisor(y,T),F[y]=T)}function E(){let y=r.newAttributes,T=r.enabledAttributes;for(let A=0,P=T.length;A<P;A++)T[A]!==y[A]&&(i.disableVertexAttribArray(A),T[A]=0)}function S(y,T,A,P,F,G,B){B===!0?i.vertexAttribIPointer(y,T,A,F,G):i.vertexAttribPointer(y,T,A,P,F,G)}function _(y,T,A,P){v();let F=P.attributes,G=A.getAttributes(),B=T.defaultAttributeValues;for(let K in G){let V=G[K];if(V.location>=0){let se=F[K];if(se===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let ue=se.normalized,Ee=se.itemSize,ze=e.get(se);if(ze===void 0)continue;let nt=ze.buffer,X=ze.type,te=ze.bytesPerElement,_e=X===i.INT||X===i.UNSIGNED_INT||se.gpuType===wl;if(se.isInterleavedBufferAttribute){let oe=se.data,Ce=oe.stride,Ie=se.offset;if(oe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<V.locationSize;Fe++)f(V.location+Fe,oe.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)m(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Fe=0;Fe<V.locationSize;Fe++)S(V.location+Fe,Ee/V.locationSize,X,ue,Ce*te,(Ie+Ee/V.locationSize*Fe)*te,_e)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)f(V.location+oe,se.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<V.locationSize;oe++)m(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let oe=0;oe<V.locationSize;oe++)S(V.location+oe,Ee/V.locationSize,X,ue,Ee*te,Ee/V.locationSize*oe*te,_e)}}else if(B!==void 0){let ue=B[K];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}E()}function k(){U();for(let y in n){let T=n[y];for(let A in T){let P=T[A];for(let F in P)h(P[F].object),delete P[F];delete T[A]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let A in T){let P=T[A];for(let F in P)h(P[F].object),delete P[F];delete T[A]}delete n[y.id]}function R(y){for(let T in n){let A=n[T];if(A[y.id]===void 0)continue;let P=A[y.id];for(let F in P)h(P[F].object),delete P[F];delete A[y.id]}}function U(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function bm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Xn&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:k,maxSamples:C}}function Sm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,S=E*4,_=f.clippingState||null;l.value=_,_=h(g,d,S,p);for(let k=0;k!==S;++k)_[k]=t[k];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function wm(i){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=fs:o===go&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===go)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qr=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},os=4,Bc=[.125,.215,.35,.446,.526,.582],Li=20,ja=new Qr,Vc=new qe,Ka=null,Qa=0,eo=0,to=!1,Ai=(1+Math.sqrt(5))/2,rs=1/Ai,Hc=[new L(-Ai,rs,0),new L(Ai,rs,0),new L(-rs,0,Ai),new L(rs,0,Ai),new L(0,Ai,-rs),new L(0,Ai,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ka=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,Qa,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:nr,format:xn,colorSpace:bs,depthBuffer:!1},s=$c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=Tm(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,n,s){let o=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Vc),h.toneMapping=fi,h.autoClear=!1;let p=new bn({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new ke(new Mn,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Vc),v=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let S=this._cubeSize;Nr(s,E*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fs||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Nr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ja)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hc[(s-r-1)%Hc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Li-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let f=[],E=0;for(let R=0;R<Li;++R){let U=R/v,M=Math.exp(-U*U/2);f.push(M),R===0?E+=M:R<m&&(E+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let _=this._sizeLods[s],k=3*_*(s>S-os?s-S+os:0),C=4*(this._cubeSize-_);Nr(t,k,C,3*_,2*_),l.setRenderTarget(t),l.render(u,ja)}};function Em(i){let e=[],t=[],n=[],s=i,r=i-os+1+Bc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-os?l=Bc[a-i+os-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,E=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,U=C>2?0:-1,M=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];E.set(M,v*g*C),S.set(d,m*g*C);let y=[C,C,C,C,C,C];_.set(y,f*g*C)}let k=new Kn;k.setAttribute("position",new un(E,v)),k.setAttribute("uv",new un(S,m)),k.setAttribute("faceIndex",new un(_,f)),e.push(k),s>os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $c(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tm(i,e,t){let n=new Float32Array(Li),s=new L(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Gc(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Wc(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function Am(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mo||l===go,h=l===fs||l===ps;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new xs(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new xs(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Cm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rm(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let S=0,_=E.length;S<_;S+=3){let k=E[S+0],C=E[S+1],R=E[S+2];d.push(k,C,C,R,R,k)}}else if(g!==void 0){let E=g.array;v=g.version;for(let S=0,_=E.length/3-1;S<_;S+=3){let k=S+0,C=S+1,R=S+2;d.push(k,C,C,R,R,k)}}else return;let m=new(Ih(d)?Jr:Zr)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Lm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*v[E];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,k=1;_>e.maxTextureSize&&(k=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*k*4*u),R=new Xr(C,_,k,u);R.type=Xn,R.needsUpdate=!0;let U=S*4;for(let y=0;y<u;y++){let T=m[y],A=f[y],P=E[y],F=_*k*4*y;for(let G=0;G<T.count;G++){let B=G*U;p===!0&&(s.fromBufferAttribute(T,G),C[F+B+0]=s.x,C[F+B+1]=s.y,C[F+B+2]=s.z,C[F+B+3]=0),g===!0&&(s.fromBufferAttribute(A,G),C[F+B+4]=s.x,C[F+B+5]=s.y,C[F+B+6]=s.z,C[F+B+7]=0),v===!0&&(s.fromBufferAttribute(P,G),C[F+B+8]=s.x,C[F+B+9]=s.y,C[F+B+10]=s.z,C[F+B+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new He(_,k)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ea=class extends on{constructor(e,t,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Di),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zh=new on,qc=new ea(1,1),kh=new Xr,Fh=new Yo,Oh=new Kr,Xc=[],Yc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),jc=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Pt(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),Pt(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Pt(t,n)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=Lh,r=qc):r=zh,t.setTexture2D(e||r,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fh,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Oh,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kh,s)}function Qm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return zm;case 35666:return km;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return $m;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return qm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Km}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||zh,r[a])}function gg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fh,r[a])}function vg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Oh,r[a])}function xg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kh,r[a])}function yg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}var jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qm(t.type)}},Ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},Qo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},no=/(\w+)(\])?(\[|\.)?/g;function Kc(i,e){i.seq.push(e),i.map[e.id]=e}function _g(i,e,t){let n=i.name,s=n.length;for(no.lastIndex=0;;){let r=no.exec(n),a=no.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kc(t,c===void 0?new jo(o,i,e):new Ko(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Qo(o),Kc(t,u)),t=u}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);_g(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bg=37297,Mg=0;function Sg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var eh=new Ve;function wg(i){Qe._getMatrix(eh,Qe.workingColorSpace,i);let e=`mat3( ${eh.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function th(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sg(i.getShaderSource(e),a)}else return s}function Eg(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(i,e){let t;switch(e){case zu:t="Linear";break;case ku:t="Reinhard";break;case Fu:t="Cineon";break;case Sl:t="ACESFilmic";break;case Bu:t="AgX";break;case Vu:t="Neutral";break;case Ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zr=new L;function Ag(){Qe.getLuminanceCoefficients(zr);let i=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Rg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ws(i){return i!==""}function nh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ih(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(i){return i.replace(Pg,Dg)}var Ig=new Map;function Dg(i,e){let t=We[e];if(t===void 0){let n=Ig.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return el(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(Ug,Ng)}function Ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function zg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ml?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function kg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Uu:e="ENVMAP_BLENDING_MIX";break;case Nu:e="ENVMAP_BLENDING_ADD";break}return e}function Bg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Vg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zg(t),c=kg(t),h=Fg(t),u=Og(t),d=Bg(t),p=Cg(t),g=Rg(r),v=s.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),f.length>0&&(f+=`
`)):(m=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),f=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?We.tonemapping_pars_fragment:"",t.toneMapping!==fi?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Eg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),a=el(a),a=nh(a,t),a=ih(a,t),o=el(o),o=nh(o,t),o=ih(o,t),a=sh(a),o=sh(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+m+a,_=E+f+o,k=Qc(s,s.VERTEX_SHADER,S),C=Qc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,k),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(k).trim(),F=s.getShaderInfoLog(C).trim(),G=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,k,C);else{let K=th(s,k,"vertex"),V=th(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+K+`
`+V)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(P===""||F==="")&&(B=!1);B&&(T.diagnostics={runnable:G,programLog:A,vertexShader:{log:P,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(k),s.deleteShader(C),U=new us(s,v),M=Lg(s,v)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,bg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=k,this.fragmentShader=C,this}var Hg=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nl(e),t.set(e,n)),n}},nl=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function $g(i,e,t,n,s,r,a){let o=new Ks,l=new tl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,T,A,P){let F=A.fog,G=P.geometry,B=M.isMeshStandardMaterial?A.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),V=K&&K.mapping===ha?K.image.height:null,se=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=ue!==void 0?ue.length:0,ze=0;G.morphAttributes.position!==void 0&&(ze=1),G.morphAttributes.normal!==void 0&&(ze=2),G.morphAttributes.color!==void 0&&(ze=3);let nt,X,te,_e;if(se){let at=An[se];nt=at.vertexShader,X=at.fragmentShader}else nt=M.vertexShader,X=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);let oe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Fe=P.isBatchedMesh===!0,dt=!!M.map,Je=!!M.matcap,be=!!K,D=!!M.aoMap,jt=!!M.lightMap,Ye=!!M.bumpMap,$e=!!M.normalMap,Le=!!M.displacementMap,mt=!!M.emissiveMap,Re=!!M.metalnessMap,w=!!M.roughnessMap,x=M.anisotropy>0,O=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,Te=M.transmission>0,he=x&&!!M.anisotropyMap,ge=O&&!!M.clearcoatMap,Ke=O&&!!M.clearcoatNormalMap,ne=O&&!!M.clearcoatRoughnessMap,ve=Q&&!!M.iridescenceMap,Pe=Q&&!!M.iridescenceThicknessMap,De=Y&&!!M.sheenColorMap,xe=Y&&!!M.sheenRoughnessMap,je=!!M.specularMap,Ge=!!M.specularColorMap,ft=!!M.specularIntensityMap,I=Te&&!!M.transmissionMap,ce=Te&&!!M.thicknessMap,q=!!M.gradientMap,j=!!M.alphaMap,pe=M.alphaTest>0,de=!!M.alphaHash,Oe=!!M.extensions,wt=fi;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(wt=i.toneMapping);let zt={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:nt,fragmentShader:X,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:bs,alphaToCoverage:!!M.alphaToCoverage,map:dt,matcap:Je,envMap:be,envMapMode:be&&K.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:jt,bumpMap:Ye,normalMap:$e,displacementMap:d&&Le,emissiveMap:mt,normalMapObjectSpace:$e&&M.normalMapType===Wu,normalMapTangentSpace:$e&&M.normalMapType===Rh,metalnessMap:Re,roughnessMap:w,anisotropy:x,anisotropyMap:he,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ne,dispersion:J,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:Y,sheenColorMap:De,sheenRoughnessMap:xe,specularMap:je,specularColorMap:Ge,specularIntensityMap:ft,transmission:Te,transmissionMap:I,thicknessMap:ce,gradientMap:q,opaque:M.transparent===!1&&M.blending===ls&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:pe,alphaHash:de,combine:M.combine,mapUv:dt&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:jt&&v(M.lightMap.channel),bumpMapUv:Ye&&v(M.bumpMap.channel),normalMapUv:$e&&v(M.normalMap.channel),displacementMapUv:Le&&v(M.displacementMap.channel),emissiveMapUv:mt&&v(M.emissiveMap.channel),metalnessMapUv:Re&&v(M.metalnessMap.channel),roughnessMapUv:w&&v(M.roughnessMap.channel),anisotropyMapUv:he&&v(M.anisotropyMap.channel),clearcoatMapUv:ge&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(M.sheenRoughnessMap.channel),specularMapUv:je&&v(M.specularMap.channel),specularColorMapUv:Ge&&v(M.specularColorMap.channel),specularIntensityMapUv:ft&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:ce&&v(M.thicknessMap.channel),alphaMapUv:j&&v(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&($e||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(dt||j),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:P.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:dt&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qn,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function f(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)y.push(T),y.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(E(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function E(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let y=g[M.type],T;if(y){let A=An[y];T=Id.clone(A.uniforms)}else T=M.uniforms;return T}function k(M,y){let T;for(let A=0,P=h.length;A<P;A++){let F=h[A];if(F.cacheKey===y){T=F,++T.usedTimes;break}}return T===void 0&&(T=new Vg(i,y,M,r),h.push(T)),T}function C(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:k,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:U}}function Gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Wg),n.length>1&&n.sort(d||ah),s.length>1&&s.sort(d||ah)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function qg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new oh,i.set(n,[a])):s>=r.length?(a=new oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new qe};break;case"SpotLight":t={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jg(i){let e=new Xg,t=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new St,a=new St;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,E=0,S=0,_=0,k=0,C=0,R=0;c.sort(Jg);for(let M=0,y=c.length;M<y;M++){let T=c[M],A=T.color,P=T.intensity,F=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=A.r*P,u+=A.g*P,d+=A.b*P;else if(T.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(T.sh.coefficients[B],P);R++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,V=t.get(T);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=B,p++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(A).multiplyScalar(P),B.distance=F,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,n.spot[v]=B;let K=T.shadow;if(T.map&&(n.spotLightMap[k]=T.map,k++,K.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[v]=K.matrix,T.castShadow){let V=t.get(T);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,_++}v++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(A).multiplyScalar(P),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=B,m++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let K=T.shadow,V=t.get(T);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=B,g++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(P),B.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==E||U.numPointShadows!==S||U.numSpotShadows!==_||U.numSpotMaps!==k||U.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+k-C,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,U.directionalLength=p,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=E,U.numPointShadows=S,U.numSpotShadows=_,U.numSpotMaps=k,U.numLightProbes=R,n.version=Zg++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let S=c[f];if(S.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function lh(i){let e=new jg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lh(i),e.set(s,[o])):r>=a.length?(o=new lh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var il=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`;function t0(i,e,t){let n=new Qs,s=new He,r=new He,a=new ct,o=new il({depthPacking:Gu}),l=new sl,c={},h=t.maxTextureSize,u={[pi]:Ot,[Ot]:pi,[qn]:qn},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Qg,fragmentShader:e0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Kn;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let f=this.type;this.render=function(C,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),A=i.state;A.setBlending(di),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=f!==Gn&&this.type===Gn,F=f===Gn&&this.type!==Gn;for(let G=0,B=C.length;G<B;G++){let K=C[G],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||P===!0||F===!0){let Ee=this.type!==Gn?{minFilter:yn,magFilter:yn}:{};V.map!==null&&V.map.dispose(),V.map=new jn(s.x,s.y,Ee),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ue=V.getViewportCount();for(let Ee=0;Ee<ue;Ee++){let ze=V.getViewport(Ee);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),A.viewport(a),V.updateMatrices(K,Ee),n=V.getFrustum(),_(R,U,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Gn&&E(V,U),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,T)};function E(C,R){let U=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,U,p,v,null)}function S(C,R,U,M){let y=null,T=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)y=T;else if(y=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let A=y.uuid,P=R.uuid,F=c[A];F===void 0&&(F={},c[A]=F);let G=F[P];G===void 0&&(G=y.clone(),F[P]=G,R.addEventListener("dispose",k)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Gn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=i.properties.get(y);A.light=U}return y}function _(C,R,U,M,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let P=e.update(C),F=C.material;if(Array.isArray(F)){let G=P.groups;for(let B=0,K=G.length;B<K;B++){let V=G[B],se=F[V.materialIndex];if(se&&se.visible){let ue=S(C,se,M,y);C.onBeforeShadow(i,C,R,U,P,ue,V),i.renderBufferDirect(U,null,P,ue,C,V),C.onAfterShadow(i,C,R,U,P,ue,V)}}}else if(F.visible){let G=S(C,F,M,y);C.onBeforeShadow(i,C,R,U,P,G,null),i.renderBufferDirect(U,null,P,G,C,null),C.onAfterShadow(i,C,R,U,P,G,null)}}let A=C.children;for(let P=0,F=A.length;P<F;P++)_(A[P],R,U,M,y)}function k(C){C.target.removeEventListener("dispose",k);for(let U in c){let M=c[U],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var n0={[oo]:lo,[co]:fo,[ho]:po,[ds]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:ds};function i0(i,e){function t(){let I=!1,ce=new ct,q=null,j=new ct(0,0,0,0);return{setMask:function(pe){q!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){I=pe},setClear:function(pe,de,Oe,wt,zt){zt===!0&&(pe*=wt,de*=wt,Oe*=wt),ce.set(pe,de,Oe,wt),j.equals(ce)===!1&&(i.clearColor(pe,de,Oe,wt),j.copy(ce))},reset:function(){I=!1,q=null,j.set(-1,0,0,0)}}}function n(){let I=!1,ce=!1,q=null,j=null,pe=null;return{setReversed:function(de){if(ce!==de){let Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let wt=pe;pe=null,this.setClear(wt)}ce=de},getReversed:function(){return ce},setTest:function(de){de?oe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(de){q!==de&&!I&&(i.depthMask(de),q=de)},setFunc:function(de){if(ce&&(de=n0[de]),j!==de){switch(de){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=de}},setLocked:function(de){I=de},setClear:function(de){pe!==de&&(ce&&(de=1-de),i.clearDepth(de),pe=de)},reset:function(){I=!1,q=null,j=null,pe=null,ce=!1}}}function s(){let I=!1,ce=null,q=null,j=null,pe=null,de=null,Oe=null,wt=null,zt=null;return{setTest:function(at){I||(at?oe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(at){ce!==at&&!I&&(i.stencilMask(at),ce=at)},setFunc:function(at,fn,kn){(q!==at||j!==fn||pe!==kn)&&(i.stencilFunc(at,fn,kn),q=at,j=fn,pe=kn)},setOp:function(at,fn,kn){(de!==at||Oe!==fn||wt!==kn)&&(i.stencilOp(at,fn,kn),de=at,Oe=fn,wt=kn)},setLocked:function(at){I=at},setClear:function(at){zt!==at&&(i.clearStencil(at),zt=at)},reset:function(){I=!1,ce=null,q=null,j=null,pe=null,de=null,Oe=null,wt=null,zt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,_=null,k=null,C=null,R=new qe(0,0,0),U=0,M=!1,y=null,T=null,A=null,P=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=K>=2);let se=null,ue={},Ee=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),nt=new ct().fromArray(Ee),X=new ct().fromArray(ze);function te(I,ce,q,j){let pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(I,de),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<q;Oe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ce+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return de}let _e={};_e[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ds),Ye(!1),$e(cc),oe(i.CULL_FACE),D(di);function oe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ie(I,ce){return u[I]!==ce?(i.bindFramebuffer(I,ce),u[I]=ce,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Fe(I,ce){let q=p,j=!1;if(I){q=d.get(ce),q===void 0&&(q=[],d.set(ce,q));let pe=I.textures;if(q.length!==pe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Oe=pe.length;de<Oe;de++)q[de]=i.COLOR_ATTACHMENT0+de;q.length=pe.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function dt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let Je={[Ci]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Je[yu]=i.MIN,Je[_u]=i.MAX;let be={[bu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Du]:i.ONE_MINUS_CONSTANT_ALPHA};function D(I,ce,q,j,pe,de,Oe,wt,zt,at){if(I===di){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),I!==gu){if(I!==m||at!==M){if((f!==Ci||_!==Ci)&&(i.blendEquation(i.FUNC_ADD),f=Ci,_=Ci),at)switch(I){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,S=null,k=null,C=null,R.set(0,0,0),U=0,m=I,M=at}return}pe=pe||ce,de=de||q,Oe=Oe||j,(ce!==f||pe!==_)&&(i.blendEquationSeparate(Je[ce],Je[pe]),f=ce,_=pe),(q!==E||j!==S||de!==k||Oe!==C)&&(i.blendFuncSeparate(be[q],be[j],be[de],be[Oe]),E=q,S=j,k=de,C=Oe),(wt.equals(R)===!1||zt!==U)&&(i.blendColor(wt.r,wt.g,wt.b,zt),R.copy(wt),U=zt),m=I,M=!1}function jt(I,ce){I.side===qn?Ce(i.CULL_FACE):oe(i.CULL_FACE);let q=I.side===Ot;ce&&(q=!q),Ye(q),I.blending===ls&&I.transparent===!1?D(di):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let j=I.stencilWrite;o.setTest(j),j&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function $e(I){I!==pu?(oe(i.CULL_FACE),I!==T&&(I===cc?i.cullFace(i.BACK):I===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),T=I}function Le(I){I!==A&&(B&&i.lineWidth(I),A=I)}function mt(I,ce,q){I?(oe(i.POLYGON_OFFSET_FILL),(P!==ce||F!==q)&&(i.polygonOffset(ce,q),P=ce,F=q)):Ce(i.POLYGON_OFFSET_FILL)}function Re(I){I?oe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function w(I){I===void 0&&(I=i.TEXTURE0+G-1),se!==I&&(i.activeTexture(I),se=I)}function x(I,ce,q){q===void 0&&(se===null?q=i.TEXTURE0+G-1:q=se);let j=ue[q];j===void 0&&(j={type:void 0,texture:void 0},ue[q]=j),(j.type!==I||j.texture!==ce)&&(se!==q&&(i.activeTexture(q),se=q),i.bindTexture(I,ce||_e[I]),j.type=I,j.texture=ce)}function O(){let I=ue[se];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(I){nt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),nt.copy(I))}function xe(I){X.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function je(I,ce){let q=c.get(ce);q===void 0&&(q=new WeakMap,c.set(ce,q));let j=q.get(I);j===void 0&&(j=i.getUniformBlockIndex(ce,I.name),q.set(I,j))}function Ge(I,ce){let j=c.get(ce).get(I);l.get(ce)!==j&&(i.uniformBlockBinding(ce,j,I.__bindingPointIndex),l.set(ce,j))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ue={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,_=null,k=null,C=null,R=new qe(0,0,0),U=0,M=!1,y=null,T=null,A=null,P=null,F=null,nt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:Ie,drawBuffers:Fe,useProgram:dt,setBlending:D,setMaterial:jt,setFlipSided:Ye,setCullFace:$e,setLineWidth:Le,setPolygonOffset:mt,setScissorTest:Re,activeTexture:w,bindTexture:x,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Pe,updateUBOMapping:je,uniformBlockBinding:Ge,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Te,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:De,viewport:xe,reset:ft}}function ch(i,e,t,n){let s=s0(n);switch(t){case Mh:return i*e;case wh:return i*e;case Eh:return i*e*2;case Th:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hr:case Bo:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ch:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(i){switch(i){case Jn:case yh:return{byteLength:1,components:1};case Zs:case _h:case nr:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Di:case wl:case Xn:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Wr("canvas")}function v(w,x,O){let J=1,Q=Re(w);if((Q.width>O||Q.height>O)&&(J=O/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let Y=Math.floor(J*Q.width),Te=Math.floor(J*Q.height);u===void 0&&(u=g(Y,Te));let he=x?g(Y,Te):u;return he.width=Y,he.height=Te,he.getContext("2d").drawImage(w,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Te+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,x,O,J,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=x;if(x===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){let Te=Q?ua:Qe.getTransfer(J);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Te===lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(w,x){let O;return w?x===null||x===Di||x===ms?O=i.DEPTH24_STENCIL8:x===Xn?O=i.DEPTH32F_STENCIL8:x===Zs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Di||x===ms?O=i.DEPTH_COMPONENT24:x===Xn?O=i.DEPTH_COMPONENT32F:x===Zs&&(O=i.DEPTH_COMPONENT16),O}function k(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==yn&&w.minFilter!==Cn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){let x=w.target;x.removeEventListener("dispose",C),U(x),x.isVideoTexture&&h.delete(x)}function R(w){let x=w.target;x.removeEventListener("dispose",R),y(x)}function U(w){let x=n.get(w);if(x.__webglInit===void 0)return;let O=w.source,J=d.get(O);if(J){let Q=J[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(w),Object.keys(J).length===0&&d.delete(O)}n.remove(w)}function M(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let O=w.source,J=d.get(O);delete J[x.__cacheKey],a.memory.textures--}function y(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let Q=0;Q<x.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=w.textures;for(let J=0,Q=O.length;J<Q;J++){let Y=n.get(O[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[J])}n.remove(w)}let T=0;function A(){T=0}function P(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function F(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function G(w,x){let O=n.get(w);if(w.isVideoTexture&&Le(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,w,x);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function B(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){X(O,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function K(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){X(O,w,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){te(O,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let se={[vo]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},ue={[yn]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Ee={[qu]:i.NEVER,[Ku]:i.ALWAYS,[Xu]:i.LESS,[Lh]:i.LEQUAL,[Yu]:i.EQUAL,[ju]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function ze(w,x){if(x.type===Xn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Cn||x.magFilter===Ra||x.magFilter===gr||x.magFilter===Ii||x.minFilter===Cn||x.minFilter===Ra||x.minFilter===gr||x.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,se[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,se[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yn||x.minFilter!==gr&&x.minFilter!==Ii||x.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",C));let J=x.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Y=F(x);if(Y!==w.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;let Te=Q[w.__cacheKey];Te!==void 0&&(Q[w.__cacheKey].usedTimes--,Te.usedTimes===0&&M(x)),w.__cacheKey=Y,w.__webglTexture=Q[Y].texture}return O}function X(w,x,O){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let Q=nt(w,x),Y=x.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+O);let Te=n.get(Y);if(Y.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let he=Qe.getPrimaries(Qe.workingColorSpace),ge=x.colorSpace===ui?null:Qe.getPrimaries(x.colorSpace),Ke=x.colorSpace===ui||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=v(x.image,!1,s.maxTextureSize);ne=mt(x,ne);let ve=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),De=S(x.internalFormat,ve,Pe,x.colorSpace,x.isVideoTexture);ze(J,x);let xe,je=x.mipmaps,Ge=x.isVideoTexture!==!0,ft=Te.__version===void 0||Q===!0,I=Y.dataReady,ce=k(x,ne);if(x.isDepthTexture)De=_(x.format===gs,x.type),ft&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,De,ne.width,ne.height,0,ve,Pe,null));else if(x.isDataTexture)if(je.length>0){Ge&&ft&&t.texStorage2D(i.TEXTURE_2D,ce,De,je[0].width,je[0].height);for(let q=0,j=je.length;q<j;q++)xe=je[q],Ge?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,xe.width,xe.height,ve,Pe,xe.data):t.texImage2D(i.TEXTURE_2D,q,De,xe.width,xe.height,0,ve,Pe,xe.data);x.generateMipmaps=!1}else Ge?(ft&&t.texStorage2D(i.TEXTURE_2D,ce,De,ne.width,ne.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Pe,ne.data)):t.texImage2D(i.TEXTURE_2D,0,De,ne.width,ne.height,0,ve,Pe,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ge&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,De,je[0].width,je[0].height,ne.depth);for(let q=0,j=je.length;q<j;q++)if(xe=je[q],x.format!==xn)if(ve!==null)if(Ge){if(I)if(x.layerUpdates.size>0){let pe=ch(xe.width,xe.height,x.format,x.type);for(let de of x.layerUpdates){let Oe=xe.data.subarray(de*pe/xe.data.BYTES_PER_ELEMENT,(de+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,de,xe.width,xe.height,1,ve,Oe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ne.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,De,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ne.depth,ve,Pe,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,De,xe.width,xe.height,ne.depth,0,ve,Pe,xe.data)}else{Ge&&ft&&t.texStorage2D(i.TEXTURE_2D,ce,De,je[0].width,je[0].height);for(let q=0,j=je.length;q<j;q++)xe=je[q],x.format!==xn?ve!==null?Ge?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,q,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,xe.width,xe.height,ve,Pe,xe.data):t.texImage2D(i.TEXTURE_2D,q,De,xe.width,xe.height,0,ve,Pe,xe.data)}else if(x.isDataArrayTexture)if(Ge){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,De,ne.width,ne.height,ne.depth),I)if(x.layerUpdates.size>0){let q=ch(ne.width,ne.height,x.format,x.type);for(let j of x.layerUpdates){let pe=ne.data.subarray(j*q/ne.data.BYTES_PER_ELEMENT,(j+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,ve,Pe,pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(x.isData3DTexture)Ge?(ft&&t.texStorage3D(i.TEXTURE_3D,ce,De,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(x.isFramebufferTexture){if(ft)if(Ge)t.texStorage2D(i.TEXTURE_2D,ce,De,ne.width,ne.height);else{let q=ne.width,j=ne.height;for(let pe=0;pe<ce;pe++)t.texImage2D(i.TEXTURE_2D,pe,De,q,j,0,ve,Pe,null),q>>=1,j>>=1}}else if(je.length>0){if(Ge&&ft){let q=Re(je[0]);t.texStorage2D(i.TEXTURE_2D,ce,De,q.width,q.height)}for(let q=0,j=je.length;q<j;q++)xe=je[q],Ge?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ve,Pe,xe):t.texImage2D(i.TEXTURE_2D,q,De,ve,Pe,xe);x.generateMipmaps=!1}else if(Ge){if(ft){let q=Re(ne);t.texStorage2D(i.TEXTURE_2D,ce,De,q.width,q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Pe,ne)}else t.texImage2D(i.TEXTURE_2D,0,De,ve,Pe,ne);m(x)&&f(J),Te.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function te(w,x,O){if(x.image.length!==6)return;let J=nt(w,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let Y=n.get(Q);if(Q.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+O);let Te=Qe.getPrimaries(Qe.workingColorSpace),he=x.colorSpace===ui?null:Qe.getPrimaries(x.colorSpace),ge=x.colorSpace===ui||Te===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ke=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let j=0;j<6;j++)!Ke&&!ne?ve[j]=v(x.image[j],!0,s.maxCubemapSize):ve[j]=ne?x.image[j].image:x.image[j],ve[j]=mt(x,ve[j]);let Pe=ve[0],De=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),je=S(x.internalFormat,De,xe,x.colorSpace),Ge=x.isVideoTexture!==!0,ft=Y.__version===void 0||J===!0,I=Q.dataReady,ce=k(x,Pe);ze(i.TEXTURE_CUBE_MAP,x);let q;if(Ke){Ge&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,je,Pe.width,Pe.height);for(let j=0;j<6;j++){q=ve[j].mipmaps;for(let pe=0;pe<q.length;pe++){let de=q[pe];x.format!==xn?De!==null?Ge?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,je,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,de.width,de.height,De,xe,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,je,de.width,de.height,0,De,xe,de.data)}}}else{if(q=x.mipmaps,Ge&&ft){q.length>0&&ce++;let j=Re(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,je,j.width,j.height)}for(let j=0;j<6;j++)if(ne){Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ve[j].width,ve[j].height,De,xe,ve[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,ve[j].width,ve[j].height,0,De,xe,ve[j].data);for(let pe=0;pe<q.length;pe++){let Oe=q[pe].image[j].image;Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,Oe.width,Oe.height,De,xe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,je,Oe.width,Oe.height,0,De,xe,Oe.data)}}else{Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,De,xe,ve[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,De,xe,ve[j]);for(let pe=0;pe<q.length;pe++){let de=q[pe];Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,De,xe,de.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,je,De,xe,de.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function _e(w,x,O,J,Q,Y){let Te=r.convert(O.format,O.colorSpace),he=r.convert(O.type),ge=S(O.internalFormat,Te,he,O.colorSpace),Ke=n.get(x),ne=n.get(O);if(ne.__renderTarget=x,!Ke.__hasExternalTextures){let ve=Math.max(1,x.width>>Y),Pe=Math.max(1,x.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,ge,ve,Pe,x.depth,0,Te,he,null):t.texImage2D(Q,Y,ge,ve,Pe,0,Te,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),$e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ne.__webglTexture,0,Ye(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(w,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let J=x.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=_(x.stencilBuffer,Q),Te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Ye(x);$e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Y,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,w)}else{let J=x.textures;for(let Q=0;Q<J.length;Q++){let Y=J[Q],Te=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),ge=S(Y.internalFormat,Te,he,Y.colorSpace),Ke=Ye(x);O&&$e(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,ge,x.width,x.height):$e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ge,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);let Q=J.__webglTexture,Y=Ye(x);if(x.depthTexture.format===cs)$e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===gs)$e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ie(w){let x=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=J}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(x.__webglFramebuffer,w)}else if(O){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),oe(x.__webglDepthbuffer[J],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),oe(x.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(w,x,O){let J=n.get(w);x!==void 0&&_e(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ie(w)}function dt(w){let x=w.texture,O=n.get(w),J=n.get(x);w.addEventListener("dispose",R);let Q=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[he]=[];for(let ge=0;ge<x.mipmaps.length;ge++)O.__webglFramebuffer[he][ge]=i.createFramebuffer()}else O.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)O.__webglFramebuffer[he]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Te)for(let he=0,ge=Q.length;he<ge;he++){let Ke=n.get(Q[he]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&$e(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let he=0;he<Q.length;he++){let ge=Q[he];O.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[he]);let Ke=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),ve=S(ge.internalFormat,Ke,ne,ge.colorSpace,w.isXRRenderTarget===!0),Pe=Ye(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,O.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ze(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)_e(O.__webglFramebuffer[he][ge],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else _e(O.__webglFramebuffer[he],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let he=0,ge=Q.length;he<ge;he++){let Ke=Q[he],ne=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),ze(i.TEXTURE_2D,Ke),_e(O.__webglFramebuffer,w,Ke,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Ke)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),ze(he,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)_e(O.__webglFramebuffer[ge],w,x,i.COLOR_ATTACHMENT0,he,ge);else _e(O.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,he,0);m(x)&&f(he),t.unbindTexture()}w.depthBuffer&&Ie(w)}function Je(w){let x=w.textures;for(let O=0,J=x.length;O<J;O++){let Q=x[O];if(m(Q)){let Y=E(w),Te=n.get(Q).__webglTexture;t.bindTexture(Y,Te),f(Y),t.unbindTexture()}}}let be=[],D=[];function jt(w){if(w.samples>0){if($e(w)===!1){let x=w.textures,O=w.width,J=w.height,Q=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(w),he=x.length>1;if(he)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let Ke=n.get(x[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),l===!0&&(be.length=0,D.length=0,be.push(i.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.resolveDepthBuffer===!1&&(be.push(Y),D.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let Ke=n.get(x[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ye(w){return Math.min(s.maxSamples,w.samples)}function $e(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Le(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function mt(w,x){let O=w.colorSpace,J=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==bs&&O!==ui&&(Qe.getTransfer(O)===lt?(J!==xn||Q!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Re(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=A,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=$e}function a0(i,e){function t(n,s=ui){let r,a=Qe.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===xn)return i.RGBA;if(n===wh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===Vr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===_o||n===bo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===Eo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Ao||n===Co||n===Ro||n===Lo||n===Po||n===Io||n===Do||n===Uo||n===No||n===zo||n===ko||n===Fo||n===Oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hr||n===Bo||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hr)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Ho||n===$o||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rl=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new al,m=t.getContextAttributes(),f=null,E=null,S=[],_=[],k=new He,C=null,R=new Rt;R.viewport=new ct;let U=new Rt;U.viewport=new ct;let M=[R,U],y=new rl,T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=S[X];return te===void 0&&(te=new Ys,S[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=S[X];return te===void 0&&(te=new Ys,S[X]=te),te.getGripSpace()},this.getHand=function(X){let te=S[X];return te===void 0&&(te=new Ys,S[X]=te),te.getHandSpace()};function P(X){let te=_.indexOf(X.inputSource);if(te===-1)return;let _e=S[te];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||a),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let X=0;X<S.length;X++){let te=_[X];te!==null&&(_[X]=null,S[X].disconnect(te))}T=null,A=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new jn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,_e=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?gs:cs,_e=m.stencil?ms:Di);let Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new jn(d.textureWidth,d.textureHeight,{format:xn,type:Jn,depthTexture:new ea(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let te=0;te<X.removed.length;te++){let _e=X.removed[te],oe=_.indexOf(_e);oe>=0&&(_[oe]=null,S[oe].disconnect(_e))}for(let te=0;te<X.added.length;te++){let _e=X.added[te],oe=_.indexOf(_e);if(oe===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=_.length){_.push(_e),oe=Ie;break}else if(_[Ie]===null){_[Ie]=_e,oe=Ie;break}if(oe===-1)break}let Ce=S[oe];Ce&&Ce.connect(_e)}}let B=new L,K=new L;function V(X,te,_e){B.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(_e.matrixWorld);let oe=B.distanceTo(K),Ce=te.projectionMatrix.elements,Ie=_e.projectionMatrix.elements,Fe=Ce[14]/(Ce[10]-1),dt=Ce[14]/(Ce[10]+1),Je=(Ce[9]+1)/Ce[5],be=(Ce[9]-1)/Ce[5],D=(Ce[8]-1)/Ce[0],jt=(Ie[8]+1)/Ie[0],Ye=Fe*D,$e=Fe*jt,Le=oe/(-D+jt),mt=Le*-D;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(mt),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Re=Fe+Le,w=dt+Le,x=Ye-mt,O=$e+(oe-mt),J=Je*dt/w*Re,Q=be*dt/w*Re;X.projectionMatrix.makePerspective(x,O,J,Q,Re,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,_e=X.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),y.near=U.near=R.near=te,y.far=U.far=R.far=_e,(T!==y.near||A!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,A=y.far),R.layers.mask=X.layers.mask|2,U.layers.mask=X.layers.mask|4,y.layers.mask=R.layers.mask|U.layers.mask;let oe=X.parent,Ce=y.cameras;se(y,oe);for(let Ie=0;Ie<Ce.length;Ie++)se(Ce[Ie],oe);Ce.length===2?V(y,R,U):y.projectionMatrix.copy(R.projectionMatrix),ue(X,y,oe)};function ue(X,te,_e){_e===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Ee=null;function ze(X,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let oe=!1;_e.length!==y.cameras.length&&(y.cameras.length=0,oe=!0);for(let Ie=0;Ie<_e.length;Ie++){let Fe=_e[Ie],dt=null;if(p!==null)dt=p.getViewport(Fe);else{let be=u.getViewSubImage(d,Fe);dt=be.viewport,Ie===0&&(e.setRenderTargetTextures(E,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(E))}let Je=M[Ie];Je===void 0&&(Je=new Rt,Je.layers.enable(Ie),Je.viewport=new ct,M[Ie]=Je),Je.matrix.fromArray(Fe.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Fe.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(dt.x,dt.y,dt.width,dt.height),Ie===0&&(y.matrix.copy(Je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),oe===!0&&y.cameras.push(Je)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ie=u.getDepthInformation(_e[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let _e=0;_e<S.length;_e++){let oe=_[_e],Ce=S[_e];oe!==null&&Ce!==void 0&&Ce.update(oe,te,c||a)}Ee&&Ee(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let nt=new Nh;nt.setAnimationLoop(ze),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},Ti=new Rn,h0=new St;function u0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Uh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ot&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ot&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),S=E.envMap,_=E.envMapRotation;S&&(m.envMap.value=S,Ti.copy(_),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Ti)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let _=S.program;n.uniformBlockBinding(E,_)}function c(E,S){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",m));let k=S.program;n.updateUBOMapping(E,k);let C=e.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let S=u();E.__bindingPointIndex=S;let _=i.createBuffer(),k=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,k,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],_=E.uniforms,k=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,R=_.length;C<R;C++){let U=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,y=U.length;M<y;M++){let T=U[M];if(p(T,C,M,k)===!0){let A=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],F=0;for(let G=0;G<P.length;G++){let B=P[G],K=v(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,A+F,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,_,k){let C=E.value,R=S+"_"+_;if(k[R]===void 0)return typeof C=="number"||typeof C=="boolean"?k[R]=C:k[R]=C.clone(),!0;{let U=k[R];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return k[R]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(E){let S=E.uniforms,_=0,k=16;for(let R=0,U=S.length;R<U;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,T=M.length;y<T;y++){let A=M[y],P=Array.isArray(A.value)?A.value:[A.value];for(let F=0,G=P.length;F<G;F++){let B=P[F],K=v(B),V=_%k,se=V%K.boundary,ue=V+se;_+=se,ue!==0&&k-ue<K.storage&&(_+=k-ue),A.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=K.storage}}}let C=_%k;return C>0&&(_+=k-C),E.__size=_,E.__cache={},this}function v(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ta=class{constructor(e={}){let{canvas:t=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=fi,this.toneMappingExposure=1;let _=this,k=!1,C=0,R=0,U=null,M=-1,y=null,T=new ct,A=new ct,P=null,F=new qe(0),G=0,B=t.width,K=t.height,V=1,se=null,ue=null,Ee=new ct(0,0,B,K),ze=new ct(0,0,B,K),nt=!1,X=new Qs,te=!1,_e=!1,oe=new St,Ce=new St,Ie=new L,Fe=new ct,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function be(){return U===null?V:1}let D=n;function jt(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let N="webgl2";if(D=jt(N,b),D===null)throw jt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ye,$e,Le,mt,Re,w,x,O,J,Q,Y,Te,he,ge,Ke,ne,ve,Pe,De,xe,je,Ge,ft,I;function ce(){Ye=new Cm(D),Ye.init(),Ge=new a0(D,Ye),$e=new Mm(D,Ye,e,Ge),Le=new i0(D,Ye),$e.reverseDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),mt=new Pm(D),Re=new Gg,w=new r0(D,Ye,Le,Re,$e,Ge,mt),x=new wm(_),O=new Am(_),J=new kd(D),ft=new _m(D,J),Q=new Rm(D,J,mt,ft),Y=new Dm(D,Q,J,mt),De=new Im(D,$e,w),ne=new Sm(Re),Te=new $g(_,x,O,Ye,$e,ft,ne),he=new u0(_,Re),ge=new qg,Ke=new Kg(Ye),Pe=new ym(_,x,O,Le,Y,p,l),ve=new t0(_,Y,$e),I=new d0(D,mt,$e,Le),xe=new bm(D,Ye,mt),je=new Lm(D,Ye,mt),mt.programs=Te.programs,_.capabilities=$e,_.extensions=Ye,_.properties=Re,_.renderLists=ge,_.shadowMap=ve,_.state=Le,_.info=mt}ce();let q=new ol(_,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(B,K,!1))},this.getSize=function(b){return b.set(B,K)},this.setSize=function(b,N,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,K=N,t.width=Math.floor(b*V),t.height=Math.floor(N*V),H===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(B*V,K*V).floor()},this.setDrawingBufferSize=function(b,N,H){B=b,K=N,V=H,t.width=Math.floor(b*H),t.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,N,H,$){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,N,H,$),Le.viewport(T.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,N,H,$){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,N,H,$),Le.scissor(A.copy(ze).multiplyScalar(V).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){Le.setScissorTest(nt=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){ue=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(b=!0,N=!0,H=!0){let $=0;if(b){let z=!1;if(U!==null){let ie=U.texture.format;z=ie===Rl||ie===Cl||ie===Al}if(z){let ie=U.texture.type,fe=ie===Jn||ie===Di||ie===Zs||ie===ms||ie===El||ie===Tl,Me=Pe.getClearColor(),Se=Pe.getClearAlpha(),Ne=Me.r,Be=Me.g,we=Me.b;fe?(g[0]=Ne,g[1]=Be,g[2]=we,g[3]=Se,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ne,v[1]=Be,v[2]=we,v[3]=Se,D.clearBufferiv(D.COLOR,0,v))}else $|=D.COLOR_BUFFER_BIT}N&&($|=D.DEPTH_BUFFER_BIT),H&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),Ke.dispose(),Re.dispose(),x.dispose(),O.dispose(),Y.dispose(),ft.dispose(),I.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",tc),q.removeEventListener("sessionend",nc),_i.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let b=mt.autoReset,N=ve.enabled,H=ve.autoUpdate,$=ve.needsUpdate,z=ve.type;ce(),mt.autoReset=b,ve.enabled=N,ve.autoUpdate=H,ve.needsUpdate=$,ve.type=z}function de(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Oe(b){let N=b.target;N.removeEventListener("dispose",Oe),wt(N)}function wt(b){zt(b),Re.remove(b)}function zt(b){let N=Re.get(b).programs;N!==void 0&&(N.forEach(function(H){Te.releaseProgram(H)}),b.isShaderMaterial&&Te.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,$,z,ie){N===null&&(N=dt);let fe=z.isMesh&&z.matrixWorld.determinant()<0,Me=uu(b,N,H,$,z);Le.setMaterial($,fe);let Se=H.index,Ne=1;if($.wireframe===!0){if(Se=Q.getWireframeAttribute(H),Se===void 0)return;Ne=2}let Be=H.drawRange,we=H.attributes.position,tt=Be.start*Ne,pt=(Be.start+Be.count)*Ne;ie!==null&&(tt=Math.max(tt,ie.start*Ne),pt=Math.min(pt,(ie.start+ie.count)*Ne)),Se!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Se.count)):we!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,we.count));let gt=pt-tt;if(gt<0||gt===1/0)return;ft.setup(z,$,Me,H,Se);let Kt,it=xe;if(Se!==null&&(Kt=J.get(Se),it=je,it.setIndex(Kt)),z.isMesh)$.wireframe===!0?(Le.setLineWidth($.wireframeLinewidth*be()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(z.isLine){let Ae=$.linewidth;Ae===void 0&&(Ae=1),Le.setLineWidth(Ae*be()),z.isLineSegments?it.setMode(D.LINES):z.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else z.isPoints?it.setMode(D.POINTS):z.isSprite&&it.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)it.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ae=z._multiDrawStarts,Fn=z._multiDrawCounts,st=z._multiDrawCount,pn=Se?J.get(Se).bytesPerElement:1,Wi=Re.get($).currentProgram.getUniforms();for(let sn=0;sn<st;sn++)Wi.setValue(D,"_gl_DrawID",sn),it.render(Ae[sn]/pn,Fn[sn])}else if(z.isInstancedMesh)it.renderInstances(tt,gt,z.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Fn=Math.min(H.instanceCount,Ae);it.renderInstances(tt,gt,Fn)}else it.render(tt,gt)};function at(b,N,H){b.transparent===!0&&b.side===qn&&b.forceSinglePass===!1?(b.side=Ot,b.needsUpdate=!0,mr(b,N,H),b.side=pi,b.needsUpdate=!0,mr(b,N,H),b.side=qn):mr(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),f=Ke.get(H),f.init(N),S.push(f),H.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),b!==H&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let $=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let Me=ie[fe];at(Me,H,z),$.add(Me)}else at(ie,H,z),$.add(ie)}),S.pop(),f=null,$},this.compileAsync=function(b,N,H=null){let $=this.compile(b,N,H);return new Promise(z=>{function ie(){if($.forEach(function(fe){Re.get(fe).currentProgram.isReady()&&$.delete(fe)}),$.size===0){z(b);return}setTimeout(ie,10)}Ye.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let fn=null;function kn(b){fn&&fn(b)}function tc(){_i.stop()}function nc(){_i.start()}let _i=new Nh;_i.setAnimationLoop(kn),typeof self!="undefined"&&_i.setContext(self),this.setAnimationLoop=function(b){fn=b,q.setAnimationLoop(b),b===null?_i.stop():_i.start()},q.addEventListener("sessionstart",tc),q.addEventListener("sessionend",nc),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,U),f=Ke.get(b,S.length),f.init(N),S.push(f),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Ce),_e=this.localClippingEnabled,te=ne.init(this.clippingPlanes,_e),m=ge.get(b,E.length),m.init(),E.push(m),q.enabled===!0&&q.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&Ca(ie,N,-1/0,_.sortObjects)}Ca(b,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,ue),Je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Je&&Pe.addToRenderList(m,b),this.info.render.frame++,te===!0&&ne.beginShadows();let H=f.state.shadowsArray;ve.render(H,b,N),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ie=N.cameras;if(z.length>0)for(let fe=0,Me=ie.length;fe<Me;fe++){let Se=ie[fe];sc($,z,b,Se)}Je&&Pe.render(b);for(let fe=0,Me=ie.length;fe<Me;fe++){let Se=ie[fe];ic(m,b,Se,Se.viewport)}}else z.length>0&&sc($,z,b,N),Je&&Pe.render(b),ic(m,b,N);U!==null&&(w.updateMultisampleRenderTarget(U),w.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(_,b,N),ft.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],te===!0&&ne.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ca(b,N,H,$){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){$&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let fe=Y.update(b),Me=b.material;Me.visible&&m.push(b,fe,Me,H,Fe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){let fe=Y.update(b),Me=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Fe.copy(fe.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(Me)){let Se=fe.groups;for(let Ne=0,Be=Se.length;Ne<Be;Ne++){let we=Se[Ne],tt=Me[we.materialIndex];tt&&tt.visible&&m.push(b,fe,tt,H,Fe.z,we)}}else Me.visible&&m.push(b,fe,Me,H,Fe.z,null)}}let ie=b.children;for(let fe=0,Me=ie.length;fe<Me;fe++)Ca(ie[fe],N,H,$)}function ic(b,N,H,$){let z=b.opaque,ie=b.transmissive,fe=b.transparent;f.setupLightsView(H),te===!0&&ne.setGlobalState(_.clippingPlanes,H),$&&Le.viewport(T.copy($)),z.length>0&&pr(z,N,H),ie.length>0&&pr(ie,N,H),fe.length>0&&pr(fe,N,H),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function sc(b,N,H,$){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new jn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?nr:Jn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ie=f.state.transmissionRenderTarget[$.id],fe=$.viewport||T;ie.setSize(fe.z,fe.w);let Me=_.getRenderTarget();_.setRenderTarget(ie),_.getClearColor(F),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Je&&Pe.render(H);let Se=_.toneMapping;_.toneMapping=fi;let Ne=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),te===!0&&ne.setGlobalState(_.clippingPlanes,$),pr(b,H,$),w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let we=0,tt=N.length;we<tt;we++){let pt=N[we],gt=pt.object,Kt=pt.geometry,it=pt.material,Ae=pt.group;if(it.side===qn&&gt.layers.test($.layers)){let Fn=it.side;it.side=Ot,it.needsUpdate=!0,rc(gt,H,$,Kt,it,Ae),it.side=Fn,it.needsUpdate=!0,Be=!0}}Be===!0&&(w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie))}_.setRenderTarget(Me),_.setClearColor(F,G),Ne!==void 0&&($.viewport=Ne),_.toneMapping=Se}function pr(b,N,H){let $=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ie=b.length;z<ie;z++){let fe=b[z],Me=fe.object,Se=fe.geometry,Ne=$===null?fe.material:$,Be=fe.group;Me.layers.test(H.layers)&&rc(Me,N,H,Se,Ne,Be)}}function rc(b,N,H,$,z,ie){b.onBeforeRender(_,N,H,$,z,ie),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(_,N,H,$,b,ie),z.transparent===!0&&z.side===qn&&z.forceSinglePass===!1?(z.side=Ot,z.needsUpdate=!0,_.renderBufferDirect(H,N,$,z,b,ie),z.side=pi,z.needsUpdate=!0,_.renderBufferDirect(H,N,$,z,b,ie),z.side=qn):_.renderBufferDirect(H,N,$,z,b,ie),b.onAfterRender(_,N,H,$,z,ie)}function mr(b,N,H){N.isScene!==!0&&(N=dt);let $=Re.get(b),z=f.state.lights,ie=f.state.shadowsArray,fe=z.state.version,Me=Te.getParameters(b,z.state,ie,N,H),Se=Te.getProgramCacheKey(Me),Ne=$.programs;$.environment=b.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(b.isMeshStandardMaterial?O:x).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",Oe),Ne=new Map,$.programs=Ne);let Be=Ne.get(Se);if(Be!==void 0){if($.currentProgram===Be&&$.lightsStateVersion===fe)return oc(b,Me),Be}else Me.uniforms=Te.getUniforms(b),b.onBeforeCompile(Me,_),Be=Te.acquireProgram(Me,Se),Ne.set(Se,Be),$.uniforms=Me.uniforms;let we=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=ne.uniform),oc(b,Me),$.needsLights=fu(b),$.lightsStateVersion=fe,$.needsLights&&(we.ambientLightColor.value=z.state.ambient,we.lightProbe.value=z.state.probe,we.directionalLights.value=z.state.directional,we.directionalLightShadows.value=z.state.directionalShadow,we.spotLights.value=z.state.spot,we.spotLightShadows.value=z.state.spotShadow,we.rectAreaLights.value=z.state.rectArea,we.ltc_1.value=z.state.rectAreaLTC1,we.ltc_2.value=z.state.rectAreaLTC2,we.pointLights.value=z.state.point,we.pointLightShadows.value=z.state.pointShadow,we.hemisphereLights.value=z.state.hemi,we.directionalShadowMap.value=z.state.directionalShadowMap,we.directionalShadowMatrix.value=z.state.directionalShadowMatrix,we.spotShadowMap.value=z.state.spotShadowMap,we.spotLightMatrix.value=z.state.spotLightMatrix,we.spotLightMap.value=z.state.spotLightMap,we.pointShadowMap.value=z.state.pointShadowMap,we.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Be,$.uniformsList=null,Be}function ac(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=us.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function oc(b,N){let H=Re.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function uu(b,N,H,$,z){N.isScene!==!0&&(N=dt),w.resetTextureUnits();let ie=N.fog,fe=$.isMeshStandardMaterial?N.environment:null,Me=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bs,Se=($.isMeshStandardMaterial?O:x).get($.envMap||fe),Ne=$.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),we=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,pt=!!H.morphAttributes.color,gt=fi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(gt=_.toneMapping);let Kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=Kt!==void 0?Kt.length:0,Ae=Re.get($),Fn=f.state.lights;if(te===!0&&(_e===!0||b!==y)){let cn=b===y&&$.id===M;ne.setState($,b,cn)}let st=!1;$.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Fn.state.version||Ae.outputColorSpace!==Me||z.isBatchedMesh&&Ae.batching===!1||!z.isBatchedMesh&&Ae.batching===!0||z.isBatchedMesh&&Ae.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ae.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ae.instancing===!1||!z.isInstancedMesh&&Ae.instancing===!0||z.isSkinnedMesh&&Ae.skinning===!1||!z.isSkinnedMesh&&Ae.skinning===!0||z.isInstancedMesh&&Ae.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ae.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ae.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ae.instancingMorph===!1&&z.morphTexture!==null||Ae.envMap!==Se||$.fog===!0&&Ae.fog!==ie||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ne.numPlanes||Ae.numIntersection!==ne.numIntersection)||Ae.vertexAlphas!==Ne||Ae.vertexTangents!==Be||Ae.morphTargets!==we||Ae.morphNormals!==tt||Ae.morphColors!==pt||Ae.toneMapping!==gt||Ae.morphTargetsCount!==it)&&(st=!0):(st=!0,Ae.__version=$.version);let pn=Ae.currentProgram;st===!0&&(pn=mr($,N,z));let Wi=!1,sn=!1,ks=!1,vt=pn.getUniforms(),Tn=Ae.uniforms;if(Le.useProgram(pn.program)&&(Wi=!0,sn=!0,ks=!0),$.id!==M&&(M=$.id,sn=!0),Wi||y!==b){Le.buffers.depth.getReversed()?(oe.copy(b.projectionMatrix),vd(oe),xd(oe),vt.setValue(D,"projectionMatrix",oe)):vt.setValue(D,"projectionMatrix",b.projectionMatrix),vt.setValue(D,"viewMatrix",b.matrixWorldInverse);let ii=vt.map.cameraPosition;ii!==void 0&&ii.setValue(D,Ie.setFromMatrixPosition(b.matrixWorld)),$e.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,sn=!0,ks=!0)}if(z.isSkinnedMesh){vt.setOptional(D,z,"bindMatrix"),vt.setOptional(D,z,"bindMatrixInverse");let cn=z.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),vt.setValue(D,"boneTexture",cn.boneTexture,w))}z.isBatchedMesh&&(vt.setOptional(D,z,"batchingTexture"),vt.setValue(D,"batchingTexture",z._matricesTexture,w),vt.setOptional(D,z,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",z._indirectTexture,w),vt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",z._colorsTexture,w));let Fs=H.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&De.update(z,H,pn),(sn||Ae.receiveShadow!==z.receiveShadow)&&(Ae.receiveShadow=z.receiveShadow,vt.setValue(D,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tn.envMap.value=Se,Tn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(Tn.envMapIntensity.value=N.environmentIntensity),sn&&(vt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ae.needsLights&&du(Tn,ks),ie&&$.fog===!0&&he.refreshFogUniforms(Tn,ie),he.refreshMaterialUniforms(Tn,$,V,K,f.state.transmissionRenderTarget[b.id]),us.upload(D,ac(Ae),Tn,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(us.upload(D,ac(Ae),Tn,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(D,"center",z.center),vt.setValue(D,"modelViewMatrix",z.modelViewMatrix),vt.setValue(D,"normalMatrix",z.normalMatrix),vt.setValue(D,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let cn=$.uniformsGroups;for(let ii=0,si=cn.length;ii<si;ii++){let lc=cn[ii];I.update(lc,pn),I.bind(lc,pn)}}return pn}function du(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function fu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,N,H){Re.get(b.texture).__webglTexture=N,Re.get(b.depthTexture).__webglTexture=H;let $=Re.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=H===void 0,$.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let H=Re.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,H=0){U=b,C=N,R=H;let $=!0,z=null,ie=!1,fe=!1;if(b){let Se=Re.get(b);if(Se.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Se.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Se.__hasExternalTextures)w.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let we=b.depthTexture;if(Se.__boundDepthTexture!==we){if(we!==null&&Re.has(we)&&(b.width!==we.image.width||b.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}let Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let Be=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?z=Be[N][H]:z=Be[N],ie=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?z=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[H]:z=Be,T.copy(b.viewport),A.copy(b.scissor),P=b.scissorTest}else T.copy(Ee).multiplyScalar(V).floor(),A.copy(ze).multiplyScalar(V).floor(),P=nt;if(Le.bindFramebuffer(D.FRAMEBUFFER,z)&&$&&Le.drawBuffers(b,z),Le.viewport(T),Le.scissor(A),Le.setScissorTest(P),ie){let Se=Re.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,H)}else if(fe){let Se=Re.get(b.texture),Ne=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,H||0,Ne)}M=-1},this.readRenderTargetPixels=function(b,N,H,$,z,ie,fe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){Le.bindFramebuffer(D.FRAMEBUFFER,Me);try{let Se=b.texture,Ne=Se.format,Be=Se.type;if(!$e.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-$&&H>=0&&H<=b.height-z&&D.readPixels(N,H,$,z,Ge.convert(Ne),Ge.convert(Be),ie)}finally{let Se=U!==null?Re.get(U).__webglFramebuffer:null;Le.bindFramebuffer(D.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,$,z,ie,fe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){let Se=b.texture,Ne=Se.format,Be=Se.type;if(!$e.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-$&&H>=0&&H<=b.height-z){Le.bindFramebuffer(D.FRAMEBUFFER,Me);let we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),D.readPixels(N,H,$,z,Ge.convert(Ne),Ge.convert(Be),0);let tt=U!==null?Re.get(U).__webglFramebuffer:null;Le.bindFramebuffer(D.FRAMEBUFFER,tt);let pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await gd(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer(we),D.deleteSync(pt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,H=0){b.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let $=Math.pow(2,-H),z=Math.floor(b.image.width*$),ie=Math.floor(b.image.height*$),fe=N!==null?N.x:0,Me=N!==null?N.y:0;w.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,fe,Me,z,ie),Le.unbindTexture()},this.copyTextureToTexture=function(b,N,H=null,$=null,z=0){b.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],N=arguments[2],z=arguments[3]||0,H=null);let ie,fe,Me,Se,Ne,Be,we,tt,pt,gt=b.isCompressedTexture?b.mipmaps[z]:b.image;H!==null?(ie=H.max.x-H.min.x,fe=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,Se=H.min.x,Ne=H.min.y,Be=H.isBox3?H.min.z:0):(ie=gt.width,fe=gt.height,Me=gt.depth||1,Se=0,Ne=0,Be=0),$!==null?(we=$.x,tt=$.y,pt=$.z):(we=0,tt=0,pt=0);let Kt=Ge.convert(N.format),it=Ge.convert(N.type),Ae;N.isData3DTexture?(w.setTexture3D(N,0),Ae=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Ae=D.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Fn=D.getParameter(D.UNPACK_ROW_LENGTH),st=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pn=D.getParameter(D.UNPACK_SKIP_PIXELS),Wi=D.getParameter(D.UNPACK_SKIP_ROWS),sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,gt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Se),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);let ks=b.isDataArrayTexture||b.isData3DTexture,vt=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Tn=Re.get(b),Fs=Re.get(N),cn=Re.get(Tn.__renderTarget),ii=Re.get(Fs.__renderTarget);Le.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Me;si++)ks&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,z,Be+si),b.isDepthTexture?(vt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,z,pt+si),D.blitFramebuffer(Se,Ne,ie,fe,we,tt,ie,fe,D.DEPTH_BUFFER_BIT,D.NEAREST)):vt?D.copyTexSubImage3D(Ae,z,we,tt,pt+si,Se,Ne,ie,fe):D.copyTexSubImage2D(Ae,z,we,tt,pt+si,Se,Ne,ie,fe);Le.bindFramebuffer(D.READ_FRAMEBUFFER,null),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vt?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ae,z,we,tt,pt,ie,fe,Me,Kt,it,gt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,z,we,tt,pt,ie,fe,Me,Kt,gt.data):D.texSubImage3D(Ae,z,we,tt,pt,ie,fe,Me,Kt,it,gt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,we,tt,ie,fe,Kt,it,gt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,we,tt,gt.width,gt.height,Kt,gt.data):D.texSubImage2D(D.TEXTURE_2D,z,we,tt,ie,fe,Kt,it,gt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Fn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),z===0&&N.generateMipmaps&&D.generateMipmap(Ae),Le.unbindTexture()},this.copyTextureToTexture3D=function(b,N,H=null,$=null,z=0){return b.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,$=arguments[1]||null,b=arguments[2],N=arguments[3],z=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,H,$,z)},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Le.unbindTexture()},this.resetState=function(){C=0,R=0,U=null,Le.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pn=class extends on{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class i extends Kn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(p,2));function E(){let _=new L,k=new L,C=0,R=(t-e)/n;for(let U=0;U<=r;U++){let M=[],y=U/r,T=y*(t-e)+e;for(let A=0;A<=s;A++){let P=A/s,F=P*l+o,G=Math.sin(F),B=Math.cos(F);k.x=T*G,k.y=-y*n+m,k.z=T*B,u.push(k.x,k.y,k.z),_.set(G,R,B).normalize(),d.push(_.x,_.y,_.z),p.push(P,1-y),M.push(g++)}v.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let y=v[M][U],T=v[M+1][U],A=v[M+1][U+1],P=v[M][U+1];(e>0||M!==0)&&(h.push(y,T,P),C+=3),(t>0||M!==r-1)&&(h.push(T,A,P),C+=3)}c.addGroup(f,C,0),f+=C}function S(_){let k=g,C=new He,R=new L,U=0,M=_===!0?e:t,y=_===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let T=g;for(let A=0;A<=s;A++){let F=A/s*l+o,G=Math.cos(F),B=Math.sin(F);R.x=M*B,R.y=m*y,R.z=M*G,u.push(R.x,R.y,R.z),d.push(0,y,0),C.x=G*.5+.5,C.y=B*.5*y+.5,p.push(C.x,C.y),g++}for(let A=0;A<s;A++){let P=k+A,F=T+A;_===!0?h.push(F,F+1,P):h.push(F+1,F,P),U+=3}c.addGroup(f,U,_===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var er=class i extends Kn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(v,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yt=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function kr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function f0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ll=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-n;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,E=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let k=0;k!==o;++k)r[k]=f*a[h+k]+E*a[c+k]+S*a[l+k]+_*a[u+k];return r}},cl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Wo;var zi=class extends Sn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=$r;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Sn{};ul.prototype.ValueTypeName="color";var dl=class extends Sn{};dl.prototype.ValueTypeName="number";var fl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends Sn{InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Sn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=$r;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Sn{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},p0=new ml,gl=class{constructor(e){this.manager=e!==void 0?e:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sa=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},io=new St,hh=new L,uh=new L,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dh=new St,$s=new L,so=new L,vl=class extends ra{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),so.copy(n.position),so.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(so),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh)}},aa=class extends tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xl=class extends ra{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var la=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=fh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function fh(){return performance.now()}var Il="\\[\\]\\.:\\/",m0=new RegExp("["+Il+"]","g"),Dl="[^"+Il+"]",g0="[^"+Il.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Dl),x0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),b0=new RegExp("^"+v0+x0+y0+_0+"$"),M0=["material","materials","bones","map"],yl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=yl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X0=new Float32Array(1);var ph=new St,ca=class{constructor(e,t,n=0,s=1/0){this.ray=new Yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(e,t=!0,n=[]){return _l(e,this,n,t),n.sort(mh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_l(e[s],this,n,t);return n.sort(mh),n}};function mh(i,e){return i.distance-e.distance}function _l(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_l(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);var Ze=(i,e=document)=>e.querySelector(i),It=(i,e=document)=>[...e.querySelectorAll(i)],Zt=(i,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${i}"/></svg>`,Vh={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},Nl='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path class="talk-w1" d="M16.5 6.5a3.5 3.5 0 0 1 0 4"/><path class="talk-w2" d="M19 4.5a7 7 0 0 1 0 8"/></svg>';function S0(){if(Ze("#i-play"))return;let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.innerHTML=Object.entries(Vh).map(([t,n])=>`<symbol id="i-${t}" viewBox="0 0 24 24">${n}</symbol>`).join(""),document.body.prepend(e)}function w0(){let i=(e,t)=>It(e).forEach(n=>{let s=n.querySelector("svg");s&&(s.outerHTML=Zt(t))});It("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=Nl}),i(".nci-prev, #nc-prev","prev"),i(".nci-next, #nc-next","next"),i(".nci-stop, #nc-stop","stop"),i(".narr-text-btn","text"),i(".gear-btn","gear"),It(".nci-toggle, #nc-toggle").forEach(e=>{It("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",Zt("pause","i-pause")+Zt("play","i-play"))}),It("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var E0={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function Bh(i){for(let e of[...i.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",s="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=E0[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(s="forward",t=t.slice(0,a.index)),!n&&!s)continue;let o=document.createElement("span");o.innerHTML=(n?Zt(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),s){let c=document.createElement("span");c.innerHTML=(t?" ":"")+Zt(s),l.push(...c.childNodes)}e.replaceWith(...l)}}function Ul(i){if(i.nodeType!==1&&(i=i.parentElement),!i)return;let e=i.closest("button");e&&Bh(e),i.querySelectorAll&&i.querySelectorAll("button").forEach(Bh)}function Hh(i,e){S0(),w0(),Ul(document.body),new MutationObserver(A=>{for(let P of A)P.type==="characterData"?Ul(P.target):P.addedNodes.forEach(F=>{(F.nodeType===1||F.parentElement&&F.parentElement.closest("button"))&&Ul(F)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=Ze("#side-nav"),s=Ze("#nav-tabs"),r=Ze("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${Nl}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${Zt("more")}</button></div>`),s.setAttribute("aria-label","Sections de la formation"),s.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${Zt("close")}</button></div><p class="nd-title">${e.title||""}</p>`),s.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.png" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let A=Ze(`.tabs button[data-tab="${e.machine}"] .ico`);return A?A.innerHTML:Zt("gear")})(),o=(()=>{let A=Ze(`.tabs button[data-tab="${e.practice}"] .ico`);return A?A.innerHTML:Zt("gamepad")})(),l=(()=>{let A=Ze('.tabs button[data-tab="home"] .ico');return A?A.innerHTML:""})(),c=A=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Vh[A]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${Nl}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${Zt("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${Zt("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${Zt("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${Zt("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${Zt("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${Zt("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(Ze(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=Ze("#m-sheet"),u=Ze("#ab-more"),d=Ze("#narr-dock"),p=Ze("#nc-inline"),g=p?{parent:p.parentNode,next:p.nextSibling}:null,v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,m=()=>{let A=Ze(".menu-main");A&&i.mode==="menu"&&A.scrollTo({top:0,behavior:v()?"auto":"smooth"})},f=A=>{t.classList.toggle("nav-open",A),r.setAttribute("aria-expanded",String(A)),A&&(s.tabIndex=-1,s.focus({preventScroll:!0}))},E=A=>{let P=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",A),h.hidden=!A,u.setAttribute("aria-expanded",String(A)),A?(S(),h.tabIndex=-1,h.focus({preventScroll:!0})):P&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(i.setNavOpen){let A=i.setNavOpen.bind(i);i.setNavOpen=P=>{A(P),f(P)}}function S(){let A=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==A&&t.classList.toggle("phone-ui",A);let P=Ze(".tabs button[data-tab].active"),F=Ze(".ab-sec",n),G=Ze(".ab-kicker",n);if(P){let be=(Ze(".step-n",P)||{}).textContent||"",D=[...P.childNodes].filter($e=>$e.nodeType===3).map($e=>$e.textContent).join("").trim(),jt=It(".tabs button[data-tab] .step-n").filter($e=>/\d/.test($e.textContent)).length;F.textContent!==D&&(F.textContent=D);let Ye=be?`\xC9tape ${be} sur ${jt}`:e.kicker;G.textContent!==Ye&&(G.textContent=Ye)}else i.currentTab==="help"&&F.textContent!=="Outils et r\xE9glages"&&(F.textContent="Outils et r\xE9glages",G.textContent=e.kicker);let B=It(".tabs button[data-tab]").filter(be=>be.dataset.tab!=="home"),K=B.length?Math.round(100*B.filter(be=>be.classList.contains("visited")).length/B.length):0,V=Ze(".ab-prog",n);V.getAttribute("aria-valuenow")!==String(K)&&(V.setAttribute("aria-valuenow",String(K)),V.firstElementChild.style.width=`${K}%`);let se=P?P.dataset.tab:i.currentTab,ue=se==="home"||se===e.machine||se==="help"?se:e.practiceTabs.includes(se)?e.practice:"cours";It("#m-tabbar [data-tb]").forEach(be=>{let D=be.dataset.tb===ue;be.classList.contains("on")!==D&&(be.classList.toggle("on",D),D?be.setAttribute("aria-current","page"):be.removeAttribute("aria-current"))});let Ee=Ze("#voice-btn"),ze=Ee?!Ee.classList.contains("off"):!1;It(".ab-voice").forEach(be=>{be.classList.contains("off")===ze&&(be.classList.toggle("off",!ze),be.setAttribute("aria-pressed",String(ze)))}),It(".ms-voice").forEach(be=>{be.getAttribute("aria-checked")!==String(ze)&&be.setAttribute("aria-checked",String(ze))});let nt=Ze("#mode-badge"),X=nt?/Individuel/.test(nt.textContent):!1,te=X?"Individuel":"En classe",_e=X?"L'\xE9l\xE8ve ouvre les \xE9tapes dans l'ordre.":"Toutes les \xE9tapes sont ouvertes.";It(".ms-mode .ms-val").forEach(be=>{be.textContent!==te&&(be.textContent=te)}),It(".ms-mode .ms-mode-sub").forEach(be=>{be.textContent!==_e&&(be.textContent=_e)});let oe=Ze("#menu .tt-pct");oe&&It(".ms-pct").forEach(be=>{be.innerHTML!==oe.innerHTML&&(be.innerHTML=oe.innerHTML)});let Ce=Ze("#menu .tt-a-down"),Ie=Ze("#menu .tt-a-up");It(".ms-a-down").forEach(be=>{Ce&&be.disabled!==Ce.disabled&&(be.disabled=Ce.disabled)}),It(".ms-a-up").forEach(be=>{Ie&&be.disabled!==Ie.disabled&&(be.disabled=Ie.disabled)});let Fe=!1,dt=Ze(".menu-main"),Je=Ze("#menu");if(A&&i.mode==="menu"&&Je&&!Je.classList.contains("hidden")&&dt){let be=Ze(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");be&&be.offsetParent!==null&&(Fe=be.getBoundingClientRect().bottom>dt.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Fe&&t.classList.toggle("ab-top",Fe),_(A)}function _(A){if(!p)return;let P=i.mode==="menu"&&!Ze("#menu").classList.contains("hidden"),F=A?Ze(".ab-actions",n):P?g.parent:d,G=!p.classList.contains("hidden");d.classList.contains("on")!==(F===d&&G)&&d.classList.toggle("on",F===d&&G),p.parentNode!==F&&(F===g.parent?F.insertBefore(p,g.next):F.insertBefore(p,F.firstChild));let B=p.classList.contains("paused");if(It(".voice-btn, .ab-voice").forEach(K=>{let V=G&&!B;K.classList.contains("speaking")!==V&&K.classList.toggle("speaking",V)}),F===d&&G){let K="",V=Ze("#xp-right");if(i.mode==="explore"&&V&&V.offsetParent!==null){let se=V.getBoundingClientRect(),ue=d.getBoundingClientRect();se.width>0&&se.top<ue.bottom+6&&se.left<ue.right+6&&se.right>ue.left-6&&(K=`${Math.round(innerWidth-se.left+12)}px`)}d.style.right!==K&&(d.style.right=K)}}let k=0,C=()=>{k||(k=requestAnimationFrame(()=>{k=0,S()}))},R=new MutationObserver(C);R.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let U=Ze("#menu .top-tools");U&&R.observe(U,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",C);let M=Ze(".menu-main");M&&M.addEventListener("scroll",C,{passive:!0}),It("[data-nav-close]").forEach(A=>A.addEventListener("click",()=>i.setNavOpen?i.setNavOpen(!1):f(!1))),u.addEventListener("click",A=>{A.stopPropagation(),f(!1),E(!t.classList.contains("sheet-open"))}),Ze("#m-scrim").addEventListener("click",()=>{i.setNavOpen?i.setNavOpen(!1):f(!1),E(!1)}),It("[data-sheet-close]",h).forEach(A=>A.addEventListener("click",()=>E(!1))),document.addEventListener("keydown",A=>{A.key==="Escape"&&t.classList.contains("sheet-open")&&(A.stopPropagation(),E(!1))},!0),Ze(".ab-title",n).addEventListener("click",m),It("#m-tabbar [data-tb]").forEach(A=>A.addEventListener("click",P=>{P.stopPropagation(),E(!1);let F=A.dataset.tb;if(F==="cours"){let G=!t.classList.contains("nav-open");i.setNavOpen?i.setNavOpen(G):f(G);return}if(i.setNavOpen?i.setNavOpen(!1):f(!1),F===i.currentTab&&i.mode==="menu"){m();return}i.selectTab(F)}));let y=(A,P,F)=>{let G=null,B=0;P.style.touchAction="none",P.addEventListener("pointerdown",V=>{V.target.closest("button")||V.button>0||(G=V.clientY,B=0,A.style.transition="none",P.setPointerCapture(V.pointerId))}),P.addEventListener("pointermove",V=>{G!=null&&(B=Math.max(0,V.clientY-G),A.style.transform=`translateY(${B}px)`)});let K=()=>{G!=null&&(G=null,A.style.transition="",A.style.transform="",B>70&&F())};P.addEventListener("pointerup",K),P.addEventListener("pointercancel",K)},T=()=>i.setNavOpen?i.setNavOpen(!1):f(!1);if(y(h,Ze(".ms-grip",h),()=>E(!1)),y(h,Ze(".ms-head",h),()=>E(!1)),y(s,Ze(".nd-grip",s),T),y(s,Ze(".nd-head",s),T),M&&e.slide){let A=null,P=null;M.addEventListener("touchstart",G=>{P=G.target.closest(".sec-slide");let B=G.touches.length===1?G.touches[0].clientX:-1;A=P&&B>24&&B<innerWidth-24&&!G.target.closest("button, a, input, select")?{x:B,y:G.touches[0].clientY,dir:null}:null},{passive:!0}),M.addEventListener("touchmove",G=>{if(!A||G.touches.length!==1)return;let B=G.touches[0].clientX-A.x,K=G.touches[0].clientY-A.y;!A.dir&&Math.hypot(B,K)>8&&(A.dir=Math.abs(B)>Math.abs(K)?"x":"y"),!(A.dir!=="x"||v())&&(P.style.transition="none",P.style.transform=`translateX(${B}px)`)},{passive:!0});let F=G=>{if(!A)return;let B=G.changedTouches&&G.changedTouches[0],K=B?B.clientX-A.x:0,V=B?B.clientY-A.y:0;A=null,P.style.transition=v()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",P.style.transform="",Math.abs(K)>=50&&Math.abs(K)>=1.5*Math.abs(V)&&e.slide(K<0?1:-1)};M.addEventListener("touchend",F,{passive:!0}),M.addEventListener("touchcancel",F,{passive:!0})}return S(),{sync:S,setSheet:E}}var fa=class extends ys{constructor(){super();let e=new Mn;e.deleteAttribute("uv");let t=new Yt({side:Ot}),n=new Yt,s=new aa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ke(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ke(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ke(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ke(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ke(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ke(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ke(e,ws(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ke(e,ws(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ke(e,ws(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new ke(e,ws(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new ke(e,ws(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ke(e,ws(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ws(i){let e=new bn;return e.color.setScalar(i),e}var $h="0.3.0";var re={cab:15330543,cabDark:2830390,frame:1908772,crane:12597547,craneDark:9316896,steel:9278619,rubber:1447963,rim:12107460,deck:7035461,wood:12160338,glass:2240829,yellow:15906565,black:1118997,hose:1052947,chrome:13225683,grey:7173243},In=.95,sr=1.42,Es=.85,dn=2,vi=2.3,Gh=6.2,Wh=4,T0=1.55,Et={stabH:0,stabV:0,slew:0,a1:1.15,a2:-2.72,ext:0,drop:.25},Bt={stabH:1,stabV:1,slew:1.25,a1:.75,a2:-.55,ext:.5,drop:3.6};function A0(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((d,p)=>{let g=o?o[p]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(d,e/2,t/(h+1)*(p+1))});let u=new Pn(l);return u.colorSpace=Ct,u.anisotropy=4,u}function C0(i){let e=document.createElement("canvas");e.width=512,e.height=320;let t=e.getContext("2d");t.fillStyle="#fbfaf7",t.fillRect(0,0,512,320),t.strokeStyle="#16181b",t.lineWidth=6,t.strokeRect(3,3,506,314),t.fillStyle="#16181b",t.font="700 40px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("TABLEAU DE CHARGE",256,46),t.font="600 26px Barlow Condensed, Arial Narrow, sans-serif";let n=i.length,s=470/n;i.forEach(([a,o],l)=>{let c=21+l*s;t.strokeStyle="#16181b",t.lineWidth=2,t.strokeRect(c,80,s,200),t.save(),t.translate(c+s/2,180),t.rotate(-Math.PI/2),t.fillText(`${a} m : ${o} kg`,0,8),t.restore()});let r=new Pn(e);return r.colorSpace=Ct,r}var pa=class{constructor(e,t=[]){this.scene=e,this.parts={},this.root=new yt,e.add(this.root),this.chartRows=t,this.buildChassis(),this.buildCab(),this.buildDeck(),this.buildStabilizers(),this.buildCrane(),this.buildControls(),this.state={...Et},this.target={...Et},this.limit="off",this.update(0,0)}mat(e,t={}){var n,s,r,a,o;return new Yt({color:e,roughness:(n=t.roughness)!=null?n:.6,metalness:(s=t.metalness)!=null?s:.2,map:t.map||null,transparent:!!t.transparent,opacity:(r=t.opacity)!=null?r:1,emissive:(a=t.emissive)!=null?a:0,emissiveIntensity:(o=t.ei)!=null?o:1})}reg(e,...t){e&&(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=new ke(new Mn(e,t,n),this.mat(s,h));return u.position.set(o,l,c),u.castShadow=h.shadow!==!1,u.receiveShadow=!0,a.add(u),this.reg(r,u),u}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var d;let u=new ke(new Ni((d=h.r2)!=null?d:e,e,t,h.seg||20),this.mat(n,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),this.reg(s,u),u}rod(e,t,n,s,r={}){let a=new ke(new Ni(e,e,1,r.seg||14),this.mat(t,r));return a.castShadow=!0,s.add(a),this.reg(n,a),a}setBetween(e,t,n){let s=n.clone().sub(t),r=Math.max(.001,s.length());e.position.copy(t).addScaledVector(s,.5),e.scale.set(1,r,1),e.quaternion.setFromUnitVectors(new L(0,1,0),s.normalize())}buildChassis(){let e=this.root;for(let n of[-1,1])this.box(9.3,.28,.1,re.frame,"chassis",e,-.3,.92,n*.45,{metalness:.4});for(let n of[4,2.3,.4,-1.6,-3.1,-4.6])this.box(.12,.2,.9,re.frame,"chassis",e,n,.92,0);this.box(.22,.32,2.4,re.chrome,"cabine",e,4.62,.78,0,{metalness:.7,roughness:.3});let t=(n,s,r)=>{this.cyl(.52,.3,re.rubber,r,e,n,.52,s,"z",{roughness:.9,metalness:0,seg:28}),this.cyl(.3,.32,re.rim,r,e,n,.52,s,"z",{metalness:.6,roughness:.35,seg:20})};for(let n of[-1,1]){t(3.45,n*1.02,"chassis");for(let s of[-2.35,-3.7])t(s,n*.84,"chassis"),t(s,n*1.16,"chassis")}for(let n of[3.45,-2.35,-3.7])this.cyl(.07,2.1,re.frame,"chassis",e,n,.52,0,"z");for(let n of[-1,1])this.box(2.6,.06,.72,re.black,"plateau",e,-3,1.18,n*1);this.box(.9,.5,.45,re.crane,"reservoir",e,-.9,.8,.78),this.cyl(.06,.08,re.black,"reservoir",e,-1.1,1.08,.78,"y"),this.cyl(.3,.9,re.chrome,"cabine",e,-.95,.75,-.82,"x",{metalness:.7,roughness:.3})}buildCab(){let e=this.root,t=new yt;e.add(t),this.box(1.4,.75,1.9,re.cab,"cabine",t,3.85,1.48,0),this.box(.06,.62,1.1,re.chrome,"cabine",t,4.57,1.45,0,{metalness:.7,roughness:.3});for(let a of[-1,1])this.box(.05,.16,.3,16774864,"cabine",t,4.57,1.3,a*.78,{emissive:3814176});for(let a of[-1,1])this.box(1.3,.1,.45,re.cab,"cabine",t,3.5,1.12,a*1.05);this.box(1.6,1.85,2.3,re.cab,"cabine",t,2.35,2,0),this.box(1.62,.12,2.32,re.cabDark,"cabine",t,2.35,1.1,0);let n=this.box(.04,.78,2.1,re.glass,"cabine",t,3.17,2.45,0,{metalness:.3,roughness:.15});n.rotation.z=.2;for(let a of[-1,1])this.box(.9,.7,.03,re.glass,"cabine",t,2.55,2.45,a*1.16,{metalness:.3,roughness:.15});for(let a of[-1,1])this.box(.04,.35,.18,re.black,"cabine",t,3.15,2.4,a*1.45),this.box(.3,.03,.03,re.black,"cabine",t,3.05,2.55,a*1.3);let s=new yt;s.position.set(2.85,1.95,-.48),s.rotation.z=-.55,t.add(s),this.cyl(.03,.5,re.black,"cabine",s,0,-.25,0,"y");let r=new ke(new er(.2,.025,8,24),this.mat(re.black));r.rotation.x=Math.PI/2,s.add(r),this.reg("cabine",r);for(let a of[-1,1])for(let o of[.55,.9])this.box(.45,.04,.22,re.steel,"cabine",t,2.5,o,a*1.12,{metalness:.6});this.cyl(.07,1.6,re.chrome,"cabine",t,1.47,2.4,.95,"y",{metalness:.7,roughness:.3})}buildDeck(){let e=this.root;this.box(5.2,.12,2.45,re.deck,"plateau",e,-2.3,1.32,0,{roughness:.85});for(let t of[-1,1])this.box(5.2,.2,.08,re.frame,"plateau",e,-2.3,1.22,t*1.22);this.box(.08,.9,2.3,re.steel,"plateau",e,.25,1.85,0,{metalness:.5});for(let t of[-2,-3.4])this.box(1.1,.12,1.1,re.wood,"plateau",e,t,1.44,0),this.box(1,.75,1,10331046,"plateau",e,t,1.88,0,{roughness:.95}),this.box(.03,.02,2.48,re.yellow,"plateau",e,t,2.27,0,{shadow:!1});for(let t of[-1,1]){for(let n of[.5,.92])this.box(.4,.04,.22,re.steel,"acces",e,-.15,n,t*1.33,{metalness:.6});for(let n of[.07,-.37])this.box(.04,1,.04,re.frame,"acces",e,n,.75,t*1.43);this.box(.04,.7,.04,re.yellow,"acces",e,.12,1.75,t*1.2)}}buildStabilizers(){let e=this.root;this.stabs=[];for(let[t,n]of[[In,"embase"],[-4.6,"chassis"]]){this.box(.38,.32,2.3,re.crane,n,e,t,1,0);for(let s of[-1,1]){let r=new yt;e.add(r),r.userData={x:t,s},this.box(.3,.24,1.9,re.craneDark,"stab",r,0,0,-s*.6),this.box(.34,.34,.3,re.crane,"stab",r,0,.04,s*.3);let a=this.cyl(.09,1,re.crane,"verinstab",r,0,.05,s*.3,"y"),o=new yt;r.add(o),this.cyl(.055,.85,re.chrome,"verinstab",o,0,-.475,0,"y",{metalness:.8,roughness:.25}),this.cyl(.2,.06,re.frame,"patins",o,0,-.92,0,"y",{seg:24}),o.position.set(0,-.1,s*.3);let l=this.box(.55,.08,.55,4147794,"calage",e,t,.04,0,{roughness:.8});this.stabs.push({arm:r,leg:o,barrel:a,crib:l,x:t,s})}}}buildCrane(){let e=this.root;this.box(.9,.3,.9,re.crane,"embase",e,In,1.27,0),this.cyl(.42,.12,re.frame,"couronne",e,In,sr-.02,0,"y",{metalness:.5,seg:32});for(let h=0;h<12;h++){let u=h/12*Math.PI*2;this.cyl(.03,.05,re.steel,"couronne",e,In+Math.cos(u)*.36,sr+.05,Math.sin(u)*.36,"y",{metalness:.7})}let t=this.slew=new yt;t.position.set(In,sr,0),e.add(t);let n=this.arm=new yt;n.rotation.y=Math.PI,t.add(n),this.cyl(.4,.14,re.crane,"colonne",n,0,.07,0,"y",{seg:32}),this.box(.5,Es,.5,re.crane,"colonne",n,0,Es/2,0);for(let h of[-1,1])this.box(.42,.45,.06,re.craneDark,"colonne",n,.12,Es-.05,h*.22);this.cyl(.07,.56,re.steel,"colonne",n,.12,Es-.05,0,"z",{metalness:.7});let s=this.boom1=new yt;s.position.set(.12,Es-.05,0),n.add(s),this.box(dn+.2,.36,.32,re.crane,"fleche1",s,dn/2,0,0);for(let h of[-1,1])this.box(.4,.5,.05,re.craneDark,"fleche1",s,dn,.02,h*.18);this.cyl(.06,.42,re.steel,"fleche1",s,dn,0,0,"z",{metalness:.7}),this.box(dn-.6,.04,.04,re.hose,"boyaux",s,dn/2,.06,.19,{shadow:!1}),this.box(dn-.6,.04,.04,re.hose,"boyaux",s,dn/2,-.04,.19,{shadow:!1});let r=this.boom2=new yt;r.position.set(dn,0,0),s.add(r);let a=.34;this.box(vi+.25,.3,.28,re.crane,"fleche2",r,vi/2-.1,a,0);for(let h of[-1,1])this.box(.5,.5,.05,re.craneDark,"fleche2",r,.05,a*.5,h*.17);this.box(vi-.4,.04,.04,re.hose,"boyaux",r,vi/2,a+.05,.16,{shadow:!1}),this.exts=[];for(let h=0;h<Wh;h++){let u=new yt;r.add(u),this.box(vi-.3,.25-h*.035,.23-h*.035,h%2?re.crane:re.craneDark,"rallonges",u,0,0,0),this.exts.push(u)}this.tip=new yt,r.add(this.tip),this.box(.34,.3,.14,re.crane,"rallonges",this.tip,.1,-.05,0),this.sheave=this.cyl(.13,.06,re.steel,"cable",this.tip,.18,-.12,0,"z",{metalness:.7}),this.OFF=a,this.drum=this.cyl(.16,.36,re.frame,"treuil",r,.75,a+.32,0,"z",{metalness:.5}),this.cyl(.11,.12,re.grey,"treuil",r,.75,a+.32,.24,"z",{metalness:.5}),this.box(.3,.06,.44,re.craneDark,"treuil",r,.75,a+.16,0),this.v1a=this.rod(.11,re.crane,"verin1",n),this.v1b=this.rod(.06,re.chrome,"verin1",n,{metalness:.85,roughness:.2}),this.v2a=this.rod(.09,re.crane,"verin2",s),this.v2b=this.rod(.05,re.chrome,"verin2",s,{metalness:.85,roughness:.2}),this.ropeA=this.rod(.012,re.steel,"cable",r,{metalness:.8,roughness:.35,seg:6}),this.ropeB=this.rod(.012,re.steel,"cable",this.root,{metalness:.8,roughness:.35,seg:6});let o=this.hook=new yt;this.root.add(o),this.box(.28,.34,.18,re.yellow,"moufle",o,0,-.17,0),this.cyl(.1,.2,re.steel,"moufle",o,0,-.08,0,"z",{metalness:.7}),this.cyl(.03,.16,re.frame,"moufle",o,0,-.42,0,"y",{metalness:.6});let l=new ke(new er(.1,.032,10,24,Math.PI*1.5),this.mat(re.frame,{metalness:.6,roughness:.35}));l.position.set(0,-.6,0),l.rotation.z=Math.PI*.5,l.castShadow=!0,o.add(l),this.reg("moufle",l);let c=this.box(.016,.13,.05,re.yellow,"linguet",o,.07,-.56,0);c.rotation.z=.5}buildControls(){let e=this.root,t=this.post=new yt;t.position.set(In,0,-1.05),e.add(t),this.box(.12,.24,.12,re.frame,"poste",t,0,1.25,.1),this.box(.95,.16,.2,re.grey,"poste",t,0,1.38,0,{metalness:.5}),this.levers=[];for(let r=0;r<6;r++){let a=new yt;a.position.set(.4-r*.16,1.46,-.02),t.add(a),this.cyl(.012,.38,re.black,"leviers",a,0,.19,0,"y",{metalness:.5}),this.cyl(.03,.08,re.black,"leviers",a,0,.4,0,"y",{roughness:.9}),this.levers.push(a)}let n=new ke(new Xt(.95,.14),new Yt({map:A0(["ROT \xB7 FL.1 \xB7 FL.2 \xB7 RALL. \xB7 TREUIL \xB7 STAB."],{w:1024,h:150,sizes:[44]}),roughness:.7}));n.position.set(0,1.27,-.105),n.rotation.y=Math.PI,t.add(n),this.reg("leviers",n),this.box(.14,.14,.1,re.yellow,"urgence",t,.52,1.44,0),this.cyl(.05,.05,13639706,"urgence",t,.52,1.47,-.06,"z",{r2:.055}),this.box(.3,.26,.1,15001314,"limiteur",t,-.62,1.62,.02),this.box(.2,.13,.01,1847360,"limiteur",t,-.62,1.64,-.035,{emissive:663600}),this.lights={},[["vert",2071893],["jaune",16103424],["rouge",13639706]].forEach(([r,a],o)=>{this.lights[r]=this.cyl(.045,.09,a,"temoins",t,-.62,1.82+o*.1,.02,"y",{emissive:0,transparent:!0,opacity:.9}),this.lights[r].userData.col=a});let s=new ke(new Xt(.5,.31),new Yt({map:C0(this.chartRows.filter((r,a)=>a%2===0)),roughness:.7}));s.position.set(.15,1.75,0),s.rotation.y=Math.PI,t.add(s),this.reg("tableau",s),this.box(.54,.35,.02,re.grey,"tableau",t,.15,1.75,.015),this.box(.04,.3,.04,re.frame,"tableau",t,.15,1.5,.02)}tipLocal(e){let t=new He(.12,Es-.05),n=e.a1,s=e.a1+e.a2,r=new He(t.x+Math.cos(n)*dn,t.y+Math.sin(n)*dn),a=new He(-Math.sin(s)*this.OFF,Math.cos(s)*this.OFF),o=vi+e.ext*Gh+.2;return new He(r.x+a.x+Math.cos(s)*o,r.y+a.y+Math.sin(s)*o)}reach(e=this.state){return Math.max(0,this.tipLocal(e).x)}setTarget(e){Object.assign(this.target,e)}atTarget(){return Object.keys(this.target).every(e=>Math.abs(this.target[e]-this.state[e])<.003)}update(e,t){let n=this.state,s=this.target,r={stabH:.5,stabV:.6,slew:.45,a1:.28,a2:.4,ext:.3,drop:1.1},a=_=>{let k=s[_]-n[_],C=r[_]*e;n[_]+=Math.abs(k)<=C?k:Math.sign(k)*C};e>0&&(s.stabV<n.stabV?a("stabV"):s.stabH!==n.stabH?a("stabH"):a("stabV"),s.stabH<n.stabH&&n.stabV>.001,["slew","a1","a2","ext","drop"].forEach(a));for(let _ of this.stabs){let k=1.32+n.stabH*T0;_.arm.position.set(_.x,1,_.s*(k-.3)),_.leg.position.y=.55-n.stabV*.52,_.crib.position.set(_.x,.04,_.s*k),_.crib.visible=n.stabH>.98}this.slew.rotation.y=n.slew,this.boom1.rotation.z=n.a1,this.boom2.rotation.z=n.a2;let o=n.ext*Gh;this.exts.forEach((_,k)=>_.position.set(vi/2+o*(k+1)/Wh,this.OFF,0)),this.tip.position.set(vi+o-.1,this.OFF,0),this.root.updateMatrixWorld(!0);let l=new L(.3,.2,0),c=this.boom1.localToWorld(new L(dn*.55,-.2,0)),h=this.arm.worldToLocal(c.clone());this.cylinder(this.v1a,this.v1b,l,h,.55);let u=new L(.45,.22,0),d=this.boom2.localToWorld(new L(-.35,this.OFF+.05,0)),p=this.boom1.worldToLocal(d.clone());this.cylinder(this.v2a,this.v2b,u,p,.5);let g=this.tip.localToWorld(new L(.3,-.12,0)),v=this.boom2.localToWorld(new L(.75,this.OFF+.45,0)),m=this.boom2.worldToLocal(g.clone());if(this.setBetween(this.ropeA,this.boom2.worldToLocal(v.clone()),m.clone().add(new L(0,.12,0))),this.tipW=g,this.hook.rotation.y=n.slew,!this.freeHook){let _=new L(g.x,Math.max(.75,g.y-n.drop),g.z);this.placeHook(_)}this.drum.rotation.y=0,this.drum.rotation.z=Math.PI/2,this.drum.rotation.x=Math.PI/2+n.drop*3;let f=_=>Math.sign(s[_]-n[_])*(Math.abs(s[_]-n[_])>.003?1:0),E=this.leverTilt||[f("slew"),f("a1"),-f("a2"),f("ext"),f("drop"),f("stabH")||f("stabV")];e>0&&this.levers.forEach((_,k)=>{_.rotation.x+=(E[k]*.35-_.rotation.x)*Math.min(1,e*10)});let S=this.limit;for(let[_,k]of Object.entries(this.lights)){let C=S===_||S==="off"&&!1;k.material.emissive.setHex(C?k.userData.col:0),k.material.emissiveIntensity=C?1.4:1}}placeHook(e){this.setBetween(this.ropeB,this.tipW,e),this.hook.position.copy(e)}cylinder(e,t,n,s,r){let a=s.clone().sub(n),o=a.length(),l=Math.min(o*r+.15,o-.1);this.setBetween(e,n,n.clone().addScaledVector(a.clone().normalize(),l)),this.setBetween(t,n.clone().addScaledVector(a.clone().normalize(),l-.1),s)}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=s.material;if(!r||!r.emissive)continue;r.userData.base===void 0&&(r.userData.base=r.emissive.getHex());let a=e&&(t===e||e==="camion");t==="temoins"&&!a||(r.emissive.setHex(a&&e!=="camion"?2780415:r.userData.base),r.emissiveIntensity=a&&e!=="camion"?.55:1)}}partBox(e){let t=new _n;return e==="camion"?(t.expandByObject(this.root),t):((this.parts[e]||[]).forEach(n=>t.expandByObject(n)),t)}partCenter(e){let t=this.partBox(e);return t.isEmpty()?new L(0,2,0):t.getCenter(new L)}partSize(e){let t=this.partBox(e);return t.isEmpty()?6:t.getSize(new L).length()}};var wn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"Lois et responsabilit\xE9s",icon:"loi",goal:"Conna\xEEtre ses obligations",min:25,lead:"Objectif : conna\xEEtre les obligations du travailleur et de l\u2019employeur, le droit de refus et les normes qui encadrent le camion-grue.",voice:"\xC9tape 1 : les lois et les responsabilit\xE9s. Objectif : conna\xEEtre vos obligations, celles de l'employeur, le droit de refus, et les normes qui encadrent le camion-grue."},{tab:"accidents",n:2,title:"\xC9tudes d\u2019accidents",icon:"enquete",goal:"Relier cause et pr\xE9vention",min:25,lead:"Objectif : analyser des accidents r\xE9els et choisir la mesure de pr\xE9vention qui aurait prot\xE9g\xE9 le travailleur.",voice:"\xC9tape 2 : les \xE9tudes d'accidents. Chaque cas vient d'un rapport d'enqu\xEAte de la CNESST. Lisez ce qui s'est pass\xE9. Ensuite, choisissez la mesure qui aurait prot\xE9g\xE9 le travailleur."},{tab:"safety",n:3,title:"S\xE9curit\xE9 g\xE9n\xE9rale",icon:"securite",goal:"Appliquer les r\xE8gles",min:60,lead:"Objectif : planifier un levage, installer le camion-grue et l\u2019utiliser selon les r\xE8gles de s\xE9curit\xE9.",voice:"\xC9tape 3 : la s\xE9curit\xE9 g\xE9n\xE9rale. Objectif : planifier un levage, installer le camion-grue de fa\xE7on stable, et l'utiliser selon les r\xE8gles. Chaque vignette pr\xE9sente un risque, puis les r\xE8gles qui le contr\xF4lent."},{tab:"discover",n:4,title:"Le camion-grue",icon:"grue",goal:"Conna\xEEtre ses pi\xE8ces",min:25,lead:"Objectif : nommer les pi\xE8ces du camion-grue, savoir \xE0 quoi elles servent et voir leurs mouvements.",voice:"\xC9tape 4 : le camion-grue. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le mod\xE8le. Utilisez les boutons de mouvement pour d\xE9ployer les stabilisateurs, tourner la grue, lever les fl\xE8ches et descendre le crochet."},{tab:"signals",n:5,title:"Signaux et communication",icon:"signaux",goal:"Guider l\u2019op\xE9rateur",min:30,lead:"Objectif : faire et reconna\xEEtre les signaux \xE0 bras normalis\xE9s, et guider l\u2019op\xE9rateur par radio.",voice:"\xC9tape 5 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Faites le geste debout, avec le groupe. Ensuite, faites le quiz des signaux."},{tab:"synth",n:6,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",min:25,lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 6 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les r\xE8gles d'or et v\xE9rifiez si vous \xEAtes pr\xEAt pour la pratique sur un vrai camion-grue."},{tab:"grue",practice:!0,title:"Grue libre",icon:"manette",goal:"Man\u0153uvrer la grue",lead:"Man\u0153uvrez le camion-grue dans une cour. Sortez les stabilisateurs, levez une charge et d\xE9posez-la. Aucun point, aucun exercice impos\xE9.",voice:"Grue libre. Vous \xEAtes au poste de commande, du c\xF4t\xE9 gauche du camion. Sortez d'abord les stabilisateurs. Ensuite, placez le crochet au-dessus d'une charge, accrochez-la et levez-la. Surveillez la port\xE9e et le pourcentage de la capacit\xE9."}],qh=6,Fi=i=>wn.find(e=>e.tab===i),zl=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de camion-grue.",path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e. Activez la narration pour vous guider.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un camion-grue.",path:"Chaque \xE9tape commence par son quiz. Un quiz r\xE9ussi (80 %) termine l'\xE9tape. Si vous \xE9chouez, lisez les vignettes, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un camion-grue depuis plusieurs ann\xE9es.",path:"Faites d'abord le quiz de r\xE9vision sur toute la mati\xE8re. Si vous le r\xE9ussissez (80 %), toutes les \xE9tapes s'ouvrent. Revoyez ensuite les sujets de votre choix.",start:"Faire le quiz de r\xE9vision"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],kl=i=>zl.find(e=>e.id===i)||null,ma="Bienvenue dans la formation sur l'op\xE9ration s\xE9curitaire d'un camion-grue. Une charge suspendue, une fl\xE8che qui tourne et un camion mal stabilis\xE9 peuvent tuer. La formation pr\xE9sente les lois, des accidents r\xE9els, les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du camion-grue en trois dimensions et les signaux \xE0 bras.",Xh=[{t:"Pourquoi cette formation",w:"Formation",d:"Un camion-grue l\xE8ve des charges de plusieurs tonnes au-dessus du sol. Une erreur peut **renverser** le camion, faire **tomber** la charge ou **\xE9craser** une personne.",p:["La loi oblige l'employeur \xE0 vous **former** et \xE0 vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9).","Cette formation donne la **th\xE9orie**. La pratique se fait sur le camion-grue, avec votre formateur.","Le **manuel du fabricant** donne les limites et les m\xE9thodes de votre grue. La loi et les normes s'appliquent aussi. Lisez le manuel et gardez-le dans le camion.","Une question sans r\xE9ponse ? Cherchez dans le site de la **CNESST** ou dans le texte de la loi. Vous pouvez aussi t\xE9l\xE9phoner \xE0 la CNESST."],img:"Trois sources de r\xE8gles : la loi et les r\xE8glements, les normes CSA, le manuel du fabricant."},{t:"Diligence raisonnable",w:"Diligence",d:"Apr\xE8s un accident, l'employeur doit **prouver** qu'il a pris toutes les pr\xE9cautions raisonnables. C'est la **diligence raisonnable**. Elle a 3 devoirs.",p:["**Devoir de pr\xE9voyance** : trouver les dangers, puis les \xE9liminer ou les contr\xF4ler. Former et superviser les travailleurs.","**Devoir d'efficacit\xE9** : donner des directives claires et des m\xE9thodes de travail \xE9crites, puis v\xE9rifier qu'elles sont appliqu\xE9es. Encourager la prudence ne suffit pas.","**Devoir d'autorit\xE9** : intervenir quand une r\xE8gle de s\xE9curit\xE9 n'est pas respect\xE9e. L'employeur ne tol\xE8re pas un comportement dangereux.","Une personne qui dirige le travail a aussi une **obligation l\xE9gale** de prendre des mesures pour \xE9viter les blessures (Code criminel, art. 217.1)."],img:"Les 3 devoirs de la diligence raisonnable : pr\xE9voir, v\xE9rifier, intervenir."},{t:"Vos obligations",w:"Travailleur",d:"La s\xE9curit\xE9 n'est pas seulement l'affaire de l'employeur. La loi donne aussi des **obligations au travailleur** (LSST, art. 49).",p:["Prenez connaissance du **programme de pr\xE9vention** qui s'applique \xE0 votre travail.","Prenez les mesures n\xE9cessaires pour **prot\xE9ger votre sant\xE9**, votre s\xE9curit\xE9 et votre int\xE9grit\xE9 physique.","Ne mettez **pas en danger les autres personnes** sur le lieu de travail ou pr\xE8s de celui-ci.","**Participez** \xE0 trouver et \xE0 \xE9liminer les risques d'accident et de maladie."],img:"L'op\xE9rateur prot\xE8ge sa s\xE9curit\xE9 et celle des personnes autour du camion-grue."},{t:"Les obligations de l'employeur",w:"Employeur",d:"L'employeur doit prendre les **mesures n\xE9cessaires** pour prot\xE9ger la sant\xE9 et la s\xE9curit\xE9 du travailleur (LSST, art. 51).",p:["Organiser le travail avec des **m\xE9thodes s\xE9curitaires** (LSST, art. 51, par. 3).","Fournir un **mat\xE9riel s\xE9curitaire** et le garder en bon \xE9tat : inspections et entretien de la grue (LSST, art. 51, par. 7).","**Informer** le travailleur des risques et lui donner la **formation**, l'entra\xEEnement et la **supervision** n\xE9cessaires (LSST, art. 51, par. 9).","Autoriser seulement des **personnes qualifi\xE9es** \xE0 utiliser la grue (CSA Z150.3)."],img:"L'employeur fournit une grue s\xE9curitaire, une m\xE9thode de travail et la formation."},{t:"Le droit de refus",w:"Refus",d:"Vous avez le droit de **refuser un travail** si vous avez des motifs raisonnables de croire qu'il vous expose, ou expose une autre personne, \xE0 un **danger** (LSST, art. 12).",p:["**Avisez tout de suite** votre sup\xE9rieur imm\xE9diat. Expliquez le danger (LSST, art. 15).","Restez disponible : on peut vous donner une **autre t\xE2che** pendant l'analyse.","Le refus n'est pas un conflit. C'est le moment d'**analyser la situation** et de trouver une solution s\xE9curitaire.","Exemple : la grue est trop pr\xE8s d'une **ligne \xE9lectrique** et le limiteur de port\xE9e ne fonctionne pas. Vous refusez de lever."],img:"Danger constat\xE9 : l'op\xE9rateur arr\xEAte, avise son sup\xE9rieur, puis ils trouvent une solution ensemble."},{t:"R\xE8glements et normes",w:"Normes",d:"Plusieurs textes encadrent le camion-grue. Sur un chantier de construction, le **Code de s\xE9curit\xE9 pour les travaux de construction** s'applique.",p:["**Code de s\xE9curit\xE9 pour les travaux de construction** (CSTC) : r\xE8gles sur les appareils de levage et sur la distance des lignes \xE9lectriques (CSTC, section 3.10 et art. 5.2.1).","**Norme CSA Z150.3** : grues articul\xE9es. Elle donne les r\xE8gles d'utilisation, d'inspection et de qualification.","**Norme CSA Z150 et ASME B30.5** : grues mobiles et signaux \xE0 bras normalis\xE9s.","**Manuel du fabricant** et **tableau de charge** de votre grue : ils donnent les limites exactes de votre appareil."],img:"Les textes \xE0 conna\xEEtre : r\xE8glement (CSTC), normes (CSA Z150.3), manuel et tableau de charge."}],Yh=[{t:"Planifier le levage",w:"Planifier",d:"Un levage mal planifi\xE9 oblige \xE0 **improviser** sous la charge. Les surcharges et les renversements commencent souvent ainsi.",p:["Connaissez le **poids de la charge**, plus le poids du moufle et des accessoires.","Trouvez la **port\xE9e** maximale : la distance horizontale entre l'axe de rotation de la grue et la charge.","Choisissez **o\xF9 d\xE9poser** la charge avant de lever. V\xE9rifiez que le tableau de charge le permet.","Placez le camion **le plus pr\xE8s possible** de la charge et du point de d\xE9p\xF4t : moins de port\xE9e, plus de capacit\xE9."],img:"Avant de lever : le poids, la port\xE9e au point de prise et au point de d\xE9p\xF4t."},{t:"Zone de travail et \xC9PI",w:"Zone",d:"La **zone de danger** est l'espace que la fl\xE8che, le crochet et la charge peuvent atteindre. Une personne dans cette zone peut \xEAtre **frapp\xE9e ou \xE9cras\xE9e**.",p:["Portez vos \xC9PI : **casque**, **bottes** de s\xE9curit\xE9, **gants**, **lunettes** de s\xE9curit\xE9 et **dossard** haute visibilit\xE9.","Avant d'installer le camion, **examinez l'endroit** : sol, pente, obstacles, lignes \xE9lectriques, circulation.","**D\xE9limitez la zone** avec des c\xF4nes ou un ruban si des v\xE9hicules ou des pi\xE9tons passent pr\xE8s.","Personne n'entre dans la zone de danger **sans votre accord**."],img:"La zone de danger couvre la rotation compl\xE8te de la fl\xE8che. Des c\xF4nes la d\xE9limitent."},{t:"Lignes \xE9lectriques",w:"\xC9lectricit\xE9",d:"Un contact, ou un **arc \xE9lectrique**, entre la grue et une ligne \xE9lectrique peut **\xE9lectrocuter** l'op\xE9rateur et toute personne qui touche au camion.",p:["Gardez la grue, la charge et le c\xE2ble **hors de la distance d'approche minimale**. Moins de 125 000 V : **3 m** (CSTC, art. 5.2.1).","De 125 000 \xE0 250 000 V : **5 m**. De 250 000 \xE0 550 000 V : **8 m**. Plus de 550 000 V : **12 m** (CSTC, art. 5.2.1).","Placez le camion pour que la fl\xE8che **ne puisse pas atteindre** cette distance, m\xEAme toute d\xE9ploy\xE9e. Sinon, r\xE9glez le **limiteur de port\xE9e**.","Tension inconnue ? Communiquez avec le **distributeur d'\xE9lectricit\xE9**. Ne levez pas avant sa r\xE9ponse."],img:"Toute la port\xE9e de la fl\xE8che reste \xE0 l'ext\xE9rieur de la distance d'approche minimale.",tool:"lignes"},{t:"Stabilisateurs",w:"Stabilisateurs",d:"Sans stabilisateurs, le camion **se renverse** avec une charge bien plus petite que celle du tableau. Pendant leur sortie, les stabilisateurs peuvent **\xE9craser un pied**.",p:["Sortez les stabilisateurs **au complet**, des **2 c\xF4t\xE9s**, sauf si le tableau de charge pr\xE9voit une autre position.","Les stabilisateurs sortent en 2 temps : d'abord **\xE0 l'horizontale**, puis les v\xE9rins **descendent** au sol.","Pendant la man\u0153uvre, restez **loin des stabilisateurs**. Ne mettez jamais un pied dessous.","Mettez le camion **de niveau**. V\xE9rifiez l'indicateur de niveau avant de lever."],img:"\xC9tape 1 : le bras sort \xE0 l'horizontale. \xC9tape 2 : le v\xE9rin descend sur le patin et le calage."},{t:"Capacit\xE9 du sol et calage",w:"Sol",d:"Un patin concentre une **force \xE9norme** sur une petite surface. Si le sol c\xE8de, le camion penche et **se renverse**.",p:["V\xE9rifiez le sol : **remblai frais**, tranch\xE9e, foss\xE9, \xE9gout ou cavit\xE9 sous l'asphalte peuvent c\xE9der.","Placez toujours un **calage** sous chaque patin. Il r\xE9partit la force sur une plus grande surface.","Surface de calage n\xE9cessaire = **force sur le patin \xF7 capacit\xE9 du sol**. Exemple : 60 kN sur un sol de 20 N/cm\xB2 demande 3 000 cm\xB2, environ **55 cm \xD7 55 cm**.","Gardez les patins **loin du bord** d'une excavation ou d'un foss\xE9."],img:"M\xEAme force, plus grande surface : le calage r\xE9duit la pression sur le sol.",tool:"calage"},{t:"Vent et m\xE9t\xE9o",w:"Vent",d:"Le vent pousse sur la charge et sur la fl\xE8che. Une grande charge l\xE9g\xE8re, comme un panneau, devient une **voile**. Elle peut **balancer** ou renverser le camion.",p:["Respectez la **vitesse de vent maximale** du manuel du fabricant.","Le vent est plus fort **en hauteur** qu'au sol. \xC9valuez-le \xE0 la hauteur de la charge.","R\xE9duisez la charge ou **arr\xEAtez** si les rafales font bouger la charge.","Orage : arr\xEAtez les levages, rangez la grue et **\xE9loignez-vous** du camion."],img:"Le vent pousse sur la surface de la charge : la charge s'\xE9loigne et la port\xE9e augmente."},{t:"Limiteur de moment de charge",w:"Limiteur",d:"Le **limiteur de moment de charge** surveille la force dans la grue. Pr\xE8s de la limite, il **bloque** les mouvements qui augmentent le risque de surcharge.",p:["T\xE9moin **vert** : la grue est dans sa capacit\xE9.","T\xE9moin **jaune** : la charge approche de la capacit\xE9. Sur plusieurs grues, il s'allume vers **90 %**. Ralentissez.","T\xE9moin **rouge** : capacit\xE9 atteinte. Seuls les mouvements qui **r\xE9duisent la charge** sont possibles : rentrer les rallonges, relever la fl\xE8che, descendre la charge.","Ne **contournez jamais** le limiteur. S'il est d\xE9fectueux, n'utilisez pas la grue."],img:"Les t\xE9moins du limiteur : vert, jaune vers 90 %, rouge \xE0 la capacit\xE9 maximale."},{t:"Tableau de charge",w:"Capacit\xE9",d:"Plus la charge est **loin**, plus la grue est **faible**. Une charge permise pr\xE8s du camion peut \xEAtre une surcharge au bout de la fl\xE8che.",p:["Lisez la capacit\xE9 dans le **tableau de charge** de votre grue, pour la **port\xE9e** r\xE9elle.","Entre 2 port\xE9es du tableau, prenez la capacit\xE9 de la **port\xE9e plus grande**. Ne faites pas de moyenne.","Le tableau s'applique avec les **stabilisateurs sortis** comme indiqu\xE9 sur le tableau.","Pensez \xE0 votre bras : un poids tenu **bras tendu** est plus lourd qu'un poids tenu **pr\xE8s du corps**. La grue r\xE9agit de la m\xEAme fa\xE7on."],img:"Exemple de tableau : la capacit\xE9 diminue quand la port\xE9e augmente.",tool:"tableau"},{t:"Position de l'op\xE9rateur",w:"Op\xE9rateur",d:"Au poste de commande, l'op\xE9rateur peut \xEAtre **\xE9cras\xE9** entre la charge et la grue, ou entre la grue et un mur.",p:["Choisissez un poste d'o\xF9 vous **voyez la charge** pendant tout le levage.","Gardez un **chemin de fuite** : pas de foss\xE9 derri\xE8re vous, pas de mur ou de v\xE9hicule contre votre dos.","Ne d\xE9placez jamais la charge **vers vous**. Ne vous placez pas entre la charge et la grue.","Avec une **t\xE9l\xE9commande**, placez-vous hors de la zone de danger et sur un sol stable."],img:"Bonne position : l'op\xE9rateur voit la charge et garde un chemin libre derri\xE8re lui."},{t:"Personne sous la charge",w:"Sous la charge",d:"Une charge peut **glisser** des \xE9lingues ou des fourches et tomber. Une personne dessous peut **mourir**.",p:["Ne passez **jamais** une charge au-dessus d'une personne (CSTC, section 3.10).","Personne ne reste sur le **plateau** pendant que la grue d\xE9charge le plateau.","Levez la charge de **quelques centim\xE8tres**, puis arr\xEAtez. V\xE9rifiez qu'elle est bien **\xE9quilibr\xE9e** et attach\xE9e (CSA Z150.3).","Ne laissez **jamais** une charge suspendue sans surveillance."],img:"Le travailleur attend hors de la zone. La charge passe loin de lui."},{t:"Fuites hydrauliques",w:"Hydraulique",d:"L'huile hydraulique est sous **tr\xE8s haute pression**. Un jet tr\xE8s fin peut **percer la peau** et injecter l'huile dans le corps. La plaie semble petite, mais la blessure est grave.",p:["Ne cherchez **jamais** une fuite avec la main, m\xEAme avec des gants. Utilisez un **carton**.","Ne touchez pas un **boyau sous pression**. La pression peut rester m\xEAme quand la pompe est arr\xEAt\xE9e.","Portez des **lunettes de s\xE9curit\xE9** et des **gants** pr\xE8s des v\xE9rins et des boyaux.","Huile inject\xE9e sous la peau : allez **tout de suite \xE0 l'h\xF4pital**. Dites que c'est une injection d'huile hydraulique."],img:"Cherchez une fuite avec un carton, jamais avec la main."},{t:"Acc\xE8s au plateau",w:"Acc\xE8s",d:"Les chutes du plateau ou du marchepied sont **fr\xE9quentes**. Le plateau est haut, souvent glissant et encombr\xE9.",p:["Montez et descendez par les **marchepieds et les poign\xE9es** pr\xE9vus \xE0 cet effet.","Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.","Ne sautez **jamais** du plateau. Descendez face au camion.","Ne montez pas sur le plateau pendant un **mouvement de la grue**."],img:"Trois points d'appui sur le marchepied et la poign\xE9e."},{t:"Cargaison et arrimage",w:"Arrimage",d:"Une pi\xE8ce d\xE9pos\xE9e sur le plateau sans appui peut **basculer** ou **glisser**. Pendant le transport, une charge mal arrim\xE9e peut tomber sur la route.",p:["**R\xE9partissez** la charge sur le plateau. Placez les articles lourds pr\xE8s de l'axe du camion.","Placez les articles **dans l'ordre de livraison** : moins de man\u0153uvres chez le client.","**Bloquez** chaque pi\xE8ce instable avant de retirer les \xE9lingues. Utilisez des cales.","Arrimez selon la **Norme 10 du Code canadien de s\xE9curit\xE9** (arrimage des cargaisons). Prot\xE9gez les sangles avec des **coins de protection**."],img:"Pi\xE8ces bloqu\xE9es et arrim\xE9es, sangles prot\xE9g\xE9es par des coins."},{t:"D\xE9poser la charge",w:"D\xE9p\xF4t",d:"Quand l'op\xE9rateur **ne voit pas** le point de d\xE9p\xF4t, il ne voit pas les personnes, les fils \xE9lectriques ni l'\xE9tat de la structure.",p:["D\xE9posez la charge **au sol**, sur une surface stable et de niveau, sauf si le levage est **planifi\xE9** autrement.","Un d\xE9p\xF4t sur un **toit** exige de conna\xEEtre la capacit\xE9 de la structure et de voir le point de d\xE9p\xF4t. Sinon, refusez.","Si vous ne voyez pas le point de d\xE9p\xF4t, travaillez avec un **signaleur qualifi\xE9**.","Posez la charge sur des **madriers** pour retirer les \xE9lingues ou les fourches sans danger."],img:"D\xE9p\xF4t au sol, sur des madriers, \xE0 l'endroit pr\xE9vu."},{t:"Inspection quotidienne",w:"Inspection",d:"Un boyau fissur\xE9, un crochet d\xE9form\xE9 ou une commande coinc\xE9e **c\xE8dent sans avertir**. L'inspection les trouve avant le levage.",p:["Chaque jour, avant d'utiliser la grue, v\xE9rifiez les **commandes**, l'**arr\xEAt d'urgence** et les **dispositifs de s\xE9curit\xE9**.","V\xE9rifiez les **boyaux** et les **v\xE9rins**, le **niveau d'huile**, les **axes** et leurs goupilles, le **crochet** et son **linguet**.","V\xE9rifiez les **stabilisateurs**, les **fl\xE8ches**, les **\xE9tiquettes** et le **tableau de charge** : lisibles et en place.","Remplissez la **fiche d'inspection** : date, nom, grue, points v\xE9rifi\xE9s, commentaires, signature. Une d\xE9fectuosit\xE9 ? N'utilisez pas la grue."],img:"Points de l'inspection quotidienne, du crochet aux stabilisateurs."},{t:"Inspection p\xE9riodique et annuelle",w:"Entretien",d:"L'usure des soudures, des axes et des boulons **ne se voit pas** au quotidien. Elle exige une inspection plus compl\xE8te.",p:["Le **propri\xE9taire** fait faire des inspections p\xE9riodiques, selon le **fabricant** et la norme CSA Z150.3.","Une **inspection annuelle** compl\xE8te est faite par une **personne qualifi\xE9e** (CSA Z150.3).","Elle v\xE9rifie la structure : **colonne**, **fl\xE8ches**, **stabilisateurs**, **ch\xE2ssis**, supports de v\xE9rins, **soudures** et **boulons**.","Les r\xE9sultats sont **\xE9crits et conserv\xE9s**. Le registre suit la grue."],img:"Inspection annuelle de la structure par une personne qualifi\xE9e."},{t:"Limiteur de port\xE9e",w:"Port\xE9e",d:"Pr\xE8s d'une ligne \xE9lectrique ou d'un b\xE2timent, une erreur de commande peut amener la fl\xE8che **trop loin**. Un **limiteur de port\xE9e** arr\xEAte la fl\xE8che avant la zone interdite.",p:["Avant le levage, r\xE9glez la **zone de travail permise** : hauteur, port\xE9e et angle de rotation.","Le limiteur **ralentit**, puis **arr\xEAte** la grue \xE0 la limite. Une alarme avertit l'op\xE9rateur.","V\xE9rifiez le r\xE9glage **\xE0 vide et lentement**, avant de lever la charge.","Le limiteur aide l'op\xE9rateur. Il ne remplace **pas votre attention** ni la distance d'approche minimale."],img:"La zone permise (bleu) arr\xEAte la fl\xE8che avant la distance d'approche de la ligne."}],Oi={title:"Exemple de tableau de charge",note:"Exemple pour la formation. Stabilisateurs sortis au complet des 2 c\xF4t\xE9s. N\u2019utilisez jamais ce tableau sur une vraie grue.",rows:[[3,7200],[4,5600],[5,4500],[6,3700],[7,3150],[8,2700],[9,2350],[10,2050],[11,1800]]};function Ts(i){let e=Oi.rows.find(([t])=>t>=i-1e-6);return e?e[1]:0}var Qn=[{id:"poste",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004136",year:2016,place:"Amos",title:"Op\xE9rateur \xE9cras\xE9 \xE0 son poste de commande",facts:["Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue \xE0 fl\xE8che articul\xE9e muni d'un manipulateur.","Il se tient au **poste de commande** de la fl\xE8che, sur le c\xF4t\xE9 du camion.","Sa main actionne un **levier** qui am\xE8ne le manipulateur **vers lui**. Le manipulateur le pousse contre le poste de commande et la fl\xE8che continue sa course.","Le travailleur est **\xE9cras\xE9** entre la roue et le poste de commande. La CNESST met en cause la **m\xE9thode de travail**."],q:"Quelle mesure aurait prot\xE9g\xE9 ce travailleur ?",a:["Ne jamais amener la charge vers le poste de commande et garder un chemin de fuite","Faire le travail plus vite pour r\xE9duire l'exposition","Porter des gants plus \xE9pais","Monter la charge plus haut"],c:0,e:"La charge ne doit jamais venir vers l'op\xE9rateur. Placez la charge et le poste de commande pour qu'une erreur de levier n'am\xE8ne pas la charge sur vous.",lessons:["Ne d\xE9placez jamais la charge vers vous.","Gardez un chemin de fuite derri\xE8re vous.","Apprenez le sens de chaque levier \xE0 vide, avant le levage."]},{id:"fourches",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004130",year:2016,place:"Livraison de mat\xE9riaux",title:"Paquet tomb\xE9 des fourches sur un travailleur",facts:["Un camion-grue livre des **mat\xE9riaux de construction**. La grue articul\xE9e l\xE8ve un paquet avec une **fourche \xE0 palettes**.","Un travailleur reste **debout sur le plateau** du camion, sous le trajet de la charge.","\xC0 environ **7,9 m** au-dessus du plateau, le paquet **tombe des fourches**.","Il frappe le travailleur, qui meurt de ses blessures. La CNESST rel\xE8ve le danger d'\xE9crasement pour un travailleur **plac\xE9 sous la charge**."],q:"Quelle r\xE8gle aurait \xE9vit\xE9 ce d\xE9c\xE8s ?",a:["Personne ne reste sur le plateau ni sous la charge pendant le levage","Lever plus lentement","Klaxonner avant de lever","Utiliser une fourche plus large"],c:0,e:"La charge peut toujours tomber. La seule protection s\xFBre : personne sous la charge, m\xEAme sur le plateau.",lessons:["Personne sur le plateau pendant le d\xE9chargement.","V\xE9rifiez que la charge est stable sur la fourche avant de monter.","Levez de quelques centim\xE8tres et v\xE9rifiez l'\xE9quilibre."]},{id:"remorque",ref:"Rapport d\u2019enqu\xEAte de la CNESST EN004300",year:2020,place:"Parc \xE9olien de Lac-Alfred",title:"Pi\xE8ce bascul\xE9e de la remorque",facts:["Une \xE9quipe **d\xE9monte une grue** et charge ses pi\xE8ces sur des **remorques**.","Un travailleur fait le **gr\xE9age** des pi\xE8ces au sol, puis il marche le long de la remorque.","Une pi\xE8ce de fl\xE8che, **d\xE9pos\xE9e avant** sur la remorque, **bascule** et tombe.","Le travailleur est **\xE9cras\xE9**. Le rapport met en cause la **m\xE9thode de chargement** des pi\xE8ces de fl\xE8che."],q:"Quelle mesure de pr\xE9vention s\u2019applique ici ?",a:["Bloquer chaque pi\xE8ce instable avant de retirer le gr\xE9age, et rester loin des pi\xE8ces non bloqu\xE9es","Charger les pi\xE8ces plus vite","D\xE9poser les pi\xE8ces plus haut sur la remorque","Porter un dossard plus visible"],c:0,e:"Une pi\xE8ce d\xE9pos\xE9e n'est pas stable tant qu'elle n'est pas bloqu\xE9e ou arrim\xE9e. Gardez la grue attach\xE9e jusqu'au blocage et restez hors de la zone de basculement.",lessons:["Bloquez ou arrimez chaque pi\xE8ce avant de retirer les \xE9lingues.","Ne marchez pas le long d'une charge non bloqu\xE9e.","Planifiez l'ordre de chargement."]},{id:"balancier",ref:"Rapport d\u2019enqu\xEAte de la CNESST (Pronex Excavation)",year:null,place:"Chargement de barges",title:"Charge en balancier contre le ch\xE2ssis de la grue",facts:["Deux barges doivent \xEAtre charg\xE9es sur une remorque. La m\xE9thode utilise **en m\xEAme temps** une grue mobile et une **chargeuse sur roues**.","La chargeuse soul\xE8ve un peu la barge. Le travailleur monte sur la barge pour installer le **gr\xE9age** de la grue, puis il descend.","Le **moufle n'est pas \xE0 la verticale** du centre de gravit\xE9 de la barge. La barge part en **balancier**.","Elle \xE9crase le travailleur contre le **ch\xE2ssis de la grue**. Le rapport rel\xE8ve aussi une grue d\xE9fectueuse, un gr\xE9age inad\xE9quat et l'**absence de formation**."],q:"Quel principe de base explique le balancier ?",a:["La charge se d\xE9place toujours sous le crochet : placez le crochet \xE0 la verticale du centre de gravit\xE9","Une charge lourde ne bouge pas","Le balancier vient seulement du vent","Deux machines rendent la charge plus stable"],c:0,e:"Au d\xE9collage, la charge se place sous le crochet. Si le crochet est d\xE9cal\xE9, la charge part de c\xF4t\xE9 et balance vers les personnes.",lessons:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","N'utilisez pas 2 machines sur une charge sans m\xE9thode \xE9crite.","Restez hors du trajet possible de la charge."]}],As=[{id:"principal",t:"Treuil principal",d:"Tapez le dessus de votre t\xEAte avec le poing ferm\xE9. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"auxiliaire",t:"Treuil auxiliaire",d:"Tapez votre coude avec l'autre main. Ensuite, donnez le signal du mouvement.",src:"norme"},{id:"monter",t:"Monter la charge",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles horizontaux.",src:"norme"},{id:"descendre",t:"Descendre la charge",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles horizontaux.",src:"norme"},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re. Exemple : monter lentement.",src:"norme"},{id:"leverfleche",t:"Lever la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le haut.",src:"norme"},{id:"baisserfleche",t:"Abaisser la fl\xE8che",d:"Le bras est tendu, les doigts ferm\xE9s. Le pouce pointe vers le bas.",src:"norme"},{id:"rotation",t:"Rotation",d:"Le bras est tendu \xE0 l'horizontale. L'index pointe dans le sens de la rotation. La charge va du c\xF4t\xE9 que vous montrez.",src:"norme"},{id:"sortir",t:"Sortir les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent vers l'ext\xE9rieur.",src:"norme"},{id:"rentrer",t:"Rentrer les rallonges",d:"Les 2 poings sont devant le corps. Les pouces pointent l'un vers l'autre.",src:"norme"},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu \xE0 l'horizontale, la paume vers le bas. Le bras bouge de l'avant vers l'arri\xE8re.",src:"norme"},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus \xE0 l'horizontale, les paumes vers le bas. Les bras bougent vite de l'avant vers l'arri\xE8re. Toute personne peut donner ce signal.",src:"norme"},{id:"tout",t:"Tout arr\xEAter",d:"Les mains sont jointes devant le corps. Tous les mouvements restent arr\xEAt\xE9s jusqu'au prochain signal.",src:"norme"},{id:"distance",t:"Distance restante",d:"Les mains sont face \xE0 face, devant le corps. L'espace entre les mains montre la distance qui reste entre la charge et l'objet.",src:"usage"}],Fl=["**Une seule personne** donne les signaux : le signaleur d\xE9sign\xE9. L'op\xE9rateur suit seulement ses signaux.","Le signaleur se place o\xF9 l'op\xE9rateur **le voit bien**, hors de la zone de danger, et o\xF9 il voit la charge.","**Toute personne** peut donner l'**arr\xEAt d'urgence**. L'op\xE9rateur arr\xEAte tout de suite.","Un signal n'est **pas clair** ? L'op\xE9rateur arr\xEAte le mouvement et attend un signal clair.","Donnez un **arr\xEAt** entre deux mouvements. Exemple : lever la fl\xE8che, arr\xEAt, puis rotation."],ga={rules:["Utilisez un **canal r\xE9serv\xE9** au levage. Nommez la grue au d\xE9but de chaque message.","Donnez des consignes **courtes et pr\xE9cises** : le mouvement, le sens, la distance.","Parlez **sans arr\xEAt** pendant un mouvement que l'op\xE9rateur ne voit pas. Si l'op\xE9rateur n'entend plus le signaleur, il **arr\xEAte**.","Avant le levage, r\xE9sumez le **trajet** : du point de prise au point de d\xE9p\xF4t."],example:[["Avant","Grue 2, on l\xE8ve le paquet \xE0 4 m\xE8tres, rotation vers la droite, puis d\xE9p\xF4t \xE0 c\xF4t\xE9 du tas de gravier. Je te guide jusqu'au d\xE9p\xF4t."],["Pendant","Rotation \xE0 droite. Continue. Continue. Arr\xEAt."],["\xC0 l\u2019arriv\xE9e","Descends lentement. 2 m\xE8tres. 1 m\xE8tre. 50 centim\xE8tres. 10 centim\xE8tres. Arr\xEAt. Ne bouge plus, je d\xE9tache la charge."]]},rr=["Vue d\u2019ensemble","Camion porteur","Grue articul\xE9e","Levage","Stabilisation","Commandes et s\xE9curit\xE9"],rt=[{id:"camion",g:0,s:!0,n:"Camion-grue (vue d\u2019ensemble)",d:"Le camion-grue est un camion porteur avec une grue \xE0 fl\xE8che articul\xE9e, fix\xE9e derri\xE8re la cabine. La grue l\xE8ve et d\xE9place des charges autour du camion.",r:"Le camion-grue est stable seulement sur ses stabilisateurs, sur un sol solide. Planifiez chaque levage."},{id:"cabine",g:1,s:!1,n:"Cabine",d:"La cabine sert \xE0 conduire le camion. Elle n'est pas un poste de commande de la grue.",r:"Avant de conduire, rangez la grue en position de transport et rentrez les stabilisateurs."},{id:"chassis",g:1,s:!0,n:"Ch\xE2ssis",d:"Le ch\xE2ssis porte la grue, le plateau et les essieux. Il re\xE7oit les forces de la grue pendant le levage.",r:"Une fissure dans le ch\xE2ssis ou dans le support de la grue retire le camion du service."},{id:"plateau",g:1,s:!1,n:"Plateau",d:"Le plateau transporte la cargaison derri\xE8re la grue.",r:"Personne ne reste sur le plateau pendant que la grue d\xE9charge."},{id:"acces",g:1,s:!0,n:"Marchepied et poign\xE9es",d:"Le marchepied et les poign\xE9es permettent de monter sur le plateau de fa\xE7on s\xE9curitaire.",r:"Gardez 3 points d'appui. Ne sautez jamais du plateau."},{id:"embase",g:2,s:!0,n:"Base de la grue",d:"La base fixe la grue au ch\xE2ssis. Elle porte la couronne d'orientation et les bo\xEEtiers des stabilisateurs avant.",r:"V\xE9rifiez les boulons de fixation et les soudures de la base pendant l'inspection."},{id:"couronne",g:2,s:!0,n:"Couronne d\u2019orientation",d:"La couronne d'orientation permet \xE0 la colonne de tourner sur la base.",r:"Un jeu ou un bruit anormal \xE0 la rotation indique une usure. Avisez votre superviseur."},{id:"colonne",g:2,s:!0,n:"Colonne",d:"La colonne tourne sur la couronne. Elle porte la fl\xE8che principale et son v\xE9rin.",r:"Pendant la rotation, la fl\xE8che peut coincer une personne contre le camion. Gardez la zone libre.",anim:"rotation"},{id:"fleche1",g:2,s:!0,n:"Fl\xE8che principale",d:"La fl\xE8che principale est articul\xE9e en haut de la colonne. Elle monte et descend.",r:"Une fl\xE8che basse donne une grande port\xE9e et moins de capacit\xE9. V\xE9rifiez le tableau de charge.",anim:"fleches"},{id:"fleche2",g:2,s:!0,n:"Fl\xE8che secondaire",d:"La fl\xE8che secondaire est articul\xE9e au bout de la fl\xE8che principale. Elle se plie et se d\xE9plie comme un coude.",r:"Pliez et d\xE9pliez la fl\xE8che secondaire lentement pr\xE8s des obstacles et des lignes \xE9lectriques.",anim:"fleches"},{id:"rallonges",g:2,s:!0,n:"Rallonges t\xE9lescopiques",d:"Les rallonges sortent de la fl\xE8che secondaire. Elles augmentent la port\xE9e.",r:"Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9. Rentrez les rallonges autant que possible.",anim:"rallonges"},{id:"verin1",g:2,s:!0,n:"V\xE9rin de la fl\xE8che principale",d:"Le v\xE9rin hydraulique l\xE8ve et abaisse la fl\xE8che principale.",r:"V\xE9rifiez les fuites et l'\xE9tat de la tige. Ne cherchez jamais une fuite avec la main.",anim:"fleches"},{id:"verin2",g:2,s:!1,n:"V\xE9rin de la fl\xE8che secondaire",d:"Ce v\xE9rin plie et d\xE9plie la fl\xE8che secondaire.",r:"Un v\xE9rin qui descend seul sous charge indique une fuite interne. Arr\xEAtez et avisez."},{id:"boyaux",g:2,s:!1,n:"Boyaux hydrauliques",d:"Les boyaux am\xE8nent l'huile sous pression aux v\xE9rins.",r:"Un boyau fissur\xE9, gonfl\xE9 ou qui fuit retire la grue du service. Ne touchez pas un boyau sous pression."},{id:"treuil",g:3,s:!0,n:"Treuil",d:"Le treuil enroule le c\xE2ble de levage. Il monte et descend le moufle.",r:"Gardez sur le tambour le nombre minimal de tours de c\xE2ble du fabricant quand le moufle est au plus bas.",anim:"crochet"},{id:"cable",g:3,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le treuil au moufle. Il passe sur la poulie au bout de la fl\xE8che.",r:"Fils cass\xE9s, \xE9crasement, boucle ou rouille : n'utilisez pas la grue.",anim:"crochet"},{id:"moufle",g:3,s:!0,n:"Moufle et crochet",d:"Le moufle porte la poulie et le crochet. Le crochet re\xE7oit les \xE9lingues.",r:"Le crochet est retir\xE9 du service s'il est ouvert, tordu ou fissur\xE9. Placez l'\xE9lingue au fond du crochet.",anim:"crochet"},{id:"linguet",g:3,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche l'\xE9lingue de sortir.",r:"Linguet absent, cass\xE9 ou bloqu\xE9 ouvert : n'utilisez pas le crochet."},{id:"stab",g:4,s:!0,n:"Bras stabilisateurs",d:"Les bras stabilisateurs sortent \xE0 l'horizontale des 2 c\xF4t\xE9s du camion. Ils \xE9largissent la base d'appui.",r:"Sortez les bras au complet, des 2 c\xF4t\xE9s. Restez loin des bras pendant leur sortie.",anim:"stab"},{id:"verinstab",g:4,s:!0,n:"V\xE9rins des stabilisateurs",d:"Les v\xE9rins verticaux descendent les patins au sol et mettent le camion de niveau.",r:"Ne mettez jamais un pied sous un patin. V\xE9rifiez le niveau avant de lever.",anim:"stab"},{id:"patins",g:4,s:!0,n:"Patins",d:"Les patins sont au bout des v\xE9rins. Ils appuient sur le sol.",r:"Placez toujours un calage sous chaque patin.",anim:"stab"},{id:"calage",g:4,s:!0,n:"Calage",d:"Le calage est une plaque large sous le patin. Il r\xE9partit la force sur une plus grande surface de sol.",r:"Calculez la surface du calage selon la force du patin et la capacit\xE9 du sol."},{id:"poste",g:5,s:!0,n:"Poste de commande",d:"Le poste de commande, sur le c\xF4t\xE9 du camion, porte les leviers de la grue et des stabilisateurs.",r:"Choisissez un poste d'o\xF9 vous voyez la charge, avec un chemin de fuite libre."},{id:"leviers",g:5,s:!0,n:"Leviers de commande",d:"Chaque levier commande un mouvement : rotation, fl\xE8che principale, fl\xE8che secondaire, rallonges, treuil. Une \xE9tiquette indique le sens.",r:"Lisez l'\xE9tiquette avant de bouger un levier. Rel\xE2ch\xE9, le levier revient au neutre et le mouvement s'arr\xEAte."},{id:"urgence",g:5,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge arr\xEAte tous les mouvements de la grue.",r:"Faites l'essai chaque jour. En cas de doute, appuyez."},{id:"limiteur",g:5,s:!0,n:"Limiteur de moment de charge",d:"Le limiteur mesure la force dans la grue. Pr\xE8s de la capacit\xE9 maximale, il bloque les mouvements qui augmentent la surcharge.",r:"Ne contournez jamais le limiteur. T\xE9moin rouge : faites seulement les mouvements qui r\xE9duisent la charge."},{id:"temoins",g:5,s:!0,n:"T\xE9moins lumineux",d:"Les t\xE9moins vert, jaune et rouge montrent la charge par rapport \xE0 la capacit\xE9.",r:"T\xE9moin jaune : ralentissez et v\xE9rifiez la port\xE9e. T\xE9moin rouge : arr\xEAtez d'augmenter la charge."},{id:"tableau",g:5,s:!0,n:"Tableau de charge",d:"Le tableau de charge donne la capacit\xE9 de la grue pour chaque port\xE9e.",r:"Le tableau doit \xEAtre en place et lisible. Lisez la capacit\xE9 \xE0 la port\xE9e r\xE9elle."},{id:"reservoir",g:5,s:!1,n:"R\xE9servoir hydraulique",d:"Le r\xE9servoir contient l'huile de la grue. Une pompe entra\xEEn\xE9e par le moteur du camion envoie l'huile aux v\xE9rins.",r:"V\xE9rifiez le niveau d'huile chaque jour, grue rang\xE9e."}],Cs=[{s:"theory",q:"Que doit faire l'employeur avant de vous confier le camion-grue ?",a:["Vous informer des risques, vous former et vous superviser","Vous remettre les cl\xE9s","Vous faire signer un formulaire seulement","Rien si vous avez un permis de conduire"],c:0,e:"LSST, art. 51, par. 9 : informer, former, entra\xEEner et superviser le travailleur."},{s:"theory",q:"Quels sont les 3 devoirs de la diligence raisonnable ?",a:["Pr\xE9voyance, efficacit\xE9, autorit\xE9","Vitesse, prudence, politesse","Inspection, conduite, livraison","Pr\xE9vention, r\xE9paration, assurance"],c:0,e:"Pr\xE9voir les dangers, v\xE9rifier que les r\xE8gles sont appliqu\xE9es, intervenir quand elles ne le sont pas."},{s:"theory",q:"Encourager les employ\xE9s \xE0 \xEAtre prudents suffit-il au devoir d'efficacit\xE9 ?",a:["Non : il faut des directives claires, des m\xE9thodes \xE9crites et une v\xE9rification","Oui, si on le r\xE9p\xE8te souvent","Oui, avec une affiche","Non, il faut seulement un superviseur"],c:0,e:"Le devoir d'efficacit\xE9 exige un syst\xE8me : directives, m\xE9thodes, communication, formation, supervision et \xE9valuation."},{s:"theory",q:"Quand pouvez-vous exercer le droit de refus ?",a:["Si vous avez des motifs raisonnables de croire qu'un travail vous expose, ou expose une autre personne, \xE0 un danger","Si la t\xE2che est d\xE9sagr\xE9able","Si vous n'\xEAtes pas d'accord avec votre salaire","Seulement avec l'accord du syndicat"],c:0,e:"LSST, art. 12. Avisez tout de suite votre sup\xE9rieur imm\xE9diat (art. 15)."},{s:"theory",q:"Selon la LSST, que doit faire le travailleur ?",a:["Prot\xE9ger sa sant\xE9 et ne pas mettre en danger les autres personnes","R\xE9parer lui-m\xEAme la grue","Travailler seul pour \xE9viter les erreurs","Seulement respecter les heures pr\xE9vues"],c:0,e:"LSST, art. 49 : programme de pr\xE9vention, protection de soi et des autres, participation \xE0 l'\xE9limination des risques."},{s:"theory",q:"Quelle norme CSA porte sur les grues articul\xE9es ?",a:["CSA Z150.3","CSA B167","CSA Z94.1","CSA W59"],c:0,e:"CSA Z150.3 : code de s\xE9curit\xE9 des grues articul\xE9es. La norme B167 vise les ponts roulants."},{s:"safety",q:"Quelle est la distance d'approche minimale d'une ligne de moins de 125 000 V ?",a:["3 m","1 m","5 m","50 cm"],c:0,e:"CSTC, art. 5.2.1 : 3 m sous 125 000 V, 5 m jusqu'\xE0 250 000 V, 8 m jusqu'\xE0 550 000 V, 12 m au-del\xE0."},{s:"safety",q:"La grue est \xE0 10 m d'une ligne, mais la fl\xE8che d\xE9ploy\xE9e peut l'atteindre. Est-ce s\xE9curitaire ?",a:["Non : la fl\xE8che ne doit pas pouvoir atteindre la distance d'approche","Oui : le camion est \xE0 10 m","Oui, si l'op\xE9rateur est prudent","Oui, si la ligne semble isol\xE9e"],c:0,e:"C'est la port\xE9e de la fl\xE8che qui compte. D\xE9placez le camion ou r\xE9glez le limiteur de port\xE9e."},{s:"safety",q:"Dans quel ordre sortent les stabilisateurs ?",a:["D'abord \xE0 l'horizontale, puis les v\xE9rins descendent au sol","D'abord les v\xE9rins, puis les bras","Les deux en m\xEAme temps, vite","Un seul c\xF4t\xE9 suffit"],c:0,e:"Les bras sortent, puis les v\xE9rins descendent sur les patins et le calage."},{s:"safety",q:"Pourquoi placer un calage sous chaque patin ?",a:["Pour r\xE9partir la force sur une plus grande surface de sol","Pour prot\xE9ger la peinture","Pour lever le camion plus haut","Pour r\xE9duire le bruit"],c:0,e:"Surface n\xE9cessaire = force \xF7 capacit\xE9 du sol. Plus de surface, moins de pression."},{s:"safety",q:"Une force de 60 kN sur un sol de 20 N/cm\xB2. Quelle surface de calage faut-il ?",a:["3 000 cm\xB2, environ 55 cm \xD7 55 cm","300 cm\xB2","30 cm\xB2","Aucune sur l'asphalte"],c:0,e:"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2."},{s:"safety",q:"Le t\xE9moin rouge du limiteur s'allume. Que pouvez-vous faire ?",a:["Seulement les mouvements qui r\xE9duisent la charge","Continuer lentement","Contourner le limiteur","Sortir les rallonges"],c:0,e:"Rentrez les rallonges, relevez la fl\xE8che ou descendez la charge."},{s:"safety",q:"Le tableau donne 2 700 kg \xE0 8 m et 2 350 kg \xE0 9 m. La port\xE9e est de 8,5 m. Quelle capacit\xE9 utilisez-vous ?",a:["2 350 kg","2 525 kg","2 700 kg","3 000 kg"],c:0,e:"Prenez la capacit\xE9 de la port\xE9e plus grande. Ne faites pas de moyenne."},{s:"safety",q:"Que se passe-t-il quand la port\xE9e augmente ?",a:["La capacit\xE9 de la grue diminue","La capacit\xE9 augmente","Rien ne change","La grue devient plus stable"],c:0,e:"Comme un poids tenu bras tendu : plus la charge est loin, plus elle p\xE8se sur la grue."},{s:"safety",q:"Comment chercher une fuite hydraulique ?",a:["Avec un carton, jamais avec la main","Avec la main gant\xE9e","Avec un doigt mouill\xE9","En serrant le boyau"],c:0,e:"Un jet tr\xE8s fin peut percer la peau, m\xEAme \xE0 travers un gant."},{s:"safety",q:"Comment monter sur le plateau ?",a:["Par le marchepied, avec 3 points d'appui","Par la roue arri\xE8re","En sautant","Par le stabilisateur"],c:0,e:"Utilisez les marchepieds et les poign\xE9es pr\xE9vus. Gardez 3 points d'appui."},{s:"safety",q:"Un travailleur reste sur le plateau pendant que vous d\xE9chargez. Que faites-vous ?",a:["J'arr\xEAte et je le fais descendre hors de la zone","Je l\xE8ve plus haut au-dessus de lui","Je klaxonne et je continue","Je l\xE8ve plus lentement"],c:0,e:"Personne sous la charge. Une charge peut tomber des fourches ou des \xE9lingues."},{s:"safety",q:"Avant de lever la charge au complet, que faites-vous ?",a:["Je la l\xE8ve de quelques centim\xE8tres et je v\xE9rifie l'\xE9quilibre et l'attache","Je la l\xE8ve \xE0 hauteur des yeux","Je fais une rotation rapide","Je sors les rallonges"],c:0,e:"La norme CSA Z150.3 demande de v\xE9rifier l'\xE9quilibre et l'attache avant de lever plus haut."},{s:"safety",q:"Qui fait l'inspection annuelle de la grue ?",a:["Une personne qualifi\xE9e, \xE0 la demande du propri\xE9taire","Le conducteur, seul","Le client","Personne si la grue est neuve"],c:0,e:"CSA Z150.3 : inspection compl\xE8te, \xE9crite et conserv\xE9e, faite par une personne qualifi\xE9e."},{s:"safety",q:"Pendant l'inspection quotidienne, le linguet du crochet est cass\xE9. Que faites-vous ?",a:["Je n'utilise pas le crochet et j'avise mon superviseur","Je l'attache avec du fil","Je l'utilise pour les charges l\xE9g\xE8res","Je continue sans rien dire"],c:0,e:"Une d\xE9fectuosit\xE9 retire l'\xE9quipement du service jusqu'\xE0 la r\xE9paration."},{s:"signals",q:"Qui peut donner le signal d'arr\xEAt d'urgence ?",a:["Toute personne","Seulement le signaleur d\xE9sign\xE9","Seulement le superviseur","Seulement le client"],c:0,e:"Un seul signaleur donne les mouvements. Toute personne peut demander l'arr\xEAt d'urgence."},{s:"signals",q:"Le signal n'est pas clair. Que fait l'op\xE9rateur ?",a:["Il arr\xEAte et attend un signal clair","Il devine le mouvement","Il continue le mouvement en cours","Il fait le mouvement inverse"],c:0,e:"Un mouvement impr\xE9vu peut frapper le signaleur ou une autre personne."},{s:"signals",q:"Pendant un guidage par radio, l'op\xE9rateur n'entend plus le signaleur. Que fait-il ?",a:["Il arr\xEAte tous les mouvements","Il termine le mouvement","Il l\xE8ve la charge plus haut","Il klaxonne et continue"],c:0,e:"Sans communication, aucun mouvement."}],Ol="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",va=[{r:"Inspectez la grue chaque jour et remplissez la fiche",art:{th:"Inspection quotidienne"}},{r:"Connaissez le poids et la port\xE9e avant de lever",art:{th:"Planifier le levage"}},{r:"Respectez le tableau de charge \xE0 la port\xE9e r\xE9elle",art:{th:"Tableau de charge"}},{r:"Sortez les stabilisateurs au complet, avec un calage",art:{th:"Stabilisateurs"}},{r:"Restez hors de la distance d\u2019approche des lignes \xE9lectriques",art:{th:"Lignes \xE9lectriques"}},{r:"Personne sous la charge, personne sur le plateau",art:{th:"Personne sous la charge"}},{r:"Ne d\xE9placez jamais la charge vers vous",art:{th:"Position de l'op\xE9rateur"}},{r:"Ne contournez jamais le limiteur",art:{th:"Limiteur de moment de charge"}},{r:"Un seul signaleur ; arr\xEAtez si le signal n\u2019est pas clair",art:{sig:"arret"}},{r:"Bloquez chaque pi\xE8ce avant de retirer le gr\xE9age",art:{th:"Cargaison et arrimage"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),Zh=[{s:"Je connais mes obligations, celles de l\u2019employeur et le droit de refus.",tab:"theory"},{s:"Je relie chaque accident \xE9tudi\xE9 \xE0 sa mesure de pr\xE9vention.",tab:"accidents"},{s:"Je lis un tableau de charge et je calcule un calage.",tab:"safety"},{s:"Je connais les distances d\u2019approche des lignes \xE9lectriques.",tab:"safety"},{s:"Je nomme les pi\xE8ces essentielles du camion-grue et leur r\xF4le.",tab:"discover"},{s:"Je fais et je reconnais les signaux \xE0 bras normalis\xE9s.",tab:"signals"}],Jh=[{t:"Pratique supervis\xE9e",d:"Sur le camion-grue, avec votre formateur : inspection, installation, levages \xE0 vide, puis avec charge."},{t:"\xC9valuation",d:"Le formateur \xE9value l'inspection, l'installation, les man\u0153uvres et la communication."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les grues de son milieu de travail."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur, une nouvelle grue ou un nouvel accessoire."}],Bl=[["La s\xE9curit\xE9 d\u2019abord","Respectez les proc\xE9dures et les consignes. En cas de doute, arr\xEAtez."],["Inspection r\xE9guli\xE8re","Inspectez avant chaque utilisation. Remplissez la fiche avec des commentaires pr\xE9cis."],["Distance des lignes","La grue ne doit jamais pouvoir atteindre la distance d'approche d'une ligne \xE9lectrique."],["Formation et qualification","Op\xE9rateurs et signaleurs sont form\xE9s et autoris\xE9s pour leur t\xE2che."],["Communication","Un signaleur, des signaux normalis\xE9s, une radio claire."],["Urgence","Connaissez l'arr\xEAt d'urgence et le plan d'urgence du chantier."],["Utilisation correcte","Suivez le manuel du fabricant. R\xE9glez les limiteurs pour chaque t\xE2che."],["Documentation","\xC9crivez les inspections et les d\xE9fectuosit\xE9s. Informez votre superviseur."]],jh=[{id:"blocs",n:"Palette de blocs",kg:900,size:[1.1,.9,1.1],at:[1.4,5.2],kind:"blocs"},{id:"madriers",n:"Paquet de madriers",kg:1400,size:[3,.55,.9],at:[-3.2,5.6],kind:"bois"},{id:"poutre",n:"Poutre d\u2019acier",kg:2400,size:[4,.35,.35],at:[-4.4,-4.6],kind:"acier"},{id:"beton",n:"Bloc de b\xE9ton",kg:3e3,size:[1.2,1,1.2],at:[3.6,8.2],kind:"beton"}],Ut={start:"Sortez d\u2019abord les stabilisateurs. Aucun mouvement de grue sans stabilisateurs.",stabFirst:"Sortez d\u2019abord les stabilisateurs : sans eux, le camion peut se renverser.",stabOut:"Les bras sortent, puis les v\xE9rins descendent sur le calage. Vous pouvez maintenant utiliser la grue.",stowFirst:"Rangez la grue avant de rentrer les stabilisateurs. Utilisez le bouton Ranger la grue.",loadFirst:"D\xE9posez et d\xE9crochez la charge avant de ranger la grue.",stabIn:"Les v\xE9rins remontent, puis les bras rentrent. Le camion peut rouler.",stowing:"La grue revient en position de transport.",overload:"Surcharge : le limiteur bloque ce mouvement. R\xE9duisez la port\xE9e ou descendez la charge.",side:"C\xE2ble inclin\xE9 : placez la t\xEAte de fl\xE8che \xE0 la verticale de la charge avant de lever.",ground:"Mouvement bloqu\xE9 : la fl\xE8che ou la charge touche un obstacle.",hookFar:"Le crochet est trop loin. Placez le crochet juste au-dessus de la charge, puis descendez-le.",hooked:"Charge accroch\xE9e. Levez lentement et v\xE9rifiez le t\xE9moin du limiteur.",released:"Charge d\xE9croch\xE9e.",notDown:"D\xE9posez la charge au sol avant de la d\xE9crocher.",stop:"Arr\xEAt : tous les mouvements sont arr\xEAt\xE9s."};var Xe=i=>document.querySelector(i),Dn=i=>[...document.querySelectorAll(i)],ei=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Bi=i=>ei(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Rs=(i,e,t)=>Math.max(e,Math.min(t,i)),Vl=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Kh=["Le camion-grue de la formation est un **camion porteur \xE0 plateau**. Une **grue \xE0 fl\xE8che articul\xE9e** est fix\xE9e derri\xE8re la cabine.","La grue fait **5 mouvements** : la rotation, la fl\xE8che principale, la fl\xE8che secondaire, les rallonges et le treuil. Les **stabilisateurs** sortent avant tout levage.","L'op\xE9rateur commande la grue avec les **leviers** du poste de commande, sur le c\xF4t\xE9 du camion. Le **limiteur de moment de charge** surveille la capacit\xE9.","Utilisez les boutons de mouvement sous la vue : stabilisateurs, rotation, fl\xE8ches, rallonges et crochet. Le bouton Transport range la grue."],Hl=i=>`${i.n}. ${i.d} ${i.r}`,xa=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:.7,pitch:.35,dist:18,target:new L(0,2.5,0)},this.cam={yaw:.7,pitch:.35,dist:18,target:new L(0,2.5,0)},this.buildAnim(),this.buildList(),this.bindPointer(),Xe("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Xe("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),Dn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)}))}buildList(){let e=rt.filter(s=>s.s).length;this.ref=new Map;let t=0;rr.forEach((s,r)=>rt.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${ei(Fi("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le camion-grue.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${rt.length}</small></button></div>`;rr.forEach((s,r)=>{let a=rt.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${ei(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${ei(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Xe("#xp-list").innerHTML=n,Xe("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Xe("#xp-list").classList.toggle("only-key",e==="key"),Dn(".xp-filter [data-filter]").forEach(n=>{let s=n.dataset.filter===e;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return rr.forEach((t,n)=>rt.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=rt.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Xe("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${rt.length} en tout`,Xe("#xp-bar").style.width=`${t/e.length*100}%`,Dn(".xp-sec").forEach(r=>{let a=rt.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Xe("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return rt.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.showScreen(null),Xe("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,rt.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Xe("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Xe("#xp-label").style.display="none",t.truck.highlight(null),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.userZoom=!1,this.app.truck.highlight(null),Object.assign(this.orbit,{yaw:.75,pitch:.3,dist:19}),this.orbit.target.set(-.5,2.6,0),Xe("#xp-label").style.display="none",Dn(".xp-detail").forEach(e=>e.remove()),Dn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.viewMode="iso",this.syncViewBtns(),this.fillSheet())}select(e){this.hideLabel=!1,this.userZoom=!1;let t=rt.length;this.idx=(e+t)%t;let n=rt[this.idx],s=this.app.truck;n.anim&&!document.body.classList.contains("xp-quiz")&&this.anim(n.anim,!0),s.highlight(n.id);let r=s.partSize(n.id);this.orbit.target.copy(s.partCenter(n.id)),this.orbit.dist=Rs(r*1.5,2.2,30),n.id==="camion"&&(this.orbit.target.set(-.5,2.6,0),this.orbit.dist=19),["poste","leviers","urgence","limiteur","temoins","tableau"].includes(n.id)&&(this.orbit.yaw=Math.PI,this.orbit.pitch=.15,this.orbit.dist=Math.max(this.orbit.dist,2.6)),Xe("#xp-label").textContent=n.n,Dn(".xp-detail").forEach(o=>o.remove()),Dn(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let a=Xe(".xp-item.active");if(this.catalog()){this.syncProgress(),this.viewMode=r<2.2?"proche":this.viewMode&&this.viewMode!=="proche"?this.viewMode:"iso",this.applyView(),this.fillSheet(),a&&requestAnimationFrame(()=>a.scrollIntoView({block:"nearest"}));return}if(a){let o=document.createElement("div");o.className="xp-detail",o.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${Bi(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Bi(n.r)}</p></div>`,a.after(o),requestAnimationFrame(()=>{a.scrollIntoView({block:"nearest"}),o.scrollIntoView({block:"nearest"})})}this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(Hl(rt[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Xe(`.xp-item[data-part="${rt.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Xe("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.userZoom=!1,this.applyView()}applyView(){let e={iso:[.75,.3],avant:[Math.PI/2,.12],arriere:[-Math.PI/2,.15],gauche:[Math.PI,.12],droite:[0,.12],dessus:[-Math.PI/2,1.35]};if(this.viewMode!=="proche"){let[t,n]=e[this.viewMode]||e.iso;this.orbit.yaw=t,this.orbit.pitch=n,this.idx<0||rt[this.idx].id==="camion"?(this.orbit.dist=19,this.orbit.target.set(-.5,2.6,0)):this.orbit.dist=Math.max(this.orbit.dist,9)}else this.idx>=0&&(this.orbit.pitch=.2,this.orbit.dist=Rs(this.app.truck.partSize(rt[this.idx].id)*1.6,1.8,6));this.syncViewBtns()}syncViewBtns(){Dn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e)return;let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+s,l=Rs(t*.19,290,380),c=o+l+s,h=t-c-s,u=Math.round(h*.6),d=h-u-s,p=Math.round((n-3*s)*.74),g=(m,f,E,S,_)=>Object.assign(Xe(m).style,{left:`${f}px`,top:`${E}px`,width:`${S}px`,height:`${_}px`});g("#xp-right",o,s,l,n-2*s),g("#xp-sheet",c,s,d,p),g("#xp-view",c+d+s,s,u,p),g("#xp-foot",c,2*s+p,h,n-3*s-p);let v={l:c+d+s,t:s,w:u,h:p};Object.assign(Xe("#xp-anim").style,{left:`${v.l+8}px`,top:`${v.t+v.h-Xe("#xp-anim").offsetHeight-8}px`,width:`${v.w-16}px`})}fillSheet(){let e=Xe("#xp-sheet"),t=Xe("#xp-foot"),n=rt[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${ei(Xe("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le camion-grue</h2>${Kh.slice(0,2).map(r=>`<p>${Bi(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Kh.slice(2).map(r=>`<p>${Bi(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le camion-grue.</p></div>${s}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${ei(rr[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${ei(n.n)}</h2><h4>Fonction</h4><p>${Bi(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Bi(n.r)}</p></div>${s}</div>`}buildAnim(){let e=document.createElement("div");e.id="xp-anim",e.className="xp-anim",e.setAttribute("role","group"),e.setAttribute("aria-label","Mouvements du camion-grue"),e.innerHTML=`<div class="xa-btns">${[["stab","Stabilisateurs"],["rotation","Rotation"],["fleches","Fl\xE8ches"],["rallonges","Rallonges"],["crochet","Crochet"],["transport","Transport"]].map(([t,n])=>`<button data-anim="${t}">${n}</button>`).join("")}</div>
      <div class="xa-read"><span>Port\xE9e <b id="xa-reach">\u2013</b></span><span>Capacit\xE9 <b id="xa-cap">\u2013</b></span><span class="xa-lim" id="xa-lim"></span></div><div class="xa-msg" id="xa-msg"></div>`,document.getElementById("explore").appendChild(e),e.addEventListener("click",t=>{let n=t.target.closest("[data-anim]");n&&(t.stopPropagation(),this.anim(n.dataset.anim))})}anim(e,t=!1){let n=this.app.truck,s=n.target,r=l=>{Xe("#xa-msg").textContent=l},a=s.stabH>.99&&s.stabV>.99;if(e==="transport"){n.setTarget({...Et}),r("La grue revient en position de transport. Les stabilisateurs rentrent en dernier.");return}if(e==="stab"){if(a&&!t){if(Math.abs(s.a1-Et.a1)>.01||Math.abs(s.a2-Et.a2)>.01){r("Rangez la grue avant de rentrer les stabilisateurs.");return}n.setTarget({stabH:0,stabV:0}),r("Les v\xE9rins remontent, puis les bras rentrent.")}else n.setTarget({stabH:1,stabV:1}),r("Les bras sortent \xE0 l\u2019horizontale, puis les v\xE9rins descendent sur le calage.");return}a||(n.setTarget({stabH:1,stabV:1}),r("Les stabilisateurs sortent d\u2019abord : aucun mouvement de grue sans stabilisateurs."));let o=()=>{Math.abs(s.a2-Et.a2)<.01&&n.setTarget({a1:Bt.a1,a2:Bt.a2})};if(e==="rotation"&&(o(),n.setTarget({slew:!t&&Math.abs(s.slew-Bt.slew)<.01?-Bt.slew:Bt.slew}),a&&r("La colonne tourne sur la couronne d\u2019orientation.")),e==="fleches"){let l=!t&&Math.abs(s.a2-Et.a2)>.01&&Math.abs(s.a1-.25)>.01;n.setTarget(l?{a1:.25,a2:-.05}:{a1:Bt.a1,a2:Bt.a2}),a&&r(l?"Fl\xE8ches basses : la port\xE9e augmente, la capacit\xE9 diminue.":"La fl\xE8che principale monte, la fl\xE8che secondaire se d\xE9plie.")}e==="rallonges"&&(o(),n.setTarget({ext:!t&&s.ext>.9?0:1}),a&&r("Chaque m\xE8tre de rallonge r\xE9duit la capacit\xE9.")),e==="crochet"&&(o(),n.setTarget({drop:!t&&s.drop>3?1:4.5}),a&&r("Le treuil d\xE9roule le c\xE2ble : le moufle descend."))}syncAnim(){let e=this.app.truck,t=e.state,n=Math.abs(t.a2-Et.a2)<.05,s=e.reach(),r=Ts(s),a=c=>c.toFixed(1).replace(".",",");Xe("#xa-reach").textContent=n?"\u2013":`${a(s)} m`,Xe("#xa-cap").textContent=n?"\u2013":`${r.toLocaleString("fr-CA")} kg`;let o=n||!r?0:1800/r;e.limit=n?"off":o>=1?"rouge":o>=.9?"jaune":"vert";let l=Xe("#xa-lim");l.className=`xa-lim ${e.limit}`,l.textContent=n?"Grue rang\xE9e":`Charge 1 800 kg : ${Math.round(o*100)} %`}centerInFrame(e,t,n){let s=Xe("#xp-view");if(!s)return;let r=s.getBoundingClientRect();if(r.height<40)return;let a=s.querySelector(".xv-views"),o=Xe("#xp-anim"),l=s.querySelector(".xv-hint"),c=a?a.getBoundingClientRect().bottom-r.top+6:0,h=r.bottom;for(let A of[o,l])if(A&&A.offsetParent!==null){let P=A.getBoundingClientRect();P.height&&P.top>r.top+r.height*.4&&(h=Math.min(h,P.top))}let u=r.bottom-h+4,d=1-2*c/r.height,p=-1+2*u/r.height;if(d-p<.3)return;let g=this.idx<0?"camion":rt[this.idx].id,v=this.app.truck.partBox(g);if(v.isEmpty())return;let m=new L,f=9,E=-9,S=9,_=-9;for(let A=0;A<8;A++){if(m.set(A&1?v.max.x:v.min.x,A&2?v.max.y:v.min.y,A&4?v.max.z:v.min.z).project(e),m.z>1)return;f=Math.min(f,m.x),E=Math.max(E,m.x),S=Math.min(S,m.y),_=Math.max(_,m.y)}let k=(f+E)/2,C=(S+_)/2-(p+d)/2,R=Math.tan(Ph.degToRad(e.fov)/2),U=new L().setFromMatrixColumn(e.matrixWorld,0),M=new L().setFromMatrixColumn(e.matrixWorld,1),y=Math.min(1,n*1.5);if(this.frameAdj.addScaledVector(U,k*t*R*e.aspect*y).addScaledVector(M,C*t*R*y),this.frameAdj.length()>6&&this.frameAdj.setLength(6),this.userZoom)return;let T=Math.max((E-f)/2,(_-S)/(d-p))/.8;Number.isFinite(T)&&T>.05&&(this.fitScale=Rs((this.fitScale||1)*(1+(T-1)*y*.6),.25,3))}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Vl(rt.filter(n=>n.s&&n.id!=="camion")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Xe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Xe("#xq-again").onclick=()=>this.startQuiz(),Xe("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(rt.indexOf(t)),Xe("#xp-label").style.display="none",this.hideLabel=!0;let n=Vl([t,...Vl(rt.filter(s=>s!==t&&s.id!=="camion")).slice(0,3)]);Xe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${rt.indexOf(s)}">${ei(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,Dn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===rt.indexOf(t);r&&e.good++,Dn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===rt.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Xe("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Xe("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${ei(t.n)}.</b>`} ${Bi(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Xe("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}bindPointer(){let e=this.app.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{this.app.mode==="explore"&&(t={x:n.clientX,y:n.clientY,moved:0})}),window.addEventListener("pointermove",n=>{if(!t||this.app.mode!=="explore")return;let s=n.clientX-t.x,r=n.clientY-t.y;t.moved+=Math.abs(s)+Math.abs(r),t.x=n.clientX,t.y=n.clientY,this.orbit.yaw-=s*.006,this.orbit.pitch=Rs(this.orbit.pitch+r*.005,-.6,1.35)}),window.addEventListener("pointerup",n=>{t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(n),t=null}),e.addEventListener("wheel",n=>{this.app.mode==="explore"&&(this.userZoom=!0,this.orbit.dist=Rs(this.orbit.dist*(n.deltaY>0?1.1:.9),1.5,40))},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Xe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new He((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new ca;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,d]of Object.entries(t.truck.parts))for(let p of d)a.push(p),o.set(p,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=rt.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!rt[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*4);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist+=(n.dist-t.dist)*s,t.target.lerp(n.target,s);let a=this.app.camera,o=document.body.classList.contains("xp-catalog");this.frameAdj||(this.frameAdj=new L),o||(this.frameAdj.set(0,0,0),this.fitScale=1);let l=t.target.clone().add(this.frameAdj),c=t.dist*(this.fitScale||1);if(a.position.set(l.x+Math.sin(t.yaw)*Math.cos(t.pitch)*c,Math.max(.3,l.y+Math.sin(t.pitch)*c),l.z+Math.cos(t.yaw)*Math.cos(t.pitch)*c),a.lookAt(l),o){let m=Xe("#xp-view").getBoundingClientRect();m.height>40&&(a.aspect=m.width/m.height,a.updateProjectionMatrix()),a.updateMatrixWorld(),this.centerInFrame(a,c,this.snapFrame?1:Math.min(1,e*4)),this.snapFrame=!1}this.layoutCatalog(),this.syncAnim();let h=Xe("#xp-label");if(this.idx<0||this.hideLabel){h.style.display="none";return}let u=rt[this.idx].id,d=this.app.truck.partBox(u);if(d.isEmpty())return;let p=d.getCenter(new L);a.updateMatrixWorld();let g=new L(p.x,d.max.y,p.z).project(a),v=document.body.classList.contains("xp-catalog")?Xe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};h.style.left=`${v.left+(g.x*.5+.5)*v.width}px`,h.style.top=`${v.top+(-g.y*.5+.5)*v.height}px`,h.style.display=g.z<1&&Math.abs(g.x)<.98&&Math.abs(g.y)<.98?"block":"none"}};var R0=/xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;function L0(i){return!i||/pupitre/i.test(i.id)?!1:i.mapping==="standard"||R0.test(i.id)}var Qh=new Map,Vi=(i,e)=>({pressed:!!i,value:e==null?i?1:0:e,touched:!!i});function P0(i){if(!i||i.mapping==="standard")return i;let e=r=>i.buttons[r]||Vi(!1),t=r=>i.axes[r]||0,n,s;if(i.axes.length>=6){let r=i.index+"|"+i.id,a=Qh.get(r)||{};Qh.set(r,a);let o=d=>{let p=t(d);return p!==0&&(a[d]=!0),a[d]?Math.min(1,Math.max(0,(p+1)/2)):0},l=o(2),c=o(5),h=t(6),u=t(7);n=[e(0),e(1),e(2),e(3),e(4),e(5),Vi(l>.1,l),Vi(c>.1,c),e(6),e(7),e(9),e(10),Vi(u<-.5||e(11).pressed),Vi(u>.5||e(12).pressed),Vi(h<-.5||e(13).pressed),Vi(h>.5||e(14).pressed),e(8)],s=[t(0),t(1),t(3),t(4)]}else n=Array.from({length:17},(r,a)=>e(a)),s=[t(0),t(1),t(2),t(3)];return{id:i.id,index:i.index,connected:i.connected,mapping:"standard",buttons:n,axes:s,original:i}}function eu(i){let e=[...navigator.getGamepads?navigator.getGamepads():[]].filter(n=>n&&n.connected&&n!==i&&!/pupitre/i.test(n.id)),t=e.find(n=>n.mapping==="standard")||e.find(n=>L0(n))||e[0];return t?P0(t):null}var Tt=i=>document.querySelector(i),tu=i=>[...document.querySelectorAll(i)],Ls=(i,e,t)=>Math.max(e,Math.min(t,i)),I0=(i,e=1)=>i.toFixed(e).replace(".",","),$l=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,D0=9.81,nu=.73,iu=.66,Ps=[{k:"slew",n:"Rotation",pos:"\u25C0 Gauche",neg:"Droite \u25B6",keys:["ArrowLeft","ArrowRight"],kl:["\u2190","\u2192"],v:.35,min:-3,max:3,c:"rot",tip:"Rotation de la colonne. Gauche et droite : vues du poste de commande, quand vous regardez la charge."},{k:"a1",n:"Fl\xE8che principale",s:"Fl\xE8che 1",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["ArrowUp","ArrowDown"],kl:["\u2191","\u2193"],v:.2,min:-.2,max:1.3,c:"f1"},{k:"a2",n:"Fl\xE8che secondaire",s:"Fl\xE8che 2",pos:"\u25B2 Monter",neg:"\u25BC Descendre",keys:["r","f"],kl:["R","F"],v:.3,min:-2.75,max:.3,c:"f2"},{k:"ext",n:"Rallonges",pos:"Sortir",neg:"Rentrer",keys:["t","g"],kl:["T","G"],v:.1,min:0,max:1,c:"ral"},{k:"drop",n:"Treuil",pos:"\u25BC Descendre",neg:"\u25B2 Monter",keys:["h","y"],kl:["H","Y"],v:.7,min:.25,max:14,c:"tr",flip:!0}],ar=[["poste","Poste","1","Vue du poste de commande, c\xF4t\xE9 gauche du camion"],["dessus","Dessus","2","Vue de dessus, l'avant du camion en haut"],["orbite","Orbite","3","Vue libre : glissez pour tourner autour du camion"]],ya=class{constructor(e){this.app=e,this.on=!1,this.keys=new Set,this.hold={},this.vel={},this.cam="orbite",this.orbit={yaw:-.75,pitch:.42,dist:19,target:new L(-1,1.6,1.5)},this.look=new L(0,2,3),this.pad={prev:[]},this.buildLoads(),this.buildUI(),this.bindKeys(),this.bindPointer()}buildLoads(){let e=this.group=new yt;e.visible=!1,this.app.scene.add(e);let t=(a,o={})=>{var l,c;return new Yt({color:a,roughness:(l=o.r)!=null?l:.8,metalness:(c=o.m)!=null?c:.05})},n=(a,o,l,c,h,u=0,d=0,p=0)=>{let g=new ke(new Mn(a,o,l),c);return g.position.set(u,d,p),g.castShadow=!0,g.receiveShadow=!0,h.add(g),g};this.loads=jh.map(a=>{let[o,l,c]=a.size,h=new yt;if(a.kind==="blocs"){n(o,.14,c,t(12160338),h,0,.07,0);for(let d=0;d<2;d++)for(let p=0;p<2;p++)n(o/2-.03,l-.16,c/2-.03,t(10331046,{r:.95}),h,(d-.5)*o/2,.14+(l-.14)/2,(p-.5)*c/2)}else if(a.kind==="bois"){for(let d=0;d<3;d++)for(let p=0;p<4;p++)n(o,l/3-.01,c/4-.01,t(d%2?13805930:13146970),h,0,(d+.5)*l/3,(p-1.5)*c/4);for(let d of[-o/3,o/3])n(.04,l+.01,c+.02,t(2841994),h,d,l/2,0)}else if(a.kind==="acier"){let d=t(6055536,{m:.6,r:.5});n(o,.04,c,d,h,0,.02,0),n(o,.04,c,d,h,0,l-.02,0),n(o,l-.08,.04,d,h,0,l/2,0)}else n(o,l,c,t(12039341,{r:.95}),h,0,l/2,0),n(.06,.25,.06,t(7173243,{m:.5}),h,0,l+.1,0);let u=new ke(new Xt(1.5,.5),new bn({map:this.tagTex(`${a.kg.toLocaleString("fr-CA")} kg`),transparent:!0}));u.position.set(0,l+.6,0),h.add(u),u.userData.bill=!0,e.add(h);for(let d of[-1,1])n(.1,.08,Math.max(c,1)+.2,t(9071168),e,a.at[0]+d*o*.3,.04,a.at[1]);return{def:a,obj:h,tag:u,w:o,h:l,d:c,x:0,y:0,z:0}});let s=new Yt({color:3112242,roughness:.7});this.slings=[0,1,2,3].map(()=>{let a=new ke(new Ni(.018,.018,1,6),s);return a.visible=!1,e.add(a),a});let r=new ke(new Xt(3.2,3.2),new bn({map:this.zoneTex(),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.set(-.6,.012,8.8),e.add(r)}tagTex(e){let t=document.createElement("canvas");t.width=256,t.height=86;let n=t.getContext("2d");n.fillStyle="#1e516d",n.fillRect(0,0,256,86),n.fillStyle="#fff",n.font="700 52px Barlow Condensed, Arial Narrow, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,128,46);let s=new Pn(t);return s.colorSpace=Ct,s}zoneTex(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.strokeStyle="#f2b705",t.lineWidth=14,t.strokeRect(10,10,236,236),t.fillStyle="#f2b705",t.font="700 44px Barlow Condensed, Arial Narrow, sans-serif",t.textAlign="center",t.fillText("D\xC9P\xD4T",128,140);let n=new Pn(e);return n.colorSpace=Ct,n}buildUI(){let e=document.createElement("div");e.id="free",e.className="hidden";let t=n=>`<div class="fr-grp fr-${n.c}" title="${n.tip||n.n}"><span class="fr-lab"><span class="fr-full">${n.n}</span><span class="fr-short">${n.s||n.n}</span></span>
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
        ${Ps.map(t).join("")}
        <div class="fr-grp fr-hk"><span class="fr-lab">Crochet</span>
          <button type="button" data-fr="hook" id="fr-hook">Accrocher<kbd>Espace</kbd></button>
          <button type="button" data-fr="stow" title="La grue revient seule en position de transport">Ranger la grue<kbd>P</kbd></button></div>
        <div class="fr-grp fr-ctl"><span class="fr-lab">Vue</span>
          <div class="fr-cams">${ar.map(([n,s,r,a])=>`<button type="button" data-cam="${n}" title="${a}">${s}<kbd>${r}</kbd></button>`).join("")}</div>
          <div class="fr-cams"><button type="button" class="fr-stop" data-fr="stop" title="Arr\xEAt : tous les mouvements s'arr\xEAtent">Arr\xEAt<kbd>\xC9chap</kbd></button><button type="button" data-fr="reset">Recommencer</button></div></div>
      </div>
      <div class="fr-rotate panel" role="status"><b>Tournez votre appareil \xE0 l'horizontale</b><span>\xC0 l'horizontale, le poste de commande est sous la vue du camion-grue.</span></div>
      <p class="fr-hint" id="fr-hint">Glissez pour tourner la vue \xB7 molette ou pincement pour zoomer</p>`,document.body.appendChild(e),e.addEventListener("click",n=>{let s=n.target.closest("[data-fr]");s&&this.action(s.dataset.fr);let r=n.target.closest("[data-cam]");r&&this.setCam(r.dataset.cam)}),e.querySelectorAll(".fr-hold").forEach(n=>{let s=n.dataset.ax,r=+n.dataset.dir,a=l=>{l.preventDefault();try{n.setPointerCapture(l.pointerId)}catch{}this.hold[s]=r,n.classList.add("on")},o=()=>{this.hold[s]===r&&(this.hold[s]=0),n.classList.remove("on")};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())})}bindKeys(){let e={};for(let t of Ps)e[t.keys[0]]=[t.k,1],e[t.keys[1]]=[t.k,-1];this.keymap=e,addEventListener("keydown",t=>{if(!this.on||t.target.closest&&t.target.closest("input, select, textarea"))return;let n=t.key.length===1?t.key.toLowerCase():t.key;if(e[n]){this.keys.add(n),t.preventDefault();return}t.repeat||(n==="s"?this.action(this.stabOutT()?"stab-in":"stab-out"):n===" "?(t.preventDefault(),this.action("hook")):n==="p"?this.action("stow"):n==="Escape"?this.action("stop"):n==="1"||n==="2"||n==="3"?this.setCam(ar[+n-1][0]):n==="c"&&this.nextCam())}),addEventListener("keyup",t=>{let n=t.key.length===1?t.key.toLowerCase():t.key;this.keys.delete(n)}),addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}bindPointer(){let e=this.app.renderer.domElement,t=new Map,n=0;e.addEventListener("pointerdown",r=>{this.on&&(t.set(r.pointerId,{x:r.clientX,y:r.clientY}),n=0)}),addEventListener("pointermove",r=>{if(!this.on||!t.has(r.pointerId))return;let a=t.get(r.pointerId),o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,t.size>=2){let[c,h]=[...t.values()],u=Math.hypot(c.x-h.x,c.y-h.y);n&&(this.orbit.dist=Ls(this.orbit.dist*n/u,6,45)),n=u;return}this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.yaw-=o*.006,this.orbit.pitch=Ls(this.orbit.pitch+l*.005,.05,1.4)});let s=r=>{t.delete(r.pointerId),n=0};addEventListener("pointerup",s),addEventListener("pointercancel",s),e.addEventListener("wheel",r=>{this.on&&(this.cam!=="orbite"&&this.setCam("orbite",!0),this.orbit.dist=Ls(this.orbit.dist*(r.deltaY>0?1.1:.9),6,45))},{passive:!0})}start(){let e=this.app;this.on=!0,e.mode="free",e.showScreen(null),Tt("#free").classList.remove("hidden"),document.body.classList.add("free-on"),this.group.visible=!0,this.started||this.reset(),this.app.truck.freeHook=!0,this.setCam(this.cam),this.layoutKey=null}exit(){this.on=!1,Tt("#free").classList.add("hidden"),document.body.classList.remove("free-on"),this.group.visible=!1,this.keys.clear(),this.hold={};let e=this.app.truck;e.freeHook=!1,e.limit="off",e.leverTilt=null,this.load&&(this.load=null,this.syncSlings()),this.started=!1,e.setTarget({...Bt})}reset(){this.started=!0;let e=this.app.truck;Object.assign(e.state,Et),Object.assign(e.target,Et),e.update(0,0);for(let n of this.loads)n.x=n.def.at[0],n.z=n.def.at[1],n.y=0,n.obj.position.set(n.x,n.y,n.z);this.load=null,this.loadRest=!0,this.stowing=!1,this.vel={};let t=e.tipW.clone();this.hk={x:t.x,y:t.y-e.state.drop,z:t.z,vx:0,vz:0,rest:!1},this.syncSlings(),this.msg(Ut.start,!0)}msg(e,t=!1){if(e===this.lastMsg){this.msgT=4;return}this.lastMsg=e,this.msgT=4,Tt("#fr-msg").textContent=e,Tt("#fr-msg").classList.remove("flash"),Tt("#fr-msg").offsetWidth,Tt("#fr-msg").classList.add("flash"),t&&this.app.speakPage(e)}setCam(e,t=!1){this.cam=e,tu("#free [data-cam]").forEach(n=>n.classList.toggle("on",n.dataset.cam===e)),Tt("#fr-hint").style.visibility=e==="orbite"?"visible":"hidden",t||(this.snap=!0)}nextCam(){let e=ar.findIndex(([t])=>t===this.cam);this.setCam(ar[(e+1)%ar.length][0])}stabOutT(){let e=this.app.truck.target;return e.stabH>.99&&e.stabV>.99}stabReady(){let e=this.app.truck.state;return e.stabH>.99&&e.stabV>.99}stowed(e=this.app.truck.state){return Math.abs(e.slew-Et.slew)<.03&&Math.abs(e.a1-Et.a1)<.03&&Math.abs(e.a2-Et.a2)<.05&&e.ext<.02}tipOf(e){let t=this.app.truck.tipLocal(e),n=e.slew;return new L(In-t.x*Math.cos(n),sr+t.y-.12,t.x*Math.sin(n))}floorAt(e,t,n=null,s=!1){let r=0,a=Math.abs(t);if(e>-4.9&&e<.25&&a<1.22&&(r=1.38),s)return a<1.2&&e>1.5&&e<4.7?2.4:r;a<.55&&(e>-2.55&&e<-1.45||e>-3.95&&e<-2.85)&&(r=2.27),a<1.2&&e>1.5&&e<3.2&&(r=2.95),a<1.2&&e>=3.2&&e<4.7&&(r=1.9),a<.5&&e>.45&&e<1.45&&(r=Math.max(r,2.3));for(let o of this.loads)o!==n&&Math.abs(e-o.x)<o.w/2&&Math.abs(t-o.z)<o.d/2&&(r=Math.max(r,o.y+o.h));return r}floorUnder(e,t,n){let s=0;for(let[r,a]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]])s=Math.max(s,this.floorAt(t+r*(e.w/2-.05),n+a*(e.d/2-.05),e));return s}hookFloor(e,t){return this.floorAt(e,t)+nu}evalState(e){let t=this.tipOf(e),n=Math.max(0,this.app.truck.reach(e)),s=0,r=0,a=0,o=this.load;if(o)if(this.loadRest){let u=t.y-e.drop,d=o.y+o.h+this.sling;r=Math.hypot(t.x-o.x,t.z-o.z),u>=d-.002&&(s=o.def.kg)}else{s=o.def.kg;let u=t.y-e.drop-this.sling-o.h,d=this.floorUnder(o,t.x,t.z);d>o.y+.05&&u<d&&(a=d-u)}let l=this.floorAt(t.x,t.z,null,!0)+.1;a+=Math.max(0,l-t.y);let c=Ts(n),h=s?c?s/c:9:0;return{tip:t,r:n,lifted:s,side:r,hit:a,pct:h,cap:c}}action(e){let t=this.app.truck;if(e==="stab-out"){if(this.stabOutT())return;t.setTarget({stabH:1,stabV:1}),this.msg(Ut.stabOut,!0);return}if(e==="stab-in"){if(!this.stabOutT())return;if(this.load){this.msg(Ut.loadFirst,!0);return}if(!this.stowed()){this.msg(Ut.stowFirst,!0);return}t.setTarget({stabH:0,stabV:0}),this.msg(Ut.stabIn,!0);return}if(e==="stow"){if(this.load){this.msg(Ut.loadFirst,!0);return}if(!this.stabReady()){this.msg(Ut.stabFirst,!0);return}this.stowing=!0,this.msg(Ut.stowing);return}if(e==="stop"){this.stopAll(),this.msg(Ut.stop);return}if(e==="reset"){this.reset();return}if(e==="hook"){if(this.load){if(!this.loadRest){this.msg(Ut.notDown,!0);return}this.load=null,this.syncSlings(),this.msg(Ut.released);return}let n=this.hk,s=n.y-nu,r=null,a=1e9;for(let o of this.loads){let l=Math.hypot(n.x-o.x,n.z-o.z),c=s-(o.y+o.h);l<.7&&c>-.25&&c<.9&&l<a&&(r=o,a=l)}if(!r){this.msg(Ut.hookFar,!0);return}this.load=r,this.loadRest=!0,this.sling=Math.max(.6+iu,n.y-(r.y+r.h)),this.syncSlings(),this.msg(`${r.def.n} : ${$l(r.def.kg)}. ${Ut.hooked}`,!0)}}stopAll(){let e=this.app.truck;this.stowing=!1,this.vel={},this.hold={},this.keys.clear(),tu("#free .fr-hold.on").forEach(t=>t.classList.remove("on"));for(let t of Ps)e.target[t.k]=e.state[t.k]}inputs(){let e={};for(let n of Ps){let s=this.hold[n.k]||0;this.keys.has(n.keys[0])&&(s+=1),this.keys.has(n.keys[1])&&(s-=1),e[n.k]=s}let t=typeof navigator!="undefined"&&navigator.getGamepads?eu():null;if(t){let n=c=>Math.abs(c)<.15?0:c,s=t.axes,r=c=>t.buttons[c]?t.buttons[c].value||(t.buttons[c].pressed?1:0):0;e.slew+=-n(s[0]||0),e.a1+=-n(s[1]||0),e.a2+=-n(s[3]||0),e.ext+=n(s[2]||0),e.drop+=n(r(7))-n(r(6));let a=this.pad.prev,o=t.buttons.map(c=>!!(c&&c.pressed)),l=c=>o[c]&&!a[c];l(0)&&this.action("hook"),l(1)&&this.action("stop"),l(2)&&this.action("stow"),l(3)&&this.action(this.stabOutT()?"stab-in":"stab-out"),l(8)&&this.nextCam(),this.pad.prev=o}for(let n of Object.keys(e))e[n]=Ls(e[n],-1,1);return e}update(e){if(!this.on)return;let t=this.app.truck,n=t.state,s=t.target,r=this.inputs();if(Ps.some(c=>r[c.k]!==0)&&this.stowing&&(this.stowing=!1),this.stowing)t.setTarget({slew:Et.slew,a1:Et.a1,a2:Et.a2,ext:0,drop:Math.min(n.drop,1.2)}),Math.abs(n.ext)<.005&&Math.abs(n.slew)<.005&&t.setTarget({drop:Et.drop}),this.stowed()&&Math.abs(n.drop-Et.drop)<.01&&(this.stowing=!1,this.msg("Grue rang\xE9e. Vous pouvez rentrer les stabilisateurs."));else{let c=null;for(let h of Ps){let u=r[h.k]*h.v,d=this.vel[h.k]||0,p=h.v*3*e,g=d+Ls(u-d,-p,p);if(Math.abs(g)<1e-5&&(g=0),this.vel[h.k]=g,!g){s[h.k]=n[h.k];continue}if(!this.stabReady()){this.vel[h.k]=0,c=c||"stab",s[h.k]=n[h.k];continue}let v=this.evalState(n),m={...n,[h.k]:Ls(n[h.k]+g*e,h.min,h.max)},f=this.evalState(m),E=null;if(f.hit>v.hit+1e-6?E="ground":f.pct>=1&&(f.pct>v.pct+1e-9||f.r>v.r+1e-5||f.lifted>v.lifted)?E="overload":f.lifted>v.lifted&&f.side>.5&&(E="side"),E==="overload"&&(this.tried={pct:f.pct,kg:f.lifted,t:1.5}),E){this.vel[h.k]=0,c=c||E,s[h.k]=n[h.k];continue}n[h.k]=m[h.k],s[h.k]=n[h.k]}c==="stab"?this.msg(Ut.stabFirst):c==="overload"?this.msg(Ut.overload):c==="side"?this.msg(Ut.side):c==="ground"&&this.msg(Ut.ground)}let o=c=>Math.sign(this.vel[c]||0),l=Math.abs(s.stabH-n.stabH)>.003||Math.abs(s.stabV-n.stabV)>.003?1:0;t.leverTilt=this.stowing?null:[o("slew"),o("a1"),-o("a2"),o("ext"),o("drop"),l],t.update(0,0),this.updateHook(e),this.updateCam(e),this.syncHud(),this.layout()}updateHook(e){let t=this.app.truck,n=t.state,s=t.tipW,r=this.hk,a=this.load;if(a&&this.loadRest||!a&&r.rest){let u=Math.max(Et.drop,s.y-r.y+.3);n.drop>u&&(n.drop=u,t.target.drop=u)}let o=n.drop+(a?this.sling+a.h*.5:.3),l=Math.max(1,Math.ceil(e/.004)),c=e/l,h=a&&!this.loadRest;for(let u=0;u<l;u++){if(a&&this.loadRest){let S=a.y+a.h+this.sling,_=s.y-n.drop;r.x=a.x,r.z=a.z,r.vx=0,r.vz=0,_>S+.001&&Math.hypot(s.x-a.x,s.z-a.z)<=.5&&(this.loadRest=!1),r.y=S;break}let d=D0/Math.max(.3,o),p=h?.35:.8;r.vx+=(-(r.x-s.x)*d-r.vx*p)*c,r.vz+=(-(r.z-s.z)*d-r.vz*p)*c;let g=r.x+r.vx*c,v=r.z+r.vz*c,m=Math.hypot(g-s.x,v-s.z),f=Math.max(.05,n.drop*.6);m>f&&(g=s.x+(g-s.x)*f/m,v=s.z+(v-s.z)*f/m,m=f);let E=s.y-Math.sqrt(Math.max(0,n.drop*n.drop-m*m));if(a){let S=E-this.sling-a.h,_=this.floorUnder(a,g,v);_>a.y+.05&&S<_&&_-S>.25&&(r.vx=0,r.vz=0,g=r.x,v=r.z);let k=this.floorUnder(a,g,v);if(E-this.sling-a.h<=k){a.x=g,a.z=v,a.y=k,this.loadRest=!0,r.x=g,r.z=v,r.y=a.y+a.h+this.sling,r.vx=0,r.vz=0;break}r.x=g,r.z=v,r.y=E,a.x=g,a.z=v,a.y=E-this.sling-a.h}else{let S=this.hookFloor(g,v);if(E<S){r.x=s.x,r.z=s.z,r.y=S,r.vx=0,r.vz=0,r.rest=!0;break}r.rest=!1,r.x=g,r.z=v,r.y=E}}t.placeHook(new L(r.x,r.y,r.z));for(let u of this.loads)u.obj.position.set(u.x,u.y,u.z);a&&h!==!this.loadRest&&this.msg(this.loadRest?"Charge pos\xE9e.":"La charge d\xE9colle. Gardez-la basse et loin des personnes."),this.syncSlings()}syncSlings(){let e=this.load;this.slings.forEach((t,n)=>{if(t.visible=!!e,!e)return;let s=new L(this.hk.x,this.hk.y-iu,this.hk.z),r=new L(e.x+(n&1?1:-1)*e.w*.4,e.y+e.h,e.z+(n&2?1:-1)*e.d*.4);this.app.truck.setBetween(t,s,r)})}updateCam(e){let t=this.app.camera,n=this.snap?1:Math.min(1,e*4);this.snap=!1;let s=this.load?new L(this.load.x,this.load.y+this.load.h/2,this.load.z):new L(this.hk.x,this.hk.y-.4,this.hk.z),r,a;if(this.cam==="poste")r=new L(In-.9,2.7,-3.6),a=s.clone(),a.z<-.5&&(a.z=-.5),Math.hypot(a.x-r.x,a.z-r.z)<2&&a.set(In-2,1.2,2);else if(this.cam==="dessus")r=new L(-1.8,27,1.2),a=new L(-1.2,0,1.2);else{let o=this.orbit,l=o.target;r=new L(l.x+Math.sin(o.yaw)*Math.cos(o.pitch)*o.dist,l.y+Math.sin(o.pitch)*o.dist,l.z+Math.cos(o.yaw)*Math.cos(o.pitch)*o.dist),a=l.clone()}this.camPos||(this.camPos=r.clone(),this.look.copy(a)),this.camPos.lerp(r,n),this.look.lerp(a,this.cam==="poste"?Math.min(1,e*3):n),n===1&&this.look.copy(a),t.position.copy(this.camPos),t.lookAt(this.look);for(let o of this.loads)o.tag.quaternion.copy(t.quaternion)}syncHud(){let e=this.app.truck,t=e.state,n=this.evalState(t),s=this.stowed(),r=this.tried;r&&r.t>0&&(r.t-=1/60,r.pct>n.pct&&(n.pct=r.pct,n.lifted=r.kg));let a=s?"off":n.pct>=1?"rouge":n.pct>=.9?"jaune":"vert";e.limit=a,Tt("#fr-reach").textContent=s?"\u2013":`${I0(n.r)} m`,Tt("#fr-cap").textContent=s?"\u2013":n.cap?$l(n.cap):"hors tableau",Tt("#fr-load").textContent=this.load?`${$l(n.lifted)}${n.lifted?"":" (pos\xE9e)"}`:"0 kg";let o=Math.round(n.pct*100);Tt("#fr-pct").textContent=s?"Grue rang\xE9e":`${o} % de la capacit\xE9${n.pct>=1?" : bloqu\xE9":""}`,Tt("#fr-bar").style.width=`${Math.min(100,n.pct*100)}%`,Tt("#fr-bar").className=a,Tt("#fr-lamp").className=`fr-lamp ${a}`;let l=t.stabH,c=t.stabV;Tt("#fr-stab").textContent=l>.99&&c>.99?"Sortis, au sol":l<.01?"Rentr\xE9s":"En mouvement",Tt("#fr-stab").className=l>.99&&c>.99?"ok":"no",Tt("#fr-hook").innerHTML=`${this.load?"D\xE9crocher":"Accrocher"}<kbd>Espace</kbd>`;let h=this.stabOutT();Tt('#free [data-fr="stab-out"]').classList.toggle("on",h),Tt("#free .fr-pad").classList.toggle("locked",!this.stabReady())}viewRect(){let e=Tt("#side-nav").getBoundingClientRect(),t=e.height<innerHeight*.5?Math.max(0,e.bottom):0,n=t?0:Math.max(0,e.right);return{left:n,top:t,width:innerWidth-n,height:innerHeight-t}}layout(){let e=this.viewRect(),t=`${e.left}|${e.top}|${innerWidth}|${innerHeight}`;if(t===this.layoutKey)return;this.layoutKey=t;let n=Tt("#free");n.style.left=`${e.left}px`,n.style.top=`${e.top}px`}};var _a=7,U0=40,Gl=.32,su=30,N0=Math.PI/180,z0=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ru=[{key:"slew",d:9,keys:[[0,0],[3.5,.45],[5.5,.45],[9,0]]},{key:"a1",d:8,keys:[[0,0],[3,.14],[5,.14],[8,0]]},{key:"ext",d:9,keys:[[0,0],[3.5,.35],[5.5,.35],[9,0]]},{key:"lamp",d:5}];function k0(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*z0((e-n)/(r-n))}return i[i.length-1][1]}var ba=class{constructor(e){this.app=e,this.cam=new Rt(su,1,.1,80),this.cam.layers.set(_a),this.angle=.6,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app;e.truck.root.traverse(a=>a.layers.enable(_a)),e.scene.traverse(a=>{a.isLight&&a.layers.enable(_a)});let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(0,0,0,.38)"),s.addColorStop(.55,"rgba(0,0,0,.16)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Pn(t);this.shadow=new ke(new Xt(1,1),new bn({map:r,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.2,.005,.4),this.shadow.scale.set(12,8,1),this.shadow.layers.set(_a),e.scene.add(this.shadow),this.ready=!0}measure(){let e=this.app.truck;e.root.updateMatrixWorld(!0);let t=new _n().expandByObject(e.root);t.min.y=Math.max(0,t.min.y),this.center=t.getCenter(new L);let n=t.getSize(new L);this.radius=Math.max(3,Math.hypot(n.x,n.z)/2),this.height=n.y}update(e){if(!this.active()){this.rest&&this.restore();return}let t=this.app,n=t.truck,s=t.renderer;try{this.ready||this.setup(),this.rest||(this.rest={...Bt},Object.assign(n.state,this.rest),Object.assign(n.target,this.rest),n.update(0,0),this.measure());let r=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||(this.angle+=e*(Math.PI*2/U0)),this.animate(r?0:e),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let a=this.el(),o=a.getBoundingClientRect(),l=s.getPixelRatio(),c=Math.max(40,Math.round(o.width)),h=Math.max(40,Math.round(o.height));if(h>innerHeight||c>innerWidth)return;(a.width!==Math.round(c*l)||a.height!==Math.round(h*l))&&(a.width=Math.round(c*l),a.height=Math.round(h*l));let u=this.cam;u.aspect=c/h;let d=Math.tan(su*N0/2),p=d*Math.min(1,u.aspect),g=Math.max(this.radius,this.height*.55),v=g/p*.8+g*.15,m=this.center;u.position.set(m.x+Math.sin(this.angle)*Math.cos(Gl)*v,m.y+Math.sin(Gl)*v,m.z+Math.cos(this.angle)*Math.cos(Gl)*v),u.lookAt(m.x,m.y-.2,m.z),u.updateProjectionMatrix();let f=t.scene,E=f.background,S=f.fog;f.background=null,f.fog=null;let _=s.getClearColor(new qe),k=s.getClearAlpha();s.setClearColor(this.paper(),1),s.setViewport(0,0,c,h),s.setScissor(0,0,c,h),s.setScissorTest(!0),s.clear(),s.render(f,u),s.setScissorTest(!1),s.setViewport(0,0,innerWidth,innerHeight),s.setClearColor(_,k),f.background=E,f.fog=S;let C=a.getContext("2d"),R=Math.round(h*l),U=Math.round(c*l);C.drawImage(s.domElement,0,s.domElement.height-R,U,R,0,0,U,R),a.parentElement.classList.add("live")}catch(r){console.warn("Accueil 3D indisponible",r),this.failed=!0;let a=this.el();a&&a.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new qe(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}animate(e){let t=this.rest,n={...t},s="off";if(e&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:ru[this.n++%ru.length],t:0})),this.move)){let{m:r}=this.move;this.move.t+=e;let a=this.move.t;r.keys?n[r.key]+=k0(r.keys,a):s=a<1.6?"vert":a<3.2?"jaune":"vert",a>=r.d&&(this.move=null,this.next=5+Math.random()*5)}this.apply(n,s)}apply(e,t){let n=this.app.truck;Object.assign(n.state,e),Object.assign(n.target,e),n.limit=t,n.update(0,0)}restore(){let e=this.rest;this.rest=null,this.move=null,this.next=3,(this.app.mode==="menu"||this.app.mode==="explore")&&this.apply(e,"off")}};function or(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function Ma(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function Sa(i){let e=Ma(or(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var F0=1.1,Ea=[.8,.9,1,1.15,1.3,1.5],au="assets/voix/";function Wl(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var wa=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>Wl(r)>=0).sort((r,a)=>Wl(a)-Wl(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[Sa(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return or(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=Sa(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=au+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=or(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>or(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=Sa(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=au+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=Ma(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[Ma(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=F0*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Is="\xA0",ou="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",O0=[[/(\S) :(?=\s|$)/g,`$1${Is}:`],[/« /g,`\xAB${Is}`],[/ »/g,`${Is}\xBB`],[new RegExp(`(\\d) (?=${ou}(?![\\w\xC0-\xFF]))`,"g"),`$1${Is}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Is}${ou}(?![\\w\xC0-\xFF]))`,"g"),`$1${Is}$2`]];function B0(i){let e=i;for(let[t,n]of O0)e=e.replace(t,n);return e}var lu=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function Ta(i){if(i.nodeType===3){let t=i.parentNode;if(!t||lu.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=B0(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||lu.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())Ta(t)}function cu(i=document.body){Ta(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?Ta(n.target):n.addedNodes.forEach(Ta)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var W="#23272b",en="#4a4f55",tn="#f5b800",En="#fbfaf7",ti="#e2cfa8",V0="#e4dfd5",ht="#c62828",_t="#2e7d32",Un="#1f4e79",hr="#e8c4a0",Ns="#ff8a1f",Jt="#c0392b",Xl="#eef0f2",Nt="#2b7399",ae=i=>Math.round(i*100)/100;function me(i,e,t,{size:n=7.5,fill:s=W,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${ae(i)}" y="${ae(e)}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function Yl(i,e,t,n,s=W,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,d=o*r*.36;return`<path d="M${ae(i)} ${ae(e)} L${ae(c+u)} ${ae(h+d)} L${ae(c-u)} ${ae(h-d)} Z" fill="${s}"/>`}function ot(i,e,t,n,{c:s=Un,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,d=o?i+c*u:i,p=o?e+h*u:e;return`<path d="M${ae(d)} ${ae(p)} L${ae(t-c*u)} ${ae(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+Yl(t,n,t-i,n-e,s,a)+(o?Yl(i,e,i-t,e-n,s,a):"")}var xi=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${En}" stroke="${W}" stroke-width=".8"/>${me(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function ln(i,e,t,{d:n=4,step:s=5}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${ae(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${W}" stroke-width=".5"/><path d="M${i} ${t} H${e}" stroke="${W}" stroke-width="1.4"/>`}var $i=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${_t}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,zs=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${ht}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,ut=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`,Zl=(i,e,t=1)=>`<path d="M${i} ${e} l${-4*t} ${8*t} h${4*t} l${-3*t} ${8*t} l${9*t} ${-11*t} h${-4.5*t} l${3*t} ${-5*t} z" fill="${tn}" stroke="${W}" stroke-width=".7"/>`;function Nn(i,e,t=34,{vest:n=Ns}={}){let s=t/34,r=e-t;return`<g stroke="${W}" stroke-width="${ae(s)}" stroke-linecap="round"><path d="M${ae(i-2*s)} ${e} L${ae(i-s)} ${ae(r+20*s)} M${ae(i+2*s)} ${e} L${ae(i+s)} ${ae(r+20*s)}" stroke-width="${ae(2.6*s)}"/><rect x="${ae(i-3.6*s)}" y="${ae(r+7*s)}" width="${ae(7.2*s)}" height="${ae(14*s)}" rx="${ae(1.5*s)}" fill="${n}"/><circle cx="${i}" cy="${ae(r+3.6*s)}" r="${ae(2.9*s)}" fill="${hr}"/><path d="M${ae(i-3.4*s)} ${ae(r+3*s)} a${ae(3.4*s)} ${ae(3.2*s)} 0 0 1 ${ae(6.8*s)} 0 z" fill="${tn}"/><path d="M${i} ${ae(r+9*s)} L${ae(i+1.5*s)} ${ae(r+19*s)}" stroke-width="${ae(2*s)}" fill="none"/></g>`}function ni(i,e,t,{a1:n=.7,a2:s=-.4,len2:r=4.6,dir:a=-1,stab:o=!0,drop:l=2,hookOn:c=!0,load:h=null}={}){let u=T=>ae(i+T*t),d=T=>ae(e-T*t),p="";p+=`<rect x="${u(.3)}" y="${d(1.05)}" width="${ae(9.2*t)}" height="${ae(.25*t)}" fill="${en}" stroke="${W}" stroke-width=".6"/>`,p+=`<rect x="${u(0)}" y="${d(1.4)}" width="${ae(5.2*t)}" height="${ae(.15*t)}" fill="#8a7458" stroke="${W}" stroke-width=".7"/>`,p+=`<path d="M${u(6.45)} ${d(1.05)} V${d(2.95)} H${u(7.75)} L${u(8.05)} ${d(1.95)} H${u(9.45)} L${u(9.5)} ${d(1.05)} Z" fill="${Xl}" stroke="${W}" stroke-width=".8"/>`,p+=`<path d="M${u(6.75)} ${d(2.85)} H${u(7.65)} L${u(7.9)} ${d(2.05)} H${u(6.75)} Z" fill="#5b7182" stroke="${W}" stroke-width=".5"/>`;for(let T of[1.2,2.55,8.35])p+=`<circle cx="${u(T)}" cy="${d(.52)}" r="${ae(.52*t)}" fill="${W}"/><circle cx="${u(T)}" cy="${d(.52)}" r="${ae(.25*t)}" fill="#b8bec4"/>`;for(let T of[5.85,.3]){let A=o?.08:.55;p+=`<rect x="${u(T-.12)}" y="${d(1.15)}" width="${ae(.24*t)}" height="${ae((1.15-A)*t)}" fill="${Jt}" stroke="${W}" stroke-width=".5"/>`,p+=`<rect x="${u(T-.3)}" y="${d(A)}" width="${ae(.6*t)}" height="${ae(.07*t+1)}" fill="${W}"/>`,o&&(p+=`<rect x="${u(T-.4)}" y="${d(.08)}" width="${ae(.8*t)}" height="${ae(.08*t)}" fill="#3f4a52"/>`)}let g=5.85,v=3.1;p+=`<rect x="${u(g-.35)}" y="${d(v)}" width="${ae(.7*t)}" height="${ae((v-1.3)*t)}" fill="${Jt}" stroke="${W}" stroke-width=".7"/>`;let m=g+a*Math.cos(n)*4.1,f=v+Math.sin(n)*4.1,E=n+s,S=m+a*Math.cos(E)*r,_=f+Math.sin(E)*r,k=(T,A,P,F,G)=>`<path d="M${u(T)} ${d(A)} L${u(P)} ${d(F)}" stroke="${W}" stroke-width="${ae(G*t+1.4)}" stroke-linecap="round"/><path d="M${u(T)} ${d(A)} L${u(P)} ${d(F)}" stroke="${Jt}" stroke-width="${ae(G*t)}" stroke-linecap="round"/>`;p+=k(g,v,m,f,.38)+k(m,f,S,_,.28);let C=g+a*.35,R=1.9,U=g+a*Math.cos(n)*1.5,M=v+Math.sin(n)*1.5-.2;p+=`<path d="M${u(C)} ${d(R)} L${u(U)} ${d(M)}" stroke="${W}" stroke-width="${ae(.16*t+1)}" stroke-linecap="round"/><path d="M${u(C)} ${d(R)} L${u(U)} ${d(M)}" stroke="#d6d6d0" stroke-width="${ae(.16*t)}"/>`,p+=`<circle cx="${u(g)}" cy="${d(v)}" r="${ae(.12*t+.6)}" fill="${En}" stroke="${W}" stroke-width=".6"/><circle cx="${u(m)}" cy="${d(f)}" r="${ae(.12*t+.6)}" fill="${En}" stroke="${W}" stroke-width=".6"/>`;let y=d(_-l);if(c&&(p+=`<path d="M${u(S)} ${d(_)} V${y}" stroke="${en}" stroke-width=".8"/>`,p+=`<rect x="${ae(u(S)-2.4)}" y="${y}" width="4.8" height="5" fill="${tn}" stroke="${W}" stroke-width=".6"/>`,p+=`<path d="M${u(S)} ${ae(y+5)} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${W}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,h)){let[T,A,P]=h;p+=`<path d="M${u(S)} ${ae(y+11)} L${ae(u(S)-T*t*.4)} ${ae(y+18)} M${u(S)} ${ae(y+11)} L${ae(u(S)+T*t*.4)} ${ae(y+18)}" stroke="${W}" stroke-width=".7"/>`,p+=`<rect x="${ae(u(S)-T*t/2)}" y="${ae(y+18)}" width="${ae(T*t)}" height="${ae(A*t)}" fill="${P||ti}" stroke="${W}" stroke-width=".8"/>`,y=ae(y+18+A*t)}return{s:p,tip:[u(S),d(_)],hook:[u(S),y],axis:u(g)}}var Ds=(i,e,t,n,s,r)=>`<path d="M${i} ${e} h${t-8} l8 8 v${n-8} h${-t} z" fill="#fff" stroke="${W}" stroke-width="1"/><path d="M${i+t-8} ${e} v8 h8" stroke="${W}" stroke-width=".7"/>`+me(i+5,e+16,s,{size:7,weight:800})+`<path d="M${i+5} ${e+24} h${t-12} M${i+5} ${e+30} h${t-18} M${i+5} ${e+36} h${t-12} M${i+5} ${e+42} h${t-22}" stroke="${W}" stroke-width=".5"/>`+(r?me(i+t/2,e+n+11,r,{size:6.5,anchor:"middle",weight:700}):""),Jl={"Pourquoi cette formation":ut(me(120,16,"Trois sources de r\xE8gles",{anchor:"middle",size:9,weight:700})+Ds(14,30,60,80,"LSST \xB7 CSTC","Loi et r\xE8glements")+xi(14,30,1)+Ds(90,30,60,80,"CSA Z150.3","Normes")+xi(90,30,2)+Ds(166,30,60,80,"Manuel","Fabricant")+xi(166,30,3)+me(120,148,"Respectez les 3 sources en m\xEAme temps",{anchor:"middle",size:7,upper:!1,fill:Nt,weight:700})),"Diligence raisonnable":ut([["Pr\xE9voyance","Trouver les dangers",40],["Efficacit\xE9","V\xE9rifier les r\xE8gles",120],["Autorit\xE9","Intervenir",200]].map(([i,e,t],n)=>`<rect x="${t-34}" y="26" width="68" height="90" fill="${En}" stroke="${W}" stroke-width="1.1"/>`+xi(t-34,26,n+1)+(n===0?`<circle cx="${t-3}" cy="58" r="13" fill="#fff" stroke="${W}" stroke-width="1.6"/><path d="M${t+6} 67 l10 10" stroke="${W}" stroke-width="3" stroke-linecap="round"/>${me(t-3,63,"!",{anchor:"middle",size:14,weight:800,fill:ht})}`:n===1?`<rect x="${t-15}" y="42" width="30" height="36" fill="#fff" stroke="${W}" stroke-width="1"/><path class="th-draw" d="M${t-10} 52 l3 3 6 -6 M${t-10} 64 l3 3 6 -6" stroke="${_t}" stroke-width="1.6"/><path d="M${t+1} 52 h8 M${t+1} 64 h8" stroke="${W}" stroke-width=".7"/>`:`<path d="M${t} 78 V52" stroke="${W}" stroke-width="2"/><path d="M${t-14} 78 h28" stroke="${W}" stroke-width="2"/><rect x="${t-14}" y="44" width="28" height="12" fill="${ht}" stroke="${W}"/>${me(t,53,"Arr\xEAt",{anchor:"middle",size:6.5,fill:"#fff",weight:800})}`)+me(t,96,i,{anchor:"middle",size:8,weight:800})+me(t,107,e,{anchor:"middle",size:5.8,upper:!1,fill:en})).join("")+me(120,140,"Pr\xE9voir \xB7 v\xE9rifier \xB7 intervenir",{anchor:"middle",size:8,weight:700,fill:Nt})),"Vos obligations":(()=>{let i=ni(10,130,11,{a1:.75,a2:-.6,drop:3,load:[1.6,1]});return ut(i.s+ln(4,236,130)+Nn(165,130,30)+`<circle cx="165" cy="112" r="28" stroke="${_t}" stroke-width="1" stroke-dasharray="3 2"/>`+Nn(214,130,30,{vest:"#9aa0a6"})+$i(226,90)+me(120,152,"Je me prot\xE8ge et je prot\xE8ge les autres",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Les obligations de l'employeur":ut([["Grue inspect\xE9e",40],["M\xE9thode \xE9crite",120],["Formation",200]].map(([i,e],t)=>`<rect x="${e-34}" y="26" width="68" height="86" fill="${En}" stroke="${W}" stroke-width="1.1"/>`+xi(e-34,26,t+1)+(t===0?`<path d="M${e-20} 92 h40 M${e-14} 92 v-28 l20 -14" stroke="${Jt}" stroke-width="4" stroke-linecap="round"/>${$i(e+18,56,.8)}`:t===1?`<rect x="${e-16}" y="42" width="32" height="46" fill="#fff" stroke="${W}"/><path d="M${e-11} 52 h22 M${e-11} 58 h18 M${e-11} 64 h22 M${e-11} 70 h14 M${e-11} 76 h20" stroke="${W}" stroke-width=".6"/>`:Nn(e-10,94,36)+Nn(e+12,94,30,{vest:"#9aa0a6"}))+me(e,126,i,{anchor:"middle",size:7.4,weight:800})).join("")+me(120,146,"LSST, art. 51",{anchor:"middle",size:7,fill:en})),"Le droit de refus":ut([["Danger",30],["Aviser",95],["Analyser",160],["Solution",215]].map(([i,e],t)=>`<circle cx="${e}" cy="62" r="20" fill="${t===0?"#fdeaea":t===3?"#e6f3e8":En}" stroke="${W}" stroke-width="1.1"/>`+(t<3?ot(e+22,62,e+41,62,{c:W}):"")+me(e,98,i,{anchor:"middle",size:7.5,weight:800})).join("")+Zl(32,48,1.3)+Nn(89,78,26)+Nn(101,78,24,{vest:Nt})+`<path d="M150 56 h20 M150 62 h20 M150 68 h14" stroke="${W}" stroke-width=".8"/>`+$i(215,62,1.3)+me(120,128,"LSST, art. 12 et 15",{anchor:"middle",size:7,fill:en})+me(120,144,"Le refus est un moment d\u2019analyse",{anchor:"middle",size:7,upper:!1,weight:700,fill:Nt})),"R\xE8glements et normes":ut(Ds(10,24,50,72,"CSTC","R\xE8glement")+Ds(68,24,50,72,"Z150.3","Norme CSA")+Ds(126,24,50,72,"B30.5","Signaux")+`<rect x="184" y="24" width="48" height="72" fill="#fff" stroke="${W}" stroke-width="1"/>`+me(208,36,"Tableau",{anchor:"middle",size:6.5,weight:800})+[0,1,2,3,4].map(i=>`<rect x="${189+i*8}" y="${88-(40-i*7)}" width="6" height="${40-i*7}" fill="${Nt}"/>`).join("")+me(208,107,"Fabricant",{anchor:"middle",size:6.5,weight:700})+me(120,140,"Sur un chantier : CSTC, section 3.10",{anchor:"middle",size:7,weight:700,fill:Nt}))},jl={"Planifier le levage":(()=>{let i=ni(4,134,10,{a1:.55,a2:-.3,len2:5.8,drop:3.4,load:[1.2,1.2]});return ut(i.s+ln(2,238,134)+ot(i.hook[0],22,i.axis,22,{c:Nt,both:!0})+`<path d="M${i.axis} 18 V134 M${i.hook[0]} 18 V${i.hook[1]-30}" stroke="${Nt}" stroke-width=".6" stroke-dasharray="3 2"/>`+me((i.axis+i.hook[0])/2,15,"Port\xE9e",{anchor:"middle",size:7,fill:Nt,weight:800})+`<rect x="164" y="16" width="70" height="52" fill="${En}" stroke="${W}"/>`+["Poids","Port\xE9e","D\xE9p\xF4t","Tableau"].map((e,t)=>me(170,28+t*11,e,{size:6.5,weight:800})+`<path class="th-draw" d="M218 ${25+t*11} l3 3 6 -6" stroke="${_t}" stroke-width="1.5"/>`).join(""))})(),"Zone de travail et \xC9PI":(()=>{let i=[];for(let e=0;e<14;e++){let t=e/14*Math.PI*2;i.push([92+Math.cos(t)*70,80+Math.sin(t)*60])}return ut(`<ellipse cx="92" cy="80" rx="62" ry="52" fill="#fdeaea" stroke="${ht}" stroke-dasharray="4 3"/><rect x="52" y="70" width="90" height="20" fill="#8a7458" stroke="${W}"/><rect x="142" y="70" width="22" height="20" fill="${Xl}" stroke="${W}"/><g class="cg-sweep" style="transform-origin:130px 80px"><path d="M130 80 L72 44" stroke="${Jt}" stroke-width="5" stroke-linecap="round"/></g><circle cx="130" cy="80" r="4" fill="${W}"/>`+i.map(([e,t])=>`<path d="M${ae(e)} ${ae(t-4)} l3 7 h-6 z" fill="${Ns}" stroke="${W}" stroke-width=".5"/>`).join("")+me(92,154,"Zone de danger",{anchor:"middle",size:7.5,weight:800,fill:ht})+["Casque","Bottes","Gants","Lunettes","Dossard"].map((e,t)=>`<rect x="176" y="${22+t*24}" width="58" height="19" fill="${En}" stroke="${W}" stroke-width=".8"/>`+me(181,35+t*24,e,{size:6.5,weight:700})+`<path d="M222 ${29+t*24} l2.5 2.5 5 -5" stroke="${_t}" stroke-width="1.4"/>`).join(""))})(),"Lignes \xE9lectriques":(()=>{let i=ni(2,136,8.5,{a1:.9,a2:-.25,len2:6.2,drop:2.5});return ut(`<rect x="160" y="2" width="76" height="60" fill="${ht}" opacity=".1"/><path d="M160 2 V62 H236" stroke="${ht}" stroke-dasharray="3 2"/><path d="M222 22 V136" stroke="${W}" stroke-width="3"/><path d="M210 28 h24" stroke="${W}" stroke-width="2"/><path d="M184 28 Q205 31 222 28 M184 33 Q205 36 222 33" stroke="${W}" stroke-width="1.1"/>`+Zl(196,38,.8)+ot(160,70,184,70,{c:ht,both:!0})+me(172,82,"3 m",{anchor:"middle",size:8,weight:800,fill:ht})+i.s+ln(2,238,136)+$i(i.tip[0]-4,i.tip[1]-12)+me(120,153,"Moins de 125 000 V : 3 m (CSTC, art. 5.2.1)",{anchor:"middle",size:6.5,upper:!1,weight:700}))})(),Stabilisateurs:ut(`<rect x="84" y="40" width="72" height="44" fill="${Xl}" stroke="${W}"/><rect x="78" y="84" width="84" height="10" fill="${en}" stroke="${W}"/><circle cx="96" cy="106" r="11" fill="${W}"/><circle cx="144" cy="106" r="11" fill="${W}"/><rect x="64" y="86" width="112" height="8" fill="${Jt}" stroke="${W}"/><rect x="26" y="87" width="50" height="6" fill="#8e2a20" stroke="${W}" stroke-width=".6"/><rect x="24" y="84" width="9" height="20" fill="${Jt}" stroke="${W}" stroke-width=".6"/><rect x="26" y="100" width="5" height="12" fill="#ccc" stroke="${W}" stroke-width=".5"/><rect x="20" y="111" width="17" height="4" fill="${W}"/><rect x="164" y="87" width="50" height="6" fill="#8e2a20" stroke="${W}" stroke-width=".6"/><rect x="207" y="84" width="9" height="20" fill="${Jt}" stroke="${W}" stroke-width=".6"/><rect x="209" y="100" width="5" height="12" fill="#ccc" stroke="${W}" stroke-width=".5"/><rect x="203" y="111" width="17" height="4" fill="${W}"/><rect x="14" y="115" width="29" height="4" fill="#3f4a52"/><rect x="197" y="115" width="29" height="4" fill="#3f4a52"/>`+ln(4,236,119)+xi(44,66,1)+ot(58,78,34,78,{c:Nt})+xi(194,60,2)+ot(226,70,226,84,{c:Nt})+me(120,140,"1. Sortir \xE0 l\u2019horizontale \xB7 2. Descendre au sol",{anchor:"middle",size:6.8,upper:!1,weight:700})),"Capacit\xE9 du sol et calage":ut([[60,"Sans calage",10,!0],[180,"Avec calage",40,!1]].map(([i,e,t,n])=>`<rect x="${i-5}" y="30" width="10" height="56" fill="#ccc" stroke="${W}"/><rect x="${i-12}" y="86" width="24" height="5" fill="${W}"/>`+(n?"":`<rect x="${i-t}" y="91" width="${t*2}" height="7" fill="#3f4a52"/>`)+ot(i,12,i,28,{c:W,w:2})+me(i+8,16,"60 kN",{size:7,weight:800,upper:!1})+`<path d="M${i-(n?12:t)} ${n?91:98} q${n?12:t} ${n?24:8} ${n?24:t*2} 0" fill="${n?"#f3c7c2":"#d8ecd9"}" stroke="${n?ht:_t}" stroke-width=".8"/>`+me(i,136,e,{anchor:"middle",size:7.5,weight:800,fill:n?ht:_t})).join("")+`<path d="M4 98 H236" stroke="${W}" stroke-width="1.2"/>`+me(120,152,"60 000 N \xF7 20 N/cm\xB2 = 3 000 cm\xB2",{anchor:"middle",size:7,upper:!1,weight:700})),"Vent et m\xE9t\xE9o":(()=>{let i=ni(2,136,10,{a1:.8,a2:-.3,len2:5.2,drop:3,hookOn:!1}),[e,t]=i.tip;return ut(i.s+ln(2,238,136)+`<g class="th-wobble" style="transform-origin:${e}px ${t}px"><path d="M${e} ${t} L${e+6} ${t+40}" stroke="${en}" stroke-width=".8"/><rect x="${e-12}" y="${t+40}" width="36" height="22" fill="${ti}" stroke="${W}"/></g>`+[40,56,72].map(n=>ot(176,n,222,n+4,{c:Nt,w:1.4})).join("")+me(200,30,"Vent",{anchor:"middle",size:8,weight:800,fill:Nt})+me(120,153,"Limite : manuel du fabricant",{anchor:"middle",size:7,upper:!1,weight:700}))})(),"Limiteur de moment de charge":ut([["Vert",_t,"Dans la capacit\xE9"],["Jaune",tn,"Vers 90 %"],["Rouge",ht,"Capacit\xE9 atteinte"]].map(([i,e,t],n)=>`<circle class="${n===2?"th-blink":""}" cx="36" cy="${36+n*42}" r="13" fill="${e}" stroke="${W}" stroke-width="1.2"/>`+me(58,34+n*42,i,{size:9,weight:800})+me(58,46+n*42,t,{size:7,upper:!1,fill:en})).join("")+`<rect x="150" y="22" width="78" height="112" fill="${En}" stroke="${W}"/>`+me(189,36,"Charge / capacit\xE9",{anchor:"middle",size:6,weight:800})+`<rect x="170" y="46" width="20" height="78" fill="#eee" stroke="${W}" stroke-width=".7"/><rect x="170" y="54" width="20" height="70" fill="${tn}"/><path d="M166 53.8 h28" stroke="${ht}" stroke-width="1.2"/>`+me(196,57,"90 %",{size:6.5,fill:ht,weight:800,upper:!1})+me(196,49,"100 %",{size:6.5,weight:800,upper:!1})),"Tableau de charge":ut(`<rect x="12" y="14" width="216" height="112" fill="${En}" stroke="${W}"/>`+[[3,7200],[5,4500],[7,3150],[9,2350],[11,1800],[13,1400]].map(([i,e],t)=>{let n=26+t*33,s=e/7200*74;return`<rect x="${n}" y="${110-s}" width="24" height="${s}" fill="${Nt}" opacity="${ae(1-t*.1)}"/>`+me(n+12,106-s,`${e}`,{anchor:"middle",size:6,weight:800,upper:!1})+me(n+12,120,`${i} m`,{anchor:"middle",size:6.5,upper:!1})}).join("")+ot(40,138,200,138,{c:W})+me(120,153,"Port\xE9e plus grande : capacit\xE9 plus petite",{anchor:"middle",size:7,upper:!1,weight:700})),"Position de l'op\xE9rateur":ut([[60,!0],[180,!1]].map(([i,e])=>`<rect x="${i-40}" y="26" width="80" height="26" fill="#8a7458" stroke="${W}"/><circle cx="${i}" cy="39" r="5" fill="${Jt}" stroke="${W}"/><rect x="${i-8}" y="52" width="16" height="5" fill="${en}"/><circle cx="${i}" cy="66" r="5" fill="${Ns}" stroke="${W}"/><circle cx="${i}" cy="66" r="2.5" fill="${tn}"/>`+(e?`<path d="M${i} 39 L${i+46} 70" stroke="${Jt}" stroke-width="4"/><rect x="${i+40}" y="68" width="14" height="10" fill="${ti}" stroke="${W}"/>${ot(i,74,i,102,{c:_t})}${me(i,116,"Chemin libre",{anchor:"middle",size:6.5,weight:700,fill:_t})}${$i(i+30,98)}`:`<path d="M${i} 39 L${i-10} 74" stroke="${Jt}" stroke-width="4"/><rect x="${i-18}" y="72" width="14" height="10" fill="${ti}" stroke="${W}"/>${ot(i-24,70,i-9,68,{c:ht})}<rect x="${i-40}" y="80" width="80" height="6" fill="${en}"/>${me(i,100,"Mur derri\xE8re",{anchor:"middle",size:6.5,weight:700,fill:ht})}${zs(i+30,98)}`)).join("")+me(120,145,"La charge ne vient jamais vers vous",{anchor:"middle",size:7,upper:!1,weight:700})),"Personne sous la charge":(()=>{let i=ni(2,134,10,{a1:.85,a2:-.25,len2:5.2,drop:1.4,load:[1.4,.8,"#9da3a6"]});return ut(`<rect x="${i.hook[0]-14}" y="${i.hook[1]}" width="28" height="${ae(134-i.hook[1])}" fill="${ht}" opacity=".1"/>`+i.s+ln(2,238,134)+`<path d="M${i.hook[0]-14} 134 V${i.hook[1]} M${i.hook[0]+14} 134 V${i.hook[1]}" stroke="${ht}" stroke-dasharray="3 2"/>`+Nn(212,134,30)+$i(224,96)+me(120,153,"Personne sous la charge, m\xEAme sur le plateau",{anchor:"middle",size:6.4,upper:!1,weight:700}))})(),"Fuites hydrauliques":ut(`<rect x="20" y="62" width="120" height="16" rx="8" fill="${W}"/><path class="th-blink" d="M84 62 q2 -6 6 -42" stroke="#b07800" stroke-width=".9"/><g transform="rotate(-8 117 40)"><rect x="100" y="16" width="34" height="46" fill="${ti}" stroke="${W}"/>${me(117,42,"Carton",{anchor:"middle",size:6,weight:800})}</g>`+$i(150,36)+`<g transform="translate(176 80)"><path d="M0 0 c6 -14 20 -14 26 0 v16 h-26 z" fill="${hr}" stroke="${W}"/></g>`+zs(204,72)+me(120,116,"Un jet fin perce la peau",{anchor:"middle",size:7.5,upper:!1,weight:700})+me(120,132,"Injection : \xE0 l\u2019h\xF4pital tout de suite",{anchor:"middle",size:7.5,upper:!1,weight:800,fill:ht})),"Acc\xE8s au plateau":ut(`<rect x="40" y="50" width="160" height="12" fill="#8a7458" stroke="${W}"/><rect x="40" y="62" width="160" height="8" fill="${en}"/><path d="M120 62 V128 M138 62 V128" stroke="${W}" stroke-width="1.6"/><path d="M118 92 h22 M118 118 h22" stroke="${W}" stroke-width="3"/><path d="M118 16 V62" stroke="${tn}" stroke-width="3"/>`+ln(4,236,128)+`<g stroke="${W}" stroke-linecap="round"><path d="M132 80 L119 30 M132 82 L119 52" stroke-width="2"/><rect x="128" y="64" width="9" height="22" rx="2" fill="${Ns}"/><circle cx="133" cy="58" r="5" fill="${hr}"/><path d="M128 56 a5 5 0 0 1 10 0 z" fill="${tn}"/><path d="M131 86 L121 92 M135 86 L139 118" stroke-width="2.6"/></g>`+[[119,30],[119,52],[121,92]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="5" stroke="${_t}" stroke-width="1.4"/>`).join("")+me(160,92,"3 points",{size:8.5,weight:800,fill:_t})+me(160,103,"d\u2019appui",{size:8.5,weight:800,fill:_t})),"Cargaison et arrimage":ut(`<rect x="20" y="90" width="200" height="10" fill="#8a7458" stroke="${W}"/><rect x="40" y="54" width="50" height="36" fill="#9da3a6" stroke="${W}"/><rect x="110" y="40" width="20" height="50" fill="${ti}" stroke="${W}"/><rect x="103" y="82" width="7" height="8" fill="${W}"/><rect x="130" y="82" width="7" height="8" fill="${W}"/><rect x="150" y="62" width="56" height="28" fill="#9da3a6" stroke="${W}"/><path d="M36 100 L44 54 H86 L94 100" stroke="${tn}" stroke-width="2"/><path d="M146 100 L154 62 H202 L210 100" stroke="${tn}" stroke-width="2"/>`+[[42,56,1],[88,56,-1],[152,64,1],[204,64,-1]].map(([i,e,t])=>`<path d="M${i} ${e+7} v-7 h${7*t}" stroke="${W}" stroke-width="2.2"/>`).join("")+me(120,120,"Pi\xE8ces bloqu\xE9es, sangles et coins de protection",{anchor:"middle",size:6.8,upper:!1,weight:700})+me(120,134,"Norme 10, Code canadien de s\xE9curit\xE9",{anchor:"middle",size:6.5,fill:en,upper:!1})),"D\xE9poser la charge":(()=>{let i=ni(2,134,9,{a1:.6,a2:-.25,len2:5.4,drop:3.3,load:[1.4,.9]});return ut(i.s+ln(2,238,134)+`<rect x="${i.hook[0]-10}" y="130" width="6" height="4" fill="${ti}" stroke="${W}" stroke-width=".5"/><rect x="${i.hook[0]+4}" y="130" width="6" height="4" fill="${ti}" stroke="${W}" stroke-width=".5"/><rect x="176" y="50" width="58" height="84" fill="${V0}" stroke="${W}"/><path d="M172 50 h66" stroke="${W}" stroke-width="2"/>`+zs(205,36)+me(205,74,"Toit :",{anchor:"middle",size:6.5,weight:800})+me(205,84,"pas sans plan",{anchor:"middle",size:6,upper:!1})+me(90,153,"Au sol, sur des madriers",{anchor:"middle",size:7,upper:!1,weight:700,fill:_t}))})(),"Inspection quotidienne":(()=>{let i=ni(14,120,11,{a1:.8,a2:-.45,len2:4.6,drop:2.4}),e=[[i.hook[0],i.hook[1]-4,1],[i.axis-18,92,2],[i.axis-22,58,3],[i.axis+8,104,4],[18,112,5]];return ut(i.s+ln(4,236,120)+e.map(([t,n,s])=>`<circle cx="${t}" cy="${n}" r="7" stroke="${Nt}" stroke-width="1.4"/>`+xi(t+6,n-15,s)).join("")+me(120,139,"1 crochet \xB7 2 v\xE9rins et boyaux \xB7 3 fl\xE8ches et axes",{anchor:"middle",size:6.2,upper:!1,weight:700})+me(120,151,"4 commandes et arr\xEAt d\u2019urgence \xB7 5 stabilisateurs",{anchor:"middle",size:6.2,upper:!1,weight:700}))})(),"Inspection p\xE9riodique et annuelle":ut(`<rect x="20" y="22" width="96" height="106" fill="${En}" stroke="${W}"/>`+me(68,37,"Registre",{anchor:"middle",size:8,weight:800})+[0,1,2,3,4,5].map(i=>`<path d="M30 ${52+i*12} h52" stroke="${W}" stroke-width=".5"/><path d="M90 ${48+i*12} l3 3 5 -5" stroke="${_t}" stroke-width="1.3"/>`).join("")+`<circle cx="170" cy="68" r="30" fill="#fff" stroke="${W}" stroke-width="2"/><path d="M191 89 l20 20" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M148 68 h44 M170 46 v44" stroke="${Jt}" stroke-width="6"/><path d="M163 61 l14 14 M177 61 l-14 14" stroke="${W}" stroke-width=".8"/>`+me(170,140,"Soudures, axes, boulons",{anchor:"middle",size:7,upper:!1,weight:700})),"Limiteur de port\xE9e":(()=>{let i=ni(2,136,8.5,{a1:.9,a2:-.3,len2:6,drop:2});return ut(`<path d="M${i.axis} 136 V22 H164 V136" fill="${Nt}" opacity=".12"/><path d="M164 18 V136" stroke="${Nt}" stroke-width="1.4"/><path d="M222 22 V136" stroke="${W}" stroke-width="3"/><path d="M190 30 H222 M190 35 H222" stroke="${W}"/>`+Zl(198,40,.8)+i.s+ln(2,238,136)+me(164,14,"Limite r\xE9gl\xE9e",{anchor:"middle",size:7,weight:800,fill:Nt}))})()},Kl={poste:ut(`<rect x="20" y="40" width="130" height="30" fill="#8a7458" stroke="${W}"/><circle cx="85" cy="55" r="7" fill="${Jt}" stroke="${W}"/><path d="M85 55 L126 102" stroke="${Jt}" stroke-width="6"/><circle cx="134" cy="110" r="16" fill="${W}"/><circle cx="134" cy="110" r="7" fill="#b8bec4"/><rect x="96" y="70" width="30" height="6" fill="${en}"/><circle cx="110" cy="86" r="6" fill="${Ns}" stroke="${W}"/><circle cx="110" cy="86" r="3" fill="${tn}"/>`+ot(150,124,126,96,{c:ht,w:1.6})+zs(168,86)+me(120,148,"Vue de dessus : la charge vient vers le poste",{anchor:"middle",size:6.6,upper:!1,weight:700})),fourches:(()=>{let i=ni(2,136,10,{a1:1,a2:-.6,len2:4.2,drop:1.2,hookOn:!1}),[e,t]=i.tip;return ut(i.s+ln(2,238,136)+`<path d="M${e} ${t} V${t+16} H${e+18}" stroke="${W}" stroke-width="1.6"/><g class="cg-fall"><rect x="${e+1}" y="${t+3}" width="18" height="12" fill="#9da3a6" stroke="${W}"/></g>`+Nn(e+10,120,24)+ot(e+26,t+6,e+26,t+36,{c:ht})+zs(e+40,t+20)+me(120,153,"Personne sur le plateau, sous la charge",{anchor:"middle",size:6.6,upper:!1,weight:700}))})(),remorque:ut(`<rect x="20" y="84" width="170" height="10" fill="#8a7458" stroke="${W}"/><circle cx="160" cy="104" r="9" fill="${W}"/><circle cx="180" cy="104" r="9" fill="${W}"/><g class="th-wobble" style="transform-origin:90px 84px"><rect x="60" y="36" width="60" height="48" fill="${Jt}" stroke="${W}"/><path d="M60 36 l60 48 M120 36 l-60 48" stroke="${W}" stroke-width=".6"/></g>`+ot(126,46,150,70,{c:ht,w:1.6})+ln(4,236,113)+Nn(206,113,30)+zs(214,62)+me(120,140,"Pi\xE8ce d\xE9pos\xE9e sans blocage",{anchor:"middle",size:7,upper:!1,weight:700})),balancier:ut(`<path d="M150 10 L70 40" stroke="${W}" stroke-width="4"/><path d="M70 40 V70" stroke="${en}"/><rect x="66" y="66" width="8" height="6" fill="${tn}" stroke="${W}" stroke-width=".6"/><path d="M70 72 L100 96 M70 72 L166 96" stroke="${W}" stroke-width=".8"/><rect x="96" y="96" width="74" height="22" fill="${ti}" stroke="${W}"/><circle cx="133" cy="107" r="3.5" fill="${tn}" stroke="${W}"/><path d="M70 72 V130" stroke="${Un}" stroke-dasharray="3 2"/><path d="M133 107 V130" stroke="${ht}" stroke-dasharray="3 2"/>`+ot(126,126,80,126,{c:ht,w:1.6})+ln(4,236,130)+Nn(38,130,30)+me(120,150,"Crochet d\xE9cal\xE9 : la charge part vers le crochet",{anchor:"middle",size:6.6,upper:!1,weight:700}))},Ue=120,cr=150,Z=cr-64+18;function Qt(i="",e=""){let t=cr-64;return`<g stroke="${W}" stroke-width="1" stroke-linecap="round"><path d="M${Ue-5} ${cr} L${Ue-3} ${t+38} M${Ue+5} ${cr} L${Ue+3} ${t+38}" stroke-width="3.2"/><rect x="${Ue-7}" y="${t+14}" width="14" height="25" rx="3" fill="${Ns}"/><path d="M${Ue-7} ${t+24} h14 M${Ue-7} ${t+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${Ue}" cy="${t+7}" r="5.2" fill="${hr}"/><path d="M${Ue-6.5} ${t+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${tn}"/><path d="M${Ue-8} ${t+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${i}</g></g>${e}`}var lr=(i,e)=>`<circle cx="${i}" cy="${e}" r="2.8" fill="${hr}" stroke="${W}" stroke-width=".8"/>`,ql=(i,e)=>`<path d="M${i-6} ${e} a6 3.5 0 1 0 6 -3.5" stroke="${Un}" stroke-width="1.2" fill="none"/>`+Yl(i,e-3.5,1,0,Un,4),Us=(i,e,t,n)=>lr(i,e)+`<path d="M${i} ${e} l${t} ${n}" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/>`,Vt=Ue-7,ye=Ue+7,Hi=`<path d="M${Vt} ${Z} L${Vt-5} ${Z+22}"/>`,H0={principal:()=>Qt(`<path d="M${ye} ${Z} L${ye+10} ${Z-10} L${Ue+3} ${Z-25}"/>`+Hi,lr(Ue+2,Z-27)+ot(Ue+20,Z-34,Ue+7,Z-29,{c:Un})+me(Ue+22,Z-33,"\xD7 2",{size:7,fill:Un,upper:!1})),auxiliaire:()=>Qt(`<path d="M${ye} ${Z} L${ye+14} ${Z+8} L${ye+14} ${Z-14}"/><path d="M${Vt} ${Z} L${Ue} ${Z+14} L${ye+12} ${Z+9}"/>`,lr(ye+14,Z-16)+ot(ye+30,Z+16,ye+17,Z+10,{c:Un})+me(ye+26,Z+26,"\xD7 2",{size:7,fill:Un,upper:!1})),monter:()=>Qt(`<path d="M${ye} ${Z} L${ye+14} ${Z+12} L${ye+14} ${Z-12}"/>`+Hi,`<path d="M${ye+14} ${Z-12} v-7" stroke="${W}" stroke-width="1.6" stroke-linecap="round"/>`+ql(ye+14,Z-24)+ot(ye+30,Z,ye+30,Z-26,{c:_t})),descendre:()=>Qt(`<path d="M${ye} ${Z} L${ye+16} ${Z+26}"/>`+Hi,`<path d="M${ye+16} ${Z+26} l2 7" stroke="${W}" stroke-width="1.6" stroke-linecap="round"/>`+ql(ye+19,Z+40)+ot(ye+34,Z+8,ye+34,Z+34,{c:_t})),lentement:()=>Qt(`<path d="M${ye} ${Z} L${ye+14} ${Z+12} L${ye+14} ${Z-12}"/><path d="M${Vt} ${Z} L${Ue+2} ${Z+6} L${ye+10} ${Z-4}"/>`,`<path d="M${ye+14} ${Z-12} v-7" stroke="${W}" stroke-width="1.6" stroke-linecap="round"/><path d="M${ye+6} ${Z-4} h14" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>`+ql(ye+14,Z-24)+me(ye+30,Z-2,"Lent",{size:7,fill:Un})),leverfleche:()=>Qt(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Hi,Us(ye+36,Z,0,-7)+ot(ye+46,Z-2,ye+46,Z-24,{c:_t})),baisserfleche:()=>Qt(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Hi,Us(ye+36,Z,0,7)+ot(ye+46,Z-4,ye+46,Z+18,{c:_t})),rotation:()=>Qt(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Hi,lr(ye+36,Z)+`<path d="M${ye+38} ${Z} h7" stroke="${W}" stroke-width="1.6" stroke-linecap="round"/>`+ot(ye+32,Z-12,ye+58,Z-12,{c:_t})),sortir:()=>Qt(`<path d="M${ye} ${Z} L${ye+4} ${Z+16} L${Ue+7} ${Z+16}"/><path d="M${Vt} ${Z} L${Vt-4} ${Z+16} L${Ue-7} ${Z+16}"/>`,Us(Ue+8,Z+16,7,0)+Us(Ue-8,Z+16,-7,0)+ot(Ue+18,Z+4,Ue+36,Z+4,{c:_t})+ot(Ue-18,Z+4,Ue-36,Z+4,{c:_t})),rentrer:()=>Qt(`<path d="M${ye} ${Z} L${ye+10} ${Z+16} L${Ue+13} ${Z+16}"/><path d="M${Vt} ${Z} L${Vt-10} ${Z+16} L${Ue-13} ${Z+16}"/>`,Us(Ue+14,Z+16,-7,0)+Us(Ue-14,Z+16,7,0)+ot(Ue+38,Z+4,Ue+20,Z+4,{c:_t})+ot(Ue-38,Z+4,Ue-20,Z+4,{c:_t})),arret:()=>Qt(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/>`+Hi,ot(ye+22,Z-10,ye+46,Z-10,{c:ht,both:!0})),urgence:()=>Qt(`<path d="M${ye} ${Z} L${ye+34} ${Z}"/><path d="M${Vt} ${Z} L${Vt-34} ${Z}"/>`,ot(ye+20,Z-10,ye+44,Z-10,{c:ht,both:!0})+ot(Vt-44,Z-10,Vt-20,Z-10,{c:ht,both:!0})),tout:()=>Qt(`<path d="M${ye} ${Z} L${ye+4} ${Z+16} L${Ue+2} ${Z+19}"/><path d="M${Vt} ${Z} L${Vt-4} ${Z+16} L${Ue-2} ${Z+19}"/>`,lr(Ue,Z+19)+me(Ue+22,Z+22,"Tout",{size:7,fill:ht,weight:800})),distance:()=>Qt(`<path d="M${ye} ${Z} L${ye+4} ${Z+14} L${Ue+12} ${Z+12}"/><path d="M${Vt} ${Z} L${Vt-4} ${Z+14} L${Ue-12} ${Z+12}"/>`,`<path d="M${Ue+13} ${Z+6} v12 M${Ue-13} ${Z+6} v12" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>`+ot(Ue-10,Z-2,Ue+10,Z-2,{c:Un,both:!0,s:3.5}))},ur=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${cr} H198" stroke="${W}" stroke-width="1.2"/>${H0[i]()}</svg>`;var ee=i=>document.querySelector(i),bt=i=>[...document.querySelectorAll(i)],et=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gi=i=>et(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),zn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Aa=(i,e=1)=>i.toFixed(e).replace(".",","),dr=i=>`${Math.round(i).toLocaleString("fr-CA")} kg`,$0=(i,e,t)=>Math.max(e,Math.min(t,i)),Mt={get(i,e){try{let t=localStorage.getItem("camiongrue-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("camiongrue-"+i,JSON.stringify(e))}catch{}}},G0=i=>[i.t+".",i.d,...i.p].join(" "),yi=[.8,.9,1,1.15,1.3,1.5,1.75],fr=(i,e="")=>`<svg class="sec-ico${e?" "+e:""}" aria-hidden="true"><use href="#ic-${i}"/></svg>`,nn={theory:{list:Xh,illus:Jl,quiz:"theory"},safety:{list:Yh,illus:jl,quiz:"safety"}},hu=[["Remblai frais, non compact\xE9",0],["Argile molle",4],["Argile ferme",10],["Sable et gravier compact\xE9s",20],["Argile dure",30],["Roc sain",100]],Ql=[["Moins de 125 000 V",3],["125 000 V \xE0 250 000 V",5],["250 000 V \xE0 550 000 V",8],["Plus de 550 000 V",12]],W0={tableau(i){i.innerHTML=`<div class="cg-tin">
        <label>Poids de la charge <span><input type="range" id="t-load" min="200" max="6000" step="50" value="1500"><b id="t-load-t"></b></span></label>
        <label>Accessoires (\xE9lingues, fourche, moufle) <span><input type="range" id="t-acc" min="0" max="600" step="10" value="150"><b id="t-acc-t"></b></span></label>
        <label>Port\xE9e (axe de rotation \u2192 crochet) <span><input type="range" id="t-r" min="2" max="12" step="0.25" value="8.5"><b id="t-r-t"></b></span></label>
      </div>
      <div class="cg-tout"><table class="cg-chart"><caption>${et(Oi.title)}</caption><thead><tr><th>Port\xE9e</th><th>Capacit\xE9</th></tr></thead><tbody>${Oi.rows.map(([t,n])=>`<tr data-m="${t}"><td>${t} m</td><td>${dr(n)}</td></tr>`).join("")}</tbody></table>
      <div id="t-res" class="cg-res"></div></div>
      <p class="note">${et(Oi.note)}</p>`;let e=()=>{let t=+ee("#t-load").value,n=+ee("#t-acc").value,s=+ee("#t-r").value,r=t+n,a=Ts(s),o=a?r/a:9;ee("#t-load-t").textContent=dr(t),ee("#t-acc-t").textContent=dr(n),ee("#t-r-t").textContent=`${Aa(s,2)} m`;let l=Oi.rows.find(([h])=>h>=s-1e-6);i.querySelectorAll("tr[data-m]").forEach(h=>h.classList.toggle("on",!!l&&+h.dataset.m===l[0]));let c=o>=1?"rouge":o>=.9?"jaune":"vert";ee("#t-res").innerHTML=`<div class="calc-key"><span>Charge totale</span><b>${dr(r)}</b></div>
        <div class="calc-key"><span>Capacit\xE9 \xE0 ${l?l[0]:"\u2013"} m</span><b>${a?dr(a):"hors tableau"}</b></div>
        <div class="calc-key"><span>Utilisation</span><b>${a?Math.round(o*100)+" %":"\u2013"}</b></div>
        <p class="cg-lamp ${c}"><i></i><b>${a?c==="rouge"?"\u2716 Surcharge : r\xE9duisez la port\xE9e ou la charge.":c==="jaune"?"\u26A0 Pr\xE8s de la capacit\xE9 : ralentissez. N'augmentez pas la port\xE9e.":"\u2714 Dans la capacit\xE9 de la grue.":"\u2716 Port\xE9e hors du tableau : ne levez pas."}</b></p>
        ${l&&l[0]!==s?`<p class="note">Port\xE9e de ${Aa(s,2)} m : lisez la ligne de ${l[0]} m, la port\xE9e plus grande.</p>`:""}`};i.addEventListener("input",e),e()},calage(i){i.innerHTML=`<div class="cg-tin">
        <label>Force sur le patin (manuel du fabricant) <span><input type="range" id="c-f" min="20" max="200" step="5" value="60"><b id="c-f-t"></b></span></label>
        <label>Type de sol <span><select id="c-s">${hu.map(([t,n],s)=>`<option value="${s}"${n===20?" selected":""}>${t}${n?` (${n} N/cm\xB2)`:""}</option>`).join("")}</select></span></label>
      </div><div class="cg-tout"><svg id="c-svg" class="cg-pad" viewBox="0 0 220 150" aria-hidden="true"></svg><div id="c-res" class="cg-res"></div></div>
      <p class="note">Capacit\xE9s du sol indicatives. En cas de doute, faites \xE9valuer le sol par une personne comp\xE9tente. La force sur le patin vient du fabricant de la grue.</p>`;let e=()=>{let t=+ee("#c-f").value,n=hu[+ee("#c-s").value][1];if(ee("#c-f-t").textContent=`${t} kN`,!n){ee("#c-svg").innerHTML='<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><path d="M60 40 L160 90 M160 40 L60 90" stroke="#c62828" stroke-width="10" stroke-linecap="round"/>',ee("#c-res").innerHTML='<p class="cg-lamp rouge"><i></i><b>\u2716 Ce sol peut c\xE9der. Ne placez pas de stabilisateur sur un remblai frais : d\xE9placez le camion.</b></p>';return}let s=t*1e3/n,r=Math.sqrt(s),a=40*40,o=$0(r/160*180,18,190);ee("#c-svg").innerHTML=`<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><rect x="${110-o/2}" y="88" width="${o}" height="12" fill="#c8a36a" stroke="#5b4a2e"/>
        <rect x="94" y="78" width="32" height="10" fill="#4590b7" stroke="#1e516d"/><rect x="104" y="22" width="12" height="56" fill="#2b7399"/>
        <path d="M110 4 V20 M104 14 L110 21 L116 14" stroke="#1e516d" stroke-width="2" fill="none"/><text x="122" y="14" font-size="11" font-weight="700" fill="#1e516d">${t} kN</text>
        <text x="110" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#3b2f1c">${Math.round(r)} cm \xD7 ${Math.round(r)} cm</text>`,ee("#c-res").innerHTML=`<div class="calc-key"><span>Calcul</span><b>${(t*1e3).toLocaleString("fr-CA")} N \xF7 ${n} N/cm\xB2</b></div>
        <div class="calc-key"><span>Surface de calage</span><b>${Math.round(s).toLocaleString("fr-CA")} cm\xB2</b></div>
        <div class="calc-key"><span>Calage carr\xE9</span><b>${Math.round(r)} cm \xD7 ${Math.round(r)} cm</b></div>
        <p class="cg-lamp ${s>a?"jaune":"vert"}"><i></i><b>${s>a?`\u26A0 Le patin de 40 cm \xD7 40 cm est trop petit : placez un calage d'au moins ${Math.round(r)} cm de c\xF4t\xE9.`:"\u2714 Le patin suffit. Placez quand m\xEAme un calage pour prot\xE9ger la surface."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()},lignes(i){i.innerHTML=`<div class="cg-tin">
        <label>Tension de la ligne <span><select id="l-v">${Ql.map(([t],n)=>`<option value="${n}">${t}</option>`).join("")}</select></span></label>
        <label>Distance entre la ligne et le point le plus proche que la grue peut atteindre (fl\xE8che, c\xE2ble, charge) <span><input type="range" id="l-d" min="0" max="15" step="0.5" value="4"><b id="l-d-t"></b></span></label>
      </div><div class="cg-tout"><table class="cg-chart"><thead><tr><th>Tension</th><th>Distance minimale</th></tr></thead><tbody>${Ql.map(([t,n],s)=>`<tr data-i="${s}"><td>${t}</td><td>${n} m</td></tr>`).join("")}</tbody></table><div id="l-res" class="cg-res"></div></div>
      <p class="note">Code de s\xE9curit\xE9 pour les travaux de construction, art. 5.2.1. Tension inconnue : communiquez avec le distributeur d'\xE9lectricit\xE9.</p>`;let e=()=>{let t=+ee("#l-v").value,n=Ql[t][1],s=+ee("#l-d").value,r=s>=n;ee("#l-d-t").textContent=`${Aa(s)} m`,i.querySelectorAll("tr[data-i]").forEach(a=>a.classList.toggle("on",+a.dataset.i===t)),ee("#l-res").innerHTML=`<div class="calc-key"><span>Distance minimale</span><b>${n} m</b></div><div class="calc-key"><span>Distance possible</span><b>${Aa(s)} m</b></div>
        <p class="cg-lamp ${r?"vert":"rouge"}"><i></i><b>${r?"\u2714 La grue ne peut pas entrer dans la distance d'approche.":"\u2716 La grue peut entrer dans la distance d'approche. D\xE9placez le camion, r\xE9glez le limiteur de port\xE9e ou faites mettre la ligne hors tension."}</b></p>`};i.addEventListener("input",e),i.addEventListener("change",e),e()}},q0={tableau:"Calculer la capacit\xE9",calage:"Calculer le calage",lignes:"V\xE9rifier la distance"},ec=class{constructor(){this.settings=Object.assign({quality:"high",scale:"auto",narrSlides:!1,student:!1},Mt.get("settings",{})),this.store=Mt,this.mode="menu",this.progress=Mt.get("progress",{})||{},this.read={theory:Mt.get("read-theory",{})||{},safety:Mt.get("read-safety",{})||{}},this.casesDone=Mt.get("casesDone",{})||{},this.deckIdx={},this.initRenderer(),this.truck=new pa(this.scene,Oi.rows),this.narrator=new wa,this.narrator.setEnabled(!0),this.explorer=new xa(this),this.free=new ya(this),this.home3d=new ba(this),this.bindUI(),this.applyLook(),this.applyTouch(),this.homePicture(),this.truck.setTarget({...Bt}),this.buildMenu(),this.phone=Hh(this,{kicker:"Camion-grue",title:"Op\xE9ration s\xE9curitaire d'un camion-grue",machine:"discover",machineLabel:"Le camion",practice:"grue",practiceTabs:["grue"],slide:e=>{let t=this.currentTab;this.mode==="menu"&&nn[t]&&(this.deckUser=!0,this.showSlide(t,this.deckIdx[t]+e))}}),this.applyLook(),this.clock=new la,ee("#loading").classList.add("hidden"),this.syncNav(),this.loop()}initRenderer(){let e=this.renderer=new ta({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=Ml,e.outputColorSpace=Ct,e.toneMapping=Sl,e.toneMappingExposure=1.05,ee("#app").appendChild(e.domElement);let t=this.scene=new ys;t.background=new qe(13622244),t.fog=new na(13622244,40,100);let n=new xs(e);t.environment=n.fromScene(new fa,.04).texture,t.environmentIntensity=.6,t.add(new sa(16777215,8422538,1));let s=new oa(16777215,1.7);s.position.set(8,20,10),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:60}),s.shadow.bias=-6e-4,t.add(s);let r=new ke(new Xt(200,200),new Yt({color:12169891,roughness:.95}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);let a=new ke(new Xt(40,7),new Yt({color:7172212,roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(-1,.005,0),a.receiveShadow=!0,t.add(a),this.camera=new Rt(50,innerWidth/innerHeight,.05,200),this.camera.position.set(-14,6,12),this.camera.lookAt(0,2.5,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()})}homePicture(){let e=this.truck,t={...e.state};Object.assign(e.state,Bt),Object.assign(e.target,Bt),e.limit="vert",e.update(0,0);let n=960,s=640,r=this.renderer,a=new Rt(40,n/s,.1,200);a.position.set(9,8,17),a.lookAt(-1.6,2,2.4);let o=new He;r.getSize(o);let l=r.getPixelRatio();r.setPixelRatio(1),r.setSize(n,s,!1),r.render(this.scene,a);let c="";try{c=r.domElement.toDataURL("image/jpeg",.88)}catch{c=""}r.setPixelRatio(l),r.setSize(o.x,o.y),Object.assign(e.state,t),Object.assign(e.target,t),e.limit="off",e.update(0,0),this.homeImg=c}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.truck.update(e,t),this.mode==="explore"?this.explorer.update(e):this.mode==="free"?this.free.update(e):this.idleCamera(t),this.home3d.update(e),this.render()}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=ee("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear(),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}if(this.mode==="free"){let t=this.free.viewRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(15328474,1),e.clear();let s=t.width/Math.max(1,t.height);Math.abs(this.camera.aspect-s)>1e-4&&(this.camera.aspect=s,this.camera.updateProjectionMatrix()),e.setViewport(t.left,0,t.width,t.height),e.setScissor(t.left,0,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.05;this.camera.position.set(-1+Math.sin(t)*17,7,Math.cos(t)*15),this.camera.lookAt(-1,2.6,0)}showScreen(e){bt(".screen").forEach(t=>t.classList.add("hidden")),e&&ee(e).classList.remove("hidden"),this.syncNav()}syncNav(){document.body.classList.add("with-nav"),document.body.classList.remove("in-play","demo")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:ee("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=wn.findIndex(r=>r.tab===e),s=wn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),this.closeQuizInvite(),e==="discover"||e==="grue"){bt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,e==="discover"?(this.mode==="free"&&this.free.exit(),this.mode!=="explore"&&this.explorer.start(null)):(this.mode==="explore"&&this.explorer.exit(null),this.mode!=="free"&&this.free.start()),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,bt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),bt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=ee(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),nn[e]&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Fi(e);this.stepsSeen=this.stepsSeen||Mt.get("stepsSeen",{}),t&&(t.n||t.practice)&&(this.stepsSeen[e]=!0,Mt.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?ma:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=ee("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=ee("#nav-toggle .nt-cur"),t=ee(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=s=>nn[s].list.every(r=>this.read[s][r.t]);if(this.settings.level==="connais"){let s={theory:"theoryQuiz",accidents:"accidentsQuiz",safety:"safetyQuiz",discover:"partsQuiz",signals:"signalsQuiz",synth:"review"}[e];if(s&&t[s])return{done:!0,text:""}}return e==="theory"?{done:n("theory")&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de l'\xE9tape"}:e==="accidents"?{done:Qn.every(s=>this.casesDone[s.id]),text:"r\xE9pondre \xE0 la question de chaque accident"}:e==="safety"?{done:n("safety")&&!!t.safetyQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de l'\xE9tape"}:e==="discover"?{done:!!this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="signals"?{done:!!t.signalsQuiz,text:"r\xE9ussir le quiz des signaux"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;let t=Fi(e);if(t&&t.practice||this.settings.level==="experimente"&&(this.progress.review||e==="synth"))return!0;let n=wn.findIndex(s=>s.tab===e);return wn.slice(1,n).every(s=>this.stepReq(s.tab).done)}progressSet(e){e&&(this.progress[e]=!0,Mt.set("progress",this.progress),this.syncSteps())}syncSteps(){for(let e of wn){let t=ee(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=(e.n||e.practice)&&(this.settings.student&&!e.practice?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=ee(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)))}document.body.classList.toggle("student",!!this.settings.student)}setLevel(e){kl(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",Mt.set("settings",this.settings),bt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncLevel(),this.syncMode())}syncLevel(){let e=this.settings.level,t=kl(e);bt("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=ee("#level-path"),s=ee("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"Commencer l'\xE9tape 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e||this.setLevel("decouvre"),e==="connais"?this.startQuiz("theory","theory"):e==="experimente"?this.startQuiz("review","synth"):this.selectTab("theory")}narrSheet(){let e=this.currentTab||"home",t=Fi(e),n=[],s=a=>({h:a.t,p:[a.d,...a.p,a.img].filter(Boolean)});return e==="home"&&(n.push({h:"Bienvenue",p:[ma]}),n.push({h:"Votre parcours",p:wn.filter(a=>a.voice).map(a=>a.voice)})),nn[e]&&(t.voice&&n.push({h:"Pr\xE9sentation",p:[t.voice]}),nn[e].list.forEach(a=>n.push(s(a)))),e==="accidents"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),Qn.forEach(a=>n.push({h:a.title,p:[{sub:"Ce qui s'est pass\xE9"},...a.facts,{sub:"Question"},a.q,{sub:"R\xE9ponse"},a.e,{sub:"Mesures de pr\xE9vention"},...a.lessons]}))),e==="signals"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les signaux \xE0 bras",p:As.map(a=>`**${a.t}** : ${a.d}`)}),n.push({h:"R\xE8gles des signaux",p:Fl}),n.push({h:"Guider par radio",p:ga.rules})),e==="synth"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les 10 r\xE8gles d'or",p:va.map(a=>a.v)}),n.push({h:"Les 8 principes \xE0 retenir",p:Bl.map(([a,o])=>`**${a}** : ${o}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:[t.voice]}),n.push({h:"Les pi\xE8ces",p:rt.map(Hl)})),{title:e==="home"?"Accueil":e==="help"?"Outils de l'animateur":t?t.practice?t.title:`${t.n}. ${t.title}`:"",sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet();ee("#ns-sub").textContent=e;let n=t.length?t.map(c=>`<section class="ns-sec"><h3>${et(c.h)}</h3>${c.p.map(h=>typeof h=="object"?`<h4>${et(h.sub)}</h4>`:`<p>${Gi(h)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",s=ee("#ns-body"),r=n.replace(/<[^>]+>/g,"").length,a=innerWidth>800,o=a&&t.length>2;s.className="ns-body"+(o?" ns-grid":""),s.innerHTML=o?n:`<div class="ns-flow">${n}</div>`;let l=s.querySelector(".ns-flow");l&&(l.style.columnCount=a?r>2600?"3":r>900?"2":"1":"1"),ee("#narr-sheet").classList.remove("hidden"),s.scrollTop=0,ee("#narr-sheet .ns-close").focus()}closeNarrSheet(){ee("#narr-sheet").classList.add("hidden")}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=yi.find(o=>o>t+.001))!=null?r:yi[yi.length-1]):e<0&&(n=String((a=[...yi].reverse().find(o=>o<t-.001))!=null?a:yi[0])),this.settings.scale=n,Mt.set("settings",this.settings);let s=ee("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitSlideText()}flash(e){let t=ee("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=ee("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){bt(".app-version").forEach(t=>{t.textContent=`v${$h}`}),ee("#home-fig").innerHTML=this.homeImg?`<canvas id="home-3d" aria-hidden="true"></canvas><img src="${this.homeImg}" alt="Le camion-grue de la formation, stabilisateurs sortis et grue d\xE9pli\xE9e"><figcaption>Le camion-grue de la formation, en 3D : stabilisateurs sortis, grue d\xE9pli\xE9e sur le c\xF4t\xE9 droit du camion.</figcaption>`:"",ee("#course-path").innerHTML=wn.filter(t=>t.tab!=="home").map(t=>`<li data-step="${t.tab}"${t.practice?' class="practice"':""}><button data-goto="${t.tab}">${fr(t.icon)}${t.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${t.practice?"":t.n+". "}${t.title}</span><span class="p-goal">${t.goal}${t.min?` \xB7 ${t.min} min`:""}</span></button></li>`).join(""),ee("#level-row").innerHTML=zl.map(t=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${t.id}"><b>${et(t.t)}</b><span>${et(t.d)}</span></button>`).join(""),bt("#level-row [data-level]").forEach(t=>t.addEventListener("click",()=>this.setLevel(t.dataset.level))),this.syncLevel();let e=wn.reduce((t,n)=>t+(n.min||0),0);ee("#home-total").textContent=`Dur\xE9e totale : environ ${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}, en classe.`;for(let t of wn){let n=ee(`#tab-${t.tab} .sec-head`);if(!n||t.practice)continue;let s=`<span class="step-num" aria-hidden="true">${String(t.n).padStart(2,"0")}</span>`,r=nn[t.tab]?`<div class="sec-tools"><button class="sec-reset" data-reset="${t.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>`:"";n.classList.toggle("teal",t.n%2===0),n.innerHTML=`${fr(t.icon)}${s}<div><span class="kicker">\xC9tape ${t.n} sur ${qh} \xB7 ${t.min} min</span><h2 class="tab-title">${t.title}</h2><p class="lead">${t.lead}</p></div>${r}`}bt("[data-reset]").forEach(t=>t.addEventListener("click",()=>this.resetDeck(t.dataset.reset))),this.buildDeck("theory"),this.buildDeck("safety"),this.buildAccidents(),this.buildSignals(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildDeck(e){let t=nn[e],n=this.read[e];ee("#"+e).innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${t.list.map((s,r)=>`<button class="sec-thumb${n[s.t]?" read":""}" role="tab" data-slide="${r}" title="${et(s.t)}">
        <span class="th-mini">${t.illus[s.t]||""}</span><span class="th-word">${et(s.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="${t.quiz}" data-from="${e}" title="Quiz de l'\xE9tape"><span class="th-mini">${fr("quiz")}</span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="slide-${e}"></div>
    </div>`,bt(`#${e} .sec-thumb[data-slide]`).forEach(s=>s.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,+s.dataset.slide)})),this.showSlide(e,0)}resetDeck(e){this.read[e]={},Mt.set("read-"+e,{}),bt(`#${e} .sec-thumb[data-slide]`).forEach(t=>t.classList.remove("read")),this.markRead(e,nn[e].list[this.deckIdx[e]])}showSlide(e,t){let n=nn[e].list,s=n.length;t=(t+s)%s,this.deckIdx[e]=t;let r=n[t],a=ee("#slide-"+e),o=`<figure class="th-fig">${nn[e].illus[r.t]||""}${r.img?`<figcaption>${et(r.img)}</figcaption>`:""}</figure>`,l=r.tool?`<div class="cg-figtabs" role="tablist"><button class="on" data-fig="img">Illustration</button><button data-fig="tool">${q0[r.tool]}</button></div>`:"";a.classList.toggle("with-tool",!!r.tool),a.innerHTML=`<div class="cg-figcol">${l}<div class="cg-figbox">${o}</div></div>
      <div class="sec-text"><h3>${et(r.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${Gi(r.d)}</span></p><ul>${r.p.map(c=>`<li>${Gi(c)}</li>`).join("")}</ul>
      <div class="cg-slnav"><button data-step-slide="-1">\u25C0 Pr\xE9c\xE9dente</button><span>${t+1} / ${s}</span><button class="primary" data-step-slide="1">Suivante \u25B6</button></div></div>`,bt(`#${e} .sec-thumb[data-slide]`).forEach(c=>{let h=+c.dataset.slide===t;c.classList.toggle("on",h),c.setAttribute("aria-selected",String(h))}),a.querySelectorAll("[data-step-slide]").forEach(c=>c.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,t+ +c.dataset.stepSlide)})),a.querySelectorAll("[data-fig]").forEach(c=>c.addEventListener("click",()=>{a.querySelectorAll("[data-fig]").forEach(u=>u.classList.toggle("on",u===c));let h=a.querySelector(".cg-figbox");c.dataset.fig==="img"?h.innerHTML=o:(h.innerHTML='<div class="cg-tool"></div>',W0[r.tool](h.firstChild))})),this.markRead(e,r),requestAnimationFrame(()=>this.fitSlideText()),this.deckUser&&this.speakPage(G0(r))}fitSlideText(){for(let e of Object.keys(nn)){let t=ee(`#slide-${e} .sec-text`);if(!t||t.offsetParent===null)continue;if(innerWidth<=1e3){t.style.fontSize="";continue}let n=1.25;for(t.style.fontSize=n+"em";t.scrollHeight>t.clientHeight+1&&n>.68;)n-=.03,t.style.fontSize=n.toFixed(2)+"em"}}markRead(e,t){let n=nn[e].list,s=this.read[e],r=n.every(o=>s[o.t]);s[t.t]=!0,Mt.set("read-"+e,s);let a=ee(`#${e} .sec-thumb[data-slide="${n.indexOf(t)}"]`);a&&a.classList.add("read"),this.settings.student&&this.syncSteps(),!r&&n.every(o=>s[o.t])&&this.inviteQuiz(ee(`#slide-${e} .cg-figcol`)||ee(`#slide-${e}`),nn[e].quiz,e)}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog");let r=t==="xq-start"?'data-act="xq-start"':`data-act="quiz" data-kind="${t}" data-from="${n}"`;s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${et(Ol)}</p>
      <div class="qi-acts"><button class="primary" ${r}>Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",a=>{let o=a.target.closest("[data-act]");if(o&&o.dataset.act==="xq-start"){a.stopPropagation(),this.closeQuizInvite(),this.explorer.startQuiz();return}(o||a.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(Ol)}closeQuizInvite(){bt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}buildAccidents(){ee("#accidents").innerHTML=`<div class="sec-deck">
      <div class="sec-strip cg-cases" role="tablist">${Qn.map((e,t)=>`<button class="sec-thumb${this.casesDone[e.id]?" read":""}" role="tab" data-case="${t}" title="${et(e.title)}">
        <span class="th-mini">${Kl[e.id]||""}</span><span class="th-word">Cas ${t+1}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="accidents" data-from="accidents" title="Quiz des accidents"><span class="th-mini">${fr("quiz")}</span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide cg-case" id="case-slide"></div></div>`,bt("#accidents [data-case]").forEach(e=>e.addEventListener("click",()=>this.showCase(+e.dataset.case,!0))),this.showCase(0)}showCase(e,t=!1){let n=Qn[e],s=ee("#case-slide");this.caseIdx=e;let r=zn(n.a.map((o,l)=>l));s.innerHTML=`<figure class="th-fig">${Kl[n.id]||""}<figcaption>Sch\xE9ma de la situation, fait pour la formation. Ce n'est pas une image de l'accident.</figcaption></figure>
      <div class="sec-text cg-case-text"><div class="xs-ref">${et(n.ref)} \xB7 ${n.year}</div><h3>${et(n.title)}</h3>
        <h4>Ce qui s'est pass\xE9</h4><ol class="cg-facts">${n.facts.map(o=>`<li>${Gi(o)}</li>`).join("")}</ol>
        <div class="cg-q"><h4>${et(n.q)}</h4><div class="quiz-a">${r.map(o=>`<button data-k="${o}">${et(n.a[o])}</button>`).join("")}</div><div class="cg-qe"></div></div>
        <div class="cg-slnav"><button data-case-step="-1">\u25C0 Cas pr\xE9c\xE9dent</button><span>${e+1} / ${Qn.length}</span><button class="primary" data-case-step="1">Cas suivant \u25B6</button></div>
      </div>`,bt("#accidents [data-case]").forEach(o=>{let l=+o.dataset.case===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),s.querySelectorAll("[data-case-step]").forEach(o=>o.addEventListener("click",()=>this.showCase((e+ +o.dataset.caseStep+Qn.length)%Qn.length,!0)));let a=s.querySelector(".quiz-a");a.querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>{if(a.classList.contains("answered"))return;let l=+o.dataset.k,c=l===n.c;a.querySelectorAll("button").forEach(u=>{+u.dataset.k===n.c&&u.classList.add("right")}),c||o.classList.add("wrong"),a.classList.add("answered"),s.querySelector(".cg-qe").innerHTML=`<div class="quiz-e">${c?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${et(n.e)}</div>
        <h4>Mesures de pr\xE9vention</h4><ul class="cg-lessons">${n.lessons.map(u=>`<li>${Gi(u)}</li>`).join("")}</ul>`,this.casesDone[n.id]=!0,Mt.set("casesDone",this.casesDone);let h=ee(`#accidents [data-case="${e}"]`);h&&h.classList.add("read"),this.syncSteps(),this.speakPage(`${n.e} ${n.lessons.join(" ")}`)})),t&&this.speakPage(`${n.title}. ${n.facts.join(" ")} ${n.q}`)}buildSignals(){ee("#signals").innerHTML=`<div class="cg-sig">
      <div class="cg-sig-grid">${As.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${et(e.t)}"><span class="gold-pic">${ur(e.id)}</span><span class="gold-r">${et(e.t)}${e.src==="usage"?' <em class="cg-usage">usage courant</em>':""}</span></button>`).join("")}
        <button class="gold sig sig-quiz" data-act="quiz" data-kind="signals" data-from="signals"><span class="gold-pic">${fr("quiz","big")}</span><span class="gold-r">Quiz des signaux</span></button></div>
      <div class="cg-sig-side">
        <div class="cg-sig-cur" id="sig-cur"></div>
        <details class="fold" open><summary>R\xE8gles des signaux</summary><ul class="cg-rules">${Fl.map(e=>`<li>${Gi(e)}</li>`).join("")}</ul></details>
        <details class="fold"><summary>Guider par radio</summary><ul class="cg-rules">${ga.rules.map(e=>`<li>${Gi(e)}</li>`).join("")}</ul>
          <h4>Exemple de dialogue</h4><dl class="cg-radio">${ga.example.map(([e,t])=>`<dt>${et(e)}</dt><dd>\xAB ${et(t)} \xBB</dd>`).join("")}</dl></details>
        <p class="note">Signaux selon ASME B30.5 et CSA Z150.3. Le signal \xAB Distance restante \xBB est un usage courant : confirmez-le avec l'op\xE9rateur avant le levage.</p>
      </div></div>`,bt("#signals [data-sig]").forEach(e=>e.addEventListener("click",()=>this.showSignal(e.dataset.sig,!0))),this.showSignal(As[0].id)}showSignal(e,t=!1){let n=As.find(s=>s.id===e);bt("#signals [data-sig]").forEach(s=>s.classList.toggle("on",s.dataset.sig===e)),ee("#sig-cur").innerHTML=`<div class="cg-sig-pic">${ur(e)}</div><div><h3>${et(n.t)}</h3><p>${et(n.d)}</p>${n.src==="usage"?'<p class="note">Usage courant, pas un signal normalis\xE9.</p>':""}</div>`,t&&this.speakPage(`${n.t}. ${n.d}`)}buildSynth(){let e=n=>n.sig?ur(n.sig):jl[n.th]||Jl[n.th]||"";ee("#gold-grid").innerHTML=va.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${et(n.r)}</span></button>`).join(""),bt("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{bt("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(va[+n.dataset.gold].v)}));let t=Mt.get("ready",{})||{};ee("#ready-list").innerHTML=Zh.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${et(n.s)}</button><button class="ready-back" data-goto="${n.tab}">Revoir</button></li>`).join(""),bt("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),Mt.set("ready",t)})),ee("#next-path").innerHTML=Jh.map(n=>`<li><b>${et(n.t)}</b><span>${et(n.d)}</span></li>`).join(""),ee("#conclusion").innerHTML=Bl.map(([n,s],r)=>`<li><span class="cg-n">${r+1}</span><b>${et(n)}</b><span>${et(s)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest("#free")&&this.uiAct(o.dataset.act,o)}),ee("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),ee("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),ee("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=ee("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");if(s){let r=()=>{s.textContent=`${String(this.narrator.rate).replace(".",",")}\xD7`};this.narrator.setRate(+Mt.get("narrRate",1)||1),r(),s.addEventListener("click",()=>{let a=Ea.indexOf(this.narrator.rate);this.narrator.setRate(Ea[(a+1)%Ea.length]),Mt.set("narrRate",this.narrator.rate),r()})}}let t=this.settings,n=()=>Mt.set("settings",t);ee("#opt-scale").value=t.scale,ee("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},ee("#opt-quality").value=t.quality,ee("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer.shadowMap.enabled=t.quality!=="low",n()},ee("#opt-narr-slides").checked=t.narrSlides,ee("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},bt('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>{t.student=s.value==="student",n(),this.syncMode()}}),ee("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",ee("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!ee("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),this.syncMode(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn()),addEventListener("keydown",s=>{if(s.key==="Escape"&&this.mode==="quiz"){this.backToMenu(this.quizFrom||"synth");return}this.mode!=="menu"||s.target.closest&&s.target.closest("input, select, textarea")||nn[this.currentTab]&&(s.key==="ArrowRight"||s.key==="ArrowLeft")&&(this.deckUser=!0,this.showSlide(this.currentTab,this.deckIdx[this.currentTab]+(s.key==="ArrowRight"?1:-1)))})}syncMode(){let e=ee("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=e.speaking,n=this.mode==="menu";ee("#narr-ctl").classList.toggle("hidden",!t||n),ee("#narr-ctl").classList.toggle("paused",!!e.paused);let s=ee("#nc-inline");s&&(s.classList.toggle("hidden",!t),s.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;bt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=ee("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),ee("#menu .tt-a-down").disabled=e<=yi[0]+.001,ee("#menu .tt-a-up").disabled=e>=yi[yi.length-1]-.001)}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(e){case"quiz":this.startQuiz(t.dataset.kind,t.dataset.from);break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,Mt.set("settings",this.settings),ee("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Fi(this.currentTab||"home");this.speakPage(this.currentTab==="home"?ma:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"mode-toggle":this.settings.student=!this.settings.student,Mt.set("settings",this.settings),bt('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncMode();break;case"level-go":this.levelGo();break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"reset-progress":this.progress={},Mt.set("progress",{}),this.stepsSeen={},Mt.set("stepsSeen",{}),this.casesDone={},Mt.set("casesDone",{}),bt("#accidents [data-case]").forEach(n=>n.classList.remove("read")),this.syncSteps(),this.flash("Progression effac\xE9e.");break;default:break}}quizBase(e){let t=As.filter(r=>r.src==="norme"),n=()=>t.map(r=>({q:"Quel est ce signal ?",svg:ur(r.id),a:[r.t,...zn(t.filter(a=>a!==r)).slice(0,3).map(a=>a.t)],c:0,e:r.d})),s=()=>Qn.map(r=>({q:`${r.title} : ${r.q.charAt(0).toLowerCase()}${r.q.slice(1)}`,a:r.a,c:r.c,e:r.e}));return e==="theory"||e==="safety"?Cs.filter(r=>r.s===e):e==="signals"?[...Cs.filter(r=>r.s==="signals"),...zn(n()).slice(0,7)]:e==="accidents"?s():[...zn(Cs.filter(r=>r.s==="theory")).slice(0,2),...zn(Cs.filter(r=>r.s==="safety")).slice(0,4),...zn(s()).slice(0,1),...zn(Cs.filter(r=>r.s==="signals")).slice(0,1),...zn(n()).slice(0,2)]}startQuiz(e,t){this.quizFrom=t,this.quizKind=e,this.closeQuizInvite();let n=zn(this.quizBase(e)).slice(0,10).map(s=>({...s,order:zn(s.a.map((r,a)=>a))}));this.quiz={qs:n,i:0,good:0},this.mode==="explore"&&this.explorer.exit(null),this.mode==="free"&&this.free.exit(),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=ee("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({theory:"theoryQuiz",safety:"safetyQuiz",review:"review",signals:"signalsQuiz",accidents:"accidentsQuiz"}[this.quizKind]),t.innerHTML=`<h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${r?"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu.":"Revoyez ensemble les points manqu\xE9s. Ensuite, refaites le quiz."}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,ee("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),ee("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${et(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${et(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,ee("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),ee("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${et(n.e)}</div>`,ee("#qz-next").classList.remove("hidden")})),ee("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.mode="menu",this.showScreen("#menu"),this.selectTab(e)}};addEventListener("DOMContentLoaded",()=>{try{window.app=new ec,cu()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
