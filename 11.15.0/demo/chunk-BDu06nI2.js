import{t as i}from"./chunk-qzQ2QRi9.js";import{a as v$1,i as u,n as s$1,o as w$1,s as x$1,t as r$1}from"./chunk-DarCEgGK.js";import{i as r$2,n as i$1,r as n}from"./chunk-BqxN-2m8.js";var r=class{indexById=/* @__PURE__ */ new Map;ids=[];get size(){return this.ids.length}has(e){return this.indexById.has(e)}indexOf(e){return this.indexById.get(e)}idAt(e){return this.ids[e]}ensure(e){let i=this.indexById.get(e);if(i!==void 0)return{index:i,created:!1};let t=this.ids.length;return this.ids.push(e),this.indexById.set(e,t),{index:t,created:!0}}clear(){this.indexById.clear(),this.ids.length=0}};function s(e){if(!e)return;let i=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!i)return;let t=i[1];t.length===3&&(t=t.replace(/./g,`$&$&`));let n=parseInt(t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function Ae$1(){let e;if(typeof window<`u`&&window.performance)e=window.performance.now();else if(typeof process<`u`&&process.hrtime){let t=process.hrtime();e=t[0]*1e3+t[1]/1e6}else e=Date.now();return e}var ie$1=class{constructor(t,r){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=t,this.type=r,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(t){return this.sampleSize=t,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(t){return this._count+=t,this._samples++,this._checkSampling(),this}subtractCount(t){return this._count-=t,this._samples++,this._checkSampling(),this}addTime(t){return this._time+=t,this.lastTiming=t,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Ae$1(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Ae$1()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}};var de=class{constructor(t){this.stats={},this.id=t.id,this.stats={},this._initializeStats(t.stats),Object.seal(this)}get(t,r=`count`){return this._getOrCreate({name:t,type:r})}get size(){return Object.keys(this.stats).length}reset(){for(let t of Object.values(this.stats))t.reset();return this}forEach(t){for(let r of Object.values(this.stats))t(r)}getTable(){let t={};return this.forEach(r=>{t[r.name]={time:r.time||0,count:r.count||0,average:r.getAverageTime()||0,hz:r.getHz()||0}}),t}_initializeStats(t=[]){t.forEach(r=>this._getOrCreate(r))}_getOrCreate(t){let{name:r,type:i}=t,s=this.stats[r];return s||(t instanceof ie$1?s=t:s=new ie$1(r,i),this.stats[r]=s),s}};var us$1=`GPU Time and Memory`;var _s$1=[`Adapter`,`GPU`,`GPU Type`,`GPU Backend`,`Frame Rate`,`CPU Time`,`GPU Time`,`GPU Memory`,`Buffer Memory`,`Texture Memory`,`Referenced Buffer Memory`,`Referenced Texture Memory`,`Swap Chain Texture`];var Fr$1=/* @__PURE__ */ new WeakMap;var wr$1=/* @__PURE__ */ new WeakMap;var kt=class{stats=/* @__PURE__ */ new Map;getStats(t){return this.get(t)}get(t){this.stats.has(t)||this.stats.set(t,new de({id:t}));let r=this.stats.get(t);return t===us$1&&gs$1(r,_s$1),r}};var Ye=new kt;function gs$1(e,t){let r=e.stats,i=!1;for(let c of t)r[c]||(e.get(c),i=!0);let s=Object.keys(r).length,o=Fr$1.get(e);if(!i&&o?.orderedStatNames===t&&o.statCount===s)return;let n={},a=wr$1.get(t);a||(a=new Set(t),wr$1.set(t,a));for(let c of t)r[c]&&(n[c]=r[c]);for(let[c,f]of Object.entries(r))a.has(c)||(n[c]=f);for(let c of Object.keys(r))delete r[c];Object.assign(r,n),Fr$1.set(e,{orderedStatNames:t,statCount:s})}var be$1=globalThis;globalThis.document;var Ke$1=globalThis.process||{};globalThis.console;var vr$1=globalThis.navigator||{};function Qe$1(e){if(typeof window<`u`&&window.process?.type===`renderer`||typeof process<`u`&&process.versions?.electron)return!0;let t=typeof navigator<`u`&&navigator.userAgent,r=e||t;return!!(r&&r.indexOf(`Electron`)>=0)}function P(){return!(typeof process==`object`&&String(process)===`[object process]`&&!process?.browser)||Qe$1()}function Xt$1(e){return!e&&!P()?`Node`:Qe$1(e)?`Electron`:(e||vr$1.userAgent||``).indexOf(`Edge`)>-1?`Edge`:globalThis.chrome?`Chrome`:globalThis.safari?`Safari`:globalThis.mozInnerScreenX?`Firefox`:`Unknown`}var Vt=`4.1.2`;function he$1(e,t){if(!e)throw new Error(t||`Assertion failed`)}function $t(e){if(!e)return 0;let t;switch(typeof e){case`number`:t=e;break;case`object`:t=e.logLevel||e.priority||0;break;default:return 0}return he$1(Number.isFinite(t)&&t>=0),t}function Ur(e){let{logLevel:t,message:r}=e;e.logLevel=$t(t);let i=e.args?Array.from(e.args):[];for(;i.length&&i.shift()!==r;);switch(typeof t){case`string`:case`function`:r!==void 0&&i.unshift(r),e.message=t;break;case`object`:Object.assign(e,t)}typeof e.message==`function`&&(e.message=e.message());let s=typeof e.message;return he$1(s===`string`||s===`object`),Object.assign(e,{args:i},e.opts)}var se$1=()=>{};var je=class{constructor({level:t=0}={}){this.userData={},this._onceCache=/* @__PURE__ */ new Set,this._level=t}set level(t){this.setLevel(t)}get level(){return this.getLevel()}setLevel(t){return this._level=t,this}getLevel(){return this._level}warn(t,...r){return this._log(`warn`,0,t,r,{once:!0})}error(t,...r){return this._log(`error`,0,t,r)}log(t,r,...i){return this._log(`log`,t,r,i)}info(t,r,...i){return this._log(`info`,t,r,i)}once(t,r,...i){return this._log(`once`,t,r,i,{once:!0})}_log(t,r,i,s,o={}){let n=Ur({logLevel:r,message:i,args:this._buildArgs(r,i,s),opts:o});return this._createLogFunction(t,n,o)}_buildArgs(t,r,i){return[t,r,...i]}_createLogFunction(t,r,i){if(!this._shouldLog(r.logLevel))return se$1;let s=this._getOnceTag(i.tag??r.tag??r.message);if((i.once||r.once)&&s!==void 0){if(this._onceCache.has(s))return se$1;this._onceCache.add(s)}return this._emit(t,r)}_shouldLog(t){return this.getLevel()>=$t(t)}_getOnceTag(t){if(t!==void 0)try{return typeof t==`string`?t:String(t)}catch{return}}};function As$1(e){try{let t=window[e],r=`__storage_test__`;return t.setItem(r,r),t.removeItem(r),t}catch{return null}}var Ze=class{constructor(t,r,i=`sessionStorage`){this.storage=As$1(i),this.id=t,this.config=r,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(t){if(Object.assign(this.config,t),this.storage){let r=JSON.stringify(this.config);this.storage.setItem(this.id,r)}}_loadConfiguration(){let t={};if(this.storage){let r=this.storage.getItem(this.id);t=r?JSON.parse(r):{}}return Object.assign(this.config,t),this}};function Wr$1(e){let t;return e<10?t=`${e.toFixed(2)}ms`:e<100?t=`${e.toFixed(1)}ms`:e<1e3?t=`${e.toFixed(0)}ms`:t=`${(e/1e3).toFixed(2)}s`,t}function Hr$1(e,t=8){let r=Math.max(t-e.length,0);return`${` `.repeat(r)}${e}`}var qe$1;(function(e){e[e.BLACK=30]=`BLACK`,e[e.RED=31]=`RED`,e[e.GREEN=32]=`GREEN`,e[e.YELLOW=33]=`YELLOW`,e[e.BLUE=34]=`BLUE`,e[e.MAGENTA=35]=`MAGENTA`,e[e.CYAN=36]=`CYAN`,e[e.WHITE=37]=`WHITE`,e[e.BRIGHT_BLACK=90]=`BRIGHT_BLACK`,e[e.BRIGHT_RED=91]=`BRIGHT_RED`,e[e.BRIGHT_GREEN=92]=`BRIGHT_GREEN`,e[e.BRIGHT_YELLOW=93]=`BRIGHT_YELLOW`,e[e.BRIGHT_BLUE=94]=`BRIGHT_BLUE`,e[e.BRIGHT_MAGENTA=95]=`BRIGHT_MAGENTA`,e[e.BRIGHT_CYAN=96]=`BRIGHT_CYAN`,e[e.BRIGHT_WHITE=97]=`BRIGHT_WHITE`})(qe$1||(qe$1={}));var bs$1=10;function kr$1(e){return typeof e!=`string`?e:(e=e.toUpperCase(),qe$1[e]||qe$1.WHITE)}function Xr$1(e,t,r){return!P&&typeof e==`string`&&(t&&(e=`\x1B[${kr$1(t)}m${e}\x1B[39m`),r&&(e=`\x1B[${kr$1(r)+bs$1}m${e}\x1B[49m`)),e}function Vr$1(e,t=[`constructor`]){let r=Object.getPrototypeOf(e),i=Object.getOwnPropertyNames(r),s=e;for(let o of i){let n=s[o];typeof n==`function`&&(t.find(a=>o===a)||(s[o]=n.bind(e)))}}var Je$1=class{getHighResolutionTimer(){let t;if(P()&&be$1.performance)t=be$1?.performance?.now?.();else if(`hrtime`in Ke$1){let r=Ke$1?.hrtime?.();t=r[0]*1e3+r[1]/1e6}else t=Date.now();return t}getMemoryUsageMB(){let r=be$1?.performance?.memory?.usedJSHeapSize;return r==null?null:Math.trunc(r/1024/1024)}};var W=new Je$1;globalThis.Probe=Je$1;globalThis.probe=W;var ue$1={debug:P()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error};var Lt$1={enabled:!0,level:0};var j=class extends je{constructor({id:t}={id:``}){super({level:0}),this.VERSION=Vt,this._startTs=W.getHighResolutionTimer(),this._deltaTs=W.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=t,this.userData={},this._storage=new Ze(`__probe-${this.id}__`,{[this.id]:Lt$1}),this.timeStamp(`${this.id} started`),Vr$1(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((W.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((W.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(t){this.level=t}get priority(){return this.level}getPriority(){return this.level}enable(t=!0){return this._updateConfiguration({enabled:t}),this}setLevel(t){return this._updateConfiguration({level:t}),this}get(t){return this._getConfiguration()[t]}set(t,r){this._updateConfiguration({[t]:r})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(t,r){if(!t)throw new Error(r||`Assertion failed`)}warn(t,...r){return this._log(`warn`,0,t,r,{method:ue$1.warn,once:!0})}error(t,...r){return this._log(`error`,0,t,r,{method:ue$1.error})}deprecated(t,r){return this.warn(`\`${t}\` is deprecated and will be removed in a later version. Use \`${r}\` instead`)}removed(t,r){return this.error(`\`${t}\` has been removed. Use \`${r}\` instead`)}probe(t,r,...i){let s=W.getMemoryUsageMB();if(s!==null){let o=`${s}MB `;typeof r==`function`?r=()=>`${o}${r()}`:typeof r==`string`&&(r=`${o}${r}`)}return this._log(`log`,t,r,i,{method:ue$1.log,time:!0,once:!0})}log(t,r,...i){return this._log(`log`,t,r,i,{method:ue$1.debug})}info(t,r,...i){return this._log(`info`,t,r,i,{method:console.info})}once(t,r,...i){return this._log(`once`,t,r,i,{method:ue$1.debug||ue$1.info,once:!0})}table(t,r,i){return r?this._log(`table`,t,r,i&&[i]||[],{method:console.table||se$1,tag:ms$1(r)}):se$1}time(t,r){return this._log(`time`,t,r,[],{method:console.time?console.time:console.info})}timeEnd(t,r){return this._log(`time`,t,r,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(t,r){return this._log(`time`,t,r,[],{method:console.timeStamp||se$1})}group(t,r,i={collapsed:!1}){let s=(i.collapsed?console.groupCollapsed:console.group)||console.info;return this._log(`group`,t,r,[],{method:s})}groupCollapsed(t,r,i={}){return this.group(t,r,Object.assign({},i,{collapsed:!0}))}groupEnd(t){return this._log(`groupEnd`,t,``,[],{method:console.groupEnd||se$1})}withGroup(t,r,i){this.group(t,r)();try{i()}finally{this.groupEnd(t)()}}trace(){console.trace&&console.trace()}_shouldLog(t){return this.isEnabled()&&super._shouldLog(t)}_emit(t,r){let i=r.method;he$1(i),r.total=this.getTotal(),r.delta=this.getDelta(),this._deltaTs=W.getHighResolutionTimer();let s=Ss$1(this.id,r.message,r);return i.bind(console,s,...r.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Lt$1),this._storage.config[this.id]}_updateConfiguration(t){let r=this._storage.config[this.id]||r$1({},Lt$1);this._storage.setConfiguration({[this.id]:r$1(r$1({},r),t)})}};j.VERSION=Vt;function Ss$1(e,t,r){if(typeof t==`string`){let i=r.time?Hr$1(Wr$1(r.total)):``;t=r.time?`${e}: ${i}  ${t}`:`${e}: ${t}`,t=Xr$1(t,r.color,r.background)}return t}function ms$1(e){for(let t in e)for(let r in e[t])return r||`untitled`;return`empty`}globalThis.probe||(globalThis.probe=W);new j({id:`@probe.gl/log`});var d=new j({id:`luma.gl`});var zt$1={};function H(e=`id`){zt$1[e]=zt$1[e]||1;return`${e}-${zt$1[e]++}`}var Es$1=`cpu-hotspot-profiler`;var $r$1=`GPU Resource Counts`;var Lr$1=`Resource Counts`;var zr$1=`GPU Time and Memory`;var Cs$1=[`Resources`,`Buffers`,`Textures`,`Samplers`,`TextureViews`,`Framebuffers`,`QuerySets`,`Shaders`,`RenderPipelines`,`ComputePipelines`,`PipelineLayouts`,`VertexArrays`,`RenderPasss`,`ComputePasss`,`CommandEncoders`,`CommandBuffers`];var ys$1=[`Resources`,`Buffers`,`Textures`,`Samplers`,`TextureViews`,`Framebuffers`,`QuerySets`,`Shaders`,`RenderPipelines`,`SharedRenderPipelines`,`ComputePipelines`,`PipelineLayouts`,`VertexArrays`,`RenderPasss`,`ComputePasss`,`CommandEncoders`,`CommandBuffers`];var xs$1=Cs$1.flatMap(e=>[`${e} Created`,`${e} Active`]);var Ps$1=ys$1.flatMap(e=>[`${e} Created`,`${e} Active`]);var Yr$1=/* @__PURE__ */ new WeakMap;var Kr$1=/* @__PURE__ */ new WeakMap;var T=class{static defaultProps={id:`undefined`,handle:void 0,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}id;props;userData={};_device;destroyed=!1;allocatedBytes=0;allocatedBytesName=null;_attachedResources=/* @__PURE__ */ new Set;constructor(t,r,i){if(!t)throw new Error(`no device`);this._device=t,this.props=Is$1(r,i);let s=this.props.id!==`undefined`?this.props.id:H(this[Symbol.toStringTag]);this.props.id=s,this.id=s,this.userData=this.props.userData||{},this.addStats()}destroy(){this.destroyed||this.destroyResource()}delete(){return this.destroy(),this}getProps(){return this.props}attachResource(t){this._attachedResources.add(t)}detachResource(t){this._attachedResources.delete(t)}destroyAttachedResource(t){this._attachedResources.delete(t)&&t.destroy()}destroyAttachedResources(){for(let t of this._attachedResources)t.destroy();this._attachedResources=/* @__PURE__ */ new Set}destroyResource(){this.destroyed||(this.destroyAttachedResources(),this.removeStats(),this.destroyed=!0)}removeStats(){let t=Se(this._device),r=t?Z$1():0,i=[this._device.statsManager.getStats($r$1),this._device.statsManager.getStats(Lr$1)],s=jr$1(this._device);for(let n of i)Qr$1(n,s);let o=this.getStatsName();for(let n of i)n.get(`Resources Active`).decrementCount(),n.get(`${o}s Active`).decrementCount();t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(Z$1()-r))}trackAllocatedMemory(t,r=this.getStatsName()){let i=Se(this._device),s=i?Z$1():0,o=this._device.statsManager.getStats(zr$1);this.allocatedBytes>0&&this.allocatedBytesName&&(o.get(`GPU Memory`).subtractCount(this.allocatedBytes),o.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),o.get(`GPU Memory`).addCount(t),o.get(`${r} Memory`).addCount(t),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(Z$1()-s)),this.allocatedBytes=t,this.allocatedBytesName=r}trackReferencedMemory(t,r=this.getStatsName()){this.trackAllocatedMemory(t,`Referenced ${r}`)}trackDeallocatedMemory(t=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}let r=Se(this._device),i=r?Z$1():0,s=this._device.statsManager.getStats(zr$1);s.get(`GPU Memory`).subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName||t} Memory`).subtractCount(this.allocatedBytes),r&&(r.statsBookkeepingCalls=(r.statsBookkeepingCalls||0)+1,r.statsBookkeepingTimeMs=(r.statsBookkeepingTimeMs||0)+(Z$1()-i)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(t=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${t}`)}addStats(){let t=this.getStatsName(),r=Se(this._device),i=r?Z$1():0,s=[this._device.statsManager.getStats($r$1),this._device.statsManager.getStats(Lr$1)],o=jr$1(this._device);for(let n of s)Qr$1(n,o);for(let n of s)n.get(`Resources Created`).incrementCount(),n.get(`Resources Active`).incrementCount(),n.get(`${t}s Created`).incrementCount(),n.get(`${t}s Active`).incrementCount();r&&(r.statsBookkeepingCalls=(r.statsBookkeepingCalls||0)+1,r.statsBookkeepingTimeMs=(r.statsBookkeepingTimeMs||0)+(Z$1()-i)),Ns$1(this._device,t)}getStatsName(){return Bs$1(this)}};function Is$1(e,t){let r=r$1({},t);for(let i in e)e[i]!==void 0&&(r[i]=e[i]);return r}function Qr$1(e,t){let r=e.stats,i=!1;for(let c of t)r[c]||(e.get(c),i=!0);let s=Object.keys(r).length,o=Yr$1.get(e);if(!i&&o?.orderedStatNames===t&&o.statCount===s)return;let n={},a=Kr$1.get(t);a||(a=new Set(t),Kr$1.set(t,a));for(let c of t)r[c]&&(n[c]=r[c]);for(let[c,f]of Object.entries(r))a.has(c)||(n[c]=f);for(let c of Object.keys(r))delete r[c];Object.assign(r,n),Yr$1.set(e,{orderedStatNames:t,statCount:s})}function jr$1(e){return e.type===`webgl`?Ps$1:xs$1}function Se(e){let t=e.userData[Es$1];return t?.enabled?t:null}function Z$1(){return globalThis.performance?.now?.()??Date.now()}function Ns$1(e,t){let r=Se(e);if(!(!r||!r.activeDefaultFramebufferAcquireDepth))switch(r.transientCanvasResourceCreates=(r.transientCanvasResourceCreates||0)+1,t){case`Texture`:r.transientCanvasTextureCreates=(r.transientCanvasTextureCreates||0)+1;break;case`TextureView`:r.transientCanvasTextureViewCreates=(r.transientCanvasTextureViewCreates||0)+1;break;case`Sampler`:r.transientCanvasSamplerCreates=(r.transientCanvasSamplerCreates||0)+1;break;case`Framebuffer`:r.transientCanvasFramebufferCreates=(r.transientCanvasFramebufferCreates||0)+1}}function Bs$1(e){let t=Object.getPrototypeOf(e);for(;t;){let r=Object.getPrototypeOf(t);if(!r||r===T.prototype)return Ms$1(t)||e[Symbol.toStringTag]||e.constructor.name;t=r}return e[Symbol.toStringTag]||e.constructor.name}function Ms$1(e){let t=Object.getOwnPropertyDescriptor(e,Symbol.toStringTag);return typeof t?.get==`function`?t.get.call(e):typeof t?.value==`string`?t.value:null}var y=class e extends T{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return`Buffer`}usage;indexType;updateTimestamp;constructor(t,r){let i=r$1({},r);(r.usage||0)&e.INDEX&&!r.indexType&&(r.data instanceof Uint32Array?i.indexType=`uint32`:r.data instanceof Uint16Array?i.indexType=`uint16`:r.data instanceof Uint8Array&&(i.indexType=`uint8`)),delete i.data,super(t,i,e.defaultProps),this.usage=i.usage||0,this.indexType=i.indexType,this.updateTimestamp=t.incrementTimestamp()}clone(t){return this.device.createBuffer(r$1(r$1({},this.props),t))}static DEBUG_DATA_MAX_LENGTH=32;debugData=/* @__PURE__ */ new ArrayBuffer(0);_setDebugData(t,r,i){let s=null,o;ArrayBuffer.isView(t)?(s=t,o=t.buffer):o=t;let n=Math.min(t?t.byteLength:i,e.DEBUG_DATA_MAX_LENGTH);if(o===null)this.debugData=new ArrayBuffer(n);else{let a=Math.min(s?.byteOffset||0,o.byteLength),c=Math.max(0,o.byteLength-a),f=Math.min(n,c);this.debugData=new Uint8Array(o,a,f).slice().buffer}}static defaultProps=s$1(r$1({},T.defaultProps),{usage:0,byteLength:0,byteOffset:0,data:null,indexType:`uint16`,onMapped:void 0})};var Kt$1=class{getDataTypeInfo(t){let[r,i,s]=Yt$1[t],o=t.includes(`norm`);return{signedType:r,primitiveType:i,byteLength:s,normalized:o,integer:!o&&!t.startsWith(`float`),signed:t.startsWith(`s`)}}getNormalizedDataType(t){let r=t;switch(r){case`uint8`:return`unorm8`;case`sint8`:return`snorm8`;case`uint16`:return`unorm16`;case`sint16`:return`snorm16`;default:return r}}alignTo(t,r){switch(r){case 1:return t;case 2:return t+t%2;default:return t+(4-t%4)%4}}getDataType(t){let r=ArrayBuffer.isView(t)?t.constructor:t;if(r===Uint8ClampedArray)return`uint8`;let i=Object.values(Yt$1).find(s=>r===s[4]);if(!i)throw new Error(r.name);return i[0]}getTypedArrayConstructor(t){let[,,,,r]=Yt$1[t];return r}};var k=new Kt$1;var Yt$1={uint8:[`uint8`,`u32`,1,!1,Uint8Array],sint8:[`sint8`,`i32`,1,!1,Int8Array],unorm8:[`uint8`,`f32`,1,!0,Uint8Array],snorm8:[`sint8`,`f32`,1,!0,Int8Array],uint16:[`uint16`,`u32`,2,!1,Uint16Array],sint16:[`sint16`,`i32`,2,!1,Int16Array],unorm16:[`uint16`,`u32`,2,!0,Uint16Array],snorm16:[`sint16`,`i32`,2,!0,Int16Array],float16:[`float16`,`f16`,2,!1,Uint16Array],float32:[`float32`,`f32`,4,!1,Float32Array],uint32:[`uint32`,`u32`,4,!1,Uint32Array],sint32:[`sint32`,`i32`,4,!1,Int32Array]};var Qt$1=class{getVertexFormatInfo(t){let r;t.endsWith(`-webgl`)&&(t.replace(`-webgl`,``),r=!0);let[i,s]=t.split(`x`),o=i,n=s?parseInt(s):1,a=k.getDataTypeInfo(o),c={type:o,components:n,byteLength:a.byteLength*n,integer:a.integer,signed:a.signed,normalized:a.normalized};return r&&(c.webglOnly=!0),c}makeVertexFormat(t,r,i){let s=i?k.getNormalizedDataType(t):t;switch(s){case`unorm8`:return r===1?`unorm8`:r===3?`unorm8x3-webgl`:`${s}x${r}`;case`snorm8`:return r===1?`snorm8`:r===3?`snorm8x3-webgl`:`${s}x${r}`;case`uint8`:case`sint8`:if(r===1||r===3)throw new Error(`size: ${r}`);return`${s}x${r}`;case`uint16`:return r===1?`uint16`:r===3?`uint16x3-webgl`:`${s}x${r}`;case`sint16`:return r===1?`sint16`:r===3?`sint16x3-webgl`:`${s}x${r}`;case`unorm16`:return r===1?`unorm16`:r===3?`unorm16x3-webgl`:`${s}x${r}`;case`snorm16`:return r===1?`snorm16`:r===3?`snorm16x3-webgl`:`${s}x${r}`;case`float16`:if(r===1||r===3)throw new Error(`size: ${r}`);return`${s}x${r}`;default:return r===1?s:`${s}x${r}`}}getVertexFormatFromAttribute(t,r,i){if(!r||r>4)throw new Error(`size ${r}`);let s=r,o=k.getDataType(t);return this.makeVertexFormat(o,s,i)}getCompatibleVertexFormat(t){let r;switch(t.primitiveType){case`f32`:r=`float32`;break;case`i32`:r=`sint32`;break;case`u32`:r=`uint32`;break;case`f16`:return t.components<=2?`float16x2`:`float16x4`}return t.components===1?r:`${r}x${t.components}`}};var oe=new Qt$1;var x=`texture-compression-bc`;var S=`texture-compression-astc`;var X=`texture-compression-etc2`;var Ds$1=`texture-compression-etc1-webgl`;var Ge$1=`texture-compression-pvrtc-webgl`;var jt$1=`texture-compression-atc-webgl`;var et$1=`float32-renderable-webgl`;var Zt$1=`float16-renderable-webgl`;var Os$1=`rgb9e5ufloat-renderable-webgl`;var qt=`snorm8-renderable-webgl`;var q=`norm16-webgl`;var Jt$1=`norm16-renderable-webgl`;var Gt=`snorm16-renderable-webgl`;var tt$1=`float32-filterable`;var Zr$1=`float16-filterable-webgl`;function er$1(e){let t=Jr$1[e];if(!t)throw new Error(`Unsupported texture format ${e}`);return t}function qr$1(){return Jr$1}var Fs$1={r8unorm:{},rg8unorm:{},"rgb8unorm-webgl":{},rgba8unorm:{},"rgba8unorm-srgb":{},r8snorm:{render:qt},rg8snorm:{render:qt},"rgb8snorm-webgl":{},rgba8snorm:{render:qt},r8uint:{},rg8uint:{},rgba8uint:{},r8sint:{},rg8sint:{},rgba8sint:{},bgra8unorm:{},"bgra8unorm-srgb":{},r16unorm:{f:q,render:Jt$1},rg16unorm:{f:q,render:Jt$1},"rgb16unorm-webgl":{f:q,render:!1},rgba16unorm:{f:q,render:Jt$1},r16snorm:{f:q,render:Gt},rg16snorm:{f:q,render:Gt},"rgb16snorm-webgl":{f:q,render:!1},rgba16snorm:{f:q,render:Gt},r16uint:{},rg16uint:{},rgba16uint:{},r16sint:{},rg16sint:{},rgba16sint:{},r16float:{render:Zt$1,filter:`float16-filterable-webgl`},rg16float:{render:Zt$1,filter:Zr$1},rgba16float:{render:Zt$1,filter:Zr$1},r32uint:{},rg32uint:{},rgba32uint:{},r32sint:{},rg32sint:{},rgba32sint:{},r32float:{render:et$1,filter:tt$1},rg32float:{render:!1,filter:tt$1},"rgb32float-webgl":{render:et$1,filter:tt$1},rgba32float:{render:et$1,filter:tt$1},"rgba4unorm-webgl":{channels:`rgba`,bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:`rgb`,bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:`rgba`,bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:`rgb`,packed:!0,render:Os$1},rg11b10ufloat:{channels:`rgb`,bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:et$1},rgb10a2unorm:{channels:`rgba`,bitsPerChannel:[10,10,10,2],packed:!0,p:1},rgb10a2uint:{channels:`rgba`,bitsPerChannel:[10,10,10,2],packed:!0,p:1},stencil8:{attachment:`stencil`,bitsPerChannel:[8,0,0,0],dataType:`uint8`},depth16unorm:{attachment:`depth`,bitsPerChannel:[16,0,0,0],dataType:`uint16`},depth24plus:{attachment:`depth`,bitsPerChannel:[24,0,0,0],dataType:`uint32`},depth32float:{attachment:`depth`,bitsPerChannel:[32,0,0,0],dataType:`float32`},"depth24plus-stencil8":{attachment:`depth-stencil`,bitsPerChannel:[24,8,0,0],packed:!0},"depth32float-stencil8":{attachment:`depth-stencil`,bitsPerChannel:[32,8,0,0],packed:!0}};var ws$1={"bc1-rgb-unorm-webgl":{f:x},"bc1-rgb-unorm-srgb-webgl":{f:x},"bc1-rgba-unorm":{f:x},"bc1-rgba-unorm-srgb":{f:x},"bc2-rgba-unorm":{f:x},"bc2-rgba-unorm-srgb":{f:x},"bc3-rgba-unorm":{f:x},"bc3-rgba-unorm-srgb":{f:x},"bc4-r-unorm":{f:x},"bc4-r-snorm":{f:x},"bc5-rg-unorm":{f:x},"bc5-rg-snorm":{f:x},"bc6h-rgb-ufloat":{f:x},"bc6h-rgb-float":{f:x},"bc7-rgba-unorm":{f:x},"bc7-rgba-unorm-srgb":{f:x},"etc2-rgb8unorm":{f:X},"etc2-rgb8unorm-srgb":{f:X},"etc2-rgb8a1unorm":{f:X},"etc2-rgb8a1unorm-srgb":{f:X},"etc2-rgba8unorm":{f:X},"etc2-rgba8unorm-srgb":{f:X},"eac-r11unorm":{f:X},"eac-r11snorm":{f:X},"eac-rg11unorm":{f:X},"eac-rg11snorm":{f:X},"astc-4x4-unorm":{f:S},"astc-4x4-unorm-srgb":{f:S},"astc-5x4-unorm":{f:S},"astc-5x4-unorm-srgb":{f:S},"astc-5x5-unorm":{f:S},"astc-5x5-unorm-srgb":{f:S},"astc-6x5-unorm":{f:S},"astc-6x5-unorm-srgb":{f:S},"astc-6x6-unorm":{f:S},"astc-6x6-unorm-srgb":{f:S},"astc-8x5-unorm":{f:S},"astc-8x5-unorm-srgb":{f:S},"astc-8x6-unorm":{f:S},"astc-8x6-unorm-srgb":{f:S},"astc-8x8-unorm":{f:S},"astc-8x8-unorm-srgb":{f:S},"astc-10x5-unorm":{f:S},"astc-10x5-unorm-srgb":{f:S},"astc-10x6-unorm":{f:S},"astc-10x6-unorm-srgb":{f:S},"astc-10x8-unorm":{f:S},"astc-10x8-unorm-srgb":{f:S},"astc-10x10-unorm":{f:S},"astc-10x10-unorm-srgb":{f:S},"astc-12x10-unorm":{f:S},"astc-12x10-unorm-srgb":{f:S},"astc-12x12-unorm":{f:S},"astc-12x12-unorm-srgb":{f:S},"pvrtc-rgb4unorm-webgl":{f:Ge$1},"pvrtc-rgba4unorm-webgl":{f:Ge$1},"pvrtc-rgb2unorm-webgl":{f:Ge$1},"pvrtc-rgba2unorm-webgl":{f:Ge$1},"etc1-rbg-unorm-webgl":{f:Ds$1},"atc-rgb-unorm-webgl":{f:jt$1},"atc-rgba-unorm-webgl":{f:jt$1},"atc-rgbai-unorm-webgl":{f:jt$1}};var Jr$1=r$1(r$1({},Fs$1),ws$1);var vs$1=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/;var Us$1=[`rgb`,`rgba`,`bgra`];var Ws$1=[`depth`,`stencil`];var Hs$1=[`bc1`,`bc2`,`bc3`,`bc4`,`bc5`,`bc6`,`bc7`,`etc1`,`etc2`,`eac`,`atc`,`astc`,`pvrtc`];var tr$1=class{isColor(t){return Us$1.some(r=>t.startsWith(r))}isDepthStencil(t){return Ws$1.some(r=>t.startsWith(r))}isCompressed(t){return Hs$1.some(r=>t.startsWith(r))}getInfo(t){return Gr(t)}getCapabilities(t){return Xs$1(t)}computeMemoryLayout(t){return ks$1(t)}};var I=new tr$1;function ks$1({format:e,width:t,height:r,depth:i,byteAlignment:s}){let{bytesPerPixel:n,bytesPerBlock:a=n,blockWidth:c=1,blockHeight:f=1,compressed:h=!1}=I.getInfo(e),u=h?Math.ceil(t/c):t,R=h?Math.ceil(r/f):r,p=u*a,g=Math.ceil(p/s)*s,A=R,b=g*A*i;return{bytesPerPixel:n,bytesPerRow:g,rowsPerImage:A,depthOrArrayLayers:i,bytesPerImage:g*A,byteLength:b}}function Xs$1(e){let t=er$1(e),r={format:e,create:t.f??!0,render:t.render??!0,filter:t.filter??!0,blend:t.blend??!0,store:t.store??!0},i=Gr(e),s=e.startsWith(`depth`)||e.startsWith(`stencil`),o=i?.signed,n=i?.integer,a=i?.webgl,c=!!i?.compressed;return r.render&&=!s&&!c,r.filter&&=!s&&!o&&!n&&!a,r}function Gr(e){let t=Vs$1(e);if(I.isCompressed(e)){t.channels=`rgb`,t.components=3,t.bytesPerPixel=1,t.srgb=!1,t.compressed=!0,t.bytesPerBlock=Ls$1(e);let i=$s$1(e);i&&(t.blockWidth=i.blockWidth,t.blockHeight=i.blockHeight)}let r=t.packed?null:vs$1.exec(e);if(r){let[,i,s,o,n,a]=r,c=`${o}${s}`,f=k.getDataTypeInfo(c),h=f.byteLength*8,u=i?.length??1,R=[h,u>=2?h:0,u>=3?h:0,u>=4?h:0];t={format:e,attachment:t.attachment,dataType:f.signedType,components:u,channels:i,integer:f.integer,signed:f.signed,normalized:f.normalized,bitsPerChannel:R,bytesPerPixel:f.byteLength*u,packed:t.packed,srgb:t.srgb},a===`-webgl`&&(t.webgl=!0),n===`-srgb`&&(t.srgb=!0)}return e.endsWith(`-webgl`)&&(t.webgl=!0),e.endsWith(`-srgb`)&&(t.srgb=!0),t}function Vs$1(e){let t=er$1(e),r=t.bytesPerPixel||1,i=t.bitsPerChannel||[8,8,8,8];return delete t.bitsPerChannel,delete t.bytesPerPixel,delete t.f,delete t.render,delete t.filter,delete t.blend,delete t.store,s$1(r$1({},t),{format:e,attachment:t.attachment||`color`,channels:t.channels||`r`,components:t.components||t.channels?.length||1,bytesPerPixel:r,bitsPerChannel:i,dataType:t.dataType||`uint8`,srgb:t.srgb??!1,packed:t.packed??!1,webgl:t.webgl??!1,integer:t.integer??!1,signed:t.signed??!1,normalized:t.normalized??!1,compressed:t.compressed??!1})}function $s$1(e){let r=/.*-(\d+)x(\d+)-.*/.exec(e);if(r){let[,i,s]=r;return{blockWidth:Number(i),blockHeight:Number(s)}}return e.startsWith(`bc`)||e.startsWith(`etc1`)||e.startsWith(`etc2`)||e.startsWith(`eac`)||e.startsWith(`atc`)?{blockWidth:4,blockHeight:4}:e.startsWith(`pvrtc-rgb4`)||e.startsWith(`pvrtc-rgba4`)?{blockWidth:4,blockHeight:4}:e.startsWith(`pvrtc-rgb2`)||e.startsWith(`pvrtc-rgba2`)?{blockWidth:8,blockHeight:4}:null}function Ls$1(e){return e.startsWith(`bc1`)||e.startsWith(`bc4`)||e.startsWith(`etc1`)||e.startsWith(`etc2-rgb8`)||e.startsWith(`etc2-rgb8a1`)||e.startsWith(`eac-r11`)||e===`atc-rgb-unorm-webgl`?8:e.startsWith(`bc2`)||e.startsWith(`bc3`)||e.startsWith(`bc5`)||e.startsWith(`bc6h`)||e.startsWith(`bc7`)||e.startsWith(`etc2-rgba8`)||e.startsWith(`eac-rg11`)||e.startsWith(`astc`)||e===`atc-rgba-unorm-webgl`||e===`atc-rgbai-unorm-webgl`?16:e.startsWith(`pvrtc`)?8:16}function rr$1(e){return typeof ImageData<`u`&&e instanceof ImageData||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLVideoElement<`u`&&e instanceof HTMLVideoElement||typeof VideoFrame<`u`&&e instanceof VideoFrame||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas}function ir$1(e){if(typeof ImageData<`u`&&e instanceof ImageData||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas)return{width:e.width,height:e.height};if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement)return{width:e.naturalWidth,height:e.naturalHeight};if(typeof HTMLVideoElement<`u`&&e instanceof HTMLVideoElement)return{width:e.videoWidth,height:e.videoHeight};if(typeof VideoFrame<`u`&&e instanceof VideoFrame)return{width:e.displayWidth,height:e.displayHeight};throw new Error(`Unknown image type`)}var me$1=class{};function zs$1(e,t){return[sr$1(e),...t.map(sr$1).filter(s=>s!==void 0)].filter(s=>s!==void 0)}function sr$1(e){if(e!==void 0){if(e===null||typeof e==`string`||typeof e==`number`||typeof e==`boolean`)return e;if(e instanceof Error)return e.message;if(Array.isArray(e))return e.map(sr$1);if(typeof e==`object`){if(Ys$1(e)){let t=String(e);if(t!==`[object Object]`)return t}return Ks$1(e)?Qs$1(e):e.constructor?.name||`Object`}return String(e)}}function Ys$1(e){return`toString`in e&&typeof e.toString==`function`&&e.toString!==Object.prototype.toString}function Ks$1(e){return`message`in e&&`type`in e}function Qs$1(e){let t=typeof e.type==`string`?e.type:`message`,r=typeof e.message==`string`?e.message:``,i=typeof e.lineNum==`number`?e.lineNum:null,s=typeof e.linePos==`number`?e.linePos:null;return`${t}${i!==null&&s!==null?` @ ${i}:${s}`:i!==null?` @ ${i}`:``}: ${r}`.trim()}var Ee$1=class{features;disabledFeatures;constructor(t=[],r){this.features=new Set(t),this.disabledFeatures=r||{}}*[Symbol.iterator](){yield*this.features}has(t){return!this.disabledFeatures?.[t]&&this.features.has(t)}};var O=class e{static defaultProps={id:null,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!1,createCanvasContext:void 0,webgl:{},onError:(t,r)=>{},onResize:(t,r)=>{let[i,s]=t.getDevicePixelSize();d.log(1,`${t} resized => ${i}x${s}px`)()},onPositionChange:(t,r)=>{let[i,s]=t.getPosition();d.log(1,`${t} repositioned => ${i},${s}`)()},onVisibilityChange:t=>d.log(1,`${t} Visibility changed ${t.isVisible}`)(),onDevicePixelRatioChange:(t,r)=>d.log(1,`${t} DPR changed ${r.oldRatio} => ${t.devicePixelRatio}`)(),debug:Zs$1(),debugGPUTime:!1,debugShaders:d.get(`debug-shaders`)||void 0,debugFramebuffers:!!d.get(`debug-framebuffers`),debugFactories:!!d.get(`debug-factories`),debugWebGL:!!d.get(`debug-webgl`),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,_reuseDevices:!1,_requestMaxLimits:!0,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};get[Symbol.toStringTag](){return`Device`}toString(){return`Device(${this.id})`}id;props;userData={};statsManager=Ye;_factories={};timestamp=0;_reused=!1;_moduleData={};_textureCaps={};_debugGPUTimeQuery=null;constructor(t){this.props=r$1(r$1({},e.defaultProps),t),this.id=this.props.id||H(this[Symbol.toStringTag].toLowerCase())}getVertexFormatInfo(t){return oe.getVertexFormatInfo(t)}isVertexFormatSupported(t){return!0}getTextureFormatInfo(t){return I.getInfo(t)}getTextureFormatCapabilities(t){let r=this._textureCaps[t];if(!r){let i=this._getDeviceTextureFormatCapabilities(t);r=this._getDeviceSpecificTextureFormatCapabilities(i),this._textureCaps[t]=r}return r}getMipLevelCount(t,r,i=1){return 1+Math.floor(Math.log2(Math.max(t,r,i)))}isExternalImage(t){return rr$1(t)}getExternalImageSize(t){return ir$1(t)}isTextureFormatSupported(t){return this.getTextureFormatCapabilities(t).create}isTextureFormatFilterable(t){return this.getTextureFormatCapabilities(t).filter}isTextureFormatRenderable(t){return this.getTextureFormatCapabilities(t).render}isTextureFormatCompressed(t){return I.isCompressed(t)}getSupportedCompressedTextureFormats(){let t=[];for(let r of Object.keys(qr$1()))this.isTextureFormatCompressed(r)&&this.isTextureFormatSupported(r)&&t.push(r);return t}pushDebugGroup(t){this.commandEncoder.pushDebugGroup(t)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(t){this.commandEncoder?.insertDebugMarker(t)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(t,r,...i){if(!this.props.onError(t,r)){let o=zs$1(r,i);return d.error(this.type===`webgl`?`%cWebGL`:`%cWebGPU`,`color: white; background: red; padding: 2px 6px; border-radius: 3px;`,t.message,...o)}return()=>{}}debug(){if(this.props.debug)debugger;else d.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error(`Device has no default CanvasContext. See props.createCanvasContext`);return this.canvasContext}createFence(){throw new Error(`createFence() not implemented`)}beginRenderPass(t){return this.commandEncoder.beginRenderPass(t)}beginComputePass(t){return this.commandEncoder.beginComputePass(t)}generateMipmapsWebGPU(t){throw new Error(`not implemented`)}_createSharedRenderPipelineWebGL(t){throw new Error(`_createSharedRenderPipelineWebGL() not implemented`)}_createBindGroupLayoutWebGPU(t,r){throw new Error(`_createBindGroupLayoutWebGPU() not implemented`)}_createBindGroupWebGPU(t,r,i,s,o){throw new Error(`_createBindGroupWebGPU() not implemented`)}_supportsDebugGPUTime(){return this.features.has(`timestamp-query`)&&!!(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(t=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:`timestamp`,count:t}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){this._debugGPUTimeQuery&&(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery&&(this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id})),this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null)}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(t,r){throw new Error(`not implemented`)}readPixelsToBufferWebGL(t,r){throw new Error(`not implemented`)}setParametersWebGL(t){throw new Error(`not implemented`)}getParametersWebGL(t){throw new Error(`not implemented`)}withParametersWebGL(t,r){throw new Error(`not implemented`)}clearWebGL(t){throw new Error(`not implemented`)}resetWebGL(){throw new Error(`not implemented`)}getModuleData(t){return this._moduleData[t]||={},this._moduleData[t]}static _getCanvasContextProps(t){return t.createCanvasContext===!0?{}:t.createCanvasContext}_getDeviceTextureFormatCapabilities(t){let r=I.getCapabilities(t),i=o=>(typeof o==`string`?this.features.has(o):o)??!0,s=i(r.create);return{format:t,create:s,render:s&&i(r.render),filter:s&&i(r.filter),blend:s&&i(r.blend),store:s&&i(r.store)}}_normalizeBufferProps(t){(t instanceof ArrayBuffer||ArrayBuffer.isView(t))&&(t={data:t});let r=r$1({},t);if((t.usage||0)&y.INDEX&&(t.indexType||(t.data instanceof Uint32Array?r.indexType=`uint32`:t.data instanceof Uint16Array?r.indexType=`uint16`:t.data instanceof Uint8Array&&(r.data=new Uint16Array(t.data),r.indexType=`uint16`)),!r.indexType))throw new Error(`indices buffer content must be of type uint16 or uint32`);return r}};function js$1(e,t){return e!=null?!!e:t!==void 0?t!==`production`:!1}function Zs$1(){return js$1(d.get(`debug`),qs$1())}function qs$1(){let e=globalThis.process;if(e?.env)return e.env.NODE_ENV}var Js$1=`set luma.log.level=1 (or higher) to trace rendering`;var ei$1="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.";var Gs$1=new class e{static defaultProps=s$1(r$1({},O.defaultProps),{type:`best-available`,adapters:void 0,waitForPageLoad:!0});stats=Ye;log=d;VERSION=`9.3.6`;spector;preregisteredAdapters=/* @__PURE__ */ new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw d.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),d.error(`'yarn why @luma.gl/core' can help identify the source of the conflict`)(),/* @__PURE__ */ new Error(`luma.gl - multiple versions detected: see console log`);d.error(`This version of luma.gl has already been initialized`)()}d.log(1,`${this.VERSION} - ${Js$1}`)(),globalThis.luma=this}async createDevice(t={}){let r=r$1(r$1({},e.defaultProps),t),i=this.selectAdapter(r.type,r.adapters);if(!i)throw new Error(ei$1);return r.waitForPageLoad&&await i.pageLoaded,await i.create(r)}async attachDevice(t,r){let i=this._getTypeFromHandle(t,r.adapters),s=i&&this.selectAdapter(i,r.adapters);if(!s)throw new Error(ei$1);return await s?.attach?.(t,r)}registerAdapters(t){for(let r of t)this.preregisteredAdapters.set(r.type,r)}getSupportedAdapters(t=[]){let r=this._getAdapterMap(t);return Array.from(r).map(([,i])=>i).filter(i=>i.isSupported?.()).map(i=>i.type)}getBestAvailableAdapterType(t=[]){let r=[`webgpu`,`webgl`,`null`],i=this._getAdapterMap(t);for(let s of r)if(i.get(s)?.isSupported?.())return s;return null}selectAdapter(t,r=[]){let i=t;t===`best-available`&&(i=this.getBestAvailableAdapterType(r));let s=this._getAdapterMap(r);return i&&s.get(i)||null}enforceWebGL2(t=!0,r=[]){let s=this._getAdapterMap(r).get(`webgl`);s||d.warn(`enforceWebGL2: webgl adapter not found`)(),s?.enforceWebGL2?.(t)}setDefaultDeviceProps(t){Object.assign(e.defaultProps,t)}_getAdapterMap(t=[]){let r=new Map(this.preregisteredAdapters);for(let i of t)r.set(i.type,i);return r}_getTypeFromHandle(t,r=[]){return t instanceof WebGL2RenderingContext?`webgl`:typeof GPUDevice<`u`&&t instanceof GPUDevice||t?.queue?`webgpu`:t===null?`null`:(t instanceof WebGLRenderingContext?d.warn(`WebGL1 is not supported`,t)():d.warn(`Unknown handle type`,t)(),null)}};var Ce=class{get pageLoaded(){return ro$1()}};var eo$1=P()&&typeof document<`u`;var to$1=()=>eo$1&&document.readyState===`complete`;var rt=null;function ro$1(){return rt||(to$1()||typeof window>`u`?rt=Promise.resolve():rt=new Promise(e=>window.addEventListener(`load`,()=>e()))),rt}var it$1=class{props;_resizeObserver;_intersectionObserver;_observeDevicePixelRatioTimeout=null;_observeDevicePixelRatioMediaQuery=null;_handleDevicePixelRatioChange=()=>this._refreshDevicePixelRatio();_trackPositionInterval=null;_started=!1;get started(){return this._started}constructor(t){this.props=t}start(){if(this._started||!this.props.canvas)return;this._started=!0,this._intersectionObserver||=new IntersectionObserver(r=>this.props.onIntersection(r)),this._resizeObserver||=new ResizeObserver(r=>this.props.onResize(r)),this._intersectionObserver.observe(this.props.canvas);let t=this.props.resizeObserverBox;try{this._resizeObserver.observe(this.props.canvas,{box:t})}catch{this._resizeObserver.observe(this.props.canvas,{box:`content-box`})}this._observeDevicePixelRatioTimeout=setTimeout(()=>this._refreshDevicePixelRatio(),0),this.props.trackPosition&&this._trackPosition()}stop(){this._started&&(this._started=!1,this._observeDevicePixelRatioTimeout&&(clearTimeout(this._observeDevicePixelRatioTimeout),this._observeDevicePixelRatioTimeout=null),this._observeDevicePixelRatioMediaQuery&&(this._observeDevicePixelRatioMediaQuery.removeEventListener(`change`,this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=null),this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null),this._resizeObserver?.disconnect(),this._intersectionObserver?.disconnect())}_refreshDevicePixelRatio(){this._started&&(this.props.onDevicePixelRatioChange(),this._observeDevicePixelRatioMediaQuery?.removeEventListener(`change`,this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),this._observeDevicePixelRatioMediaQuery.addEventListener(`change`,this._handleDevicePixelRatioChange,{once:!0}))}_trackPosition(t=100){this._trackPositionInterval||(this._trackPositionInterval=setInterval(()=>{this._started?this.props.onPositionChange():this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null)},t))}};function ti$1(){let e,t;return{promise:new Promise((i,s)=>{e=i,t=s}),resolve:e,reject:t}}function nr$1(e,t){if(!e){let r=new Error(t??`luma.gl assertion failed.`);throw Error.captureStackTrace?.(r,nr$1),r}}function J$1(e,t){return nr$1(e,t),e}var G=class e{static isHTMLCanvas(t){return typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement}static isOffscreenCanvas(t){return typeof OffscreenCanvas<`u`&&t instanceof OffscreenCanvas}static defaultProps={id:void 0,canvas:null,width:800,height:600,useDevicePixels:!0,pixelSizeSource:`exact`,autoResize:!0,container:null,visible:!0,alphaMode:`opaque`,colorSpace:`srgb`,trackPosition:!1};id;props;canvas;htmlCanvas;offscreenCanvas;type;initialized;isInitialized=!1;isVisible=!0;cssWidth;cssHeight;devicePixelRatio;devicePixelWidth;devicePixelHeight;drawingBufferWidth;drawingBufferHeight;_initializedResolvers=ti$1();_canvasObserver;_position=[0,0];destroyed=!1;_needsDrawingBufferResize=!0;toString(){return`${this[Symbol.toStringTag]}(${this.id})`}constructor(t){this.props=r$1(r$1({},e.defaultProps),t),t=this.props,this.initialized=this._initializedResolvers.promise,P()?t.canvas?typeof t.canvas==`string`?this.canvas=so$1(t.canvas):this.canvas=t.canvas:this.canvas=oo$1(t):this.canvas={width:t.width||1,height:t.height||1},e.isHTMLCanvas(this.canvas)?(this.id=t.id||this.canvas.id,this.type=`html-canvas`,this.htmlCanvas=this.canvas):e.isOffscreenCanvas(this.canvas)?(this.id=t.id||`offscreen-canvas`,this.type=`offscreen-canvas`,this.offscreenCanvas=this.canvas):(this.id=t.id||`node-canvas-context`,this.type=`node`),this.cssWidth=this.htmlCanvas?.clientWidth||this.canvas.width,this.cssHeight=this.htmlCanvas?.clientHeight||this.canvas.height,this.devicePixelWidth=this.canvas.width,this.devicePixelHeight=this.canvas.height,this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height,this.devicePixelRatio=globalThis.devicePixelRatio||1,this._position=[0,0],this._canvasObserver=new it$1({canvas:this.htmlCanvas,trackPosition:this.props.trackPosition,resizeObserverBox:this.props.pixelSizeSource===`css-dpr`?`content-box`:`device-pixel-content-box`,onResize:r=>this._handleResize(r),onIntersection:r=>this._handleIntersection(r),onDevicePixelRatioChange:()=>this._observeDevicePixelRatio(),onPositionChange:()=>this.updatePosition()})}destroy(){this.destroyed||(this.destroyed=!0,this._stopObservers(),this.device=null)}setProps(t){return`useDevicePixels`in t&&(this.props.useDevicePixels=t.useDevicePixels||!1,this._updateDrawingBufferSize()),this}getCurrentFramebuffer(t){return this._resizeDrawingBufferIfNeeded(),this._getCurrentFramebuffer(t)}getCSSSize(){return[this.cssWidth,this.cssHeight]}getPosition(){return this._position}getDevicePixelSize(){return[this.devicePixelWidth,this.devicePixelHeight]}getDrawingBufferSize(){return[this.drawingBufferWidth,this.drawingBufferHeight]}getMaxDrawingBufferSize(){let t=this.device.limits.maxTextureDimension2D;return[t,t]}setDrawingBufferSize(t,r){t=Math.floor(t),r=Math.floor(r),(this.drawingBufferWidth!==t||this.drawingBufferHeight!==r)&&(this.drawingBufferWidth=t,this.drawingBufferHeight=r,this._needsDrawingBufferResize=!0)}getDevicePixelRatio(){return typeof window<`u`&&window.devicePixelRatio||1}cssToDevicePixels(t,r=!0){let i=this.cssToDeviceRatio(),[s,o]=this.getDrawingBufferSize();return no$1(t,i,s,o,r)}getPixelSize(){return this.getDevicePixelSize()}getAspect(){let[t,r]=this.getDrawingBufferSize();return t>0&&r>0?t/r:1}cssToDeviceRatio(){try{let[t]=this.getDrawingBufferSize(),[r]=this.getCSSSize();return r?t/r:1}catch{return 1}}resize(t){this.setDrawingBufferSize(t.width,t.height)}_setAutoCreatedCanvasId(t){this.htmlCanvas?.id===`lumagl-auto-created-canvas`&&(this.htmlCanvas.id=t)}_startObservers(){this.destroyed||this._canvasObserver.start()}_stopObservers(){this._canvasObserver.stop()}_handleIntersection(t){if(this.destroyed)return;let r=t.find(s=>s.target===this.canvas);if(!r)return;let i=r.isIntersecting;this.isVisible!==i&&(this.isVisible=i,this.device.props.onVisibilityChange(this))}_handleResize(t){if(this.destroyed)return;let r=t.find(o=>o.target===this.canvas);if(!r)return;let i=J$1(r.contentBoxSize?.[0]);this.cssWidth=i.inlineSize,this.cssHeight=i.blockSize;let s=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromResizeEntry(r)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:s})}_updateDrawingBufferSize(){if(this.props.autoResize)if(typeof this.props.useDevicePixels==`number`){let t=this.props.useDevicePixels;this.setDrawingBufferSize(this.cssWidth*t,this.cssHeight*t)}else this.props.useDevicePixels?this.setDrawingBufferSize(this.devicePixelWidth,this.devicePixelHeight):this.setDrawingBufferSize(this.cssWidth,this.cssHeight);this._initializedResolvers.resolve(),this.isInitialized=!0,this.updatePosition()}_getDevicePixelSizeFromResizeEntry(t){let r=J$1(t.contentBoxSize?.[0]);return this.props.pixelSizeSource===`css-dpr`?this._getDevicePixelSizeFromCSSSize(r.inlineSize,r.blockSize):{devicePixelWidth:t.devicePixelContentBoxSize?.[0]?.inlineSize||r.inlineSize*devicePixelRatio,devicePixelHeight:t.devicePixelContentBoxSize?.[0]?.blockSize||r.blockSize*devicePixelRatio}}_getDevicePixelSizeFromCSSSize(t,r){let i=this.getDevicePixelRatio();return{devicePixelWidth:Math.floor(t*i),devicePixelHeight:Math.floor(r*i)}}_setDevicePixelSize({devicePixelWidth:t,devicePixelHeight:r}){let[i,s]=this.getMaxDrawingBufferSize();this.devicePixelWidth=Math.max(1,Math.min(t,i)),this.devicePixelHeight=Math.max(1,Math.min(r,s))}_resizeDrawingBufferIfNeeded(){this._needsDrawingBufferResize&&(this._needsDrawingBufferResize=!1,(this.drawingBufferWidth!==this.canvas.width||this.drawingBufferHeight!==this.canvas.height)&&(this.canvas.width=this.drawingBufferWidth,this.canvas.height=this.drawingBufferHeight,this._configureDevice()))}_observeDevicePixelRatio(){if(this.destroyed||!this._canvasObserver.started)return;let t=this.devicePixelRatio;if(this.devicePixelRatio=window.devicePixelRatio,this.props.pixelSizeSource===`css-dpr`){let r=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromCSSSize(this.cssWidth,this.cssHeight)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:r})}this.updatePosition(),this.device.props.onDevicePixelRatioChange?.(this,{oldRatio:t})}updatePosition(){if(this.destroyed)return;let t=this.htmlCanvas?.getBoundingClientRect();if(t){let r=[t.left,t.top];if(this._position??=r,r[0]!==this._position[0]||r[1]!==this._position[1]){let s=this._position;this._position=r,this.device.props.onPositionChange?.(this,{oldPosition:s})}}}};function io$1(e){if(typeof e==`string`){let t=document.getElementById(e);if(!t)throw new Error(`${e} is not an HTML element`);return t}return e||document.body}function so$1(e){let t=document.getElementById(e);if(!G.isHTMLCanvas(t))throw new Error(`Object is not a canvas element`);return t}function oo$1(e){let{width:t,height:r}=e,i=document.createElement(`canvas`);i.id=H(`lumagl-auto-created-canvas`),i.width=t||1,i.height=r||1,i.style.width=Number.isFinite(t)?`${t}px`:`100%`,i.style.height=Number.isFinite(r)?`${r}px`:`100%`,e?.visible||(i.style.visibility=`hidden`);let s=io$1(e?.container||null);return s.insertBefore(i,s.firstChild),i}function no$1(e,t,r,i,s){let o=e,n=ri$1(o[0],t,r),a=ii$1(o[1],t,i,s),c=ri$1(o[0]+1,t,r),f=c===r-1?c:c-1;c=ii$1(o[1]+1,t,i,s);let h;return s?(c=c===0?c:c+1,h=a,a=c):h=c===i-1?c:c-1,{x:n,y:a,width:Math.max(f-n+1,1),height:Math.max(h-a+1,1)}}function ri$1(e,t,r){return Math.min(Math.round(e*t),r-1)}function ii$1(e,t,r,i){return i?Math.max(0,r-1-Math.round(e*t)):Math.min(Math.round(e*t),r-1)}var ye$1=class extends G{static defaultProps=G.defaultProps};var xe=class extends G{};var ne=class e extends T{static defaultProps=s$1(r$1({},T.defaultProps),{type:`color-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`,magFilter:`nearest`,minFilter:`nearest`,mipmapFilter:`none`,lodMinClamp:0,lodMaxClamp:32,compare:`less-equal`,maxAnisotropy:1});get[Symbol.toStringTag](){return`Sampler`}constructor(t,r){r=e.normalizeProps(t,r),super(t,r,e.defaultProps)}static normalizeProps(t,r){return r}};var ao$1={"1d":`1d`,"2d":`2d`,"2d-array":`2d`,cube:`2d`,"cube-array":`2d`,"3d":`3d`};var N=class e extends T{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return`Texture`}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(t,r,i){if(r=e.normalizeProps(t,r),super(t,r,e.defaultProps),this.dimension=this.props.dimension,this.baseDimension=ao$1[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension===`cube`&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(t.isExternalImage(r.data)){let s=t.getExternalImageSize(r.data);this.width=s?.width||1,this.height=s?.height||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&d.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=i?.byteAlignment||1,this.updateTimestamp=t.incrementTimestamp()}clone(t){return this.device.createTexture(r$1(r$1({},this.props),t))}setSampler(t){this.sampler=t instanceof ne?t:this.device.createSampler(t)}copyImageData(t){let o=t,{data:r,depth:i}=o,s=u(o,[`data`,`depth`]);this.writeData(r,s$1(r$1({},s),{depthOrArrayLayers:s.depthOrArrayLayers??i}))}computeMemoryLayout(t={}){let{width:i=this.width,height:s=this.height,depthOrArrayLayers:o=this.depth}=this._normalizeTextureReadOptions(t),{format:n,byteAlignment:a}=this;return I.computeMemoryLayout({format:n,width:i,height:s,depth:o,byteAlignment:a})}readBuffer(t,r){throw new Error(`readBuffer not implemented`)}readDataAsync(t){throw new Error(`readBuffer not implemented`)}writeBuffer(t,r){throw new Error(`readBuffer not implemented`)}writeData(t,r){throw new Error(`readBuffer not implemented`)}readDataSyncWebGL(t){throw new Error(`readDataSyncWebGL not available`)}generateMipmapsWebGL(){throw new Error(`generateMipmapsWebGL not available`)}static normalizeProps(t,r){let i=r$1({},r),{width:s,height:o}=i;return typeof s==`number`&&(i.width=Math.max(1,Math.ceil(s))),typeof o==`number`&&(i.height=Math.max(1,Math.ceil(o))),i}_initializeData(t){this.device.isExternalImage(t)?this.copyExternalImage({image:t,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:`all`,colorSpace:`srgb`,premultipliedAlpha:!1,flipY:!1}):t&&this.copyImageData({data:t,mipLevel:0,x:0,y:0,z:0,aspect:`all`})}_normalizeCopyImageDataOptions(t){let n=t,{data:r,depth:i}=n,s=u(n,[`data`,`depth`]),o=this._normalizeTextureWriteOptions(s$1(r$1({},s),{depthOrArrayLayers:s.depthOrArrayLayers??i}));return r$1({data:r,depth:o.depthOrArrayLayers},o)}_normalizeCopyExternalImageOptions(t){let r=e._omitUndefined(t),i=r.mipLevel??0,s=this._getMipLevelSize(i),o=this.device.getExternalImageSize(t.image),n=r$1(r$1(r$1(r$1({},e.defaultCopyExternalImageOptions),s),o),r);return n.width=Math.min(n.width,s.width-n.x),n.height=Math.min(n.height,s.height-n.y),n.depth=Math.min(n.depth,s.depthOrArrayLayers-n.z),n}_normalizeTextureReadOptions(t){let r=e._omitUndefined(t),i=r.mipLevel??0,s=this._getMipLevelSize(i),o=r$1(r$1(r$1({},e.defaultTextureReadOptions),s),r);return o.width=Math.min(o.width,s.width-o.x),o.height=Math.min(o.height,s.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,s.depthOrArrayLayers-o.z),o}_getSupportedColorReadOptions(t){let r=this._normalizeTextureReadOptions(t),i=I.getInfo(this.format);switch(this._validateColorReadAspect(r),this._validateColorReadFormat(i),this.dimension){case`2d`:case`cube`:case`cube-array`:case`2d-array`:case`3d`:return r;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(t){if(t.aspect!==`all`)throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(t){if(t.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(t.attachment){case`color`:return;case`depth`:throw new Error(`${this} color readback does not support depth formats (${this.format})`);case`stencil`:throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case`depth-stencil`:throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(t){let r=e._omitUndefined(t),i=r.mipLevel??0,s=this._getMipLevelSize(i),o=r$1(r$1(r$1({},e.defaultTextureWriteOptions),s),r);o.width=Math.min(o.width,s.width-o.x),o.height=Math.min(o.height,s.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,s.depthOrArrayLayers-o.z);let n=I.computeMemoryLayout({format:this.format,width:o.width,height:o.height,depth:o.depthOrArrayLayers,byteAlignment:this.byteAlignment}),a=n.bytesPerPixel*o.width;if(o.bytesPerRow=r.bytesPerRow??n.bytesPerRow,o.rowsPerImage=r.rowsPerImage??o.height,o.bytesPerRow<a)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be at least ${a} for ${this.format}`);if(o.rowsPerImage<o.height)throw new Error(`rowsPerImage (${o.rowsPerImage}) must be at least ${o.height} for ${this.format}`);let c=this.device.getTextureFormatInfo(this.format).bytesPerPixel;if(c&&o.bytesPerRow%c!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${c}) for ${this.format}`);return o}_getMipLevelSize(t){return{width:Math.max(1,this.width>>t),height:this.baseDimension===`1d`?1:Math.max(1,this.height>>t),depthOrArrayLayers:this.dimension===`3d`?Math.max(1,this.depth>>t):this.depth}}getAllocatedByteLength(){let t=0;for(let r=0;r<this.mipLevels;r++){let{width:i,height:s,depthOrArrayLayers:o}=this._getMipLevelSize(r);t+=I.computeMemoryLayout({format:this.format,width:i,height:s,depth:o,byteAlignment:1}).byteLength}return t*this.samples}static _omitUndefined(t){return Object.fromEntries(Object.entries(t).filter(([,r])=>r!==void 0))}static defaultProps=s$1(r$1({},T.defaultProps),{data:null,dimension:`2d`,format:`rgba8unorm`,usage:e.SAMPLE|e.RENDER|e.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0});static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:`all`};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:`all`,colorSpace:`srgb`,premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:`all`};static defaultTextureWriteOptions={byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:`all`}};var Pe=class e extends T{get[Symbol.toStringTag](){return`TextureView`}constructor(t,r){super(t,r,e.defaultProps)}static defaultProps=s$1(r$1({},T.defaultProps),{format:void 0,dimension:void 0,aspect:`all`,baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0})};function si$1(e,t,r){let i=``,s=t.split(/\r?\n/),o=e.slice().sort((n,a)=>n.lineNum-a.lineNum);switch(r?.showSourceCode||`no`){case`all`:let n=0;for(let a=1;a<=s.length;a++){let c=s[a-1],f=o[n];for(c&&f&&(i+=oi$1(c,a,r));o.length>n&&f.lineNum===a;){let h=o[n++];h&&(i+=ar$1(h,s,h.lineNum,s$1(r$1({},r),{inlineSource:!1})))}}for(;o.length>n;){let a=o[n++];a&&(i+=ar$1(a,[],0,s$1(r$1({},r),{inlineSource:!1})))}return i;case`issues`:case`no`:for(let a of e)i+=ar$1(a,s,a.lineNum,{inlineSource:r?.showSourceCode!==`no`});return i}}function ar$1(e,t,r,i){if(i?.inlineSource)return`
${co$1(t,r)}${e.linePos>0?`${` `.repeat(e.linePos+5)}^^^
`:``}${e.type.toUpperCase()}: ${e.message}

`;let s=e.type===`error`?`red`:`orange`;return i?.html?`<div class='luma-compiler-log-${e.type}' style="color:${s};"><b> ${e.type.toUpperCase()}: ${e.message}</b></div>`:`${e.type.toUpperCase()}: ${e.message}`}function co$1(e,t,r){let i=``;for(let s=t-2;s<=t;s++){let o=e[s-1];o!==void 0&&(i+=oi$1(o,t,r))}return i}function oi$1(e,t,r){let i=r?.html?fo$1(e):e;return`${lo$1(String(t),4)}: ${i}${r?.html?`<br/>`:`
`}`}function lo$1(e,t){let r=``;for(let i=e.length;i<t;++i)r+=` `;return r+e}function fo$1(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}var ae=class e extends T{get[Symbol.toStringTag](){return`Shader`}stage;source;compilationStatus=`pending`;constructor(t,r){r=s$1(r$1({},r),{debugShaders:r.debugShaders||t.props.debugShaders||`errors`}),super(t,r$1({id:ho$1(r)},r),e.defaultProps),this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){let t=this.props.debugShaders;switch(t){case`never`:return;case`errors`:if(this.compilationStatus===`success`)return}let r=await this.getCompilationInfo();t===`warnings`&&r?.length===0||this._displayShaderLog(r,this.id)}_displayShaderLog(t,r){if(typeof document>`u`||!document?.createElement)return;let i=r,s=`${this.stage} shader "${i}"`,o=si$1(t,this.source,{showSourceCode:`all`,html:!0}),n=this.getTranslatedSource(),a=document.createElement(`div`);a.innerHTML=`<h1>Compilation error in ${s}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${o}</pre></code>`,n&&(a.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${n}</pre></code>`),a.style.top=`0`,a.style.left=`0`,a.style.background=`white`,a.style.position=`fixed`,a.style.zIndex=`9999`,a.style.maxWidth=`100vw`,a.style.maxHeight=`100vh`,a.style.overflowY=`auto`,document.body.appendChild(a),a.querySelector(`.luma-compiler-log-error`)?.scrollIntoView(),a.querySelector(`button#close`).onclick=()=>{a.remove()},a.querySelector(`button#copy`).onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps=s$1(r$1({},T.defaultProps),{language:`auto`,stage:void 0,source:``,sourceMap:null,entryPoint:`main`,debugShaders:void 0})};function ho$1(e){return uo$1(e.source)||e.id||H(`unnamed ${e.stage}-shader`)}function uo$1(e,t=`unnamed`){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(e)?.[1]??t}var ce=class e extends T{get[Symbol.toStringTag](){return`Framebuffer`}width;height;constructor(t,r={}){super(t,r,e.defaultProps),this.width=this.props.width,this.height=this.props.height}clone(t){let r=this.colorAttachments.map(s=>s.texture.clone(t)),i=this.depthStencilAttachment&&this.depthStencilAttachment.texture.clone(t);return this.device.createFramebuffer(s$1(r$1(r$1({},this.props),t),{colorAttachments:r,depthStencilAttachment:i}))}resize(t){let r=!t;if(t){let[i,s]=Array.isArray(t)?t:[t.width,t.height];r=r||s!==this.height||i!==this.width,this.width=i,this.height=s}r&&(d.log(2,`Resizing framebuffer ${this.id} to ${this.width}x${this.height}`)(),this.resizeAttachments(this.width,this.height))}autoCreateAttachmentTextures(){if(this.props.colorAttachments.length===0&&!this.props.depthStencilAttachment)throw new Error(`Framebuffer has noattachments`);this.colorAttachments=this.props.colorAttachments.map((r,i)=>{if(typeof r==`string`){let s=this.createColorTexture(r,i);return this.attachResource(s),s.view}return r instanceof N?r.view:r});let t=this.props.depthStencilAttachment;if(t)if(typeof t==`string`){let r=this.createDepthStencilTexture(t);this.attachResource(r),this.depthStencilAttachment=r.view}else t instanceof N?this.depthStencilAttachment=t.view:this.depthStencilAttachment=t}createColorTexture(t,r){return this.device.createTexture({id:`${this.id}-color-attachment-${r}`,usage:N.RENDER_ATTACHMENT,format:t,width:this.width,height:this.height,sampler:{magFilter:`linear`,minFilter:`linear`}})}createDepthStencilTexture(t){return this.device.createTexture({id:`${this.id}-depth-stencil-attachment`,usage:N.RENDER_ATTACHMENT,format:t,width:this.width,height:this.height})}resizeAttachments(t,r){if(this.colorAttachments.forEach((i,s)=>{let o=i.texture.clone({width:t,height:r});this.destroyAttachedResource(i),this.colorAttachments[s]=o.view,this.attachResource(o.view)}),this.depthStencilAttachment){let i=this.depthStencilAttachment.texture.clone({width:t,height:r});this.destroyAttachedResource(this.depthStencilAttachment),this.depthStencilAttachment=i.view,this.attachResource(i)}this.updateAttachments()}static defaultProps=s$1(r$1({},T.defaultProps),{width:1,height:1,colorAttachments:[],depthStencilAttachment:null})};var V=class e extends T{get[Symbol.toStringTag](){return`RenderPipeline`}shaderLayout;bufferLayout;linkStatus=`pending`;hash=``;sharedRenderPipeline=null;get isPending(){return this.linkStatus===`pending`||this.vs.compilationStatus===`pending`||this.fs?.compilationStatus===`pending`}get isErrored(){return this.linkStatus===`error`||this.vs.compilationStatus===`error`||this.fs?.compilationStatus===`error`}constructor(t,r){super(t,r,e.defaultProps),this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps=s$1(r$1({},T.defaultProps),{vs:null,vertexEntryPoint:`vertexMain`,vsConstants:{},fs:null,fragmentEntryPoint:`fragmentMain`,fsConstants:{},shaderLayout:null,bufferLayout:[],topology:`triangle-list`,colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,bindings:void 0,bindGroups:void 0})};var Ie=class extends T{get[Symbol.toStringTag](){return`SharedRenderPipeline`}constructor(t,r){super(t,r,s$1(r$1({},T.defaultProps),{handle:void 0,vs:void 0,fs:void 0,varyings:void 0,bufferMode:void 0}))}};var Ne$1=class e extends T{get[Symbol.toStringTag](){return`ComputePipeline`}hash=``;shaderLayout;constructor(t,r){super(t,r,e.defaultProps),this.shaderLayout=r.shaderLayout}static defaultProps=s$1(r$1({},T.defaultProps),{shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0})};var cr$1=class e{static defaultProps=r$1({},V.defaultProps);static getDefaultPipelineFactory(t){let r=t.getModuleData(`@luma.gl/core`);return r.defaultPipelineFactory||=new e(t),r.defaultPipelineFactory}device;_hashCounter=0;_hashes={};_renderPipelineCache={};_computePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return`PipelineFactory`}toString(){return`PipelineFactory(${this.device.id})`}constructor(t){this.device=t}createRenderPipeline(t){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(t);let r=r$1(r$1({},V.defaultProps),t),i=this._renderPipelineCache,s=this._hashRenderPipeline(r),o=i[s]?.resource;if(o)i[s].useCount++,this.device.props.debugFactories&&d.log(3,`${this}: ${i[s].resource} reused, count=${i[s].useCount}, (id=${t.id})`)();else{let n=this.device.type===`webgl`&&this.device.props._sharePipelines?this.createSharedRenderPipeline(r):void 0;o=this.device.createRenderPipeline(s$1(r$1({},r),{id:r.id?`${r.id}-cached`:H(`unnamed-cached`),_sharedRenderPipeline:n})),o.hash=s,i[s]={resource:o,useCount:1},this.device.props.debugFactories&&d.log(3,`${this}: ${o} created, count=${i[s].useCount}`)()}return o}createComputePipeline(t){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(t);let r=r$1(r$1({},Ne$1.defaultProps),t),i=this._computePipelineCache,s=this._hashComputePipeline(r),o=i[s]?.resource;return o?(i[s].useCount++,this.device.props.debugFactories&&d.log(3,`${this}: ${i[s].resource} reused, count=${i[s].useCount}, (id=${t.id})`)()):(o=this.device.createComputePipeline(s$1(r$1({},r),{id:r.id?`${r.id}-cached`:void 0})),o.hash=s,i[s]={resource:o,useCount:1},this.device.props.debugFactories&&d.log(3,`${this}: ${o} created, count=${i[s].useCount}`)()),o}release(t){if(!this.device.props._cachePipelines){t.destroy();return}let r=this._getCache(t),i=t.hash;r[i].useCount--,r[i].useCount===0?(this._destroyPipeline(t),this.device.props.debugFactories&&d.log(3,`${this}: ${t} released and destroyed`)()):r[i].useCount<0?(d.error(`${this}: ${t} released, useCount < 0, resetting`)(),r[i].useCount=0):this.device.props.debugFactories&&d.log(3,`${this}: ${t} released, count=${r[i].useCount}`)()}createSharedRenderPipeline(t){let r=this._hashSharedRenderPipeline(t),i=this._sharedRenderPipelineCache[r];return i||(i={resource:this.device._createSharedRenderPipelineWebGL(t),useCount:0},this._sharedRenderPipelineCache[r]=i),i.useCount++,i.resource}releaseSharedRenderPipeline(t){if(!t.sharedRenderPipeline)return;let r=this._hashSharedRenderPipeline(t.sharedRenderPipeline.props),i=this._sharedRenderPipelineCache[r];i&&(i.useCount--,i.useCount===0&&(i.resource.destroy(),delete this._sharedRenderPipelineCache[r]))}_destroyPipeline(t){let r=this._getCache(t);return this.device.props._destroyPipelines?(delete r[t.hash],t.destroy(),t instanceof V&&this.releaseSharedRenderPipeline(t),!0):!1}_getCache(t){let r;if(t instanceof Ne$1&&(r=this._computePipelineCache),t instanceof V&&(r=this._renderPipelineCache),!r)throw new Error(`${this}`);if(!r[t.hash])throw new Error(`${this}: ${t} matched incorrect entry`);return r}_hashComputePipeline(t){let{type:r}=this.device;return`${r}/C/${this._getHash(t.shader.source)}SL${this._getHash(JSON.stringify(t.shaderLayout))}`}_hashRenderPipeline(t){let r=t.vs?this._getHash(t.vs.source):0,i=t.fs?this._getHash(t.fs.source):0,s=this._getWebGLVaryingHash(t),o=this._getHash(JSON.stringify(t.shaderLayout)),n=this._getHash(JSON.stringify(t.bufferLayout)),{type:a}=this.device;if(a===`webgl`){let c=this._getHash(JSON.stringify(t.parameters));return`${a}/R/${r}/${i}V${s}T${t.topology}P${c}SL${o}BL${n}`}else{let f=this._getHash(JSON.stringify({vertexEntryPoint:t.vertexEntryPoint,fragmentEntryPoint:t.fragmentEntryPoint})),h=this._getHash(JSON.stringify(t.parameters)),u=this._getWebGPUAttachmentHash(t);return`${a}/R/${r}/${i}V${s}T${t.topology}EP${f}P${h}SL${o}BL${n}A${u}`}}_hashSharedRenderPipeline(t){return`webgl/S/${t.vs?this._getHash(t.vs.source):0}/${t.fs?this._getHash(t.fs.source):0}V${this._getWebGLVaryingHash(t)}`}_getHash(t){return this._hashes[t]===void 0&&(this._hashes[t]=this._hashCounter++),this._hashes[t]}_getWebGLVaryingHash(t){let{varyings:r=[],bufferMode:i=null}=t;return this._getHash(JSON.stringify({varyings:r,bufferMode:i}))}_getWebGPUAttachmentHash(t){let r=t.colorAttachmentFormats??[this.device.preferredColorFormat],i=t.parameters?.depthWriteEnabled?t.depthStencilAttachmentFormat||this.device.preferredDepthFormat:null;return this._getHash(JSON.stringify({colorAttachmentFormats:r,depthStencilAttachmentFormat:i}))}};var lr$1=class e{static defaultProps=r$1({},ae.defaultProps);static getDefaultShaderFactory(t){let r=t.getModuleData(`@luma.gl/core`);return r.defaultShaderFactory||=new e(t),r.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return`ShaderFactory`}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(t){this.device=t}createShader(t){if(!this.device.props._cacheShaders)return this.device.createShader(t);let r=this._hashShader(t),i=this._cache[r];if(i)i.useCount++,this.device.props.debugFactories&&d.log(3,`${this}: Reusing shader ${i.resource.id} count=${i.useCount}`)();else{let s=this.device.createShader(s$1(r$1({},t),{id:t.id?`${t.id}-cached`:void 0}));this._cache[r]=i={resource:s,useCount:1},this.device.props.debugFactories&&d.log(3,`${this}: Created new shader ${s.id}`)()}return i.resource}release(t){if(!this.device.props._cacheShaders){t.destroy();return}let r=this._hashShader(t),i=this._cache[r];if(i)if(i.useCount--,i.useCount===0)this.device.props._destroyShaders&&(delete this._cache[r],i.resource.destroy(),this.device.props.debugFactories&&d.log(3,`${this}: Releasing shader ${t.id}, destroyed`)());else{if(i.useCount<0)throw new Error(`ShaderFactory: Shader ${t.id} released too many times`);this.device.props.debugFactories&&d.log(3,`${this}: Releasing shader ${t.id} count=${i.useCount}`)()}}_hashShader(t){return`${t.stage}:${t.source}`}};function ni$1(e,t,r){let i=e.bindings.find(s=>s.name===t||`${s.name.toLocaleLowerCase()}uniforms`===t.toLocaleLowerCase());return!i&&!r?.ignoreWarnings&&d.warn(`Binding ${t} not set: Not found in shader layout.`)(),i||null}function fr$1(e,t){if(!t)return{};if(_o(t))return Object.fromEntries(Object.entries(t).map(([s,o])=>[Number(s),r$1({},o)]));let r={};for(let[i,s]of Object.entries(t)){let n=ni$1(e,i)?.group??0;r[n]||={},r[n][i]=s}return r}function st(e){let t={};for(let r of Object.values(e))Object.assign(t,r);return t}function _o(e){let t=Object.keys(e);return t.length>0&&t.every(r=>/^\d+$/.test(r))}var Be$1=class e extends T{static defaultClearColor=[0,0,0,1];static defaultClearDepth=1;static defaultClearStencil=0;get[Symbol.toStringTag](){return`RenderPass`}constructor(t,r){r=e.normalizeProps(t,r),super(t,r,e.defaultProps)}static normalizeProps(t,r){return r}static defaultProps=s$1(r$1({},T.defaultProps),{framebuffer:null,parameters:void 0,clearColor:e.defaultClearColor,clearColors:void 0,clearDepth:e.defaultClearDepth,clearStencil:e.defaultClearStencil,depthReadOnly:!1,stencilReadOnly:!1,discard:!1,occlusionQuerySet:void 0,timestampQuerySet:void 0,beginTimestampIndex:void 0,endTimestampIndex:void 0})};var Me$1=class e extends T{get[Symbol.toStringTag](){return`CommandEncoder`}_timeProfilingQuerySet=null;_timeProfilingSlotCount=0;_gpuTimeMs;constructor(t,r){super(t,r,e.defaultProps),this._timeProfilingQuerySet=r.timeProfilingQuerySet??null,this._timeProfilingSlotCount=0,this._gpuTimeMs=void 0}async resolveTimeProfilingQuerySet(){if(this._gpuTimeMs=void 0,!this._timeProfilingQuerySet)return;let t=Math.floor(this._timeProfilingSlotCount/2);if(t<=0)return;let r=t*2,i=await this._timeProfilingQuerySet.readResults({firstQuery:0,queryCount:r}),s=0n;for(let o=0;o<r;o+=2)s+=i[o+1]-i[o];this._gpuTimeMs=Number(s)/1e6}getTimeProfilingSlotCount(){return this._timeProfilingSlotCount}getTimeProfilingQuerySet(){return this._timeProfilingQuerySet}_applyTimeProfilingToPassProps(t){let r=t||{};if(!this._supportsTimestampQueries()||!this._timeProfilingQuerySet||r.timestampQuerySet!==void 0||r.beginTimestampIndex!==void 0||r.endTimestampIndex!==void 0)return r;let i=this._timeProfilingSlotCount;return i+1>=this._timeProfilingQuerySet.props.count?r:(this._timeProfilingSlotCount+=2,s$1(r$1({},r),{timestampQuerySet:this._timeProfilingQuerySet,beginTimestampIndex:i,endTimestampIndex:i+1}))}_supportsTimestampQueries(){return this.device.features.has(`timestamp-query`)}static defaultProps=s$1(r$1({},T.defaultProps),{measureExecutionTime:void 0,timeProfilingQuerySet:void 0})};var De$1=class e extends T{get[Symbol.toStringTag](){return`CommandBuffer`}constructor(t,r){super(t,r,e.defaultProps)}static defaultProps=r$1({},T.defaultProps)};function _e(e){let r=Ro[ot(e)];if(!r)throw new Error(`Unsupported variable shader type: ${e}`);return r}function ai(e){let r=To[ci$1(e)];if(!r)throw new Error(`Unsupported attribute shader type: ${e}`);let[i,s]=r,o=i===`i32`||i===`u32`,n=i!==`u32`;return{primitiveType:i,components:s,byteLength:po$1[i]*s,integer:o,signed:n}}var dr$1=class{getVariableShaderTypeInfo(t){return _e(t)}getAttributeShaderTypeInfo(t){return ai(t)}makeShaderAttributeType(t,r){return go$1(t,r)}resolveAttributeShaderTypeAlias(t){return ci$1(t)}resolveVariableShaderTypeAlias(t){return ot(t)}};function go$1(e,t){return t===1?e:`vec${t}<${e}>`}function ci$1(e){return Ao[e]||e}function ot(e){return bo[e]||e}var hr$1=new dr$1;var po$1={f32:4,f16:2,i32:4,u32:4};var To={f32:[`f32`,1],"vec2<f32>":[`f32`,2],"vec3<f32>":[`f32`,3],"vec4<f32>":[`f32`,4],f16:[`f16`,1],"vec2<f16>":[`f16`,2],"vec3<f16>":[`f16`,3],"vec4<f16>":[`f16`,4],i32:[`i32`,1],"vec2<i32>":[`i32`,2],"vec3<i32>":[`i32`,3],"vec4<i32>":[`i32`,4],u32:[`u32`,1],"vec2<u32>":[`u32`,2],"vec3<u32>":[`u32`,3],"vec4<u32>":[`u32`,4]};var Ro={f32:{type:`f32`,components:1},f16:{type:`f16`,components:1},i32:{type:`i32`,components:1},u32:{type:`u32`,components:1},"vec2<f32>":{type:`f32`,components:2},"vec3<f32>":{type:`f32`,components:3},"vec4<f32>":{type:`f32`,components:4},"vec2<f16>":{type:`f16`,components:2},"vec3<f16>":{type:`f16`,components:3},"vec4<f16>":{type:`f16`,components:4},"vec2<i32>":{type:`i32`,components:2},"vec3<i32>":{type:`i32`,components:3},"vec4<i32>":{type:`i32`,components:4},"vec2<u32>":{type:`u32`,components:2},"vec3<u32>":{type:`u32`,components:3},"vec4<u32>":{type:`u32`,components:4},"mat2x2<f32>":{type:`f32`,components:4},"mat2x3<f32>":{type:`f32`,components:6},"mat2x4<f32>":{type:`f32`,components:8},"mat3x2<f32>":{type:`f32`,components:6},"mat3x3<f32>":{type:`f32`,components:9},"mat3x4<f32>":{type:`f32`,components:12},"mat4x2<f32>":{type:`f32`,components:8},"mat4x3<f32>":{type:`f32`,components:12},"mat4x4<f32>":{type:`f32`,components:16},"mat2x2<f16>":{type:`f16`,components:4},"mat2x3<f16>":{type:`f16`,components:6},"mat2x4<f16>":{type:`f16`,components:8},"mat3x2<f16>":{type:`f16`,components:6},"mat3x3<f16>":{type:`f16`,components:9},"mat3x4<f16>":{type:`f16`,components:12},"mat4x2<f16>":{type:`f16`,components:8},"mat4x3<f16>":{type:`f16`,components:12},"mat4x4<f16>":{type:`f16`,components:16},"mat2x2<i32>":{type:`i32`,components:4},"mat2x3<i32>":{type:`i32`,components:6},"mat2x4<i32>":{type:`i32`,components:8},"mat3x2<i32>":{type:`i32`,components:6},"mat3x3<i32>":{type:`i32`,components:9},"mat3x4<i32>":{type:`i32`,components:12},"mat4x2<i32>":{type:`i32`,components:8},"mat4x3<i32>":{type:`i32`,components:12},"mat4x4<i32>":{type:`i32`,components:16},"mat2x2<u32>":{type:`u32`,components:4},"mat2x3<u32>":{type:`u32`,components:6},"mat2x4<u32>":{type:`u32`,components:8},"mat3x2<u32>":{type:`u32`,components:6},"mat3x3<u32>":{type:`u32`,components:9},"mat3x4<u32>":{type:`u32`,components:12},"mat4x2<u32>":{type:`u32`,components:8},"mat4x3<u32>":{type:`u32`,components:12},"mat4x4<u32>":{type:`u32`,components:16}};var Ao={vec2i:`vec2<i32>`,vec3i:`vec3<i32>`,vec4i:`vec4<i32>`,vec2u:`vec2<u32>`,vec3u:`vec3<u32>`,vec4u:`vec4<u32>`,vec2f:`vec2<f32>`,vec3f:`vec3<f32>`,vec4f:`vec4<f32>`,vec2h:`vec2<f16>`,vec3h:`vec3<f16>`,vec4h:`vec4<f16>`};var bo={vec2i:`vec2<i32>`,vec3i:`vec3<i32>`,vec4i:`vec4<i32>`,vec2u:`vec2<u32>`,vec3u:`vec3<u32>`,vec4u:`vec4<u32>`,vec2f:`vec2<f32>`,vec3f:`vec3<f32>`,vec4f:`vec4<f32>`,vec2h:`vec2<f16>`,vec3h:`vec3<f16>`,vec4h:`vec4<f16>`,mat2x2f:`mat2x2<f32>`,mat2x3f:`mat2x3<f32>`,mat2x4f:`mat2x4<f32>`,mat3x2f:`mat3x2<f32>`,mat3x3f:`mat3x3<f32>`,mat3x4f:`mat3x4<f32>`,mat4x2f:`mat4x2<f32>`,mat4x3f:`mat4x3<f32>`,mat4x4f:`mat4x4<f32>`,mat2x2i:`mat2x2<i32>`,mat2x3i:`mat2x3<i32>`,mat2x4i:`mat2x4<i32>`,mat3x2i:`mat3x2<i32>`,mat3x3i:`mat3x3<i32>`,mat3x4i:`mat3x4<i32>`,mat4x2i:`mat4x2<i32>`,mat4x3i:`mat4x3<i32>`,mat4x4i:`mat4x4<i32>`,mat2x2u:`mat2x2<u32>`,mat2x3u:`mat2x3<u32>`,mat2x4u:`mat2x4<u32>`,mat3x2u:`mat3x2<u32>`,mat3x3u:`mat3x3<u32>`,mat3x4u:`mat3x4<u32>`,mat4x2u:`mat4x2<u32>`,mat4x3u:`mat4x3<u32>`,mat4x4u:`mat4x4<u32>`,mat2x2h:`mat2x2<f16>`,mat2x3h:`mat2x3<f16>`,mat2x4h:`mat2x4<f16>`,mat3x2h:`mat3x2<f16>`,mat3x3h:`mat3x3<f16>`,mat3x4h:`mat3x4<f16>`,mat4x2h:`mat4x2<f16>`,mat4x3h:`mat4x3<f16>`,mat4x4h:`mat4x4<f16>`};function li(e,t){let r={};for(let i of e.attributes){let s=So(e,t,i.name);s&&(r[i.name]=s)}return r}function fi$1(e,t,r=16){let i=li(e,t),s=new Array(r).fill(null);for(let o of Object.values(i))s[o.location]=o;return s}function So(e,t,r){let i=mo$1(e,r),s=Eo(t,r);if(!i)return null;let o=hr$1.getAttributeShaderTypeInfo(i.type),n=oe.getCompatibleVertexFormat(o),a=s?.vertexFormat||n,c=oe.getVertexFormatInfo(a);return{attributeName:s?.attributeName||i.name,bufferName:s?.bufferName||i.name,location:i.location,shaderType:i.type,primitiveType:o.primitiveType,shaderComponents:o.components,vertexFormat:a,bufferDataType:c.type,bufferComponents:c.components,normalized:c.normalized,integer:o.integer,stepMode:s?.stepMode||i.stepMode||`vertex`,byteOffset:s?.byteOffset||0,byteStride:s?.byteStride||0}}function mo$1(e,t){let r=e.attributes.find(i=>i.name===t);return r||d.warn(`shader layout attribute "${t}" not present in shader`),r||null}function Eo(e,t){Co(e);let r=yo(e,t);return r||(r=xo$1(e,t),r)?r:(d.warn(`layout for attribute "${t}" not present in buffer layout`),null)}function Co(e){for(let t of e)(t.attributes&&t.format||!t.attributes&&!t.format)&&d.warn(`BufferLayout ${name} must have either 'attributes' or 'format' field`)}function yo(e,t){for(let r of e)if(r.format&&r.name===t)return{attributeName:r.name,bufferName:t,stepMode:r.stepMode,vertexFormat:r.format,byteOffset:0,byteStride:r.byteStride||0};return null}function xo$1(e,t){for(let r of e){let i=r.byteStride;if(typeof r.byteStride!=`number`)for(let o of r.attributes||[]){let n=oe.getVertexFormatInfo(o.format);i+=n.byteLength}let s=r.attributes?.find(o=>o.attribute===t);if(s)return{attributeName:s.attribute,bufferName:r.name,stepMode:r.stepMode,vertexFormat:s.format,byteOffset:s.byteOffset,byteStride:i}}return null}var Oe=class e extends T{static defaultProps=s$1(r$1({},T.defaultProps),{shaderLayout:void 0,bufferLayout:[]});get[Symbol.toStringTag](){return`VertexArray`}maxVertexAttributes;attributeInfos;indexBuffer=null;attributes;constructor(t,r){super(t,r,e.defaultProps),this.maxVertexAttributes=t.limits.maxVertexAttributes,this.attributes=new Array(this.maxVertexAttributes).fill(null),this.attributeInfos=fi$1(r.shaderLayout,r.bufferLayout,this.maxVertexAttributes)}setConstantWebGL(t,r){this.device.reportError(/* @__PURE__ */ new Error(`constant attributes not supported`),this)()}};var Fe$1=class e extends T{static defaultProps=s$1(r$1({},T.defaultProps),{layout:void 0,buffers:{}});get[Symbol.toStringTag](){return`TransformFeedback`}constructor(t,r){super(t,r,e.defaultProps)}};var we$1=class e extends T{get[Symbol.toStringTag](){return`QuerySet`}constructor(t,r){super(t,r,e.defaultProps)}static defaultProps=s$1(r$1({},T.defaultProps),{type:void 0,count:void 0})};var ve$1=class e extends T{static defaultProps=r$1({},T.defaultProps);get[Symbol.toStringTag](){return`Fence`}constructor(t,r={}){super(t,r,e.defaultProps)}};function $(e,t){switch(t){case 1:return e;case 2:return e+e%2;default:return e+(4-e%4)%4}}function ur$1(e){let[,,,,t]=Po[e];return t}var Po={uint8:[`uint8`,`u32`,1,!1,Uint8Array],sint8:[`sint8`,`i32`,1,!1,Int8Array],unorm8:[`uint8`,`f32`,1,!0,Uint8Array],snorm8:[`sint8`,`f32`,1,!0,Int8Array],uint16:[`uint16`,`u32`,2,!1,Uint16Array],sint16:[`sint16`,`i32`,2,!1,Int16Array],unorm16:[`uint16`,`u32`,2,!0,Uint16Array],snorm16:[`sint16`,`i32`,2,!0,Int16Array],float16:[`float16`,`f16`,2,!1,Uint16Array],float32:[`float32`,`f32`,4,!1,Float32Array],uint32:[`uint32`,`u32`,4,!1,Uint32Array],sint32:[`sint32`,`i32`,4,!1,Int32Array]};function hi$1(e,t={}){let r=r$1({},e),i=t.layout??`std140`,s={},o=0;for(let[n,a]of Object.entries(r))o=_r$1(s,n,a,o,i);return o=$(o,ee(r,i)),{layout:i,byteLength:o*4,uniformTypes:r,fields:s}}function Ue$1(e,t){let r=ot(e),i=_e(r),s=/^mat(\d)x(\d)<.+>$/.exec(r);if(s){let n=Number(s[1]),a=Number(s[2]),c=di$1(a,r,i.type,t),f=No(c.size,c.alignment,t);return{alignment:c.alignment,size:n*f,components:n*a,columns:n,rows:a,columnStride:f,shaderType:r,type:i.type}}let o=/^vec(\d)<.+>$/.exec(r);return o?di$1(Number(o[1]),r,i.type,t):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:r,type:i.type}}function gr$1(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function _r$1(e,t,r,i,s){if(typeof r==`string`){let o=Ue$1(r,s),n=$(i,o.alignment);return e[t]=r$1({offset:n},o),n+o.size}if(Array.isArray(r)){if(Array.isArray(r[0]))throw new Error(`Nested arrays are not supported for ${t}`);let o=r[0],n=r[1],a=_i$1(o,s),c=$(i,ee(r,s));for(let f=0;f<n;f++)_r$1(e,`${t}[${f}]`,o,c+f*a,s);return c+a*n}if(gr$1(r)){let o=ee(r,s),n=$(i,o);for(let[a,c]of Object.entries(r))n=_r$1(e,`${t}.${a}`,c,n,s);return $(n,o)}throw new Error(`Unsupported CompositeShaderType for ${t}`)}function ui$1(e,t){if(typeof e==`string`)return Ue$1(e,t).size;if(Array.isArray(e)){let i=e[0],s=e[1];if(Array.isArray(i))throw new Error(`Nested arrays are not supported`);return _i$1(i,t)*s}let r=0;for(let i of Object.values(e)){let s=i;r=$(r,ee(s,t)),r+=ui$1(s,t)}return $(r,ee(e,t))}function ee(e,t){if(typeof e==`string`)return Ue$1(e,t).alignment;if(Array.isArray(e)){let i=e[0],s=ee(i,t);return gi(t)?Math.max(s,4):s}let r=1;for(let i of Object.values(e)){let s=ee(i,t);r=Math.max(r,s)}return Bo(t)?Math.max(r,4):r}function di$1(e,t,r,i){return{alignment:e===2?2:4,size:e===3?3:e,components:e,columns:1,rows:e,columnStride:e===3?3:e,shaderType:t,type:r}}function _i$1(e,t){return Io(ui$1(e,t),ee(e,t),t)}function Io(e,t,r){return $(e,gi(r)?4:t)}function No(e,t,r){return r===`std140`?4:$(e,t)}function gi(e){return e===`std140`||e===`wgsl-uniform`}function Bo(e){return e===`std140`||e===`wgsl-uniform`}var nt;function pr$1(e){return(!nt||nt.byteLength<e)&&(nt=new ArrayBuffer(e)),nt}function Tr$1(e,t){return new e(pr$1(e.BYTES_PER_ELEMENT*t),0,t)}function Mo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ge$1(e){return Array.isArray(e)?e.length===0||typeof e[0]==`number`:Mo(e)}var at$1=class{layout;constructor(t){this.layout=t}has(t){return!!this.layout.fields[t]}get(t){let r=this.layout.fields[t];return r?{offset:r.offset,size:r.size}:void 0}getFlatUniformValues(t){let r={};for(let[i,s]of Object.entries(t)){let o=this.layout.uniformTypes[i];o?this._flattenCompositeValue(r,i,o,s):this.layout.fields[i]&&(r[i]=s)}return r}getData(t){let r=pr$1(this.layout.byteLength);new Uint8Array(r,0,this.layout.byteLength).fill(0);let i={i32:new Int32Array(r),u32:new Uint32Array(r),f32:new Float32Array(r),f16:new Uint16Array(r)},s=this.getFlatUniformValues(t);for(let[o,n]of Object.entries(s))this._writeLeafValue(i,o,n);return new Uint8Array(r,0,this.layout.byteLength)}_flattenCompositeValue(t,r,i,s){if(s!==void 0){if(typeof i==`string`||this.layout.fields[r]){t[r]=s;return}if(Array.isArray(i)){let o=i[0],n=i[1];if(Array.isArray(o))throw new Error(`Nested arrays are not supported for ${r}`);if(typeof o==`string`&&ge$1(s)){this._flattenPackedArray(t,r,o,n,s);return}if(!Array.isArray(s)){d.warn(`Unsupported uniform array value for ${r}:`,s)();return}for(let a=0;a<Math.min(s.length,n);a++){let c=s[a];c!==void 0&&this._flattenCompositeValue(t,`${r}[${a}]`,o,c)}return}if(gr$1(i)&&Do(s)){for(let[o,n]of Object.entries(s)){if(n===void 0)continue;let a=`${r}.${o}`;this._flattenCompositeValue(t,a,i[o],n)}return}d.warn(`Unsupported uniform value for ${r}:`,s)()}}_flattenPackedArray(t,r,i,s,o){let n=o,c=Ue$1(i,this.layout.layout).components;for(let f=0;f<s;f++){let h=f*c;if(h>=n.length)break;c===1?t[`${r}[${f}]`]=Number(n[h]):t[`${r}[${f}]`]=Oo(o,h,h+c)}}_writeLeafValue(t,r,i){let s=this.layout.fields[r];if(!s){d.warn(`Uniform ${r} not found in layout`)();return}let{type:o,components:n,columns:a,rows:c,offset:f,columnStride:h}=s,u=t[o];if(n===1){u[f]=Number(i);return}let R=i;if(a===1){for(let g=0;g<n;g++)u[f+g]=Number(R[g]??0);return}let p=0;for(let g=0;g<a;g++){let A=f+g*h;for(let b=0;b<c;b++)u[A+b]=Number(R[p++]??0)}}};function Do(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function Oo(e,t,r){return Array.prototype.slice.call(e,t,r)}var Fo=128;function pi(e,t,r=16){if(e===t)return!0;let i=e,s=t;if(!ge$1(i)||!ge$1(s)||i.length!==s.length)return!1;let o=Math.min(r,Fo);if(i.length>o)return!1;for(let n=0;n<i.length;++n)if(s[n]!==i[n])return!1;return!0}function Ti$1(e){return ge$1(e)?e.slice():e}var ct$1=class{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw=`initialized`;constructor(t){if(this.name=t?.name||`unnamed`,t?.name&&t?.shaderLayout){let r=t?.shaderLayout.bindings?.find(s=>s.type===`uniform`&&s.name===t?.name);if(!r)throw new Error(t?.name);let i=r;for(let s of i.uniforms||[])this.bindingLayout[s.name]=s}}setUniforms(t){for(let[r,i]of Object.entries(t))this._setUniform(r,i),this.needsRedraw||this.setNeedsRedraw(`${this.name}.${r}=${i}`)}setNeedsRedraw(t){this.needsRedraw=this.needsRedraw||t}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(t,r){pi(this.uniforms[t],r)||(this.uniforms[t]=Ti$1(r),this.modifiedUniforms[t]=!0,this.modified=!0)}};var wo=1024;var Rr$1=class{device;uniformBlocks=/* @__PURE__ */ new Map;shaderBlockLayouts=/* @__PURE__ */ new Map;shaderBlockWriters=/* @__PURE__ */ new Map;uniformBuffers=/* @__PURE__ */ new Map;constructor(t,r){this.device=t;for(let[i,s]of Object.entries(r)){let o=i,n=hi$1(s.uniformTypes??{},{layout:s.layout??vo$1(t)}),a=new at$1(n);this.shaderBlockLayouts.set(o,n),this.shaderBlockWriters.set(o,a);let c=new ct$1({name:i});c.setUniforms(a.getFlatUniformValues(s.defaultUniforms||{})),this.uniformBlocks.set(o,c)}}destroy(){for(let t of this.uniformBuffers.values())t.destroy()}setUniforms(t){for(let[r,i]of Object.entries(t)){let s=r,n=this.shaderBlockWriters.get(s)?.getFlatUniformValues(i||{});this.uniformBlocks.get(s)?.setUniforms(n||{})}this.updateUniformBuffers()}getUniformBufferByteLength(t){let r=this.shaderBlockLayouts.get(t)?.byteLength||0;return Math.max(r,wo)}getUniformBufferData(t){let r=this.uniformBlocks.get(t)?.getAllUniforms()||{};return this.shaderBlockWriters.get(t)?.getData(r)||/* @__PURE__ */ new Uint8Array(0)}createUniformBuffer(t,r){r&&this.setUniforms(r);let i=this.getUniformBufferByteLength(t),s=this.device.createBuffer({usage:y.UNIFORM|y.COPY_DST,byteLength:i}),o=this.getUniformBufferData(t);return s.write(o),s}getManagedUniformBuffer(t){if(!this.uniformBuffers.get(t)){let r=this.getUniformBufferByteLength(t),i=this.device.createBuffer({usage:y.UNIFORM|y.COPY_DST,byteLength:r});this.uniformBuffers.set(t,i)}return this.uniformBuffers.get(t)}updateUniformBuffers(){let t=!1;for(let r of this.uniformBlocks.keys()){let i=this.updateUniformBuffer(r);t||=i}return t&&d.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(t){let r=this.uniformBlocks.get(t),i=this.uniformBuffers.get(t),s=!1;if(i&&r?.needsRedraw){s||=r.needsRedraw;let o=this.getUniformBufferData(t);i=this.uniformBuffers.get(t),i?.write(o);let n=this.uniformBlocks.get(t)?.getAllUniforms();d.log(4,`Writing to uniform buffer ${String(t)}`,o,n)()}return s}};function vo$1(e){return e.type===`webgpu`?`wgsl-uniform`:`std140`}var te;(function(e){e[e.DEPTH_BUFFER_BIT=256]=`DEPTH_BUFFER_BIT`,e[e.STENCIL_BUFFER_BIT=1024]=`STENCIL_BUFFER_BIT`,e[e.COLOR_BUFFER_BIT=16384]=`COLOR_BUFFER_BIT`,e[e.POINTS=0]=`POINTS`,e[e.LINES=1]=`LINES`,e[e.LINE_LOOP=2]=`LINE_LOOP`,e[e.LINE_STRIP=3]=`LINE_STRIP`,e[e.TRIANGLES=4]=`TRIANGLES`,e[e.TRIANGLE_STRIP=5]=`TRIANGLE_STRIP`,e[e.TRIANGLE_FAN=6]=`TRIANGLE_FAN`,e[e.ZERO=0]=`ZERO`,e[e.ONE=1]=`ONE`,e[e.SRC_COLOR=768]=`SRC_COLOR`,e[e.ONE_MINUS_SRC_COLOR=769]=`ONE_MINUS_SRC_COLOR`,e[e.SRC_ALPHA=770]=`SRC_ALPHA`,e[e.ONE_MINUS_SRC_ALPHA=771]=`ONE_MINUS_SRC_ALPHA`,e[e.DST_ALPHA=772]=`DST_ALPHA`,e[e.ONE_MINUS_DST_ALPHA=773]=`ONE_MINUS_DST_ALPHA`,e[e.DST_COLOR=774]=`DST_COLOR`,e[e.ONE_MINUS_DST_COLOR=775]=`ONE_MINUS_DST_COLOR`,e[e.SRC_ALPHA_SATURATE=776]=`SRC_ALPHA_SATURATE`,e[e.CONSTANT_COLOR=32769]=`CONSTANT_COLOR`,e[e.ONE_MINUS_CONSTANT_COLOR=32770]=`ONE_MINUS_CONSTANT_COLOR`,e[e.CONSTANT_ALPHA=32771]=`CONSTANT_ALPHA`,e[e.ONE_MINUS_CONSTANT_ALPHA=32772]=`ONE_MINUS_CONSTANT_ALPHA`,e[e.FUNC_ADD=32774]=`FUNC_ADD`,e[e.FUNC_SUBTRACT=32778]=`FUNC_SUBTRACT`,e[e.FUNC_REVERSE_SUBTRACT=32779]=`FUNC_REVERSE_SUBTRACT`,e[e.BLEND_EQUATION=32777]=`BLEND_EQUATION`,e[e.BLEND_EQUATION_RGB=32777]=`BLEND_EQUATION_RGB`,e[e.BLEND_EQUATION_ALPHA=34877]=`BLEND_EQUATION_ALPHA`,e[e.BLEND_DST_RGB=32968]=`BLEND_DST_RGB`,e[e.BLEND_SRC_RGB=32969]=`BLEND_SRC_RGB`,e[e.BLEND_DST_ALPHA=32970]=`BLEND_DST_ALPHA`,e[e.BLEND_SRC_ALPHA=32971]=`BLEND_SRC_ALPHA`,e[e.BLEND_COLOR=32773]=`BLEND_COLOR`,e[e.ARRAY_BUFFER_BINDING=34964]=`ARRAY_BUFFER_BINDING`,e[e.ELEMENT_ARRAY_BUFFER_BINDING=34965]=`ELEMENT_ARRAY_BUFFER_BINDING`,e[e.LINE_WIDTH=2849]=`LINE_WIDTH`,e[e.ALIASED_POINT_SIZE_RANGE=33901]=`ALIASED_POINT_SIZE_RANGE`,e[e.ALIASED_LINE_WIDTH_RANGE=33902]=`ALIASED_LINE_WIDTH_RANGE`,e[e.CULL_FACE_MODE=2885]=`CULL_FACE_MODE`,e[e.FRONT_FACE=2886]=`FRONT_FACE`,e[e.DEPTH_RANGE=2928]=`DEPTH_RANGE`,e[e.DEPTH_WRITEMASK=2930]=`DEPTH_WRITEMASK`,e[e.DEPTH_CLEAR_VALUE=2931]=`DEPTH_CLEAR_VALUE`,e[e.DEPTH_FUNC=2932]=`DEPTH_FUNC`,e[e.STENCIL_CLEAR_VALUE=2961]=`STENCIL_CLEAR_VALUE`,e[e.STENCIL_FUNC=2962]=`STENCIL_FUNC`,e[e.STENCIL_FAIL=2964]=`STENCIL_FAIL`,e[e.STENCIL_PASS_DEPTH_FAIL=2965]=`STENCIL_PASS_DEPTH_FAIL`,e[e.STENCIL_PASS_DEPTH_PASS=2966]=`STENCIL_PASS_DEPTH_PASS`,e[e.STENCIL_REF=2967]=`STENCIL_REF`,e[e.STENCIL_VALUE_MASK=2963]=`STENCIL_VALUE_MASK`,e[e.STENCIL_WRITEMASK=2968]=`STENCIL_WRITEMASK`,e[e.STENCIL_BACK_FUNC=34816]=`STENCIL_BACK_FUNC`,e[e.STENCIL_BACK_FAIL=34817]=`STENCIL_BACK_FAIL`,e[e.STENCIL_BACK_PASS_DEPTH_FAIL=34818]=`STENCIL_BACK_PASS_DEPTH_FAIL`,e[e.STENCIL_BACK_PASS_DEPTH_PASS=34819]=`STENCIL_BACK_PASS_DEPTH_PASS`,e[e.STENCIL_BACK_REF=36003]=`STENCIL_BACK_REF`,e[e.STENCIL_BACK_VALUE_MASK=36004]=`STENCIL_BACK_VALUE_MASK`,e[e.STENCIL_BACK_WRITEMASK=36005]=`STENCIL_BACK_WRITEMASK`,e[e.VIEWPORT=2978]=`VIEWPORT`,e[e.SCISSOR_BOX=3088]=`SCISSOR_BOX`,e[e.COLOR_CLEAR_VALUE=3106]=`COLOR_CLEAR_VALUE`,e[e.COLOR_WRITEMASK=3107]=`COLOR_WRITEMASK`,e[e.UNPACK_ALIGNMENT=3317]=`UNPACK_ALIGNMENT`,e[e.PACK_ALIGNMENT=3333]=`PACK_ALIGNMENT`,e[e.MAX_TEXTURE_SIZE=3379]=`MAX_TEXTURE_SIZE`,e[e.MAX_VIEWPORT_DIMS=3386]=`MAX_VIEWPORT_DIMS`,e[e.SUBPIXEL_BITS=3408]=`SUBPIXEL_BITS`,e[e.RED_BITS=3410]=`RED_BITS`,e[e.GREEN_BITS=3411]=`GREEN_BITS`,e[e.BLUE_BITS=3412]=`BLUE_BITS`,e[e.ALPHA_BITS=3413]=`ALPHA_BITS`,e[e.DEPTH_BITS=3414]=`DEPTH_BITS`,e[e.STENCIL_BITS=3415]=`STENCIL_BITS`,e[e.POLYGON_OFFSET_UNITS=10752]=`POLYGON_OFFSET_UNITS`,e[e.POLYGON_OFFSET_FACTOR=32824]=`POLYGON_OFFSET_FACTOR`,e[e.TEXTURE_BINDING_2D=32873]=`TEXTURE_BINDING_2D`,e[e.SAMPLE_BUFFERS=32936]=`SAMPLE_BUFFERS`,e[e.SAMPLES=32937]=`SAMPLES`,e[e.SAMPLE_COVERAGE_VALUE=32938]=`SAMPLE_COVERAGE_VALUE`,e[e.SAMPLE_COVERAGE_INVERT=32939]=`SAMPLE_COVERAGE_INVERT`,e[e.COMPRESSED_TEXTURE_FORMATS=34467]=`COMPRESSED_TEXTURE_FORMATS`,e[e.VENDOR=7936]=`VENDOR`,e[e.RENDERER=7937]=`RENDERER`,e[e.VERSION=7938]=`VERSION`,e[e.IMPLEMENTATION_COLOR_READ_TYPE=35738]=`IMPLEMENTATION_COLOR_READ_TYPE`,e[e.IMPLEMENTATION_COLOR_READ_FORMAT=35739]=`IMPLEMENTATION_COLOR_READ_FORMAT`,e[e.BROWSER_DEFAULT_WEBGL=37444]=`BROWSER_DEFAULT_WEBGL`,e[e.STATIC_DRAW=35044]=`STATIC_DRAW`,e[e.STREAM_DRAW=35040]=`STREAM_DRAW`,e[e.DYNAMIC_DRAW=35048]=`DYNAMIC_DRAW`,e[e.ARRAY_BUFFER=34962]=`ARRAY_BUFFER`,e[e.ELEMENT_ARRAY_BUFFER=34963]=`ELEMENT_ARRAY_BUFFER`,e[e.BUFFER_SIZE=34660]=`BUFFER_SIZE`,e[e.BUFFER_USAGE=34661]=`BUFFER_USAGE`,e[e.CURRENT_VERTEX_ATTRIB=34342]=`CURRENT_VERTEX_ATTRIB`,e[e.VERTEX_ATTRIB_ARRAY_ENABLED=34338]=`VERTEX_ATTRIB_ARRAY_ENABLED`,e[e.VERTEX_ATTRIB_ARRAY_SIZE=34339]=`VERTEX_ATTRIB_ARRAY_SIZE`,e[e.VERTEX_ATTRIB_ARRAY_STRIDE=34340]=`VERTEX_ATTRIB_ARRAY_STRIDE`,e[e.VERTEX_ATTRIB_ARRAY_TYPE=34341]=`VERTEX_ATTRIB_ARRAY_TYPE`,e[e.VERTEX_ATTRIB_ARRAY_NORMALIZED=34922]=`VERTEX_ATTRIB_ARRAY_NORMALIZED`,e[e.VERTEX_ATTRIB_ARRAY_POINTER=34373]=`VERTEX_ATTRIB_ARRAY_POINTER`,e[e.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING=34975]=`VERTEX_ATTRIB_ARRAY_BUFFER_BINDING`,e[e.CULL_FACE=2884]=`CULL_FACE`,e[e.FRONT=1028]=`FRONT`,e[e.BACK=1029]=`BACK`,e[e.FRONT_AND_BACK=1032]=`FRONT_AND_BACK`,e[e.BLEND=3042]=`BLEND`,e[e.DEPTH_TEST=2929]=`DEPTH_TEST`,e[e.DITHER=3024]=`DITHER`,e[e.POLYGON_OFFSET_FILL=32823]=`POLYGON_OFFSET_FILL`,e[e.SAMPLE_ALPHA_TO_COVERAGE=32926]=`SAMPLE_ALPHA_TO_COVERAGE`,e[e.SAMPLE_COVERAGE=32928]=`SAMPLE_COVERAGE`,e[e.SCISSOR_TEST=3089]=`SCISSOR_TEST`,e[e.STENCIL_TEST=2960]=`STENCIL_TEST`,e[e.NO_ERROR=0]=`NO_ERROR`,e[e.INVALID_ENUM=1280]=`INVALID_ENUM`,e[e.INVALID_VALUE=1281]=`INVALID_VALUE`,e[e.INVALID_OPERATION=1282]=`INVALID_OPERATION`,e[e.OUT_OF_MEMORY=1285]=`OUT_OF_MEMORY`,e[e.CONTEXT_LOST_WEBGL=37442]=`CONTEXT_LOST_WEBGL`,e[e.CW=2304]=`CW`,e[e.CCW=2305]=`CCW`,e[e.DONT_CARE=4352]=`DONT_CARE`,e[e.FASTEST=4353]=`FASTEST`,e[e.NICEST=4354]=`NICEST`,e[e.GENERATE_MIPMAP_HINT=33170]=`GENERATE_MIPMAP_HINT`,e[e.BYTE=5120]=`BYTE`,e[e.UNSIGNED_BYTE=5121]=`UNSIGNED_BYTE`,e[e.SHORT=5122]=`SHORT`,e[e.UNSIGNED_SHORT=5123]=`UNSIGNED_SHORT`,e[e.INT=5124]=`INT`,e[e.UNSIGNED_INT=5125]=`UNSIGNED_INT`,e[e.FLOAT=5126]=`FLOAT`,e[e.DOUBLE=5130]=`DOUBLE`,e[e.DEPTH_COMPONENT=6402]=`DEPTH_COMPONENT`,e[e.ALPHA=6406]=`ALPHA`,e[e.RGB=6407]=`RGB`,e[e.RGBA=6408]=`RGBA`,e[e.LUMINANCE=6409]=`LUMINANCE`,e[e.LUMINANCE_ALPHA=6410]=`LUMINANCE_ALPHA`,e[e.UNSIGNED_SHORT_4_4_4_4=32819]=`UNSIGNED_SHORT_4_4_4_4`,e[e.UNSIGNED_SHORT_5_5_5_1=32820]=`UNSIGNED_SHORT_5_5_5_1`,e[e.UNSIGNED_SHORT_5_6_5=33635]=`UNSIGNED_SHORT_5_6_5`,e[e.FRAGMENT_SHADER=35632]=`FRAGMENT_SHADER`,e[e.VERTEX_SHADER=35633]=`VERTEX_SHADER`,e[e.COMPILE_STATUS=35713]=`COMPILE_STATUS`,e[e.DELETE_STATUS=35712]=`DELETE_STATUS`,e[e.LINK_STATUS=35714]=`LINK_STATUS`,e[e.VALIDATE_STATUS=35715]=`VALIDATE_STATUS`,e[e.ATTACHED_SHADERS=35717]=`ATTACHED_SHADERS`,e[e.ACTIVE_ATTRIBUTES=35721]=`ACTIVE_ATTRIBUTES`,e[e.ACTIVE_UNIFORMS=35718]=`ACTIVE_UNIFORMS`,e[e.MAX_VERTEX_ATTRIBS=34921]=`MAX_VERTEX_ATTRIBS`,e[e.MAX_VERTEX_UNIFORM_VECTORS=36347]=`MAX_VERTEX_UNIFORM_VECTORS`,e[e.MAX_VARYING_VECTORS=36348]=`MAX_VARYING_VECTORS`,e[e.MAX_COMBINED_TEXTURE_IMAGE_UNITS=35661]=`MAX_COMBINED_TEXTURE_IMAGE_UNITS`,e[e.MAX_VERTEX_TEXTURE_IMAGE_UNITS=35660]=`MAX_VERTEX_TEXTURE_IMAGE_UNITS`,e[e.MAX_TEXTURE_IMAGE_UNITS=34930]=`MAX_TEXTURE_IMAGE_UNITS`,e[e.MAX_FRAGMENT_UNIFORM_VECTORS=36349]=`MAX_FRAGMENT_UNIFORM_VECTORS`,e[e.SHADER_TYPE=35663]=`SHADER_TYPE`,e[e.SHADING_LANGUAGE_VERSION=35724]=`SHADING_LANGUAGE_VERSION`,e[e.CURRENT_PROGRAM=35725]=`CURRENT_PROGRAM`,e[e.NEVER=512]=`NEVER`,e[e.LESS=513]=`LESS`,e[e.EQUAL=514]=`EQUAL`,e[e.LEQUAL=515]=`LEQUAL`,e[e.GREATER=516]=`GREATER`,e[e.NOTEQUAL=517]=`NOTEQUAL`,e[e.GEQUAL=518]=`GEQUAL`,e[e.ALWAYS=519]=`ALWAYS`,e[e.KEEP=7680]=`KEEP`,e[e.REPLACE=7681]=`REPLACE`,e[e.INCR=7682]=`INCR`,e[e.DECR=7683]=`DECR`,e[e.INVERT=5386]=`INVERT`,e[e.INCR_WRAP=34055]=`INCR_WRAP`,e[e.DECR_WRAP=34056]=`DECR_WRAP`,e[e.NEAREST=9728]=`NEAREST`,e[e.LINEAR=9729]=`LINEAR`,e[e.NEAREST_MIPMAP_NEAREST=9984]=`NEAREST_MIPMAP_NEAREST`,e[e.LINEAR_MIPMAP_NEAREST=9985]=`LINEAR_MIPMAP_NEAREST`,e[e.NEAREST_MIPMAP_LINEAR=9986]=`NEAREST_MIPMAP_LINEAR`,e[e.LINEAR_MIPMAP_LINEAR=9987]=`LINEAR_MIPMAP_LINEAR`,e[e.TEXTURE_MAG_FILTER=10240]=`TEXTURE_MAG_FILTER`,e[e.TEXTURE_MIN_FILTER=10241]=`TEXTURE_MIN_FILTER`,e[e.TEXTURE_WRAP_S=10242]=`TEXTURE_WRAP_S`,e[e.TEXTURE_WRAP_T=10243]=`TEXTURE_WRAP_T`,e[e.TEXTURE_2D=3553]=`TEXTURE_2D`,e[e.TEXTURE=5890]=`TEXTURE`,e[e.TEXTURE_CUBE_MAP=34067]=`TEXTURE_CUBE_MAP`,e[e.TEXTURE_BINDING_CUBE_MAP=34068]=`TEXTURE_BINDING_CUBE_MAP`,e[e.TEXTURE_CUBE_MAP_POSITIVE_X=34069]=`TEXTURE_CUBE_MAP_POSITIVE_X`,e[e.TEXTURE_CUBE_MAP_NEGATIVE_X=34070]=`TEXTURE_CUBE_MAP_NEGATIVE_X`,e[e.TEXTURE_CUBE_MAP_POSITIVE_Y=34071]=`TEXTURE_CUBE_MAP_POSITIVE_Y`,e[e.TEXTURE_CUBE_MAP_NEGATIVE_Y=34072]=`TEXTURE_CUBE_MAP_NEGATIVE_Y`,e[e.TEXTURE_CUBE_MAP_POSITIVE_Z=34073]=`TEXTURE_CUBE_MAP_POSITIVE_Z`,e[e.TEXTURE_CUBE_MAP_NEGATIVE_Z=34074]=`TEXTURE_CUBE_MAP_NEGATIVE_Z`,e[e.MAX_CUBE_MAP_TEXTURE_SIZE=34076]=`MAX_CUBE_MAP_TEXTURE_SIZE`,e[e.TEXTURE0=33984]=`TEXTURE0`,e[e.ACTIVE_TEXTURE=34016]=`ACTIVE_TEXTURE`,e[e.REPEAT=10497]=`REPEAT`,e[e.CLAMP_TO_EDGE=33071]=`CLAMP_TO_EDGE`,e[e.MIRRORED_REPEAT=33648]=`MIRRORED_REPEAT`,e[e.TEXTURE_WIDTH=4096]=`TEXTURE_WIDTH`,e[e.TEXTURE_HEIGHT=4097]=`TEXTURE_HEIGHT`,e[e.FLOAT_VEC2=35664]=`FLOAT_VEC2`,e[e.FLOAT_VEC3=35665]=`FLOAT_VEC3`,e[e.FLOAT_VEC4=35666]=`FLOAT_VEC4`,e[e.INT_VEC2=35667]=`INT_VEC2`,e[e.INT_VEC3=35668]=`INT_VEC3`,e[e.INT_VEC4=35669]=`INT_VEC4`,e[e.BOOL=35670]=`BOOL`,e[e.BOOL_VEC2=35671]=`BOOL_VEC2`,e[e.BOOL_VEC3=35672]=`BOOL_VEC3`,e[e.BOOL_VEC4=35673]=`BOOL_VEC4`,e[e.FLOAT_MAT2=35674]=`FLOAT_MAT2`,e[e.FLOAT_MAT3=35675]=`FLOAT_MAT3`,e[e.FLOAT_MAT4=35676]=`FLOAT_MAT4`,e[e.SAMPLER_2D=35678]=`SAMPLER_2D`,e[e.SAMPLER_CUBE=35680]=`SAMPLER_CUBE`,e[e.LOW_FLOAT=36336]=`LOW_FLOAT`,e[e.MEDIUM_FLOAT=36337]=`MEDIUM_FLOAT`,e[e.HIGH_FLOAT=36338]=`HIGH_FLOAT`,e[e.LOW_INT=36339]=`LOW_INT`,e[e.MEDIUM_INT=36340]=`MEDIUM_INT`,e[e.HIGH_INT=36341]=`HIGH_INT`,e[e.FRAMEBUFFER=36160]=`FRAMEBUFFER`,e[e.RENDERBUFFER=36161]=`RENDERBUFFER`,e[e.RGBA4=32854]=`RGBA4`,e[e.RGB5_A1=32855]=`RGB5_A1`,e[e.RGB565=36194]=`RGB565`,e[e.DEPTH_COMPONENT16=33189]=`DEPTH_COMPONENT16`,e[e.STENCIL_INDEX=6401]=`STENCIL_INDEX`,e[e.STENCIL_INDEX8=36168]=`STENCIL_INDEX8`,e[e.DEPTH_STENCIL=34041]=`DEPTH_STENCIL`,e[e.RENDERBUFFER_WIDTH=36162]=`RENDERBUFFER_WIDTH`,e[e.RENDERBUFFER_HEIGHT=36163]=`RENDERBUFFER_HEIGHT`,e[e.RENDERBUFFER_INTERNAL_FORMAT=36164]=`RENDERBUFFER_INTERNAL_FORMAT`,e[e.RENDERBUFFER_RED_SIZE=36176]=`RENDERBUFFER_RED_SIZE`,e[e.RENDERBUFFER_GREEN_SIZE=36177]=`RENDERBUFFER_GREEN_SIZE`,e[e.RENDERBUFFER_BLUE_SIZE=36178]=`RENDERBUFFER_BLUE_SIZE`,e[e.RENDERBUFFER_ALPHA_SIZE=36179]=`RENDERBUFFER_ALPHA_SIZE`,e[e.RENDERBUFFER_DEPTH_SIZE=36180]=`RENDERBUFFER_DEPTH_SIZE`,e[e.RENDERBUFFER_STENCIL_SIZE=36181]=`RENDERBUFFER_STENCIL_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE=36048]=`FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE`,e[e.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME=36049]=`FRAMEBUFFER_ATTACHMENT_OBJECT_NAME`,e[e.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL=36050]=`FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL`,e[e.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE=36051]=`FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE`,e[e.COLOR_ATTACHMENT0=36064]=`COLOR_ATTACHMENT0`,e[e.DEPTH_ATTACHMENT=36096]=`DEPTH_ATTACHMENT`,e[e.STENCIL_ATTACHMENT=36128]=`STENCIL_ATTACHMENT`,e[e.DEPTH_STENCIL_ATTACHMENT=33306]=`DEPTH_STENCIL_ATTACHMENT`,e[e.NONE=0]=`NONE`,e[e.FRAMEBUFFER_COMPLETE=36053]=`FRAMEBUFFER_COMPLETE`,e[e.FRAMEBUFFER_INCOMPLETE_ATTACHMENT=36054]=`FRAMEBUFFER_INCOMPLETE_ATTACHMENT`,e[e.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT=36055]=`FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT`,e[e.FRAMEBUFFER_INCOMPLETE_DIMENSIONS=36057]=`FRAMEBUFFER_INCOMPLETE_DIMENSIONS`,e[e.FRAMEBUFFER_UNSUPPORTED=36061]=`FRAMEBUFFER_UNSUPPORTED`,e[e.FRAMEBUFFER_BINDING=36006]=`FRAMEBUFFER_BINDING`,e[e.RENDERBUFFER_BINDING=36007]=`RENDERBUFFER_BINDING`,e[e.READ_FRAMEBUFFER=36008]=`READ_FRAMEBUFFER`,e[e.DRAW_FRAMEBUFFER=36009]=`DRAW_FRAMEBUFFER`,e[e.MAX_RENDERBUFFER_SIZE=34024]=`MAX_RENDERBUFFER_SIZE`,e[e.INVALID_FRAMEBUFFER_OPERATION=1286]=`INVALID_FRAMEBUFFER_OPERATION`,e[e.UNPACK_FLIP_Y_WEBGL=37440]=`UNPACK_FLIP_Y_WEBGL`,e[e.UNPACK_PREMULTIPLY_ALPHA_WEBGL=37441]=`UNPACK_PREMULTIPLY_ALPHA_WEBGL`,e[e.UNPACK_COLORSPACE_CONVERSION_WEBGL=37443]=`UNPACK_COLORSPACE_CONVERSION_WEBGL`,e[e.READ_BUFFER=3074]=`READ_BUFFER`,e[e.UNPACK_ROW_LENGTH=3314]=`UNPACK_ROW_LENGTH`,e[e.UNPACK_SKIP_ROWS=3315]=`UNPACK_SKIP_ROWS`,e[e.UNPACK_SKIP_PIXELS=3316]=`UNPACK_SKIP_PIXELS`,e[e.PACK_ROW_LENGTH=3330]=`PACK_ROW_LENGTH`,e[e.PACK_SKIP_ROWS=3331]=`PACK_SKIP_ROWS`,e[e.PACK_SKIP_PIXELS=3332]=`PACK_SKIP_PIXELS`,e[e.TEXTURE_BINDING_3D=32874]=`TEXTURE_BINDING_3D`,e[e.UNPACK_SKIP_IMAGES=32877]=`UNPACK_SKIP_IMAGES`,e[e.UNPACK_IMAGE_HEIGHT=32878]=`UNPACK_IMAGE_HEIGHT`,e[e.MAX_3D_TEXTURE_SIZE=32883]=`MAX_3D_TEXTURE_SIZE`,e[e.MAX_ELEMENTS_VERTICES=33e3]=`MAX_ELEMENTS_VERTICES`,e[e.MAX_ELEMENTS_INDICES=33001]=`MAX_ELEMENTS_INDICES`,e[e.MAX_TEXTURE_LOD_BIAS=34045]=`MAX_TEXTURE_LOD_BIAS`,e[e.MAX_FRAGMENT_UNIFORM_COMPONENTS=35657]=`MAX_FRAGMENT_UNIFORM_COMPONENTS`,e[e.MAX_VERTEX_UNIFORM_COMPONENTS=35658]=`MAX_VERTEX_UNIFORM_COMPONENTS`,e[e.MAX_ARRAY_TEXTURE_LAYERS=35071]=`MAX_ARRAY_TEXTURE_LAYERS`,e[e.MIN_PROGRAM_TEXEL_OFFSET=35076]=`MIN_PROGRAM_TEXEL_OFFSET`,e[e.MAX_PROGRAM_TEXEL_OFFSET=35077]=`MAX_PROGRAM_TEXEL_OFFSET`,e[e.MAX_VARYING_COMPONENTS=35659]=`MAX_VARYING_COMPONENTS`,e[e.FRAGMENT_SHADER_DERIVATIVE_HINT=35723]=`FRAGMENT_SHADER_DERIVATIVE_HINT`,e[e.RASTERIZER_DISCARD=35977]=`RASTERIZER_DISCARD`,e[e.VERTEX_ARRAY_BINDING=34229]=`VERTEX_ARRAY_BINDING`,e[e.MAX_VERTEX_OUTPUT_COMPONENTS=37154]=`MAX_VERTEX_OUTPUT_COMPONENTS`,e[e.MAX_FRAGMENT_INPUT_COMPONENTS=37157]=`MAX_FRAGMENT_INPUT_COMPONENTS`,e[e.MAX_SERVER_WAIT_TIMEOUT=37137]=`MAX_SERVER_WAIT_TIMEOUT`,e[e.MAX_ELEMENT_INDEX=36203]=`MAX_ELEMENT_INDEX`,e[e.RED=6403]=`RED`,e[e.RGB8=32849]=`RGB8`,e[e.RGBA8=32856]=`RGBA8`,e[e.RGB10_A2=32857]=`RGB10_A2`,e[e.TEXTURE_3D=32879]=`TEXTURE_3D`,e[e.TEXTURE_WRAP_R=32882]=`TEXTURE_WRAP_R`,e[e.TEXTURE_MIN_LOD=33082]=`TEXTURE_MIN_LOD`,e[e.TEXTURE_MAX_LOD=33083]=`TEXTURE_MAX_LOD`,e[e.TEXTURE_BASE_LEVEL=33084]=`TEXTURE_BASE_LEVEL`,e[e.TEXTURE_MAX_LEVEL=33085]=`TEXTURE_MAX_LEVEL`,e[e.TEXTURE_COMPARE_MODE=34892]=`TEXTURE_COMPARE_MODE`,e[e.TEXTURE_COMPARE_FUNC=34893]=`TEXTURE_COMPARE_FUNC`,e[e.SRGB=35904]=`SRGB`,e[e.SRGB8=35905]=`SRGB8`,e[e.SRGB8_ALPHA8=35907]=`SRGB8_ALPHA8`,e[e.COMPARE_REF_TO_TEXTURE=34894]=`COMPARE_REF_TO_TEXTURE`,e[e.RGBA32F=34836]=`RGBA32F`,e[e.RGB32F=34837]=`RGB32F`,e[e.RGBA16F=34842]=`RGBA16F`,e[e.RGB16F=34843]=`RGB16F`,e[e.TEXTURE_2D_ARRAY=35866]=`TEXTURE_2D_ARRAY`,e[e.TEXTURE_BINDING_2D_ARRAY=35869]=`TEXTURE_BINDING_2D_ARRAY`,e[e.R11F_G11F_B10F=35898]=`R11F_G11F_B10F`,e[e.RGB9_E5=35901]=`RGB9_E5`,e[e.RGBA32UI=36208]=`RGBA32UI`,e[e.RGB32UI=36209]=`RGB32UI`,e[e.RGBA16UI=36214]=`RGBA16UI`,e[e.RGB16UI=36215]=`RGB16UI`,e[e.RGBA8UI=36220]=`RGBA8UI`,e[e.RGB8UI=36221]=`RGB8UI`,e[e.RGBA32I=36226]=`RGBA32I`,e[e.RGB32I=36227]=`RGB32I`,e[e.RGBA16I=36232]=`RGBA16I`,e[e.RGB16I=36233]=`RGB16I`,e[e.RGBA8I=36238]=`RGBA8I`,e[e.RGB8I=36239]=`RGB8I`,e[e.RED_INTEGER=36244]=`RED_INTEGER`,e[e.RGB_INTEGER=36248]=`RGB_INTEGER`,e[e.RGBA_INTEGER=36249]=`RGBA_INTEGER`,e[e.R8=33321]=`R8`,e[e.RG8=33323]=`RG8`,e[e.R16F=33325]=`R16F`,e[e.R32F=33326]=`R32F`,e[e.RG16F=33327]=`RG16F`,e[e.RG32F=33328]=`RG32F`,e[e.R8I=33329]=`R8I`,e[e.R8UI=33330]=`R8UI`,e[e.R16I=33331]=`R16I`,e[e.R16UI=33332]=`R16UI`,e[e.R32I=33333]=`R32I`,e[e.R32UI=33334]=`R32UI`,e[e.RG8I=33335]=`RG8I`,e[e.RG8UI=33336]=`RG8UI`,e[e.RG16I=33337]=`RG16I`,e[e.RG16UI=33338]=`RG16UI`,e[e.RG32I=33339]=`RG32I`,e[e.RG32UI=33340]=`RG32UI`,e[e.R8_SNORM=36756]=`R8_SNORM`,e[e.RG8_SNORM=36757]=`RG8_SNORM`,e[e.RGB8_SNORM=36758]=`RGB8_SNORM`,e[e.RGBA8_SNORM=36759]=`RGBA8_SNORM`,e[e.RGB10_A2UI=36975]=`RGB10_A2UI`,e[e.TEXTURE_IMMUTABLE_FORMAT=37167]=`TEXTURE_IMMUTABLE_FORMAT`,e[e.TEXTURE_IMMUTABLE_LEVELS=33503]=`TEXTURE_IMMUTABLE_LEVELS`,e[e.UNSIGNED_INT_2_10_10_10_REV=33640]=`UNSIGNED_INT_2_10_10_10_REV`,e[e.UNSIGNED_INT_10F_11F_11F_REV=35899]=`UNSIGNED_INT_10F_11F_11F_REV`,e[e.UNSIGNED_INT_5_9_9_9_REV=35902]=`UNSIGNED_INT_5_9_9_9_REV`,e[e.FLOAT_32_UNSIGNED_INT_24_8_REV=36269]=`FLOAT_32_UNSIGNED_INT_24_8_REV`,e[e.UNSIGNED_INT_24_8=34042]=`UNSIGNED_INT_24_8`,e[e.HALF_FLOAT=5131]=`HALF_FLOAT`,e[e.RG=33319]=`RG`,e[e.RG_INTEGER=33320]=`RG_INTEGER`,e[e.INT_2_10_10_10_REV=36255]=`INT_2_10_10_10_REV`,e[e.CURRENT_QUERY=34917]=`CURRENT_QUERY`,e[e.QUERY_RESULT=34918]=`QUERY_RESULT`,e[e.QUERY_RESULT_AVAILABLE=34919]=`QUERY_RESULT_AVAILABLE`,e[e.ANY_SAMPLES_PASSED=35887]=`ANY_SAMPLES_PASSED`,e[e.ANY_SAMPLES_PASSED_CONSERVATIVE=36202]=`ANY_SAMPLES_PASSED_CONSERVATIVE`,e[e.MAX_DRAW_BUFFERS=34852]=`MAX_DRAW_BUFFERS`,e[e.DRAW_BUFFER0=34853]=`DRAW_BUFFER0`,e[e.DRAW_BUFFER1=34854]=`DRAW_BUFFER1`,e[e.DRAW_BUFFER2=34855]=`DRAW_BUFFER2`,e[e.DRAW_BUFFER3=34856]=`DRAW_BUFFER3`,e[e.DRAW_BUFFER4=34857]=`DRAW_BUFFER4`,e[e.DRAW_BUFFER5=34858]=`DRAW_BUFFER5`,e[e.DRAW_BUFFER6=34859]=`DRAW_BUFFER6`,e[e.DRAW_BUFFER7=34860]=`DRAW_BUFFER7`,e[e.DRAW_BUFFER8=34861]=`DRAW_BUFFER8`,e[e.DRAW_BUFFER9=34862]=`DRAW_BUFFER9`,e[e.DRAW_BUFFER10=34863]=`DRAW_BUFFER10`,e[e.DRAW_BUFFER11=34864]=`DRAW_BUFFER11`,e[e.DRAW_BUFFER12=34865]=`DRAW_BUFFER12`,e[e.DRAW_BUFFER13=34866]=`DRAW_BUFFER13`,e[e.DRAW_BUFFER14=34867]=`DRAW_BUFFER14`,e[e.DRAW_BUFFER15=34868]=`DRAW_BUFFER15`,e[e.MAX_COLOR_ATTACHMENTS=36063]=`MAX_COLOR_ATTACHMENTS`,e[e.COLOR_ATTACHMENT1=36065]=`COLOR_ATTACHMENT1`,e[e.COLOR_ATTACHMENT2=36066]=`COLOR_ATTACHMENT2`,e[e.COLOR_ATTACHMENT3=36067]=`COLOR_ATTACHMENT3`,e[e.COLOR_ATTACHMENT4=36068]=`COLOR_ATTACHMENT4`,e[e.COLOR_ATTACHMENT5=36069]=`COLOR_ATTACHMENT5`,e[e.COLOR_ATTACHMENT6=36070]=`COLOR_ATTACHMENT6`,e[e.COLOR_ATTACHMENT7=36071]=`COLOR_ATTACHMENT7`,e[e.COLOR_ATTACHMENT8=36072]=`COLOR_ATTACHMENT8`,e[e.COLOR_ATTACHMENT9=36073]=`COLOR_ATTACHMENT9`,e[e.COLOR_ATTACHMENT10=36074]=`COLOR_ATTACHMENT10`,e[e.COLOR_ATTACHMENT11=36075]=`COLOR_ATTACHMENT11`,e[e.COLOR_ATTACHMENT12=36076]=`COLOR_ATTACHMENT12`,e[e.COLOR_ATTACHMENT13=36077]=`COLOR_ATTACHMENT13`,e[e.COLOR_ATTACHMENT14=36078]=`COLOR_ATTACHMENT14`,e[e.COLOR_ATTACHMENT15=36079]=`COLOR_ATTACHMENT15`,e[e.SAMPLER_3D=35679]=`SAMPLER_3D`,e[e.SAMPLER_2D_SHADOW=35682]=`SAMPLER_2D_SHADOW`,e[e.SAMPLER_2D_ARRAY=36289]=`SAMPLER_2D_ARRAY`,e[e.SAMPLER_2D_ARRAY_SHADOW=36292]=`SAMPLER_2D_ARRAY_SHADOW`,e[e.SAMPLER_CUBE_SHADOW=36293]=`SAMPLER_CUBE_SHADOW`,e[e.INT_SAMPLER_2D=36298]=`INT_SAMPLER_2D`,e[e.INT_SAMPLER_3D=36299]=`INT_SAMPLER_3D`,e[e.INT_SAMPLER_CUBE=36300]=`INT_SAMPLER_CUBE`,e[e.INT_SAMPLER_2D_ARRAY=36303]=`INT_SAMPLER_2D_ARRAY`,e[e.UNSIGNED_INT_SAMPLER_2D=36306]=`UNSIGNED_INT_SAMPLER_2D`,e[e.UNSIGNED_INT_SAMPLER_3D=36307]=`UNSIGNED_INT_SAMPLER_3D`,e[e.UNSIGNED_INT_SAMPLER_CUBE=36308]=`UNSIGNED_INT_SAMPLER_CUBE`,e[e.UNSIGNED_INT_SAMPLER_2D_ARRAY=36311]=`UNSIGNED_INT_SAMPLER_2D_ARRAY`,e[e.MAX_SAMPLES=36183]=`MAX_SAMPLES`,e[e.SAMPLER_BINDING=35097]=`SAMPLER_BINDING`,e[e.PIXEL_PACK_BUFFER=35051]=`PIXEL_PACK_BUFFER`,e[e.PIXEL_UNPACK_BUFFER=35052]=`PIXEL_UNPACK_BUFFER`,e[e.PIXEL_PACK_BUFFER_BINDING=35053]=`PIXEL_PACK_BUFFER_BINDING`,e[e.PIXEL_UNPACK_BUFFER_BINDING=35055]=`PIXEL_UNPACK_BUFFER_BINDING`,e[e.COPY_READ_BUFFER=36662]=`COPY_READ_BUFFER`,e[e.COPY_WRITE_BUFFER=36663]=`COPY_WRITE_BUFFER`,e[e.COPY_READ_BUFFER_BINDING=36662]=`COPY_READ_BUFFER_BINDING`,e[e.COPY_WRITE_BUFFER_BINDING=36663]=`COPY_WRITE_BUFFER_BINDING`,e[e.FLOAT_MAT2x3=35685]=`FLOAT_MAT2x3`,e[e.FLOAT_MAT2x4=35686]=`FLOAT_MAT2x4`,e[e.FLOAT_MAT3x2=35687]=`FLOAT_MAT3x2`,e[e.FLOAT_MAT3x4=35688]=`FLOAT_MAT3x4`,e[e.FLOAT_MAT4x2=35689]=`FLOAT_MAT4x2`,e[e.FLOAT_MAT4x3=35690]=`FLOAT_MAT4x3`,e[e.UNSIGNED_INT_VEC2=36294]=`UNSIGNED_INT_VEC2`,e[e.UNSIGNED_INT_VEC3=36295]=`UNSIGNED_INT_VEC3`,e[e.UNSIGNED_INT_VEC4=36296]=`UNSIGNED_INT_VEC4`,e[e.UNSIGNED_NORMALIZED=35863]=`UNSIGNED_NORMALIZED`,e[e.SIGNED_NORMALIZED=36764]=`SIGNED_NORMALIZED`,e[e.VERTEX_ATTRIB_ARRAY_INTEGER=35069]=`VERTEX_ATTRIB_ARRAY_INTEGER`,e[e.VERTEX_ATTRIB_ARRAY_DIVISOR=35070]=`VERTEX_ATTRIB_ARRAY_DIVISOR`,e[e.TRANSFORM_FEEDBACK_BUFFER_MODE=35967]=`TRANSFORM_FEEDBACK_BUFFER_MODE`,e[e.MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS=35968]=`MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS`,e[e.TRANSFORM_FEEDBACK_VARYINGS=35971]=`TRANSFORM_FEEDBACK_VARYINGS`,e[e.TRANSFORM_FEEDBACK_BUFFER_START=35972]=`TRANSFORM_FEEDBACK_BUFFER_START`,e[e.TRANSFORM_FEEDBACK_BUFFER_SIZE=35973]=`TRANSFORM_FEEDBACK_BUFFER_SIZE`,e[e.TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN=35976]=`TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN`,e[e.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS=35978]=`MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS`,e[e.MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS=35979]=`MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS`,e[e.INTERLEAVED_ATTRIBS=35980]=`INTERLEAVED_ATTRIBS`,e[e.SEPARATE_ATTRIBS=35981]=`SEPARATE_ATTRIBS`,e[e.TRANSFORM_FEEDBACK_BUFFER=35982]=`TRANSFORM_FEEDBACK_BUFFER`,e[e.TRANSFORM_FEEDBACK_BUFFER_BINDING=35983]=`TRANSFORM_FEEDBACK_BUFFER_BINDING`,e[e.TRANSFORM_FEEDBACK=36386]=`TRANSFORM_FEEDBACK`,e[e.TRANSFORM_FEEDBACK_PAUSED=36387]=`TRANSFORM_FEEDBACK_PAUSED`,e[e.TRANSFORM_FEEDBACK_ACTIVE=36388]=`TRANSFORM_FEEDBACK_ACTIVE`,e[e.TRANSFORM_FEEDBACK_BINDING=36389]=`TRANSFORM_FEEDBACK_BINDING`,e[e.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING=33296]=`FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING`,e[e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE=33297]=`FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE`,e[e.FRAMEBUFFER_ATTACHMENT_RED_SIZE=33298]=`FRAMEBUFFER_ATTACHMENT_RED_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE=33299]=`FRAMEBUFFER_ATTACHMENT_GREEN_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE=33300]=`FRAMEBUFFER_ATTACHMENT_BLUE_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE=33301]=`FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE=33302]=`FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE`,e[e.FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE=33303]=`FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE`,e[e.FRAMEBUFFER_DEFAULT=33304]=`FRAMEBUFFER_DEFAULT`,e[e.DEPTH24_STENCIL8=35056]=`DEPTH24_STENCIL8`,e[e.DRAW_FRAMEBUFFER_BINDING=36006]=`DRAW_FRAMEBUFFER_BINDING`,e[e.READ_FRAMEBUFFER_BINDING=36010]=`READ_FRAMEBUFFER_BINDING`,e[e.RENDERBUFFER_SAMPLES=36011]=`RENDERBUFFER_SAMPLES`,e[e.FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER=36052]=`FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER`,e[e.FRAMEBUFFER_INCOMPLETE_MULTISAMPLE=36182]=`FRAMEBUFFER_INCOMPLETE_MULTISAMPLE`,e[e.UNIFORM_BUFFER=35345]=`UNIFORM_BUFFER`,e[e.UNIFORM_BUFFER_BINDING=35368]=`UNIFORM_BUFFER_BINDING`,e[e.UNIFORM_BUFFER_START=35369]=`UNIFORM_BUFFER_START`,e[e.UNIFORM_BUFFER_SIZE=35370]=`UNIFORM_BUFFER_SIZE`,e[e.MAX_VERTEX_UNIFORM_BLOCKS=35371]=`MAX_VERTEX_UNIFORM_BLOCKS`,e[e.MAX_FRAGMENT_UNIFORM_BLOCKS=35373]=`MAX_FRAGMENT_UNIFORM_BLOCKS`,e[e.MAX_COMBINED_UNIFORM_BLOCKS=35374]=`MAX_COMBINED_UNIFORM_BLOCKS`,e[e.MAX_UNIFORM_BUFFER_BINDINGS=35375]=`MAX_UNIFORM_BUFFER_BINDINGS`,e[e.MAX_UNIFORM_BLOCK_SIZE=35376]=`MAX_UNIFORM_BLOCK_SIZE`,e[e.MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS=35377]=`MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS`,e[e.MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS=35379]=`MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS`,e[e.UNIFORM_BUFFER_OFFSET_ALIGNMENT=35380]=`UNIFORM_BUFFER_OFFSET_ALIGNMENT`,e[e.ACTIVE_UNIFORM_BLOCKS=35382]=`ACTIVE_UNIFORM_BLOCKS`,e[e.UNIFORM_TYPE=35383]=`UNIFORM_TYPE`,e[e.UNIFORM_SIZE=35384]=`UNIFORM_SIZE`,e[e.UNIFORM_BLOCK_INDEX=35386]=`UNIFORM_BLOCK_INDEX`,e[e.UNIFORM_OFFSET=35387]=`UNIFORM_OFFSET`,e[e.UNIFORM_ARRAY_STRIDE=35388]=`UNIFORM_ARRAY_STRIDE`,e[e.UNIFORM_MATRIX_STRIDE=35389]=`UNIFORM_MATRIX_STRIDE`,e[e.UNIFORM_IS_ROW_MAJOR=35390]=`UNIFORM_IS_ROW_MAJOR`,e[e.UNIFORM_BLOCK_BINDING=35391]=`UNIFORM_BLOCK_BINDING`,e[e.UNIFORM_BLOCK_DATA_SIZE=35392]=`UNIFORM_BLOCK_DATA_SIZE`,e[e.UNIFORM_BLOCK_ACTIVE_UNIFORMS=35394]=`UNIFORM_BLOCK_ACTIVE_UNIFORMS`,e[e.UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES=35395]=`UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES`,e[e.UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER=35396]=`UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER`,e[e.UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER=35398]=`UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER`,e[e.OBJECT_TYPE=37138]=`OBJECT_TYPE`,e[e.SYNC_CONDITION=37139]=`SYNC_CONDITION`,e[e.SYNC_STATUS=37140]=`SYNC_STATUS`,e[e.SYNC_FLAGS=37141]=`SYNC_FLAGS`,e[e.SYNC_FENCE=37142]=`SYNC_FENCE`,e[e.SYNC_GPU_COMMANDS_COMPLETE=37143]=`SYNC_GPU_COMMANDS_COMPLETE`,e[e.UNSIGNALED=37144]=`UNSIGNALED`,e[e.SIGNALED=37145]=`SIGNALED`,e[e.ALREADY_SIGNALED=37146]=`ALREADY_SIGNALED`,e[e.TIMEOUT_EXPIRED=37147]=`TIMEOUT_EXPIRED`,e[e.CONDITION_SATISFIED=37148]=`CONDITION_SATISFIED`,e[e.WAIT_FAILED=37149]=`WAIT_FAILED`,e[e.SYNC_FLUSH_COMMANDS_BIT=1]=`SYNC_FLUSH_COMMANDS_BIT`,e[e.COLOR=6144]=`COLOR`,e[e.DEPTH=6145]=`DEPTH`,e[e.STENCIL=6146]=`STENCIL`,e[e.MIN=32775]=`MIN`,e[e.MAX=32776]=`MAX`,e[e.DEPTH_COMPONENT24=33190]=`DEPTH_COMPONENT24`,e[e.STREAM_READ=35041]=`STREAM_READ`,e[e.STREAM_COPY=35042]=`STREAM_COPY`,e[e.STATIC_READ=35045]=`STATIC_READ`,e[e.STATIC_COPY=35046]=`STATIC_COPY`,e[e.DYNAMIC_READ=35049]=`DYNAMIC_READ`,e[e.DYNAMIC_COPY=35050]=`DYNAMIC_COPY`,e[e.DEPTH_COMPONENT32F=36012]=`DEPTH_COMPONENT32F`,e[e.DEPTH32F_STENCIL8=36013]=`DEPTH32F_STENCIL8`,e[e.INVALID_INDEX=4294967295]=`INVALID_INDEX`,e[e.TIMEOUT_IGNORED=-1]=`TIMEOUT_IGNORED`,e[e.MAX_CLIENT_WAIT_TIMEOUT_WEBGL=37447]=`MAX_CLIENT_WAIT_TIMEOUT_WEBGL`,e[e.UNMASKED_VENDOR_WEBGL=37445]=`UNMASKED_VENDOR_WEBGL`,e[e.UNMASKED_RENDERER_WEBGL=37446]=`UNMASKED_RENDERER_WEBGL`,e[e.MAX_TEXTURE_MAX_ANISOTROPY_EXT=34047]=`MAX_TEXTURE_MAX_ANISOTROPY_EXT`,e[e.TEXTURE_MAX_ANISOTROPY_EXT=34046]=`TEXTURE_MAX_ANISOTROPY_EXT`,e[e.R16_EXT=33322]=`R16_EXT`,e[e.RG16_EXT=33324]=`RG16_EXT`,e[e.RGB16_EXT=32852]=`RGB16_EXT`,e[e.RGBA16_EXT=32859]=`RGBA16_EXT`,e[e.R16_SNORM_EXT=36760]=`R16_SNORM_EXT`,e[e.RG16_SNORM_EXT=36761]=`RG16_SNORM_EXT`,e[e.RGB16_SNORM_EXT=36762]=`RGB16_SNORM_EXT`,e[e.RGBA16_SNORM_EXT=36763]=`RGBA16_SNORM_EXT`,e[e.COMPRESSED_RGB_S3TC_DXT1_EXT=33776]=`COMPRESSED_RGB_S3TC_DXT1_EXT`,e[e.COMPRESSED_RGBA_S3TC_DXT1_EXT=33777]=`COMPRESSED_RGBA_S3TC_DXT1_EXT`,e[e.COMPRESSED_RGBA_S3TC_DXT3_EXT=33778]=`COMPRESSED_RGBA_S3TC_DXT3_EXT`,e[e.COMPRESSED_RGBA_S3TC_DXT5_EXT=33779]=`COMPRESSED_RGBA_S3TC_DXT5_EXT`,e[e.COMPRESSED_SRGB_S3TC_DXT1_EXT=35916]=`COMPRESSED_SRGB_S3TC_DXT1_EXT`,e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT=35917]=`COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT`,e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT=35918]=`COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT`,e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT=35919]=`COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT`,e[e.COMPRESSED_RED_RGTC1_EXT=36283]=`COMPRESSED_RED_RGTC1_EXT`,e[e.COMPRESSED_SIGNED_RED_RGTC1_EXT=36284]=`COMPRESSED_SIGNED_RED_RGTC1_EXT`,e[e.COMPRESSED_RED_GREEN_RGTC2_EXT=36285]=`COMPRESSED_RED_GREEN_RGTC2_EXT`,e[e.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT=36286]=`COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT`,e[e.COMPRESSED_RGBA_BPTC_UNORM_EXT=36492]=`COMPRESSED_RGBA_BPTC_UNORM_EXT`,e[e.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT=36493]=`COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT`,e[e.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT=36494]=`COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT`,e[e.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT=36495]=`COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT`,e[e.COMPRESSED_R11_EAC=37488]=`COMPRESSED_R11_EAC`,e[e.COMPRESSED_SIGNED_R11_EAC=37489]=`COMPRESSED_SIGNED_R11_EAC`,e[e.COMPRESSED_RG11_EAC=37490]=`COMPRESSED_RG11_EAC`,e[e.COMPRESSED_SIGNED_RG11_EAC=37491]=`COMPRESSED_SIGNED_RG11_EAC`,e[e.COMPRESSED_RGB8_ETC2=37492]=`COMPRESSED_RGB8_ETC2`,e[e.COMPRESSED_RGBA8_ETC2_EAC=37493]=`COMPRESSED_RGBA8_ETC2_EAC`,e[e.COMPRESSED_SRGB8_ETC2=37494]=`COMPRESSED_SRGB8_ETC2`,e[e.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=37495]=`COMPRESSED_SRGB8_ALPHA8_ETC2_EAC`,e[e.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2=37496]=`COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2`,e[e.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2=37497]=`COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2`,e[e.COMPRESSED_RGB_PVRTC_4BPPV1_IMG=35840]=`COMPRESSED_RGB_PVRTC_4BPPV1_IMG`,e[e.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG=35842]=`COMPRESSED_RGBA_PVRTC_4BPPV1_IMG`,e[e.COMPRESSED_RGB_PVRTC_2BPPV1_IMG=35841]=`COMPRESSED_RGB_PVRTC_2BPPV1_IMG`,e[e.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG=35843]=`COMPRESSED_RGBA_PVRTC_2BPPV1_IMG`,e[e.COMPRESSED_RGB_ETC1_WEBGL=36196]=`COMPRESSED_RGB_ETC1_WEBGL`,e[e.COMPRESSED_RGB_ATC_WEBGL=35986]=`COMPRESSED_RGB_ATC_WEBGL`,e[e.COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL=35986]=`COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL`,e[e.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL=34798]=`COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL`,e[e.COMPRESSED_RGBA_ASTC_4x4_KHR=37808]=`COMPRESSED_RGBA_ASTC_4x4_KHR`,e[e.COMPRESSED_RGBA_ASTC_5x4_KHR=37809]=`COMPRESSED_RGBA_ASTC_5x4_KHR`,e[e.COMPRESSED_RGBA_ASTC_5x5_KHR=37810]=`COMPRESSED_RGBA_ASTC_5x5_KHR`,e[e.COMPRESSED_RGBA_ASTC_6x5_KHR=37811]=`COMPRESSED_RGBA_ASTC_6x5_KHR`,e[e.COMPRESSED_RGBA_ASTC_6x6_KHR=37812]=`COMPRESSED_RGBA_ASTC_6x6_KHR`,e[e.COMPRESSED_RGBA_ASTC_8x5_KHR=37813]=`COMPRESSED_RGBA_ASTC_8x5_KHR`,e[e.COMPRESSED_RGBA_ASTC_8x6_KHR=37814]=`COMPRESSED_RGBA_ASTC_8x6_KHR`,e[e.COMPRESSED_RGBA_ASTC_8x8_KHR=37815]=`COMPRESSED_RGBA_ASTC_8x8_KHR`,e[e.COMPRESSED_RGBA_ASTC_10x5_KHR=37816]=`COMPRESSED_RGBA_ASTC_10x5_KHR`,e[e.COMPRESSED_RGBA_ASTC_10x6_KHR=37817]=`COMPRESSED_RGBA_ASTC_10x6_KHR`,e[e.COMPRESSED_RGBA_ASTC_10x8_KHR=37818]=`COMPRESSED_RGBA_ASTC_10x8_KHR`,e[e.COMPRESSED_RGBA_ASTC_10x10_KHR=37819]=`COMPRESSED_RGBA_ASTC_10x10_KHR`,e[e.COMPRESSED_RGBA_ASTC_12x10_KHR=37820]=`COMPRESSED_RGBA_ASTC_12x10_KHR`,e[e.COMPRESSED_RGBA_ASTC_12x12_KHR=37821]=`COMPRESSED_RGBA_ASTC_12x12_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR=37840]=`COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR=37841]=`COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR=37842]=`COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR=37843]=`COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR=37844]=`COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR=37845]=`COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR=37846]=`COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR=37847]=`COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR=37848]=`COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR=37849]=`COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR=37850]=`COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR=37851]=`COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR=37852]=`COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR`,e[e.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR=37853]=`COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR`,e[e.QUERY_COUNTER_BITS_EXT=34916]=`QUERY_COUNTER_BITS_EXT`,e[e.CURRENT_QUERY_EXT=34917]=`CURRENT_QUERY_EXT`,e[e.QUERY_RESULT_EXT=34918]=`QUERY_RESULT_EXT`,e[e.QUERY_RESULT_AVAILABLE_EXT=34919]=`QUERY_RESULT_AVAILABLE_EXT`,e[e.TIME_ELAPSED_EXT=35007]=`TIME_ELAPSED_EXT`,e[e.TIMESTAMP_EXT=36392]=`TIMESTAMP_EXT`,e[e.GPU_DISJOINT_EXT=36795]=`GPU_DISJOINT_EXT`,e[e.COMPLETION_STATUS_KHR=37297]=`COMPLETION_STATUS_KHR`,e[e.DEPTH_CLAMP_EXT=34383]=`DEPTH_CLAMP_EXT`,e[e.FIRST_VERTEX_CONVENTION_WEBGL=36429]=`FIRST_VERTEX_CONVENTION_WEBGL`,e[e.LAST_VERTEX_CONVENTION_WEBGL=36430]=`LAST_VERTEX_CONVENTION_WEBGL`,e[e.PROVOKING_VERTEX_WEBL=36431]=`PROVOKING_VERTEX_WEBL`,e[e.POLYGON_MODE_WEBGL=2880]=`POLYGON_MODE_WEBGL`,e[e.POLYGON_OFFSET_LINE_WEBGL=10754]=`POLYGON_OFFSET_LINE_WEBGL`,e[e.LINE_WEBGL=6913]=`LINE_WEBGL`,e[e.FILL_WEBGL=6914]=`FILL_WEBGL`,e[e.MAX_CLIP_DISTANCES_WEBGL=3378]=`MAX_CLIP_DISTANCES_WEBGL`,e[e.MAX_CULL_DISTANCES_WEBGL=33529]=`MAX_CULL_DISTANCES_WEBGL`,e[e.MAX_COMBINED_CLIP_AND_CULL_DISTANCES_WEBGL=33530]=`MAX_COMBINED_CLIP_AND_CULL_DISTANCES_WEBGL`,e[e.CLIP_DISTANCE0_WEBGL=12288]=`CLIP_DISTANCE0_WEBGL`,e[e.CLIP_DISTANCE1_WEBGL=12289]=`CLIP_DISTANCE1_WEBGL`,e[e.CLIP_DISTANCE2_WEBGL=12290]=`CLIP_DISTANCE2_WEBGL`,e[e.CLIP_DISTANCE3_WEBGL=12291]=`CLIP_DISTANCE3_WEBGL`,e[e.CLIP_DISTANCE4_WEBGL=12292]=`CLIP_DISTANCE4_WEBGL`,e[e.CLIP_DISTANCE5_WEBGL=12293]=`CLIP_DISTANCE5_WEBGL`,e[e.CLIP_DISTANCE6_WEBGL=12294]=`CLIP_DISTANCE6_WEBGL`,e[e.CLIP_DISTANCE7_WEBGL=12295]=`CLIP_DISTANCE7_WEBGL`,e[e.POLYGON_OFFSET_CLAMP_EXT=36379]=`POLYGON_OFFSET_CLAMP_EXT`,e[e.LOWER_LEFT_EXT=36001]=`LOWER_LEFT_EXT`,e[e.UPPER_LEFT_EXT=36002]=`UPPER_LEFT_EXT`,e[e.NEGATIVE_ONE_TO_ONE_EXT=37726]=`NEGATIVE_ONE_TO_ONE_EXT`,e[e.ZERO_TO_ONE_EXT=37727]=`ZERO_TO_ONE_EXT`,e[e.CLIP_ORIGIN_EXT=37724]=`CLIP_ORIGIN_EXT`,e[e.CLIP_DEPTH_MODE_EXT=37725]=`CLIP_DEPTH_MODE_EXT`,e[e.SRC1_COLOR_WEBGL=35065]=`SRC1_COLOR_WEBGL`,e[e.SRC1_ALPHA_WEBGL=34185]=`SRC1_ALPHA_WEBGL`,e[e.ONE_MINUS_SRC1_COLOR_WEBGL=35066]=`ONE_MINUS_SRC1_COLOR_WEBGL`,e[e.ONE_MINUS_SRC1_ALPHA_WEBGL=35067]=`ONE_MINUS_SRC1_ALPHA_WEBGL`,e[e.MAX_DUAL_SOURCE_DRAW_BUFFERS_WEBGL=35068]=`MAX_DUAL_SOURCE_DRAW_BUFFERS_WEBGL`,e[e.MIRROR_CLAMP_TO_EDGE_EXT=34627]=`MIRROR_CLAMP_TO_EDGE_EXT`})(te||(te={}));var He$1={3042:!1,32773:new Float32Array([0,0,0,0]),32777:32774,34877:32774,32969:1,32968:0,32971:1,32970:0,3106:new Float32Array([0,0,0,0]),3107:[!0,!0,!0,!0],2884:!1,2885:1029,2929:!1,2931:1,2932:513,2928:new Float32Array([0,1]),2930:!0,3024:!0,35725:null,36006:null,36007:null,34229:null,34964:null,2886:2305,33170:4352,2849:1,32823:!1,32824:0,10752:0,32926:!1,32928:!1,32938:1,32939:!1,3089:!1,3088:new Int32Array([0,0,1024,1024]),2960:!1,2961:0,2968:4294967295,36005:4294967295,2962:519,2967:0,2963:4294967295,34816:519,36003:0,36004:4294967295,2964:7680,2965:7680,2966:7680,34817:7680,34818:7680,34819:7680,2978:[0,0,1024,1024],36389:null,36662:null,36663:null,35053:null,35055:null,35723:4352,36010:null,35977:!1,3333:4,3317:4,37440:!1,37441:!1,37443:37444,3330:0,3332:0,3331:0,3314:0,32878:0,3316:0,3315:0,32877:0};var C=(e,t,r)=>t?e.enable(r):e.disable(r);var Ri$1=(e,t,r)=>e.hint(r,t);var B=(e,t,r)=>e.pixelStorei(r,t);var Ai$1=(e,t,r)=>{let i=r===36006?36009:36008;return e.bindFramebuffer(i,t)};var We$1=(e,t,r)=>{let s={34964:34962,36662:36662,36663:36663,35053:35051,35055:35052}[r];e.bindBuffer(s,t)};function Ar$1(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)}var bi$1={3042:C,32773:(e,t)=>e.blendColor(...t),32777:`blendEquation`,34877:`blendEquation`,32969:`blendFunc`,32968:`blendFunc`,32971:`blendFunc`,32970:`blendFunc`,3106:(e,t)=>e.clearColor(...t),3107:(e,t)=>e.colorMask(...t),2884:C,2885:(e,t)=>e.cullFace(t),2929:C,2931:(e,t)=>e.clearDepth(t),2932:(e,t)=>e.depthFunc(t),2928:(e,t)=>e.depthRange(...t),2930:(e,t)=>e.depthMask(t),3024:C,35723:Ri$1,35725:(e,t)=>e.useProgram(t),36007:(e,t)=>e.bindRenderbuffer(36161,t),36389:(e,t)=>e.bindTransformFeedback?.(36386,t),34229:(e,t)=>e.bindVertexArray(t),36006:Ai$1,36010:Ai$1,34964:We$1,36662:We$1,36663:We$1,35053:We$1,35055:We$1,2886:(e,t)=>e.frontFace(t),33170:Ri$1,2849:(e,t)=>e.lineWidth(t),32823:C,32824:`polygonOffset`,10752:`polygonOffset`,35977:C,32926:C,32928:C,32938:`sampleCoverage`,32939:`sampleCoverage`,3089:C,3088:(e,t)=>e.scissor(...t),2960:C,2961:(e,t)=>e.clearStencil(t),2968:(e,t)=>e.stencilMaskSeparate(1028,t),36005:(e,t)=>e.stencilMaskSeparate(1029,t),2962:`stencilFuncFront`,2967:`stencilFuncFront`,2963:`stencilFuncFront`,34816:`stencilFuncBack`,36003:`stencilFuncBack`,36004:`stencilFuncBack`,2964:`stencilOpFront`,2965:`stencilOpFront`,2966:`stencilOpFront`,34817:`stencilOpBack`,34818:`stencilOpBack`,34819:`stencilOpBack`,2978:(e,t)=>e.viewport(...t),34383:C,10754:C,12288:C,12289:C,12290:C,12291:C,12292:C,12293:C,12294:C,12295:C,3333:B,3317:B,37440:B,37441:B,37443:B,3330:B,3332:B,3331:B,3314:B,32878:B,3316:B,3315:B,32877:B,framebuffer:(e,t)=>{let r=t&&`handle`in t?t.handle:t;return e.bindFramebuffer(36160,r)},blend:(e,t)=>t?e.enable(3042):e.disable(3042),blendColor:(e,t)=>e.blendColor(...t),blendEquation:(e,t)=>{let r=typeof t==`number`?[t,t]:t;e.blendEquationSeparate(...r)},blendFunc:(e,t)=>{let r=t?.length===2?[...t,...t]:t;e.blendFuncSeparate(...r)},clearColor:(e,t)=>e.clearColor(...t),clearDepth:(e,t)=>e.clearDepth(t),clearStencil:(e,t)=>e.clearStencil(t),colorMask:(e,t)=>e.colorMask(...t),cull:(e,t)=>t?e.enable(2884):e.disable(2884),cullFace:(e,t)=>e.cullFace(t),depthTest:(e,t)=>t?e.enable(2929):e.disable(2929),depthFunc:(e,t)=>e.depthFunc(t),depthMask:(e,t)=>e.depthMask(t),depthRange:(e,t)=>e.depthRange(...t),dither:(e,t)=>t?e.enable(3024):e.disable(3024),derivativeHint:(e,t)=>{e.hint(35723,t)},frontFace:(e,t)=>e.frontFace(t),mipmapHint:(e,t)=>e.hint(33170,t),lineWidth:(e,t)=>e.lineWidth(t),polygonOffsetFill:(e,t)=>t?e.enable(32823):e.disable(32823),polygonOffset:(e,t)=>e.polygonOffset(...t),sampleCoverage:(e,t)=>e.sampleCoverage(t[0],t[1]||!1),scissorTest:(e,t)=>t?e.enable(3089):e.disable(3089),scissor:(e,t)=>e.scissor(...t),stencilTest:(e,t)=>t?e.enable(2960):e.disable(2960),stencilMask:(e,t)=>{t=Ar$1(t)?t:[t,t];let[r,i]=t;e.stencilMaskSeparate(1028,r),e.stencilMaskSeparate(1029,i)},stencilFunc:(e,t)=>{t=Ar$1(t)&&t.length===3?[...t,...t]:t;let[r,i,s,o,n,a]=t;e.stencilFuncSeparate(1028,r,i,s),e.stencilFuncSeparate(1029,o,n,a)},stencilOp:(e,t)=>{t=Ar$1(t)&&t.length===3?[...t,...t]:t;let[r,i,s,o,n,a]=t;e.stencilOpSeparate(1028,r,i,s),e.stencilOpSeparate(1029,o,n,a)},viewport:(e,t)=>e.viewport(...t)};function E(e,t,r){return t[e]!==void 0?t[e]:r[e]}var Si$1={blendEquation:(e,t,r)=>e.blendEquationSeparate(E(32777,t,r),E(34877,t,r)),blendFunc:(e,t,r)=>e.blendFuncSeparate(E(32969,t,r),E(32968,t,r),E(32971,t,r),E(32970,t,r)),polygonOffset:(e,t,r)=>e.polygonOffset(E(32824,t,r),E(10752,t,r)),sampleCoverage:(e,t,r)=>e.sampleCoverage(E(32938,t,r),E(32939,t,r)),stencilFuncFront:(e,t,r)=>e.stencilFuncSeparate(1028,E(2962,t,r),E(2967,t,r),E(2963,t,r)),stencilFuncBack:(e,t,r)=>e.stencilFuncSeparate(1029,E(34816,t,r),E(36003,t,r),E(36004,t,r)),stencilOpFront:(e,t,r)=>e.stencilOpSeparate(1028,E(2964,t,r),E(2965,t,r),E(2966,t,r)),stencilOpBack:(e,t,r)=>e.stencilOpSeparate(1029,E(34817,t,r),E(34818,t,r),E(34819,t,r))};var br$1={enable:(e,t)=>e({[t]:!0}),disable:(e,t)=>e({[t]:!1}),pixelStorei:(e,t,r)=>e({[t]:r}),hint:(e,t,r)=>e({[t]:r}),useProgram:(e,t)=>e({35725:t}),bindRenderbuffer:(e,t,r)=>e({36007:r}),bindTransformFeedback:(e,t,r)=>e({36389:r}),bindVertexArray:(e,t)=>e({34229:t}),bindFramebuffer:(e,t,r)=>{switch(t){case 36160:return e({36006:r,36010:r});case 36009:return e({36006:r});case 36008:return e({36010:r});default:return null}},bindBuffer:(e,t,r)=>{let i={34962:[34964],36662:[36662],36663:[36663],35051:[35053],35052:[35055]}[t];return i?e({[i]:r}):{valueChanged:!0}},blendColor:(e,t,r,i,s)=>e({32773:new Float32Array([t,r,i,s])}),blendEquation:(e,t)=>e({32777:t,34877:t}),blendEquationSeparate:(e,t,r)=>e({32777:t,34877:r}),blendFunc:(e,t,r)=>e({32969:t,32968:r,32971:t,32970:r}),blendFuncSeparate:(e,t,r,i,s)=>e({32969:t,32968:r,32971:i,32970:s}),clearColor:(e,t,r,i,s)=>e({3106:new Float32Array([t,r,i,s])}),clearDepth:(e,t)=>e({2931:t}),clearStencil:(e,t)=>e({2961:t}),colorMask:(e,t,r,i,s)=>e({3107:[t,r,i,s]}),cullFace:(e,t)=>e({2885:t}),depthFunc:(e,t)=>e({2932:t}),depthRange:(e,t,r)=>e({2928:new Float32Array([t,r])}),depthMask:(e,t)=>e({2930:t}),frontFace:(e,t)=>e({2886:t}),lineWidth:(e,t)=>e({2849:t}),polygonOffset:(e,t,r)=>e({32824:t,10752:r}),sampleCoverage:(e,t,r)=>e({32938:t,32939:r}),scissor:(e,t,r,i,s)=>e({3088:new Int32Array([t,r,i,s])}),stencilMask:(e,t)=>e({2968:t,36005:t}),stencilMaskSeparate:(e,t,r)=>e({[t===1028?2968:36005]:r}),stencilFunc:(e,t,r,i)=>e({2962:t,2967:r,2963:i,34816:t,36003:r,36004:i}),stencilFuncSeparate:(e,t,r,i,s)=>e({[t===1028?2962:34816]:r,[t===1028?2967:36003]:i,[t===1028?2963:36004]:s}),stencilOp:(e,t,r,i)=>e({2964:t,2965:r,2966:i,34817:t,34818:r,34819:i}),stencilOpSeparate:(e,t,r,i,s)=>e({[t===1028?2964:34817]:r,[t===1028?2965:34818]:i,[t===1028?2966:34819]:s}),viewport:(e,t,r,i,s)=>e({2978:[t,r,i,s]})};var L=(e,t)=>e.isEnabled(t);var Sr$1={3042:L,2884:L,2929:L,3024:L,32823:L,32926:L,32928:L,3089:L,2960:L,35977:L};var mi=/* @__PURE__ */ new Set([34016,36388,36387,35983,35368,34965,35739,35738,3074,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,35097,32873,35869,32874,34068]);function F(e,t){if(Uo$1(t))return;let r={};for(let s in t){let o=Number(s),n=bi$1[s];n&&(typeof n==`string`?r[n]=!0:n(e,t[s],o))}let i=e.lumaState?.cache;if(i)for(let s in r){let o=Si$1[s];o(e,t,i)}}function lt$1(e,t=He$1){if(typeof t==`number`){let s=t,o=Sr$1[s];return o?o(e,s):e.getParameter(s)}let r=Array.isArray(t)?t:Object.keys(t),i={};for(let s of r){let o=Sr$1[s];i[s]=o?o(e,Number(s)):e.getParameter(Number(s))}return i}function Ei$1(e){F(e,He$1)}function Uo$1(e){for(let t in e)return!1;return!0}function yi(e,t){if(e===t)return!0;if(Ci$1(e)&&Ci$1(t)&&e.length===t.length){for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}return!1}function Ci$1(e){return Array.isArray(e)||ArrayBuffer.isView(e)}var D=class{static get(t){return t.lumaState}gl;program=null;stateStack=[];enable=!0;cache=null;log;initialized=!1;constructor(t,r){this.gl=t,this.log=r?.log||(()=>{}),this._updateCache=this._updateCache.bind(this),Object.seal(this)}push(t={}){this.stateStack.push({})}pop(){let t=this.stateStack[this.stateStack.length-1];F(this.gl,t),this.stateStack.pop()}trackState(t,r){if(this.cache=r?.copyState?lt$1(t):Object.assign({},He$1),this.initialized)throw new Error(`WebGLStateTracker`);this.initialized=!0,this.gl.lumaState=this,Ho$1(t);for(let i in br$1){let s=br$1[i];Wo$1(t,i,s)}xi(t,`getParameter`),xi(t,`isEnabled`)}_updateCache(t){let r=!1,i,s=this.stateStack.length>0?this.stateStack[this.stateStack.length-1]:null;for(let o in t){let n=t[o],a=this.cache[o];yi(n,a)||(r=!0,i=a,s&&!(o in s)&&(s[o]=a),this.cache[o]=n)}return{valueChanged:r,oldValue:i}}};function xi(e,t){let r=e[t].bind(e);e[t]=function(s){if(s===void 0||mi.has(s))return r(s);let o=D.get(e);return s in o.cache||(o.cache[s]=r(s)),o.enable?o.cache[s]:r(s)},Object.defineProperty(e[t],"name",{value:`${t}-from-cache`,configurable:!1})}function Wo$1(e,t,r){if(!e[t])return;let i=e[t].bind(e);e[t]=function(...o){let{valueChanged:a,oldValue:c}=r(D.get(e)._updateCache,...o);return a&&i(...o),c},Object.defineProperty(e[t],"name",{value:`${t}-to-cache`,configurable:!1})}function Ho$1(e){let t=e.useProgram.bind(e);e.useProgram=function(i){let s=D.get(e);s.program!==i&&(t(i),s.program=i)}}function le(e){let t=e.luma||{_polyfilled:!1,extensions:{},softwareRenderer:!1};return t._polyfilled??=!1,t.extensions||={},e.luma=t,t}function Pi$1(e,t,r){let i=``,s=c=>{let f=c.statusMessage;f&&(i||=f)};e.addEventListener(`webglcontextcreationerror`,s,!1);let o=r.failIfMajorPerformanceCaveat!==!0,n=s$1(r$1({preserveDrawingBuffer:!0},r),{failIfMajorPerformanceCaveat:!0}),a=null;try{a||=e.getContext(`webgl2`,n),!a&&n.failIfMajorPerformanceCaveat&&(i||="Only software GPU is available. Set `failIfMajorPerformanceCaveat: false` to allow.");let c=!1;if(!a&&o&&(n.failIfMajorPerformanceCaveat=!1,a=e.getContext(`webgl2`,n),c=!0),a||(a=e.getContext(`webgl`,{}),a&&(a=null,i||=`Your browser only supports WebGL1`)),!a)throw i||=`Your browser does not support WebGL`,/* @__PURE__ */ new Error(`Failed to create WebGL context: ${i}`);let f=le(a);f.softwareRenderer=c;let{onContextLost:h,onContextRestored:u}=t;return e.addEventListener(`webglcontextlost`,R=>h(R),!1),e.addEventListener(`webglcontextrestored`,R=>u(R),!1),a}finally{e.removeEventListener(`webglcontextcreationerror`,s,!1)}}function w(e,t,r){return r[t]===void 0&&(r[t]=e.getExtension(t)||null),r[t]}function Ii$1(e,t){let r=e.getParameter(7936),i=e.getParameter(7937);w(e,`WEBGL_debug_renderer_info`,t);let s=t.WEBGL_debug_renderer_info,o=e.getParameter(s?s.UNMASKED_VENDOR_WEBGL:7936),n=e.getParameter(s?s.UNMASKED_RENDERER_WEBGL:7937),a=o||r,c=n||i,f=e.getParameter(7938),h=Ni$1(a,c),u=ko(a,c);return{type:`webgl`,gpu:h,gpuType:Xo$1(a,c),gpuBackend:u,vendor:a,renderer:c,version:f,shadingLanguage:`glsl`,shadingLanguageVersion:300}}function Ni$1(e,t){return/NVIDIA/i.exec(e)||/NVIDIA/i.exec(t)?`nvidia`:/INTEL/i.exec(e)||/INTEL/i.exec(t)?`intel`:/Apple/i.exec(e)||/Apple/i.exec(t)?`apple`:/AMD/i.exec(e)||/AMD/i.exec(t)||/ATI/i.exec(e)||/ATI/i.exec(t)?`amd`:/SwiftShader/i.exec(e)||/SwiftShader/i.exec(t)?`software`:`unknown`}function ko(e,t){return/Metal/i.exec(e)||/Metal/i.exec(t)?`metal`:/ANGLE/i.exec(e)||/ANGLE/i.exec(t)?`opengl`:`unknown`}function Xo$1(e,t){if(/SwiftShader/i.exec(e)||/SwiftShader/i.exec(t))return`cpu`;switch(Ni$1(e,t)){case`apple`:return Vo$1(e,t)?`integrated`:`unknown`;case`intel`:return`integrated`;case`software`:return`cpu`;case`unknown`:return`unknown`;default:return`discrete`}}function Vo$1(e,t){return/Apple (M\d|A\d|GPU)/i.test(`${e} ${t}`)}function ft(e){switch(e){case`uint8`:return 5121;case`sint8`:return 5120;case`unorm8`:return 5121;case`snorm8`:return 5120;case`uint16`:return 5123;case`sint16`:return 5122;case`unorm16`:return 5123;case`snorm16`:return 5122;case`uint32`:return 5125;case`sint32`:return 5124;case`float16`:return 5131;case`float32`:return 5126}throw new Error(String(e))}var ke=`WEBGL_compressed_texture_s3tc`;var Xe=`WEBGL_compressed_texture_s3tc_srgb`;var pe$1=`EXT_texture_compression_rgtc`;var Te$1=`EXT_texture_compression_bptc`;var $o$1=`WEBGL_compressed_texture_etc`;var Lo=`WEBGL_compressed_texture_astc`;var zo=`WEBGL_compressed_texture_etc1`;var Yo$1=`WEBGL_compressed_texture_pvrtc`;var Ko$1=`WEBGL_compressed_texture_atc`;var Qo$1=`EXT_texture_norm16`;var Bi$1=`EXT_render_snorm`;var Mi$1=`EXT_color_buffer_float`;var mr$1=`snorm8-renderable-webgl`;var Er$1=`norm16-renderable-webgl`;var Cr$1=`snorm16-renderable-webgl`;var yr$1=`float16-renderable-webgl`;var dt$1=`float32-renderable-webgl`;var jo$1=`rgb9e5ufloat-renderable-webgl`;var ht={"float32-renderable-webgl":{extensions:[Mi$1]},"float16-renderable-webgl":{extensions:[`EXT_color_buffer_half_float`]},"rgb9e5ufloat-renderable-webgl":{extensions:[`WEBGL_render_shared_exponent`]},"snorm8-renderable-webgl":{extensions:[Bi$1]},"norm16-webgl":{extensions:[Qo$1]},"norm16-renderable-webgl":{features:[`norm16-webgl`]},"snorm16-renderable-webgl":{features:[`norm16-webgl`],extensions:[Bi$1]},"float32-filterable":{extensions:[`OES_texture_float_linear`]},"float16-filterable-webgl":{extensions:[`OES_texture_half_float_linear`]},"texture-filterable-anisotropic-webgl":{extensions:[`EXT_texture_filter_anisotropic`]},"texture-blend-float-webgl":{extensions:[`EXT_float_blend`]},"texture-compression-bc":{extensions:[ke,Xe,pe$1,Te$1]},"texture-compression-bc5-webgl":{extensions:[pe$1]},"texture-compression-bc7-webgl":{extensions:[Te$1]},"texture-compression-etc2":{extensions:[$o$1]},"texture-compression-astc":{extensions:[Lo]},"texture-compression-etc1-webgl":{extensions:[zo]},"texture-compression-pvrtc-webgl":{extensions:[Yo$1]},"texture-compression-atc-webgl":{extensions:[Ko$1]}};function Di$1(e){return e in ht}function xr$1(e,t,r){return Oi$1(e,t,r,/* @__PURE__ */ new Set)}function Oi$1(e,t,r,i){let s=ht[t];if(!s||i.has(t))return!1;i.add(t);let o=(s.features||[]).every(n=>Oi$1(e,n,r,i));return i.delete(t),o?(s.extensions||[]).every(n=>!!w(e,n,r)):!1}var ut$1={r8unorm:{gl:33321,rb:!0},r8snorm:{gl:36756,r:mr$1},r8uint:{gl:33330,rb:!0},r8sint:{gl:33329,rb:!0},rg8unorm:{gl:33323,rb:!0},rg8snorm:{gl:36757,r:mr$1},rg8uint:{gl:33336,rb:!0},rg8sint:{gl:33335,rb:!0},r16uint:{gl:33332,rb:!0},r16sint:{gl:33331,rb:!0},r16float:{gl:33325,rb:!0,r:yr$1},r16unorm:{gl:33322,rb:!0,r:Er$1},r16snorm:{gl:36760,r:Cr$1},"rgba4unorm-webgl":{gl:32854,rb:!0},"rgb565unorm-webgl":{gl:36194,rb:!0},"rgb5a1unorm-webgl":{gl:32855,rb:!0},"rgb8unorm-webgl":{gl:32849},"rgb8snorm-webgl":{gl:36758},rgba8unorm:{gl:32856},"rgba8unorm-srgb":{gl:35907},rgba8snorm:{gl:36759,r:mr$1},rgba8uint:{gl:36220},rgba8sint:{gl:36238},bgra8unorm:{},"bgra8unorm-srgb":{},rg16uint:{gl:33338},rg16sint:{gl:33337},rg16float:{gl:33327,rb:!0,r:yr$1},rg16unorm:{gl:33324,r:Er$1},rg16snorm:{gl:36761,r:Cr$1},r32uint:{gl:33334,rb:!0},r32sint:{gl:33333,rb:!0},r32float:{gl:33326,r:dt$1},rgb9e5ufloat:{gl:35901,r:jo$1},rg11b10ufloat:{gl:35898,rb:!0},rgb10a2unorm:{gl:32857,rb:!0},rgb10a2uint:{gl:36975,rb:!0},"rgb16unorm-webgl":{gl:32852,r:!1},"rgb16snorm-webgl":{gl:36762,r:!1},rg32uint:{gl:33340,rb:!0},rg32sint:{gl:33339,rb:!0},rg32float:{gl:33328,rb:!0,r:dt$1},rgba16uint:{gl:36214,rb:!0},rgba16sint:{gl:36232,rb:!0},rgba16float:{gl:34842,r:yr$1},rgba16unorm:{gl:32859,rb:!0,r:Er$1},rgba16snorm:{gl:36763,r:Cr$1},"rgb32float-webgl":{gl:34837,x:Mi$1,r:dt$1,dataFormat:6407,types:[5126]},rgba32uint:{gl:36208,rb:!0},rgba32sint:{gl:36226,rb:!0},rgba32float:{gl:34836,rb:!0,r:dt$1},stencil8:{gl:36168,rb:!0},depth16unorm:{gl:33189,dataFormat:6402,types:[5123],rb:!0},depth24plus:{gl:33190,dataFormat:6402,types:[5125]},depth32float:{gl:36012,dataFormat:6402,types:[5126],rb:!0},"depth24plus-stencil8":{gl:35056,rb:!0,depthTexture:!0,dataFormat:34041,types:[34042]},"depth32float-stencil8":{gl:36013,dataFormat:34041,types:[36269],rb:!0},"bc1-rgb-unorm-webgl":{gl:33776,x:ke},"bc1-rgb-unorm-srgb-webgl":{gl:35916,x:Xe},"bc1-rgba-unorm":{gl:33777,x:ke},"bc1-rgba-unorm-srgb":{gl:35916,x:Xe},"bc2-rgba-unorm":{gl:33778,x:ke},"bc2-rgba-unorm-srgb":{gl:35918,x:Xe},"bc3-rgba-unorm":{gl:33779,x:ke},"bc3-rgba-unorm-srgb":{gl:35919,x:Xe},"bc4-r-unorm":{gl:36283,x:pe$1},"bc4-r-snorm":{gl:36284,x:pe$1},"bc5-rg-unorm":{gl:36285,x:pe$1},"bc5-rg-snorm":{gl:36286,x:pe$1},"bc6h-rgb-ufloat":{gl:36495,x:Te$1},"bc6h-rgb-float":{gl:36494,x:Te$1},"bc7-rgba-unorm":{gl:36492,x:Te$1},"bc7-rgba-unorm-srgb":{gl:36493,x:Te$1},"etc2-rgb8unorm":{gl:37492},"etc2-rgb8unorm-srgb":{gl:37494},"etc2-rgb8a1unorm":{gl:37496},"etc2-rgb8a1unorm-srgb":{gl:37497},"etc2-rgba8unorm":{gl:37493},"etc2-rgba8unorm-srgb":{gl:37495},"eac-r11unorm":{gl:37488},"eac-r11snorm":{gl:37489},"eac-rg11unorm":{gl:37490},"eac-rg11snorm":{gl:37491},"astc-4x4-unorm":{gl:37808},"astc-4x4-unorm-srgb":{gl:37840},"astc-5x4-unorm":{gl:37809},"astc-5x4-unorm-srgb":{gl:37841},"astc-5x5-unorm":{gl:37810},"astc-5x5-unorm-srgb":{gl:37842},"astc-6x5-unorm":{gl:37811},"astc-6x5-unorm-srgb":{gl:37843},"astc-6x6-unorm":{gl:37812},"astc-6x6-unorm-srgb":{gl:37844},"astc-8x5-unorm":{gl:37813},"astc-8x5-unorm-srgb":{gl:37845},"astc-8x6-unorm":{gl:37814},"astc-8x6-unorm-srgb":{gl:37846},"astc-8x8-unorm":{gl:37815},"astc-8x8-unorm-srgb":{gl:37847},"astc-10x5-unorm":{gl:37816},"astc-10x5-unorm-srgb":{gl:37848},"astc-10x6-unorm":{gl:37817},"astc-10x6-unorm-srgb":{gl:37849},"astc-10x8-unorm":{gl:37818},"astc-10x8-unorm-srgb":{gl:37850},"astc-10x10-unorm":{gl:37819},"astc-10x10-unorm-srgb":{gl:37851},"astc-12x10-unorm":{gl:37820},"astc-12x10-unorm-srgb":{gl:37852},"astc-12x12-unorm":{gl:37821},"astc-12x12-unorm-srgb":{gl:37853},"pvrtc-rgb4unorm-webgl":{gl:35840},"pvrtc-rgba4unorm-webgl":{gl:35842},"pvrtc-rgb2unorm-webgl":{gl:35841},"pvrtc-rgba2unorm-webgl":{gl:35843},"etc1-rbg-unorm-webgl":{gl:36196},"atc-rgb-unorm-webgl":{gl:35986},"atc-rgba-unorm-webgl":{gl:35986},"atc-rgbai-unorm-webgl":{gl:34798}};function Fi$1(e,t,r){let i=t.create,s=ut$1[t.format];s?.gl===void 0&&(i=!1),s?.x&&(i=i&&!!w(e,s.x,r)),t.format===`stencil8`&&(i=!1);let o=s?.r===!1?!1:s?.r===void 0||xr$1(e,s.r,r),n=i&&t.render&&o&&Zo$1(e,t.format,r);return{format:t.format,create:i&&t.create,render:n,filter:i&&t.filter,blend:i&&t.blend,store:i&&t.store}}function Zo$1(e,t,r){let i=ut$1[t],s=i?.gl;if(s===void 0||i?.x&&!w(e,i.x,r))return!1;let o=e.getParameter(32873),n=e.getParameter(36006),a=e.createTexture(),c=e.createFramebuffer();if(!a||!c)return!1;let f=0,h=Number(e.getError());for(;h!==f;)h=e.getError();let u=!1;try{if(e.bindTexture(3553,a),e.texStorage2D(3553,1,s,1,1),Number(e.getError())!==f)return!1;e.bindFramebuffer(36160,c),e.framebufferTexture2D(36160,36064,3553,a,0),u=Number(e.checkFramebufferStatus(36160))===36053&&Number(e.getError())===f}finally{e.bindFramebuffer(36160,n),e.deleteFramebuffer(c),e.bindTexture(3553,o),e.deleteTexture(a)}return u}function _t$1(e){let t=ut$1[e],r=Jo$1(e),i=I.getInfo(e);return i.compressed&&(t.dataFormat=r),{internalFormat:r,format:t?.dataFormat||qo$1(i.channels,i.integer,i.normalized,r),type:i.dataType?ft(i.dataType):t?.types?.[0]||5121,compressed:i.compressed||!1}}function wi$1(e){switch(I.getInfo(e).attachment){case`depth`:return 36096;case`stencil`:return 36128;case`depth-stencil`:return 33306;default:throw new Error(`Not a depth stencil format: ${e}`)}}function qo$1(e,t,r,i){if(i===6408||i===6407)return i;switch(e){case`r`:return t&&!r?36244:6403;case`rg`:return t&&!r?33320:33319;case`rgb`:return t&&!r?36248:6407;case`rgba`:return t&&!r?36249:6408;case`bgra`:throw new Error(`bgra pixels not supported by WebGL`);default:return 6408}}function Jo$1(e){let r=ut$1[e]?.gl;if(r===void 0)throw new Error(`Unsupported texture format ${e}`);return r}var vi={"depth-clip-control":`EXT_depth_clamp`,"timestamp-query":`EXT_disjoint_timer_query_webgl2`,"compilation-status-async-webgl":`KHR_parallel_shader_compile`,"polygon-mode-webgl":`WEBGL_polygon_mode`,"provoking-vertex-webgl":`WEBGL_provoking_vertex`,"shader-clip-cull-distance-webgl":`WEBGL_clip_cull_distance`,"shader-noperspective-interpolation-webgl":`NV_shader_noperspective_interpolation`,"shader-conservative-depth-webgl":`EXT_conservative_depth`};var gt$1=class extends Ee$1{gl;extensions;testedFeatures=/* @__PURE__ */ new Set;constructor(t,r,i){super([],i),this.gl=t,this.extensions=r,w(t,`EXT_color_buffer_float`,r)}*[Symbol.iterator](){let t=this.getFeatures();for(let r of t)this.has(r)&&(yield r);return[]}has(t){return this.disabledFeatures?.[t]?!1:(this.testedFeatures.has(t)||(this.testedFeatures.add(t),Di$1(t)&&xr$1(this.gl,t,this.extensions)&&this.features.add(t),this.getWebGLFeature(t)&&this.features.add(t)),this.features.has(t))}initializeFeatures(){let t=this.getFeatures().filter(r=>r!==`polygon-mode-webgl`);for(let r of t)this.has(r)}getFeatures(){return[...Object.keys(vi),...Object.keys(ht)]}getWebGLFeature(t){let r=vi[t];return typeof r==`string`?!!w(this.gl,r,this.extensions):!!r}};var pt$1=class extends me$1{get maxTextureDimension1D(){return 0}get maxTextureDimension2D(){return this.getParameter(3379)}get maxTextureDimension3D(){return this.getParameter(32883)}get maxTextureArrayLayers(){return this.getParameter(35071)}get maxBindGroups(){return 0}get maxDynamicUniformBuffersPerPipelineLayout(){return 0}get maxDynamicStorageBuffersPerPipelineLayout(){return 0}get maxSampledTexturesPerShaderStage(){return this.getParameter(35660)}get maxSamplersPerShaderStage(){return this.getParameter(35661)}get maxStorageBuffersPerShaderStage(){return 0}get maxStorageTexturesPerShaderStage(){return 0}get maxUniformBuffersPerShaderStage(){return this.getParameter(35375)}get maxUniformBufferBindingSize(){return this.getParameter(35376)}get maxStorageBufferBindingSize(){return 0}get minUniformBufferOffsetAlignment(){return this.getParameter(35380)}get minStorageBufferOffsetAlignment(){return 0}get maxVertexBuffers(){return 16}get maxVertexAttributes(){return this.getParameter(34921)}get maxVertexBufferArrayStride(){return 2048}get maxInterStageShaderVariables(){return this.getParameter(35659)}get maxComputeWorkgroupStorageSize(){return 0}get maxComputeInvocationsPerWorkgroup(){return 0}get maxComputeWorkgroupSizeX(){return 0}get maxComputeWorkgroupSizeY(){return 0}get maxComputeWorkgroupSizeZ(){return 0}get maxComputeWorkgroupsPerDimension(){return 0}gl;limits={};constructor(t){super(),this.gl=t}getParameter(t){return this.limits[t]===void 0&&(this.limits[t]=this.gl.getParameter(t)),this.limits[t]||0}};var z=class extends ce{device;gl;handle;colorAttachments=[];depthStencilAttachment=null;constructor(t,r){super(t,r);let i=r.handle===null;this.device=t,this.gl=t.gl,this.handle=this.props.handle||i?this.props.handle:this.gl.createFramebuffer(),i||(t._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),r.handle||(this.autoCreateAttachmentTextures(),this.updateAttachments()))}destroy(){super.destroy(),!this.destroyed&&this.handle!==null&&!this.props.handle&&this.gl.deleteFramebuffer(this.handle)}updateAttachments(){let t=this.gl.bindFramebuffer(36160,this.handle);for(let r=0;r<this.colorAttachments.length;++r){let i=this.colorAttachments[r];if(i){let s=36064+r;this._attachTextureView(s,i)}}if(this.depthStencilAttachment){let r=wi$1(this.depthStencilAttachment.props.format);this._attachTextureView(r,this.depthStencilAttachment)}if(this.device.props.debug){let r=this.gl.checkFramebufferStatus(36160);if(r!==36053)throw new Error(`Framebuffer ${en(r)}`)}this.gl.bindFramebuffer(36160,t)}_attachTextureView(t,r){let{gl:i}=this.device,{texture:s}=r,o=r.props.baseMipLevel,n=r.props.baseArrayLayer;switch(i.bindTexture(s.glTarget,s.handle),s.glTarget){case 35866:case 32879:i.framebufferTextureLayer(36160,t,s.handle,o,n);break;case 34067:let a=Go$1(n);i.framebufferTexture2D(36160,t,a,s.handle,o);break;case 3553:i.framebufferTexture2D(36160,t,3553,s.handle,o);break;default:throw new Error(`Illegal texture type`)}i.bindTexture(s.glTarget,null)}resizeAttachments(t,r){if(this.handle===null){this.width=t,this.height=r;return}super.resizeAttachments(t,r)}};function Go$1(e){return e<34069?e+34069:e}function en(e){switch(e){case 36053:return`success`;case 36054:return`Mismatched attachments`;case 36055:return`No attachments`;case 36057:return`Height/width mismatch`;case 36061:return`Unsupported or split attachments`;case 36182:return`Samples mismatch`;default:return`${e}`}}var Tt=class extends ye$1{device;handle=null;_framebuffer=null;get[Symbol.toStringTag](){return`WebGLCanvasContext`}constructor(t,r){super(r),this.device=t,this._setAutoCreatedCanvasId(`${this.device.id}-canvas`),this._configureDevice()}_configureDevice(){(this.drawingBufferWidth!==this._framebuffer?.width||this.drawingBufferHeight!==this._framebuffer?.height)&&this._framebuffer?.resize([this.drawingBufferWidth,this.drawingBufferHeight])}_getCurrentFramebuffer(){return this._framebuffer||=new z(this.device,{id:`canvas-context-framebuffer`,handle:null,width:this.drawingBufferWidth,height:this.drawingBufferHeight}),this._framebuffer}};var Rt$1=class extends xe{device;handle=null;context2d;get[Symbol.toStringTag](){return`WebGLPresentationContext`}constructor(t,r={}){super(r),this.device=t;let i=`${this[Symbol.toStringTag]}(${this.id})`;if(!this.device.getDefaultCanvasContext().offscreenCanvas)throw new Error(`${i}: WebGL PresentationContext requires the default CanvasContext canvas to be an OffscreenCanvas`);let o=this.canvas.getContext(`2d`);if(!o)throw new Error(`${i}: Failed to create 2d presentation context`);this.context2d=o,this._setAutoCreatedCanvasId(`${this.device.id}-presentation-canvas`),this._configureDevice(),this._startObservers()}present(){this._resizeDrawingBufferIfNeeded(),this.device.submit();let t=this.device.getDefaultCanvasContext(),[r,i]=t.getDrawingBufferSize();if(!(this.drawingBufferWidth===0||this.drawingBufferHeight===0||r===0||i===0||t.canvas.width===0||t.canvas.height===0)){if(r!==this.drawingBufferWidth||i!==this.drawingBufferHeight||t.canvas.width!==this.drawingBufferWidth||t.canvas.height!==this.drawingBufferHeight)throw new Error(`${this[Symbol.toStringTag]}(${this.id}): Default canvas context size ${r}x${i} does not match presentation size ${this.drawingBufferWidth}x${this.drawingBufferHeight}`);this.context2d.clearRect(0,0,this.drawingBufferWidth,this.drawingBufferHeight),this.context2d.drawImage(t.canvas,0,0)}}_configureDevice(){}_getCurrentFramebuffer(t){let r=this.device.getDefaultCanvasContext();return r.setDrawingBufferSize(this.drawingBufferWidth,this.drawingBufferHeight),r.getCurrentFramebuffer(t)}};async function At$1(e,t){let r=document.getElementsByTagName(`head`)[0];if(!r)throw new Error(`loadScript`);let i=document.createElement(`script`);return i.setAttribute(`type`,`text/javascript`),i.setAttribute(`src`,e),t&&(i.id=t),new Promise((s,o)=>{i.onload=s,i.onerror=n=>o(/* @__PURE__ */ new Error(`Unable to load script '${e}': ${n}`)),r.appendChild(i)})}var tn=1;var M=null;var Ui$1=!1;var bt$1={debugSpectorJS:d.get(`debug-spectorjs`),debugSpectorJSUrl:`https://cdn.jsdelivr.net/npm/spectorjs@0.9.30/dist/spector.bundle.js`,gl:void 0};async function Wi$1(e){if(!globalThis.SPECTOR)try{await At$1(e.debugSpectorJSUrl||bt$1.debugSpectorJSUrl)}catch(t){d.warn(String(t))}}function Hi$1(e){if(e=r$1(r$1({},bt$1),e),!e.debugSpectorJS)return null;if(!M&&globalThis.SPECTOR&&!globalThis.luma?.spector){d.probe(tn,"SPECTOR found and initialized. Start with `luma.spector.displayUI()`")();let{Spector:t}=globalThis.SPECTOR;M=new t,globalThis.luma&&(globalThis.luma.spector=M)}if(!M)return null;if(Ui$1||(Ui$1=!0,M.spyCanvases(),M?.onCaptureStarted.add(t=>d.info(`Spector capture started:`,t)()),M?.onCapture.add(t=>{d.info(`Spector capture complete:`,t)(),M?.getResultUI(),M?.resultView.display(),M?.resultView.addCapture(t)})),e.gl){let t=e.gl,r=le(t),i=r.device;M?.startCapture(e.gl,500),r.device=i,new Promise(s=>setTimeout(s,2e3)).then(s=>{d.info(`Spector capture stopped after 2 seconds`)(),M?.stopCapture()})}return M}var rn=`https://unpkg.com/webgl-debug@2.0.1/index.js`;function Xi$1(e){return e.luma=e.luma||{},e.luma}async function Vi$1(){P()&&!globalThis.WebGLDebugUtils&&(globalThis.global=globalThis.global||globalThis,globalThis.global.module={},await At$1(rn))}function $i$1(e,t={}){return t.debugWebGL||t.traceWebGL?on(e,t):sn(e)}function sn(e){let t=Xi$1(e);return t.realContext?t.realContext:e}function on(e,t){if(!globalThis.WebGLDebugUtils)return d.warn(`webgl-debug not loaded`)(),e;let r=Xi$1(e);if(r.debugContext)return r.debugContext;globalThis.WebGLDebugUtils.init(r$1(r$1({},te),e));let i=globalThis.WebGLDebugUtils.makeDebugContext(e,nn.bind(null,t),an.bind(null,t));for(let n in te)!(n in i)&&typeof te[n]==`number`&&(i[n]=te[n]);class s{}Object.setPrototypeOf(i,Object.getPrototypeOf(e)),Object.setPrototypeOf(s,i);let o=Object.create(s);return r.realContext=e,r.debugContext=o,o.luma=r,o.debug=!0,o}function ki$1(e,t){t=Array.from(t).map(i=>i===void 0?`undefined`:i);let r=globalThis.WebGLDebugUtils.glFunctionArgsToString(e,t);return r=`${r.slice(0,100)}${r.length>100?`...`:``}`,`gl.${e}(${r})`}function nn(e,t,r,i){i=Array.from(i).map(a=>a===void 0?`undefined`:a);let n=`${globalThis.WebGLDebugUtils.glEnumToString(t)} in gl.${r}(${globalThis.WebGLDebugUtils.glFunctionArgsToString(r,i)})`;d.error(`%cWebGL`,`color: white; background: red; padding: 2px 6px; border-radius: 3px;`,n)();debugger;throw new Error(n)}function an(e,t,r){let i=``;e.traceWebGL&&d.level>=1&&(i=ki$1(t,r),d.info(1,`%cWebGL`,`color: white; background: blue; padding: 2px 6px; border-radius: 3px;`,i)());for(let s of r)if(s===void 0){i=i||ki$1(t,r);debugger}}var Pr$1={};function Li$1(e=`id`){Pr$1[e]=Pr$1[e]||1;return`${e}-${Pr$1[e]++}`}var v=class extends y{device;gl;handle;glTarget;glUsage;glIndexType=5123;byteLength=0;bytesUsed=0;constructor(t,r={}){super(t,r),this.device=t,this.gl=this.device.gl;let i=typeof r==`object`?r.handle:void 0;this.handle=i||this.gl.createBuffer(),t._setWebGLDebugMetadata(this.handle,this,{spector:s$1(r$1({},this.props),{data:typeof this.props.data})}),this.glTarget=cn(this.props.usage),this.glUsage=ln(this.props.usage),this.glIndexType=this.props.indexType===`uint32`?5125:5123,r.data?this._initWithData(r.data,r.byteOffset,r.byteLength):this._initWithByteLength(r.byteLength||0)}destroy(){!this.destroyed&&this.handle&&(this.removeStats(),this.props.handle?this.trackDeallocatedReferencedMemory(`Buffer`):(this.trackDeallocatedMemory(),this.gl.deleteBuffer(this.handle)),this.destroyed=!0,this.handle=null)}_initWithData(t,r=0,i=t.byteLength+r){let s=this.glTarget;this.gl.bindBuffer(s,this.handle),this.gl.bufferData(s,i,this.glUsage),this.gl.bufferSubData(s,r,t),this.gl.bindBuffer(s,null),this.bytesUsed=i,this.byteLength=i,this._setDebugData(t,r,i),this.props.handle?this.trackReferencedMemory(i,`Buffer`):this.trackAllocatedMemory(i)}_initWithByteLength(t){let r=t;t===0&&(r=/* @__PURE__ */ new Float32Array(0));let i=this.glTarget;return this.gl.bindBuffer(i,this.handle),this.gl.bufferData(i,r,this.glUsage),this.gl.bindBuffer(i,null),this.bytesUsed=t,this.byteLength=t,this._setDebugData(null,0,t),this.props.handle?this.trackReferencedMemory(t,`Buffer`):this.trackAllocatedMemory(t),this}write(t,r=0){let i=ArrayBuffer.isView(t)?t:new Uint8Array(t),n=36663;this.gl.bindBuffer(n,this.handle),this.gl.bufferSubData(n,r,i),this.gl.bindBuffer(n,null),this._setDebugData(t,r,t.byteLength)}async mapAndWriteAsync(t,r=0,i=this.byteLength-r){let s=new ArrayBuffer(i);await t(s,`copied`),this.write(s,r)}async readAsync(t=0,r){return this.readSyncWebGL(t,r)}async mapAndReadAsync(t,r=0,i){return await t((await this.readAsync(r,i)).buffer,`copied`)}readSyncWebGL(t=0,r){r=r??this.byteLength-t;let i=new Uint8Array(r);return this.gl.bindBuffer(36662,this.handle),this.gl.getBufferSubData(36662,t,i,0,r),this.gl.bindBuffer(36662,null),this._setDebugData(i,t,r),i}};function cn(e){return e&y.INDEX?34963:e&y.VERTEX?34962:e&y.UNIFORM?35345:34962}function ln(e){return e&y.INDEX||e&y.VERTEX?35044:e&y.UNIFORM?35048:35044}function zi$1(e){let t=e.split(/\r?\n/),r=[];for(let i of t){if(i.length<=1)continue;let s=i.trim(),o=i.split(`:`),n=o[0]?.trim();if(o.length===2){let[p,g]=o;if(!p||!g){r.push({message:s,type:St$1(n||`info`),lineNum:0,linePos:0});continue}r.push({message:g.trim(),type:St$1(p),lineNum:0,linePos:0});continue}let[a,c,f,...h]=o;if(!a||!c||!f){r.push({message:o.slice(1).join(`:`).trim()||s,type:St$1(n||`info`),lineNum:0,linePos:0});continue}let u=parseInt(f,10);Number.isNaN(u)&&(u=0);let R=parseInt(c,10);Number.isNaN(R)&&(R=0),r.push({message:h.join(`:`).trim(),type:St$1(a),lineNum:u,linePos:R})}return r}function St$1(e){let t=[`warning`,`error`,`info`],r=e.toLowerCase();return t.includes(r)?r:`info`}var mt$1=class extends ae{device;handle;constructor(t,r){switch(super(t,r),this.device=t,this.props.stage){case`vertex`:this.handle=this.props.handle||this.device.gl.createShader(35633);break;case`fragment`:this.handle=this.props.handle||this.device.gl.createShader(35632);break;default:throw new Error(this.props.stage)}t._setWebGLDebugMetadata(this.handle,this,{spector:this.props});let i=this._compile(this.source);i&&typeof i.catch==`function`&&i.catch(()=>{this.compilationStatus=`error`})}destroy(){this.handle&&(this.removeStats(),this.device.gl.deleteShader(this.handle),this.destroyed=!0,this.handle.destroyed=!0)}get asyncCompilationStatus(){return this._waitForCompilationComplete().then(()=>(this._getCompilationStatus(),this.compilationStatus))}async getCompilationInfo(){return await this._waitForCompilationComplete(),this.getCompilationInfoSync()}getCompilationInfoSync(){let t=this.device.gl.getShaderInfoLog(this.handle);return t?zi$1(t):[]}getTranslatedSource(){return this.device.getExtension(`WEBGL_debug_shaders`).WEBGL_debug_shaders?.getTranslatedShaderSource(this.handle)||null}_compile(t){t=t.startsWith(`#version `)?t:`#version 300 es
${t}`;let{gl:r}=this.device;if(r.shaderSource(this.handle,t),r.compileShader(this.handle),!this.device.props.debug){this.compilationStatus=`pending`;return}if(!this.device.features.has(`compilation-status-async-webgl`)){if(this._getCompilationStatus(),this.debugShader(),this.compilationStatus===`error`)throw new Error(`GLSL compilation errors in ${this.props.stage} shader ${this.props.id}`);return}return d.once(1,`Shader compilation is asynchronous`)(),this._waitForCompilationComplete().then(()=>{d.info(2,`Shader ${this.id} - async compilation complete: ${this.compilationStatus}`)(),this._getCompilationStatus(),this.debugShader()})}async _waitForCompilationComplete(){let t=async s=>await new Promise(o=>setTimeout(o,s));if(!this.device.features.has(`compilation-status-async-webgl`)){await t(10);return}let{gl:i}=this.device;for(;;){if(i.getShaderParameter(this.handle,37297))return;await t(10)}}_getCompilationStatus(){this.compilationStatus=this.device.gl.getShaderParameter(this.handle,35713)?`success`:`error`}};function Ki$1(e,t,r,i){if(un(t))return i(e);let s=e;s.pushState();try{return fn(e,t),F(s.gl,r),i(e)}finally{s.popState()}}function fn(e,t){let r=e,{gl:i}=r;if(t.cullMode)switch(t.cullMode){case`none`:i.disable(2884);break;case`front`:i.enable(2884),i.cullFace(1028);break;case`back`:i.enable(2884),i.cullFace(1029)}if(t.frontFace&&i.frontFace(fe(`frontFace`,t.frontFace,{ccw:2305,cw:2304})),t.unclippedDepth&&e.features.has(`depth-clip-control`)&&i.enable(34383),t.depthBias!==void 0&&(i.enable(32823),i.polygonOffset(t.depthBias,t.depthBiasSlopeScale||0)),t.provokingVertex&&e.features.has(`provoking-vertex-webgl`)){let o=r.getExtension(`WEBGL_provoking_vertex`).WEBGL_provoking_vertex,n=fe(`provokingVertex`,t.provokingVertex,{first:36429,last:36430});o?.provokingVertexWEBGL(n)}if((t.polygonMode||t.polygonOffsetLine)&&e.features.has(`polygon-mode-webgl`)){if(t.polygonMode){let o=r.getExtension(`WEBGL_polygon_mode`).WEBGL_polygon_mode,n=fe(`polygonMode`,t.polygonMode,{fill:6914,line:6913});o?.polygonModeWEBGL(1028,n),o?.polygonModeWEBGL(1029,n)}t.polygonOffsetLine&&i.enable(10754)}if(e.features.has(`shader-clip-cull-distance-webgl`)&&(t.clipDistance0&&i.enable(12288),t.clipDistance1&&i.enable(12289),t.clipDistance2&&i.enable(12290),t.clipDistance3&&i.enable(12291),t.clipDistance4&&i.enable(12292),t.clipDistance5&&i.enable(12293),t.clipDistance6&&i.enable(12294),t.clipDistance7&&i.enable(12295)),t.depthWriteEnabled!==void 0&&i.depthMask(hn(`depthWriteEnabled`,t.depthWriteEnabled)),t.depthCompare&&(t.depthCompare!==`always`?i.enable(2929):i.disable(2929),i.depthFunc(Ct(`depthCompare`,t.depthCompare))),t.clearDepth!==void 0&&i.clearDepth(t.clearDepth),t.stencilWriteMask){let s=t.stencilWriteMask;i.stencilMaskSeparate(1028,s),i.stencilMaskSeparate(1029,s)}if(t.stencilReadMask&&d.warn(`stencilReadMask not supported under WebGL`),t.stencilCompare){let s=t.stencilReadMask||4294967295,o=Ct(`depthCompare`,t.stencilCompare);t.stencilCompare!==`always`?i.enable(2960):i.disable(2960),i.stencilFuncSeparate(1028,o,0,s),i.stencilFuncSeparate(1029,o,0,s)}if(t.stencilPassOperation&&t.stencilFailOperation&&t.stencilDepthFailOperation){let s=Ir$1(`stencilPassOperation`,t.stencilPassOperation),o=Ir$1(`stencilFailOperation`,t.stencilFailOperation),n=Ir$1(`stencilDepthFailOperation`,t.stencilDepthFailOperation);i.stencilOpSeparate(1028,o,n,s),i.stencilOpSeparate(1029,o,n,s)}switch(t.blend){case!0:i.enable(3042);break;case!1:i.disable(3042)}if(t.blendColorOperation||t.blendAlphaOperation){let s=Yi$1(`blendColorOperation`,t.blendColorOperation||`add`),o=Yi$1(`blendAlphaOperation`,t.blendAlphaOperation||`add`);i.blendEquationSeparate(s,o);let n=Et(`blendColorSrcFactor`,t.blendColorSrcFactor||`one`),a=Et(`blendColorDstFactor`,t.blendColorDstFactor||`zero`),c=Et(`blendAlphaSrcFactor`,t.blendAlphaSrcFactor||`one`),f=Et(`blendAlphaDstFactor`,t.blendAlphaDstFactor||`zero`);i.blendFuncSeparate(n,a,c,f)}}function Ct(e,t){return fe(e,t,{never:512,less:513,equal:514,"less-equal":515,greater:516,"not-equal":517,"greater-equal":518,always:519})}function Ir$1(e,t){return fe(e,t,{keep:7680,zero:0,replace:7681,invert:5386,"increment-clamp":7682,"decrement-clamp":7683,"increment-wrap":34055,"decrement-wrap":34056})}function Yi$1(e,t){return fe(e,t,{add:32774,subtract:32778,"reverse-subtract":32779,min:32775,max:32776})}function Et(e,t,r=`color`){return fe(e,t,{one:1,zero:0,src:768,"one-minus-src":769,dst:774,"one-minus-dst":775,"src-alpha":770,"one-minus-src-alpha":771,"dst-alpha":772,"one-minus-dst-alpha":773,"src-alpha-saturated":776,constant:r===`color`?32769:32771,"one-minus-constant":r===`color`?32770:32772,src1:768,"one-minus-src1":769,"src1-alpha":770,"one-minus-src1-alpha":771})}function dn(e,t){return`Illegal parameter ${t} for ${e}`}function fe(e,t,r){if(!(t in r))throw new Error(dn(e,t));return r[t]}function hn(e,t){return t}function un(e){let t=!0;for(let r in e){t=!1;break}return t}function yt$1(e){let t={};return e.addressModeU&&(t[10242]=Nr(e.addressModeU)),e.addressModeV&&(t[10243]=Nr(e.addressModeV)),e.addressModeW&&(t[32882]=Nr(e.addressModeW)),e.magFilter&&(t[10240]=Br(e.magFilter)),(e.minFilter||e.mipmapFilter)&&(t[10241]=_n$1(e.minFilter||`linear`,e.mipmapFilter)),e.lodMinClamp!==void 0&&(t[33082]=e.lodMinClamp),e.lodMaxClamp!==void 0&&(t[33083]=e.lodMaxClamp),e.type===`comparison-sampler`&&(t[34892]=34894),e.compare&&(t[34893]=Ct(`compare`,e.compare)),e.maxAnisotropy&&(t[34046]=e.maxAnisotropy),t}function Nr(e){switch(e){case`clamp-to-edge`:return 33071;case`repeat`:return 10497;case`mirror-repeat`:return 33648}}function Br(e){switch(e){case`nearest`:return 9728;case`linear`:return 9729}}function _n$1(e,t=`none`){if(!t)return Br(e);switch(t){case`none`:return Br(e);case`nearest`:switch(e){case`nearest`:return 9984;case`linear`:return 9985}break;case`linear`:switch(e){case`nearest`:return 9986;case`linear`:return 9987}}}var xt$1=class extends ne{device;handle;parameters;constructor(t,r){super(t,r),this.device=t,this.parameters=yt$1(r),this.handle=r.handle||this.device.gl.createSampler(),this._setSamplerParameters(this.parameters)}destroy(){this.handle&&(this.device.gl.deleteSampler(this.handle),this.handle=void 0)}toString(){return`Sampler(${this.id},${JSON.stringify(this.props)})`}_setSamplerParameters(t){for(let[r,i]of Object.entries(t)){let s=Number(r);switch(s){case 33082:case 33083:this.device.gl.samplerParameterf(this.handle,s,i);break;default:this.device.gl.samplerParameteri(this.handle,s,i)}}}};function Y$1(e,t,r){if(gn$1(t))return r(e);let{nocatch:i=!0}=t,s=D.get(e);s.push(),F(e,t);let o;if(i)o=r(e),s.pop();else try{o=r(e)}finally{s.pop()}return o}function gn$1(e){for(let t in e)return!1;return!0}var K$1=class extends Pe{device;gl;handle;texture;constructor(t,r){super(t,r$1(r$1({},N.defaultProps),r)),this.device=t,this.gl=this.device.gl,this.handle=null,this.texture=r.texture}};function Pt(e){return pn[e]}var pn={5124:`sint32`,5125:`uint32`,5122:`sint16`,5123:`uint16`,5120:`sint8`,5121:`uint8`,5126:`float32`,5131:`float16`,33635:`uint16`,32819:`uint16`,32820:`uint16`,33640:`uint32`,35899:`uint32`,35902:`uint32`,34042:`uint32`,36269:`uint32`};var Q=class extends N{device;gl;handle;sampler=void 0;view;glTarget;glFormat;glType;glInternalFormat;compressed;_textureUnit=0;_framebuffer=null;_framebufferAttachmentKey=null;constructor(t,r){super(t,r,{byteAlignment:1}),this.device=t,this.gl=this.device.gl;let i=_t$1(this.props.format);this.glTarget=An$1(this.props.dimension),this.glInternalFormat=i.internalFormat,this.glFormat=i.format,this.glType=i.type,this.compressed=i.compressed,this.handle=this.props.handle||this.gl.createTexture(),this.device._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),this.gl.bindTexture(this.glTarget,this.handle);let{dimension:s,width:o,height:n,depth:a,mipLevels:c,glTarget:f,glInternalFormat:h}=this;if(!this.compressed)switch(s){case`2d`:case`cube`:this.gl.texStorage2D(f,c,h,o,n);break;case`2d-array`:case`3d`:this.gl.texStorage3D(f,c,h,o,n,a);break;default:throw new Error(s)}this.gl.bindTexture(this.glTarget,null),this._initializeData(r.data),this.props.handle?this.trackReferencedMemory(this.getAllocatedByteLength(),`Texture`):this.trackAllocatedMemory(this.getAllocatedByteLength(),`Texture`),this.setSampler(this.props.sampler),this.view=new K$1(this.device,s$1(r$1({},this.props),{texture:this})),Object.seal(this)}destroy(){this.handle&&(this._framebuffer?.destroy(),this._framebuffer=null,this._framebufferAttachmentKey=null,this.removeStats(),this.props.handle?this.trackDeallocatedReferencedMemory(`Texture`):(this.gl.deleteTexture(this.handle),this.trackDeallocatedMemory(`Texture`)),this.destroyed=!0)}createView(t){return new K$1(this.device,s$1(r$1({},t),{texture:this}))}setSampler(t={}){super.setSampler(t);let r=yt$1(this.sampler.props);this._setSamplerParameters(r)}copyExternalImage(t){let r=this._normalizeCopyExternalImageOptions(t);if(r.sourceX||r.sourceY)throw new Error(`WebGL does not support sourceX/sourceY)`);let{glFormat:i,glType:s}=this,{image:o,depth:n,mipLevel:a,x:c,y:f,z:h,width:u,height:R}=r,p=It$1(this.glTarget,this.dimension,h),g=r.flipY?{37440:!0}:{};return this.gl.bindTexture(this.glTarget,this.handle),Y$1(this.gl,g,()=>{switch(this.dimension){case`2d`:case`cube`:this.gl.texSubImage2D(p,a,c,f,u,R,i,s,o);break;case`2d-array`:case`3d`:this.gl.texSubImage3D(p,a,c,f,h,u,R,n,i,s,o)}}),this.gl.bindTexture(this.glTarget,null),{width:r.width,height:r.height}}copyImageData(t){super.copyImageData(t)}readBuffer(t={},r){if(!r)throw new Error(`${this} readBuffer requires a destination buffer`);let i=this._getSupportedColorReadOptions(t),s=t.byteOffset??0,o=this.computeMemoryLayout(i);if(r.byteLength<s+o.byteLength)throw new Error(`${this} readBuffer target is too small (${r.byteLength} < ${s+o.byteLength})`);let n=r;this.gl.bindBuffer(35051,n.handle);try{this._readColorTextureLayers(i,o,a=>{this.gl.readPixels(i.x,i.y,i.width,i.height,this.glFormat,this.glType,s+a)})}finally{this.gl.bindBuffer(35051,null)}return r}async readDataAsync(t={}){throw new Error(`${this} readDataAsync is deprecated; use readBuffer() with an explicit destination buffer or DynamicTexture.readAsync()`)}writeBuffer(t,r={}){let i=this._normalizeTextureWriteOptions(r),{width:s,height:o,depthOrArrayLayers:n,mipLevel:a,byteOffset:c,x:f,y:h,z:u}=i,{glFormat:R,glType:p,compressed:g}=this,A=It$1(this.glTarget,this.dimension,u);if(g)throw new Error(`writeBuffer for compressed textures is not implemented in WebGL`);let{bytesPerPixel:b}=this.device.getTextureFormatInfo(this.format),m=b?i.bytesPerRow/b:void 0,U=s$1(r$1({3317:this.byteAlignment},m!==void 0?{3314:m}:{}),{32878:i.rowsPerImage});this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,t.handle),Y$1(this.gl,U,()=>{switch(this.dimension){case`2d`:case`cube`:this.gl.texSubImage2D(A,a,f,h,s,o,R,p,c);break;case`2d-array`:case`3d`:this.gl.texSubImage3D(A,a,f,h,u,s,o,n,R,p,c)}}),this.gl.bindBuffer(35052,null),this.gl.bindTexture(this.glTarget,null)}writeData(t,r={}){let i=this._normalizeTextureWriteOptions(r),s=ArrayBuffer.isView(t)?t:new Uint8Array(t),{width:o,height:n,depthOrArrayLayers:a,mipLevel:c,x:f,y:h,z:u,byteOffset:R}=i,{glFormat:p,glType:g,compressed:A}=this,b=It$1(this.glTarget,this.dimension,u),m;if(!A){let{bytesPerPixel:Or}=this.device.getTextureFormatInfo(this.format);Or&&(m=i.bytesPerRow/Or)}let U=this.compressed?{}:s$1(r$1({3317:this.byteAlignment},m!==void 0?{3314:m}:{}),{32878:i.rowsPerImage}),Le=Rn$1(s,R),re=A?Tn$1(s,R):s,Re=this._getMipLevelSize(c),ze=f===0&&h===0&&u===0&&o===Re.width&&n===Re.height&&a===Re.depthOrArrayLayers;this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,null),Y$1(this.gl,U,()=>{switch(this.dimension){case`2d`:case`cube`:A?ze?this.gl.compressedTexImage2D(b,c,p,o,n,0,re):this.gl.compressedTexSubImage2D(b,c,f,h,o,n,p,re):this.gl.texSubImage2D(b,c,f,h,o,n,p,g,s,Le);break;case`2d-array`:case`3d`:A?ze?this.gl.compressedTexImage3D(b,c,p,o,n,a,0,re):this.gl.compressedTexSubImage3D(b,c,f,h,u,o,n,a,p,re):this.gl.texSubImage3D(b,c,f,h,u,o,n,a,p,g,s,Le)}}),this.gl.bindTexture(this.glTarget,null)}_getRowByteAlignment(t,r){return 1}_getFramebuffer(){return this._framebuffer||=this.device.createFramebuffer({id:`framebuffer-for-${this.id}`,width:this.width,height:this.height,colorAttachments:[this]}),this._framebuffer}readDataSyncWebGL(t={}){let r=this._getSupportedColorReadOptions(t),i=this.computeMemoryLayout(r),o=ur$1(Pt(this.glType)),n=new o(i.byteLength/o.BYTES_PER_ELEMENT);return this._readColorTextureLayers(r,i,a=>{let c=new o(n.buffer,n.byteOffset+a,i.bytesPerImage/o.BYTES_PER_ELEMENT);this.gl.readPixels(r.x,r.y,r.width,r.height,this.glFormat,this.glType,c)}),n.buffer}_readColorTextureLayers(t,r,i){let s=this._getFramebuffer(),o=r.bytesPerRow/r.bytesPerPixel,n=r$1({3333:this.byteAlignment},o!==t.width?{3330:o}:{}),a=this.gl.getParameter(3074),c=this.gl.bindFramebuffer(36160,s.handle);try{this.gl.readBuffer(36064),Y$1(this.gl,n,()=>{for(let f=0;f<t.depthOrArrayLayers;f++)this._attachReadSubresource(s,t.mipLevel,t.z+f),i(f*r.bytesPerImage)})}finally{this.gl.bindFramebuffer(36160,c||null),this.gl.readBuffer(a)}}_attachReadSubresource(t,r,i){let s=`${r}:${i}`;if(this._framebufferAttachmentKey!==s){switch(this.dimension){case`2d`:this.gl.framebufferTexture2D(36160,36064,3553,this.handle,r);break;case`cube`:this.gl.framebufferTexture2D(36160,36064,It$1(this.glTarget,this.dimension,i),this.handle,r);break;case`2d-array`:case`3d`:this.gl.framebufferTextureLayer(36160,36064,this.handle,r,i);break;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}if(this.device.props.debug){let o=Number(this.gl.checkFramebufferStatus(36160));if(o!==36053)throw new Error(`${t} incomplete for ${this} readback (${o})`)}this._framebufferAttachmentKey=s}}generateMipmapsWebGL(t){if(!(!(this.device.isTextureFormatRenderable(this.props.format)&&this.device.isTextureFormatFilterable(this.props.format))&&(d.warn(`${this} is not renderable or filterable, may not be able to generate mipmaps`)(),!t?.force)))try{this.gl.bindTexture(this.glTarget,this.handle),this.gl.generateMipmap(this.glTarget)}catch(i){d.warn(`Error generating mipmap for ${this}: ${i.message}`)()}finally{this.gl.bindTexture(this.glTarget,null)}}_setSamplerParameters(t){d.log(2,`${this.id} sampler parameters`,this.device.getGLKeys(t))(),this.gl.bindTexture(this.glTarget,this.handle);for(let[r,i]of Object.entries(t)){let s=Number(r),o=i;switch(s){case 33082:case 33083:this.gl.texParameterf(this.glTarget,s,o);break;case 10240:case 10241:this.gl.texParameteri(this.glTarget,s,o);break;case 10242:case 10243:case 32882:this.gl.texParameteri(this.glTarget,s,o);break;case 34046:this.device.features.has(`texture-filterable-anisotropic-webgl`)&&this.gl.texParameteri(this.glTarget,s,o);break;case 34892:case 34893:this.gl.texParameteri(this.glTarget,s,o)}}this.gl.bindTexture(this.glTarget,null)}_getActiveUnit(){return this.gl.getParameter(34016)-33984}_bind(t){let{gl:r}=this;return t!==void 0&&(this._textureUnit=t,r.activeTexture(33984+t)),r.bindTexture(this.glTarget,this.handle),t}_unbind(t){let{gl:r}=this;return t!==void 0&&(this._textureUnit=t,r.activeTexture(33984+t)),r.bindTexture(this.glTarget,null),t}};function Tn$1(e,t=0){return t?new e.constructor(e.buffer,e.byteOffset+t,(e.byteLength-t)/e.BYTES_PER_ELEMENT):e}function Rn$1(e,t){if(t%e.BYTES_PER_ELEMENT!==0)throw new Error(`Texture byteOffset ${t} must align to typed array element size ${e.BYTES_PER_ELEMENT}`);return t/e.BYTES_PER_ELEMENT}function An$1(e){switch(e){case`1d`:break;case`2d`:return 3553;case`3d`:return 32879;case`cube`:return 34067;case`2d-array`:return 35866}throw new Error(e)}function It$1(e,t,r){return t===`cube`?34069+r:e}function Qi$1(e,t,r,i){let s=e,o=i;o===!0&&(o=1),o===!1&&(o=0);let n=typeof o==`number`?[o]:o;switch(r){case 35678:case 35680:case 35679:case 35682:case 36289:case 36292:case 36293:case 36298:case 36299:case 36300:case 36303:case 36306:case 36307:case 36308:case 36311:if(typeof i!=`number`)throw new Error(`samplers must be set to integers`);return e.uniform1i(t,i);case 5126:return e.uniform1fv(t,n);case 35664:return e.uniform2fv(t,n);case 35665:return e.uniform3fv(t,n);case 35666:return e.uniform4fv(t,n);case 5124:return e.uniform1iv(t,n);case 35667:return e.uniform2iv(t,n);case 35668:return e.uniform3iv(t,n);case 35669:return e.uniform4iv(t,n);case 35670:return e.uniform1iv(t,n);case 35671:return e.uniform2iv(t,n);case 35672:return e.uniform3iv(t,n);case 35673:return e.uniform4iv(t,n);case 5125:return s.uniform1uiv(t,n,1);case 36294:return s.uniform2uiv(t,n,2);case 36295:return s.uniform3uiv(t,n,3);case 36296:return s.uniform4uiv(t,n,4);case 35674:return e.uniformMatrix2fv(t,!1,n);case 35675:return e.uniformMatrix3fv(t,!1,n);case 35676:return e.uniformMatrix4fv(t,!1,n);case 35685:return s.uniformMatrix2x3fv(t,!1,n);case 35686:return s.uniformMatrix2x4fv(t,!1,n);case 35687:return s.uniformMatrix3x2fv(t,!1,n);case 35688:return s.uniformMatrix3x4fv(t,!1,n);case 35689:return s.uniformMatrix4x2fv(t,!1,n);case 35690:return s.uniformMatrix4x3fv(t,!1,n)}throw new Error(`Illegal uniform`)}function ji$1(e){switch(e){case`point-list`:return 0;case`line-list`:return 1;case`line-strip`:return 3;case`triangle-list`:return 4;case`triangle-strip`:return 5;default:throw new Error(e)}}function Zi$1(e){switch(e){case`point-list`:return 0;case`line-list`:return 1;case`line-strip`:return 1;case`triangle-list`:return 4;case`triangle-strip`:return 4;default:throw new Error(e)}}var Nt$1=class extends V{device;handle;vs;fs;introspectedLayout;bindings={};uniforms={};varyings=null;_uniformCount=0;_uniformSetters={};get[Symbol.toStringTag](){return`WEBGLRenderPipeline`}constructor(t,r){super(t,r),this.device=t;let i=this.sharedRenderPipeline||this.device._createSharedRenderPipelineWebGL(r);this.sharedRenderPipeline=i,this.handle=i.handle,this.vs=i.vs,this.fs=i.fs,this.linkStatus=i.linkStatus,this.introspectedLayout=i.introspectedLayout,this.device._setWebGLDebugMetadata(this.handle,this,{spector:{id:this.props.id}}),this.shaderLayout=r.shaderLayout?bn$1(this.introspectedLayout,r.shaderLayout):this.introspectedLayout}destroy(){this.destroyed||(this.sharedRenderPipeline&&!this.props._sharedRenderPipeline&&this.sharedRenderPipeline.destroy(),this.destroyResource())}setBindings(t,r){let i=st(fr$1(this.shaderLayout,t));for(let[s,o]of Object.entries(i)){let n=Ji(this.shaderLayout,s);if(n){switch(o||d.warn(`Unsetting binding "${s}" in render pipeline "${this.id}"`)(),n.type){case`uniform`:if(!(o instanceof v)&&!(o.buffer instanceof v))throw new Error(`buffer value`);break;case`texture`:if(!(o instanceof K$1||o instanceof Q||o instanceof z))throw new Error(`${this} Bad texture binding for ${s}`);break;case`sampler`:d.warn(`Ignoring sampler ${s}`)();break;default:throw new Error(n.type)}this.bindings[s]=o}else{let a=this.shaderLayout.bindings.map(c=>`"${c.name}"`).join(`, `);r?.disableWarnings||d.warn(`No binding "${s}" in render pipeline "${this.id}", expected one of ${a}`,o)()}}}draw(t){this._syncLinkStatus();let r=t.bindGroups?st(t.bindGroups):t.bindings||this.bindings,{renderPass:i,parameters:s=this.props.parameters,topology:o=this.props.topology,vertexArray:n,vertexCount:a,instanceCount:c,isInstanced:f=!1,firstVertex:h=0,transformFeedback:u,uniforms:R=this.uniforms}=t,p=ji$1(o),g=!!n.indexBuffer,A=n.indexBuffer?.glIndexType;if(this.linkStatus!==`success`)return d.info(2,`RenderPipeline:${this.id}.draw() aborted - waiting for shader linking`)(),!1;if(!this._areTexturesRenderable(r))return d.info(2,`RenderPipeline:${this.id}.draw() aborted - textures not yet loaded`)(),!1;this.device.gl.useProgram(this.handle),n.bindBeforeRender(i),u&&u.begin(this.props.topology),this._applyBindings(r,{disableWarnings:this.props.disableWarnings}),this._applyUniforms(R);let b=i;return Ki$1(this.device,s,b.glParameters,()=>{g&&f?this.device.gl.drawElementsInstanced(p,a||0,A,h,c||0):g?this.device.gl.drawElements(p,a||0,A,h):f?this.device.gl.drawArraysInstanced(p,h,a||0,c||0):this.device.gl.drawArrays(p,h,a||0),u&&u.end()}),n.unbindAfterRender(i),!0}_areTexturesRenderable(t){let r=!0;for(let i of this.shaderLayout.bindings)qi$1(t,i.name)||(d.warn(`Binding ${i.name} not found in ${this.id}`)(),r=!1);return r}_applyBindings(t,r){if(this._syncLinkStatus(),this.linkStatus!==`success`)return;let{gl:i}=this.device;i.useProgram(this.handle);let s=0,o=0;for(let n of this.shaderLayout.bindings){let a=qi$1(t,n.name);if(!a)throw new Error(`No value for binding ${n.name} in ${this.id}`);switch(n.type){case`uniform`:let{name:c}=n,f=i.getUniformBlockIndex(this.handle,c);if(f===4294967295)throw new Error(`Invalid uniform block name ${c}`);if(i.uniformBlockBinding(this.handle,f,o),a instanceof v)i.bindBufferBase(35345,o,a.handle);else{let u=a;i.bindBufferRange(35345,o,u.buffer.handle,u.offset||0,u.size||u.buffer.byteLength-(u.offset||0))}o+=1;break;case`texture`:if(!(a instanceof K$1||a instanceof Q||a instanceof z))throw new Error(`texture`);let h;if(a instanceof K$1)h=a.texture;else if(a instanceof Q)h=a;else if(a instanceof z&&a.colorAttachments[0]instanceof K$1)d.warn(`Passing framebuffer in texture binding may be deprecated. Use fbo.colorAttachments[0] instead`)(),h=a.colorAttachments[0].texture;else throw new Error(`No texture`);i.activeTexture(33984+s),i.bindTexture(h.glTarget,h.handle),s+=1;break;case`sampler`:break;case`storage`:case`read-only-storage`:throw new Error(`binding type '${n.type}' not supported in WebGL`)}}}_applyUniforms(t){for(let r of this.shaderLayout.uniforms||[]){let{name:i,location:s,type:o,textureUnit:n}=r,a=t[i]??n;a!==void 0&&Qi$1(this.device.gl,s,o,a)}}_syncLinkStatus(){this.linkStatus=this.sharedRenderPipeline.linkStatus}};function bn$1(e,t){let r=s$1(r$1({},e),{attributes:e.attributes.map(i=>r$1({},i)),bindings:e.bindings.map(i=>r$1({},i))});for(let i of t?.attributes||[]){let s=r.attributes.find(o=>o.name===i.name);s?(s.type=i.type||s.type,s.stepMode=i.stepMode||s.stepMode):d.warn(`shader layout attribute ${i.name} not present in shader`)}for(let i of t?.bindings||[]){let s=Ji(r,i.name);if(!s){d.warn(`shader layout binding ${i.name} not present in shader`);continue}Object.assign(s,i)}return r}function Ji(e,t){return e.bindings.find(r=>r.name===t||r.name===`${t}Uniforms`||`${r.name}Uniforms`===t)}function qi$1(e,t){return e[t]||e[`${t}Uniforms`]||e[t.replace(/Uniforms$/,``)]}function Gi$1(e){return mn[e]}function Bt$1(e){return Sn$1[e]}function Mt$1(e){return!!ts$1[e]}function es$1(e){return ts$1[e]}var Sn$1={5126:`f32`,35664:`vec2<f32>`,35665:`vec3<f32>`,35666:`vec4<f32>`,5124:`i32`,35667:`vec2<i32>`,35668:`vec3<i32>`,35669:`vec4<i32>`,5125:`u32`,36294:`vec2<u32>`,36295:`vec3<u32>`,36296:`vec4<u32>`,35670:`f32`,35671:`vec2<f32>`,35672:`vec3<f32>`,35673:`vec4<f32>`,35674:`mat2x2<f32>`,35685:`mat2x3<f32>`,35686:`mat2x4<f32>`,35687:`mat3x2<f32>`,35675:`mat3x3<f32>`,35688:`mat3x4<f32>`,35689:`mat4x2<f32>`,35690:`mat4x3<f32>`,35676:`mat4x4<f32>`};var ts$1={35678:{viewDimension:`2d`,sampleType:`float`},35680:{viewDimension:`cube`,sampleType:`float`},35679:{viewDimension:`3d`,sampleType:`float`},35682:{viewDimension:`3d`,sampleType:`depth`},36289:{viewDimension:`2d-array`,sampleType:`float`},36292:{viewDimension:`2d-array`,sampleType:`depth`},36293:{viewDimension:`cube`,sampleType:`float`},36298:{viewDimension:`2d`,sampleType:`sint`},36299:{viewDimension:`3d`,sampleType:`sint`},36300:{viewDimension:`cube`,sampleType:`sint`},36303:{viewDimension:`2d-array`,sampleType:`uint`},36306:{viewDimension:`2d`,sampleType:`uint`},36307:{viewDimension:`3d`,sampleType:`uint`},36308:{viewDimension:`cube`,sampleType:`uint`},36311:{viewDimension:`2d-array`,sampleType:`uint`}};var mn={uint8:5121,sint8:5120,unorm8:5121,snorm8:5120,uint16:5123,sint16:5122,unorm16:5123,snorm16:5122,uint32:5125,sint32:5124,float16:5131,float32:5126};function rs$1(e,t){let r={attributes:[],bindings:[]};r.attributes=En$1(e,t);let i=xn$1(e,t);for(let a of i){let c=a.uniforms.map(f=>({name:f.name,format:f.format,byteOffset:f.byteOffset,byteStride:f.byteStride,arrayLength:f.arrayLength}));r.bindings.push({type:`uniform`,name:a.name,group:0,location:a.location,visibility:(a.vertex?1:0)&(a.fragment?2:0),minBindingSize:a.byteLength,uniforms:c})}let s=yn$1(e,t),o=0;for(let a of s)if(Mt$1(a.type)){let{viewDimension:c,sampleType:f}=es$1(a.type);r.bindings.push({type:`texture`,name:a.name,group:0,location:o,viewDimension:c,sampleType:f}),a.textureUnit=o,o+=1}s.length&&(r.uniforms=s);let n=Cn$1(e,t);return n?.length&&(r.varyings=n),r}function En$1(e,t){let r=[],i=e.getProgramParameter(t,35721);for(let s=0;s<i;s++){let o=e.getActiveAttrib(t,s);if(!o)throw new Error(`activeInfo`);let{name:n,type:a}=o,c=e.getAttribLocation(t,n);if(c>=0){let f=Bt$1(a),h=/instance/i.test(n)?`instance`:`vertex`;r.push({name:n,location:c,stepMode:h,type:f})}}return r.sort((s,o)=>s.location-o.location),r}function Cn$1(e,t){let r=[],i=e.getProgramParameter(t,35971);for(let s=0;s<i;s++){let o=e.getTransformFeedbackVarying(t,s);if(!o)throw new Error(`activeInfo`);let{name:n,type:a,size:c}=o,{type:h,components:u}=_e(Bt$1(a));r.push({location:s,name:n,type:h,size:c*u})}return r.sort((s,o)=>s.location-o.location),r}function yn$1(e,t){let r=[],i=e.getProgramParameter(t,35718);for(let s=0;s<i;s++){let o=e.getActiveUniform(t,s);if(!o)throw new Error(`activeInfo`);let{name:n,size:a,type:c}=o,{name:f,isArray:h}=Pn$1(n),u=e.getUniformLocation(t,f),R={location:u,name:f,size:a,type:c,isArray:h};if(r.push(R),R.size>1)for(let p=0;p<R.size;p++){let g=`${f}[${p}]`;u=e.getUniformLocation(t,g);let A=s$1(r$1({},R),{name:g,location:u});r.push(A)}}return r}function xn$1(e,t){let r=(o,n)=>e.getActiveUniformBlockParameter(t,o,n),i=[],s=e.getProgramParameter(t,35382);for(let o=0;o<s;o++){let n={name:e.getActiveUniformBlockName(t,o)||``,location:r(o,35391),byteLength:r(o,35392),vertex:r(o,35396),fragment:r(o,35398),uniformCount:r(o,35394),uniforms:[]},a=r(o,35395)||[],c=e.getActiveUniforms(t,a,35383),f=e.getActiveUniforms(t,a,35384),h=e.getActiveUniforms(t,a,35387),u=e.getActiveUniforms(t,a,35388);for(let g=0;g<n.uniformCount;++g){let A=a[g];if(A!==void 0){let b=e.getActiveUniform(t,A);if(!b)throw new Error(`activeInfo`);let m=Bt$1(c[g]);n.uniforms.push({name:b.name,format:m,type:c[g],arrayLength:f[g],byteOffset:h[g],byteStride:u[g]})}}let R=new Set(n.uniforms.map(g=>g.name.split(`.`)[0]).filter(g=>!!g)),p=n.name.replace(/Uniforms$/,``);if(R.size===1&&!R.has(n.name)&&!R.has(p)){let[g]=R;d.warn(`Uniform block "${n.name}" uses GLSL instance "${g}". luma.gl binds uniform buffers by block name ("${n.name}") and alias ("${p}"). Prefer matching the instance name to one of those to avoid confusing silent mismatches.`)()}i.push(n)}return i.sort((o,n)=>o.location-n.location),i}function Pn$1(e){if(e[e.length-1]!==`]`)return{name:e,length:1,isArray:!1};let r=/([^[]*)(\[[0-9]+\])?/.exec(e);return{name:J$1(r?.[1],`Failed to parse GLSL uniform name ${e}`),length:r?.[2]?1:0,isArray:!!r?.[2]}}var is$1=4;var Dt$1=class extends Ie{device;handle;vs;fs;introspectedLayout={attributes:[],bindings:[],uniforms:[]};linkStatus=`pending`;constructor(t,r){super(t,r),this.device=t,this.handle=r.handle||this.device.gl.createProgram(),this.vs=r.vs,this.fs=r.fs,r.varyings&&r.varyings.length>0&&this.device.gl.transformFeedbackVaryings(this.handle,r.varyings,r.bufferMode||35981),this._linkShaders(),d.time(3,`RenderPipeline ${this.id} - shaderLayout introspection`)(),this.introspectedLayout=rs$1(this.device.gl,this.handle),d.timeEnd(3,`RenderPipeline ${this.id} - shaderLayout introspection`)()}destroy(){this.destroyed||(this.device.gl.useProgram(null),this.device.gl.deleteProgram(this.handle),this.handle.destroyed=!0,this.destroyResource())}async _linkShaders(){let{gl:t}=this.device;if(t.attachShader(this.handle,this.vs.handle),t.attachShader(this.handle,this.fs.handle),d.time(is$1,`linkProgram for ${this.id}`)(),t.linkProgram(this.handle),d.timeEnd(is$1,`linkProgram for ${this.id}`)(),!this.device.features.has(`compilation-status-async-webgl`)){let i=this._getLinkStatus();this._reportLinkStatus(i);return}d.once(1,`RenderPipeline linking is asynchronous`)(),await this._waitForLinkComplete(),d.info(2,`RenderPipeline ${this.id} - async linking complete: ${this.linkStatus}`)();let r=this._getLinkStatus();this._reportLinkStatus(r)}async _reportLinkStatus(t){switch(t){case`success`:return;default:let r=t===`link-error`?`Link error`:`Validation error`;switch(this.vs.compilationStatus){case`error`:throw this.vs.debugShader(),/* @__PURE__ */ new Error(`${this} ${r} during compilation of ${this.vs}`);case`pending`:await this.vs.asyncCompilationStatus,this.vs.debugShader()}switch(this.fs?.compilationStatus){case`error`:throw this.fs.debugShader(),/* @__PURE__ */ new Error(`${this} ${r} during compilation of ${this.fs}`);case`pending`:await this.fs.asyncCompilationStatus,this.fs.debugShader()}let i=this.device.gl.getProgramInfoLog(this.handle);this.device.reportError(/* @__PURE__ */ new Error(`${r} during ${t}: ${i}`),this)(),this.device.debug()}}_getLinkStatus(){let{gl:t}=this.device;return t.getProgramParameter(this.handle,35714)?(this._initializeSamplerUniforms(),t.validateProgram(this.handle),t.getProgramParameter(this.handle,35715)?(this.linkStatus=`success`,`success`):(this.linkStatus=`error`,`validation-error`)):(this.linkStatus=`error`,`link-error`)}_initializeSamplerUniforms(){let{gl:t}=this.device;t.useProgram(this.handle);let r=0,i=t.getProgramParameter(this.handle,35718);for(let s=0;s<i;s++){let o=t.getActiveUniform(this.handle,s);if(o&&Mt$1(o.type)){let n=o.name.endsWith(`[0]`),a=n?o.name.slice(0,-3):o.name,c=t.getUniformLocation(this.handle,a);c!==null&&(r=this._assignSamplerUniform(c,o,n,r))}}}_assignSamplerUniform(t,r,i,s){let{gl:o}=this.device;if(i&&r.size>1){let n=Int32Array.from({length:r.size},(a,c)=>s+c);return o.uniform1iv(t,n),s+r.size}return o.uniform1i(t,s),s+1}async _waitForLinkComplete(){let t=async s=>await new Promise(o=>setTimeout(o,s));if(!this.device.features.has(`compilation-status-async-webgl`)){await t(10);return}let{gl:i}=this.device;for(;;){if(i.getProgramParameter(this.handle,37297))return;await t(10)}}};var Ot$1=class extends De$1{device;handle=null;commands=[];constructor(t,r={}){super(t,r),this.device=t}_executeCommands(t=this.commands){for(let r of t)switch(r.name){case`copy-buffer-to-buffer`:In$1(this.device,r.options);break;case`copy-buffer-to-texture`:Nn$1(this.device,r.options);break;case`copy-texture-to-buffer`:Bn$1(this.device,r.options);break;case`copy-texture-to-texture`:Mn$1(this.device,r.options);break;default:throw new Error(r.name)}}};function In$1(e,t){let r=t.sourceBuffer,i=t.destinationBuffer;e.gl.bindBuffer(36662,r.handle),e.gl.bindBuffer(36663,i.handle),e.gl.copyBufferSubData(36662,36663,t.sourceOffset??0,t.destinationOffset??0,t.size),e.gl.bindBuffer(36662,null),e.gl.bindBuffer(36663,null)}function Nn$1(e,t){throw new Error(`copyBufferToTexture is not supported in WebGL`)}function Bn$1(e,t){let{sourceTexture:r,mipLevel:i=0,aspect:s=`all`,width:o=t.sourceTexture.width,height:n=t.sourceTexture.height,depthOrArrayLayers:a,origin:c=[0,0,0],destinationBuffer:f,byteOffset:h=0,bytesPerRow:u,rowsPerImage:R}=t;if(r instanceof N){r.readBuffer({x:c[0]??0,y:c[1]??0,z:c[2]??0,width:o,height:n,depthOrArrayLayers:a,mipLevel:i,aspect:s,byteOffset:h},f);return}if(s!==`all`)throw new Error(`aspect not supported in WebGL`);if(i!==0||a!==void 0||u||R)throw new Error(`not implemented`);let{framebuffer:p,destroyFramebuffer:g}=ss$1(r),A;try{let b=f,m=o||p.width,U=n||p.height,re=_t$1(J$1(p.colorAttachments[0]).texture.props.format),Re=re.format,ze=re.type;e.gl.bindBuffer(35051,b.handle),A=e.gl.bindFramebuffer(36160,p.handle),e.gl.readPixels(c[0],c[1],m,U,Re,ze,h)}finally{e.gl.bindBuffer(35051,null),A!==void 0&&e.gl.bindFramebuffer(36160,A),g&&p.destroy()}}function Mn$1(e,t){let{sourceTexture:r,destinationMipLevel:i=0,origin:s=[0,0],destinationOrigin:o=[0,0,0],destinationTexture:n}=t,{width:a=t.destinationTexture.width,height:c=t.destinationTexture.height}=t,{framebuffer:f,destroyFramebuffer:h}=ss$1(r),[u=0,R=0]=s,[p,g,A]=o,b=e.gl.bindFramebuffer(36160,f.handle),m,U;if(n instanceof Q)m=n,a=Number.isFinite(a)?a:m.width,c=Number.isFinite(c)?c:m.height,m._bind(0),U=m.glTarget;else throw new Error(`invalid destination`);switch(U){case 3553:case 34067:e.gl.copyTexSubImage2D(U,i,p,g,u,R,a,c);break;case 35866:case 32879:e.gl.copyTexSubImage3D(U,i,p,g,A,u,R,a,c)}m&&m._unbind(),e.gl.bindFramebuffer(36160,b),h&&f.destroy()}function ss$1(e){if(e instanceof N){let{width:t,height:r,id:i}=e;return{framebuffer:e.device.createFramebuffer({id:`framebuffer-for-${i}`,width:t,height:r,colorAttachments:[e]}),destroyFramebuffer:!0}}return{framebuffer:e,destroyFramebuffer:!1}}var Dn$1=[1,2,4,8];var Ft$1=class extends Be$1{device;handle=null;glParameters={};constructor(t,r){super(t,r),this.device=t;let i=this.props.framebuffer,s=!i||i.handle===null;s&&t.getDefaultCanvasContext()._resizeDrawingBufferIfNeeded();let o;if(!r?.parameters?.viewport)if(!s&&i){let{width:n,height:a}=i;o=[0,0,n,a]}else{let[n,a]=t.getDefaultCanvasContext().getDrawingBufferSize();o=[0,0,n,a]}if(this.device.pushState(),this.setParameters(r$1({viewport:o},this.props.parameters)),!s&&i?.colorAttachments.length){let n=i.colorAttachments.map((a,c)=>36064+c);this.device.gl.drawBuffers(n)}else s&&this.device.gl.drawBuffers([1029]);this.clear(),this.props.timestampQuerySet&&this.props.beginTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.beginTimestampIndex)}end(){this.destroyed||(this.props.timestampQuerySet&&this.props.endTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.endTimestampIndex),this.device.popState(),this.destroy())}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}setParameters(t={}){let r=r$1({},this.glParameters);r.framebuffer=this.props.framebuffer||null,this.props.depthReadOnly&&(r.depthMask=!this.props.depthReadOnly),r.stencilMask=this.props.stencilReadOnly?0:1,r[35977]=this.props.discard,t.viewport&&(t.viewport.length>=6?(r.viewport=t.viewport.slice(0,4),r.depthRange=[t.viewport[4],t.viewport[5]]):r.viewport=t.viewport),t.scissorRect&&(r.scissorTest=!0,r.scissor=t.scissorRect),t.blendConstant&&(r.blendColor=t.blendConstant),t.stencilReference!==void 0&&(r[2967]=t.stencilReference,r[36003]=t.stencilReference),`colorMask`in t&&(r.colorMask=Dn$1.map(i=>!!(i&t.colorMask))),this.glParameters=r,F(this.device.gl,r)}beginOcclusionQuery(t){this.props.occlusionQuerySet?.beginOcclusionQuery()}endOcclusionQuery(){this.props.occlusionQuerySet?.endOcclusionQuery()}clear(){let t=r$1({},this.glParameters),r=0;this.props.clearColors&&this.props.clearColors.forEach((i,s)=>{i&&this.clearColorBuffer(s,i)}),this.props.clearColor!==!1&&this.props.clearColors===void 0&&(r|=16384,t.clearColor=this.props.clearColor),this.props.clearDepth!==!1&&(r|=256,t.clearDepth=this.props.clearDepth),this.props.clearStencil!==!1&&(r|=1024,t.clearStencil=this.props.clearStencil),r!==0&&Y$1(this.device.gl,t,()=>{this.device.gl.clear(r)})}clearColorBuffer(t=0,r=[0,0,0,0]){Y$1(this.device.gl,{framebuffer:this.props.framebuffer},()=>{switch(r.constructor){case Int8Array:case Int16Array:case Int32Array:this.device.gl.clearBufferiv(6144,t,r);break;case Uint8Array:case Uint8ClampedArray:case Uint16Array:case Uint32Array:this.device.gl.clearBufferuiv(6144,t,r);break;case Float32Array:this.device.gl.clearBufferfv(6144,t,r);break;default:throw new Error(`clearColorBuffer: color must be typed array`)}})}};var Ve$1=class extends Me$1{device;handle=null;commandBuffer;constructor(t,r){super(t,r),this.device=t,this.commandBuffer=new Ot$1(t,{id:`${this.props.id}-command-buffer`})}destroy(){this.destroyResource()}finish(t){return t?.id&&this.commandBuffer.id!==t.id&&(this.commandBuffer.id=t.id,this.commandBuffer.props.id=t.id),this.destroy(),this.commandBuffer}beginRenderPass(t={}){return new Ft$1(this.device,this._applyTimeProfilingToPassProps(t))}beginComputePass(t={}){throw new Error(`ComputePass not supported in WebGL`)}copyBufferToBuffer(t){this.commandBuffer.commands.push({name:`copy-buffer-to-buffer`,options:t})}copyBufferToTexture(t){this.commandBuffer.commands.push({name:`copy-buffer-to-texture`,options:t})}copyTextureToBuffer(t){this.commandBuffer.commands.push({name:`copy-texture-to-buffer`,options:t})}copyTextureToTexture(t){this.commandBuffer.commands.push({name:`copy-texture-to-texture`,options:t})}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}resolveQuerySet(t,r,i){throw new Error(`resolveQuerySet is not supported in WebGL`)}writeTimestamp(t,r){t.writeTimestamp(r)}};function os$1(e){let{target:t,source:r,start:i=0,count:s=1}=e,o=r.length,n=s*o,a=0;for(let c=i;a<o;a++)t[c++]=r[a]??0;for(;a<n;)a<n-a?(t.copyWithin(i+a,i,i+a),a*=2):(t.copyWithin(i+a,i,i+n-a),a=n);return e.target}var wt=class e extends Oe{get[Symbol.toStringTag](){return`VertexArray`}device;handle;buffer=null;bufferValue=null;static isConstantAttributeZeroSupported(t){return Xt$1()===`Chrome`}constructor(t,r){super(t,r),this.device=t,this.handle=this.device.gl.createVertexArray()}destroy(){super.destroy(),this.buffer&&this.buffer?.destroy(),this.handle&&(this.device.gl.deleteVertexArray(this.handle),this.handle=void 0)}setIndexBuffer(t){let r=t;if(r&&r.glTarget!==34963)throw new Error(`Use .setBuffer()`);this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34963,r?r.handle:null),this.indexBuffer=r,this.device.gl.bindVertexArray(null)}setBuffer(t,r){let i=r;if(i.glTarget===34963)throw new Error(`Use .setIndexBuffer()`);let{size:s,type:o,stride:n,offset:a,normalized:c,integer:f,divisor:h}=this._getAccessor(t);this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34962,i.handle),f?this.device.gl.vertexAttribIPointer(t,s,o,n,a):this.device.gl.vertexAttribPointer(t,s,o,c,n,a),this.device.gl.bindBuffer(34962,null),this.device.gl.enableVertexAttribArray(t),this.device.gl.vertexAttribDivisor(t,h||0),this.attributes[t]=i,this.device.gl.bindVertexArray(null)}setConstantWebGL(t,r){this._enable(t,!1),this.attributes[t]=r}bindBeforeRender(){this.device.gl.bindVertexArray(this.handle),this._applyConstantAttributes()}unbindAfterRender(){this.device.gl.bindVertexArray(null)}_applyConstantAttributes(){for(let t=0;t<this.maxVertexAttributes;++t){let r=this.attributes[t];ArrayBuffer.isView(r)&&this.device.setConstantAttributeWebGL(t,r)}}_getAccessor(t){let r=this.attributeInfos[t];if(!r)throw new Error(`Unknown attribute location ${t}`);let i=ft(r.bufferDataType);return{size:r.bufferComponents,type:i,stride:r.byteStride,offset:r.byteOffset,normalized:r.normalized,integer:r.integer,divisor:r.stepMode===`instance`?1:0}}_enable(t,r=!0){let s=e.isConstantAttributeZeroSupported(this.device)||t!==0;(r||s)&&(t=Number(t),this.device.gl.bindVertexArray(this.handle),r?this.device.gl.enableVertexAttribArray(t):this.device.gl.disableVertexAttribArray(t),this.device.gl.bindVertexArray(null))}getConstantBuffer(t,r){let i=On$1(r),s=i.byteLength*t,o=i.length*t;if(this.buffer&&s!==this.buffer.byteLength)throw new Error(`Buffer size is immutable, byte length ${s} !== ${this.buffer.byteLength}.`);let n=!this.buffer;if(this.buffer=this.buffer||this.device.createBuffer({byteLength:s}),n||=!Fn$1(i,this.bufferValue),n){let a=Tr$1(r.constructor,o);os$1({target:a,source:i,start:0,count:o}),this.buffer.write(a),this.bufferValue=r}return this.buffer}};function On$1(e){return Array.isArray(e)?new Float32Array(e):e}function Fn$1(e,t){if(!e||!t||e.length!==t.length||e.constructor!==t.constructor)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}var wn$1={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}};var vn$1=e=>({drawBuffersWEBGL(t){return e.drawBuffers(t)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067});var Un$1=e=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return e.createVertexArray()},deleteVertexArrayOES(t){return e.deleteVertexArray(t)},isVertexArrayOES(t){return e.isVertexArray(t)},bindVertexArrayOES(t){return e.bindVertexArray(t)}});var Wn$1=e=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...t){return e.drawArraysInstanced(...t)},drawElementsInstancedANGLE(...t){return e.drawElementsInstanced(...t)},vertexAttribDivisorANGLE(...t){return e.vertexAttribDivisor(...t)}});function ns$1(e=!0){let t=HTMLCanvasElement.prototype;if(!e&&t.originalGetContext){t.getContext=t.originalGetContext,t.originalGetContext=void 0;return}t.originalGetContext=t.getContext,t.getContext=function(r,i){if(r===`webgl`||r===`experimental-webgl`){let s=this.originalGetContext(`webgl2`,i);return s instanceof HTMLElement&&Hn$1(s),s}return this.originalGetContext(r,i)}}function Hn$1(e){e.getExtension(`EXT_color_buffer_float`);let t=s$1(r$1({},wn$1),{WEBGL_disjoint_timer_query:e.getExtension(`EXT_disjoint_timer_query_webgl2`),WEBGL_draw_buffers:vn$1(e),OES_vertex_array_object:Un$1(e),ANGLE_instanced_arrays:Wn$1(e)}),r=e.getExtension;e.getExtension=function(s){return r.call(e,s)||(s in t?t[s]:null)};let i=e.getSupportedExtensions;e.getSupportedExtensions=function(){return(i.apply(e)||[])?.concat(Object.keys(t))}}var $e$1=1;var Mr=class extends Ce{type=`webgl`;constructor(){super(),O.defaultProps=r$1(r$1({},O.defaultProps),bt$1)}enforceWebGL2(t){ns$1(t)}isSupported(){return typeof WebGL2RenderingContext<`u`}isDeviceHandle(t){return typeof WebGL2RenderingContext<`u`&&t instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<`u`&&t instanceof WebGLRenderingContext&&d.warn(`WebGL1 is not supported`,t)(),!1)}async attach(t,r={}){let{WebGLDevice:i}=await import(`./chunk-D9voXGUI.js`);if(t instanceof i)return t;let s=i.getDeviceFromContext(t);if(s)return s;if(!kn$1(t))throw new Error(`Invalid WebGL2RenderingContext`);let o=r.createCanvasContext===!0?{}:r.createCanvasContext;return new i(s$1(r$1({},r),{_handle:t,createCanvasContext:r$1({canvas:t.canvas,autoResize:!1},o)}))}async create(t={}){let{WebGLDevice:r}=await import(`./chunk-D9voXGUI.js`),i=[];(t.debugWebGL||t.debug)&&i.push(Vi$1()),t.debugSpectorJS&&i.push(Wi$1(t));let s=await Promise.allSettled(i);for(let o of s)o.status===`rejected`&&d.error(`Failed to initialize debug libraries ${o.reason}`)();try{let o=new r(t);d.groupCollapsed($e$1,`WebGLDevice ${o.id} created`)();let n=`${o._reused?`Reusing`:`Created`} device with WebGL2 ${o.props.debug?`debug `:``}context: ${o.info.vendor}, ${o.info.renderer} for canvas: ${o.canvasContext.id}`;return d.probe($e$1,n)(),d.table($e$1,o.info)(),o}finally{d.groupEnd($e$1)(),d.info($e$1,`%cWebGL call tracing: luma.log.set('debug-webgl') `,`color: white; background: blue; padding: 2px 6px; border-radius: 3px;`)()}}};function kn$1(e){return typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext?!0:!!(e&&typeof e.createVertexArray==`function`)}var Xn$1=new Mr;var vt$1=class extends ve$1{device;gl;handle;signaled;_signaled=!1;constructor(t,r={}){super(t,{}),this.device=t,this.gl=t.gl;let i=this.props.handle||this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)throw new Error(`Failed to create WebGL fence`);this.handle=i,this.signaled=new Promise(s=>{let o=()=>{let n=this.gl.clientWaitSync(this.handle,0,0);n===this.gl.ALREADY_SIGNALED||n===this.gl.CONDITION_SATISFIED?(this._signaled=!0,s()):setTimeout(o,1)};o()})}isSignaled(){if(this._signaled)return!0;let t=this.gl.getSyncParameter(this.handle,this.gl.SYNC_STATUS);return this._signaled=t===this.gl.SIGNALED,this._signaled}destroy(){this.destroyed||this.gl.deleteSync(this.handle)}};var Ut$1=class extends Fe$1{device;gl;handle;layout;buffers={};unusedBuffers={};bindOnUse=!0;_bound=!1;constructor(t,r){super(t,r),this.device=t,this.gl=t.gl,this.handle=this.props.handle||this.gl.createTransformFeedback(),this.layout=this.props.layout,r.buffers&&this.setBuffers(r.buffers),Object.seal(this)}destroy(){this.gl.deleteTransformFeedback(this.handle),super.destroy()}begin(t=`point-list`){this.gl.bindTransformFeedback(36386,this.handle),this.bindOnUse&&this._bindBuffers(),this.gl.beginTransformFeedback(Zi$1(t))}end(){this.gl.endTransformFeedback(),this.bindOnUse&&this._unbindBuffers(),this.gl.bindTransformFeedback(36386,null)}setBuffers(t){this.buffers={},this.unusedBuffers={},this.bind(()=>{for(let[r,i]of Object.entries(t))this.setBuffer(r,i)})}setBuffer(t,r){let i=this._getVaryingIndex(t),{buffer:s,byteLength:o,byteOffset:n}=this._getBufferRange(r);if(i<0){this.unusedBuffers[t]=s,d.warn(`${this.id} unusedBuffers varying buffer ${t}`)();return}this.buffers[i]={buffer:s,byteLength:o,byteOffset:n},this.bindOnUse||this._bindBuffer(i,s,n,o)}getBuffer(t){if(as$1(t))return this.buffers[t]||null;let r=this._getVaryingIndex(t);return this.buffers[r]??null}bind(t=this.handle){if(typeof t!=`function`)return this.gl.bindTransformFeedback(36386,t),this;let r;return this._bound?r=t():(this.gl.bindTransformFeedback(36386,this.handle),this._bound=!0,r=t(),this._bound=!1,this.gl.bindTransformFeedback(36386,null)),r}unbind(){this.bind(null)}_getBufferRange(t){if(t instanceof v)return{buffer:t,byteOffset:0,byteLength:t.byteLength};let{buffer:r,byteOffset:i=0,byteLength:s=t.buffer.byteLength}=t;return{buffer:r,byteOffset:i,byteLength:s}}_getVaryingIndex(t){if(as$1(t))return Number(t);for(let r of this.layout.varyings||[])if(t===r.name)return r.location;return-1}_bindBuffers(){for(let[t,r]of Object.entries(this.buffers)){let{buffer:i,byteLength:s,byteOffset:o}=this._getBufferRange(r);this._bindBuffer(Number(t),i,o,s)}}_unbindBuffers(){for(let t in this.buffers)this.gl.bindBufferBase(35982,Number(t),null)}_bindBuffer(t,r,i=0,s){let o=r&&r.handle;!o||s===void 0?this.gl.bindBufferBase(35982,t,o):this.gl.bindBufferRange(35982,t,o,i,s)}};function as$1(e){return typeof e==`number`?Number.isInteger(e):/^\d+$/.test(e)}var Wt=class extends we$1{device;handle;_timestampPairs=[];_pendingReads=/* @__PURE__ */ new Set;_occlusionQuery=null;_occlusionActive=!1;get[Symbol.toStringTag](){return`QuerySet`}constructor(t,r){if(super(t,r),this.device=t,r.type===`timestamp`){if(r.count<2)throw new Error(`Timestamp QuerySet requires at least two query slots`);this._timestampPairs=new Array(Math.ceil(r.count/2)).fill(null).map(()=>({activeQuery:null,completedQueries:[]})),this.handle=null}else{if(r.count>1)throw new Error(`WebGL occlusion QuerySet can only have one value`);let i=this.device.gl.createQuery();if(!i)throw new Error(`WebGL query not supported`);this.handle=i}Object.seal(this)}destroy(){if(!this.destroyed){this.handle&&this.device.gl.deleteQuery(this.handle);for(let t of this._timestampPairs){t.activeQuery&&(this._cancelPendingQuery(t.activeQuery),this.device.gl.deleteQuery(t.activeQuery.handle));for(let r of t.completedQueries)this._cancelPendingQuery(r),this.device.gl.deleteQuery(r.handle)}this._occlusionQuery&&(this._cancelPendingQuery(this._occlusionQuery),this.device.gl.deleteQuery(this._occlusionQuery.handle));for(let t of Array.from(this._pendingReads))this._cancelPendingQuery(t);this.destroyResource()}}isResultAvailable(t){return this.props.type===`timestamp`?t===void 0?this._timestampPairs.some((r,i)=>this._isTimestampPairAvailable(i)):this._isTimestampPairAvailable(this._getTimestampPairIndex(t)):this._occlusionQuery?this._pollQueryAvailability(this._occlusionQuery):!1}async readResults(t){let r=t?.firstQuery||0,i=t?.queryCount||this.props.count-r;if(this._validateRange(r,i),this.props.type===`timestamp`){let s=new Array(i).fill(0n),o=Math.floor(r/2),n=Math.floor((r+i-1)/2);for(let a=o;a<=n;a++){let c=await this._consumeTimestampPairResult(a),f=a*2,h=f+1;f>=r&&f<r+i&&(s[f-r]=0n),h>=r&&h<r+i&&(s[h-r]=c)}return s}if(!this._occlusionQuery)throw new Error(`Occlusion query has not been started`);return[await this._consumeQueryResult(this._occlusionQuery)]}async readTimestampDuration(t,r){if(this.props.type!==`timestamp`)throw new Error(`Timestamp durations require a timestamp QuerySet`);if(t<0||r>=this.props.count||r<=t)throw new Error(`Timestamp duration range is out of bounds`);if(t%2!==0||r!==t+1)throw new Error(`WebGL timestamp durations require adjacent even/odd query indices`);let i=await this._consumeTimestampPairResult(this._getTimestampPairIndex(t));return Number(i)/1e6}beginOcclusionQuery(){if(this.props.type!==`occlusion`)throw new Error(`Occlusion queries require an occlusion QuerySet`);if(!this.handle)throw new Error(`WebGL occlusion query is not available`);if(this._occlusionActive)throw new Error(`Occlusion query is already active`);this.device.gl.beginQuery(35887,this.handle),this._occlusionQuery={handle:this.handle,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null},this._occlusionActive=!0}endOcclusionQuery(){if(!this._occlusionActive)throw new Error(`Occlusion query is not active`);this.device.gl.endQuery(35887),this._occlusionActive=!1}writeTimestamp(t){if(this.props.type!==`timestamp`)throw new Error(`Timestamp writes require a timestamp QuerySet`);let r=this._getTimestampPairIndex(t),i=this._timestampPairs[r];if(t%2===0){if(i.activeQuery)throw new Error(`Timestamp query pair is already active`);let s=this.device.gl.createQuery();if(!s)throw new Error(`WebGL query not supported`);let o={handle:s,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null};this.device.gl.beginQuery(35007,s),i.activeQuery=o;return}if(!i.activeQuery)throw new Error(`Timestamp query pair was ended before it was started`);this.device.gl.endQuery(35007),i.completedQueries.push(i.activeQuery),i.activeQuery=null}_validateRange(t,r){if(t<0||r<0||t+r>this.props.count)throw new Error(`Query read range is out of bounds`)}_getTimestampPairIndex(t){if(t<0||t>=this.props.count)throw new Error(`Query index is out of bounds`);return Math.floor(t/2)}_isTimestampPairAvailable(t){let r=this._timestampPairs[t];return!r||r.completedQueries.length===0?!1:this._pollQueryAvailability(r.completedQueries[0])}_pollQueryAvailability(t){if(t.cancelled||this.destroyed)return t.result=0n,!0;if(t.result!==null||t.disjoint)return!0;if(!this.device.gl.getQueryParameter(t.handle,34919))return!1;let i=!!this.device.gl.getParameter(36795);return t.disjoint=i,t.result=i?0n:BigInt(this.device.gl.getQueryParameter(t.handle,34918)),!0}async _consumeTimestampPairResult(t){let r=this._timestampPairs[t];if(!r||r.completedQueries.length===0)throw new Error(`Timestamp query pair has no completed result`);let i=r.completedQueries.shift();try{return await this._consumeQueryResult(i)}finally{this.device.gl.deleteQuery(i.handle)}}_consumeQueryResult(t){return t.promise||(this._pendingReads.add(t),t.promise=new Promise((r,i)=>{t.resolve=r,t.reject=i;let s=()=>{if(t.pollRequestId=null,t.cancelled||this.destroyed){this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,r(0n);return}if(!this._pollQueryAvailability(t)){t.pollRequestId=this._requestAnimationFrame(s);return}this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,t.disjoint?i(/* @__PURE__ */ new Error(`GPU timestamp query was invalidated by a disjoint event`)):r(t.result||0n)};s()})),t.promise}_cancelPendingQuery(t){if(this._pendingReads.delete(t),t.cancelled=!0,t.pollRequestId!==null&&(this._cancelAnimationFrame(t.pollRequestId),t.pollRequestId=null),t.resolve){let r=t.resolve;t.promise=null,t.resolve=null,t.reject=null,r(0n)}}_requestAnimationFrame(t){return requestAnimationFrame(t)}_cancelAnimationFrame(t){cancelAnimationFrame(t)}};function Dr$1(e){switch(e){case 6406:case 33326:case 6403:case 36244:return 1;case 33339:case 33340:case 33328:case 33320:case 33319:return 2;case 6407:case 36248:case 34837:return 3;case 6408:case 36249:case 34836:return 4;default:return 0}}function cs$1(e){switch(e){case 5121:return 1;case 33635:case 32819:case 32820:return 2;case 5126:return 4;default:return 0}}function ls$1(e,t){let{sourceX:r=0,sourceY:i=0,sourceAttachment:s=0}=t||{},{target:o=null,sourceWidth:n,sourceHeight:a,sourceDepth:c,sourceFormat:f,sourceType:h}=t||{},{framebuffer:u,deleteFramebuffer:R}=ds$1(e),{gl:p,handle:g}=u;n||=u.width,a||=u.height;let A=u.colorAttachments[s]?.texture;if(!A)throw new Error(`Invalid framebuffer attachment ${s}`);c=A?.depth||1,f||=A?.glFormat||6408,h||=A?.glType||5121,o=$n(o,h,f,n,a,c);let b=k.getDataType(o);h=h||Gi$1(b);let m=p.bindFramebuffer(36160,g);return p.readBuffer(36064+s),p.readPixels(r,i,n,a,f,h,o),p.readBuffer(36064),p.bindFramebuffer(36160,m||null),R&&u.destroy(),o}function fs$1(e,t){let{target:r,sourceX:i=0,sourceY:s=0,sourceFormat:o=6408,targetByteOffset:n=0}=t||{},{sourceWidth:a,sourceHeight:c,sourceType:f}=t||{},{framebuffer:h,deleteFramebuffer:u}=ds$1(e);a=a||h.width,c=c||h.height;let R=h;f=f||5121;let p=r;if(!p){let A=Dr$1(o),b=cs$1(f),m=n+a*c*A*b;p=R.device.createBuffer({byteLength:m})}let g=e.device.createCommandEncoder();return g.copyTextureToBuffer({sourceTexture:e,width:a,height:c,origin:[i,s],destinationBuffer:p,byteOffset:n}),g.destroy(),u&&h.destroy(),p}function ds$1(e){return e instanceof ce?{framebuffer:e,deleteFramebuffer:!1}:{framebuffer:Vn$1(e),deleteFramebuffer:!0}}function Vn$1(e,t){let{device:r,width:i,height:s,id:o}=e;return r.createFramebuffer(s$1(r$1({},t),{id:`framebuffer-for-${o}`,width:i,height:s,colorAttachments:[e]}))}function $n(e,t,r,i,s,o){if(e)return e;t||=5121;let n=Pt(t),a=k.getTypedArrayConstructor(n),c=Dr$1(r);return new a(i*s*c)}var hs$1=class e extends O{static getDeviceFromContext(t){return t?t.luma?.device??null:null}type=`webgl`;handle;features;limits;info;canvasContext;preferredColorFormat=`rgba8unorm`;preferredDepthFormat=`depth24plus`;commandEncoder;lost;_resolveContextLost;gl;_constants;extensions;_polyfilled=!1;spectorJS;get[Symbol.toStringTag](){return`WebGLDevice`}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}isVertexFormatSupported(t){return t!==`unorm8x4-bgra`}constructor(t){super(s$1(r$1({},t),{id:t.id||Li$1(`webgl-device`)}));let r=O._getCanvasContextProps(t);if(!r)throw new Error(`WebGLDevice requires props.createCanvasContext to be set`);let i=r.canvas?.gl??null,s=e.getDeviceFromContext(i);if(s)throw new Error(`WebGL context already attached to device ${s.id}`);this.canvasContext=new Tt(this,r),this.lost=new Promise(h=>{this._resolveContextLost=h});let o=r$1({},t.webgl);r.alphaMode===`premultiplied`&&(o.premultipliedAlpha=!0),t.powerPreference!==void 0&&(o.powerPreference=t.powerPreference),t.failIfMajorPerformanceCaveat!==void 0&&(o.failIfMajorPerformanceCaveat=t.failIfMajorPerformanceCaveat);let a=this.props._handle||Pi$1(this.canvasContext.canvas,{onContextLost:h=>this._resolveContextLost?.({reason:`destroyed`,message:`Entered sleep mode, or too many apps or browser tabs are using the GPU.`}),onContextRestored:h=>console.log(`WebGL context restored`)},o);if(!a)throw new Error(`WebGL context creation failed`);if(s=e.getDeviceFromContext(a),s){if(t._reuseDevices)return d.log(1,`Not creating a new Device, instead returning a reference to Device ${s.id} already attached to WebGL context`,s)(),this.canvasContext.destroy(),s._reused=!0,s;throw new Error(`WebGL context already attached to device ${s.id}`)}this.handle=a,this.gl=a,this.spectorJS=Hi$1(s$1(r$1({},this.props),{gl:this.handle}));let c=le(this.handle);c.device=this,c.extensions||(c.extensions={}),this.extensions=c.extensions,this.info=Ii$1(this.gl,this.extensions),this.limits=new pt$1(this.gl),this.features=new gt$1(this.gl,this.extensions,this.props._disabledFeatures),this.props._initializeFeatures&&this.features.initializeFeatures(),new D(this.gl,{log:(...h)=>d.log(1,...h)()}).trackState(this.gl,{copyState:!1}),(t.debug||t.debugWebGL)&&(this.gl=$i$1(this.gl,{debugWebGL:!0,traceWebGL:t.debugWebGL}),d.warn(`WebGL debug mode activated. Performance reduced.`)()),t.debugWebGL&&(d.level=Math.max(d.level,1)),this.commandEncoder=new Ve$1(this,{id:`${this}-command-encoder`}),this.canvasContext._startObservers()}destroy(){if(this.commandEncoder?.destroy(),!this.props._reuseDevices&&!this._reused){let t=le(this.handle);t.device=null}}get isLost(){return this.gl.isContextLost()}createCanvasContext(t){throw new Error(`WebGL only supports a single canvas`)}createPresentationContext(t){return new Rt$1(this,t||{})}createBuffer(t){let r=this._normalizeBufferProps(t);return new v(this,r)}createTexture(t){return new Q(this,t)}createExternalTexture(t){throw new Error(`createExternalTexture() not implemented`)}createSampler(t){return new xt$1(this,t)}createShader(t){return new mt$1(this,t)}createFramebuffer(t){return new z(this,t)}createVertexArray(t){return new wt(this,t)}createTransformFeedback(t){return new Ut$1(this,t)}createQuerySet(t){return new Wt(this,t)}createFence(){return new vt$1(this)}createRenderPipeline(t){return new Nt$1(this,t)}_createSharedRenderPipelineWebGL(t){return new Dt$1(this,t)}createComputePipeline(t){throw new Error(`ComputePipeline not supported in WebGL`)}createCommandEncoder(t={}){return new Ve$1(this,t)}submit(t){let r=null;t||({submittedCommandEncoder:r,commandBuffer:t}=this._finalizeDefaultCommandEncoderForSubmit());try{t._executeCommands(),r&&r.resolveTimeProfilingQuerySet().then(()=>{this.commandEncoder._gpuTimeMs=r._gpuTimeMs}).catch(()=>{})}finally{t.destroy()}}_finalizeDefaultCommandEncoderForSubmit(){let t=this.commandEncoder,r=t.finish();return this.commandEncoder.destroy(),this.commandEncoder=this.createCommandEncoder({id:t.props.id,timeProfilingQuerySet:t.getTimeProfilingQuerySet()}),{submittedCommandEncoder:t,commandBuffer:r}}readPixelsToArrayWebGL(t,r){return ls$1(t,r)}readPixelsToBufferWebGL(t,r){return fs$1(t,r)}setParametersWebGL(t){F(this.gl,t)}getParametersWebGL(t){return lt$1(this.gl,t)}withParametersWebGL(t,r){return Y$1(this.gl,t,r)}resetWebGL(){d.warn(`WebGLDevice.resetWebGL is deprecated, use only for debugging`)(),Ei$1(this.gl)}_getDeviceSpecificTextureFormatCapabilities(t){return Fi$1(this.gl,t,this.extensions)}loseDevice(){let t=!1,i=this.getExtension(`WEBGL_lose_context`).WEBGL_lose_context;return i&&(t=!0,i.loseContext()),this._resolveContextLost?.({reason:`destroyed`,message:`Application triggered context loss`}),t}pushState(){D.get(this.gl).push()}popState(){D.get(this.gl).pop()}getGLKey(t,r){let i=Number(t);for(let s in this.gl)if(this.gl[s]===i)return`GL.${s}`;return r?.emptyIfUnknown?``:String(t)}getGLKeys(t){let r={emptyIfUnknown:!0};return Object.entries(t).reduce((i,[s,o])=>(i[`${s}:${this.getGLKey(s,r)}`]=`${o}:${this.getGLKey(o,r)}`,i),{})}setConstantAttributeWebGL(t,r){let i=this.limits.maxVertexAttributes;this._constants=this._constants||new Array(i).fill(null);let s=this._constants[t];switch(s&&Kn$1(s,r)&&d.info(1,`setConstantAttributeWebGL(${t}) could have been skipped, value unchanged`)(),this._constants[t]=r,r.constructor){case Float32Array:Ln$1(this,t,r);break;case Int32Array:zn$1(this,t,r);break;case Uint32Array:Yn$1(this,t,r);break;default:throw new Error(`constant`)}}getExtension(t){return w(this.gl,t,this.extensions),this.extensions}_setWebGLDebugMetadata(t,r,i){t.luma=r;t.__SPECTOR_Metadata={props:i.spector,id:i.spector.id}}};function Ln$1(e,t,r){switch(r.length){case 1:e.gl.vertexAttrib1fv(t,r);break;case 2:e.gl.vertexAttrib2fv(t,r);break;case 3:e.gl.vertexAttrib3fv(t,r);break;case 4:e.gl.vertexAttrib4fv(t,r)}}function zn$1(e,t,r){e.gl.vertexAttribI4iv(t,r)}function Yn$1(e,t,r){e.gl.vertexAttribI4uiv(t,r)}function Kn$1(e,t){if(!e||!t||e.length!==t.length||e.constructor!==t.constructor)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}var Bu=v$1((Nu,Mr)=>{"use strict";(function(t,e,i){function n(a){var l=this,u=s();l.next=function(){var d=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=d-(l.c=d|0)},l.c=1,l.s0=u(` `),l.s1=u(` `),l.s2=u(` `),l.s0-=u(a),l.s0<0&&(l.s0+=1),l.s1-=u(a),l.s1<0&&(l.s1+=1),l.s2-=u(a),l.s2<0&&(l.s2+=1),u=null}function o(a,l){return l.c=a.c,l.s0=a.s0,l.s1=a.s1,l.s2=a.s2,l}function r(a,l){var u=new n(a),d=l&&l.state,c=u.next;return c.int32=function(){return u.next()*4294967296|0},c.double=function(){return c()+(c()*2097152|0)*11102230246251565e-32},c.quick=c,d&&(typeof d==`object`&&o(d,u),c.state=function(){return o(u,{})}),c}function s(){var a=4022871197,l=function(u){u=String(u);for(var d=0;d<u.length;d++){a+=u.charCodeAt(d);var c=.02519603282416938*a;a=c>>>0,c-=a,c*=a,a=c>>>0,c-=a,a+=c*4294967296}return(a>>>0)*23283064365386963e-26};return l}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.alea=r})(Nu,typeof Mr==`object`&&Mr,typeof define==`function`&&define)});var Uu=v$1((Ou,Nr)=>{"use strict";(function(t,e,i){function n(s){var a=this,l=``;a.x=0,a.y=0,a.z=0,a.w=0,a.next=function(){var d=a.x^a.x<<11;return a.x=a.y,a.y=a.z,a.z=a.w,a.w^=a.w>>>19^d^d>>>8},s===(s|0)?a.x=s:l+=s;for(var u=0;u<l.length+64;u++)a.x^=l.charCodeAt(u)|0,a.next()}function o(s,a){return a.x=s.x,a.y=s.y,a.z=s.z,a.w=s.w,a}function r(s,a){var l=new n(s),u=a&&a.state,d=function(){return(l.next()>>>0)/4294967296};return d.double=function(){do var c=l.next()>>>11,h=(l.next()>>>0)/4294967296,p=(c+h)/(1<<21);while(p===0);return p},d.int32=l.next,d.quick=d,u&&(typeof u==`object`&&o(u,l),d.state=function(){return o(l,{})}),d}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.xor128=r})(Ou,typeof Nr==`object`&&Nr,typeof define==`function`&&define)});var Wu=v$1((Gu,Br)=>{"use strict";(function(t,e,i){function n(s){var a=this,l=``;a.next=function(){var d=a.x^a.x>>>2;return a.x=a.y,a.y=a.z,a.z=a.w,a.w=a.v,(a.d=a.d+362437|0)+(a.v=a.v^a.v<<4^(d^d<<1))|0},a.x=0,a.y=0,a.z=0,a.w=0,a.v=0,s===(s|0)?a.x=s:l+=s;for(var u=0;u<l.length+64;u++)a.x^=l.charCodeAt(u)|0,u==l.length&&(a.d=a.x<<10^a.x>>>4),a.next()}function o(s,a){return a.x=s.x,a.y=s.y,a.z=s.z,a.w=s.w,a.v=s.v,a.d=s.d,a}function r(s,a){var l=new n(s),u=a&&a.state,d=function(){return(l.next()>>>0)/4294967296};return d.double=function(){do var c=l.next()>>>11,h=(l.next()>>>0)/4294967296,p=(c+h)/(1<<21);while(p===0);return p},d.int32=l.next,d.quick=d,u&&(typeof u==`object`&&o(u,l),d.state=function(){return o(l,{})}),d}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.xorwow=r})(Gu,typeof Br==`object`&&Br,typeof define==`function`&&define)});var Hu=v$1((Vu,Or)=>{"use strict";(function(t,e,i){function n(s){var a=this;a.next=function(){var u=a.x,d=a.i,c=u[d],h;return c^=c>>>7,h=c^c<<24,c=u[d+1&7],h^=c^c>>>10,c=u[d+3&7],h^=c^c>>>3,c=u[d+4&7],h^=c^c<<7,c=u[d+7&7],c=c^c<<13,h^=c^c<<9,u[d]=h,a.i=d+1&7,h};function l(u,d){var c,p=[];if(d===(d|0))p[0]=d;else for(d=``+d,c=0;c<d.length;++c)p[c&7]=p[c&7]<<15^d.charCodeAt(c)+p[c+1&7]<<13;for(;p.length<8;)p.push(0);for(c=0;c<8&&p[c]===0;++c);for(c==8?p[7]=-1:p[c],u.x=p,u.i=0,c=256;c>0;--c)u.next()}l(a,s)}function o(s,a){return a.x=s.x.slice(),a.i=s.i,a}function r(s,a){s??=+/* @__PURE__ */ new Date;var l=new n(s),u=a&&a.state,d=function(){return(l.next()>>>0)/4294967296};return d.double=function(){do var c=l.next()>>>11,h=(l.next()>>>0)/4294967296,p=(c+h)/(1<<21);while(p===0);return p},d.int32=l.next,d.quick=d,u&&(u.x&&o(u,l),d.state=function(){return o(l,{})}),d}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.xorshift7=r})(Vu,typeof Or==`object`&&Or,typeof define==`function`&&define)});var qu=v$1(($u,Ur)=>{"use strict";(function(t,e,i){function n(s){var a=this;a.next=function(){var u=a.w,d=a.X,c=a.i,h,p;return a.w=u=u+1640531527|0,p=d[c+34&127],h=d[c=c+1&127],p^=p<<13,h^=h<<17,p^=p>>>15,h^=h>>>12,p=d[c]=p^h,a.i=c,p+(u^u>>>16)|0};function l(u,d){var c,h,p,m,S,C=[],P=128;for(d===(d|0)?(h=d,d=null):(d=d+`\0`,h=0,P=Math.max(P,d.length)),p=0,m=-32;m<P;++m)d&&(h^=d.charCodeAt((m+32)%d.length)),m===0&&(S=h),h^=h<<10,h^=h>>>15,h^=h<<4,h^=h>>>13,m>=0&&(S=S+1640531527|0,c=C[m&127]^=h+S,p=c==0?p+1:0);for(p>=128&&(C[(d&&d.length||0)&127]=-1),p=127,m=512;m>0;--m)h=C[p+34&127],c=C[p=p+1&127],h^=h<<13,c^=c<<17,h^=h>>>15,c^=c>>>12,C[p]=h^c;u.w=S,u.X=C,u.i=p}l(a,s)}function o(s,a){return a.i=s.i,a.w=s.w,a.X=s.X.slice(),a}function r(s,a){s??=+/* @__PURE__ */ new Date;var l=new n(s),u=a&&a.state,d=function(){return(l.next()>>>0)/4294967296};return d.double=function(){do var c=l.next()>>>11,h=(l.next()>>>0)/4294967296,p=(c+h)/(1<<21);while(p===0);return p},d.int32=l.next,d.quick=d,u&&(u.X&&o(u,l),d.state=function(){return o(l,{})}),d}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.xor4096=r})($u,typeof Ur==`object`&&Ur,typeof define==`function`&&define)});var ju=v$1((Xu,Gr)=>{"use strict";(function(t,e,i){function n(s){var a=this,l=``;a.next=function(){var d=a.b,c=a.c,h=a.d,p=a.a;return d=d<<25^d>>>7^c,c=c-h|0,h=h<<24^h>>>8^p,p=p-d|0,a.b=d=d<<20^d>>>12^c,a.c=c=c-h|0,a.d=h<<16^c>>>16^p,a.a=p-d|0},a.a=0,a.b=0,a.c=-1640531527,a.d=1367130551,s===Math.floor(s)?(a.a=s/4294967296|0,a.b=s|0):l+=s;for(var u=0;u<l.length+20;u++)a.b^=l.charCodeAt(u)|0,a.next()}function o(s,a){return a.a=s.a,a.b=s.b,a.c=s.c,a.d=s.d,a}function r(s,a){var l=new n(s),u=a&&a.state,d=function(){return(l.next()>>>0)/4294967296};return d.double=function(){do var c=l.next()>>>11,h=(l.next()>>>0)/4294967296,p=(c+h)/(1<<21);while(p===0);return p},d.int32=l.next,d.quick=d,u&&(typeof u==`object`&&o(u,l),d.state=function(){return o(l,{})}),d}e&&e.exports?e.exports=r:i&&i.amd?i(function(){return r}):this.tychei=r})(Xu,typeof Gr==`object`&&Gr,typeof define==`function`&&define)});var Yu=v$1(()=>{"use strict";});var Ku=v$1((Zu,$n)=>{"use strict";(function(t,e,i){var n=256,o=6,r=52,s=`random`,a=i.pow(n,o),l=i.pow(2,r),u=l*2,d=n-1,c;function h(T,v,y){var w=[];v=v==!0?{entropy:!0}:v||{};var _=C(S(v.entropy?[T,R(e)]:T??P(),3),w),D=new p(w),B=function(){for(var U=D.g(o),j=a,N=0;U<l;)U=(U+N)*n,j*=n,N=D.g(1);for(;U>=u;)U/=2,j/=2,N>>>=1;return(U+N)/j};return B.int32=function(){return D.g(4)|0},B.quick=function(){return D.g(4)/4294967296},B.double=B,C(R(D.S),e),(v.pass||y||function(U,j,N,X){return X&&(X.S&&m(X,D),U.state=function(){return m(D,{})}),N?(i[s]=U,j):U})(B,_,`global`in v?v.global:this==i,v.state)}function p(T){var v,y=T.length,w=this,_=0,D=w.i=w.j=0,B=w.S=[];for(y||(T=[y++]);_<n;)B[_]=_++;for(_=0;_<n;_++)B[_]=B[D=d&D+T[_%y]+(v=B[_])],B[D]=v;(w.g=function(U){for(var j,N=0,X=w.i,x=w.j,z=w.S;U--;)j=z[X=d&X+1],N=N*n+z[d&(z[X]=z[x=d&x+j])+(z[x]=j)];return w.i=X,w.j=x,N})(n)}function m(T,v){return v.i=T.i,v.j=T.j,v.S=T.S.slice(),v}function S(T,v){var y=[],w=typeof T,_;if(v&&w==`object`)for(_ in T)try{y.push(S(T[_],v-1))}catch{}return y.length?y:w==`string`?T:T+`\0`}function C(T,v){for(var y=T+``,w,_=0;_<y.length;)v[d&_]=d&(w^=v[d&_]*19)+y.charCodeAt(_++);return R(v)}function P(){try{var T;return c&&(T=c.randomBytes)?T=T(n):(T=new Uint8Array(n),(t.crypto||t.msCrypto).getRandomValues(T)),R(T)}catch{var v=t.navigator,y=v&&v.plugins;return[+/* @__PURE__ */ new Date,t,y,t.screen,R(e)]}}function R(T){return String.fromCharCode.apply(0,T)}if(C(i.random(),e),typeof $n==`object`&&$n.exports){$n.exports=h;try{c=Yu()}catch{}}else typeof define==`function`&&define.amd?define(function(){return h}):i[`seed`+s]=h})(typeof self<`u`?self:Zu,[],Math)});var Ju=v$1((tP,Qu)=>{"use strict";var H0=Bu(),$0=Uu(),q0=Wu(),X0=Hu(),j0=qu(),Y0=ju(),Et=Ku();Et.alea=H0;Et.xor128=$0;Et.xorwow=q0;Et.xorshift7=X0;Et.xor4096=j0;Et.tychei=Y0;Qu.exports=Et});var Uo=`http://www.w3.org/1999/xhtml`;var $a={svg:`http://www.w3.org/2000/svg`,xhtml:Uo,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function Si(t){var e=t+=``,i=e.indexOf(`:`);return i>=0&&(e=t.slice(0,i))!==`xmlns`&&(t=t.slice(i+1)),$a.hasOwnProperty(e)?{space:$a[e],local:t}:t}function Wh(t){return function(){var e=this.ownerDocument,i=this.namespaceURI;return i===Uo&&e.documentElement.namespaceURI===Uo?e.createElement(t):e.createElementNS(i,t)}}function Vh(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function qa(t){var e=Si(t);return(e.local?Vh:Wh)(e)}function Hh(){}function vn(t){return t==null?Hh:function(){return this.querySelector(t)}}function $h(t){typeof t!=`function`&&(t=vn(t));for(var e=this._groups,i=e.length,n=new Array(i),o=0;o<i;++o)for(var r=e[o],s=r.length,a=n[o]=new Array(s),l,u,d=0;d<s;++d)(l=r[d])&&(u=t.call(l,l.__data__,d,r))&&(`__data__`in l&&(u.__data__=l.__data__),a[d]=u);return new Le(n,this._parents)}function qh(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Xh(){return[]}function Wo(t){return t==null?Xh:function(){return this.querySelectorAll(t)}}function jh(t){return function(){return qh(t.apply(this,arguments))}}function Yh(t){typeof t==`function`?t=jh(t):t=Wo(t);for(var e=this._groups,i=e.length,n=[],o=[],r=0;r<i;++r)for(var s=e[r],a=s.length,l,u=0;u<a;++u)(l=s[u])&&(n.push(t.call(l,l.__data__,u,s)),o.push(l));return new Le(n,o)}function Vo(t){return function(){return this.matches(t)}}function Xa(t){return function(e){return e.matches(t)}}var Zh=Array.prototype.find;function Kh(t){return function(){return Zh.call(this.children,t)}}function Qh(){return this.firstElementChild}function Jh(t){return this.select(t==null?Qh:Kh(typeof t==`function`?t:Xa(t)))}var ef=Array.prototype.filter;function tf(){return Array.from(this.children)}function nf(t){return function(){return ef.call(this.children,t)}}function of(t){return this.selectAll(t==null?tf:nf(typeof t==`function`?t:Xa(t)))}function rf(t){typeof t!=`function`&&(t=Vo(t));for(var e=this._groups,i=e.length,n=new Array(i),o=0;o<i;++o)for(var r=e[o],s=r.length,a=n[o]=[],l,u=0;u<s;++u)(l=r[u])&&t.call(l,l.__data__,u,r)&&a.push(l);return new Le(n,this._parents)}function ja(t){return new Array(t.length)}function sf(){return new Le(this._enter||this._groups.map(ja),this._parents)}function gn(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}gn.prototype={constructor:gn,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function af(t){return function(){return t}}function lf(t,e,i,n,o,r){for(var s=0,a,l=e.length,u=r.length;s<u;++s)(a=e[s])?(a.__data__=r[s],n[s]=a):i[s]=new gn(t,r[s]);for(;s<l;++s)(a=e[s])&&(o[s]=a)}function uf(t,e,i,n,o,r,s){var a,l,u=/* @__PURE__ */ new Map,d=e.length,c=r.length,h=new Array(d),p;for(a=0;a<d;++a)(l=e[a])&&(h[a]=p=s.call(l,l.__data__,a,e)+``,u.has(p)?o[a]=l:u.set(p,l));for(a=0;a<c;++a)p=s.call(t,r[a],a,r)+``,(l=u.get(p))?(n[a]=l,l.__data__=r[a],u.delete(p)):i[a]=new gn(t,r[a]);for(a=0;a<d;++a)(l=e[a])&&u.get(h[a])===l&&(o[a]=l)}function df(t){return t.__data__}function cf(t,e){if(!arguments.length)return Array.from(this,df);var i=e?uf:lf,n=this._parents,o=this._groups;typeof t!=`function`&&(t=af(t));for(var r=o.length,s=new Array(r),a=new Array(r),l=new Array(r),u=0;u<r;++u){var d=n[u],c=o[u],h=c.length,p=hf(t.call(d,d&&d.__data__,u,n)),m=p.length,S=a[u]=new Array(m),C=s[u]=new Array(m);i(d,c,S,C,l[u]=new Array(h),p,e);for(var R=0,T=0,v,y;R<m;++R)if(v=S[R]){for(R>=T&&(T=R+1);!(y=C[T])&&++T<m;);v._next=y||null}}return s=new Le(s,n),s._enter=a,s._exit=l,s}function hf(t){return typeof t==`object`&&`length`in t?t:Array.from(t)}function ff(){return new Le(this._exit||this._groups.map(ja),this._parents)}function pf(t,e,i){var n=this.enter(),o=this,r=this.exit();return typeof t==`function`?(n=t(n),n&&(n=n.selection())):n=n.append(t+``),e!=null&&(o=e(o),o&&(o=o.selection())),i==null?r.remove():i(r),n&&o?n.merge(o).order():o}function mf(t){for(var e=t.selection?t.selection():t,i=this._groups,n=e._groups,o=i.length,r=n.length,s=Math.min(o,r),a=new Array(o),l=0;l<s;++l)for(var u=i[l],d=n[l],c=u.length,h=a[l]=new Array(c),p,m=0;m<c;++m)(p=u[m]||d[m])&&(h[m]=p);for(;l<o;++l)a[l]=i[l];return new Le(a,this._parents)}function gf(){for(var t=this._groups,e=-1,i=t.length;++e<i;)for(var n=t[e],o=n.length-1,r=n[o],s;--o>=0;)(s=n[o])&&(r&&s.compareDocumentPosition(r)^4&&r.parentNode.insertBefore(s,r),r=s);return this}function vf(t){t||(t=xf);function e(c,h){return c&&h?t(c.__data__,h.__data__):!c-!h}for(var i=this._groups,n=i.length,o=new Array(n),r=0;r<n;++r){for(var s=i[r],a=s.length,l=o[r]=new Array(a),u,d=0;d<a;++d)(u=s[d])&&(l[d]=u);l.sort(e)}return new Le(o,this._parents).order()}function xf(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function yf(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function Sf(){return Array.from(this)}function bf(){for(var t=this._groups,e=0,i=t.length;e<i;++e)for(var n=t[e],o=0,r=n.length;o<r;++o){var s=n[o];if(s)return s}return null}function Pf(){let t=0;for(let e of this)++t;return t}function kf(){return!this.node()}function wf(t){for(var e=this._groups,i=0,n=e.length;i<n;++i)for(var o=e[i],r=0,s=o.length,a;r<s;++r)(a=o[r])&&t.call(a,a.__data__,r,o);return this}function Tf(t){return function(){this.removeAttribute(t)}}function Cf(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Af(t,e){return function(){this.setAttribute(t,e)}}function _f(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function If(t,e){return function(){var i=e.apply(this,arguments);i==null?this.removeAttribute(t):this.setAttribute(t,i)}}function Rf(t,e){return function(){var i=e.apply(this,arguments);i==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,i)}}function Df(t,e){var i=Si(t);if(arguments.length<2){var n=this.node();return i.local?n.getAttributeNS(i.space,i.local):n.getAttribute(i)}return this.each((e==null?i.local?Cf:Tf:typeof e==`function`?i.local?Rf:If:i.local?_f:Af)(i,e))}function Ya(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Lf(t){return function(){this.style.removeProperty(t)}}function zf(t,e,i){return function(){this.style.setProperty(t,e,i)}}function Ff(t,e,i){return function(){var n=e.apply(this,arguments);n==null?this.style.removeProperty(t):this.style.setProperty(t,n,i)}}function Ef(t,e,i){return arguments.length>1?this.each((e==null?Lf:typeof e==`function`?Ff:zf)(t,e,i??``)):At(this.node(),t)}function At(t,e){return t.style.getPropertyValue(e)||Ya(t).getComputedStyle(t,null).getPropertyValue(e)}function Mf(t){return function(){delete this[t]}}function Nf(t,e){return function(){this[t]=e}}function Bf(t,e){return function(){var i=e.apply(this,arguments);i==null?delete this[t]:this[t]=i}}function Of(t,e){return arguments.length>1?this.each((e==null?Mf:typeof e==`function`?Bf:Nf)(t,e)):this.node()[t]}function Za(t){return t.trim().split(/^|\s+/)}function Ho(t){return t.classList||new Ka(t)}function Ka(t){this._node=t,this._names=Za(t.getAttribute(`class`)||``)}Ka.prototype={add:function(t){this._names.indexOf(t)<0&&(this._names.push(t),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(t){return this._names.indexOf(t)>=0}};function Qa(t,e){for(var i=Ho(t),n=-1,o=e.length;++n<o;)i.add(e[n])}function Ja(t,e){for(var i=Ho(t),n=-1,o=e.length;++n<o;)i.remove(e[n])}function Uf(t){return function(){Qa(this,t)}}function Gf(t){return function(){Ja(this,t)}}function Wf(t,e){return function(){(e.apply(this,arguments)?Qa:Ja)(this,t)}}function Vf(t,e){var i=Za(t+``);if(arguments.length<2){for(var n=Ho(this.node()),o=-1,r=i.length;++o<r;)if(!n.contains(i[o]))return!1;return!0}return this.each((typeof e==`function`?Wf:e?Uf:Gf)(i,e))}function Hf(){this.textContent=``}function $f(t){return function(){this.textContent=t}}function qf(t){return function(){var e=t.apply(this,arguments);this.textContent=e??``}}function Xf(t){return arguments.length?this.each(t==null?Hf:(typeof t==`function`?qf:$f)(t)):this.node().textContent}function jf(){this.innerHTML=``}function Yf(t){return function(){this.innerHTML=t}}function Zf(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??``}}function Kf(t){return arguments.length?this.each(t==null?jf:(typeof t==`function`?Zf:Yf)(t)):this.node().innerHTML}function Qf(){this.nextSibling&&this.parentNode.appendChild(this)}function Jf(){return this.each(Qf)}function ep(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function tp(){return this.each(ep)}function ip(t){var e=typeof t==`function`?t:qa(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function np(){return null}function op(t,e){var i=typeof t==`function`?t:qa(t),n=e==null?np:typeof e==`function`?e:vn(e);return this.select(function(){return this.insertBefore(i.apply(this,arguments),n.apply(this,arguments)||null)})}function rp(){var t=this.parentNode;t&&t.removeChild(this)}function sp(){return this.each(rp)}function ap(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function lp(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function up(t){return this.select(t?lp:ap)}function dp(t){return arguments.length?this.property(`__data__`,t):this.node().__data__}function cp(t){return function(e){t.call(this,e,this.__data__)}}function hp(t){return t.trim().split(/^|\s+/).map(function(e){var i=``,n=e.indexOf(`.`);return n>=0&&(i=e.slice(n+1),e=e.slice(0,n)),{type:e,name:i}})}function fp(t){return function(){var e=this.__on;if(e){for(var i=0,n=-1,o=e.length,r;i<o;++i)r=e[i],(!t.type||r.type===t.type)&&r.name===t.name?this.removeEventListener(r.type,r.listener,r.options):e[++n]=r;++n?e.length=n:delete this.__on}}}function pp(t,e,i){return function(){var n=this.__on,o,r=cp(e);if(n){for(var s=0,a=n.length;s<a;++s)if((o=n[s]).type===t.type&&o.name===t.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=r,o.options=i),o.value=e;return}}this.addEventListener(t.type,r,i),o={type:t.type,name:t.name,value:e,listener:r,options:i},n?n.push(o):this.__on=[o]}}function mp(t,e,i){var n=hp(t+``),o,r=n.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,u=a.length,d;l<u;++l)for(o=0,d=a[l];o<r;++o)if((s=n[o]).type===d.type&&s.name===d.name)return d.value}return}for(a=e?pp:fp,o=0;o<r;++o)this.each(a(n[o],e,i));return this}function el(t,e,i){var n=Ya(t),o=n.CustomEvent;typeof o==`function`?o=new o(e,i):(o=n.document.createEvent(`Event`),i?(o.initEvent(e,i.bubbles,i.cancelable),o.detail=i.detail):o.initEvent(e,!1,!1)),t.dispatchEvent(o)}function gp(t,e){return function(){return el(this,t,e)}}function vp(t,e){return function(){return el(this,t,e.apply(this,arguments))}}function xp(t,e){return this.each((typeof e==`function`?vp:gp)(t,e))}function*yp(){for(var t=this._groups,e=0,i=t.length;e<i;++e)for(var n=t[e],o=0,r=n.length,s;o<r;++o)(s=n[o])&&(yield s)}var tl=[null];function Le(t,e){this._groups=t,this._parents=e}function _t(){return new Le([[document.documentElement]],tl)}function Sp(){return this}Le.prototype=_t.prototype={constructor:Le,select:$h,selectAll:Yh,selectChild:Jh,selectChildren:of,filter:rf,data:cf,enter:sf,exit:ff,join:pf,merge:mf,selection:Sp,order:gf,sort:vf,call:yf,nodes:Sf,node:bf,size:Pf,empty:kf,each:wf,attr:Df,style:Ef,property:Of,classed:Vf,text:Xf,html:Kf,raise:Jf,lower:tp,append:ip,insert:op,remove:sp,clone:up,datum:dp,on:mp,dispatch:xp,[Symbol.iterator]:yp};function pe(t){return typeof t==`string`?new Le([[document.querySelector(t)]],[document.documentElement]):new Le([[t]],tl)}var bp=0;function Pp(){return new Go}function Go(){this._=`@`+(++bp).toString(36)}Go.prototype=Pp.prototype={constructor:Go,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function kp(t){let e;for(;e=t.sourceEvent;)t=e;return t}function Ue(t,e){if(t=kp(t),e===void 0&&(e=t.currentTarget),e){var i=e.ownerSVGElement||e;if(i.createSVGPoint){var n=i.createSVGPoint();return n.x=t.clientX,n.y=t.clientY,n=n.matrixTransform(e.getScreenCTM().inverse()),[n.x,n.y]}if(e.getBoundingClientRect){var o=e.getBoundingClientRect();return[t.clientX-o.left-e.clientLeft,t.clientY-o.top-e.clientTop]}}return[t.pageX,t.pageY]}var wp={value:()=>{}};function It(){for(var t=0,e=arguments.length,i={},n;t<e;++t){if(!(n=arguments[t]+``)||n in i||/[\s.]/.test(n))throw new Error(`illegal type: `+n);i[n]=[]}return new xn(i)}function xn(t){this._=t}function Tp(t,e){return t.trim().split(/^|\s+/).map(function(i){var n=``,o=i.indexOf(`.`);if(o>=0&&(n=i.slice(o+1),i=i.slice(0,o)),i&&!e.hasOwnProperty(i))throw new Error(`unknown type: `+i);return{type:i,name:n}})}xn.prototype=It.prototype={constructor:xn,on:function(t,e){var i=this._,n=Tp(t+``,i),o,r=-1,s=n.length;if(arguments.length<2){for(;++r<s;)if((o=(t=n[r]).type)&&(o=Cp(i[o],t.name)))return o;return}if(e!=null&&typeof e!=`function`)throw new Error(`invalid callback: `+e);for(;++r<s;)if(o=(t=n[r]).type)i[o]=il(i[o],t.name,e);else if(e==null)for(o in i)i[o]=il(i[o],t.name,null);return this},copy:function(){var t={},e=this._;for(var i in e)t[i]=e[i].slice();return new xn(t)},call:function(t,e){if((o=arguments.length-2)>0)for(var i=new Array(o),n=0,o,r;n<o;++n)i[n]=arguments[n+2];if(!this._.hasOwnProperty(t))throw new Error(`unknown type: `+t);for(r=this._[t],n=0,o=r.length;n<o;++n)r[n].value.apply(e,i)},apply:function(t,e,i){if(!this._.hasOwnProperty(t))throw new Error(`unknown type: `+t);for(var n=this._[t],o=0,r=n.length;o<r;++o)n[o].value.apply(e,i)}};function Cp(t,e){for(var i=0,n=t.length,o;i<n;++i)if((o=t[i]).name===e)return o.value}function il(t,e,i){for(var n=0,o=t.length;n<o;++n)if(t[n].name===e){t[n]=wp,t=t.slice(0,n).concat(t.slice(n+1));break}return i!=null&&t.push({name:e,value:i}),t}var Xt=0;var Pi=0;var bi=0;var ol=1e3;var yn;var ki;var Sn=0;var Rt=0;var Pn=0;var wi=typeof performance==`object`&&performance.now?performance:Date;var rl=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function kn(){return Rt||(rl(Ap),Rt=wi.now()+Pn)}function Ap(){Rt=0}function bn(){this._call=this._time=this._next=null}bn.prototype=qo.prototype={constructor:bn,restart:function(t,e,i){if(typeof t!=`function`)throw new TypeError(`callback is not a function`);i=(i==null?kn():+i)+(e==null?0:+e),!this._next&&ki!==this&&(ki?ki._next=this:yn=this,ki=this),this._call=t,this._time=i,$o()},stop:function(){this._call&&(this._call=null,this._time=1/0,$o())}};function qo(t,e,i){var n=new bn;return n.restart(t,e,i),n}function _p(){kn(),++Xt;for(var t=yn,e;t;)(e=Rt-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Xt}function nl(){Rt=(Sn=wi.now())+Pn,Xt=Pi=0;try{_p()}finally{Xt=0,Rp(),Rt=0}}function Ip(){var t=wi.now(),e=t-Sn;e>ol&&(Pn-=e,Sn=t)}function Rp(){for(var t,e=yn,i,n=1/0;e;)e._call?(n>e._time&&(n=e._time),t=e,e=e._next):(i=e._next,e._next=null,e=t?t._next=i:yn=i);ki=t,$o(n)}function $o(t){if(!Xt){Pi&&(Pi=clearTimeout(Pi));t-Rt>24?(t<1/0&&(Pi=setTimeout(nl,Math.ceil(t-wi.now()-Pn)+1)),bi&&(bi=clearInterval(bi))):(bi||(Sn=wi.now(),bi=setInterval(Ip,ol)),Xt=1,rl(nl))}}function Xo(t,e,i){var n=new bn;return e=e==null?0:+e,n.restart(o=>{n.stop(),t(o+e)},e,i),n}function Kt(t,e,i){t.prototype=e.prototype=i,i.constructor=t}function Ai(t,e){var i=Object.create(t.prototype);for(var n in e)i[n]=e[n];return i}function pt(){}var Ft=.7;var Zt=1/Ft;var jt=`\\s*([+-]?\\d+)\\s*`;var Ti=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`;var Ke=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`;var Dp=/^#([0-9a-f]{3,8})$/;var Lp=new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`);var zp=new RegExp(`^rgb\\(${Ke},${Ke},${Ke}\\)$`);var Fp=new RegExp(`^rgba\\(${jt},${jt},${jt},${Ti}\\)$`);var Ep=new RegExp(`^rgba\\(${Ke},${Ke},${Ke},${Ti}\\)$`);var Mp=new RegExp(`^hsl\\(${Ti},${Ke},${Ke}\\)$`);var Np=new RegExp(`^hsla\\(${Ti},${Ke},${Ke},${Ti}\\)$`);var sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Kt(pt,We,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:al,formatHex:al,formatHex8:Bp,formatHsl:Op,formatRgb:ll,toString:ll});function al(){return this.rgb().formatHex()}function Bp(){return this.rgb().formatHex8()}function Op(){return vl(this).formatHsl()}function ll(){return this.rgb().formatRgb()}function We(t){var e,i;return t=(t+``).trim().toLowerCase(),(e=Dp.exec(t))?(i=e[1].length,e=parseInt(e[1],16),i===6?ul(e):i===3?new ye(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):i===8?wn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):i===4?wn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Lp.exec(t))?new ye(e[1],e[2],e[3],1):(e=zp.exec(t))?new ye(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Fp.exec(t))?wn(e[1],e[2],e[3],e[4]):(e=Ep.exec(t))?wn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Mp.exec(t))?hl(e[1],e[2]/100,e[3]/100,1):(e=Np.exec(t))?hl(e[1],e[2]/100,e[3]/100,e[4]):sl.hasOwnProperty(t)?ul(sl[t]):t===`transparent`?new ye(NaN,NaN,NaN,0):null}function ul(t){return new ye(t>>16&255,t>>8&255,t&255,1)}function wn(t,e,i,n){return n<=0&&(t=e=i=NaN),new ye(t,e,i,n)}function Jo(t){return t instanceof pt||(t=We(t)),t?(t=t.rgb(),new ye(t.r,t.g,t.b,t.opacity)):new ye}function _i(t,e,i,n){return arguments.length===1?Jo(t):new ye(t,e,i,n??1)}function ye(t,e,i,n){this.r=+t,this.g=+e,this.b=+i,this.opacity=+n}Kt(ye,_i,Ai(pt,{brighter(t){return t=t==null?Zt:Math.pow(Zt,t),new ye(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Ft:Math.pow(Ft,t),new ye(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new ye(Lt(this.r),Lt(this.g),Lt(this.b),Cn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:dl,formatHex:dl,formatHex8:Up,formatRgb:cl,toString:cl}));function dl(){return`#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}`}function Up(){return`#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}${Dt((isNaN(this.opacity)?1:this.opacity)*255)}`}function cl(){let t=Cn(this.opacity);return`${t===1?`rgb(`:`rgba(`}${Lt(this.r)}, ${Lt(this.g)}, ${Lt(this.b)}${t===1?`)`:`, ${t})`}`}function Cn(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Lt(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function Dt(t){return t=Lt(t),(t<16?`0`:``)+t.toString(16)}function hl(t,e,i,n){return n<=0?t=e=i=NaN:i<=0||i>=1?t=e=NaN:e<=0&&(t=NaN),new Ge(t,e,i,n)}function vl(t){if(t instanceof Ge)return new Ge(t.h,t.s,t.l,t.opacity);if(t instanceof pt||(t=We(t)),!t)return new Ge;if(t instanceof Ge)return t;t=t.rgb();var e=t.r/255,i=t.g/255,n=t.b/255,o=Math.min(e,i,n),r=Math.max(e,i,n),s=NaN,a=r-o,l=(r+o)/2;return a?(e===r?s=(i-n)/a+(i<n)*6:i===r?s=(n-e)/a+2:s=(e-i)/a+4,a/=l<.5?r+o:2-r-o,s*=60):a=l>0&&l<1?0:s,new Ge(s,a,l,t.opacity)}function _n(t,e,i,n){return arguments.length===1?vl(t):new Ge(t,e,i,n??1)}function Ge(t,e,i,n){this.h=+t,this.s=+e,this.l=+i,this.opacity=+n}Kt(Ge,_n,Ai(pt,{brighter(t){return t=t==null?Zt:Math.pow(Zt,t),new Ge(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ft:Math.pow(Ft,t),new Ge(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,i=this.l,n=i+(i<.5?i:1-i)*e,o=2*i-n;return new ye(jo(t>=240?t-240:t+120,o,n),jo(t,o,n),jo(t<120?t+240:t-120,o,n),this.opacity)},clamp(){return new Ge(fl(this.h),Tn(this.s),Tn(this.l),Cn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let t=Cn(this.opacity);return`${t===1?`hsl(`:`hsla(`}${fl(this.h)}, ${Tn(this.s)*100}%, ${Tn(this.l)*100}%${t===1?`)`:`, ${t})`}`}}));function fl(t){return t=(t||0)%360,t<0?t+360:t}function Tn(t){return Math.max(0,Math.min(1,t||0))}function jo(t,e,i){return(t<60?e+(i-e)*t/60:t<180?i:t<240?e+(i-e)*(240-t)/60:e)*255}var xl=Math.PI/180;var yl=180/Math.PI;var An=18;var Sl=.96422;var bl=1;var Pl=.82521;var kl=4/29;var Yt=6/29;var wl=3*Yt*Yt;var Gp=Yt*Yt*Yt;function Tl(t){if(t instanceof Qe)return new Qe(t.l,t.a,t.b,t.opacity);if(t instanceof at)return Al(t);t instanceof ye||(t=Jo(t));var e=Qo(t.r),i=Qo(t.g),n=Qo(t.b),o=Yo((.2225045*e+.7168786*i+.0606169*n)/bl),r,s;return e===i&&i===n?r=s=o:(r=Yo((.4360747*e+.3850649*i+.1430804*n)/Sl),s=Yo((.0139322*e+.0971045*i+.7141733*n)/Pl)),new Qe(116*o-16,500*(r-o),200*(o-s),t.opacity)}function Cl(t,e,i,n){return arguments.length===1?Tl(t):new Qe(t,e,i,n??1)}function Qe(t,e,i,n){this.l=+t,this.a=+e,this.b=+i,this.opacity=+n}Kt(Qe,Cl,Ai(pt,{brighter(t){return new Qe(this.l+An*(t??1),this.a,this.b,this.opacity)},darker(t){return new Qe(this.l-An*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,i=isNaN(this.b)?t:t-this.b/200;return e=Sl*Zo(e),t=bl*Zo(t),i=Pl*Zo(i),new ye(Ko(3.1338561*e-1.6168667*t-.4906146*i),Ko(-.9787684*e+1.9161415*t+.033454*i),Ko(.0719453*e-.2289914*t+1.4052427*i),this.opacity)}}));function Yo(t){return t>Gp?Math.pow(t,1/3):t/wl+kl}function Zo(t){return t>Yt?t*t*t:wl*(t-kl)}function Ko(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function Qo(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Wp(t){if(t instanceof at)return new at(t.h,t.c,t.l,t.opacity);if(t instanceof Qe||(t=Tl(t)),t.a===0&&t.b===0)return new at(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*yl;return new at(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function In(t,e,i,n){return arguments.length===1?Wp(t):new at(t,e,i,n??1)}function at(t,e,i,n){this.h=+t,this.c=+e,this.l=+i,this.opacity=+n}function Al(t){if(isNaN(t.h))return new Qe(t.l,0,0,t.opacity);var e=t.h*xl;return new Qe(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Kt(at,In,Ai(pt,{brighter(t){return new at(this.h,this.c,this.l+An*(t??1),this.opacity)},darker(t){return new at(this.h,this.c,this.l-An*(t??1),this.opacity)},rgb(){return Al(this).rgb()}}));var _l=-.14861;var er=1.78277;var tr=-.29227;var Rn=-.90649;var Ci=1.97294;var pl=Ci*Rn;var ml=Ci*er;var gl=er*tr-Rn*_l;function Vp(t){if(t instanceof zt)return new zt(t.h,t.s,t.l,t.opacity);t instanceof ye||(t=Jo(t));var e=t.r/255,i=t.g/255,n=t.b/255,o=(gl*n+pl*e-ml*i)/(gl+pl-ml),r=n-o,s=(Ci*(i-o)-tr*r)/Rn,a=Math.sqrt(s*s+r*r)/(Ci*o*(1-o)),l=a?Math.atan2(s,r)*yl-120:NaN;return new zt(l<0?l+360:l,a,o,t.opacity)}function Dn(t,e,i,n){return arguments.length===1?Vp(t):new zt(t,e,i,n??1)}function zt(t,e,i,n){this.h=+t,this.s=+e,this.l=+i,this.opacity=+n}Kt(zt,Dn,Ai(pt,{brighter(t){return t=t==null?Zt:Math.pow(Zt,t),new zt(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ft:Math.pow(Ft,t),new zt(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*xl,e=+this.l,i=isNaN(this.s)?0:this.s*e*(1-e),n=Math.cos(t),o=Math.sin(t);return new ye(255*(e+i*(_l*n+er*o)),255*(e+i*(tr*n+Rn*o)),255*(e+i*(Ci*n)),this.opacity)}}));var zn=t=>()=>t;function Ll(t,e){return function(i){return t+i*e}}function qp(t,e,i){return t=Math.pow(t,i),e=Math.pow(e,i)-t,i=1/i,function(n){return Math.pow(t+n*e,i)}}function rr(t,e){var i=e-t;return i?Ll(t,i>180||i<-180?i-360*Math.round(i/360):i):zn(isNaN(t)?e:t)}function Xp(t){return(t=+t)==1?Re:function(e,i){return i-e?qp(e,i,t):zn(isNaN(e)?i:e)}}function Re(t,e){var i=e-t;return i?Ll(t,i):zn(isNaN(t)?e:t)}var Ii=(function t(e){var i=Xp(e);function n(o,r){var s=i((o=_i(o)).r,(r=_i(r)).r),a=i(o.g,r.g),l=i(o.b,r.b),u=Re(o.opacity,r.opacity);return function(d){return o.r=s(d),o.g=a(d),o.b=l(d),o.opacity=u(d),o+``}}return n.gamma=t,n})(1);function jp(t,e){e||(e=[]);var i=t?Math.min(e.length,t.length):0,n=e.slice(),o;return function(r){for(o=0;o<i;++o)n[o]=t[o]*(1-r)+e[o]*r;return n}}function Yp(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Zp(t,e){var i=e?e.length:0,n=t?Math.min(i,t.length):0,o=new Array(n),r=new Array(i),s=0;for(;s<n;++s)o[s]=Fn(t[s],e[s]);for(;s<i;++s)r[s]=e[s];return function(a){for(s=0;s<n;++s)r[s]=o[s](a);return r}}function Kp(t,e){var i=/* @__PURE__ */ new Date;return t=+t,e=+e,function(n){return i.setTime(t*(1-n)+e*n),i}}function ze(t,e){return t=+t,e=+e,function(i){return t*(1-i)+e*i}}function Qp(t,e){var i={},n={},o;(t===null||typeof t!=`object`)&&(t={}),(e===null||typeof e!=`object`)&&(e={});for(o in e)o in t?i[o]=Fn(t[o],e[o]):n[o]=e[o];return function(r){for(o in i)n[o]=i[o](r);return n}}var nr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;var ir=new RegExp(nr.source,`g`);function Jp(t){return function(){return t}}function em(t){return function(e){return t(e)+``}}function sr(t,e){var i=nr.lastIndex=ir.lastIndex=0,n,o,r,s=-1,a=[],l=[];for(t=t+``,e=e+``;(n=nr.exec(t))&&(o=ir.exec(e));)(r=o.index)>i&&(r=e.slice(i,r),a[s]?a[s]+=r:a[++s]=r),(n=n[0])===(o=o[0])?a[s]?a[s]+=o:a[++s]=o:(a[++s]=null,l.push({i:s,x:ze(n,o)})),i=ir.lastIndex;return i<e.length&&(r=e.slice(i),a[s]?a[s]+=r:a[++s]=r),a.length<2?l[0]?em(l[0].x):Jp(e):(e=l.length,function(u){for(var d=0,c;d<e;++d)a[(c=l[d]).i]=c.x(u);return a.join(``)})}function Fn(t,e){var i=typeof e,n;return e==null||i===`boolean`?zn(e):(i===`number`?ze:i===`string`?(n=We(e))?(e=n,Ii):sr:e instanceof We?Ii:e instanceof Date?Kp:Yp(e)?jp:Array.isArray(e)?Zp:typeof e.valueOf!=`function`&&typeof e.toString!=`function`||isNaN(e)?Qp:ze)(t,e)}function Fl(t,e){return t=+t,e=+e,function(i){return Math.round(t*(1-i)+e*i)}}var Il=180/Math.PI;var or={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function El(t,e,i,n,o,r){var s,a,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*i+e*n)&&(i-=t*l,n-=e*l),(a=Math.sqrt(i*i+n*n))&&(i/=a,n/=a,l/=a),t*n<e*i&&(t=-t,e=-e,l=-l,s=-s),{translateX:o,translateY:r,rotate:Math.atan2(e,t)*Il,skewX:Math.atan(l)*Il,scaleX:s,scaleY:a}}var Ln;function tm(t){let e=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(t+``);return e.isIdentity?or:El(e.a,e.b,e.c,e.d,e.e,e.f)}function im(t){return t==null||(Ln||(Ln=document.createElementNS(`http://www.w3.org/2000/svg`,`g`)),Ln.setAttribute(`transform`,t),!(t=Ln.transform.baseVal.consolidate()))?or:(t=t.matrix,El(t.a,t.b,t.c,t.d,t.e,t.f))}function Ml(t,e,i,n){function o(u){return u.length?u.pop()+` `:``}function r(u,d,c,h,p,m){if(u!==c||d!==h){var S=p.push(`translate(`,null,e,null,i);m.push({i:S-4,x:ze(u,c)},{i:S-2,x:ze(d,h)})}else(c||h)&&p.push(`translate(`+c+e+h+i)}function s(u,d,c,h){u!==d?(u-d>180?d+=360:d-u>180&&(u+=360),h.push({i:c.push(o(c)+`rotate(`,null,n)-2,x:ze(u,d)})):d&&c.push(o(c)+`rotate(`+d+n)}function a(u,d,c,h){u!==d?h.push({i:c.push(o(c)+`skewX(`,null,n)-2,x:ze(u,d)}):d&&c.push(o(c)+`skewX(`+d+n)}function l(u,d,c,h,p,m){if(u!==c||d!==h){var S=p.push(o(p)+`scale(`,null,`,`,null,`)`);m.push({i:S-4,x:ze(u,c)},{i:S-2,x:ze(d,h)})}else(c!==1||h!==1)&&p.push(o(p)+`scale(`+c+`,`+h+`)`)}return function(u,d){var c=[],h=[];return u=t(u),d=t(d),r(u.translateX,u.translateY,d.translateX,d.translateY,c,h),s(u.rotate,d.rotate,c,h),a(u.skewX,d.skewX,c,h),l(u.scaleX,u.scaleY,d.scaleX,d.scaleY,c,h),u=d=null,function(p){for(var m=-1,S=h.length,C;++m<S;)c[(C=h[m]).i]=C.x(p);return c.join(``)}}}var Nl=Ml(tm,`px, `,`px)`,`deg)`);var Bl=Ml(im,`, `,`)`,`)`);var nm=1e-12;function Rl(t){return((t=Math.exp(t))+1/t)/2}function om(t){return((t=Math.exp(t))-1/t)/2}function rm(t){return((t=Math.exp(2*t))-1)/(t+1)}var Ol=(function t(e,i,n){function o(r,s){var a=r[0],l=r[1],u=r[2],d=s[0],c=s[1],h=s[2],p=d-a,m=c-l,S=p*p+m*m,C,P;if(S<nm)P=Math.log(h/u)/e,C=function(_){return[a+_*p,l+_*m,u*Math.exp(e*_*P)]};else{var R=Math.sqrt(S),T=(h*h-u*u+n*S)/(2*u*i*R),v=(h*h-u*u-n*S)/(2*h*i*R),y=Math.log(Math.sqrt(T*T+1)-T);P=(Math.log(Math.sqrt(v*v+1)-v)-y)/e,C=function(_){var D=_*P,B=Rl(y),U=u/(i*R)*(B*rm(e*D+y)-om(y));return[a+U*p,l+U*m,u*B/Rl(e*D+y)]}}return C.duration=Math.abs(P)*1e3*e/Math.SQRT2,C}return o.rho=function(r){var s=Math.max(.001,+r),a=s*s;return t(s,a,a*a)},o})(Math.SQRT2,2,4);function Wl(t){return(function e(i){i=+i;function n(o,r){var s=t((o=Dn(o)).h,(r=Dn(r)).h),a=Re(o.s,r.s),l=Re(o.l,r.l),u=Re(o.opacity,r.opacity);return function(d){return o.h=s(d),o.s=a(d),o.l=l(Math.pow(d,i)),o.opacity=u(d),o+``}}return n.gamma=e,n})(1)}Wl(rr);Wl(Re);var ar=t=>+t;function lr(t){return t*t}function ur(t){return t*(2-t)}function dr(t){return((t*=2)<=1?t*t:--t*(2-t)+1)/2}function Hl(t){return t*t*t}function $l(t){return--t*t*t+1}function En(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var cr=3;(function t(e){e=+e;function i(n){return Math.pow(n,e)}return i.exponent=t,i})(cr);(function t(e){e=+e;function i(n){return 1-Math.pow(1-n,e)}return i.exponent=t,i})(cr);(function t(e){e=+e;function i(n){return((n*=2)<=1?Math.pow(n,e):2-Math.pow(2-n,e))/2}return i.exponent=t,i})(cr);var ql=Math.PI;var Xl=ql/2;function jl(t){return+t==1?1:1-Math.cos(t*Xl)}function Yl(t){return Math.sin(t*Xl)}function Zl(t){return(1-Math.cos(ql*t))/2}function mt(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}function Kl(t){return mt(1-+t)}function Ql(t){return 1-mt(t)}function Jl(t){return((t*=2)<=1?mt(1-t):2-mt(t-1))/2}function eu(t){return 1-Math.sqrt(1-t*t)}function tu(t){return Math.sqrt(1- --t*t)}function iu(t){return((t*=2)<=1?1-Math.sqrt(1-t*t):Math.sqrt(1-(t-=2)*t)+1)/2}var Vl=4/11;1/Vl/Vl;var hr=1.70158;(function t(e){e=+e;function i(n){return(n=+n)*n*(e*(n-1)+n)}return i.overshoot=t,i})(hr);(function t(e){e=+e;function i(n){return--n*n*((n+1)*e+n)+1}return i.overshoot=t,i})(hr);(function t(e){e=+e;function i(n){return((n*=2)<1?n*n*((e+1)*n-e):(n-=2)*n*((e+1)*n+e)+2)/2}return i.overshoot=t,i})(hr);var Qt=2*Math.PI;var fr=1;var pr=.3;(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=Qt);function o(r){return e*mt(- --r)*Math.sin((n-r)/i)}return o.amplitude=function(r){return t(r,i*Qt)},o.period=function(r){return t(e,r)},o})(fr,pr);(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=Qt);function o(r){return 1-e*mt(r=+r)*Math.sin((r+n)/i)}return o.amplitude=function(r){return t(r,i*Qt)},o.period=function(r){return t(e,r)},o})(fr,pr);(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=Qt);function o(r){return((r=r*2-1)<0?e*mt(-r)*Math.sin((n-r)/i):2-e*mt(r)*Math.sin((n+r)/i))/2}return o.amplitude=function(r){return t(r,i*Qt)},o.period=function(r){return t(e,r)},o})(fr,pr);var sm=It(`start`,`end`,`cancel`,`interrupt`);var am=[];var ru=0;var nu=1;var mr=2;var Mn=3;var ou=4;var gr=5;var Nn=6;function Bn(t,e,i,n,o,r){var s=t.__transition;if(!s)t.__transition={};else if(i in s)return;lm(t,i,{name:e,index:n,group:o,on:sm,tween:am,time:r.time,delay:r.delay,duration:r.duration,ease:r.ease,timer:null,state:ru})}function vr(t,e){var i=Ve(t,e);if(i.state>ru)throw new Error(`too late; already scheduled`);return i}function Je(t,e){var i=Ve(t,e);if(i.state>Mn)throw new Error(`too late; already running`);return i}function Ve(t,e){var i=t.__transition;if(!i||!(i=i[e]))throw new Error(`transition not found`);return i}function lm(t,e,i){var n=t.__transition,o;n[e]=i,i.timer=qo(r,0,i.time);function r(u){i.state=nu,i.timer.restart(s,i.delay,i.time),i.delay<=u&&s(u-i.delay)}function s(u){var d,c,h,p;if(i.state!==nu)return l();for(d in n)if(p=n[d],p.name===i.name){if(p.state===Mn)return Xo(s);p.state===ou?(p.state=Nn,p.timer.stop(),p.on.call(`interrupt`,t,t.__data__,p.index,p.group),delete n[d]):+d<e&&(p.state=Nn,p.timer.stop(),p.on.call(`cancel`,t,t.__data__,p.index,p.group),delete n[d])}if(Xo(function(){i.state===Mn&&(i.state=ou,i.timer.restart(a,i.delay,i.time),a(u))}),i.state=mr,i.on.call(`start`,t,t.__data__,i.index,i.group),i.state===mr){for(i.state=Mn,o=new Array(h=i.tween.length),d=0,c=-1;d<h;++d)(p=i.tween[d].value.call(t,t.__data__,i.index,i.group))&&(o[++c]=p);o.length=c+1}}function a(u){for(var d=u<i.duration?i.ease.call(null,u/i.duration):(i.timer.restart(l),i.state=gr,1),c=-1,h=o.length;++c<h;)o[c].call(t,d);i.state===gr&&(i.on.call(`end`,t,t.__data__,i.index,i.group),l())}function l(){i.state=Nn,i.timer.stop(),delete n[e];for(var u in n)return;delete t.__transition}}function Ri(t,e){var i=t.__transition,n,o,r=!0,s;if(i){e=e==null?null:e+``;for(s in i){if((n=i[s]).name!==e){r=!1;continue}o=n.state>mr&&n.state<gr,n.state=Nn,n.timer.stop(),n.on.call(o?`interrupt`:`cancel`,t,t.__data__,n.index,n.group),delete i[s]}r&&delete t.__transition}}function um(t){return this.each(function(){Ri(this,t)})}function dm(t,e){var i,n;return function(){var o=Je(this,t),r=o.tween;if(r!==i){n=i=r;for(var s=0,a=n.length;s<a;++s)if(n[s].name===e){n=n.slice(),n.splice(s,1);break}}o.tween=n}}function cm(t,e,i){var n,o;if(typeof i!=`function`)throw new Error;return function(){var r=Je(this,t),s=r.tween;if(s!==n){o=(n=s).slice();for(var a={name:e,value:i},l=0,u=o.length;l<u;++l)if(o[l].name===e){o[l]=a;break}l===u&&o.push(a)}r.tween=o}}function hm(t,e){var i=this._id;if(t+=``,arguments.length<2){for(var n=Ve(this.node(),i).tween,o=0,r=n.length,s;o<r;++o)if((s=n[o]).name===t)return s.value;return null}return this.each((e==null?dm:cm)(i,t,e))}function xr(t,e,i){var n=t._id;return t.each(function(){var o=Je(this,n);(o.value||(o.value={}))[e]=i.apply(this,arguments)}),function(o){return Ve(o,n).value[e]}}function su(t,e){var i;return(typeof e==`number`?ze:e instanceof We?Ii:(i=We(e))?(e=i,Ii):sr)(t,e)}function fm(t){return function(){this.removeAttribute(t)}}function pm(t){return function(){this.removeAttributeNS(t.space,t.local)}}function mm(t,e,i){var n,o=i+``,r;return function(){var s=this.getAttribute(t);return s===o?null:s===n?r:r=e(n=s,i)}}function gm(t,e,i){var n,o=i+``,r;return function(){var s=this.getAttributeNS(t.space,t.local);return s===o?null:s===n?r:r=e(n=s,i)}}function vm(t,e,i){var n,o,r;return function(){var s,a=i(this),l;return a==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=a+``,s===l?null:s===n&&l===o?r:(o=l,r=e(n=s,a)))}}function xm(t,e,i){var n,o,r;return function(){var s,a=i(this),l;return a==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=a+``,s===l?null:s===n&&l===o?r:(o=l,r=e(n=s,a)))}}function ym(t,e){var i=Si(t),n=i===`transform`?Bl:su;return this.attrTween(t,typeof e==`function`?(i.local?xm:vm)(i,n,xr(this,`attr.`+t,e)):e==null?(i.local?pm:fm)(i):(i.local?gm:mm)(i,n,e))}function Sm(t,e){return function(i){this.setAttribute(t,e.call(this,i))}}function bm(t,e){return function(i){this.setAttributeNS(t.space,t.local,e.call(this,i))}}function Pm(t,e){var i,n;function o(){var r=e.apply(this,arguments);return r!==n&&(i=(n=r)&&bm(t,r)),i}return o._value=e,o}function km(t,e){var i,n;function o(){var r=e.apply(this,arguments);return r!==n&&(i=(n=r)&&Sm(t,r)),i}return o._value=e,o}function wm(t,e){var i=`attr.`+t;if(arguments.length<2)return(i=this.tween(i))&&i._value;if(e==null)return this.tween(i,null);if(typeof e!=`function`)throw new Error;var n=Si(t);return this.tween(i,(n.local?Pm:km)(n,e))}function Tm(t,e){return function(){vr(this,t).delay=+e.apply(this,arguments)}}function Cm(t,e){return e=+e,function(){vr(this,t).delay=e}}function Am(t){var e=this._id;return arguments.length?this.each((typeof t==`function`?Tm:Cm)(e,t)):Ve(this.node(),e).delay}function _m(t,e){return function(){Je(this,t).duration=+e.apply(this,arguments)}}function Im(t,e){return e=+e,function(){Je(this,t).duration=e}}function Rm(t){var e=this._id;return arguments.length?this.each((typeof t==`function`?_m:Im)(e,t)):Ve(this.node(),e).duration}function Dm(t,e){if(typeof e!=`function`)throw new Error;return function(){Je(this,t).ease=e}}function Lm(t){var e=this._id;return arguments.length?this.each(Dm(e,t)):Ve(this.node(),e).ease}function zm(t,e){return function(){var i=e.apply(this,arguments);if(typeof i!=`function`)throw new Error;Je(this,t).ease=i}}function Fm(t){if(typeof t!=`function`)throw new Error;return this.each(zm(this._id,t))}function Em(t){typeof t!=`function`&&(t=Vo(t));for(var e=this._groups,i=e.length,n=new Array(i),o=0;o<i;++o)for(var r=e[o],s=r.length,a=n[o]=[],l,u=0;u<s;++u)(l=r[u])&&t.call(l,l.__data__,u,r)&&a.push(l);return new ut(n,this._parents,this._name,this._id)}function Mm(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,i=t._groups,n=e.length,o=i.length,r=Math.min(n,o),s=new Array(n),a=0;a<r;++a)for(var l=e[a],u=i[a],d=l.length,c=s[a]=new Array(d),h,p=0;p<d;++p)(h=l[p]||u[p])&&(c[p]=h);for(;a<n;++a)s[a]=e[a];return new ut(s,this._parents,this._name,this._id)}function Nm(t){return(t+``).trim().split(/^|\s+/).every(function(e){var i=e.indexOf(`.`);return i>=0&&(e=e.slice(0,i)),!e||e===`start`})}function Bm(t,e,i){var n,o,r=Nm(e)?vr:Je;return function(){var s=r(this,t),a=s.on;a!==n&&(o=(n=a).copy()).on(e,i),s.on=o}}function Om(t,e){var i=this._id;return arguments.length<2?Ve(this.node(),i).on.on(t):this.each(Bm(i,t,e))}function Um(t){return function(){var e=this.parentNode;for(var i in this.__transition)if(+i!==t)return;e&&e.removeChild(this)}}function Gm(){return this.on(`end.remove`,Um(this._id))}function Wm(t){var e=this._name,i=this._id;typeof t!=`function`&&(t=vn(t));for(var n=this._groups,o=n.length,r=new Array(o),s=0;s<o;++s)for(var a=n[s],l=a.length,u=r[s]=new Array(l),d,c,h=0;h<l;++h)(d=a[h])&&(c=t.call(d,d.__data__,h,a))&&(`__data__`in d&&(c.__data__=d.__data__),u[h]=c,Bn(u[h],e,i,h,u,Ve(d,i)));return new ut(r,this._parents,e,i)}function Vm(t){var e=this._name,i=this._id;typeof t!=`function`&&(t=Wo(t));for(var n=this._groups,o=n.length,r=[],s=[],a=0;a<o;++a)for(var l=n[a],u=l.length,d,c=0;c<u;++c)if(d=l[c]){for(var h=t.call(d,d.__data__,c,l),p,m=Ve(d,i),S=0,C=h.length;S<C;++S)(p=h[S])&&Bn(p,e,i,S,h,m);r.push(h),s.push(d)}return new ut(r,s,e,i)}var Hm=_t.prototype.constructor;function $m(){return new Hm(this._groups,this._parents)}function qm(t,e){var i,n,o;return function(){var r=At(this,t),s=(this.style.removeProperty(t),At(this,t));return r===s?null:r===i&&s===n?o:o=e(i=r,n=s)}}function au(t){return function(){this.style.removeProperty(t)}}function Xm(t,e,i){var n,o=i+``,r;return function(){var s=At(this,t);return s===o?null:s===n?r:r=e(n=s,i)}}function jm(t,e,i){var n,o,r;return function(){var s=At(this,t),a=i(this),l=a+``;return a??(l=a=(this.style.removeProperty(t),At(this,t))),s===l?null:s===n&&l===o?r:(o=l,r=e(n=s,a))}}function Ym(t,e){var i,n,o,r=`style.`+e,s=`end.`+r,a;return function(){var l=Je(this,t),u=l.on,d=l.value[r]==null?a||(a=au(e)):void 0;(u!==i||o!==d)&&(n=(i=u).copy()).on(s,o=d),l.on=n}}function Zm(t,e,i){var n=(t+=``)==`transform`?Nl:su;return e==null?this.styleTween(t,qm(t,n)).on(`end.style.`+t,au(t)):typeof e==`function`?this.styleTween(t,jm(t,n,xr(this,`style.`+t,e))).each(Ym(this._id,t)):this.styleTween(t,Xm(t,n,e),i).on(`end.style.`+t,null)}function Km(t,e,i){return function(n){this.style.setProperty(t,e.call(this,n),i)}}function Qm(t,e,i){var n,o;function r(){var s=e.apply(this,arguments);return s!==o&&(n=(o=s)&&Km(t,s,i)),n}return r._value=e,r}function Jm(t,e,i){var n=`style.`+(t+=``);if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!=`function`)throw new Error;return this.tween(n,Qm(t,e,i??``))}function eg(t){return function(){this.textContent=t}}function tg(t){return function(){var e=t(this);this.textContent=e??``}}function ig(t){return this.tween(`text`,typeof t==`function`?tg(xr(this,`text`,t)):eg(t==null?``:t+``))}function ng(t){return function(e){this.textContent=t.call(this,e)}}function og(t){var e,i;function n(){var o=t.apply(this,arguments);return o!==i&&(e=(i=o)&&ng(o)),e}return n._value=t,n}function rg(t){var e=`text`;if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!=`function`)throw new Error;return this.tween(e,og(t))}function sg(){for(var t=this._name,e=this._id,i=lu(),n=this._groups,o=n.length,r=0;r<o;++r)for(var s=n[r],a=s.length,l,u=0;u<a;++u)if(l=s[u]){var d=Ve(l,e);Bn(l,t,i,u,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new ut(n,this._parents,t,i)}function ag(){var t,e,i=this,n=i._id,o=i.size();return new Promise(function(r,s){var a={value:s},l={value:function(){--o===0&&r()}};i.each(function(){var u=Je(this,n),d=u.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(a),e._.interrupt.push(a),e._.end.push(l)),u.on=e}),o===0&&r()})}var lg=0;function ut(t,e,i,n){this._groups=t,this._parents=e,this._name=i,this._id=n}function ug(t){return _t().transition(t)}function lu(){return++lg}var lt=_t.prototype;ut.prototype=ug.prototype={constructor:ut,select:Wm,selectAll:Vm,selectChild:lt.selectChild,selectChildren:lt.selectChildren,filter:Em,merge:Mm,selection:$m,transition:sg,call:lt.call,nodes:lt.nodes,node:lt.node,size:lt.size,empty:lt.empty,each:lt.each,on:Om,attr:ym,attrTween:wm,style:Zm,styleTween:Jm,text:ig,textTween:rg,remove:Gm,tween:hm,delay:Am,duration:Rm,ease:Lm,easeVarying:Fm,end:ag,[Symbol.iterator]:lt[Symbol.iterator]};var dg={time:null,delay:0,duration:250,ease:En};function cg(t,e){for(var i;!(i=t.__transition)||!(i=i[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return i}function hg(t){var e,i;t instanceof ut?(e=t._id,t=t._name):(e=lu(),(i=dg).time=kn(),t=t==null?null:t+``);for(var n=this._groups,o=n.length,r=0;r<o;++r)for(var s=n[r],a=s.length,l,u=0;u<a;++u)(l=s[u])&&Bn(l,t,e,u,s,i||cg(l,e));return new ut(n,this._parents,t,e)}_t.prototype.interrupt=um;_t.prototype.transition=hg;var fg={passive:!1};var Di={capture:!0,passive:!1};function yr(t){t.stopImmediatePropagation()}function Jt(t){t.preventDefault(),t.stopImmediatePropagation()}function br(t){var e=t.document.documentElement,i=pe(t).on(`dragstart.drag`,Jt,Di);`onselectstart`in e?i.on(`selectstart.drag`,Jt,Di):(e.__noselect=e.style.MozUserSelect,e.style.MozUserSelect=`none`)}function Pr(t,e){var i=t.document.documentElement,n=pe(t).on(`dragstart.drag`,null);e&&(n.on(`click.drag`,Jt,Di),setTimeout(function(){n.on(`click.drag`,null)},0)),`onselectstart`in i?n.on(`selectstart.drag`,null):(i.style.MozUserSelect=i.__noselect,delete i.__noselect)}var On=t=>()=>t;function Sr(t,{sourceEvent:e,subject:i,target:n,identifier:o,active:r,x:s,y:a,dx:l,dy:u,dispatch:d}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},subject:{value:i,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:r,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:d}})}Sr.prototype.on=function(){var t=this._.on.apply(this._,arguments);return t===this._?this:t};function pg(t){return!t.ctrlKey&&!t.button}function mg(){return this.parentNode}function gg(t,e){return e??{x:t.x,y:t.y}}function vg(){return navigator.maxTouchPoints||`ontouchstart`in this}function uu(){var t=pg,e=mg,i=gg,n=vg,o={},r=It(`start`,`drag`,`end`),s=0,a,l,u,d,c=0;function h(v){v.on(`mousedown.drag`,p).filter(n).on(`touchstart.drag`,C).on(`touchmove.drag`,P,fg).on(`touchend.drag touchcancel.drag`,R).style(`touch-action`,`none`).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}function p(v,y){if(!(d||!t.call(this,v,y))){var w=T(this,e.call(this,v,y),v,y,`mouse`);w&&(pe(v.view).on(`mousemove.drag`,m,Di).on(`mouseup.drag`,S,Di),br(v.view),yr(v),u=!1,a=v.clientX,l=v.clientY,w(`start`,v))}}function m(v){if(Jt(v),!u){var y=v.clientX-a,w=v.clientY-l;u=y*y+w*w>c}o.mouse(`drag`,v)}function S(v){pe(v.view).on(`mousemove.drag mouseup.drag`,null),Pr(v.view,u),Jt(v),o.mouse(`end`,v)}function C(v,y){if(t.call(this,v,y)){var w=v.changedTouches,_=e.call(this,v,y),D=w.length,B=0,U;for(;B<D;++B)(U=T(this,_,v,y,w[B].identifier,w[B]))&&(yr(v),U(`start`,v,w[B]))}}function P(v){var y=v.changedTouches,w=y.length,_=0,D;for(;_<w;++_)(D=o[y[_].identifier])&&(Jt(v),D(`drag`,v,y[_]))}function R(v){var y=v.changedTouches,w=y.length,_,D;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),_=0;_<w;++_)(D=o[y[_].identifier])&&(yr(v),D(`end`,v,y[_]))}function T(v,y,w,_,D,B){var U=r.copy(),j=Ue(B||w,y),N,X,x;if((x=i.call(v,new Sr(`beforestart`,{sourceEvent:w,target:h,identifier:D,active:s,x:j[0],y:j[1],dx:0,dy:0,dispatch:U}),_))!=null)return N=x.x-j[0]||0,X=x.y-j[1]||0,function z(I,E,H){var $=j,W;switch(I){case`start`:o[D]=z,W=s++;break;case`end`:delete o[D],--s;case`drag`:j=Ue(H||E,y),W=s}U.call(I,v,new Sr(I,{sourceEvent:E,subject:x,target:h,identifier:D,active:W,x:j[0]+N,y:j[1]+X,dx:j[0]-$[0],dy:j[1]-$[1],dispatch:U}),_)}}return h.filter=function(v){return arguments.length?(t=typeof v==`function`?v:On(!!v),h):t},h.container=function(v){return arguments.length?(e=typeof v==`function`?v:On(v),h):e},h.subject=function(v){return arguments.length?(i=typeof v==`function`?v:On(v),h):i},h.touchable=function(v){return arguments.length?(n=typeof v==`function`?v:On(!!v),h):n},h.on=function(){var v=r.on.apply(r,arguments);return v===r?h:v},h.clickDistance=function(v){return arguments.length?(c=(v=+v)*v,h):Math.sqrt(c)},h}var Un=t=>()=>t;function xg(t,{sourceEvent:e,target:i,transform:n,dispatch:o}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},target:{value:i,enumerable:!0,configurable:!0},transform:{value:n,enumerable:!0,configurable:!0},_:{value:o}})}function dt(t,e,i){this.k=t,this.x=e,this.y=i}dt.prototype={constructor:dt,scale:function(t){return t===1?this:new dt(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new dt(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return`translate(`+this.x+`,`+this.y+`) scale(`+this.k+`)`}};var gt=new dt(1,0,0);yg.prototype=dt.prototype;function yg(t){for(;!t.__zoom;)if(!(t=t.parentNode))return gt;return t.__zoom}function kr(t){t.stopImmediatePropagation()}function Li(t){t.preventDefault(),t.stopImmediatePropagation()}function Sg(t){return(!t.ctrlKey||t.type===`wheel`)&&!t.button}function bg(){var t=this;return t instanceof SVGElement?(t=t.ownerSVGElement||t,t.hasAttribute(`viewBox`)?(t=t.viewBox.baseVal,[[t.x,t.y],[t.x+t.width,t.y+t.height]]):[[0,0],[t.width.baseVal.value,t.height.baseVal.value]]):[[0,0],[t.clientWidth,t.clientHeight]]}function du(){return this.__zoom||gt}function Pg(t){return-t.deltaY*(t.deltaMode===1?.05:t.deltaMode?1:.002)*(t.ctrlKey?10:1)}function kg(){return navigator.maxTouchPoints||`ontouchstart`in this}function wg(t,e,i){var n=t.invertX(e[0][0])-i[0][0],o=t.invertX(e[1][0])-i[1][0],r=t.invertY(e[0][1])-i[0][1],s=t.invertY(e[1][1])-i[1][1];return t.translate(o>n?(n+o)/2:Math.min(0,n)||Math.max(0,o),s>r?(r+s)/2:Math.min(0,r)||Math.max(0,s))}function cu(){var t=Sg,e=bg,i=wg,n=Pg,o=kg,r=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=Ol,u=It(`start`,`zoom`,`end`),d,c,h,p=500,m=150,S=0,C=10;function P(x){x.property(`__zoom`,du).on(`wheel.zoom`,D,{passive:!1}).on(`mousedown.zoom`,B).on(`dblclick.zoom`,U).filter(o).on(`touchstart.zoom`,j).on(`touchmove.zoom`,N).on(`touchend.zoom touchcancel.zoom`,X).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}P.transform=function(x,z,I,E){var H=x.selection?x.selection():x;H.property(`__zoom`,du),x!==H?y(x,z,I,E):H.interrupt().each(function(){w(this,arguments).event(E).start().zoom(null,typeof z==`function`?z.apply(this,arguments):z).end()})},P.scaleBy=function(x,z,I,E){P.scaleTo(x,function(){return this.__zoom.k*(typeof z==`function`?z.apply(this,arguments):z)},I,E)},P.scaleTo=function(x,z,I,E){P.transform(x,function(){var H=e.apply(this,arguments),$=this.__zoom,W=I==null?v(H):typeof I==`function`?I.apply(this,arguments):I,ee=$.invert(W),ae=typeof z==`function`?z.apply(this,arguments):z;return i(T(R($,ae),W,ee),H,s)},I,E)},P.translateBy=function(x,z,I,E){P.transform(x,function(){return i(this.__zoom.translate(typeof z==`function`?z.apply(this,arguments):z,typeof I==`function`?I.apply(this,arguments):I),e.apply(this,arguments),s)},null,E)},P.translateTo=function(x,z,I,E,H){P.transform(x,function(){var $=e.apply(this,arguments),W=this.__zoom,ee=E==null?v($):typeof E==`function`?E.apply(this,arguments):E;return i(gt.translate(ee[0],ee[1]).scale(W.k).translate(typeof z==`function`?-z.apply(this,arguments):-z,typeof I==`function`?-I.apply(this,arguments):-I),$,s)},E,H)};function R(x,z){return z=Math.max(r[0],Math.min(r[1],z)),z===x.k?x:new dt(z,x.x,x.y)}function T(x,z,I){var E=z[0]-I[0]*x.k,H=z[1]-I[1]*x.k;return E===x.x&&H===x.y?x:new dt(x.k,E,H)}function v(x){return[(+x[0][0]+ +x[1][0])/2,(+x[0][1]+ +x[1][1])/2]}function y(x,z,I,E){x.on(`start.zoom`,function(){w(this,arguments).event(E).start()}).on(`interrupt.zoom end.zoom`,function(){w(this,arguments).event(E).end()}).tween(`zoom`,function(){var H=this,$=arguments,W=w(H,$).event(E),ee=e.apply(H,$),ae=I==null?v(ee):typeof I==`function`?I.apply(H,$):I,Se=Math.max(ee[1][0]-ee[0][0],ee[1][1]-ee[0][1]),le=H.__zoom,Ce=typeof z==`function`?z.apply(H,$):z,_e=l(le.invert(ae).concat(Se/le.k),Ce.invert(ae).concat(Se/Ce.k));return function(Pe){if(Pe===1)Pe=Ce;else{var Ie=_e(Pe),ne=Se/Ie[2];Pe=new dt(ne,ae[0]-Ie[0]*ne,ae[1]-Ie[1]*ne)}W.zoom(null,Pe)}})}function w(x,z,I){return!I&&x.__zooming||new _(x,z)}function _(x,z){this.that=x,this.args=z,this.active=0,this.sourceEvent=null,this.extent=e.apply(x,z),this.taps=0}_.prototype={event:function(x){return x&&(this.sourceEvent=x),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit(`start`)),this},zoom:function(x,z){return this.mouse&&x!==`mouse`&&(this.mouse[1]=z.invert(this.mouse[0])),this.touch0&&x!==`touch`&&(this.touch0[1]=z.invert(this.touch0[0])),this.touch1&&x!==`touch`&&(this.touch1[1]=z.invert(this.touch1[0])),this.that.__zoom=z,this.emit(`zoom`),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit(`end`)),this},emit:function(x){var z=pe(this.that).datum();u.call(x,this.that,new xg(x,{sourceEvent:this.sourceEvent,target:P,transform:this.that.__zoom,dispatch:u}),z)}};function D(x,...z){if(!t.apply(this,arguments))return;var I=w(this,z).event(x),E=this.__zoom,H=Math.max(r[0],Math.min(r[1],E.k*Math.pow(2,n.apply(this,arguments)))),$=Ue(x);if(I.wheel)(I.mouse[0][0]!==$[0]||I.mouse[0][1]!==$[1])&&(I.mouse[1]=E.invert(I.mouse[0]=$)),clearTimeout(I.wheel);else{if(E.k===H)return;I.mouse=[$,E.invert($)],Ri(this),I.start()}Li(x),I.wheel=setTimeout(W,m),I.zoom(`mouse`,i(T(R(E,H),I.mouse[0],I.mouse[1]),I.extent,s));function W(){I.wheel=null,I.end()}}function B(x,...z){if(h||!t.apply(this,arguments))return;var I=x.currentTarget,E=w(this,z,!0).event(x),H=pe(x.view).on(`mousemove.zoom`,ae,!0).on(`mouseup.zoom`,Se,!0),$=Ue(x,I),W=x.clientX,ee=x.clientY;br(x.view),kr(x),E.mouse=[$,this.__zoom.invert($)],Ri(this),E.start();function ae(le){if(Li(le),!E.moved){var Ce=le.clientX-W,_e=le.clientY-ee;E.moved=Ce*Ce+_e*_e>S}E.event(le).zoom(`mouse`,i(T(E.that.__zoom,E.mouse[0]=Ue(le,I),E.mouse[1]),E.extent,s))}function Se(le){H.on(`mousemove.zoom mouseup.zoom`,null),Pr(le.view,E.moved),Li(le),E.event(le).end()}}function U(x,...z){if(t.apply(this,arguments)){var I=this.__zoom,E=Ue(x.changedTouches?x.changedTouches[0]:x,this),H=I.invert(E),$=I.k*(x.shiftKey?.5:2),W=i(T(R(I,$),E,H),e.apply(this,z),s);Li(x),a>0?pe(this).transition().duration(a).call(y,W,E,x):pe(this).call(P.transform,W,E,x)}}function j(x,...z){if(t.apply(this,arguments)){var I=x.touches,E=I.length,H=w(this,z,x.changedTouches.length===E).event(x),$,W,ee,ae;for(kr(x),W=0;W<E;++W)ee=I[W],ae=Ue(ee,this),ae=[ae,this.__zoom.invert(ae),ee.identifier],H.touch0?!H.touch1&&H.touch0[2]!==ae[2]&&(H.touch1=ae,H.taps=0):(H.touch0=ae,$=!0,H.taps=1+!!d);d&&(d=clearTimeout(d)),$&&(H.taps<2&&(c=ae[0],d=setTimeout(function(){d=null},p)),Ri(this),H.start())}}function N(x,...z){if(this.__zooming){var I=w(this,z).event(x),E=x.changedTouches,H=E.length,$,W,ee,ae;for(Li(x),$=0;$<H;++$)W=E[$],ee=Ue(W,this),I.touch0&&I.touch0[2]===W.identifier?I.touch0[0]=ee:I.touch1&&I.touch1[2]===W.identifier&&(I.touch1[0]=ee);if(W=I.that.__zoom,I.touch1){var Se=I.touch0[0],le=I.touch0[1],Ce=I.touch1[0],_e=I.touch1[1],Pe=(Pe=Ce[0]-Se[0])*Pe+(Pe=Ce[1]-Se[1])*Pe,Ie=(Ie=_e[0]-le[0])*Ie+(Ie=_e[1]-le[1])*Ie;W=R(W,Math.sqrt(Pe/Ie)),ee=[(Se[0]+Ce[0])/2,(Se[1]+Ce[1])/2],ae=[(le[0]+_e[0])/2,(le[1]+_e[1])/2]}else if(I.touch0)ee=I.touch0[0],ae=I.touch0[1];else return;I.zoom(`touch`,i(T(W,ee,ae),I.extent,s))}}function X(x,...z){if(this.__zooming){var I=w(this,z).event(x),E=x.changedTouches,H=E.length,$,W;for(kr(x),h&&clearTimeout(h),h=setTimeout(function(){h=null},p),$=0;$<H;++$)W=E[$],I.touch0&&I.touch0[2]===W.identifier?delete I.touch0:I.touch1&&I.touch1[2]===W.identifier&&delete I.touch1;if(I.touch1&&!I.touch0&&(I.touch0=I.touch1,delete I.touch1),I.touch0)I.touch0[1]=this.__zoom.invert(I.touch0[0]);else if(I.end(),I.taps===2&&(W=Ue(W,this),Math.hypot(c[0]-W[0],c[1]-W[1])<C)){var ee=pe(this).on(`dblclick.zoom`);ee&&ee.apply(this,arguments)}}}return P.wheelDelta=function(x){return arguments.length?(n=typeof x==`function`?x:Un(+x),P):n},P.filter=function(x){return arguments.length?(t=typeof x==`function`?x:Un(!!x),P):t},P.touchable=function(x){return arguments.length?(o=typeof x==`function`?x:Un(!!x),P):o},P.extent=function(x){return arguments.length?(e=typeof x==`function`?x:Un([[+x[0][0],+x[0][1]],[+x[1][0],+x[1][1]]]),P):e},P.scaleExtent=function(x){return arguments.length?(r[0]=+x[0],r[1]=+x[1],P):[r[0],r[1]]},P.translateExtent=function(x){return arguments.length?(s[0][0]=+x[0][0],s[1][0]=+x[1][0],s[0][1]=+x[0][1],s[1][1]=+x[1][1],P):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},P.constrain=function(x){return arguments.length?(i=x,P):i},P.duration=function(x){return arguments.length?(a=+x,P):a},P.interpolate=function(x){return arguments.length?(l=x,P):l},P.on=function(){var x=u.on.apply(u,arguments);return x===u?P:x},P.clickDistance=function(x){return arguments.length?(S=(x=+x)*x,P):Math.sqrt(S)},P.tapDistance=function(x){return arguments.length?(C=+x,P):C},P}function Tg(t,e){this.v=t,this.k=e}function hu(t,e){(e==null||e>t.length)&&(e=t.length);for(var i=0,n=Array(e);i<e;i++)n[i]=t[i];return n}function Cg(t,e){var i=t==null?null:typeof Symbol<`u`&&t[Symbol.iterator]||t[`@@iterator`];if(Array.isArray(t)&&(i==null||i===(typeof Symbol<`u`&&[][Symbol.iterator])||i===[][`@@iterator`]))return t;if(i!=null){var n,o,r,s,a=[],l=!0,u=!1;try{if(r=(i=i.call(t)).next,e===0){if(Object(i)!==i)return;l=!1}else for(;!(l=(n=r.call(i)).done)&&(a.push(n.value),a.length!==e);l=!0);}catch(d){u=!0,o=d}finally{try{if(!l&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(u)throw o}}return a}}function Ag(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function _g(t,e){return Cg(t,e)||Ig(t,e)||Ag()}function Ig(t,e){if(t){if(typeof t==`string`)return hu(t,e);var i={}.toString.call(t).slice(8,-1);return i===`Object`&&t.constructor&&(i=t.constructor.name),i===`Map`||i===`Set`?Array.from(t):i===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?hu(t,e):void 0}}function Gn(t){var e,i;function n(r,s){try{var a=t[r](s),l=a.value,u=l instanceof Tg;Promise.resolve(u?l.v:l).then(function(d){if(u){var c=r===`return`&&l.k?r:`next`;if(!l.k||d.done)return n(c,d);d=t[c](d).value}o(!!a.done,d)},function(d){n(`throw`,d)})}catch(d){o(2,d)}}function o(r,s){r===2?e.reject(s):e.resolve({value:s,done:r}),(e=e.next)?n(e.key,e.arg):i=null}this._invoke=function(r,s){return new Promise(function(a,l){var u={key:r,arg:s,resolve:a,reject:l,next:null};i?i=i.next=u:(e=i=u,n(r,s))})},typeof t.return!=`function`&&(this.return=void 0)}Gn.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},Gn.prototype.next=function(t){return this._invoke(`next`,t)},Gn.prototype.throw=function(t){return this._invoke(`throw`,t)},Gn.prototype.return=function(t){return this._invoke(`return`,t)};var Iu=Object.entries;var Rg=Object.keys;var fu=Object.setPrototypeOf;var Dg=Object.isFrozen;var Ru=Object.getPrototypeOf;var Du=Object.getOwnPropertyDescriptor;var ge=Object.freeze;var he=Object.seal;var xt=Object.create;var Lu=typeof Reflect<`u`&&Reflect;var Vn=Lu.apply;var Fr=Lu.construct;ge||(ge=function(e){return e});he||(he=function(e){return e});Vn||(Vn=function(e,i){for(var n=arguments.length,o=new Array(n>2?n-2:0),r=2;r<n;r++)o[r-2]=arguments[r];return e.apply(i,o)});Fr||(Fr=function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),o=1;o<i;o++)n[o-1]=arguments[o];return new e(...n)});var Ae=se(Array.prototype.forEach);var Lg=se(Array.prototype.lastIndexOf);var pu=se(Array.prototype.pop);var zi=se(Array.prototype.push);var mu=se(Array.prototype.slice);var zg=se(Array.prototype.splice);var ei=Array.isArray;var wr=Er(Set);var Tr=se(Set.prototype.add);var Fi=se(Set.prototype.has);var Fg=se(Set.prototype.delete);var Eg=Er(Map);var gu=se(Map.prototype.get);var vu=se(Map.prototype.set);var ct=se(String.prototype.toLowerCase);var Cr=se(String.prototype.toString);var Mg=se(String.prototype.match);var Ei=se(String.prototype.replace);var Ar=se(String.prototype.indexOf);var Ng=se(String.prototype.trim);var Bg=se(Number.prototype.toString);var Og=se(Boolean.prototype.toString);var xu=typeof BigInt>`u`?null:se(BigInt.prototype.toString);var yu=typeof Symbol>`u`?null:se(Symbol.prototype.toString);var we=se(Object.prototype.hasOwnProperty);var Mi=se(Object.prototype.toString);var Ug=RegExp.prototype.test;var me=function(e,i){return e instanceof RegExp&&(e.lastIndex=0),Vn(Ug,e,[i])};var et=Er(TypeError);function se(t){return function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),o=1;o<i;o++)n[o-1]=arguments[o];return Vn(t,e,n)}}function Er(t){return function(){for(var e=arguments.length,i=new Array(e),n=0;n<e;n++)i[n]=arguments[n];return Fr(t,i)}}function J(t,e){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ct;if(fu&&fu(t,null),!ei(e))return t;let n=e.length;for(;n--;){let o=e[n];if(typeof o==`string`){let r=i(o);r!==o&&(Dg(e)||(e[n]=r),o=r)}t[o]=!0}return t}function Gg(t){for(let e=0;e<t.length;e++)we(t,e)||(t[e]=null);return t}function Hn(t){let e=xt(null);for(let n of Iu(t)){var i=_g(n,2);let o=i[0],r=i[1];we(t,o)&&(ei(r)?e[o]=Gg(r):r&&typeof r==`object`&&r.constructor===Object?e[o]=Hn(r):e[o]=r)}return e}function Ni(t){let e=xt(null),i=Rg(t),n=i.length;for(;n--;)e[i[n]]=t[i[n]];return e}function Wg(t){switch(typeof t){case`string`:return t;case`number`:return Bg(t);case`boolean`:return Og(t);case`bigint`:return xu?xu(t):`0`;case`symbol`:return yu?yu(t):`Symbol()`;case`undefined`:return Mi(t);case`function`:case`object`:{if(t===null)return Mi(t);let e=t,i=Ne(e,`toString`);if(typeof i==`function`){let n=i(e);return typeof n==`string`?n:Mi(n)}return Mi(t)}default:return Mi(t)}}function Ne(t,e){for(;t!==null;){let n=Du(t,e);if(n){if(n.get)return se(n.get);if(typeof n.value==`function`)return se(n.value)}t=Ru(t)}function i(){return null}return i}function Vg(t,e){for(;t!==null;){let i=Du(t,e);if(i)return i.get?se(i.get):null;t=Ru(t)}return null}function Hg(t){if(!t)return!1;try{return me(t,``),!0}catch{return!1}}var Su=ge([`a`,`abbr`,`acronym`,`address`,`area`,`article`,`aside`,`audio`,`b`,`bdi`,`bdo`,`big`,`blink`,`blockquote`,`body`,`br`,`button`,`canvas`,`caption`,`center`,`cite`,`code`,`col`,`colgroup`,`content`,`data`,`datalist`,`dd`,`decorator`,`del`,`details`,`dfn`,`dialog`,`dir`,`div`,`dl`,`dt`,`element`,`em`,`fieldset`,`figcaption`,`figure`,`font`,`footer`,`form`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`head`,`header`,`hgroup`,`hr`,`html`,`i`,`img`,`input`,`ins`,`kbd`,`label`,`legend`,`li`,`main`,`map`,`mark`,`marquee`,`menu`,`menuitem`,`meter`,`nav`,`nobr`,`ol`,`optgroup`,`option`,`output`,`p`,`picture`,`pre`,`progress`,`q`,`rp`,`rt`,`ruby`,`s`,`samp`,`search`,`section`,`select`,`shadow`,`slot`,`small`,`source`,`spacer`,`span`,`strike`,`strong`,`style`,`sub`,`summary`,`sup`,`table`,`tbody`,`td`,`template`,`textarea`,`tfoot`,`th`,`thead`,`time`,`tr`,`track`,`tt`,`u`,`ul`,`var`,`video`,`wbr`]);var _r=ge([`svg`,`a`,`altglyph`,`altglyphdef`,`altglyphitem`,`animatecolor`,`animatemotion`,`animatetransform`,`circle`,`clippath`,`defs`,`desc`,`ellipse`,`filter`,`font`,`g`,`glyph`,`glyphref`,`hkern`,`image`,`line`,`lineargradient`,`marker`,`mask`,`metadata`,`mpath`,`path`,`pattern`,`polygon`,`polyline`,`radialgradient`,`rect`,`stop`,`style`,`switch`,`symbol`,`text`,`textpath`,`title`,`tref`,`tspan`,`view`,`vkern`]);var Ir=ge([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]);var $g=ge([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]);var Rr=ge([`math`,`menclose`,`merror`,`mfenced`,`mfrac`,`mglyph`,`mi`,`mlabeledtr`,`mmultiscripts`,`mn`,`mo`,`mover`,`mpadded`,`mphantom`,`mroot`,`mrow`,`ms`,`mspace`,`msqrt`,`mstyle`,`msub`,`msup`,`msubsup`,`mtable`,`mtd`,`mtext`,`mtr`,`munder`,`munderover`,`mprescripts`]);var qg=ge([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]);var bu=ge([`#text`]);var Pu=ge([`accept`,`action`,`align`,`alt`,`autocapitalize`,`autocomplete`,`autopictureinpicture`,`autoplay`,`background`,`bgcolor`,`border`,`capture`,`cellpadding`,`cellspacing`,`checked`,`cite`,`class`,`clear`,`color`,`cols`,`colspan`,`command`,`commandfor`,`controls`,`controlslist`,`coords`,`crossorigin`,`datetime`,`decoding`,`default`,`dir`,`disabled`,`disablepictureinpicture`,`disableremoteplayback`,`download`,`draggable`,`enctype`,`enterkeyhint`,`exportparts`,`face`,`for`,`headers`,`height`,`hidden`,`high`,`href`,`hreflang`,`id`,`inert`,`inputmode`,`integrity`,`ismap`,`kind`,`label`,`lang`,`list`,`loading`,`loop`,`low`,`max`,`maxlength`,`media`,`method`,`min`,`minlength`,`multiple`,`muted`,`name`,`nonce`,`noshade`,`novalidate`,`nowrap`,`open`,`optimum`,`part`,`pattern`,`placeholder`,`playsinline`,`popover`,`popovertarget`,`popovertargetaction`,`poster`,`preload`,`pubdate`,`radiogroup`,`readonly`,`rel`,`required`,`rev`,`reversed`,`role`,`rows`,`rowspan`,`spellcheck`,`scope`,`selected`,`shape`,`size`,`sizes`,`slot`,`span`,`srclang`,`start`,`src`,`srcset`,`step`,`style`,`summary`,`tabindex`,`title`,`translate`,`type`,`usemap`,`valign`,`value`,`width`,`wrap`,`xmlns`]);var Dr=ge([`accent-height`,`accumulate`,`additive`,`alignment-baseline`,`amplitude`,`ascent`,`attributename`,`attributetype`,`azimuth`,`basefrequency`,`baseline-shift`,`begin`,`bias`,`by`,`class`,`clip`,`clippathunits`,`clip-path`,`clip-rule`,`color`,`color-interpolation`,`color-interpolation-filters`,`color-profile`,`color-rendering`,`cx`,`cy`,`d`,`dx`,`dy`,`diffuseconstant`,`direction`,`display`,`divisor`,`dominant-baseline`,`dur`,`edgemode`,`elevation`,`end`,`exponent`,`fill`,`fill-opacity`,`fill-rule`,`filter`,`filterunits`,`flood-color`,`flood-opacity`,`font-family`,`font-size`,`font-size-adjust`,`font-stretch`,`font-style`,`font-variant`,`font-weight`,`fx`,`fy`,`g1`,`g2`,`glyph-name`,`glyphref`,`gradientunits`,`gradienttransform`,`height`,`href`,`id`,`image-rendering`,`in`,`in2`,`intercept`,`k`,`k1`,`k2`,`k3`,`k4`,`kerning`,`keypoints`,`keysplines`,`keytimes`,`lang`,`lengthadjust`,`letter-spacing`,`kernelmatrix`,`kernelunitlength`,`lighting-color`,`local`,`marker-end`,`marker-mid`,`marker-start`,`markerheight`,`markerunits`,`markerwidth`,`maskcontentunits`,`maskunits`,`max`,`mask`,`mask-type`,`media`,`method`,`mode`,`min`,`name`,`numoctaves`,`offset`,`operator`,`opacity`,`order`,`orient`,`orientation`,`origin`,`overflow`,`paint-order`,`path`,`pathlength`,`patterncontentunits`,`patterntransform`,`patternunits`,`pointer-events`,`points`,`preservealpha`,`preserveaspectratio`,`primitiveunits`,`r`,`rx`,`ry`,`radius`,`refx`,`refy`,`repeatcount`,`repeatdur`,`restart`,`result`,`rotate`,`scale`,`seed`,`shape-rendering`,`slope`,`specularconstant`,`specularexponent`,`spreadmethod`,`startoffset`,`stddeviation`,`stitchtiles`,`stop-color`,`stop-opacity`,`stroke-dasharray`,`stroke-dashoffset`,`stroke-linecap`,`stroke-linejoin`,`stroke-miterlimit`,`stroke-opacity`,`stroke`,`stroke-width`,`style`,`surfacescale`,`systemlanguage`,`tabindex`,`tablevalues`,`targetx`,`targety`,`transform`,`transform-origin`,`text-anchor`,`text-decoration`,`text-orientation`,`text-rendering`,`textlength`,`type`,`u1`,`u2`,`unicode`,`values`,`vector-effect`,`viewbox`,`visibility`,`version`,`vert-adv-y`,`vert-origin-x`,`vert-origin-y`,`width`,`word-spacing`,`wrap`,`writing-mode`,`xchannelselector`,`ychannelselector`,`x`,`x1`,`x2`,`xmlns`,`y`,`y1`,`y2`,`z`,`zoomandpan`]);var ku=ge([`accent`,`accentunder`,`align`,`bevelled`,`close`,`columnalign`,`columnlines`,`columnspacing`,`columnspan`,`denomalign`,`depth`,`dir`,`display`,`displaystyle`,`encoding`,`fence`,`frame`,`height`,`href`,`id`,`largeop`,`length`,`linethickness`,`lquote`,`lspace`,`mathbackground`,`mathcolor`,`mathsize`,`mathvariant`,`maxsize`,`minsize`,`movablelimits`,`notation`,`numalign`,`open`,`rowalign`,`rowlines`,`rowspacing`,`rowspan`,`rspace`,`rquote`,`scriptlevel`,`scriptminsize`,`scriptsizemultiplier`,`selection`,`separator`,`separators`,`stretchy`,`subscriptshift`,`supscriptshift`,`symmetric`,`voffset`,`width`,`xmlns`]);var Wn=ge([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]);var Xg=he(/{{[\w\W]*|^[\w\W]*}}/g);var jg=he(/<%[\w\W]*|^[\w\W]*%>/g);var Yg=he(/\${[\w\W]*/g);var wu=he(/{{|}}|\${|<%|%>/);var Zg=he(/[^\t\n\f\r ]/);var Tu=he(/\u0000/g);var Kg=he(/^data-[\-\w.\u00B7-\uFFFF]+$/);var Qg=he(/^aria-[\-\w]+$/);var Cu=he(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);var Jg=he(/^(?:\w+script|data):/i);var e0=he(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);var t0=he(/^html$/i);var i0=he(/^[a-z][.\w]*(-[.\w]+)+$/i);var Lr=he(/<[/\w!]/g);var n0=he(/<[/\w]/g);var o0=he(/<[/\w]|^-?>|--!?>|<!-$/g);var r0=he(/<\/no(script|embed|frames)/i);var Au=he(/\/>/i);var s0=he(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);var a0=he(/^[\r\n\t ]+/);var re={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11};var l0=ge(J({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`]));var u0=ge(J({},[`textarea`,`title`]));var d0=ge(J({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]));var c0=function(){return typeof window>`u`?null:window};var h0=function(e,i){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,o=`data-tt-policy-suffix`;i&&i.hasAttribute(o)&&(n=i.getAttribute(o));let r=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(r,{createHTML(s){return s},createScriptURL(s){return s}})}catch{return console.warn(`TrustedTypes policy `+r+` could not be created.`),null}};var _u=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}};var vt=function(e,i,n,o){return we(e,i)&&ei(e[i])?J(o.base?Ni(o.base):{},e[i],o.transform):n};var zr=function(e,i,n){let o=we(e,i)?e[i]:void 0;return o&&typeof o==`object`?Hn(o):n};function zu(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:c0(),e=L=>zu(L);if(e.version=`3.5.1`,e.removed=[],!t||!t.document||t.document.nodeType!==re.document||!t.Element)return e.isSupported=!1,e;let i=t.document,n=i,o=n.currentScript,r=t.HTMLTemplateElement,s=t.Node,a=t.Element,l=t.NodeFilter,u=t.DOMParser,d=t.MutationObserver,c=t.trustedTypes,h=a.prototype,p=Ne(h,`remove`),m=Ne(h,`removeChild`),S=Ne(h,`removeAttributeNode`),C=Ne(h,`nextSibling`),P=Ne(h,`childNodes`),R=Ne(h,`parentNode`),T=Ne(h,`shadowRoot`),v=Ne(h,`attributes`),y=s&&s.prototype?Ne(s.prototype,`nodeType`):null,w=s&&s.prototype?Ne(s.prototype,`nodeName`):null,_=s&&s.prototype?Ne(s.prototype,`ownerDocument`):null,D=function(f){return y?y(f):f.nodeType},B=function(f){return w?w(f):f.nodeName},U=Vg(h,`namespaceURI`),j=function(f){return U?U(f):f.namespaceURI},N=function(f){return D(f)===re.element?v(f):null};if(typeof r==`function`){let L=i.createElement(`template`);L.content&&L.content.ownerDocument&&(i=L.content.ownerDocument)}let X,x=``,z,I=!1,E=0,H=function(){if(E>0)throw et(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},$=function(f){H(),E++;try{return X.createHTML(f)}finally{E--}},W=function(f){return X&&wo?$(f):f},ee=function(f){H(),E++;try{return X.createScriptURL(f)}finally{E--}},ae=function(){return I||(z=h0(c,o),I=!0),z},Se=i,le=Se.implementation,Ce=Se.createNodeIterator,_e=Se.createDocumentFragment,Pe=Se.getElementsByTagName,Ie=n.importNode,ne=_u();e.isSupported=typeof Iu==`function`&&typeof R==`function`&&le&&le.createHTMLDocument!==void 0;let Ji=Xg,th=jg,ih=Yg,nh=Kg,oh=Qg,rh=Jg,sh=e0,ah=i0,ta=Cu,de=null,yo=J({},[...Su,..._r,...Ir,...Rr,...bu]),ce=null,So=J({},[...Pu,...Dr,...ku,...Wn]),Xe=null,pi=null,ia=null,ht=Object.seal(xt(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),na=!0,bo=!0,oa=!1,Po=!0,nt=!1,Pt=!0,kt=!1,en=!1,tn=null,nn=null,ko=!1,Gt=!1,on=!1,wo=!1,ra=!0,sa=!1,aa=`user-content-`,To=!0,Co=!1,ot=null,wt=null,Wt=!1,Tt=null,la=J({},[`annotation-xml`,`audio`,`colgroup`,`desc`,`foreignobject`,`head`,`iframe`,`math`,`mi`,`mn`,`mo`,`ms`,`mtext`,`noembed`,`noframes`,`noscript`,`plaintext`,`script`,`selectedcontent`,`style`,`svg`,`template`,`thead`,`title`,`video`,`xmp`]),ua=null,da=J({},[`audio`,`video`,`img`,`source`,`image`,`track`]),ca=null,ha=J({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),rn=`http://www.w3.org/1998/Math/MathML`,sn=`http://www.w3.org/2000/svg`,Oe=`http://www.w3.org/1999/xhtml`,Vt=Oe,Ao=!1,fa=null,lh=J({},[rn,sn,Oe],Cr),uh=ge(J({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),_o=null,dh=ge(J({},[`annotation-xml`])),Io=null,ch=ge(xt(null)),hh=J({},[`title`,`style`,`font`,`a`,`script`]),Ht=null,fh=[`application/xhtml+xml`,`text/html`],ph=`text/html`,fe=null,mi=null,an=null,mh=i.createElement(`form`),pa=function(f){return f instanceof RegExp||f instanceof Function},ln=function(){let f=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!f||typeof f!=`object`)&&(f={}),f=Hn(f),Ht=fh.indexOf(f.PARSER_MEDIA_TYPE)===-1?ph:f.PARSER_MEDIA_TYPE,fe=Ht===`application/xhtml+xml`?Cr:ct,de=vt(f,`ALLOWED_TAGS`,yo,{transform:fe}),ce=vt(f,`ALLOWED_ATTR`,So,{transform:fe}),fa=vt(f,`ALLOWED_NAMESPACES`,lh,{transform:Cr}),ca=vt(f,`ADD_URI_SAFE_ATTR`,ha,{transform:fe,base:ha}),ua=vt(f,`ADD_DATA_URI_TAGS`,da,{transform:fe,base:da}),Tt=vt(f,`FORBID_CONTENTS`,la,{transform:fe}),pi=vt(f,`FORBID_TAGS`,xt(null),{transform:fe}),ia=vt(f,`FORBID_ATTR`,xt(null),{transform:fe}),Wt=we(f,`USE_PROFILES`)?f.USE_PROFILES&&typeof f.USE_PROFILES==`object`?Hn(f.USE_PROFILES):f.USE_PROFILES:!1,na=f.ALLOW_ARIA_ATTR!==!1,bo=f.ALLOW_DATA_ATTR!==!1,oa=f.ALLOW_UNKNOWN_PROTOCOLS||!1,Po=f.ALLOW_SELF_CLOSE_IN_ATTR!==!1,nt=f.SAFE_FOR_TEMPLATES||!1,Pt=f.SAFE_FOR_XML!==!1,kt=f.WHOLE_DOCUMENT||!1,Gt=f.RETURN_DOM||!1,on=f.RETURN_DOM_FRAGMENT||!1,wo=f.RETURN_TRUSTED_TYPE||!1,ko=f.FORCE_BODY||!1,ra=f.SANITIZE_DOM!==!1,sa=f.SANITIZE_NAMED_PROPS||!1,To=f.KEEP_CONTENT!==!1,Co=f.IN_PLACE||!1,ta=Hg(f.ALLOWED_URI_REGEXP)?f.ALLOWED_URI_REGEXP:Cu,Vt=typeof f.NAMESPACE==`string`?f.NAMESPACE:Oe,_o=zr(f,`MATHML_TEXT_INTEGRATION_POINTS`,uh),Io=zr(f,`HTML_INTEGRATION_POINTS`,dh);let g=zr(f,`CUSTOM_ELEMENT_HANDLING`,ch);if(Xe=xt(null),we(g,`tagNameCheck`)&&pa(g.tagNameCheck)&&(Xe.tagNameCheck=g.tagNameCheck),we(g,`attributeNameCheck`)&&pa(g.attributeNameCheck)&&(Xe.attributeNameCheck=g.attributeNameCheck),we(g,`allowCustomizedBuiltInElements`)&&typeof g.allowCustomizedBuiltInElements==`boolean`&&(Xe.allowCustomizedBuiltInElements=g.allowCustomizedBuiltInElements),he(Xe),nt&&(bo=!1),on&&(Gt=!0),Wt&&((we(f,`ALLOWED_TAGS`)||we(f,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),de=J({},bu),ce=xt(null),Wt.html===!0&&(J(de,Su),J(ce,Pu)),Wt.svg===!0&&(J(de,_r),J(ce,Dr),J(ce,Wn)),Wt.svgFilters===!0&&(J(de,Ir),J(ce,Dr),J(ce,Wn)),Wt.mathMl===!0&&(J(de,Rr),J(ce,ku),J(ce,Wn))),ht.tagCheck=null,ht.attributeCheck=null,we(f,`ADD_TAGS`)&&(typeof f.ADD_TAGS==`function`?ht.tagCheck=f.ADD_TAGS:ei(f.ADD_TAGS)&&(de===yo&&(de=Ni(de)),J(de,f.ADD_TAGS,fe))),we(f,`ADD_ATTR`)&&(typeof f.ADD_ATTR==`function`?ht.attributeCheck=f.ADD_ATTR:ei(f.ADD_ATTR)&&(ce===So&&(ce=Ni(ce)),J(ce,f.ADD_ATTR,fe))),we(f,`ADD_FORBID_CONTENTS`)&&ei(f.ADD_FORBID_CONTENTS)&&(Tt===la&&(Tt=Ni(Tt)),J(Tt,f.ADD_FORBID_CONTENTS,fe)),To&&(de[`#text`]=!0),kt&&J(de,[`html`,`head`,`body`]),de.table&&(de.tbody=!0,delete pi.tbody),f.TRUSTED_TYPES_POLICY){if(typeof f.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw et(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof f.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw et(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let b=X;X=f.TRUSTED_TYPES_POLICY;try{x=$(``)}catch(A){throw X=b,A}}else f.TRUSTED_TYPES_POLICY===null?(X=void 0,x=``):(X===void 0&&(X=ae()),X&&typeof x==`string`&&(x=$(``)));mi=ge(f)},ma=J({},[..._r,...Ir,...$g]),ga=J({},[...Rr,...qg]),gh=function(f,g,b){return g===Oe?f===`svg`:g===rn?f===`svg`&&(b===`annotation-xml`||_o[b]):!!ma[f]},vh=function(f,g,b){return g===Oe?f===`math`:g===sn?f===`math`&&Io[b]:!!ga[f]},xh=function(f,g,b){return g===sn&&!Io[b]||g===rn&&!_o[b]?!1:!ga[f]&&(hh[f]||!ma[f])},yh=function(f){let g=j(f),b=ct(B(f)),A=R(f),M=Vt,V=`template`;return A&&D(A)===re.element&&(M=j(A),V=ct(B(A))),fa[g]?g===sn?gh(b,M,V):g===rn?vh(b,M,V):g===Oe?xh(b,M,V):Ht===`application/xhtml+xml`:!1},ft=function(f){zi(e.removed,{element:f}),Sa(f);try{R(f).removeChild(f)}catch{if(p(f),!R(f))throw et(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},va=function(f,g,b){try{S(f,g)}catch{try{f.removeAttribute(b)}catch{}}},Sh=function(f){gi(f);let g=P(f);g&&Ae(mu(g),b=>{try{m(f,b)}catch{}}),D(f)===re.element&&Ro(f,!1)},$t=function(f,g,b){if(!b)try{b=g.getAttributeNode(f)}catch{b=null}if(zi(e.removed,{attribute:b||null,from:g}),b)va(g,b,f);else try{g.removeAttribute(f)}catch{}if(f===`is`)if(Gt||on)try{ft(g)}catch{}else try{g.setAttribute(f,``)}catch{}},Ro=function(f,g){let b=v(f);if(b)for(let A=b.length-1;A>=0;--A){let M=b[A],V=M&&M.name;typeof V==`string`&&!(g&&ce[fe(V)])&&va(f,M,V)}},Do=function(f,g){let b=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,A=[f];for(;A.length>0;){let M=A.pop();if(g(M)===!1)continue;if(b&&D(M)===re.element){let q=T(M);qt(q)&&A.push(q)}let V=P(M);if(V)for(let q=V.length-1;q>=0;--q)A.push(V[q])}},gi=function(f){Do(f,g=>{D(g)===re.element&&Ro(g,!0)})},Lo=function(f){let g=[];return Do(f,b=>{g.push(b)},!0),g},bh=function(f){let g=null;return d&&Ae(f,b=>{D(b)===re.element&&fe(B(b))===`selectedcontent`&&(g=g||new d(()=>{}),g.observe(b,{childList:!0}))}),g},Ph=function(f){Ae(f.takeRecords(),g=>{Ae(g.addedNodes,gi),Ae(g.removedNodes,gi)}),f.disconnect()},kh=function(f,g){let b=wr();Ae(Lo(f),A=>{D(A)===re.element&&Tr(b,A)}),Ae(g,A=>{D(A)===re.element&&!Fi(b,A)&&Ro(A,!0)})},xa=function(f,g){let b=!1;return Ae(e.removed,A=>{A.element&&(b=b||A.element===f,gi(A.element))}),kh(f,g),b},zo=function(f,g){Sh(f),xa(f,g)},ya=8,wh=function(f,g){let b=ot,A=null,M=()=>(A||(A=wr(),Ae(g,V=>{Tr(A,V)})),A);for(let V=0;;V++){let q=Lo(f),oe=[f],rt=!1;if(Ae(q,Ye=>{D(Ye)===re.documentFragment?zi(oe,Ye):!rt&&!Fi(b,Ye)&&(rt=Fi(M(),Ye))}),!rt)return;if(V>=ya)throw et(`the tree kept changing during in-place sanitization; refusing to return it`);Ae(oe,(Ye,Ze)=>{Th(Ye,Ze>0,f,M())})}},Th=function(f,g,b,A){let M=un(f),V;for(;V=M.nextNode();)!Fi(A,V)||Fi(ot,V)||(g&&je(ne.uponSanitizeShadowNode,V,null),Mo(V,b))},Ch=function(f){if(!ot)return;Tr(ot,f);let g=gu(wt,f);if(g!==void 0){if(g>=ya)throw et(`the tree kept changing during in-place sanitization; refusing to return it`);vu(wt,f,g+1)}},Sa=function(f){ot&&(Fg(ot,f),gu(wt,f)===void 0&&vu(wt,f,0))},ba=function(f,g){return Pt?f===`patchsrc`?!0:f===`for`&&g!==`label`&&g!==`output`:!1},Ah=function(f){Pt&&Do(f,g=>{let b=D(g);if(b===re.processingInstruction||b===re.comment&&me(n0,g.data)){try{p(g)}catch{}return!1}if(b===re.element){let A=g,M=fe(B(g));try{A.hasAttribute&&A.hasAttribute(`patchsrc`)&&A.removeAttribute(`patchsrc`),A.hasAttribute&&A.hasAttribute(`for`)&&ba(`for`,M)&&A.removeAttribute(`for`)}catch{}}return!0})},Pa=function(f){let g=null,b=null;if(ko)f=`<remove></remove>`+f;else{let V=Mg(f,a0);b=V&&V[0]}Ht===`application/xhtml+xml`&&Vt===Oe&&(f=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+f+`</body></html>`);let A=X?$(f):f;if(Vt===Oe)try{g=new u().parseFromString(A,Ht)}catch{}if(!g||!g.documentElement){g=le.createDocument(Vt,`template`,null);try{g.documentElement.innerHTML=Ao?x:A}catch{}}let M=g.body||g.documentElement;return f&&b&&M.insertBefore(i.createTextNode(b),M.childNodes[0]||null),Vt===Oe?Pe.call(g,kt?`html`:`body`)[0]:kt?g.documentElement:M},un=function(f){let g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,b=_?_(f):f.ownerDocument;return Ce.call(b||f,f,(g?0:l.SHOW_ELEMENT)|l.SHOW_COMMENT|l.SHOW_TEXT|l.SHOW_PROCESSING_INSTRUCTION|l.SHOW_CDATA_SECTION,null)},dn=function(f){return f=Ei(f,Ji,` `),f=Ei(f,th,` `),f=Ei(f,ih,` `),f},Fo=function(f){var g;Eo(f);let b=(g=f.querySelectorAll)===null||g===void 0?void 0:g.call(f,`template`);b&&Ae(b,A=>{qt(A.content)&&Fo(A.content)})},_h=`table,tbody,thead,tfoot,tr,colgroup`,Ih=J({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),Rh=function(f){var g;if(Ht===`application/xhtml+xml`)return;let b=(g=f.querySelectorAll)===null||g===void 0?void 0:g.call(f,_h);!b||b.length===0||Ae(b,A=>{Ae(mu(P(A)),M=>{let V=D(M);if(!(V===re.text?me(Zg,M.data):V===re.element&&!Ih[ct(B(M))]))return;let q=A;for(;q&&ct(B(q))!==`table`;)q=q===f?null:R(q);let oe=q&&q!==f?R(q):null;if(oe)try{oe.insertBefore(M,q)}catch{}})})},Eo=function(f){Rh(f),f.normalize();let g=un(f,!0),b=null,A=g.nextNode();for(;A;){let M=A.data;if(me(Tu,M)&&(M=Ei(M,Tu,``),A.data=M),me(wu,M)&&(M=dn(M),A.data=M),M&&D(A)===re.text){if(b){let V=b.data;me(wu,V[V.length-1]+M[0])&&(b.data=dn(V+M[0]))}b=A}A=g.nextNode()}},cn=function(f){let g=w?w(f):null;return typeof g!=`string`||fe(g)!==`form`?!1:typeof f.nodeName!=`string`||typeof f.textContent!=`string`||typeof f.removeChild!=`function`||f.attributes!==v(f)||typeof f.removeAttribute!=`function`||typeof f.removeAttributeNode!=`function`||typeof f.getAttributeNode!=`function`||typeof f.setAttribute!=`function`||typeof f.namespaceURI!=`string`||typeof f.insertBefore!=`function`||typeof f.hasChildNodes!=`function`||f.nodeType!==y(f)||f.childNodes!==P(f)},ka=function(f){if(!y||typeof f!=`object`||f===null)return null;try{let g=y(f);return typeof g==`number`?g:null}catch{return null}},qt=function(f){return ka(f)===re.documentFragment},vi=function(f){return ka(f)!==null};function je(L,f,g){L.length!==0&&Ae(L,b=>{b.call(e,f,g,mi)})}let Dh=function(f,g){let b=!!d0[g],A=!!l0[g];return!b&&!A&&!u0[g]||j(f)!==Oe?!1:b?f.hasChildNodes():vi(f.firstElementChild)?!0:A&&typeof f.textContent==`string`&&me(Lr,f.textContent)},Lh=function(f,g,b,A){return!!(Pt&&b===re.element&&!(g===`body`&&R(f)===A)&&f.hasChildNodes()&&!vi(f.firstElementChild)&&me(Lr,f.textContent)&&me(Lr,f.innerHTML)||Pt&&b===re.element&&Dh(f,g)||b===re.processingInstruction||Pt&&b===re.comment&&me(o0,f.data))},hn=function(f,g){if(f instanceof RegExp)return me(f,g);if(f instanceof Function){for(var b=arguments.length,A=new Array(b>2?b-2:0),M=2;M<b;M++)A[M-2]=arguments[M];return!!f(g,...A)}return!1},zh=function(f,g,b){if(!pi[g]&&Ca(g)&&hn(Xe.tagNameCheck,g))return!1;if(To&&!Tt[g]&&!Tt[ct(g)]){let A=R(f),M=P(f);if(M&&A&&f!==b){let V=M.length;for(let q=V-1;q>=0;--q)A.insertBefore(M[q],C(f))}}return ft(f),!0},wa=function(f,g,b,A){return f.length===0?g:g===b||g===A?Ni(g):g},xi=function(f,g){return f===g||R(f)!==null?!1:(Co&&gi(f),Sa(f),!0)},Fh=function(f,g){if(Ch(f),je(ne.beforeSanitizeElements,f,null),xi(f,g))return!0;if(cn(f))return ft(f),!0;let b=fe(B(f)),A=D(f);if(de=wa(ne.uponSanitizeElement,de,yo,tn),je(ne.uponSanitizeElement,f,{tagName:b,allowedTags:de}),xi(f,g))return!0;if(Lh(f,b,A,g))return ft(f),!0;if((pi[b]||!(ht.tagCheck instanceof Function&&ht.tagCheck(b))&&!de[b])&&zh(f,b,g))return!0;if(A===re.element&&!yh(f)||(b===`noscript`||b===`noembed`||b===`noframes`)&&me(r0,f.innerHTML))return ft(f),!0;if(nt&&A===re.text){let M=f.textContent,V=dn(M);M!==V&&(zi(e.removed,{element:f.cloneNode()}),f.textContent=V)}return je(ne.afterSanitizeElements,f,null),xi(f,g)},Ta=function(f,g,b){if(ia[g]||ba(g,f)||ra&&(g===`id`||g===`name`)&&(b in i||b in mh))return!1;let A=ce[g]||ht.attributeCheck instanceof Function&&ht.attributeCheck(g,f);if(bo&&me(nh,g)||na&&me(oh,g))return!0;if(!A)return Ca(f)&&hn(Xe.tagNameCheck,f)&&hn(Xe.attributeNameCheck,g,f)||g===`is`&&Xe.allowCustomizedBuiltInElements&&hn(Xe.tagNameCheck,b);if(ca[g])return!0;let M=Ei(b,sh,``);return me(ta,M)||(g===`src`||g===`xlink:href`||g===`href`)&&f!==`script`&&Ar(b,`data:`)===0&&ua[f]||oa&&!me(rh,M)?!0:!b},Eh=J({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),Ca=function(f){return!Eh[ct(f)]&&me(ah,f)},Mh=function(f,g,b,A){if(X&&typeof c==`object`&&typeof c.getAttributeType==`function`&&!b)switch(c.getAttributeType(f,g)){case`TrustedHTML`:return $(A);case`TrustedScriptURL`:return ee(A)}return A},Nh=function(f,g,b,A){try{return b?f.setAttributeNS(b,g,A):f.setAttribute(g,A),cn(f)?(ft(f),!1):!0}catch{return $t(g,f),!1}},Aa=function(f,g){return Pt&&me(s0,g)?!0:ct(f)===`attributename`&&Ar(g,`href`)!==-1},Bh=function(f,g){if(je(ne.beforeSanitizeAttributes,f,null),xi(f,g))return;let b=N(f);if(!b||cn(f))return;ce=wa(ne.uponSanitizeAttribute,ce,So,nn);let A={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:ce,forceKeepAttr:void 0},M=b.length,V=fe(B(f));for(;M--;){let q=b[M];if(!q)continue;let oe=q.name,rt=q.namespaceURI,Ye=q.value,Ze=fe(oe),Ct=Ye,xe=oe===`value`?Ct:Ng(Ct),ke=!1;if(A.attrName=Ze,A.attrValue=xe,A.keepAttr=!0,A.forceKeepAttr=void 0,je(ne.uponSanitizeAttribute,f,A),xe=A.attrValue,sa&&(Ze===`id`||Ze===`name`)&&Ar(xe,aa)!==0&&($t(oe,f,q),xe=aa+xe,ke=!0),Aa(oe,xe)){$t(oe,f,q);continue}if(!A.forceKeepAttr){if(!A.keepAttr){$t(oe,f,q);continue}if(!Po&&me(Au,xe)){$t(oe,f,q);continue}if(nt&&(xe=dn(xe)),!Ta(V,Ze,xe)){$t(oe,f,q);continue}xe=Mh(V,Ze,rt,xe),xe!==Ct&&Nh(f,oe,rt,xe)&&ke&&pu(e.removed)}}je(ne.afterSanitizeAttributes,f,null),xi(f,g)},Mo=function(f,g){Fh(f,g),Bh(f,g),qt(f.content)&&No(f.content)},No=function(f){let g=null,b=un(f);for(je(ne.beforeSanitizeShadowDOM,f,null);g=b.nextNode();)if(je(ne.uponSanitizeShadowNode,g,null),Mo(g,f),D(g)===re.element){let A=T(g);qt(A)&&(Bo(A),No(A))}nt&&Eo(f),je(ne.afterSanitizeShadowDOM,f,null)},Bo=function(f){let g=[{node:f,shadow:null}];for(;g.length>0;){let b=g.pop();if(b.shadow){No(b.shadow);continue}let A=b.node,M=D(A)===re.element,V=P(A);if(V)for(let q=V.length-1;q>=0;--q)g.push({node:V[q],shadow:null});if(M){let q=w?w(A):null;if(typeof q==`string`&&fe(q)===`template`){let oe=A.content;qt(oe)&&g.push({node:oe,shadow:null})}}if(M){let q=T(A);qt(q)&&g.push({node:null,shadow:q},{node:q,shadow:null})}}},Oh=function(f){let g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},b=null,A=null,M=null,V=null;if(Ao=!f,Ao&&(f=`<!-->`),typeof f!=`string`&&!vi(f)&&(f=Wg(f),typeof f!=`string`))throw et(`dirty is not a string, aborting`);if(!e.isSupported)return f;en?(de=tn,ce=nn):ln(g),an=mi,e.removed=[];let q=Co&&typeof f!=`string`&&vi(f),oe=[],rt=ot,Ye=wt;if(q){Ah(f),oe=Lo(f);let ke=B(f);if(typeof ke==`string`){let yi=fe(ke);if(!de[yi]||pi[yi])throw zo(f,oe),et(`root node is forbidden and cannot be sanitized in-place`)}if(cn(f))throw zo(f,oe),et(`root node is clobbered and cannot be sanitized in-place`);ot=wr(),wt=Eg()}else if(vi(f)){b=Pa(`<!---->`);let ke=b.ownerDocument;A=ke.importNode(f,!0);let yi=A.nodeType===re.element&&j(A)===Oe;yi&&ke.body&&A.nodeName===`BODY`?(ke.documentElement.replaceChild(A,ke.body),b=A):yi&&A.nodeName===`HTML`?(ke.replaceChild(A,ke.documentElement),b=A):b.appendChild(A),Bo(b)}else{if(!Gt&&!nt&&!kt&&f.indexOf(`<`)===-1)return W(f);if(b=Pa(f),!b)return Gt?null:wo?x:``}b&&ko&&ft(b.firstChild);let Ze=q?f:b,Ct=null;try{q&&(Ct=bh(oe),Bo(f));let ke=un(Ze);for(;M=ke.nextNode();)Mo(M,Ze);q&&wh(f,oe)}catch(ke){throw q&&zo(f,oe),ke}finally{Ct&&Ph(Ct),ot=rt,wt=Ye}if(q){if(xa(f,oe))throw et(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return nt&&Fo(f),f}if(Gt){if(nt&&Fo(b),on)for(V=_e.call(b.ownerDocument);b.firstChild;)V.appendChild(b.firstChild);else V=b;return(ce.shadowroot||ce.shadowrootmode)&&(V=Ie.call(n,V,!0)),V}nt&&Eo(b);let xe=kt?b.outerHTML:b.innerHTML;return kt&&de[`!doctype`]&&b.ownerDocument&&b.ownerDocument.doctype&&b.ownerDocument.doctype.name&&me(t0,b.ownerDocument.doctype.name)&&(xe=`<!DOCTYPE `+b.ownerDocument.doctype.name+`>
`+xe),W(xe)};return e.sanitize=function(L){let f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},g=an,b=de,A=ce,M=e.removed;an=null;try{return Oh(L,f)}finally{an=g,g&&(en||ln(g),de=b,ce=A,e.removed=M)}},e.setConfig=function(){let L=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};ln(L),en=!0,tn=de,nn=ce},e.clearConfig=function(){mi=null,en=!1,tn=null,nn=null,X=z,x=``},e.isValidAttribute=function(L,f,g){mi||ln({});let b=fe(L),A=fe(f);return typeof g==`string`&&(Aa(f,g)||!Po&&me(Au,g))?!1:Ta(b,A,g)},e.addHook=function(L,f){typeof f==`function`&&we(ne,L)&&zi(ne[L],f)},e.removeHook=function(L,f){if(we(ne,L)){if(f!==void 0){let g=Lg(ne[L],f);return g===-1?void 0:zg(ne[L],g,1)[0]}return pu(ne[L])}},e.removeHooks=function(L){we(ne,L)&&(ne[L]=[])},e.removeAllHooks=function(){ne=_u()},e}var Fu=zu();var tt=1e-6;var Bi=typeof Float32Array<`u`?Float32Array:Array;var it={};w$1(it,{add:()=>N0,adjoint:()=>k0,clone:()=>g0,copy:()=>v0,create:()=>p0,determinant:()=>w0,equals:()=>G0,exactEquals:()=>U0,frob:()=>M0,fromMat2d:()=>D0,fromMat4:()=>m0,fromQuat:()=>L0,fromRotation:()=>I0,fromScaling:()=>R0,fromTranslation:()=>_0,fromValues:()=>x0,identity:()=>S0,invert:()=>P0,mul:()=>W0,multiply:()=>Eu,multiplyScalar:()=>B0,multiplyScalarAndAdd:()=>O0,normalFromMat4:()=>z0,projection:()=>F0,rotate:()=>C0,scale:()=>A0,set:()=>y0,str:()=>E0,sub:()=>V0,subtract:()=>Mu,translate:()=>T0,transpose:()=>b0});function p0(){var t=new Bi(9);return Bi!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function m0(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function g0(t){var e=new Bi(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function v0(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function x0(t,e,i,n,o,r,s,a,l){var u=new Bi(9);return u[0]=t,u[1]=e,u[2]=i,u[3]=n,u[4]=o,u[5]=r,u[6]=s,u[7]=a,u[8]=l,u}function y0(t,e,i,n,o,r,s,a,l,u){return t[0]=e,t[1]=i,t[2]=n,t[3]=o,t[4]=r,t[5]=s,t[6]=a,t[7]=l,t[8]=u,t}function S0(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function b0(t,e){if(t===e){var i=e[1],n=e[2],o=e[5];t[1]=e[3],t[2]=e[6],t[3]=i,t[5]=e[7],t[6]=n,t[7]=o}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function P0(t,e){var i=e[0],n=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],u=e[7],d=e[8],c=d*s-a*u,h=-d*r+a*l,p=u*r-s*l,m=i*c+n*h+o*p;return m?(m=1/m,t[0]=c*m,t[1]=(-d*n+o*u)*m,t[2]=(a*n-o*s)*m,t[3]=h*m,t[4]=(d*i-o*l)*m,t[5]=(-a*i+o*r)*m,t[6]=p*m,t[7]=(-u*i+n*l)*m,t[8]=(s*i-n*r)*m,t):null}function k0(t,e){var i=e[0],n=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return t[0]=s*d-a*u,t[1]=o*u-n*d,t[2]=n*a-o*s,t[3]=a*l-r*d,t[4]=i*d-o*l,t[5]=o*r-i*a,t[6]=r*u-s*l,t[7]=n*l-i*u,t[8]=i*s-n*r,t}function w0(t){var e=t[0],i=t[1],n=t[2],o=t[3],r=t[4],s=t[5],a=t[6],l=t[7],u=t[8];return e*(u*r-s*l)+i*(-u*o+s*a)+n*(l*o-r*a)}function Eu(t,e,i){var n=e[0],o=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],c=e[8],h=i[0],p=i[1],m=i[2],S=i[3],C=i[4],P=i[5],R=i[6],T=i[7],v=i[8];return t[0]=h*n+p*s+m*u,t[1]=h*o+p*a+m*d,t[2]=h*r+p*l+m*c,t[3]=S*n+C*s+P*u,t[4]=S*o+C*a+P*d,t[5]=S*r+C*l+P*c,t[6]=R*n+T*s+v*u,t[7]=R*o+T*a+v*d,t[8]=R*r+T*l+v*c,t}function T0(t,e,i){var n=e[0],o=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],c=e[8],h=i[0],p=i[1];return t[0]=n,t[1]=o,t[2]=r,t[3]=s,t[4]=a,t[5]=l,t[6]=h*n+p*s+u,t[7]=h*o+p*a+d,t[8]=h*r+p*l+c,t}function C0(t,e,i){var n=e[0],o=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],c=e[8],h=Math.sin(i),p=Math.cos(i);return t[0]=p*n+h*s,t[1]=p*o+h*a,t[2]=p*r+h*l,t[3]=p*s-h*n,t[4]=p*a-h*o,t[5]=p*l-h*r,t[6]=u,t[7]=d,t[8]=c,t}function A0(t,e,i){var n=i[0],o=i[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=o*e[3],t[4]=o*e[4],t[5]=o*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function _0(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=e[0],t[7]=e[1],t[8]=1,t}function I0(t,e){var i=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=i,t[2]=0,t[3]=-i,t[4]=n,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function R0(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=e[1],t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function D0(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t}function L0(t,e){var i=e[0],n=e[1],o=e[2],r=e[3],s=i+i,a=n+n,l=o+o,u=i*s,d=n*s,c=n*a,h=o*s,p=o*a,m=o*l,S=r*s,C=r*a,P=r*l;return t[0]=1-c-m,t[3]=d-P,t[6]=h+C,t[1]=d+P,t[4]=1-u-m,t[7]=p-S,t[2]=h-C,t[5]=p+S,t[8]=1-u-c,t}function z0(t,e){var i=e[0],n=e[1],o=e[2],r=e[3],s=e[4],a=e[5],l=e[6],u=e[7],d=e[8],c=e[9],h=e[10],p=e[11],m=e[12],S=e[13],C=e[14],P=e[15],R=i*a-n*s,T=i*l-o*s,v=i*u-r*s,y=n*l-o*a,w=n*u-r*a,_=o*u-r*l,D=d*S-c*m,B=d*C-h*m,U=d*P-p*m,j=c*C-h*S,N=c*P-p*S,X=h*P-p*C,x=R*X-T*N+v*j+y*U-w*B+_*D;return x?(x=1/x,t[0]=(a*X-l*N+u*j)*x,t[1]=(l*U-s*X-u*B)*x,t[2]=(s*N-a*U+u*D)*x,t[3]=(o*N-n*X-r*j)*x,t[4]=(i*X-o*U+r*B)*x,t[5]=(n*U-i*N-r*D)*x,t[6]=(S*_-C*w+P*y)*x,t[7]=(C*v-m*_-P*T)*x,t[8]=(m*w-S*v+P*R)*x,t):null}function F0(t,e,i){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/i,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}function E0(t){return`mat3(`+t[0]+`, `+t[1]+`, `+t[2]+`, `+t[3]+`, `+t[4]+`, `+t[5]+`, `+t[6]+`, `+t[7]+`, `+t[8]+`)`}function M0(t){return Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+t[3]*t[3]+t[4]*t[4]+t[5]*t[5]+t[6]*t[6]+t[7]*t[7]+t[8]*t[8])}function N0(t,e,i){return t[0]=e[0]+i[0],t[1]=e[1]+i[1],t[2]=e[2]+i[2],t[3]=e[3]+i[3],t[4]=e[4]+i[4],t[5]=e[5]+i[5],t[6]=e[6]+i[6],t[7]=e[7]+i[7],t[8]=e[8]+i[8],t}function Mu(t,e,i){return t[0]=e[0]-i[0],t[1]=e[1]-i[1],t[2]=e[2]-i[2],t[3]=e[3]-i[3],t[4]=e[4]-i[4],t[5]=e[5]-i[5],t[6]=e[6]-i[6],t[7]=e[7]-i[7],t[8]=e[8]-i[8],t}function B0(t,e,i){return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=e[3]*i,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*i,t}function O0(t,e,i,n){return t[0]=e[0]+i[0]*n,t[1]=e[1]+i[1]*n,t[2]=e[2]+i[2]*n,t[3]=e[3]+i[3]*n,t[4]=e[4]+i[4]*n,t[5]=e[5]+i[5]*n,t[6]=e[6]+i[6]*n,t[7]=e[7]+i[7]*n,t[8]=e[8]+i[8]*n,t}function U0(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]}function G0(t,e){var i=t[0],n=t[1],o=t[2],r=t[3],s=t[4],a=t[5],l=t[6],u=t[7],d=t[8],c=e[0],h=e[1],p=e[2],m=e[3],S=e[4],C=e[5],P=e[6],R=e[7],T=e[8];return Math.abs(i-c)<=tt*Math.max(1,Math.abs(i),Math.abs(c))&&Math.abs(n-h)<=tt*Math.max(1,Math.abs(n),Math.abs(h))&&Math.abs(o-p)<=tt*Math.max(1,Math.abs(o),Math.abs(p))&&Math.abs(r-m)<=tt*Math.max(1,Math.abs(r),Math.abs(m))&&Math.abs(s-S)<=tt*Math.max(1,Math.abs(s),Math.abs(S))&&Math.abs(a-C)<=tt*Math.max(1,Math.abs(a),Math.abs(C))&&Math.abs(l-P)<=tt*Math.max(1,Math.abs(l),Math.abs(P))&&Math.abs(u-R)<=tt*Math.max(1,Math.abs(u),Math.abs(R))&&Math.abs(d-T)<=tt*Math.max(1,Math.abs(d),Math.abs(T))}var W0=Eu;var V0=Mu;var nd=x$1(Ju(),1);function ed(t,e){for(var i=0;i<e.length;i++){var n=e[i];n.enumerable=n.enumerable||!1,n.configurable=!0,`value`in n&&(n.writable=!0),Object.defineProperty(t,K0(n.key),n)}}function Vr(t,e,i){return e&&ed(t.prototype,e),i&&ed(t,i),Object.defineProperty(t,"prototype",{writable:!1}),t}function od(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,Wr(t,e)}function Wr(t,e){return Wr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,o){return n.__proto__=o,n},Wr(t,e)}function Z0(t,e){if(typeof t!=`object`||t===null)return t;var i=t[Symbol.toPrimitive];if(i!==void 0){var n=i.call(t,e||`default`);if(typeof n!=`object`)return n;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(e===`string`?String:Number)(t)}function K0(t){var e=Z0(t,`string`);return typeof e==`symbol`?e:String(e)}var qn=(function(){function t(){}var e=t.prototype;return e._seed=function(n,o){if(n===(n||0))return n;for(var r=``+n,s=0,a=0;a<r.length;++a)s^=r.charCodeAt(a)|0;return s},t})();var td=(function(t){od(e,t);function e(n,o){var r=t.call(this)||this;return r._rng=void 0,r.seed(n,o),r}var i=e.prototype;return i.next=function(){return this._rng()},i.seed=function(o,r){this._rng=o},i.clone=function(o,r){return new e(this._rng,r)},Vr(e,[{key:`name`,get:function(){return`function`}}]),e})(qn);var id=(function(){var t=[].slice.call(arguments),i=t[0],n=i===void 0?`default`:i;switch(typeof n){case`object`:if(n instanceof qn)return n;break;case`function`:return new td(n);default:return new td(nd.default.apply(void 0,t))}throw new Error(`invalid RNG "`+n+`"`)});var Q0=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),function(){return t.next()*(i-e)+e}});function He(t){return new J0(t)}var J0=function(e){var i=this;this.n=void 0,this.isInt=function(){if(Number.isInteger(i.n))return i;throw new Error(`Expected number to be an integer, got `+i.n)},this.isPositive=function(){if(i.n>0)return i;throw new Error(`Expected number to be positive, got `+i.n)},this.lessThan=function(n){if(i.n<n)return i;throw new Error(`Expected number to be less than `+n+`, got `+i.n)},this.greaterThanOrEqual=function(n){if(i.n>=n)return i;throw new Error(`Expected number to be greater than or equal to `+n+`, got `+i.n)},this.greaterThan=function(n){if(i.n>n)return i;throw new Error(`Expected number to be greater than `+n+`, got `+i.n)},this.n=e};var ev=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),i===void 0&&(i=e===void 0?1:e,e=0),He(e).isInt(),He(i).isInt(),function(){return Math.floor(t.next()*(i-e+1)+e)}});var tv=(function(t){return function(){return t.next()>=.5}});var iv=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),function(){var n,o,r;do n=t.next()*2-1,o=t.next()*2-1,r=n*n+o*o;while(!r||r>1);return e+i*o*Math.sqrt(-2*Math.log(r)/r)}});var nv=(function(t,e,i){e===void 0&&(e=0),i===void 0&&(i=1);var n=t.normal(e,i);return function(){return Math.exp(n())}});var ov=(function(t,e){return e===void 0&&(e=.5),He(e).greaterThanOrEqual(0).lessThan(1),function(){return Math.floor(t.next()+e)}});var rv=(function(t,e,i){return e===void 0&&(e=1),i===void 0&&(i=.5),He(e).isInt().isPositive(),He(i).greaterThanOrEqual(0).lessThan(1),function(){for(var n=0,o=0;n++<e;)t.next()<i&&o++;return o}});var sv=(function(t,e){e===void 0&&(e=.5),He(e).greaterThan(0).lessThan(1);var i=1/Math.log(1-e);return function(){return Math.floor(1+Math.log(t.next())*i)}});var av=[0,0,.6931471805599453,1.791759469228055,3.1780538303479458,4.787491742782046,6.579251212010101,8.525161361065415,10.60460290274525,12.801827480081469];var lv=function(e){return av[e]};var uv=.9189385332046727;var dv=(function(t,e){if(e===void 0&&(e=1),He(e).isPositive(),e<10){var i=Math.exp(-e);return function(){for(var l=i,u=0,d=t.next();d>l;)d=d-l,l=e*l/++u;return u}}else{var n=Math.sqrt(e),o=.931+2.53*n,r=-.059+.02483*o,s=1.1239+1.1328/(o-3.4),a=.9277-3.6224/(o-2);return function(){for(;;){var l=void 0,u=t.next();if(u<=.86*a)return l=u/a-.43,Math.floor((2*r/(.5-Math.abs(l))+o)*l+e+.445);u>=a?l=t.next()-.5:(l=u/a-.93,l=(l<0?-.5:.5)-l,u=t.next()*a);var d=.5-Math.abs(l);if(!(d<.013&&u>d)){var c=Math.floor((2*r/d+o)*l+e+.445);if(u=u*s/(r/(d*d)+o),c>=10){var h=(c+.5)*Math.log(e/c)-e-uv+c-(.08333333333333333-(.002777777777777778-1/(1260*c*c))/(c*c))/c;if(Math.log(u*n)<=h)return c}else if(c>=0){var p,m=(p=lv(c))!=null?p:0;if(Math.log(u)<=c*Math.log(e)-e-m)return c}}}}}});var cv=(function(t,e){return e===void 0&&(e=1),He(e).isPositive(),function(){return-Math.log(1-t.next())/e}});var hv=(function(t,e){return e===void 0&&(e=1),He(e).isInt().greaterThanOrEqual(0),function(){for(var i=0,n=0;n<e;++n)i+=t.next();return i}});var fv=(function(t,e){e===void 0&&(e=1),He(e).isInt().isPositive();var i=t.irwinHall(e);return function(){return i()/e}});var pv=(function(t,e){e===void 0&&(e=1),He(e).greaterThanOrEqual(0);var i=1/e;return function(){return 1/Math.pow(1-t.next(),i)}});var mv=(function(t){od(e,t);function e(){return t.apply(this,arguments)||this}var i=e.prototype;return i.next=function(){return Math.random()},i.seed=function(o,r){},i.clone=function(){return new e},Vr(e,[{key:`name`,get:function(){return`default`}}]),e})(qn);var Hr=(function(){function t(i){var n=this;this._rng=void 0,this._patch=void 0,this._cache={},this.next=function(){return n._rng.next()},this.float=function(o,r){return n.uniform(o,r)()},this.int=function(o,r){return n.uniformInt(o,r)()},this.integer=function(o,r){return n.uniformInt(o,r)()},this.bool=function(){return n.uniformBoolean()()},this.boolean=function(){return n.uniformBoolean()()},this.uniform=function(o,r){return n._memoize(`uniform`,Q0,o,r)},this.uniformInt=function(o,r){return n._memoize(`uniformInt`,ev,o,r)},this.uniformBoolean=function(){return n._memoize(`uniformBoolean`,tv)},this.normal=function(o,r){return iv(n,o,r)},this.logNormal=function(o,r){return nv(n,o,r)},this.bernoulli=function(o){return ov(n,o)},this.binomial=function(o,r){return rv(n,o,r)},this.geometric=function(o){return sv(n,o)},this.poisson=function(o){return dv(n,o)},this.exponential=function(o){return cv(n,o)},this.irwinHall=function(o){return hv(n,o)},this.bates=function(o){return fv(n,o)},this.pareto=function(o){return pv(n,o)},i&&i instanceof qn?this.use(i):this.use(new mv),this._cache={}}var e=t.prototype;return e.clone=function(){var n=[].slice.call(arguments);return n.length?new t(id.apply(void 0,n)):new t(this.rng.clone())},e.use=function(){this._rng=id.apply(void 0,[].slice.call(arguments))},e.patch=function(){if(this._patch)throw new Error(`Math.random already patched`);this._patch=Math.random,Math.random=this.uniform()},e.unpatch=function(){this._patch&&(Math.random=this._patch,delete this._patch)},e.choice=function(n){if(!Array.isArray(n))throw new Error(`Random.choice expected input to be an array, got `+typeof n);var o=n?.length;if(o>0)return n[this.uniformInt(0,o-1)()];else return},e._memoize=function(n,o){var r=[].slice.call(arguments,2),s=``+r.join(`;`),a=this._cache[n];return(a===void 0||a.key!==s)&&(a={key:s,distribution:o.apply(void 0,[this].concat(r))},this._cache[n]=a),a.distribution},Vr(t,[{key:`rng`,get:function(){return this._rng}}]),t})();new Hr;var gv=`<div class="gl-box">
  <svg viewBox="0 0 55 60">
    <text x="27" y="56" class="gl-fps">00 FPS</text>
    <text x="28" y="8" class="gl-mem"></text>
    <rect x="0" y="14" rx="4" ry="4" width="55" height="32"></rect>
    <polyline class="gl-chart"></polyline>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-cpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-cpu" stroke-dasharray="0 27"/>
    <path d="M5.35 43c-.464 0-.812.377-.812.812v1.16c-.783.1972-1.421.812-1.595 1.624h-1.16c-.435 0-.812.348-.812.812s.348.812.812.812h1.102v1.653H1.812c-.464 0-.812.377-.812.812 0 .464.377.812.812.812h1.131c.1943.783.812 1.392 1.595 1.595v1.131c0 .464.377.812.812.812.464 0 .812-.377.812-.812V53.15h1.653v1.073c0 .464.377.812.812.812.464 0 .812-.377.812-.812v-1.131c.783-.1943 1.392-.812 1.595-1.595h1.131c.464 0 .812-.377.812-.812 0-.464-.377-.812-.812-.812h-1.073V48.22h1.102c.435 0 .812-.348.812-.812s-.348-.812-.812-.812h-1.16c-.1885-.783-.812-1.421-1.595-1.624v-1.131c0-.464-.377-.812-.812-.812-.464 0-.812.377-.812.812v1.073H6.162v-1.073c0-.464-.377-.812-.812-.812zm.58 3.48h2.088c.754 0 1.363.609 1.363 1.363v2.088c0 .754-.609 1.363-1.363 1.363H5.93c-.754 0-1.363-.609-1.363-1.363v-2.088c0-.754.609-1.363 1.363-1.363z"/>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-gpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-gpu" stroke-dasharray="0 27"/>
    <path d="M1.94775 43.3772a.736.736 0 10-.00416 1.472c.58535.00231.56465.1288.6348.3197.07015.18975.04933.43585.04933.43585l-.00653.05405v8.671a.736.736 0 101.472 0v-1.4145c.253.09522.52785.1495.81765.1495h5.267c1.2535 0 2.254-.9752 2.254-2.185v-3.105c0-1.2075-1.00625-2.185-2.254-2.185h-5.267c-.28865 0-.5635.05405-.8165.1495.01806-.16445.04209-.598-.1357-1.0787-.22425-.6072-.9499-1.2765-2.0125-1.2765zm2.9095 3.6455c.42435 0 .7659.36225.7659.8119v2.9785c0 .44965-.34155.8119-.7659.8119s-.7659-.36225-.7659-.8119v-2.9785c0-.44965.34155-.8119.7659-.8119zm4.117 0a2.3 2.3 0 012.3 2.3 2.3 2.3 0 01-2.3 2.3 2.3 2.3 0 01-2.3-2.3 2.3 2.3 0 012.3-2.3z"/>
  </svg>
</div>`;var vv=`#gl-bench {
  position:absolute;
  left:0;
  top:0;
  z-index:1000;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

#gl-bench div {
  position: relative;
  display: block;
  margin: 4px;
  padding: 0 7px 0 10px;
  background: #6c6;
  border-radius: 15px;
  cursor: pointer;
  opacity: 0.9;
}

#gl-bench svg {
  height: 60px;
  margin: 0 -1px;
}

#gl-bench text {
  font-size: 12px;
  font-family: Helvetica,Arial,sans-serif;
  font-weight: 700;
  dominant-baseline: middle;
  text-anchor: middle;
}

#gl-bench .gl-mem {
  font-size: 9px;
}

#gl-bench line {
  stroke-width: 5;
  stroke: #112211;
  stroke-linecap: round;
}

#gl-bench polyline {
  fill: none;
  stroke: #112211;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3.5;
}

#gl-bench rect {
  fill: #448844;
}

#gl-bench .opacity {
  stroke: #448844;
}
`;var $r=class{constructor(e,i={}){this.css=vv,this.svg=gv,this.paramLogger=()=>{},this.chartLogger=()=>{},this.chartLen=20,this.chartHz=20,this.names=[],this.cpuAccums=[],this.gpuAccums=[],this.activeAccums=[],this.chart=new Array(this.chartLen),this.now=()=>performance&&performance.now?performance.now():Date.now(),this.updateUI=()=>{[].forEach.call(this.nodes[`gl-gpu-svg`],a=>{a.style.display=this.trackGPU?`inline`:`none`})},Object.assign(this,i),this.detected=0,this.finished=[],this.isFramebuffer=0,this.frameId=0;let n,o=0,r,s=a=>{++o<20?n=requestAnimationFrame(s):(this.detected=Math.ceil(1e3*o/(a-r)/70),cancelAnimationFrame(n)),r||(r=a)};if(requestAnimationFrame(s),e){let a=async(u,d)=>Promise.resolve(setTimeout(()=>{e.getError();let c=this.now()-u;d.forEach((h,p)=>{h&&(this.gpuAccums[p]+=c)})},0)),l=(u,d,c)=>function(){let h=d.now();u.apply(c,arguments),d.trackGPU&&d.finished.push(a(h,d.activeAccums.slice(0)))};[`drawArrays`,`drawElements`,`drawArraysInstanced`,`drawBuffers`,`drawElementsInstanced`,`drawRangeElements`].forEach(u=>{e[u]&&(e[u]=l(e[u],this,e))}),e.getExtension=((u,d)=>function(){let c=u.apply(e,arguments);return c&&[`drawElementsInstancedANGLE`,`drawBuffersWEBGL`].forEach(h=>{c[h]&&(c[h]=l(c[h],d,c))}),c})(e.getExtension,this)}if(!this.withoutUI){this.dom||(this.dom=document.body);let a=document.createElement(`div`);a.id=`gl-bench`,this.dom.appendChild(a),this.dom.insertAdjacentHTML(`afterbegin`,`<style id="gl-bench-style">`+this.css+`</style>`),this.dom=a,this.dom.addEventListener(`click`,()=>{this.trackGPU=!this.trackGPU,this.updateUI()}),this.paramLogger=((l,u,d)=>{let c=[`gl-cpu`,`gl-gpu`,`gl-mem`,`gl-fps`,`gl-gpu-svg`,`gl-chart`],h=Object.assign({},c);return c.forEach(p=>h[p]=u.getElementsByClassName(p)),this.nodes=h,(p,m,S,C,P,R,T)=>{h[`gl-cpu`][p].style.strokeDasharray=(m*.27).toFixed(0)+` 100`,h[`gl-gpu`][p].style.strokeDasharray=(S*.27).toFixed(0)+` 100`,h[`gl-mem`][p].innerHTML=d[p]?d[p]:C?`mem: `+C.toFixed(0)+`mb`:``,h[`gl-fps`][p].innerHTML=P.toFixed(0)+` FPS`,l(d[p],m,S,C,P,R,T)}})(this.paramLogger,this.dom,this.names),this.chartLogger=((l,u)=>{let d={"gl-chart":u.getElementsByClassName(`gl-chart`)};return(c,h,p)=>{let m=``,S=h.length;for(let C=0;C<S;C++){let P=(p+C+1)%S;h[P]!=null&&(m=m+` `+(55*C/(S-1)).toFixed(1)+`,`+(45-h[P]*22/60/this.detected).toFixed(1))}d[`gl-chart`][c].setAttribute(`points`,m),l(this.names[c],h,p)}})(this.chartLogger,this.dom)}}addUI(e){this.names.indexOf(e)==-1&&(this.names.push(e),this.dom&&(this.dom.insertAdjacentHTML(`beforeend`,this.svg),this.updateUI()),this.cpuAccums.push(0),this.gpuAccums.push(0),this.activeAccums.push(!1))}nextFrame(e){this.frameId++;let i=e||this.now();if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=i;else{let n=i-this.paramTime;if(n>=1e3){let o=this.frameId-this.paramFrame,r=o/n*1e3;for(let s=0;s<this.names.length;s++){let a=this.cpuAccums[s]/n*100,l=this.gpuAccums[s]/n*100,u=performance&&performance.memory?performance.memory.usedJSHeapSize/(1<<20):0;this.paramLogger(s,a,l,u,r,n,o),this.cpuAccums[s]=0,Promise.all(this.finished).then(()=>{this.gpuAccums[s]=0,this.finished=[]})}this.paramFrame=this.frameId,this.paramTime=i}}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=i,this.circularId=0;else{let n=i-this.chartTime,o=this.chartHz*n/1e3;for(;--o>0&&this.detected;){let s=(this.frameId-this.chartFrame)/n*1e3;this.chart[this.circularId%this.chartLen]=s;for(let a=0;a<this.names.length;a++)this.chartLogger(a,this.chart,this.circularId);this.circularId++,this.chartFrame=this.frameId,this.chartTime=i}}}begin(e){this.updateAccums(e)}end(e){this.updateAccums(e)}updateAccums(e){let i=this.names.indexOf(e);i==-1&&(i=this.names.length,this.addUI(e));let n=this.now(),o=n-this.t0;for(let r=0;r<i+1;r++)this.activeAccums[r]&&(this.cpuAccums[r]+=o);this.activeAccums[i]=!this.activeAccums[i],this.t0=n}};var rd=$r;function Mt(t,e){if(!t){let i=new Error(e||`shadertools: assertion failed.`);throw Error.captureStackTrace?.(i,Mt),i}}var qr={number:{type:`number`,validate(t,e){return Number.isFinite(t)&&typeof e==`object`&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:`array`,validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function ad(t){let e={};for(let[i,n]of Object.entries(t))e[i]=xv(n);return e}function xv(t){let e=sd(t);if(e!==`object`)return s$1(r$1({value:t},qr[e]),{type:e});if(typeof t==`object`)return t?t.type!==void 0?s$1(r$1(r$1({},t),qr[t.type]),{type:t.type}):t.value===void 0?{type:`object`,value:t}:(e=sd(t.value),s$1(r$1(r$1({},t),qr[e]),{type:e})):{type:`object`,value:null};throw new Error(`props`)}function sd(t){return Array.isArray(t)||ArrayBuffer.isView(t)?`array`:typeof t}var yv={vertex:`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,fragment:`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`};var dd=/void\s+main\s*\([^)]*\)\s*\{\n?/;var cd=/}\n?[^{}]*$/;var Xr=[];var Oi=`__LUMA_INJECT_DECLARATIONS__`;function hd(t){let e={vertex:{},fragment:{}};for(let i in t){let n=t[i],o=Sv(i);typeof n==`string`&&(n={order:0,injection:n}),e[o][i]=n}return e}function Sv(t){let e=t.slice(0,2);switch(e){case`vs`:return`vertex`;case`fs`:return`fragment`;default:throw new Error(e)}}function Ui(t,e,i,n=!1){let o=e===`vertex`;for(let r in i){let s=i[r];s.sort((l,u)=>l.order-u.order),Xr.length=s.length;for(let l=0,u=s.length;l<u;++l)Xr[l]=s[l].injection;let a=`${Xr.join(`
`)}
`;switch(r){case`vs:#decl`:o&&(t=t.replace(Oi,a));break;case`vs:#main-start`:o&&(t=t.replace(dd,l=>l+a));break;case`vs:#main-end`:o&&(t=t.replace(cd,l=>a+l));break;case`fs:#decl`:o||(t=t.replace(Oi,a));break;case`fs:#main-start`:o||(t=t.replace(dd,l=>l+a));break;case`fs:#main-end`:o||(t=t.replace(cd,l=>a+l));break;default:t=t.replace(r,l=>l+a)}}return t=t.replace(Oi,``),n&&(t=t.replace(/\}\s*$/,r=>r+yv[e])),t}function ti(t){t.map(e=>bv(e))}function bv(t){if(t.instance)return;ti(t.dependencies||[]);let{propTypes:e={},deprecations:i=[],inject:n={}}=t,o={normalizedInjections:hd(n),parsedDeprecations:Pv(i)};e&&(o.propValidators=ad(e)),t.instance=o;let r={};e&&(r=Object.entries(e).reduce((s,[a,l])=>{let u=l?.value;return u&&(s[a]=u),s},{})),t.defaultUniforms=r$1(r$1({},t.defaultUniforms),r)}function jr(t,e,i){t.deprecations?.forEach(n=>{n.regex?.test(e)&&(n.deprecated?i.deprecated(n.old,n.new)():i.removed(n.old,n.new)())})}function Pv(t){return t.forEach(e=>{e.type===`function`?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),t}function ii(t){ti(t);let e={},i={};fd({modules:t,level:0,moduleMap:e,moduleDepth:i});let n=Object.keys(i).sort((o,r)=>i[r]-i[o]).map(o=>e[o]);return ti(n),n}function fd(t){let{modules:e,level:i,moduleMap:n,moduleDepth:o}=t;if(i>=5)throw new Error(`Possible loop in shader dependency graph`);for(let r of e)n[r.name]=r,(o[r.name]===void 0||o[r.name]<i)&&(o[r.name]=i);for(let r of e)r.dependencies&&fd({modules:r.dependencies,level:i+1,moduleMap:n,moduleDepth:o})}var kv=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/;var wv=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function md(t){return`${t.name}Uniforms`}function Tv(t,e){let i=e===`wgsl`?t.source:e===`vertex`?t.vs:t.fs;if(!i)return null;let n=md(t);return Av(i,e===`wgsl`?`wgsl`:`glsl`,n)}function Cv(t,e){let i=Object.keys(t.uniformTypes||{});if(!i.length)return null;let n=Tv(t,e);return n?{moduleName:t.name,uniformBlockName:md(t),stage:e,expectedUniformNames:i,actualUniformNames:n,matches:Rv(i,n)}:null}function gd(t,e,i={}){let n=Cv(t,e);if(!n||n.matches)return n;let o=Dv(n);return i.log?.error?.(o,n)(),i.throwOnError!==!1&&Mt(!1,o),n}function vd(t){let e=[],i=Lv(t);for(let n of i.matchAll(wv)){let o=n[1]?.trim()||null;e.push({blockName:n[2],body:n[3],instanceName:n[4]||null,layoutQualifier:o,hasLayoutQualifier:!!o,isStd140:!!(o&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(o))})}return e}function xd(t,e,i,n){let o=vd(t).filter(s=>!s.isStd140),r=/* @__PURE__ */ new Set;for(let s of o){if(r.has(s.blockName))continue;r.add(s.blockName);let a=n?.label?`${n.label} `:``,l=s.hasLayoutQualifier?`declares ${zv(s.layoutQualifier)} instead of layout(std140)`:`does not declare layout(std140)`,u=`${a}${e} shader uniform block ${s.blockName} ${l}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;i?.warn?.(u,s)()}return o}function Av(t,e,i){let n=e===`wgsl`?_v(t,i):Iv(t,i);if(!n)return null;let o=[];for(let r of n.split(`
`)){let s=r.replace(/\/\/.*$/,``).trim();if(!s||s.startsWith(`#`))continue;let a=e===`wgsl`?s.match(/^([A-Za-z0-9_]+)\s*:/):s.match(kv);a&&o.push(a[1])}return o}function _v(t,e){let i=new RegExp(`\\bstruct\\s+${e}\\b`,`m`).exec(t);if(!i)return null;let n=t.indexOf(`{`,i.index);if(n<0)return null;let o=0;for(let r=n;r<t.length;r++){let s=t[r];if(s===`{`){o++;continue}if(s===`}`&&(o--,o===0))return t.slice(n+1,r)}return null}function Iv(t,e){return vd(t).find(n=>n.blockName===e)?.body||null}function Rv(t,e){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(t[i]!==e[i])return!1;return!0}function Dv(t){let{expectedUniformNames:e,actualUniformNames:i}=t,n=e.filter(a=>!i.includes(a)),o=i.filter(a=>!e.includes(a)),r=[`Expected ${e.length} fields, found ${i.length}.`],s=Fv(e,i);return s&&r.push(s),n.length&&r.push(`Missing from shader block (${n.length}): ${pd(n)}.`),o.length&&r.push(`Unexpected in shader block (${o.length}): ${pd(o)}.`),e.length<=12&&i.length<=12&&(n.length||o.length)&&(r.push(`Expected: ${e.join(`, `)}.`),r.push(`Actual: ${i.join(`, `)}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${r.join(` `)}`}function Lv(t){return t.replace(/\/\*[\s\S]*?\*\//g,``).replace(/\/\/.*$/gm,``)}function zv(t){return t.replace(/\s+/g,` `).trim()}function Fv(t,e){let i=Math.min(t.length,e.length);for(let n=0;n<i;n++)if(t[n]!==e[n])return`First mismatch at field ${n+1}: expected ${t[n]}, found ${e[n]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function pd(t,e=8){if(t.length<=e)return t.join(`, `);let i=t.length-e;return`${t.slice(0,e).join(`, `)}, ... (${i} more)`}function yd(t){switch(t?.gpu.toLowerCase()){case`apple`:return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`nvidia`:return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case`intel`:return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`amd`:return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function bd(t,e){if(Number(t.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error(`luma.gl v9 only supports GLSL 3.00 shader sources`);switch(e){case`vertex`:return t=Sd(t,Ev),t;case`fragment`:return t=Sd(t,Mv),t;default:throw new Error(e)}}var Pd=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,`textureLod(`],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,`texture(`]];var Ev=[...Pd,[Yr(`attribute`),`in $1`],[Yr(`varying`),`out $1`]];var Mv=[...Pd,[Yr(`varying`),`in $1`]];function Sd(t,e){for(let[i,n]of e)t=t.replace(i,n);return t}function Yr(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,`g`)}function Zr(t,e){let i=``;for(let n in t){let o=t[n];if(i+=`void ${o.signature} {
`,o.header&&(i+=`  ${o.header}`),e[n]){let r=e[n];r.sort((s,a)=>s.order-a.order);for(let s of r)i+=`  ${s.injection}
`}o.footer&&(i+=`  ${o.footer}`),i+=`}
`}return i}function Kr(t){let e={vertex:{},fragment:{}};for(let i of t){let n,o;typeof i!=`string`?(n=i,o=n.hook):(n={},o=i),o=o.trim();let[r,s]=o.split(`:`),a=o.replace(/\(.+/,``),l=Object.assign(n,{signature:s});switch(r){case`vs`:e.vertex[a]=l;break;case`fs`:e.fragment[a]=l;break;default:throw new Error(r)}}return e}function kd(t,e){return{name:Nv(t,e),language:`glsl`,version:Bv(t)}}function Nv(t,e=`unnamed`){let n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return n?n[1]:e}function Bv(t){let e=100,i=t.match(/[^\s]+/g);if(i&&i.length>=2&&i[0]===`#version`){let n=parseInt(i[1],10);Number.isFinite(n)&&(e=n)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}var Fe=`(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)`;var ni=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Fe}`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${Fe}`,`g`)];var Xn=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Fe}`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${Fe}`,`g`)];var wd=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Fe}`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Fe}`,`g`)];var Ov=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Fe}`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Fe}`,`g`),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Fe}`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Fe}`,`g`)];function jn(t){let e=t.split(``),i=0,n=0,o=!1,r=!1,s=!1;for(;i<t.length;){let a=t[i],l=t[i+1];if(r){s?s=!1:a===`\\`?s=!0:a===`"`&&(r=!1),i++;continue}if(o){a===`
`||a===`\r`?o=!1:e[i]=` `,i++;continue}if(n>0){if(a===`/`&&l===`*`){e[i]=` `,e[i+1]=` `,n++,i+=2;continue}if(a===`*`&&l===`/`){e[i]=` `,e[i+1]=` `,n--,i+=2;continue}a!==`
`&&a!==`\r`&&(e[i]=` `),i++;continue}if(a===`"`){r=!0,i++;continue}if(a===`/`&&l===`/`){e[i]=` `,e[i+1]=` `,o=!0,i+=2;continue}if(a===`/`&&l===`*`){e[i]=` `,e[i+1]=` `,n=1,i+=2;continue}i++}return e.join(``)}function Nt(t,e){let i=jn(t),n=[];for(let o of e){o.lastIndex=0;let r;for(r=o.exec(i);r;){let s=o===e[0],a=r.index,l=r[0].length;n.push({match:t.slice(a,a+l),index:a,length:l,bindingToken:r[s?1:2],groupToken:r[s?2:1],accessDeclaration:r[3]?.trim(),name:r[4]}),r=o.exec(i)}}return n.sort((o,r)=>o.index-r.index)}function Qr(t,e,i){let n=Nt(t,e);if(!n.length)return t;let o=``,r=0;for(let s of n)o+=t.slice(r,s.index),o+=i(s),r=s.index+s.length;return o+=t.slice(r),o}function Jr(t){return/@binding\(\s*auto\s*\)/.test(jn(t))}function Td(t,e){return Nt(t,e===ni||e===Xn?Ov:e).find(n=>n.bindingToken===`auto`)}var Cd=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Fe}\\s*:\\s*([^;]+);`,`g`),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Fe}\\s*:\\s*([^;]+);`,`g`)];function Yn(t,e=[]){let i=jn(t),n=/* @__PURE__ */ new Map;for(let r of e)n.set(Ad(r.name,r.group,r.location),r.moduleName);let o=[];for(let r of Cd){r.lastIndex=0;let s;for(s=r.exec(i);s;){let a=r===Cd[0],l=Number(s[a?1:2]),u=Number(s[a?2:1]),d=s[3]?.trim(),c=s[4],h=s[5].trim(),p=n.get(Ad(c,u,l));o.push(Uv({name:c,group:u,binding:l,owner:p?`module`:`application`,moduleName:p,accessDeclaration:d,resourceType:h})),s=r.exec(i)}}return o.sort((r,s)=>r.group!==s.group?r.group-s.group:r.binding!==s.binding?r.binding-s.binding:r.name.localeCompare(s.name))}function Uv(t){let e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:`unknown`,moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){let i=t.accessDeclaration.split(`,`).map(n=>n.trim());if(i[0]===`uniform`)return s$1(r$1({},e),{kind:`uniform`,access:`uniform`});if(i[0]===`storage`){let n=i[1]||`read_write`;return s$1(r$1({},e),{kind:n===`read`?`read-only-storage`:`storage`,access:n})}}return t.resourceType===`sampler`||t.resourceType===`sampler_comparison`?s$1(r$1({},e),{kind:`sampler`,samplerKind:t.resourceType===`sampler_comparison`?`comparison`:`filtering`}):t.resourceType.startsWith(`texture_storage_`)?s$1(r$1({},e),{kind:`storage-texture`,access:Wv(t.resourceType),viewDimension:_d(t.resourceType)}):t.resourceType.startsWith(`texture_`)?s$1(r$1({},e),{kind:`texture`,viewDimension:_d(t.resourceType),sampleType:Gv(t.resourceType),multisampled:t.resourceType.startsWith(`texture_multisampled_`)}):e}function Ad(t,e,i){return`${e}:${i}:${t}`}function _d(t){if(t.includes(`cube_array`))return`cube-array`;if(t.includes(`2d_array`))return`2d-array`;if(t.includes(`cube`))return`cube`;if(t.includes(`3d`))return`3d`;if(t.includes(`2d`))return`2d`;if(t.includes(`1d`))return`1d`}function Gv(t){if(t.startsWith(`texture_depth_`))return`depth`;if(t.includes(`<i32>`))return`sint`;if(t.includes(`<u32>`))return`uint`;if(t.includes(`<f32>`))return`float`}function Wv(t){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t)?.[1]}var es=`

${Oi}
`;var Gi=100;var Vv=`precision highp float;
`;function Ld(t){let e=ii(t.modules||[]),{source:i,bindingAssignments:n}=Hv(t.platformInfo,s$1(r$1({},t),{source:t.source,stage:`vertex`,modules:e}));return{source:i,getUniforms:Fd(e),bindingAssignments:n,bindingTable:Yn(i,n)}}function zd(t){let{vs:e,fs:i}=t,n=ii(t.modules||[]);return{vs:Id(t.platformInfo,s$1(r$1({},t),{source:e,stage:`vertex`,modules:n})),fs:Id(t.platformInfo,s$1(r$1({},t),{source:i,stage:`fragment`,modules:n})),getUniforms:Fd(n)}}function Hv(t,e){let{source:i,stage:n,modules:o,hookFunctions:r=[],inject:s={},log:a}=e;Mt(typeof i==`string`,`shader source must be a string`);let l=i,u=``,d=Kr(r),c={},h={},p={};for(let T in s){let v=typeof s[T]==`string`?{injection:s[T],order:0}:s[T],y=/^(v|f)s:(#)?([\w-]+)$/.exec(T);if(y){let w=y[2],_=y[3];w?_===`decl`?h[T]=[v]:p[T]=[v]:c[T]=[v]}else p[T]=[v]}let m=o,S=Xv(l),C=qv(S.source),P=Kv(m,e._bindingRegistry,C),R=[];for(let T of m){a&&jr(T,l,a);let v=jv(Ed(T,`wgsl`,a),T,{usedBindingsByGroup:C,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:P});R.push(...v.bindingAssignments);let y=v.source;u+=y;let w=T.injections?.[n]||{};for(let _ in w){let D=/^(v|f)s:#([\w-]+)$/.exec(_);if(D){let U=D[2]===`decl`?h:p;U[_]=U[_]||[],U[_].push(w[_])}else c[_]=c[_]||[],c[_].push(w[_])}}return u+=es,u=Ui(u,n,h),u+=Zr(d[n],c),u+=ix(R),u+=S.source,u=Ui(u,n,p),tx(u),{source:u,bindingAssignments:R}}function Id(t,e){let{source:i,stage:n,language:o=`glsl`,modules:r,defines:s={},hookFunctions:a=[],inject:l={},prologue:u=!0,log:d}=e;Mt(typeof i==`string`,`shader source must be a string`);let c=o===`glsl`?kd(i).version:-1,h=t.shaderLanguageVersion,p=c===100?`#version 100`:`#version 300 es`,S=i.split(`
`).slice(1).join(`
`),C={};r.forEach(w=>{Object.assign(C,w.defines)}),Object.assign(C,s);let P=``;switch(o){case`wgsl`:break;case`glsl`:P=u?`${p}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${n.toUpperCase()}`}

${yd(t)}
${n===`fragment`?Vv:``}

// ----- APPLICATION DEFINES -------------------------

${$v(C)}

`:`${p}
`}let R=Kr(a),T={},v={},y={};for(let w in l){let _=typeof l[w]==`string`?{injection:l[w],order:0}:l[w],D=/^(v|f)s:(#)?([\w-]+)$/.exec(w);if(D){let B=D[2],U=D[3];B?U===`decl`?v[w]=[_]:y[w]=[_]:T[w]=[_]}else y[w]=[_]}for(let w of r){d&&jr(w,S,d);let _=Ed(w,n,d);P+=_;let D=w.instance?.normalizedInjections[n]||{};for(let B in D){let U=/^(v|f)s:#([\w-]+)$/.exec(B);if(U){let N=U[2]===`decl`?v:y;N[B]=N[B]||[],N[B].push(D[B])}else T[B]=T[B]||[],T[B].push(D[B])}}return P+=`// ----- MAIN SHADER SOURCE -------------------------`,P+=es,P=Ui(P,n,v),P+=Zr(R[n],T),P+=S,P=Ui(P,n,y),o===`glsl`&&c!==h&&(P=bd(P,n)),o===`glsl`&&xd(P,n,d),P.trim()}function Fd(t){return function(i){let n={};for(let o of t){let r=o.getUniforms?.(i,n);Object.assign(n,r)}return n}}function $v(t={}){let e=``;for(let i in t){let n=t[i];(n||Number.isFinite(n))&&(e+=`#define ${i.toUpperCase()} ${t[i]}
`)}return e}function Ed(t,e,i){let n;switch(e){case`vertex`:n=t.vs||``;break;case`fragment`:n=t.fs||``;break;case`wgsl`:n=t.source||``;break;default:Mt(!1)}if(!t.name)throw new Error(`Shader module must have a name`);gd(t,e,{log:i});let o=t.name.toUpperCase().replace(/[^0-9a-z]/gi,`_`),r=`// ----- MODULE ${t.name} ---------------

`;return e!==`wgsl`&&(r+=`#define MODULE_${o}
`),r+=`${n}
`,r}function qv(t){let e=/* @__PURE__ */ new Map;for(let i of Nt(t,wd)){let n=Number(i.bindingToken),o=Number(i.groupToken);ts(o,n,i.name),oi(e,o,n,`application binding "${i.name}"`)}return e}function Xv(t){let e=Nt(t,Xn),i=/* @__PURE__ */ new Map;for(let r of e){if(r.bindingToken===`auto`)continue;let s=Number(r.bindingToken),a=Number(r.groupToken);ts(a,s,r.name),oi(i,a,s,`application binding "${r.name}"`)}let n={sawSupportedBindingDeclaration:e.length>0},o=Qr(t,Xn,r=>Zv(r,i,n));if(Jr(t)&&!n.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o}}function jv(t,e,i){let n=[],r={sawSupportedBindingDeclaration:Nt(t,ni).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot==`number`?e.firstBindingSlot:null},s=Qr(t,ni,a=>Yv(a,{module:e,context:i,bindingAssignments:n,relocationState:r}));if(Jr(t)&&!r.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:s,bindingAssignments:n}}function Yv(t,e){let{module:i,context:n,bindingAssignments:o,relocationState:r}=e,{match:s,bindingToken:a,groupToken:l,name:u}=t,d=Number(l);if(a===`auto`){let h=Md(d,i.name,u),p=n.bindingRegistry?.get(h),m=p!==void 0?p:r.nextHintedBindingLocation===null?Dd(d,n.usedBindingsByGroup):Dd(d,n.usedBindingsByGroup,r.nextHintedBindingLocation);return Rd(i.name,d,m,u),p!==void 0&&Qv(n.reservedBindingKeysByGroup,d,m,h)?(o.push({moduleName:i.name,name:u,group:d,location:m}),s.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(oi(n.usedBindingsByGroup,d,m,`module "${i.name}" binding "${u}"`),n.bindingRegistry?.set(h,m),o.push({moduleName:i.name,name:u,group:d,location:m}),r.nextHintedBindingLocation!==null&&p===void 0&&(r.nextHintedBindingLocation=m+1),s.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}let c=Number(a);return Rd(i.name,d,c,u),oi(n.usedBindingsByGroup,d,c,`module "${i.name}" binding "${u}"`),o.push({moduleName:i.name,name:u,group:d,location:c}),s}function Zv(t,e,i){let{match:n,bindingToken:o,groupToken:r,name:s}=t,a=Number(r);if(o===`auto`){let l=ex(a,e);return ts(a,l,s),oi(e,a,l,`application binding "${s}"`),n.replace(/@binding\(\s*auto\s*\)/,`@binding(${l})`)}return i.sawSupportedBindingDeclaration=!0,n}function Kv(t,e,i){let n=/* @__PURE__ */ new Map;if(!e)return n;for(let o of t)for(let r of Jv(o)){let s=Md(r.group,o.name,r.name),a=e.get(s);if(a!==void 0){let l=n.get(r.group)||/* @__PURE__ */ new Map,u=l.get(a);if(u&&u!==s)throw new Error(`Duplicate WGSL binding reservation for modules "${u}" and "${s}": group ${r.group}, binding ${a}.`);oi(i,r.group,a,`registered module binding "${s}"`),l.set(a,s),n.set(r.group,l)}}return n}function Qv(t,e,i,n){let o=t.get(e);if(!o)return!1;let r=o.get(i);if(!r)return!1;if(r!==n)throw new Error(`Registered module binding "${n}" collided with "${r}": group ${e}, binding ${i}.`);return!0}function Jv(t){let e=[],i=t.source||``;for(let n of Nt(i,ni))e.push({name:n.name,group:Number(n.groupToken)});return e}function ts(t,e,i){if(t===0&&e>=Gi)throw new Error(`Application binding "${i}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${Gi}.`)}function Rd(t,e,i,n){if(e===0&&i<Gi)throw new Error(`Module "${t}" binding "${n}" in group 0 uses reserved application binding ${i}. Module-owned explicit group-0 bindings must be ${Gi} or higher.`)}function oi(t,e,i,n){let o=t.get(e)||/* @__PURE__ */ new Set;if(o.has(i))throw new Error(`Duplicate WGSL binding assignment for ${n}: group ${e}, binding ${i}.`);o.add(i),t.set(e,o)}function Dd(t,e,i){let n=e.get(t)||/* @__PURE__ */ new Set,o=i??(t===0?Gi:n.size>0?Math.max(...n)+1:0);for(;n.has(o);)o++;return o}function ex(t,e){let i=e.get(t)||/* @__PURE__ */ new Set,n=0;for(;i.has(n);)n++;return n}function tx(t){let e=Td(t,ni);if(!e)return;let i=nx(t,e.index);throw i?/* @__PURE__ */ new Error(`Unresolved @binding(auto) for module "${i}" binding "${e.name}" remained in assembled WGSL source.`):ox(t,e.index)?/* @__PURE__ */ new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):/* @__PURE__ */ new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${rx(e.match)}".`)}function ix(t){if(t.length===0)return``;let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let i of t)e+=`// ${i.moduleName}.${i.name} -> @group(${i.group}) @binding(${i.location})
`;return e+=`
`,e}function Md(t,e,i){return`${t}:${e}:${i}`}function nx(t,e){let i=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,n,o;for(o=i.exec(t);o&&o.index<=e;)n=o[1],o=i.exec(t);return n}function ox(t,e){let i=t.indexOf(es);return i>=0?e>i:!0}function rx(t){return t.replace(/\s+/g,` `).trim()}var is=`([a-zA-Z_][a-zA-Z0-9_]*)`;var sx=new RegExp(`^\\s*\\#\\s*ifdef\\s*${is}\\s*$`);var ax=new RegExp(`^\\s*\\#\\s*ifndef\\s*${is}\\s*(?:\\/\\/.*)?$`);var lx=/^\s*\#\s*else\s*(?:\/\/.*)?$/;var ux=/^\s*\#\s*endif\s*$/;var dx=new RegExp(`^\\s*\\#\\s*ifdef\\s*${is}\\s*(?:\\/\\/.*)?$`);var cx=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Nd(t,e){let i=t.split(`
`),n=[],o=[],r=!0;for(let s of i){let a=s.match(dx)||s.match(sx),l=s.match(ax),u=s.match(lx),d=s.match(cx)||s.match(ux);if(a||l){let c=(a||l)?.[1],h=!!e?.defines?.[c],p=a?h:!h,m=r&&p;o.push({parentActive:r,branchTaken:p,active:m}),r=m}else if(u){let c=o[o.length-1];if(!c)throw new Error(`Encountered #else without matching #ifdef or #ifndef`);c.active=c.parentActive&&!c.branchTaken,c.branchTaken=!0,r=c.active}else d?(o.pop(),r=o.length?o[o.length-1].active:!0):r&&n.push(s)}if(o.length>0)throw new Error(`Unterminated conditional block in shader source`);return n.join(`
`)}var Wi=class t{static defaultShaderAssembler;_hookFunctions=[];_defaultModules=[];_wgslBindingRegistry=/* @__PURE__ */ new Map;static getDefaultShaderAssembler(){return t.defaultShaderAssembler=t.defaultShaderAssembler||new t,t.defaultShaderAssembler}addDefaultModule(e){this._defaultModules.find(i=>i.name===(typeof e==`string`?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){let i=typeof e==`string`?e:e.name;this._defaultModules=this._defaultModules.filter(n=>n.name!==i)}addShaderHook(e,i){i&&(e=Object.assign(i,{hook:e})),this._hookFunctions.push(e)}assembleWGSLShader(e){let i=this._getModuleList(e.modules),n=this._hookFunctions,{source:o,getUniforms:r,bindingAssignments:s}=Ld(s$1(r$1({},e),{source:e.source,_bindingRegistry:this._wgslBindingRegistry,modules:i,hookFunctions:n})),a=r$1(r$1({},i.reduce((u,d)=>(Object.assign(u,d.defines),u),{})),e.defines),l=e.platformInfo.shaderLanguage===`wgsl`?Nd(o,{defines:a}):o;return{source:l,getUniforms:r,modules:i,bindingAssignments:s,bindingTable:Yn(l,s)}}assembleGLSLShaderPair(e){let i=this._getModuleList(e.modules),n=this._hookFunctions,o=zd(s$1(r$1({},e),{vs:e.vs,fs:e.fs,modules:i,hookFunctions:n}));return s$1(r$1({},o),{modules:i})}_getModuleList(e=[]){let i=new Array(this._defaultModules.length+e.length),n={},o=0;for(let r=0,s=this._defaultModules.length;r<s;++r){let a=this._defaultModules[r],l=a.name;i[o++]=a,n[l]=!0}for(let r=0,s=e.length;r<s;++r){let a=e[r],l=a.name;n[l]||(i[o++]=a,n[l]=!0)}return i.length=o,ti(i),i}};var ns={};function ri(t=`id`){ns[t]=ns[t]||1;return`${t}-${ns[t]++}`}var Zn=class{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e){if(this.id=e.id||ri(`geometry`),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&y.INDEX))throw new Error(`Index buffer must have INDEX usage`)}destroy(){this.indices?.destroy();for(let e of Object.values(this.attributes))e.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}};function Bd(t,e){if(e instanceof Zn)return e;let i=hx(t,e),{attributes:n,bufferLayout:o}=fx(t,e);return new Zn({topology:e.topology||`triangle-list`,bufferLayout:o,vertexCount:e.vertexCount,indices:i,attributes:n})}function hx(t,e){if(!e.indices)return;let i=e.indices.value;return t.createBuffer({usage:y.INDEX,data:i})}function fx(t,e){let i=[],n={};for(let[r,s]of Object.entries(e.attributes)){let a=r;switch(r){case`POSITION`:a=`positions`;break;case`NORMAL`:a=`normals`;break;case`TEXCOORD_0`:a=`texCoords`;break;case`TEXCOORD_1`:a=`texCoords1`;break;case`COLOR_0`:a=`colors`}if(s){n[a]=t.createBuffer({data:s.value,id:`${r}-buffer`});let{value:l,size:u,normalized:d}=s;if(u===void 0)throw new Error(`Attribute ${r} is missing a size`);i.push({name:a,format:oe.getVertexFormatFromAttribute(l,u,d)})}}return{attributes:n,bufferLayout:i,vertexCount:e._calculateVertexCount(e.attributes,e.indices)}}function Od(t,e){let i={},n=`Values`;if(t.attributes.length===0&&!t.varyings?.length)return{"No attributes or varyings":{[n]:`N/A`}};for(let o of t.attributes)if(o){let r=`${o.location} ${o.name}: ${o.type}`;i[`in ${r}`]={[n]:o.stepMode||`vertex`}}for(let o of t.varyings||[]){let r=`${o.location} ${o.name}`;i[`out ${r}`]={[n]:JSON.stringify(o)}}return i}var Ud=`__debugFramebufferState`;function Wd(t,e,i){if(t.device.type!==`webgl`)return;let n=gx(t.device);if(!n.flushing){if(xx(t)){px(t,i,n);return}e&&vx(e)&&e.handle!==null&&(n.queuedFramebuffers.includes(e)||n.queuedFramebuffers.push(e))}}function px(t,e,i){if(i.queuedFramebuffers.length===0)return;let{gl:o}=t.device,r=o.getParameter(36010),s=o.getParameter(36006),[a,l]=t.device.getDefaultCanvasContext().getDrawingBufferSize(),u=Gd(e.top,8),d=Gd(e.left,8);i.flushing=!0;try{for(let c of i.queuedFramebuffers){let[h,p,m,S,C]=mx({framebuffer:c,targetWidth:a,targetHeight:l,topPx:u,leftPx:d,minimap:e.minimap});o.bindFramebuffer(36008,c.handle),o.bindFramebuffer(36009,null),o.blitFramebuffer(0,0,c.width,c.height,h,p,m,S,16384,9728),u+=C+8}}finally{o.bindFramebuffer(36008,r),o.bindFramebuffer(36009,s),i.flushing=!1}}function mx(t){let{framebuffer:e,targetWidth:i,targetHeight:n,topPx:o,leftPx:r,minimap:s}=t,a=s?Math.max(Math.floor(i/4),1):i,l=s?Math.max(Math.floor(n/4),1):n,u=Math.min(a/e.width,l/e.height),d=Math.max(Math.floor(e.width*u),1),c=Math.max(Math.floor(e.height*u),1),h=r,p=Math.max(n-o-c,0);return[h,p,h+d,p+c,c]}function gx(t){return t.userData[Ud]||={flushing:!1,queuedFramebuffers:[]},t.userData[Ud]}function vx(t){return`colorAttachments`in t}function xx(t){let e=t.props.framebuffer;return!e||e.handle===null}function Gd(t,e){if(!t)return e;let i=Number.parseInt(t,10);return Number.isFinite(i)?i:e}function Kn(t,e,i){if(t===e)return!0;if(!i||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(!Kn(t[n],e[n],i-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t==`object`&&typeof e==`object`){let n=Object.keys(t),o=Object.keys(e);if(n.length!==o.length)return!1;for(let r of n)if(!e.hasOwnProperty(r)||!Kn(t[r],e[r],i-1))return!1;return!0}return!1}var si=class{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(i=>i.name===e)||null}getAttributeNamesForBuffer(e){return e.attributes?e.attributes?.map(i=>i.attribute):[e.name]}mergeBufferLayouts(e,i){let n=[...e];for(let o of i){let r=n.findIndex(s=>s.name===o.name);r<0?n.push(o):n[r]=o}return n}getBufferIndex(e){let i=this.bufferLayouts.findIndex(n=>n.name===e);return i===-1&&d.warn(`BufferLayout: Missing buffer for "${e}".`)(),i}};function Vd(t,e){let i=1/0;for(let n of t){let o=e[n];o!==void 0&&(i=Math.min(i,o))}return i}function Hd(t,e){let i=Object.fromEntries(t.attributes.map(o=>[o.name,o.location])),n=e.slice();return n.sort((o,r)=>{let s=o.attributes?o.attributes.map(d=>d.attribute):[o.name],a=r.attributes?r.attributes.map(d=>d.attribute):[r.name];return Vd(s,i)-Vd(a,i)}),n}function os(t,e){if(!t||!e.some(n=>n.bindingLayout?.length))return t;let i=s$1(r$1({},t),{bindings:t.bindings.map(n=>r$1({},n))});`attributes`in(t||{})&&(i.attributes=t?.attributes||[]);for(let n of e)for(let o of n.bindingLayout||[])for(let r of yx(o.name)){let s=i.bindings.find(a=>a.name===r);s?.group===0&&(s.group=o.group)}return i}function $d(t){return!!(t.uniformTypes&&!Sx(t.uniformTypes))}function yx(t){let e=/* @__PURE__ */ new Set([t,`${t}Uniforms`]);return t.endsWith(`Uniforms`)||e.add(`${t}Sampler`),[...e]}function Sx(t){for(let e in t)return!1;return!0}function qd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Xd(t){return Array.isArray(t)?t.length===0||typeof t[0]==`number`:!1}function rs(t){return qd(t)||Xd(t)}function bx(t){return rs(t)||typeof t==`number`||typeof t==`boolean`}function jd(t,e={}){let i={bindings:{},uniforms:{}};return Object.keys(t).forEach(n=>{let o=t[n];Object.prototype.hasOwnProperty.call(e,n)||bx(o)?i.uniforms[n]=o:i.bindings[n]=o}),i}var Qn=class{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;constructor(e,i){Object.assign(this.options,i);let n=ii(Object.values(e).filter(Px));for(let o of n)e[o.name]=o;d.log(1,`Creating ShaderInputs with modules`,Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[o,r]of Object.entries(e))r&&(this._addModule(r),r.name&&o!==r.name&&!this.options.disableWarnings&&d.warn(`Module name: ${o} vs ${r.name}`)())}destroy(){}setProps(e){for(let i of Object.keys(e)){let n=i,o=e[n]||{},r=this.modules[n];if(!r)this.options.disableWarnings||d.warn(`Module ${i} not found`)();else{let s=this.moduleUniforms[n],a=this.moduleBindings[n],{uniforms:u,bindings:d}=jd(r.getUniforms?.(o,s)||o,r.uniformTypes);this.moduleUniforms[n]=Yd(s,u,r.uniformTypes),this.moduleBindings[n]=r$1(r$1({},a),d)}}}getModules(){return Object.values(this.modules)}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let i of Object.values(this.moduleBindings))Object.assign(e,i);return e}getDebugTable(){let e={};for(let[i,n]of Object.entries(this.moduleUniforms))for(let[o,r]of Object.entries(n))e[`${i}.${o}`]={type:this.modules[i].uniformTypes?.[o],value:String(r)};return e}_addModule(e){let i=e.name;this.moduleUniforms[i]=Yd({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[i]={}}};function Yd(t={},e={},i={}){let n=r$1({},t);for(let[o,r]of Object.entries(e))r!==void 0&&(n[o]=ss(t[o],r,i[o]));return n}function ss(t,e,i){if(!i||typeof i==`string`)return Vi(e);if(Array.isArray(i)){if(as(e)||!Array.isArray(e))return Vi(e);let s=Array.isArray(t)&&!as(t)?[...t]:[],a=s.slice();for(let l=0;l<e.length;l++){let u=e[l];u!==void 0&&(a[l]=ss(s[l],u,i[0]))}return a}if(!ls(e))return Vi(e);let n=i,o=ls(t)?t:{},r=r$1({},o);for(let[s,a]of Object.entries(e))a!==void 0&&(r[s]=ss(o[s],a,n[s]));return r}function Vi(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?as(t)?t.slice():t.map(i=>i===void 0?void 0:Vi(i)):ls(t)?Object.fromEntries(Object.entries(t).map(([e,i])=>[e,i===void 0?void 0:Vi(i)])):t}function as(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]==`number`)}function ls(t){return!!t&&typeof t==`object`&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function Px(t){return!!t?.dependencies}var us={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Hi(t){return t?Array.isArray(t)?t[0]??null:t:null}function Zd(t){let{dimension:e,data:i}=t;if(!i)return null;switch(e){case`1d`:{let n=Hi(i);if(!n)return null;let{width:o}=$i(n);return{width:o,height:1}}case`2d`:{let n=Hi(i);return n?$i(n):null}case`3d`:case`2d-array`:{if(!Array.isArray(i)||i.length===0)return null;let n=Hi(i[0]);return n?$i(n):null}case`cube`:{let n=Object.keys(i)[0]??null;if(!n)return null;let o=i[n],r=Hi(o);return r?$i(r):null}case`cube-array`:{if(!Array.isArray(i)||i.length===0)return null;let n=i[0],o=Object.keys(n)[0]??null;if(!o)return null;let r=Hi(n[o]);return r?$i(r):null}default:return null}}function $i(t){if(rr$1(t))return ir$1(t);if(typeof t==`object`&&`width`in t&&`height`in t)return{width:t.width,height:t.height};throw new Error(`Unsupported mip-level data`)}function kx(t){return typeof t==`object`&&t!==null&&`data`in t&&`width`in t&&`height`in t}function wx(t){return ArrayBuffer.isView(t)}function ds(t){let{textureFormat:e,format:i}=t;if(e&&i&&e!==i)throw new Error(`Conflicting texture formats "${e}" and "${i}" provided for the same mip level`);return e??i}function Kd(t){let e=us[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function Tx(t,e){return 6*t+Kd(e)}function cs(t){throw new Error(`setTexture1DData not supported in WebGL.`)}function Cx(t){return Array.isArray(t)?t:[t]}function Bt(t,e,i,n){let o=Cx(e),r=t,s=[];for(let a=0;a<o.length;a++){let l=o[a];if(rr$1(l))s.push({type:`external-image`,image:l,z:r,mipLevel:a});else if(kx(l))s.push({type:`texture-data`,data:l,textureFormat:ds(l),z:r,mipLevel:a});else if(wx(l)&&i)s.push({type:`texture-data`,data:r$1({data:l,width:Math.max(1,i.width>>a),height:Math.max(1,i.height>>a)},n?{format:n}:{}),textureFormat:n,z:r,mipLevel:a});else throw new Error(`Unsupported 2D mip-level payload`)}return s}function hs(t){let e=[];for(let i=0;i<t.length;i++)e.push(...Bt(i,t[i]));return e}function fs(t){let e=[];for(let i=0;i<t.length;i++)e.push(...Bt(i,t[i]));return e}function ps(t){let e=[];for(let[i,n]of Object.entries(t)){let o=Kd(i);e.push(...Bt(o,n))}return e}function ms(t){let e=[];return t.forEach((i,n)=>{for(let[o,r]of Object.entries(i)){let s=Tx(n,o);e.push(...Bt(s,r))}}),e}var Ot=class t{device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;destroyed=!1;resolveReady=()=>{};rejectReady=()=>{};get texture(){if(!this._texture)throw new Error(`Texture not initialized yet`);return this._texture}get sampler(){if(!this._sampler)throw new Error(`Sampler not initialized yet`);return this._sampler}get view(){if(!this._view)throw new Error(`View not initialized yet`);return this._view}get[Symbol.toStringTag](){return`DynamicTexture`}toString(){let e=this._texture?.width??this.props.width??`?`,i=this._texture?.height??this.props.height??`?`;return`DynamicTexture:"${this.id}":${e}x${i}px:(${this.isReady?`ready`:`loading...`})`}constructor(e,i){this.device=e;let n=ri(`dynamic-texture`),o=i;this.props=s$1(r$1(s$1(r$1({},t.defaultProps),{id:n}),i),{data:null}),this.id=this.props.id,this.ready=new Promise((r,s)=>{this.resolveReady=r,this.rejectReady=s}),this.initAsync(o)}async initAsync(e){try{let i=await this._loadAllData(e);this._checkNotDestroyed();let n=i.data?Ax(s$1(r$1({},i),{width:e.width,height:e.height,format:e.format})):[],o=`format`in e&&e.format!==void 0,r=`usage`in e&&e.usage!==void 0,a=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};return Zd(i)||{width:this.props.width||1,height:this.props.height||1}})();if(!a||a.width<=0||a.height<=0)throw new Error(`${this} size could not be determined or was zero`);let l=_x(this.device,n,a,{format:o?e.format:void 0}),u=l.format??this.props.format,d$1=s$1(r$1(r$1({},this.props),a),{format:u,mipLevels:1,data:void 0});this.device.isTextureFormatCompressed(u)&&!r&&(d$1.usage=N.SAMPLE|N.COPY_DST);let c=this.props.mipmaps&&!l.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(u);if(this.device.type===`webgpu`&&c){let S=this.props.dimension===`3d`?N.SAMPLE|N.STORAGE|N.COPY_DST|N.COPY_SRC:N.SAMPLE|N.RENDER|N.COPY_DST|N.COPY_SRC;d$1.usage|=S}let h=this.device.getMipLevelCount(d$1.width,d$1.height),p=l.hasExplicitMipChain?l.mipLevels:this.props.mipLevels===`auto`?h:Math.max(1,Math.min(h,this.props.mipLevels??1)),m=s$1(r$1({},d$1),{mipLevels:p});this._texture=this.device.createTexture(m),this._sampler=this.texture.sampler,this._view=this.texture.view,l.subresources.length&&this._setTextureSubresources(l.subresources),this.props.mipmaps&&!l.hasExplicitMipChain&&!c&&d.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),c&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),d.info(0,`${this} created`)()}catch(i){let n=i instanceof Error?i:new Error(String(i));this.rejectReady(n)}}destroy(){this._texture&&(this._texture.destroy(),this._texture=null,this._sampler=null,this._view=null),this.destroyed=!0}generateMipmaps(){this.device.type===`webgl`?this.texture.generateMipmapsWebGL():this.device.type===`webgpu`?this.device.generateMipmapsWebGPU(this.texture):d.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady();let i=e instanceof ne?e:this.device.createSampler(e);this.texture.setSampler(i),this._sampler=i}async readBuffer(e={}){this.isReady||await this.ready;let i=e.width??this.texture.width,n=e.height??this.texture.height,o=e.depthOrArrayLayers??this.texture.depth,r=this.texture.computeMemoryLayout({width:i,height:n,depthOrArrayLayers:o}),s=this.device.createBuffer({byteLength:r.byteLength,usage:y.COPY_DST|y.MAP_READ});this.texture.readBuffer(s$1(r$1({},e),{width:i,height:n,depthOrArrayLayers:o}),s);let a=this.device.createFence();return await a.signaled,a.destroy(),s}async readAsync(e={}){this.isReady||await this.ready;let i=e.width??this.texture.width,n=e.height??this.texture.height,o=e.depthOrArrayLayers??this.texture.depth,r=this.texture.computeMemoryLayout({width:i,height:n,depthOrArrayLayers:o}),s=await this.readBuffer(e),a=await s.readAsync(0,r.byteLength);return s.destroy(),a.buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;let i=this.texture;return this._texture=i.clone(e),this._sampler=this.texture.sampler,this._view=this.texture.view,i.destroy(),d.info(`${this} resized`),!0}getCubeFaceIndex(e){let i=us[e];if(i===void 0)throw new Error(`Invalid cube face: ${e}`);return i}getCubeArrayFaceIndex(e,i){return 6*e+this.getCubeFaceIndex(i)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!==`1d`)throw new Error(`${this} is not 1d`);let i=cs(e);this._setTextureSubresources(i)}setTexture2DData(e,i=0){if(this._checkReady(),this.texture.props.dimension!==`2d`)throw new Error(`${this} is not 2d`);let n=Bt(i,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!==`3d`)throw new Error(`${this} is not 3d`);let i=hs(e);this._setTextureSubresources(i)}setTextureArrayData(e){if(this.texture.props.dimension!==`2d-array`)throw new Error(`${this} is not 2d-array`);let i=fs(e);this._setTextureSubresources(i)}setTextureCubeData(e){if(this.texture.props.dimension!==`cube`)throw new Error(`${this} is not cube`);let i=ps(e);this._setTextureSubresources(i)}setTextureCubeArrayData(e){if(this.texture.props.dimension!==`cube-array`)throw new Error(`${this} is not cube-array`);let i=ms(e);this._setTextureSubresources(i)}_setTextureSubresources(e){for(let i of e){let{z:n,mipLevel:o}=i;switch(i.type){case`external-image`:let{image:r,flipY:s}=i;this.texture.copyExternalImage({image:r,z:n,mipLevel:o,flipY:s});break;case`texture-data`:let{data:a,textureFormat:l}=i;if(l&&l!==this.texture.format)throw new Error(`${this} mip level ${o} uses format "${l}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:n,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:o});break;default:throw new Error(`Unsupported 2D mip-level payload`)}}}async _loadAllData(e){let i=await gs(e.data);return{dimension:e.dimension??`2d`,data:i??null}}_checkNotDestroyed(){this.destroyed&&d.warn(`${this} already destroyed`)}_checkReady(){this.isReady||d.warn(`${this} Cannot perform this operation before ready`)}static defaultProps=s$1(r$1({},N.defaultProps),{dimension:`2d`,data:null,mipmaps:!1})};function Ax(t){if(!t.data)return[];let e=t.width&&t.height?{width:t.width,height:t.height}:void 0,i=`format`in t?t.format:void 0;switch(t.dimension){case`1d`:return cs(t.data);case`2d`:return Bt(0,t.data,e,i);case`3d`:return hs(t.data);case`2d-array`:return fs(t.data);case`cube`:return ps(t.data);case`cube-array`:return ms(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function _x(t,e,i,n){if(e.length===0)return{subresources:e,mipLevels:1,format:n.format,hasExplicitMipChain:!1};let o=/* @__PURE__ */ new Map;for(let d of e){let c=o.get(d.z)??[];c.push(d),o.set(d.z,c)}let r=e.some(d=>d.mipLevel>0),s=n.format,a=Number.POSITIVE_INFINITY,l=[];for(let[d,c]of o){let h=[...c].sort((R,T)=>R.mipLevel-T.mipLevel),p=h[0];if(!p||p.mipLevel!==0)throw new Error(`DynamicTexture: slice ${d} is missing mip level 0`);let m=Jd(t,p);if(m.width!==i.width||m.height!==i.height)throw new Error(`DynamicTexture: slice ${d} base level dimensions ${m.width}x${m.height} do not match expected ${i.width}x${i.height}`);let S=Qd(p);if(S){if(s&&s!==S)throw new Error(`DynamicTexture: slice ${d} base level format "${S}" does not match texture format "${s}"`);s=S}let C=s&&t.isTextureFormatCompressed(s)?Ix(t,m.width,m.height,s):t.getMipLevelCount(m.width,m.height),P=0;for(let R=0;R<h.length;R++){let T=h[R];if(!T||T.mipLevel!==R||R>=C)break;let v=Jd(t,T),y=Math.max(1,m.width>>R),w=Math.max(1,m.height>>R);if(v.width!==y||v.height!==w)break;let _=Qd(T);if(_&&(s||(s=_),_!==s))break;P++,l.push(T)}a=Math.min(a,P)}let u=Number.isFinite(a)?Math.max(1,a):1;return{subresources:l.filter(d=>d.mipLevel<u),mipLevels:u,format:s,hasExplicitMipChain:r}}function Qd(t){if(t.type===`texture-data`)return t.textureFormat??ds(t.data)}function Jd(t,e){switch(e.type){case`external-image`:return t.getExternalImageSize(e.image);case`texture-data`:return{width:e.data.width,height:e.data.height};default:throw new Error(`Unsupported texture subresource`)}}function Ix(t,e,i,n){let{blockWidth:o=1,blockHeight:r=1}=t.getTextureFormatInfo(n),s=1;for(let a=1;;a++){let l=Math.max(1,e>>a),u=Math.max(1,i>>a);if(l<o||u<r)break;s++}return s}async function gs(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(gs));if(t&&typeof t==`object`&&t.constructor===Object){let e=t,i=await Promise.all(Object.values(e).map(gs)),n=Object.keys(e),o={};for(let r=0;r<n.length;r++)o[n[r]]=i[r];return o}return t}var yt=2;var Rx=1e4;var ec=`render pipeline initialization failed`;var Z=class t{static defaultProps=s$1(r$1({},V.defaultProps),{source:void 0,vs:null,fs:null,id:`unnamed`,handle:void 0,userData:{},defines:{},modules:[],geometry:null,indexBuffer:null,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:Wi.getDefaultShaderAssembler(),debugShaders:void 0,disableWarnings:void 0});device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;material=null;_uniformStore;_attributeInfos={};_gpuGeometry=null;props;_pipelineNeedsUpdate=`newly created`;_needsRedraw=`initializing`;_destroyed=!1;_lastDrawTimestamp=-1;_bindingTable=[];get[Symbol.toStringTag](){return`Model`}toString(){return`Model(${this.id})`}constructor(e,i){this.props=r$1(r$1({},t.defaultProps),i),i=this.props,this.id=i.id||ri(`model`),this.device=e,Object.assign(this.userData,i.userData),this.material=i.material||null;let n=Object.fromEntries(this.props.modules?.map(l=>[l.name,l])||[]),o=i.shaderInputs||new Qn(n,{disableWarnings:this.props.disableWarnings});this.setShaderInputs(o);let r=Dx(e),s=(this.props.modules?.length>0?this.props.modules:this.shaderInputs?.getModules())||[];if(this.props.shaderLayout=os(this.props.shaderLayout,s)||null,this.device.type===`webgpu`&&this.props.source){let{source:l,getUniforms:u,bindingTable:d}=this.props.shaderAssembler.assembleWGSLShader(s$1(r$1({platformInfo:r},this.props),{modules:s}));this.source=l,this._getModuleUniforms=u,this._bindingTable=d;let c=e.getShaderLayout?.(this.source);this.props.shaderLayout=os(this.props.shaderLayout||c||null,s)||null}else{let{vs:l,fs:u,getUniforms:d}=this.props.shaderAssembler.assembleGLSLShaderPair(s$1(r$1({platformInfo:r},this.props),{modules:s}));this.vs=l,this.fs=u,this._getModuleUniforms=d,this._bindingTable=[]}this.vertexCount=this.props.vertexCount,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,i.geometry&&this.setGeometry(i.geometry),this.pipelineFactory=i.pipelineFactory||cr$1.getDefaultPipelineFactory(this.device),this.shaderFactory=i.shaderFactory||lr$1.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=e.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry),`isInstanced`in i&&(this.isInstanced=i.isInstanced),i.instanceCount&&this.setInstanceCount(i.instanceCount),i.vertexCount&&this.setVertexCount(i.vertexCount),i.indexBuffer&&this.setIndexBuffer(i.indexBuffer),i.attributes&&this.setAttributes(i.attributes),i.constantAttributes&&this.setConstantAttributes(i.constantAttributes),i.bindings&&this.setBindings(i.bindings),i.transformFeedback&&(this.transformFeedback=i.transformFeedback)}destroy(){this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs),this._uniformStore.destroy(),this._gpuGeometry?.destroy(),this._destroyed=!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw(`contents of bound textures or buffers updated`);let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(){this.updateShaderInputs(),this.pipeline=this._updatePipeline()}draw(e){let i=this._areBindingsLoading();if(i)return d.info(yt,`>>> DRAWING ABORTED ${this.id}: ${i} not loaded`)(),!1;try{e.pushDebugGroup(`${this}.predraw(${e})`),this.predraw()}finally{e.popDebugGroup()}let n,o=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored,o)d.info(yt,`>>> DRAWING ABORTED ${this.id}: ${ec}`)(),n=!1;else{let r=this._getBindings(),s=this._getBindGroups(),{indexBuffer:a}=this.vertexArray,l=a?a.byteLength/(a.indexType===`uint32`?4:2):void 0;n=this.pipeline.draw({renderPass:e,vertexArray:this.vertexArray,isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.instanceCount,indexCount:l,transformFeedback:this.transformFeedback||void 0,bindings:r,bindGroups:s,_bindGroupCacheKeys:this._getBindGroupCacheKeys(),uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),n?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?this._needsRedraw=ec:this._needsRedraw=`waiting for resource initialization`,n}setGeometry(e){this._gpuGeometry?.destroy();let i=e&&Bd(this.device,e);if(i){this.setTopology(i.topology||`triangle-list`);let n=new si(this.bufferLayout);this.bufferLayout=n.mergeBufferLayouts(i.bufferLayout,this.bufferLayout),this.vertexArray&&this._setGeometryAttributes(i)}this._gpuGeometry=i}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate(`topology`))}setBufferLayout(e){let i=new si(this.bufferLayout);this.bufferLayout=this._gpuGeometry?i.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e,this._setPipelineNeedsUpdate(`bufferLayout`),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry)}setParameters(e){Kn(e,this.parameters,2)||(this.parameters=e,this._setPipelineNeedsUpdate(`parameters`))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw(`instanceCount`)}setVertexCount(e){this.vertexCount=e,this.setNeedsRedraw(`vertexCount`)}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new Rr$1(this.device,this.shaderInputs.modules);for(let[i,n]of Object.entries(this.shaderInputs.modules))if($d(n)&&!this.material?.ownsModule(i)){let o=this._uniformStore.getManagedUniformBuffer(i);this.bindings[`${i}Uniforms`]=o}this.setNeedsRedraw(`shaderInputs`)}setMaterial(e){this.material=e,this.setNeedsRedraw(`material`)}updateShaderInputs(){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues()),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw(`shaderInputs`)}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw(`bindings`)}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw(`transformFeedback`)}setIndexBuffer(e){this.vertexArray.setIndexBuffer(e),this.setNeedsRedraw(`indexBuffer`)}setAttributes(e,i){let n=i?.disableWarnings??this.props.disableWarnings;e.indices&&d.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Hd(this.pipeline.shaderLayout,this.bufferLayout);let o=new si(this.bufferLayout);for(let[r,s]of Object.entries(e)){let a=o.getBufferLayout(r);if(!a){n||d.warn(`Model(${this.id}): Missing layout for buffer "${r}".`)();continue}let l=o.getAttributeNamesForBuffer(a),u=!1;for(let d of l){let c=this._attributeInfos[d];if(c){let h=this.device.type===`webgpu`?o.getBufferIndex(c.bufferName):c.location;this.vertexArray.setBuffer(h,s),u=!0}}!u&&!n&&d.warn(`Model(${this.id}): Ignoring buffer "${s.id}" for unknown attribute "${r}"`)()}this.setNeedsRedraw(`attributes`)}setConstantAttributes(e,i){for(let[n,o]of Object.entries(e)){let r=this._attributeInfos[n];r?this.vertexArray.setConstantWebGL(r.location,o):(i?.disableWarnings??this.props.disableWarnings)||d.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw(`constants`)}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(e instanceof Ot&&!e.isReady)return e.id;for(let e of Object.values(this.material?.bindings||{}))if(e instanceof Ot&&!e.isReady)return e.id;return!1}_getBindings(){let e={};for(let[i,n]of Object.entries(this.bindings))n instanceof Ot?n.isReady&&(e[i]=n.texture):e[i]=n;return e}_getBindGroups(){let e=this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]},i=e.bindings.length?fr$1(e,this._getBindings()):{0:this._getBindings()};if(!this.material)return i;for(let[n,o]of Object.entries(this.material.getBindingsByGroup())){let r=Number(n);i[r]=r$1(r$1({},i[r]||{}),o)}return i}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){let e=0;for(let i of Object.values(this.bindings))i instanceof Pe?e=Math.max(e,i.texture.updateTimestamp):i instanceof y||i instanceof N?e=Math.max(e,i.updateTimestamp):i instanceof Ot?e=i.texture?Math.max(e,i.texture.updateTimestamp):1/0:i instanceof ne||(e=Math.max(e,i.buffer.updateTimestamp));return Math.max(e,this.material?.getBindingsUpdateTimestamp()||0)}_setGeometryAttributes(e){let i=r$1({},e.attributes);for(let[n]of Object.entries(i))!this.pipeline.shaderLayout.attributes.find(o=>o.name===n)&&n!==`positions`&&delete i[n];this.vertexCount=e.vertexCount,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(i,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw(`geometry attributes`)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,i=null;this.pipeline&&(d.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,i=this.pipeline.fs),this._pipelineNeedsUpdate=!1;let n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:`vertex`,source:this.source||this.vs,debugShaders:this.props.debugShaders}),o=null;this.source?o=n:this.fs&&(o=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`fragment`,source:this.source||this.fs,debugShaders:this.props.debugShaders})),this.pipeline=this.pipelineFactory.createRenderPipeline(s$1(r$1({},this.props),{bindings:void 0,bufferLayout:this.bufferLayout,topology:this.topology,parameters:this.parameters,bindGroups:this._getBindGroups(),vs:n,fs:o})),this._attributeInfos=li(this.pipeline.shaderLayout,this.bufferLayout),e&&this.shaderFactory.release(e),i&&i!==e&&this.shaderFactory.release(i)}return this.pipeline}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=d.level>3?0:Rx;d.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,d.group(yt,`>>> DRAWING MODEL ${this.id}`,{collapsed:d.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=Od(this.pipeline.shaderLayout,this.id);d.table(yt,e)();let i=this.shaderInputs.getDebugTable();d.table(yt,i)();let n=this._getAttributeDebugTable();d.table(yt,this._attributeInfos)(),d.table(yt,n)(),d.groupEnd(yt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let i=this.device.props.debugFramebuffers;if(this._drawCount++,!i)return;let n=e.props.framebuffer;Wd(e,n,{id:n?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[i,n]of Object.entries(this._attributeInfos)){let o=this.vertexArray.attributes[n.location];e[n.location]={name:i,type:n.shaderType,values:o?this._getBufferOrConstantValues(o,n.bufferDataType):`null`}}if(this.vertexArray.indexBuffer){let{indexBuffer:i}=this.vertexArray,n=i.indexType===`uint32`?new Uint32Array(i.debugData):new Uint16Array(i.debugData);e.indices={name:`indices`,type:i.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,i){let n=k.getTypedArrayConstructor(i);return(e instanceof y?new n(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;let i={};for(let[n,o]of Object.entries(e))this.material.ownsBinding(n)||(i[n]=o);return i}};function Dx(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,features:t.features}}function qi(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Lx(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function tc(t){let e,i,n;t.length!==2?(e=qi,i=(a,l)=>qi(t(a),l),n=(a,l)=>t(a)-l):(e=t===qi||t===Lx?t:zx,i=t,n=t);function o(a,l,u=0,d=a.length){if(u<d){if(e(l,l)!==0)return d;do{let c=u+d>>>1;i(a[c],l)<0?u=c+1:d=c}while(u<d)}return u}function r(a,l,u=0,d=a.length){if(u<d){if(e(l,l)!==0)return d;do{let c=u+d>>>1;i(a[c],l)<=0?u=c+1:d=c}while(u<d)}return u}function s(a,l,u=0,d=a.length){let c=o(a,l,u,d-1);return c>u&&n(a[c-1],l)>-n(a[c],l)?c-1:c}return{left:o,center:s,right:r}}function zx(){return 0}function Fx(t){return t===null?NaN:+t}var ic=tc(qi);var nc=ic.right;ic.left;tc(Fx).center;Array.prototype.slice;var Bx=Math.sqrt(50);var Ox=Math.sqrt(10);var Ux=Math.sqrt(2);function Jn(t,e,i){let n=(e-t)/Math.max(0,i),o=Math.floor(Math.log10(n)),r=n/Math.pow(10,o),s=r>=Bx?10:r>=Ox?5:r>=Ux?2:1,a,l,u;return o<0?(u=Math.pow(10,-o)/s,a=Math.round(t*u),l=Math.round(e*u),a/u<t&&++a,l/u>e&&--l,u=-u):(u=Math.pow(10,o)*s,a=Math.round(t/u),l=Math.round(e/u),a*u<t&&++a,l*u>e&&--l),l<a&&.5<=i&&i<2?Jn(t,e,i*2):[a,l,u]}function sc(t,e,i){if(e=+e,t=+t,i=+i,!(i>0))return[];if(t===e)return[t];let n=e<t,[o,r,s]=n?Jn(e,t,i):Jn(t,e,i);if(!(r>=o))return[];let a=r-o+1,l=new Array(a);if(n)if(s<0)for(let u=0;u<a;++u)l[u]=(r-u)/-s;else for(let u=0;u<a;++u)l[u]=(r-u)*s;else if(s<0)for(let u=0;u<a;++u)l[u]=(o+u)/-s;else for(let u=0;u<a;++u)l[u]=(o+u)*s;return l}function eo(t,e,i){return e=+e,t=+t,i=+i,Jn(t,e,i)[2]}function ac(t,e,i){e=+e,t=+t,i=+i;let n=e<t,o=n?eo(e,t,i):eo(t,e,i);return(n?-1:1)*(o<0?1/-o:o)}function vs(t,e,i){t=+t,e=+e,i=(o=arguments.length)<2?(e=t,t=0,1):o<3?1:+i;for(var n=-1,o=Math.max(0,Math.ceil((e-t)/i))|0,r=new Array(o);++n<o;)r[n]=t+n*i;return r}function Wx(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString(`en`).replace(/,/g,``):t.toString(10)}function io(t,e){if(!isFinite(t)||t===0)return null;var i=(t=e?t.toExponential(e-1):t.toExponential()).indexOf(`e`),n=t.slice(0,i);return[n.length>1?n[0]+n.slice(2):n,+t.slice(i+1)]}function ui(t){return t=io(Math.abs(t)),t?t[1]:NaN}function Vx(t,e){return function(i,n){for(var o=i.length,r=[],s=0,a=t[0],l=0;o>0&&a>0&&(l+a+1>n&&(a=Math.max(1,n-l)),r.push(i.substring(o-=a,o+a)),!((l+=a+1)>n));)a=t[s=(s+1)%t.length];return r.reverse().join(e)}}function Hx(t){return function(e){return e.replace(/[0-9]/g,function(i){return t[+i]})}}var $x=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Xi(t){if(!(e=$x.exec(t)))throw new Error(`invalid format: `+t);var e;return new xs({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}Xi.prototype=xs.prototype;function xs(t){this.fill=t.fill===void 0?` `:t.fill+``,this.align=t.align===void 0?`>`:t.align+``,this.sign=t.sign===void 0?`-`:t.sign+``,this.symbol=t.symbol===void 0?``:t.symbol+``,this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?``:t.type+``}xs.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?`0`:``)+(this.width===void 0?``:Math.max(1,this.width|0))+(this.comma?`,`:``)+(this.precision===void 0?``:`.`+Math.max(0,this.precision|0))+(this.trim?`~`:``)+this.type};function qx(t){e:for(var e=t.length,i=1,n=-1,o;i<e;++i)switch(t[i]){case`.`:n=o=i;break;case`0`:n===0&&(n=i),o=i;break;default:if(!+t[i])break e;n>0&&(n=0)}return n>0?t.slice(0,n)+t.slice(o+1):t}var no;function Xx(t,e){var i=io(t,e);if(!i)return no=void 0,t.toPrecision(e);var n=i[0],o=i[1],r=o-(no=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,s=n.length;return r===s?n:r>s?n+new Array(r-s+1).join(`0`):r>0?n.slice(0,r)+`.`+n.slice(r):`0.`+new Array(1-r).join(`0`)+io(t,Math.max(0,e+r-1))[0]}function lc(t,e){var i=io(t,e);if(!i)return t+``;var n=i[0],o=i[1];return o<0?`0.`+new Array(-o).join(`0`)+n:n.length>o+1?n.slice(0,o+1)+`.`+n.slice(o+1):n+new Array(o-n.length+2).join(`0`)}var uc={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+``,d:Wx,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>lc(t*100,e),r:lc,s:Xx,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function dc(t){return t}var cc=Array.prototype.map;var hc=[`y`,`z`,`a`,`f`,`p`,`n`,`µ`,`m`,``,`k`,`M`,`G`,`T`,`P`,`E`,`Z`,`Y`];function jx(t){var e=t.grouping===void 0||t.thousands===void 0?dc:Vx(cc.call(t.grouping,Number),t.thousands+``),i=t.currency===void 0?``:t.currency[0]+``,n=t.currency===void 0?``:t.currency[1]+``,o=t.decimal===void 0?`.`:t.decimal+``,r=t.numerals===void 0?dc:Hx(cc.call(t.numerals,String)),s=t.percent===void 0?`%`:t.percent+``,a=t.minus===void 0?`−`:t.minus+``,l=t.nan===void 0?`NaN`:t.nan+``;function u(c,h){c=Xi(c);var p=c.fill,m=c.align,S=c.sign,C=c.symbol,P=c.zero,R=c.width,T=c.comma,v=c.precision,y=c.trim,w=c.type;w===`n`?(T=!0,w=`g`):uc[w]||(v===void 0&&(v=12),y=!0,w=`g`),(P||p===`0`&&m===`=`)&&(P=!0,p=`0`,m=`=`);var _=(h&&h.prefix!==void 0?h.prefix:``)+(C===`$`?i:C===`#`&&/[boxX]/.test(w)?`0`+w.toLowerCase():``),D=(C===`$`?n:/[%p]/.test(w)?s:``)+(h&&h.suffix!==void 0?h.suffix:``),B=uc[w],U=/[defgprs%]/.test(w);v=v===void 0?6:/[gprs]/.test(w)?Math.max(1,Math.min(21,v)):Math.max(0,Math.min(20,v));function j(N){var X=_,x=D,z,I,E;if(w===`c`)x=B(N)+x,N=``;else{N=+N;var H=N<0||1/N<0;if(N=isNaN(N)?l:B(Math.abs(N),v),y&&(N=qx(N)),H&&+N==0&&S!==`+`&&(H=!1),X=(H?S===`(`?S:a:S===`-`||S===`(`?``:S)+X,x=(w===`s`&&!isNaN(N)&&no!==void 0?hc[8+no/3]:``)+x+(H&&S===`(`?`)`:``),U){for(z=-1,I=N.length;++z<I;)if(E=N.charCodeAt(z),48>E||E>57){x=(E===46?o+N.slice(z+1):N.slice(z))+x,N=N.slice(0,z);break}}}T&&!P&&(N=e(N,1/0));var $=X.length+N.length+x.length,W=$<R?new Array(R-$+1).join(p):``;switch(T&&P&&(N=e(W+N,W.length?R-x.length:1/0),W=``),m){case`<`:N=X+N+x+W;break;case`=`:N=X+W+N+x;break;case`^`:N=W.slice(0,$=W.length>>1)+X+N+x+W.slice($);break;default:N=W+X+N+x}return r(N)}return j.toString=function(){return c+``},j}function d(c,h){var p=Math.max(-8,Math.min(8,Math.floor(ui(h)/3)))*3,m=Math.pow(10,-p),S=u((c=Xi(c),c.type=`f`,c),{suffix:hc[8+p/3]});return function(C){return S(m*C)}}return{format:u,formatPrefix:d}}var to;var ys;var Ss;Yx({thousands:`,`,grouping:[3],currency:[`$`,``]});function Yx(t){return to=jx(t),ys=to.format,Ss=to.formatPrefix,to}function fc(t){return Math.max(0,-ui(Math.abs(t)))}function pc(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(ui(e)/3)))*3-ui(Math.abs(t)))}function mc(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,ui(e)-ui(t))+1}function Zx(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t)}return this}function Kx(t){return function(){return t}}function Qx(t){return+t}var gc=[0,1];function St(t){return t}function bs(t,e){return(e-=t=+t)?function(i){return(i-t)/e}:Kx(isNaN(e)?NaN:.5)}function Jx(t,e){var i;return t>e&&(i=t,t=e,e=i),function(n){return Math.max(t,Math.min(e,n))}}function ey(t,e,i){var n=t[0],o=t[1],r=e[0],s=e[1];return o<n?(n=bs(o,n),r=i(s,r)):(n=bs(n,o),r=i(r,s)),function(a){return r(n(a))}}function ty(t,e,i){var n=Math.min(t.length,e.length)-1,o=new Array(n),r=new Array(n),s=-1;for(t[n]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<n;)o[s]=bs(t[s],t[s+1]),r[s]=i(e[s],e[s+1]);return function(a){var l=nc(t,a,1,n)-1;return r[l](o[l](a))}}function iy(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function ny(){var t=gc,e=gc,i=Fn,n,o,r,s=St,a,l,u;function d(){var h=Math.min(t.length,e.length);return s!==St&&(s=Jx(t[0],t[h-1])),a=h>2?ty:ey,l=u=null,c}function c(h){return h==null||isNaN(h=+h)?r:(l||(l=a(t.map(n),e,i)))(n(s(h)))}return c.invert=function(h){return s(o((u||(u=a(e,t.map(n),ze)))(h)))},c.domain=function(h){return arguments.length?(t=Array.from(h,Qx),d()):t.slice()},c.range=function(h){return arguments.length?(e=Array.from(h),d()):e.slice()},c.rangeRound=function(h){return e=Array.from(h),i=Fl,d()},c.clamp=function(h){return arguments.length?(s=h?!0:St,d()):s!==St},c.interpolate=function(h){return arguments.length?(i=h,d()):i},c.unknown=function(h){return arguments.length?(r=h,c):r},function(h,p){return n=h,o=p,d()}}function oy(t,e,i,n){var o=ac(t,e,i),r;switch(n=Xi(n??`,f`),n.type){case`s`:var s=Math.max(Math.abs(t),Math.abs(e));return n.precision==null&&!isNaN(r=pc(o,s))&&(n.precision=r),Ss(n,s);case``:case`e`:case`g`:case`p`:case`r`:n.precision==null&&!isNaN(r=mc(o,Math.max(Math.abs(t),Math.abs(e))))&&(n.precision=r-(n.type===`e`));break;case`f`:case`%`:n.precision==null&&!isNaN(r=fc(o))&&(n.precision=r-(n.type===`%`)*2)}return ys(n)}function ry(t){var e=t.domain;return t.ticks=function(i){var n=e();return sc(n[0],n[n.length-1],i??10)},t.tickFormat=function(i,n){var o=e();return oy(o[0],o[o.length-1],i??10,n)},t.nice=function(i){i??=10;var n=e(),o=0,r=n.length-1,s=n[o],a=n[r],l,u,d=10;for(a<s&&(u=s,s=a,a=u,u=o,o=r,r=u);d-->0;){if(u=eo(s,a,i),u===l)return n[o]=s,n[r]=a,e(n);if(u>0)s=Math.floor(s/u)*u,a=Math.ceil(a/u)*u;else if(u<0)s=Math.ceil(s*u)/u,a=Math.floor(a*u)/u;else break;l=u}return t},t}function vc(t){return function(e){return e<0?-Math.pow(-e,t):Math.pow(e,t)}}function sy(t){return t<0?-Math.sqrt(-t):Math.sqrt(t)}function ay(t){return t<0?-t*t:t*t}function ly(t){var e=t(St,St),i=1;function n(){return i===1?t(St,St):i===.5?t(sy,ay):t(vc(i),vc(1/i))}return e.exponent=function(o){return arguments.length?(i=+o,n()):i},ry(e)}function Ps(){var t=ly(ny());return t.copy=function(){return iy(t,Ps()).exponent(t.exponent())},Zx.apply(t,arguments),t}var fi=.001;var uo=64;var xc=2**21;var uy=1;var dy=1e3;var Fc=8;var cy=4;var oo=2;var _s=class{constructor(){this.pointsTextureSize=0,this.linksTextureSize=0,this.alpha=1,this.transform=it.create(),this.screenSize=[0,0],this.mousePosition=[0,0],this.screenMousePosition=[0,0],this.searchArea=[[0,0],[0,0]],this.isSimulationRunning=!1,this.simulationProgress=0,this.maxPointSize=uo,this.hoveredPoint=void 0,this.focusedPoint=void 0,this.draggingPointIndex=void 0,this.hoveredLinkIndex=void 0,this.hostHoveredPointIndex=void 0,this.hostHoveredLinkIndex=void 0,this.worldOrigin=[Te.spaceSize/2,Te.spaceSize/2],this.isSpaceKeyPressed=!1,this.webglMaxTextureSize=16384,this.hoveredPointRingColor=[1,1,1,xy],this.focusedPointRingColor=[1,1,1,yy],this.outlinedPointRingColor=[1,1,1,1],this.outlinedPointRingShade=2,this.pointDefaultStrokeShade=0,this.pointDefaultStrokeRgba=void 0,this.hoveredLinkColor=[-1,-1,-1,-1],this.greyoutPointColor=[-1,-1,-1,-1],this.isDarkenGreyout=!1,this.isLinkHoveringEnabled=!1,this.alphaTarget=0,this.random=new Hr,this._referenceLength=Te.spaceSize,this._backgroundColor=[0,0,0,0],this.alphaDecay=e=>1-Math.pow(fi,1/e)}get referenceLength(){return this._referenceLength}get stepGuard(){return this._referenceLength}get kickSpan(){return 2*this._referenceLength}get infiniteInputEdge(){return this._referenceLength}get backgroundColor(){return this._backgroundColor}get transformationMatrix4x4(){let e=this.transform;if(e.length!==9)throw new Error(`Transform must be a 9-element array (3x3 matrix), got ${e.length} elements`);return[e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1]}set backgroundColor(e){this._backgroundColor=e;let i=fy(e[0],e[1],e[2]);if(this.div){let n=i>.65?`black`:`white`;this.div.style.setProperty(`--cosmosgl-attribution-color`,n),this.div.style.setProperty(`--cosmosgl-error-message-color`,n),this.div.style.backgroundColor=`rgba(${e[0]*255}, ${e[1]*255}, ${e[2]*255}, ${e[3]})`}this.isDarkenGreyout=i<.65}addRandomSeed(e){this.random=this.random.clone(e)}getRandomFloat(e,i){return this.random.float(e,i)}adjustSpaceSize(e){(e<=0||!isFinite(e))&&(console.error(`Invalid spaceSize value: ${e}. Using default value of ${Te.spaceSize}`),e=Te.spaceSize);let i=2;e<i&&(console.warn(`spaceSize (${e}) is too small. Using minimum value of ${i}`),e=i),e!==Te.spaceSize&&console.warn(`spaceSize (${e}) is deprecated and goes away in the next major. It bounds nothing: it places the world origin, where gravity pulls, at spaceSize / 2, and scales the initial rescale and a few step guards. Leave it at the default (${Te.spaceSize}); a layout saved around another origin will need shifting when the key goes.`),e>xc&&console.warn(`spaceSize (${e}) puts the world origin at ${e/2}, where float32 positions are too coarse for the simulation; keep spaceSize at most ${xc}`),this._referenceLength=e,this.worldOrigin=[e/2,e/2]}setWebGLMaxTextureSize(e){this.webglMaxTextureSize=e}updateScreenSize(e,i){this.screenSize=[e,i]}scaleX(e){return e-this.worldOrigin[0]+this.screenSize[0]/2}scaleY(e){return this.worldOrigin[1]-e+this.screenSize[1]/2}setHoveredPointRingColor(e){let i=qe(e);this.hoveredPointRingColor[0]=i[0],this.hoveredPointRingColor[1]=i[1],this.hoveredPointRingColor[2]=i[2]}setFocusedPointRingColor(e){let i=qe(e);this.focusedPointRingColor[0]=i[0],this.focusedPointRingColor[1]=i[1],this.focusedPointRingColor[2]=i[2]}setOutlinedPointRingColor(e){if(this.outlinedPointRingShade=e===`auto`?0:e===`darken`?-1:e===`lighten`?1:2,this.outlinedPointRingShade!==2)return;let i=qe(e);this.outlinedPointRingColor[0]=i[0],this.outlinedPointRingColor[1]=i[1],this.outlinedPointRingColor[2]=i[2],this.outlinedPointRingColor[3]=i[3]}setPointDefaultStrokeColor(e){e===`auto`||e===`darken`||e===`lighten`?(this.pointDefaultStrokeShade=e===`auto`?0:e===`darken`?-1:1,this.pointDefaultStrokeRgba=void 0):(this.pointDefaultStrokeShade=2,this.pointDefaultStrokeRgba=qe(e))}setGreyoutPointColor(e){if(e===void 0){this.greyoutPointColor=[-1,-1,-1,-1];return}let i=qe(e);this.greyoutPointColor[0]=i[0],this.greyoutPointColor[1]=i[1],this.greyoutPointColor[2]=i[2],this.greyoutPointColor[3]=i[3]}updateLinkHoveringEnabled(e){this.isLinkHoveringEnabled=!!(e.onLinkClick||e.onLinkContextMenu||e.onLinkMouseOver||e.onLinkMouseOut),this.isLinkHoveringEnabled||(this.hoveredLinkIndex=void 0)}setHoveredLinkColor(e){if(e===void 0){this.hoveredLinkColor=[-1,-1,-1,-1];return}let i=qe(e);this.hoveredLinkColor[0]=i[0],this.hoveredLinkColor[1]=i[1],this.hoveredLinkColor[2]=i[2],this.hoveredLinkColor[3]=i[3]}setFocusedPoint(e){e!==void 0?this.focusedPoint={index:e}:this.focusedPoint=void 0}addAlpha(e){return(this.alphaTarget-this.alpha)*this.alphaDecay(e)}};var hy=t=>Array.isArray(t);function qe(t){let e;if(hy(t))e=t;else{let i=We(t),n=i?.rgb();e=[(n?.r??0)/255,(n?.g??0)/255,(n?.b??0)/255,i?.opacity??1]}return e}function fy(t,e,i){return .2126*t+.7152*e+.0722*i}function Me(t,e,i=0,n=0,o,r){return t.readPixelsToArrayWebGL(e,{sourceX:i,sourceY:n,sourceWidth:o,sourceHeight:r})}function py(){let t=/* @__PURE__ */ new Uint32Array(2);return crypto.getRandomValues(t),Array.from(t,e=>e.toString(36).padStart(7,`0`)).join(``)}function yc(t,e){let i=[],n=Math.min(t.length/4,e??1/0);for(let o=0;o<n;o+=1)t[o*4]!==0&&i.push(o);return i}function Ec(t,e){switch(t.info.type){case`webgl`:{let i=t.gl;return(i.getParameter(i.ALIASED_POINT_SIZE_RANGE)?.[1]??uo)/e}case`webgpu`:return uo/e;default:return uo/e}}function my(t,e,i){return Math.min(Math.max(t,e),i)}function ji(t){return t!=null&&!Number.isNaN(t)}function Ee(t,e){return Number.isNaN(t[e*2])||Number.isNaN(t[e*2+1])}function gy(t,e){return Fu.sanitize(t,r$1({ALLOWED_TAGS:[`a`,`b`,`i`,`em`,`strong`,`span`,`div`,`p`,`br`],ALLOWED_ATTR:[`href`,`target`,`class`,`id`,`style`],ALLOW_DATA_ATTR:!1},e))}var ci=(t=>(t[t.Circle=0]=`Circle`,t[t.Square=1]=`Square`,t[t.Triangle=2]=`Triangle`,t[t.Diamond=3]=`Diamond`,t[t.Pentagon=4]=`Pentagon`,t[t.Hexagon=5]=`Hexagon`,t[t.Star=6]=`Star`,t[t.Cross=7]=`Cross`,t[t.None=8]=`None`,t))(ci||{});var Mc=(t=>(t[t.Solid=0]=`Solid`,t[t.Dashed=1]=`Dashed`,t[t.Dotted=2]=`Dotted`,t))(Mc||{});var Nc=(t=>(t[t.Midpoint=0]=`Midpoint`,t[t.Target=1]=`Target`,t))(Nc||{});var Sc=t=>{if(!t)return;let{offsets:e,neighbors:i,linkIndices:n}=t,o=new Array(e.length-1).fill(void 0);for(let r=0;r<o.length;r++){let s=e[r],a=e[r+1];if(s===a)continue;let l=new Array(a-s);for(let u=s;u<a;u++)l[u-s]=[i[u],n[u]];o[r]=l}return o};var Is=class{constructor(e){this.hasPositiveStrokeWidth=!1,this.sourcePointsNumber=0,this.targetPointsNumber=0,this._hasPendingLinkArrows=!1,this._isLinkGroupingStale=!0,this._isPointRenderOrderStale=!0,this._config=e}get hasPointStroke(){return this._config.pointDefaultStrokeWidth>0||this.hasPositiveStrokeWidth}get pointsNumber(){return this.pointPositions&&this.pointPositions.length/2}get linksNumber(){return this.links&&this.links.length/2}get sourceIndexToTargetIndices(){return this._sourceIndexToTargetIndices??(this._sourceIndexToTargetIndices=Sc(this.linksBySource)),this._sourceIndexToTargetIndices}get targetIndexToSourceIndices(){return this._targetIndexToSourceIndices??(this._targetIndexToSourceIndices=Sc(this.linksByTarget)),this._targetIndexToSourceIndices}get defaultRgba(){return this._defaultRgba??(this._defaultRgba=qe(this._config.pointDefaultColor)),this._defaultRgba}get inputLinks(){return this._inputLinks}get inputPointRenderOrder(){return this._inputPointRenderOrder}get linkDefaultRgba(){return this._linkDefaultRgba??(this._linkDefaultRgba=[...qe(this._config.linkDefaultColor)]),this._linkDefaultRgba}get linkArrowsBoolean(){return this._linkArrowsBoolean}get linkArrows(){let e=this.linksNumber;if(e===void 0)return;if(this.linkArrowOverrides)return this._linkArrows??(this._linkArrows=this.linkArrowOverrides.map(Number)),this._linkArrows;let i=+this._config.linkDefaultArrows;return(!this._linkArrows||this._cachedDefaultArrowFlag!==i)&&(this._cachedDefaultArrowFlag=i,this._linkArrows=new Array(e).fill(i)),this._linkArrows}set linkArrowsBoolean(e){this._linkArrowsBoolean=e,this._hasPendingLinkArrows=!0}set inputLinks(e){this._inputLinks=e,this._isLinkGroupingStale=!0}set inputPointRenderOrder(e){this._inputPointRenderOrder=e,this._isPointRenderOrderStale=!0}invalidateLinkDefaultColor(){this._linkDefaultRgba=void 0}getResolvedLinkColorChannel(e,i){var n;let o=(n=this.linkColors)==null?void 0:n[e*4+i];return ji(o)?o:this.linkDefaultRgba[i]}getResolvedLinkWidth(e){var i;let n=(i=this.linkWidths)==null?void 0:i[e];return ji(n)?n:this._config.linkDefaultWidth}getResolvedLinkArrowPosition(e){var i;let n=(i=this.linkArrowPositions)==null?void 0:i[e];return n===0||n===1?n:this._config.linkDefaultArrowPosition===`target`?1:0}updatePoints(){this.inputPointPositions!==void 0&&this.inputPointPositions.length%2!==0&&(console.warn(`Invalid point positions length: ${this.inputPointPositions.length}. The array must hold [x, y] pairs \u2014 the trailing value was ignored.`),this.inputPointPositions=this.inputPointPositions.subarray(0,this.inputPointPositions.length-1)),this.pointPositions!==this.inputPointPositions&&(this.sourcePointsNumber=this.pointPositions?this.pointPositions.length/2:0,this.pointPositions=this.inputPointPositions,this.targetPointsNumber=this.pointPositions?this.pointPositions.length/2:0)}updatePointColor(){if(this.pointsNumber===void 0){this.pointColors=void 0;return}this._defaultRgba=void 0,this.inputPointColors===void 0||this.inputPointColors.length/4!==this.pointsNumber?this.pointColors=new Float32Array(this.pointsNumber*4).fill(NaN):this.pointColors=this.inputPointColors}getResolvedPointColorChannel(e,i){var n;let o=(n=this.pointColors)==null?void 0:n[e*4+i];return ji(o)?o:this.pointPositions&&Ee(this.pointPositions,e)?Qs:this.defaultRgba[i]}updatePointSize(){if(this.pointsNumber===void 0){this.pointSizes=void 0;return}this.inputPointSizes===void 0||this.inputPointSizes.length!==this.pointsNumber?this.pointSizes=new Float32Array(this.pointsNumber).fill(NaN):this.pointSizes=this.inputPointSizes}getResolvedPointSize(e){var i;return this.resolvePointSize(e,(i=this.pointSizes)==null?void 0:i[e])}resolvePointSize(e,i){return ji(i)?i:this.pointPositions&&Ee(this.pointPositions,e)?Ks:this._config.pointDefaultSize}updatePointStrokeColor(){if(this.pointsNumber===void 0){this.pointStrokeColors=void 0;return}this.inputPointStrokeColors===void 0||this.inputPointStrokeColors.length/4!==this.pointsNumber?this.pointStrokeColors=new Float32Array(this.pointsNumber*4).fill(NaN):this.pointStrokeColors=this.inputPointStrokeColors}updatePointStrokeWidth(){if(this.pointsNumber===void 0){this.pointStrokeWidths=void 0;return}this.inputPointStrokeWidths===void 0||this.inputPointStrokeWidths.length!==this.pointsNumber?(this.pointStrokeWidths=new Float32Array(this.pointsNumber).fill(NaN),this.hasPositiveStrokeWidth=!1):(this.pointStrokeWidths=this.inputPointStrokeWidths,this.hasPositiveStrokeWidth=this.pointStrokeWidths.some(e=>e>0))}updatePointShape(){if(this.pointsNumber===void 0){this.pointShapes=void 0;return}let{pointDefaultShape:e}=this._config,i=typeof e==`string`?Number(e):e,n=Number.isInteger(i)&&i>=0&&i<=8?i:Te.pointDefaultShape;if(this.inputPointShapes===void 0||this.inputPointShapes.length!==this.pointsNumber)this.pointShapes=new Float32Array(this.pointsNumber).fill(n);else{this.pointShapes=new Float32Array(this.inputPointShapes);let o=this.pointShapes;for(let r=0;r<o.length;r++){let s=o[r]??-1;(!Number.isInteger(s)||s<0||s>8)&&(o[r]=n)}}}updatePointImageIndices(){if(this.pointsNumber===void 0){this.pointImageIndices=void 0;return}if(this.inputPointImageIndices===void 0||this.inputPointImageIndices.length!==this.pointsNumber)this.pointImageIndices=new Float32Array(this.pointsNumber).fill(-1);else{let e=new Float32Array(this.inputPointImageIndices);for(let i=0;i<e.length;i++){let n=e[i],o=n===void 0?NaN:n;!Number.isFinite(o)||o<0?e[i]=-1:e[i]=Math.trunc(o)}this.pointImageIndices=e}}updatePointImageSizes(){if(this.pointsNumber===void 0){this.pointImageSizes=void 0;return}if(this.inputPointImageSizes===void 0||this.inputPointImageSizes.length!==this.pointsNumber){this.pointImageSizes=new Float32Array(this.pointsNumber);for(let e=0;e<this.pointsNumber;e++)this.pointImageSizes[e]=this.getResolvedPointSize(e)}else{this.pointImageSizes=new Float32Array(this.inputPointImageSizes);for(let e=0;e<this.pointImageSizes.length;e++)ji(this.pointImageSizes[e])||(this.pointImageSizes[e]=this.getResolvedPointSize(e))}}updatePointRenderOrder(){if(!this._isPointRenderOrderStale&&this._pointRenderOrderPointsNumber===this.pointsNumber)return;this._isPointRenderOrderStale=!1,this._pointRenderOrderPointsNumber=this.pointsNumber;let e=this.pointsNumber??0,i=this._inputPointRenderOrder;if(!i||i.length===0||e===0){this.pointRenderOrder=void 0;return}let n=new Uint32Array(e),o=new Uint8Array(e),r=e;for(let l=i.length-1;l>=0;l--){let u=i[l];!this.isPointIndex(u)||o[u]||(o[u]=1,n[--r]=u)}let s=0;for(let l=0;l<e&&s<r;l++)o[l]||(n[s++]=l);let a=!0;for(let l=0;l<e;l++)if(n[l]!==l){a=!1;break}this.pointRenderOrder=a?void 0:n}pointDrawsImage(e){var i,n;let o=((i=this.pointImageIndices)==null?void 0:i[e])??-1;return o>=0&&o<(((n=this.inputImageData)==null?void 0:n.length)??0)}getResolvedPointFootprint(e,i){var n;let o=this.pointDrawsImage(e)?(n=this.pointImageSizes)==null?void 0:n[e]:void 0;return Math.max(i??this.getResolvedPointSize(e),o??0)}isPointIndex(e){return e!==void 0&&Number.isInteger(e)&&e>=0&&e<(this.pointsNumber??0)}updateLinks(){this.inputLinks!==void 0&&this.inputLinks.length%2!==0&&(console.warn(`Invalid links length: ${this.inputLinks.length}. The array must hold [source, target] pairs \u2014 the trailing value was ignored.`),this.inputLinks=this.inputLinks.subarray(0,this.inputLinks.length-1)),this.links=this.inputLinks}updateLinkColor(){var e;if(this.linksNumber===void 0){this.linkColors=void 0;return}this.linkColors=((e=this.inputLinkColors)==null?void 0:e.length)===this.linksNumber*4?this.inputLinkColors:new Float32Array(this.linksNumber*4).fill(NaN)}updateLinkWidth(){var e;if(this.linksNumber===void 0){this.linkWidths=void 0;return}this.linkWidths=((e=this.inputLinkWidths)==null?void 0:e.length)===this.linksNumber?this.inputLinkWidths:new Float32Array(this.linksNumber).fill(NaN)}updateLinkStyles(){if(this.linksNumber===void 0){this.linkStyles=void 0;return}let{linkDefaultStyle:e}=this._config,i=typeof e==`string`?Number(e):e,n=Number.isInteger(i)&&i>=0&&i<=2?i:Te.linkDefaultStyle;if(this.inputLinkStyles===void 0||this.inputLinkStyles.length!==this.linksNumber)this.linkStyles=new Float32Array(this.linksNumber).fill(n);else{this.linkStyles=new Float32Array(this.inputLinkStyles);let o=this.linkStyles;for(let r=0;r<o.length;r++){let s=o[r]??-1;(!Number.isInteger(s)||s<0||s>2)&&(o[r]=n)}}}updateArrows(){var e,i,n;let o=this.linksNumber,r=((e=this.linkArrowsBoolean)==null?void 0:e.length)===o?this.linkArrowsBoolean:void 0;(((i=this._linkArrows)==null?void 0:i.length)!==o||r!==this.linkArrowOverrides||r&&this._hasPendingLinkArrows)&&(this._linkArrows=void 0),this._hasPendingLinkArrows=!1,this.linkArrowOverrides=r,this.linkArrowPositions=((n=this.inputLinkArrowPositions)==null?void 0:n.length)===o?this.inputLinkArrowPositions:void 0}updateLinkStrength(){this.linksNumber===void 0&&(this.linkStrength=void 0),this.inputLinkStrength===void 0||this.inputLinkStrength.length!==this.linksNumber?this.linkStrength=void 0:this.linkStrength=this.inputLinkStrength}updateClusters(){if(this.pointsNumber===void 0){this.pointClusters=void 0,this.clusterPositions=void 0;return}this.inputPointClusters===void 0||this.inputPointClusters.length!==this.pointsNumber?this.pointClusters=void 0:this.pointClusters=this.inputPointClusters,this.inputClusterPositions===void 0?this.clusterPositions=void 0:this.clusterPositions=this.inputClusterPositions,this.inputClusterStrength===void 0||this.inputClusterStrength.length!==this.pointsNumber?this.clusterStrength=void 0:this.clusterStrength=this.inputClusterStrength}updateAttractors(){if(this.pointsNumber===void 0){this.pointAttractors=void 0,this.pointAttractorStrength=void 0;return}this.inputPointAttractors===void 0||this.inputPointAttractors.length!==this.pointsNumber*2?this.pointAttractors=void 0:this.pointAttractors=this.inputPointAttractors,this.inputPointAttractorStrength===void 0||this.inputPointAttractorStrength.length!==this.pointsNumber?this.pointAttractorStrength=void 0:this.pointAttractorStrength=this.inputPointAttractorStrength}update(){this.updatePoints(),this.updatePointColor(),this.updatePointSize(),this.updatePointStrokeColor(),this.updatePointStrokeWidth(),this.updatePointShape(),this.updatePointImageIndices(),this.updatePointImageSizes(),this.updatePointRenderOrder(),this.updateLinks(),this.updateLinkColor(),this.updateLinkWidth(),this.updateArrows(),this.updateLinkStyles(),this.updateLinkStrength(),this.updateClusters(),this.updateAttractors(),(this._isLinkGroupingStale||this._linkGroupingPointsNumber!==this.pointsNumber)&&(this._groupLinksByPoint(),this._calculateDegrees())}getNeighboringPointIndices(e){let i=Array.isArray(e)?e:[e],n=/* @__PURE__ */ new Set,o=[this.linksBySource,this.linksByTarget];for(let r of i)if(this.isPointIndex(r))for(let s of o){if(!s)continue;let{offsets:a,neighbors:l}=s,u=a[r+1];for(let d=a[r];d<u;d++)n.add(l[d])}return[...n]}getConnectedLinkIndices(e){let n=new Set(Array.isArray(e)?e:[e]),o=[];if(!this.linksBySource)return o;let{offsets:r,neighbors:s,linkIndices:a}=this.linksBySource;for(let l of n){if(!this.isPointIndex(l))continue;let u=r[l+1];for(let d=r[l];d<u;d++)n.has(s[d])&&o.push(a[d])}return o}getConnectedPointIndices(e){let i=Array.isArray(e)?e:[e],n=/* @__PURE__ */ new Set;if(this.links===void 0)return[];let o=this.linksNumber??0;for(let r of i){if(!Number.isInteger(r)||r<0||r>=o)continue;let s=this.links[r*2],a=this.links[r*2+1];!this.isPointIndex(s)||!this.isPointIndex(a)||(n.add(s),n.add(a))}return[...n]}_groupLinksByPoint(){let{links:e,linksNumber:i,pointsNumber:n}=this;if(this._isLinkGroupingStale=!1,this._linkGroupingPointsNumber=n,this._sourceIndexToTargetIndices=void 0,this._targetIndexToSourceIndices=void 0,e===void 0||i===void 0||n===void 0){this.linksBySource=void 0,this.linksByTarget=void 0;return}let o=new Uint32Array(n+1),r=new Uint32Array(n+1);for(let c=0;c<i;c++){let h=e[c*2],p=e[c*2+1];!this.isPointIndex(h)||!this.isPointIndex(p)||(o[h+1]=o[h+1]+1,r[p+1]=r[p+1]+1)}for(let c=0;c<n;c++)o[c+1]=o[c+1]+o[c],r[c+1]=r[c+1]+r[c];let s=o[n],a={offsets:o,neighbors:new Uint32Array(s),linkIndices:new Uint32Array(s)},l={offsets:r,neighbors:new Uint32Array(s),linkIndices:new Uint32Array(s)},u=o.slice(0,n),d=r.slice(0,n);for(let c=0;c<i;c++){let h=e[c*2],p=e[c*2+1];if(!this.isPointIndex(h)||!this.isPointIndex(p))continue;let m=u[h];u[h]=m+1,a.neighbors[m]=p,a.linkIndices[m]=c;let S=d[p];d[p]=S+1,l.neighbors[S]=h,l.linkIndices[S]=c}this.linksBySource=a,this.linksByTarget=l}_calculateDegrees(){var e,i;let n=this.pointsNumber;if(n===void 0){this.degree=void 0,this.inDegree=void 0,this.outDegree=void 0;return}this.degree=new Array(n).fill(0),this.inDegree=new Array(n).fill(0),this.outDegree=new Array(n).fill(0);let o=(e=this.linksBySource)==null?void 0:e.offsets,r=(i=this.linksByTarget)==null?void 0:i.offsets;if(!(!o||!r))for(let s=0;s<n;s++){let a=r[s+1]-r[s],l=o[s+1]-o[s];this.inDegree[s]=a,this.outDegree[s]=l,this.degree[s]=a+l}}};var ie=(t=>(t.Positions=`positions`,t.PointColors=`pointColors`,t.PointSizes=`pointSizes`,t.PointStrokeColors=`pointStrokeColors`,t.PointStrokeWidths=`pointStrokeWidths`,t.LinkColors=`linkColors`,t.LinkWidths=`linkWidths`,t))(ie||{});var Bc=(t=>(t.Linear=`linear`,t.QuadIn=`quad-in`,t.QuadOut=`quad-out`,t.QuadInOut=`quad-in-out`,t.CubicIn=`cubic-in`,t.CubicOut=`cubic-out`,t.CubicInOut=`cubic-in-out`,t.SinIn=`sin-in`,t.SinOut=`sin-out`,t.SinInOut=`sin-in-out`,t.ExpIn=`exp-in`,t.ExpOut=`exp-out`,t.ExpInOut=`exp-in-out`,t.CircleIn=`circle-in`,t.CircleOut=`circle-out`,t.CircleInOut=`circle-in-out`,t))(Bc||{});var vy={linear:ar,"quad-in":lr,"quad-out":ur,"quad-in-out":dr,"cubic-in":Hl,"cubic-out":$l,"cubic-in-out":En,"sin-in":jl,"sin-out":Yl,"sin-in-out":Zl,"exp-in":Kl,"exp-out":Ql,"exp-in-out":Jl,"circle-in":eu,"circle-out":tu,"circle-in-out":iu};var Rs=class{constructor(e){this.progress=1,this.startTime=0,this.pendingProperties=/* @__PURE__ */ new Set,this.activeProperties=/* @__PURE__ */ new Set,this.activeDuration=0,this.config=e}get duration(){return this.overrideDuration??this.config.transitionDuration}get isPending(){return this.pendingProperties.size>0}get isActive(){return this.activeProperties.size>0}setDurationOverride(e){this.overrideDuration=e!==void 0&&Number.isFinite(e)?e:void 0}isPendingFor(e){return this.pendingProperties.has(e)}isActiveFor(e){return this.activeProperties.has(e)}queue(e){this.pendingProperties.add(e)}dequeueAll(){this.pendingProperties.clear()}dequeue(e){this.pendingProperties.delete(e)}start(){var e,i,n,o;let r=this.duration;if(this.overrideDuration=void 0,!!this.isPending){if(r<=0){let s=this.isActive;this.pendingProperties.clear(),this.clearActiveCycle(),s&&((i=(e=this.config).onTransitionEnd)==null||i.call(e,!0));return}this.isActive&&this.end(!0),this.activeDuration=r,this.startTime=performance.now(),this.progress=0,this.activeProperties=new Set(this.pendingProperties),this.pendingProperties.clear(),(o=(n=this.config).onTransitionStart)==null||o.call(n)}}step(){var e,i;if(!this.isActive)return;let n=this.activeDuration;if(n<=0){this.end(!0);return}let o=Math.min((performance.now()-this.startTime)/n,1),r=this.applyEasing(o);this.progress=r,(i=(e=this.config).onTransition)==null||i.call(e,r),o>=1&&this.end(!1)}end(e){var i,n;this.isActive&&(this.clearActiveCycle(),(n=(i=this.config).onTransitionEnd)==null||n.call(i,e))}abort(){this.pendingProperties.clear(),this.overrideDuration=void 0,this.clearActiveCycle()}applyEasing(e){return(vy[this.config.transitionEasing]??ar)(e)}clearActiveCycle(){this.startTime=0,this.progress=1,this.activeProperties.clear()}};var Te={enableSimulation:!0,enableRenderLoop:!0,transitionDuration:800,transitionEasing:Bc.CubicInOut,backgroundColor:`#222222`,spaceSize:4096,pointDefaultColor:`#b3b3b3`,pointDefaultSize:4,pointDefaultShape:ci.Circle,pointOpacity:1,pointGreyoutOpacity:void 0,pointGreyoutColor:void 0,pointSizeScale:1,pointDefaultStrokeWidth:0,pointDefaultStrokeColor:`auto`,pointStrokeContrast:.03,pointOcclusionCulling:!0,scalePointsOnZoom:!1,hoveredPointCursor:`auto`,renderHoveredPointRing:!1,hoveredPointRingColor:`white`,focusedPointRingColor:`white`,focusedPointIndex:void 0,pointSelectionMode:`touch`,highlightedPointIndices:void 0,outlinedPointIndices:void 0,outlinedPointRingColor:`white`,outlinedPointRingContrast:.1,renderLinks:!0,linkDefaultColor:`#666666`,linkDefaultWidth:1,linkDefaultStyle:Mc.Solid,linkDashLength:8,linkDashGap:4,linkColorInterpolateFromEndpoints:!1,linkOpacity:1,linkGreyoutOpacity:.1,linkWidthScale:1,scaleLinksOnZoom:!1,linkBlending:!0,curvedLinks:!1,curvedLinkSegments:19,curvedLinkWeight:.8,curvedLinkControlPointDistance:.5,linkDefaultArrows:!1,linkDefaultArrowPosition:`midpoint`,linkArrowsSizeScale:1,linkVisibilityDistanceRange:[50,150],linkVisibilityMinTransparency:.25,hoveredLinkCursor:`auto`,hoveredLinkColor:void 0,hoveredLinkWidthIncrease:5,highlightedLinkIndices:void 0,focusedLinkIndex:void 0,focusedLinkWidthIncrease:5,simulationDecay:5e3,simulationGravity:.25,simulationCenter:0,simulationRepulsion:1,simulationRepulsionSamples:void 0,simulationRepulsionTheta:1.15,simulationRepulsionQuality:`auto`,simulationLinkSpring:1,simulationLinkDistance:10,simulationLinkDistRandomVariationRange:[1,1.2],simulationRepulsionFromMouse:2,simulationFriction:.85,simulationCluster:.1,simulationAttractor:.1,simulationCollision:0,simulationCollisionRadius:void 0,simulationCollisionPadding:0,simulationCollisionIterations:1,simulationCollisionCooling:0,enableRightClickRepulsion:!1,onSimulationStart:void 0,onSimulationTick:void 0,onSimulationEnd:void 0,onSimulationPause:void 0,onSimulationUnpause:void 0,onTransitionStart:void 0,onTransition:void 0,onTransitionEnd:void 0,onClick:void 0,onPointClick:void 0,onLinkClick:void 0,onBackgroundClick:void 0,onContextMenu:void 0,onPointContextMenu:void 0,onLinkContextMenu:void 0,onBackgroundContextMenu:void 0,onMouseMove:void 0,onPointMouseOver:void 0,onPointMouseOut:void 0,onLinkMouseOver:void 0,onLinkMouseOut:void 0,onZoomStart:void 0,onZoom:void 0,onZoomEnd:void 0,onDragStart:void 0,onDrag:void 0,onDragEnd:void 0,showFPSMonitor:!1,pixelRatio:typeof window<`u`&&window.devicePixelRatio||2,enableZoom:!0,enableSimulationDuringZoom:!1,initialZoomLevel:void 0,enableDrag:!1,fitViewOnInit:!0,fitViewDelay:250,fitViewPadding:.1,fitViewDuration:250,fitViewByPointsInRect:void 0,fitViewByPointIndices:void 0,pointSamplingDistance:100,linkSamplingDistance:100,randomSeed:void 0,rescalePositions:void 0,attribution:``};var xy=.7;var yy=.95;var Ks=0;var Qs=0;var Oc=1;var Sy=1.3;var Js=64;var Uc=2;function ea(){let t={};for(let[e,i]of Object.entries(Te))t[e]=Array.isArray(i)?[...i]:i;return t}function by(t){Object.assign(t,ea())}var Ds=t=>typeof t==`number`&&Number.isSafeInteger(t)&&t>=Uc&&t<=Js;function fo(t){let e=t.simulationRepulsionSamples;if(e!==void 0&&!Ds(e))throw new RangeError(`simulationRepulsionSamples must be an integer from ${Uc} to ${Js}`)}function Zi(t,e,i=!1){fo(e);let n={};for(let[o,r]of Object.entries(e))if(r!==void 0)n[o]=r;else if(i){let s=Te[o];n[o]=Array.isArray(s)?[...s]:s}Object.assign(t,n)}var Py=`
  #gl-bench {
    position:absolute;
    right:0;
    top:0;
    z-index:1000;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
  }
  #gl-bench div {
    position: relative;
    display: block;
    margin: 4px;
    padding: 0 7px 0 10px;
    background: #5f69de;
    border-radius: 15px;
    cursor: pointer;
    opacity: 0.9;
  }
  #gl-bench svg {
    height: 60px;
    margin: 0 -1px;
  }
  #gl-bench text {
    font-size: 12px;
    font-family: Helvetica,Arial,sans-serif;
    font-weight: 700;
    dominant-baseline: middle;
    text-anchor: middle;
  }
  #gl-bench .gl-mem {
    font-size: 9px;
  }
  #gl-bench line {
    stroke-width: 5;
    stroke: #112211;
    stroke-linecap: round;
  }
  #gl-bench polyline {
    fill: none;
    stroke: #112211;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3.5;
  }
  #gl-bench rect {
    fill: #8288e4;
  }
  #gl-bench .opacity {
    stroke: #8288e4;
  }
`;var po=class{constructor(e,i){this.container=i??document.body,this.destroy();let n=e.getContext(`webgl`)||e.getContext(`experimental-webgl`);this.bench=new rd(n,{css:Py,dom:this.container})}begin(){var e;(e=this.bench)==null||e.begin(`frame`)}end(e){var i,n;(i=this.bench)==null||i.end(`frame`),(n=this.bench)==null||n.nextFrame(e)}destroy(){var e,i;this.bench=void 0,(e=this.container.querySelector(`:scope > #gl-bench`))==null||e.remove(),(i=this.container.querySelector(`:scope > #gl-bench-style`))==null||i.remove()}};var K=Object.freeze({blend:!1,depthWriteEnabled:!1,depthCompare:`always`,stencilCompare:`always`,cullMode:`none`,frontFace:`ccw`});var Be=class{constructor(e,i,n,o,r){this._debugRandomNumber=Math.floor(Math.random()*1e3),this.device=e,this.config=i,this.store=n,this.data=o,r&&(this.points=r)}};var Ls={name:`conicParametricCurve`,vs:`
vec2 conicParametricCurve(vec2 A, vec2 B, vec2 ControlPoint, float t, float w) {
  vec2 divident = (1.0 - t) * (1.0 - t) * A + 2.0 * (1.0 - t) * t * w * ControlPoint + t * t * B;
  float divisor = (1.0 - t) * (1.0 - t) + 2.0 * (1.0 - t) * t * w + t * t;
  return divident / divisor;
}
`};var bc=`
// PointShape ids, shared by the point draw and link endpoint shaders.
const float CIRCLE = 0.0;
const float SQUARE = 1.0;
const float TRIANGLE = 2.0;
const float DIAMOND = 3.0;
const float PENTAGON = 4.0;
const float HEXAGON = 5.0;
const float STAR = 6.0;
const float CROSS = 7.0;
const float NONE = 8.0;

const float SQUARE_HALF_SIZE = 0.8;
const float TRIANGLE_HALF_EDGE = 0.9;
const float TRIANGLE_BASE = 0.55;
const float DIAMOND_HALF_WIDTH = 0.8;
const float DIAMOND_ASPECT = 1.2;        // > 1: taller than wide
const float PENTAGON_APOTHEM = 0.726542528;
const float HEXAGON_APOTHEM = 0.8;
const float STAR_OUTER_RADIUS = 0.9;
const float STAR_INNER_RATIO = 0.45;     // inner / outer radius
const float CROSS_HALF_LENGTH = 0.8;
const float CROSS_HALF_THICKNESS = 0.3;

// The same folds put every ray in one sector for both the point's signed
// distance and the intersection of an incoming link with its edge.
const vec2 PENTAGON_NORMAL = vec2(0.809016994, 0.587785252); // cos and sin of 36\xB0
const float PENTAGON_TAN = 0.726542528;
const vec2 HEXAGON_NORMAL = vec2(0.866025404, 0.5);
const vec2 STAR_EDGE = STAR_INNER_RATIO * PENTAGON_NORMAL.yx - vec2(0.0, 1.0);

vec2 foldPentagon(vec2 p) {
  const vec2 k = PENTAGON_NORMAL;
  const vec2 mirror = vec2(-k.x, k.y);
  p.x = abs(p.x);
  p -= 2.0 * min(dot(mirror, p), 0.0) * mirror;
  p -= 2.0 * min(dot(k, p), 0.0) * k;
  return p;
}

vec2 foldStar(vec2 p) {
  const vec2 k = vec2(PENTAGON_NORMAL.x, -PENTAGON_NORMAL.y);
  const vec2 mirror = vec2(-k.x, k.y);
  p.x = abs(p.x);
  p -= 2.0 * max(dot(k, p), 0.0) * k;
  p -= 2.0 * max(dot(mirror, p), 0.0) * mirror;
  return vec2(abs(p.x), p.y);
}

// The stroke band takes at most this fraction of a shape's depth, so a point is never more
// than half stroke: a small point keeps a narrower band and its fill rather than losing the
// stroke, and nothing switches on or off while zooming.
const float STROKE_MAX_DEPTH = 0.5;

// Depth of a shape's deepest interior point, as a fraction of the sprite radius: how far the
// centre of the fill sits from the nearest edge (a circle's centre is a full radius in; a cross
// arm is only its half-thickness). Shape ids as in the PointShape enum.
float shapeInradius(float shape) {
  if (shape == SQUARE) return SQUARE_HALF_SIZE;
  else if (shape == TRIANGLE) return TRIANGLE_HALF_EDGE / sqrt(3.0);     // equilateral: inradius = edge / (2 sqrt 3)
  else if (shape == DIAMOND) return DIAMOND_HALF_WIDTH * DIAMOND_ASPECT / sqrt(DIAMOND_ASPECT * DIAMOND_ASPECT + 1.0);
  else if (shape == PENTAGON) return PENTAGON_APOTHEM;
  else if (shape == HEXAGON) return HEXAGON_APOTHEM;
  else if (shape == STAR) return STAR_OUTER_RADIUS * STAR_INNER_RATIO;   // the inner vertices
  else if (shape == CROSS) return CROSS_HALF_THICKNESS;
  else return 1.0;                                                        // circle
}
`;var co={name:`shapeGeometry`,vs:bc,fs:bc};var Ty={name:`arrowPlacement`,dependencies:[Ls,co],vs:`struct ArrowTarget {
  float shape;
  float radius;
};

// Distance from the centre divided by the distance to the edge on the
// same ray. Each folded polygon sector is linear, including concave shapes.
float shapeRatio(float shape, vec2 d) {
  vec2 p = abs(d);
  if (shape == SQUARE) return max(p.x, p.y) / SQUARE_HALF_SIZE;
  if (shape == TRIANGLE) {
    const float height = sqrt(3.0) * TRIANGLE_HALF_EDGE - TRIANGLE_BASE;
    // The sprite clips the very tip of the triangle.
    return max(p.y, max(-d.y / TRIANGLE_BASE, (sqrt(3.0) * p.x + d.y) / height));
  }
  if (shape == DIAMOND) return (p.x + p.y / DIAMOND_ASPECT) / DIAMOND_HALF_WIDTH;
  if (shape == PENTAGON) return foldPentagon(d).y / PENTAGON_APOTHEM;
  if (shape == HEXAGON) return max(p.y, dot(p, HEXAGON_NORMAL)) / HEXAGON_APOTHEM;
  if (shape == STAR) {
    vec2 q = foldStar(d);
    return (q.y - q.x * STAR_EDGE.y / STAR_EDGE.x) / STAR_OUTER_RADIUS;
  }
  if (shape == CROSS) {
    return max(max(p.x, p.y) / CROSS_HALF_LENGTH, min(p.x, p.y) / CROSS_HALF_THICKNESS);
  }
  return length(d);
}

// Fraction of a segment from inside to outside a circle at the origin.
// Rationalize the positive root when it would subtract two nearly equal terms.
float exitFraction(vec2 a, vec2 b, float radiusSquared) {
  vec2 v = b - a;
  float vv = dot(v, v);
  float av = dot(a, v);
  float remaining = max(radiusSquared - dot(a, a), 0.0);
  float root = sqrt(av * av + vv * remaining);
  return clamp(av > 0.0 ? remaining / (root + av) : (root - av) / vv, 0.0, 1.0);
}

// The direction points from target to source in screen space (Y down).
// The target radius and requested head length are in units of the chord length.
// Returns (1 - tTip, tTip - tBase) in curve parameters. On a straight link
// these are the normalized tip distance from the target and the requested
// head length, before the caller clamps it to the available length.
vec2 arrowExtent(ArrowTarget target, vec2 direction, float head, float segmentCount, float weight, float bend) {
  bool circle = target.shape == CIRCLE;
  if (segmentCount <= 1.0) {
    float ratio = circle ? 1.0 : shapeRatio(target.shape, direction);
    return vec2(target.radius / ratio, head);
  }

  // Only cull early on a circle that fits inside the target. Every polygon
  // reaches at least as far as a star's inner vertices. Non-negative weights
  // keep the curve inside the triangle of its endpoints and control point.
  float inner = circle ? target.radius : target.radius * (STAR_OUTER_RADIUS * STAR_INNER_RATIO);
  if (weight >= 0.0 && inner * inner >= max(1.0, 0.25 + bend * bend)) return vec2(1.0, 0.0);

  // Walk the rendered segments from the target. Keep the crossing piece
  // for the base search, which measures a straight distance from the tip.
  // q = 1 - t avoids subtracting large world coordinates near the target.
  float r = target.radius;
  vec2 control = 0.5 * direction + bend * vec2(-direction.y, direction.x);
  vec2 tip = vec2(0.0);
  float tipQ = 0.0;
  bool found = r <= 0.0;
  vec2 a = vec2(0.0);
  float qa = 0.0;
  for (int i = 1; i <= int(segmentCount); ++i) {
    // Same signed-square spacing as getCurveLineGeometry, reversed.
    float u = 2.0 * float(i) / segmentCount - 1.0;
    float qb = 0.5 * (1.0 + u * abs(u));
    vec2 b = conicParametricCurve(vec2(0.0), direction, control, qb, weight);
    if (!found) {
      float bSquared = dot(b, b);
      // A radius estimated near a corner can hide the whole link. If it
      // reaches the source, check the edge toward the source. Only check
      // later vertices against the shape when both ends are inside.
      float f = -1.0;
      if (!circle && (i == 1 || (r >= 1.0 && bSquared > inner * inner))) {
        float ratio = shapeRatio(target.shape, b);
        if (ratio > target.radius) {
          // Linear interpolation is exact when both vertices face the same edge.
          float start = i == 1 ? 0.0 : shapeRatio(target.shape, a);
          f = (target.radius - start) / (ratio - start);
        } else if (i == 1 && ratio > 0.0) {
          r *= length(b) / ratio;
          // Keep the first vertex inside the adjusted circle.
          if (r >= 1.0) r = max(length(b), target.radius / shapeRatio(target.shape, direction));
        }
      } else if (bSquared > r * r) {
        f = i == 1 ? r / length(b) : exitFraction(a, b, r * r);
      }
      if (f < 0.0) {
        a = b;
        qa = qb;
        continue;
      }
      tipQ = mix(qa, qb, f);
      tip = mix(a, b, f);
      qa = tipQ;
      a = tip;
      found = true;
    }
    if (head <= 0.0) return vec2(tipQ, 0.0);
    vec2 end = b - tip;
    if (dot(end, end) > head * head) {
      float f = qa == tipQ ? head / length(end) : exitFraction(a - tip, end, head * head);
      return vec2(tipQ, mix(qa, qb, f) - tipQ);
    }
    a = b;
    qa = qb;
  }
  return found ? vec2(tipQ, 1.0 - tipQ) : vec2(1.0, 0.0);
}
`};var Gc={name:`pickingColor`,fs:`
vec3 encodePickingColor(float index) {
  float i = index + 1.0;
  return vec3(mod(i, 256.0), mod(floor(i / 256.0), 256.0), floor(i / 65536.0)) / 255.0;
}
`};var Ay=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgbaColor;
in vec2 pos;
in float arrowLength;
flat in float useArrow;
in float smoothing;
in float arrowWidthFactor;
in float linkIndex;
flat in float vLinkStyle;
flat in float vLinkDashSpan;
flat in float vLinkDashWidth;
flat in vec4 vEndpointColorA;
flat in vec4 vEndpointColorB;
#ifdef TARGET_ARROWS
flat in float vArrowTip;
#endif

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineFragmentUniforms {
  float renderMode;
  float linkDashLength;
  float linkDashGap;
  float linkColorInterpolateFromEndpoints;
  float hoveredLinkIndex;
  vec4 hoveredLinkColor;
  float linkBlending;
  float pickingAlpha;
  float pickingIndexOffset;
} drawLineFrag;

#define renderMode drawLineFrag.renderMode
#define linkDashLength drawLineFrag.linkDashLength
#define linkDashGap drawLineFrag.linkDashGap
#define linkColorInterpolateFromEndpoints drawLineFrag.linkColorInterpolateFromEndpoints
#define hoveredLinkIndex drawLineFrag.hoveredLinkIndex
#define hoveredLinkColor drawLineFrag.hoveredLinkColor
#define linkBlending drawLineFrag.linkBlending
#define pickingAlpha drawLineFrag.pickingAlpha
#define pickingIndexOffset drawLineFrag.pickingIndexOffset
#else
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking, 3.0 = host picking colors
uniform float renderMode;
uniform float linkDashLength;
uniform float linkDashGap;
uniform float linkColorInterpolateFromEndpoints;
uniform float hoveredLinkIndex;
uniform vec4 hoveredLinkColor;
uniform float linkBlending;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif

out vec4 fragColor;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// LinkStyle enum values (must match \`LinkStyle\` in modules/GraphData). Compared with
// exact equality, like the point shapes: the CPU sanitizer guarantees exact integers
// and vLinkStyle is flat, so an unknown future style matches nothing and renders solid.
const float LINK_STYLE_DASHED = 1.0;
const float LINK_STYLE_DOTTED = 2.0;

// Anti-aliased on/off mask for one dash period. \`phase\` is distance-along-line in px,
// \`on\` is the lit dash length, \`period\` is on + gap, \`aa\` is the smoothing half-width in px.
float strokeMask(float phase, float on, float period, float aa) {
  float m = mod(phase, period);
  return smoothstep(-aa, aa, m) * (1.0 - smoothstep(on - aa, on + aa, m));
}

void main() {
  // Geometric coverage only (stroke / arrow / dash). Color alpha is applied after.
  float coverage = 1.0;
  vec3 color = rgbaColor.rgb;

  // Arrowhead extent along the link (pos.x space) \u2014 used by the arrow rendering
  // and by the dash mask, which leaves the arrowhead solid.
  // The packed arrow attribute is 0 for off, 1 for midpoint, 2 for target.
  float end_arrow = 0.5 + arrowLength / 2.0;
#ifdef TARGET_ARROWS
  bool atTarget = useArrow > 1.5;
  if (atTarget) end_arrow = vArrowTip;
#else
  const bool atTarget = false;
#endif
  float start_arrow = end_arrow - arrowLength;

  // Gradient links: interpolate RGB from the source point color to the target point color
  // along the link. Opacity (visibility / greyout) still comes from rgbaColor.a.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    color = mix(vEndpointColorA.rgb, vEndpointColorB.rgb, clamp(pos.x, 0.0, 1.0));
  }

  if (useArrow > 0.5) {
    // pos.y spans the quad, which is the arrow width plus a ramp. arrowWidthFactor is a fraction
    // of the arrow width alone, so edges derived from it scale by (1 - smoothing) = arrow / quad.
    float preRamp = 1.0 - smoothing;
    float bodyEdge = (0.5 - arrowWidthFactor / 2.0) * preRamp;
    float headBase = 0.5 * preRamp;
    // Body edge, ramp centred on it as for the plain stroke.
    float linkCoverage = smoothstep(bodyEdge + smoothing / 2.0, bodyEdge - smoothing / 2.0, abs(pos.y));
    float arrowCoverage = 1.0;
    if (pos.x > start_arrow && pos.x < end_arrow) {
      // Arrowhead taper, from headBase at its base to the centreline at its tip; ramp centred on it.
      float taper = headBase * (1.0 - map(pos.x, start_arrow, end_arrow, 0.0, 1.0));
      arrowCoverage = 1.0 - smoothstep(taper - smoothing / 2.0, taper + smoothing / 2.0, abs(pos.y));
      // A midpoint head keeps the shaft through the taper. A target head ends it.
      linkCoverage = atTarget ? arrowCoverage : max(linkCoverage, arrowCoverage);
    }
    // Stop the shaft at the tip in both visible and picking passes.
    if (atTarget && pos.x >= end_arrow) linkCoverage = 0.0;
    coverage = linkCoverage;
  } else coverage = smoothstep(0.5, 0.5 - smoothing, abs(pos.y));

  // Dashed / dotted stroke patterns. Applied to the visible pass only (renderMode == 0.0)
  // so that gaps stay fully pickable in the index pass. The arrowhead region is left solid.
  if (renderMode < 0.5 && (vLinkStyle == LINK_STYLE_DASHED || vLinkStyle == LINK_STYLE_DOTTED)) {
    bool inArrowHead = (useArrow > 0.5) && (pos.x > start_arrow) && (pos.x < end_arrow);
    if (!inArrowHead) {
      // Distance along the link in the dash pattern's space (screen px or world units; see the vertex shader).
      // fwidth() gives the screen-space rate of change, so the ramp is EDGE_RAMP_PX device pixels in either space.
      float phase = clamp(pos.x, 0.0, 1.0) * vLinkDashSpan;
      if (vLinkStyle == LINK_STYLE_DASHED) {
        float period = max(linkDashLength + linkDashGap, 0.001);
        // Half a ramp in the pattern's units: fwidth(phase) is the change in phase per device pixel.
        float aa = max(fwidth(phase), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= strokeMask(phase, linkDashLength, period, aa);
      } else {
        // Dotted: round dots sized to the stroke, the quad less its ramp; spaced by diameter + gap.
        float diameter = vLinkDashWidth * (1.0 - smoothing);
        if (linkBlending < 0.5) {
          // Unblended keeps only pixels whose centre is inside the dot. A dot under \u221A2 device
          // px can miss every pixel centre and vanish; at \u221A2 it always holds one. Pattern units
          // per device pixel from the phase's gradient (the pattern space is isotropic).
          float pxInPattern = max(length(vec2(dFdx(phase), dFdy(phase))), 1e-4);
          diameter = max(diameter, 1.4142136 * pxInPattern);
        }
        float period = max(diameter + linkDashGap, 0.001);
        float localX = mod(phase, period) - period * 0.5;
        float localY = pos.y * vLinkDashWidth;
        float r = length(vec2(localX, localY));
        // Half a ramp in the pattern's units: fwidth(r) is the change in r per device pixel.
        float aa = max(fwidth(r), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= 1.0 - smoothstep(diameter * 0.5 - aa, diameter * 0.5 + aa, r);
      }
    }
  }

  float opacity = rgbaColor.a * coverage;

  // Apply hover color if this is the hovered link and hover color is defined.
  // Done last \u2014 after the gradient and the dash mask \u2014 so hover wins over every
  // color source (per-link color from the vertex stage and the endpoint gradient
  // alike), while the dash pattern and AA stay intact in the hover color.
  if (hoveredLinkIndex == linkIndex && hoveredLinkColor.a > -0.5) {
    color = hoveredLinkColor.rgb;
    opacity *= hoveredLinkColor.a;
  }

  if (renderMode > 2.5) {
    // Host picking: the link's index and the host's alpha, where the stroke covers at
    // least half the fragment and the link is not fully transparent; dash gaps stay
    // pickable, as in the engine's own index pass
    if (coverage < 0.5 || rgbaColor.a <= 0.0) discard;
    fragColor = vec4(encodePickingColor(linkIndex + pickingIndexOffset), pickingAlpha);
  } else if (renderMode > 0.0) {
    if (opacity <= 0.0) discard;
    fragColor = vec4(linkIndex, 0.0, 0.0, 1.0);
  } else if (linkBlending < 0.5) {
    // Unblended: opaque, hard edges. Soft fringes would write full RGB with partial
    // alpha; canvas compositing treats that as premultiplied and the edge reads
    // brighter than the solid core. Every fade is centred on its geometric edge, so
    // coverage 0.5 is that edge: keep the pixels whose centre is inside the stroke.
    // The vertex stage keeps unblended strokes at least a device pixel wide.
    if (coverage < 0.5 || opacity <= 0.0) discard;
    fragColor = vec4(color, 1.0);
  } else {
    fragColor = vec4(color, opacity);
  }

}
`;var _y=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 position, pointA, pointB;
in vec4 sourceColor;
in vec4 targetColor;
in float sourceWidth;
in float targetWidth;
in float arrow;
in float linkIndices;
in float linkStyle;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D linkStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointColorsTexture;
#ifdef TARGET_ARROWS
uniform highp sampler2D pointSizesTexture;
#endif

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineUniforms {
  mat4 transformationMatrix;
  float widthScale;
  float linkArrowsSizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec2 linkVisibilityDistanceRange;
  float linkVisibilityMinTransparency;
  float linkOpacity;
  float greyoutOpacity;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
  float scaleLinksOnZoom;
  float maxPointSize;
  float renderMode;
  float hoveredLinkIndex;
  float hoveredLinkWidthIncrease;
  float isLinkHighlightingActive;
  float linkStatusTextureSize;
  float focusedLinkIndex;
  float focusedLinkWidthIncrease;
  float transitionProgress;
  float animateColors;
  float animateWidths;
  float animatePositions;
  vec4 pointDefaultColor;
  vec4 linkDefaultColor;
  float linkDefaultWidth;
  float linkColorInterpolateFromEndpoints;
  float linkBlending;
  float pixelRatio;
  float pointSizeScale;
  float scalePointsOnZoom;
  float pointDefaultSize;
  float animatePointSizes;
} drawLine;

#define transformationMatrix drawLine.transformationMatrix
#define widthScale drawLine.widthScale
#define linkArrowsSizeScale drawLine.linkArrowsSizeScale
#define worldOrigin drawLine.worldOrigin
#define screenSize drawLine.screenSize
#define linkVisibilityDistanceRange drawLine.linkVisibilityDistanceRange
#define linkVisibilityMinTransparency drawLine.linkVisibilityMinTransparency
#define linkOpacity drawLine.linkOpacity
#define greyoutOpacity drawLine.greyoutOpacity
#define curvedWeight drawLine.curvedWeight
#define curvedLinkControlPointDistance drawLine.curvedLinkControlPointDistance
#define curvedLinkSegments drawLine.curvedLinkSegments
#define scaleLinksOnZoom drawLine.scaleLinksOnZoom
#define maxPointSize drawLine.maxPointSize
#define renderMode drawLine.renderMode
#define hoveredLinkIndex drawLine.hoveredLinkIndex
#define hoveredLinkWidthIncrease drawLine.hoveredLinkWidthIncrease
#define isLinkHighlightingActive drawLine.isLinkHighlightingActive
#define linkStatusTextureSize drawLine.linkStatusTextureSize
#define focusedLinkIndex drawLine.focusedLinkIndex
#define focusedLinkWidthIncrease drawLine.focusedLinkWidthIncrease
#define transitionProgress drawLine.transitionProgress
#define animateColors drawLine.animateColors
#define animateWidths drawLine.animateWidths
#define animatePositions drawLine.animatePositions
#define pointDefaultColor drawLine.pointDefaultColor
#define linkDefaultColor drawLine.linkDefaultColor
#define linkDefaultWidth drawLine.linkDefaultWidth
#define linkColorInterpolateFromEndpoints drawLine.linkColorInterpolateFromEndpoints
#define linkBlending drawLine.linkBlending
#define pixelRatio drawLine.pixelRatio
#define pointSizeScale drawLine.pointSizeScale
#define scalePointsOnZoom drawLine.scalePointsOnZoom
#define pointDefaultSize drawLine.pointDefaultSize
#define animatePointSizes drawLine.animatePointSizes
#else
uniform mat3 transformationMatrix;
uniform float widthScale;
uniform float linkArrowsSizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec2 linkVisibilityDistanceRange;
uniform float linkVisibilityMinTransparency;
uniform float linkOpacity;
uniform float greyoutOpacity;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform bool scaleLinksOnZoom;
uniform float maxPointSize;
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking
uniform float renderMode;
uniform float hoveredLinkIndex;
uniform float hoveredLinkWidthIncrease;
uniform float isLinkHighlightingActive;
uniform float linkStatusTextureSize;
uniform float focusedLinkIndex;
uniform float focusedLinkWidthIncrease;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateWidths;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform vec4 linkDefaultColor;
uniform float linkDefaultWidth;
uniform float linkColorInterpolateFromEndpoints;
uniform float linkBlending;
uniform float pixelRatio;
uniform float pointSizeScale;
uniform float scalePointsOnZoom;
uniform float pointDefaultSize;
uniform float animatePointSizes;
#endif

out vec4 rgbaColor;
out vec2 pos;
out float arrowLength;
flat out float useArrow;
out float smoothing;
out float arrowWidthFactor;
out float linkIndex;
// Per-instance constants (no per-vertex variation), so \`flat\` skips interpolation.
flat out float vLinkStyle;
flat out float vLinkDashSpan;
flat out float vLinkDashWidth;
flat out vec4 vEndpointColorA;
flat out vec4 vEndpointColorB;
#ifdef TARGET_ARROWS
flat out float vArrowTip;
#endif

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// Resolves NaN color channels the way the point draw shader does: NaN means "use the
// default" \u2014 the config default, blended toward the exit default as the endpoint fades
// out. Mirrors resolveColor in draw-points.vert.
vec4 resolveColor(vec4 color, float exit) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exit);
  return mix(color, defaultColor, isnan(color));
}

float calculateLinkWidth(float width) {
  float linkWidth;
  if (scaleLinksOnZoom > 0.0) {
    // Use original width if links should scale with zoom
    linkWidth = width;
  } else {
    // Adjust width based on zoom level to maintain visual size
    linkWidth = width / transformationMatrix[0][0];
    // Apply a non-linear scaling to avoid extreme widths
    linkWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
  }
  // Limit link width based on whether it has an arrow
  if (useArrow > 0.5) {
    return min(linkWidth, (maxPointSize * 2.0) / transformationMatrix[0][0]);
  } else {
    return min(linkWidth, maxPointSize / transformationMatrix[0][0]);
  }
}

float calculateArrowWidth(float arrowWidth) {
  if (scaleLinksOnZoom > 0.0) {
    return arrowWidth;
  } else {
    // Apply the same scaling logic as calculateLinkWidth to maintain proportionality
    arrowWidth = arrowWidth / transformationMatrix[0][0];
    // Apply the same non-linear scaling to avoid extreme widths
    arrowWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
    return arrowWidth;
  }
}

#ifdef TARGET_ARROWS
// Radius in units of the source-target distance, like arrowLength. Strokes
// are inset and rings overlay the link, so neither moves the endpoint.
ArrowTarget arrowTarget(ivec2 texel, float exit, float distanceToTarget) {
  // R/G = source and target sizes, B = image size, A = shape.
  vec4 sizes = texelFetch(pointSizesTexture, texel, 0);
  float size = transitionedSize(sizes.r, sizes.g, animatePointSizes, transitionProgress, exit, pointDefaultSize);
  float zoom = transformationMatrix[0][0];
  float diameter = pointSizePx(max(size, sizes.b) * pointSizeScale, pixelRatio, zoom, scalePointsOnZoom, maxPointSize);
  // A size of 0 draws nothing. A positive point is at least one device pixel.
  if (diameter > 0.0) diameter = max(diameter, 1.0);
  return ArrowTarget(sizes.a, 0.5 * diameter / (pixelRatio * zoom * distanceToTarget));
}
#endif

void main() {
  pos = position;
  linkIndex = linkIndices;
  vLinkStyle = linkStyle;

  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  vec4 pointPositionA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 pointPositionB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = pointPositionA.xy;
  vec2 b = pointPositionB.xy;

  // Skip links touching an absent (NaN position) point \u2014 interpolating from a NaN
  // endpoint would produce garbage geometry. Collapse the link off-screen. This only
  // catches snap removals: an animated removal freezes the endpoint at its last real
  // position, so absence must be read from the exit texture below.
  if (isnan(a.x) || isnan(a.y) || isnan(b.x) || isnan(b.y)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Exit status of both endpoints (R = previous absence, G = current absence). A link
  // is only as present as its endpoints.
  vec4 exitStatusA = texelFetch(exitTexture, pointTexelA, 0);
  vec4 exitStatusB = texelFetch(exitTexture, pointTexelB, 0);

  // Picking must not report a link to a removed point even mid-fade \u2014 same rule as
  // point picking, which excludes on current absence.
  if (renderMode > 0.0 && (exitStatusA.g > 0.5 || exitStatusB.g > 0.5)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Visible pass: fade the link with the same animated exit ramp the point fade uses
  // (blend R\u2192G during a position transition, settled G otherwise), so a removed
  // point's links fade out in sync with it instead of dangling at full opacity.
  float exitA = animatePositions > 0.0 ? mix(exitStatusA.r, exitStatusA.g, transitionProgress) : exitStatusA.g;
  float exitB = animatePositions > 0.0 ? mix(exitStatusB.r, exitStatusB.g, transitionProgress) : exitStatusB.g;
  float exitPresence = (1.0 - exitA) * (1.0 - exitB);
  if (exitPresence <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Sample the source/target point colors so the fragment shader can build a gradient
  // along the link. Skipped entirely when the gradient is off \u2014 the fragment shader
  // only reads these varyings inside its own gradient branch, keyed on the same flag.
  // The texture mirrors GraphData.pointColors, so channels may be NaN ("use the
  // default") \u2014 resolve them with the endpoint's exit ramp, like the point draw.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    vEndpointColorA = resolveColor(texelFetch(pointColorsTexture, pointTexelA, 0), exitA);
    vEndpointColorB = resolveColor(texelFetch(pointColorsTexture, pointTexelB, 0), exitB);
  }

  // A coincident pair has no direction. Cull it before normalizing.
  vec2 xBasis = b - a;
  float linkDist = length(xBasis);
  if (linkDist <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
  float h = curvedLinkControlPointDistance;
  vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;

  // Convert link distance to screen pixels
  float linkDistPx = linkDist * transformationMatrix[0][0];

  // Dash/dot pattern space. When links keep a constant on-screen size (scaleLinksOnZoom = false)
  // the pattern is measured in screen pixels (fixed dash size, but it slides as the link's
  // on-screen length changes with zoom). When links scale with zoom it is measured in world units,
  // which locks the pattern to the link so it scales with zoom instead of crawling.
  float dashUnitScale = scaleLinksOnZoom > 0.0 ? 1.0 : transformationMatrix[0][0];
  vLinkDashSpan = linkDist * dashUnitScale;

  // Defaults stay live during a data transition, matching point fill, size, and stroke
  // channels: a config change applies immediately rather than becoming part of the queued
  // data transition. Capturing only the source default here would still let a NaN target
  // move, and would make links disagree with points.
  float lineWidthBase = animateWidths > 0.0
    ? mix(isnan(sourceWidth) ? linkDefaultWidth : sourceWidth, isnan(targetWidth) ? linkDefaultWidth : targetWidth, transitionProgress)
    : (isnan(targetWidth) ? linkDefaultWidth : targetWidth);
  vec4 lineColor = animateColors > 0.0
    ? mix(mix(sourceColor, linkDefaultColor, isnan(sourceColor)), mix(targetColor, linkDefaultColor, isnan(targetColor)), transitionProgress)
    : mix(targetColor, linkDefaultColor, isnan(targetColor));
  
  // Calculate line width using the width scale
  float linkWidth = lineWidthBase * widthScale;
  // A width of 0 draws nothing, as a point of size 0 does: culled here, before the hover and
  // focus increases and the one-pixel floor could widen an absent link. Not pickable either.
  if (linkWidth <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float k = 2.0;
  // Arrow width is proportionally larger than the line width
  float arrowWidth = linkWidth * k;
  arrowWidth *= linkArrowsSizeScale;

  // Ensure arrow width difference is non-negative to prevent unwanted changes to link width
  float arrowWidthDifference = max(0.0, arrowWidth - linkWidth);

  // Calculate arrow width in pixels
  float arrowWidthPx = calculateArrowWidth(arrowWidth);

  // Calculate arrow length proportional to its width
  // 0.866 is approximately sqrt(3)/2 - related to equilateral triangle geometry
  // Cap the length to avoid overly long arrows on short links
  arrowLength = min(0.3, (0.866 * arrowWidthPx * 2.0) / linkDist);

#ifdef TARGET_ARROWS
  vArrowTip = 1.0;
  if (arrow > 1.5) {
    // Sprite Y (gl_PointCoord) runs downwards, world Y runs upwards.
    vec2 direction = vec2(-xBasis.x, xBasis.y) / linkDist;
    ArrowTarget target = arrowTarget(pointTexelB, exitB, linkDist);
    vec2 extent = arrowExtent(
      target, direction, arrowLength,
      curvedLinkSegments, curvedWeight, curvedLinkControlPointDistance
    );
    vArrowTip = 1.0 - extent.x;
    arrowLength = min(extent.y, vArrowTip);
    if (vArrowTip <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
  }
#endif
  useArrow = arrow;
  if (useArrow > 0.5) {
    linkWidth += arrowWidthDifference;
  }

  arrowWidthFactor = arrowWidthDifference / linkWidth;

  // Calculate final link width in pixels with smoothing
  float linkWidthPx = calculateLinkWidth(linkWidth);
    
  if (renderMode > 0.0) {
    // Add 5 pixels padding for better hover detection
    linkWidthPx += 5.0 / transformationMatrix[0][0];
    // Match the visible-pass width increases so the pickable area covers the full rendered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  } else {
    // Add pixel increase if this is the hovered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    // Add pixel increase if this is the focused link
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  }
  // Center a one-ramp-wide fade on each stroke edge.
  // Strokes thinner than the ramp use the ramp width with reduced alpha.
  // Units: EDGE_RAMP_PX is device px; / pixelRatio \u2192 CSS px; / k \u2192 world, k = transformationMatrix[0][0]
  // (the matrix carries no DPR). Widths are extruded in world space, so unlike gl_PointSize they
  // never multiply by pixelRatio. The *Px values below are world units.
  float smoothingPx = (EDGE_RAMP_PX / pixelRatio) / transformationMatrix[0][0];
  float thinAlpha = min(linkWidthPx / smoothingPx, 1.0);
  float minWidthPx = smoothingPx;
  if (linkBlending < 0.5) {
    // Unblended strokes cannot be dimmed: the fragment cuts them at the edge instead, and a
    // stroke under a device pixel is drawn one pixel wide (its body, when it has an arrowhead).
    thinAlpha = 1.0;
    float bodyShare = useArrow > 0.5 ? 1.0 - arrowWidthFactor : 1.0;
    // One device px \u2192 world, the same chain as the ramp.
    minWidthPx = (1.0 / pixelRatio) / transformationMatrix[0][0] / bodyShare;
  }
  linkWidthPx = max(linkWidthPx, minWidthPx) + smoothingPx;
  smoothing = smoothingPx / linkWidthPx;

  // Quad width (stroke + ramp) in vLinkDashSpan's pattern-space units; the fragment takes the ramp back off.
  vLinkDashWidth = linkWidthPx * dashUnitScale;



  // Calculate final color with opacity based on link distance
  vec3 rgbColor = lineColor.rgb;
  // Adjust opacity based on link distance
  float opacity = lineColor.a * linkOpacity * max(linkVisibilityMinTransparency, map(linkDistPx, linkVisibilityDistanceRange.g, linkVisibilityDistanceRange.r, 0.0, 1.0));
  // Fade with the exit ramp of the endpoints (1 = both fully present).
  opacity *= exitPresence;
  // A stroke drawn at ramp width: alpha scales it back to its true width.
  opacity *= thinAlpha;

  // Apply greyed-out status from the link status texture. Blended rendering dims
  // greyed links by greyoutOpacity. Unblended rendering hides them instead: alpha is
  // ignored at write time, links render opaque and can only overwrite each other, so a
  // dimmed link drawn later would cut into highlighted links; collapsing the instance
  // also skips its fill cost. Runs in the picking pass too \u2014 a hidden link is not
  // hoverable, matching what is on screen.
  if (isLinkHighlightingActive > 0.0 && linkStatusTextureSize > 0.0) {
    int statusTexSize = int(linkStatusTextureSize);
    int statusIndex = int(linkIndices);
    ivec2 statusTexel = ivec2(statusIndex % statusTexSize, statusIndex / statusTexSize);
    vec4 linkStatusValue = texelFetch(linkStatus, statusTexel, 0);
    if (linkStatusValue.r > 0.0) {
      if (linkBlending < 0.5) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      opacity *= greyoutOpacity;
    }
  }

  // Pass final color to fragment shader. Hover color is applied in the fragment
  // shader, after the endpoint gradient, so it wins for gradient links too.
  rgbaColor = vec4(rgbColor, opacity);

  // Calculate position on the curved path
  float t = position.x;
  float w = curvedWeight;
  
  float tPrev = t - 1.0 / curvedLinkSegments;
  float tNext = t + 1.0 / curvedLinkSegments;
  
  vec2 pointCurr = conicParametricCurve(a, b, controlPoint, t, w);
  
  vec2 pointPrev = conicParametricCurve(a, b, controlPoint, max(0.0, tPrev), w);
  vec2 pointNext = conicParametricCurve(a, b, controlPoint, min(tNext, 1.0), w);
  
  vec2 xBasisCurved = pointNext - pointPrev;
  vec2 yBasisCurved = normalize(vec2(-xBasisCurved.y, xBasisCurved.x));
  
  pointCurr += yBasisCurved * linkWidthPx * position.y;
  
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointCurr - worldOrigin) * (2.0 / screenSize);
  
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}
`;var Iy=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}
`;var Ry=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointA;
in vec2 pointB;
in float linkIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledLinksUniforms {
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
} fillSampledLinks;

#define transformationMatrix fillSampledLinks.transformationMatrix
#define worldOrigin fillSampledLinks.worldOrigin
#define screenSize fillSampledLinks.screenSize
#define curvedWeight fillSampledLinks.curvedWeight
#define curvedLinkControlPointDistance fillSampledLinks.curvedLinkControlPointDistance
#define curvedLinkSegments fillSampledLinks.curvedLinkSegments
#else
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  // Skip a link touching an absent (faded-out) point. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexelA, 0).g > 0.5 ||
      texelFetch(exitTexture, pointTexelB, 0).g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 posA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 posB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = posA.rg;
  vec2 b = posB.rg;

  vec2 tangent = b - a;
  float angle = -atan(tangent.y, tangent.x);

  vec2 mid;
  if (curvedLinkSegments <= 1.0) {
    mid = (a + b) * 0.5;
  } else if (curvedLinkControlPointDistance != 0.0 && curvedWeight != 0.0) {
    vec2 xBasis = b - a;
    vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
    float linkDist = length(xBasis);
    float h = curvedLinkControlPointDistance;
    vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;
    mid = conicParametricCurve(a, b, controlPoint, 0.5, curvedWeight);
  } else {
    mid = (a + b) * 0.5;
  }

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (mid - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  rgba = vec4(linkIndices, mid.x, mid.y, angle);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}
`;var bt=class{constructor(e,i){this.buffer=null,this.sync=null,this.isInFlight=!1,this.gl=e,this.data=new Float32Array(i)}get inFlight(){return this.isInFlight}get isPending(){return!this.isInFlight||!this.sync?!1:this.gl.clientWaitSync(this.sync,0,0)===this.gl.TIMEOUT_EXPIRED}issue(e,i,n,o,r){if(this.isInFlight)return!1;let{gl:s}=this;if(o*r*4>this.data.length||(this.buffer||(this.buffer=s.createBuffer()),!this.buffer))return!1;let a=s.getParameter(s.READ_FRAMEBUFFER_BINDING);return s.bindFramebuffer(s.READ_FRAMEBUFFER,e),s.bindBuffer(s.PIXEL_PACK_BUFFER,this.buffer),s.bufferData(s.PIXEL_PACK_BUFFER,this.data.byteLength,s.STREAM_READ),s.readPixels(i,n,o,r,s.RGBA,s.FLOAT,0),s.bindBuffer(s.PIXEL_PACK_BUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,a),this.sync=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush(),this.isInFlight=this.sync!==null,this.isInFlight}poll(){if(!this.isInFlight||!this.sync||!this.buffer)return null;let{gl:e}=this,i=e.clientWaitSync(this.sync,0,0);return i===e.TIMEOUT_EXPIRED||(e.deleteSync(this.sync),this.sync=null,this.isInFlight=!1,i!==e.ALREADY_SIGNALED&&i!==e.CONDITION_SATISFIED)?null:(e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.data),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.data)}cancel(){this.sync&&(this.gl.deleteSync(this.sync),this.sync=null),this.isInFlight=!1}destroy(){this.cancel(),this.buffer&&(this.gl.deleteBuffer(this.buffer),this.buffer=null)}};var zs=.5;var Dy=1536;var De=9;function Ly(t,e){if(t.length!==e.length)return!1;for(let[i,n]of t.entries())if(n!==e[i])return!1;return!0}function zy(t,e){let i=Math.min(zs,Dy/Math.max(t,e));return{width:Math.max(De,Math.ceil(t*i)),height:Math.max(De,Math.ceil(e*i))}}function Fy(t,e,i,n,o,r){let s=i*(t/o),a=n*(e/r),l=Math.floor(De/2);return{x:Math.min(Math.max(Math.round(s)-l,0),t-De),y:Math.min(Math.max(Math.round(a)-l,0),e-De),centerX:s,centerY:a}}function Pc(t){let e=t[0];return t[3]>0&&e>=0?e:void 0}function kc(t,e,i){let n=-1,o=[0,0],r=1/0;for(let s=0;s<De;s+=1)for(let a=0;a<De;a+=1){let l=(s*De+a)*4,u=t[l];if(u<0)continue;let d=a+.5-e,c=s+.5-i,h=d*d+c*c;h<r&&(r=h,n=u,o=[t[l+1],t[l+2]])}if(!(n<0))return{index:n,position:o}}var wc=`// A point's size in device pixels: the size (CSS px) by the pixel ratio and the zoom \u2014 1:1 with
// scalePointsOnZoom, otherwise held near constant \u2014 capped at the hardware sprite limit.
// pxPerUnit is the zoom scale. Module code precedes each shader's own uniforms, so they come in
// as parameters.
float pointSizePx(float size, float ratio, float pxPerUnit, float scalePointsOnZoom, float maxPointSize) {
  float zoom = scalePointsOnZoom > 0.0 ? pxPerUnit : min(5.0, max(1.0, pxPerUnit * 0.01));
  return min(size * ratio * zoom, maxPointSize * ratio);
}
`;var di={name:`pointSize`,vs:wc,fs:wc};var Fs={name:`exitRamp`,vs:`// Shared by draw-points.vert and draw-highlighted.vert, so the sprite and its hover/focus ring
// fade and mix sizes by one rule. Module code precedes each shader's own uniforms, so they come
// in as parameters; EXIT_DEFAULT_SIZE is a #define injected from variables.ts.

// How gone a point is, 0 = present, 1 = gone, from its exit-texture texel (R = previous absence,
// G = current absence). During a position transition the enter/exit fade blends R\u2192G; otherwise
// the settled G, so an unrelated color or size transition cannot replay the fade.
float exitRamp(vec4 exitStatus, float animatePositions, float transitionProgress) {
  return animatePositions > 0.0 ? mix(exitStatus.r, exitStatus.g, transitionProgress) : exitStatus.g;
}

// A NaN size means "use the default": the config default blended toward the exit default along
// the ramp, so a default-sized point grows in and shrinks out with its fade. Explicit values
// pass through.
float resolveSize(float size, float exit, float pointDefaultSize) {
  return isnan(size) ? mix(pointDefaultSize, EXIT_DEFAULT_SIZE, exit) : size;
}

// The point's size this frame: the source\u2192target mix by progress during a size transition,
// else the target, each resolved along the exit ramp.
float transitionedSize(float sourceSize, float targetSize, float animateSizes, float transitionProgress, float exit, float pointDefaultSize) {
  return animateSizes > 0.0
    ? mix(resolveSize(sourceSize, exit, pointDefaultSize), resolveSize(targetSize, exit, pointDefaultSize), transitionProgress)
    : resolveSize(targetSize, exit, pointDefaultSize);
}
`};var My=t=>{let e=Ps().exponent(2).range([0,1]).domain([-1,1]),i=vs(0,t).map(o=>-.5+o/t);i.push(.5);let n=new Array(i.length*2);return i.forEach((o,r)=>{n[r*2]=[e(o*2),.5],n[r*2+1]=[e(o*2),-.5]}),n};function Qi(t){let e=new Float32Array(t*t*2);for(let i=0;i<t;i++)for(let n=0;n<t;n++){let o=i*t*2+n*2;e[o+0]=n,e[o+1]=i}return e}function ho(t,e,i){return!e||e.byteLength!==i.byteLength?(e&&!e.destroyed&&e.destroy(),t.createBuffer({data:i,usage:y.VERTEX|y.COPY_DST})):(e.write(i),e)}function hi(t,e,i,n,o,r){let s=o?o.length/r:0,a=e.length/r;if(s===a&&i&&!i.destroyed&&n&&!n.destroyed){let d=n,c=i;return c.write(e),{source:d,target:c,previous:new Float32Array(e),sourceData:o??new Float32Array(e)}}let l=new Float32Array(e.length),u=Math.min(s,a);for(let d=0;d<u*r;d+=1)l[d]=o?.[d]??e[d]??0;for(let d=u*r;d<e.length;d+=1)l[d]=e[d]??0;return i&&!i.destroyed&&i.destroy(),n&&!n.destroyed&&n.destroy(),{source:t.createBuffer({data:l,usage:y.VERTEX|y.COPY_DST}),target:t.createBuffer({data:e,usage:y.VERTEX|y.COPY_DST}),previous:new Float32Array(e),sourceData:l}}function Y(t,e){return e*(I.getInfo(t).bytesPerPixel??0)}function ue(t,e){return!t||t.length!==2?e:[t[0],t[1]]}function be(t,e){return!t||t.length!==4?e:[t[0],t[1],t[2],t[3]]}var Ut=t=>Number.isInteger(t)?t.toFixed(1):String(t);var Es=class extends Be{constructor(){super(...arguments),this.isLinkIndexBufferStale=!0,this.linkStatusTextureSize=0,this.standardModels={},this.targetModels={},this.models=this.standardModels,this.drawnSizeVersion=-1,this.shouldAnimatePointSizes=!1,this.curveSegments=1,this.transitionProgress=1,this.shouldAnimateLinkColors=!1,this.shouldAnimateLinkWidths=!1,this.shouldAnimatePositions=!1}get hasPendingPickReadback(){var e;return((e=this.pickingReadback)==null?void 0:e.inFlight)??!1}get isPickReadbackPending(){var e;return((e=this.pickingReadback)==null?void 0:e.isPending)??!1}get hasArrowsAtTarget(){return this.models===this.targetModels}initPrograms(){let{device:e,config:i,store:n,data:o}=this;this.updateLinkIndexFbo(),this.isLinkIndexBufferStale=!0,this.curveLineGeometry||this.updateCurveLineGeometry();let r=this.data.linksNumber??0;this.pointABuffer||(this.pointABuffer=e.createBuffer({data:new Float32Array(r*2),usage:y.VERTEX|y.COPY_DST})),this.pointBBuffer||(this.pointBBuffer=e.createBuffer({data:new Float32Array(r*2),usage:y.VERTEX|y.COPY_DST})),r&&!this.arrowBuffer&&this.updateArrow(),this.linkStyleBuffer||(this.linkStyleBuffer=e.createBuffer({data:new Float32Array(r),usage:y.VERTEX|y.COPY_DST})),this.linkIndexBuffer||(this.linkIndexBuffer=e.createBuffer({data:new Float32Array(r),usage:y.VERTEX|y.COPY_DST})),this.drawLineUniformStore||(this.drawLineUniformStore=new Rr$1(e,{drawLineUniforms:{uniformTypes:{transformationMatrix:`mat4x4<f32>`,widthScale:`f32`,linkArrowsSizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,linkVisibilityDistanceRange:`vec2<f32>`,linkVisibilityMinTransparency:`f32`,linkOpacity:`f32`,greyoutOpacity:`f32`,curvedWeight:`f32`,curvedLinkControlPointDistance:`f32`,curvedLinkSegments:`f32`,scaleLinksOnZoom:`f32`,maxPointSize:`f32`,renderMode:`f32`,hoveredLinkIndex:`f32`,hoveredLinkWidthIncrease:`f32`,isLinkHighlightingActive:`f32`,linkStatusTextureSize:`f32`,focusedLinkIndex:`f32`,focusedLinkWidthIncrease:`f32`,transitionProgress:`f32`,animateColors:`f32`,animateWidths:`f32`,animatePositions:`f32`,pointDefaultColor:`vec4<f32>`,linkDefaultColor:`vec4<f32>`,linkDefaultWidth:`f32`,linkColorInterpolateFromEndpoints:`f32`,linkBlending:`f32`,pixelRatio:`f32`,pointSizeScale:`f32`,scalePointsOnZoom:`f32`,pointDefaultSize:`f32`,animatePointSizes:`f32`}},drawLineFragmentUniforms:{uniformTypes:{renderMode:`f32`,linkDashLength:`f32`,linkDashGap:`f32`,linkColorInterpolateFromEndpoints:`f32`,hoveredLinkIndex:`f32`,hoveredLinkColor:`vec4<f32>`,linkBlending:`f32`,pickingAlpha:`f32`,pickingIndexOffset:`f32`}}})),this.fillSampledLinksUniformStore||(this.fillSampledLinksUniformStore=new Rr$1(e,{fillSampledLinksUniforms:{uniformTypes:{transformationMatrix:`mat4x4<f32>`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,curvedWeight:`f32`,curvedLinkControlPointDistance:`f32`,curvedLinkSegments:`f32`},defaultUniforms:{transformationMatrix:n.transformationMatrix4x4,worldOrigin:n.worldOrigin,screenSize:ue(n.screenSize,[0,0]),curvedWeight:i.curvedLinkWeight,curvedLinkControlPointDistance:i.curvedLinkControlPointDistance,curvedLinkSegments:this.curveSegments}}})),this.fillSampledLinksFboCommand||(this.fillSampledLinksFboCommand=new Z(e,{fs:Iy,vs:Ry,modules:[Ls],topology:`point-list`,vertexCount:o.linksNumber??0,attributes:r$1(r$1(r$1({},this.pointABuffer&&{pointA:this.pointABuffer}),this.pointBBuffer&&{pointB:this.pointBBuffer}),this.linkIndexBuffer&&{linkIndices:this.linkIndexBuffer}),bufferLayout:[{name:`pointA`,format:`float32x2`},{name:`pointB`,format:`float32x2`},{name:`linkIndices`,format:`float32`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledLinksUniforms:this.fillSampledLinksUniformStore.getManagedUniformBuffer(`fillSampledLinksUniforms`)},parameters:K})),this.updateSampledLinksGrid(),this.updateLinkStatus()}draw(e,i){var n,o;let{points:r}=this;if(!r||!r.currentPositionTexture||r.currentPositionTexture.destroyed||(r.exitTexture||r.updateExit(),!r.exitTexture||r.exitTexture.destroyed)||((!this.pointABuffer||!this.pointBBuffer)&&this.updatePointsBuffer(),this.targetColorBuffer||this.updateColor(),this.targetWidthBuffer||this.updateWidth(),this.linkStyleBuffer||this.updateStyle(),this.curveLineGeometry||this.updateCurveLineGeometry(),!this.drawLineUniformStore||!this.linkStatusTexture||!this.data.linksNumber))return;let s;i?((n=this.models).picking||(n.picking=this.createDrawCurveCommand(K)),s=this.models.picking):((o=this.models).visible||(o.visible=this.createDrawCurveCommand(this.getLinkBlendParameters(this.config.linkBlending))),this.updateLinkBlending(),s=this.models.visible),this.drawLineUniformStore.setUniforms(this.getDrawUniforms(i?3:0,i?.alpha,i?.linkIndexOffset)),s.setBindings(this.getDrawBindings(r)),s.setInstanceCount(this.data.linksNumber),s.draw(e)}updateLinkIndexFbo(){var e,i,n;let{device:o,store:r}=this;if(!this.store.isLinkHoveringEnabled)return;let s=r.screenSize??[0,0],a=s[0],l=s[1];if(!a||!l)return;let u=((e=this.previousScreenSize)==null?void 0:e[0])!==a||((i=this.previousScreenSize)==null?void 0:i[1])!==l;(!this.linkIndexTexture||u)&&((n=this.pickingReadback)==null||n.cancel(),this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=o.createTexture({width:a,height:l,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.linkIndexTexture.copyImageData({data:new Float32Array(a*l*4).fill(0),bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0}),this.linkIndexFbo=o.createFramebuffer({width:a,height:l,colorAttachments:[this.linkIndexTexture]}),this.previousScreenSize=[a,l],this.isLinkIndexBufferStale=!0)}updateSampledLinksGrid(){let{store:{screenSize:e},config:{linkSamplingDistance:i},device:n}=this,o=i??Math.min(...e)/2;o===0&&(o=Te.linkSamplingDistance);let r=Math.ceil(e[0]/o),s=Math.ceil(e[1]/o);r===0||s===0||(!this.sampledLinksFbo||this.sampledLinksFbo.width!==r||this.sampledLinksFbo.height!==s)&&(this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=n.createFramebuffer({width:r,height:s,colorAttachments:[`rgba32float`]}))}updatePointsBuffer(){var e;let{device:i,data:n,store:o}=this;if((!n.linksNumber||!n.pointsNumber)&&this.releaseStatusState(),n.linksNumber===void 0||n.links===void 0||!o.pointsTextureSize)return;this.isLinkIndexBufferStale=!0,this.discardPendingPick();let r=new Float32Array(n.linksNumber*2),s=new Float32Array(n.linksNumber*2);for(let u=0;u<n.linksNumber;u++){let d=n.links[u*2],c=n.links[u*2+1],h=n.isPointIndex(d)&&n.isPointIndex(c),p=h?d:0,m=h?c:0,S=p%o.pointsTextureSize,C=Math.floor(p/o.pointsTextureSize),P=m%o.pointsTextureSize,R=Math.floor(m/o.pointsTextureSize);r[u*2]=S,r[u*2+1]=C,s[u*2]=P,s[u*2+1]=R}let a=(((e=this.pointABuffer)==null?void 0:e.byteLength)??0)/(Float32Array.BYTES_PER_ELEMENT*2);!this.pointABuffer||a!==n.linksNumber?(this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=i.createBuffer({data:r,usage:y.VERTEX|y.COPY_DST})):this.pointABuffer.write(r),!this.pointBBuffer||a!==n.linksNumber?(this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=i.createBuffer({data:s,usage:y.VERTEX|y.COPY_DST})):this.pointBBuffer.write(s);let l=new Float32Array(n.linksNumber);for(let u=0;u<n.linksNumber;u++)l[u]=u;!this.linkIndexBuffer||a!==n.linksNumber?(this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=i.createBuffer({data:l,usage:y.VERTEX|y.COPY_DST})):this.linkIndexBuffer.write(l),this.setDrawCurveCommandAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.fillSampledLinksFboCommand&&this.fillSampledLinksFboCommand.setAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.updateSampledLinksGrid(),this.config.highlightedLinkIndices!==void 0&&this.updateLinkStatus()}updateColor(){let{data:e}=this,i=e.linksNumber??0;this.isLinkIndexBufferStale=!0;let n=e.linkColors??new Float32Array(i*4).fill(0),{source:o,target:r,previous:s}=hi(this.device,n,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=o,this.targetColorBuffer=r,this.previousColorData=s,this.setDrawCurveCommandAttributes(r$1(r$1({},this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer}),this.targetColorBuffer&&{targetColor:this.targetColorBuffer}))}updateWidth(){let{data:e}=this,i=e.linksNumber??0;this.isLinkIndexBufferStale=!0;let n=e.linkWidths??new Float32Array(i).fill(0),{source:o,target:r,previous:s,sourceData:a}=hi(this.device,n,this.sourceWidthBuffer,this.targetWidthBuffer,this.previousWidthData,1);this.sourceWidthBuffer=o,this.targetWidthBuffer=r,this.previousWidthData=s,this.sourceWidthData=a,this.setDrawCurveCommandAttributes(r$1(r$1({},this.sourceWidthBuffer&&{sourceWidth:this.sourceWidthBuffer}),this.targetWidthBuffer&&{targetWidth:this.targetWidthBuffer}))}updateArrow(){var e;let{data:i,config:n}=this,o=i.linksNumber??0;if(!o&&!this.arrowBuffer)return;let r=i.linkArrowOverrides,s=new Float32Array(o),a=!1;if(!r&&!i.linkArrowPositions)a=o>0&&n.linkDefaultArrows&&n.linkDefaultArrowPosition===`target`,n.linkDefaultArrows&&s.fill(a?2:1);else if(r||n.linkDefaultArrows)for(let u=0;u<o;u++){if(r&&!r[u])continue;let d=i.getResolvedLinkArrowPosition(u)===Nc.Target;s[u]=d?2:1,d&&(a=!0)}this.isLinkIndexBufferStale=!0,this.discardPendingPick(),this.hasArrowsAtTarget&&!a&&((e=this.points)==null||e.releaseDrawnSizeTexture()),this.models=a?this.targetModels:this.standardModels;let l=ho(this.device,this.arrowBuffer,s);l!==this.arrowBuffer&&(this.arrowBuffer=l,this.setDrawCurveCommandAttributes({arrow:l}))}updateStyle(){let{device:e,data:i}=this;i.linksNumber===void 0||i.linkStyles===void 0||(this.linkStyleBuffer=ho(e,this.linkStyleBuffer,i.linkStyles),this.setDrawCurveCommandAttributes({linkStyle:this.linkStyleBuffer}))}releaseStatusState(){this.linkStatusState=void 0}updateLinkStatus(){var e;let{device:i,config:n,data:o}=this,r=o.linksNumber??0;if(this.isLinkIndexBufferStale=!0,!r||!o.pointsNumber){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder();return}let{highlightedLinkIndices:s}=n;if(s===void 0){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder(),this.linkStatusTextureSize=0;return}let a=Math.ceil(Math.sqrt(r));this.linkStatusTextureSize=a;let l=a*a*4;((e=this.linkStatusState)==null?void 0:e.length)!==l&&(this.linkStatusState=new Float32Array(l));let u=this.linkStatusState;for(let c=0;c<r;c++)u[c*4]=1;for(let c of s)Number.isInteger(c)&&c>=0&&c<r&&(u[c*4]=0);let d={data:u,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0};!this.linkStatusTexture||this.linkStatusTexture.width!==a||this.linkStatusTexture.height!==a?(this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=i.createTexture({width:a,height:a,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.linkStatusTexture.copyImageData(d)):this.linkStatusTexture.copyImageData(d)}updateCurveLineGeometry(){let{curvedLinks:e,curvedLinkSegments:i}=this.config;this.isLinkIndexBufferStale=!0,this.curveSegments=e&&Number.isFinite(i)?Math.max(1,Math.ceil(i)):1,this.curveLineGeometry=My(this.curveSegments);let n=new Float32Array(this.curveLineGeometry.length*2);for(let o=0;o<this.curveLineGeometry.length;o++)n[o*2]=this.curveLineGeometry[o][0],n[o*2+1]=this.curveLineGeometry[o][1];this.curveLineBuffer=ho(this.device,this.curveLineBuffer,n),this.setDrawCurveCommandAttributes({position:this.curveLineBuffer})}updateLinkBlending(){var e,i;let n=this.config.linkBlending;n!==((e=this.models.visible)==null?void 0:e.parameters.blend)&&((i=this.models.visible)==null||i.setParameters(this.getLinkBlendParameters(n)),this.isLinkIndexBufferStale=!0)}getSampledLinkPositionsMap(){let e=/* @__PURE__ */ new Map;if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return e;let i=this.points;if(!(i!=null&&i.currentPositionTexture)||i.currentPositionTexture.destroyed||!i.exitTexture||i.exitTexture.destroyed)return e;if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ue(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.curveSegments}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:i.currentPositionTexture,exitTexture:i.exitTexture});let o=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(o),o.end()}let n=Me(this.device,this.sampledLinksFbo);for(let o=0;o<n.length/4;o++){let r=n[o*4],s=n[o*4+1],a=n[o*4+2],l=n[o*4+3];r!==void 0&&r>=0&&s!==void 0&&a!==void 0&&l!==void 0&&e.set(Math.round(r),[s,a,l])}return e}getSampledLinks(){let e=[],i=[],n=[];if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return{indices:e,positions:i,angles:n};let o=this.points;if(!(o!=null&&o.currentPositionTexture)||o.currentPositionTexture.destroyed)return{indices:e,positions:i,angles:n};if(!o.exitTexture||o.exitTexture.destroyed)return{indices:e,positions:i,angles:n};if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ue(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.curveSegments}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:o.currentPositionTexture,exitTexture:o.exitTexture});let s=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(s),s.end()}let r=Me(this.device,this.sampledLinksFbo);for(let s=0;s<r.length/4;s++){let a=r[s*4],l=r[s*4+1],u=r[s*4+2],d=r[s*4+3];a!==void 0&&a>=0&&l!==void 0&&u!==void 0&&d!==void 0&&(e.push(Math.round(a)),i.push(l,u),n.push(d))}return{indices:e,positions:i,angles:n}}updateLinkIndexBuffer(){var e;if(this.points&&this.getPointSizesTexture(this.points),!this.isLinkIndexBufferStale)return;this.updateLinkIndexFbo();let{points:i}=this;if(!i||!i.currentPositionTexture||i.currentPositionTexture.destroyed||(i.exitTexture||i.updateExit(),!i.exitTexture||i.exitTexture.destroyed)||!this.data.linksNumber||!this.store.isLinkHoveringEnabled||!this.linkIndexFbo||!this.drawLineUniformStore||!this.linkStatusTexture||!this.linkIndexTexture||this.linkIndexTexture.destroyed)return;(e=this.models).index||(e.index=this.createDrawCurveCommand(this.getLinkBlendParameters(!1))),this.drawLineUniformStore.setUniforms(this.getDrawUniforms(1)),this.models.index.setBindings(this.getDrawBindings(i)),this.models.index.setInstanceCount(this.data.linksNumber);let n=this.device.beginRenderPass({framebuffer:this.linkIndexFbo,clearColor:[0,0,0,0]});this.models.index.draw(n),n.end(),this.isLinkIndexBufferStale=!1}pickLinkSync(){this.updateLinkIndexBuffer();let e=this.getCursorPickingPixel();if(!e||!this.linkIndexFbo||this.linkIndexFbo.destroyed)return;return Pc(Me(this.device,this.linkIndexFbo,e.x,e.y,1,1))}requestPickLink(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updateLinkIndexBuffer(),!this.linkIndexFbo||this.linkIndexFbo.destroyed)return!0;let i=this.device.gl,n=this.linkIndexFbo.handle;if(!i||!n)return!0;this.pickingReadback||(this.pickingReadback=new bt(i,4));let o=this.getCursorPickingPixel();return o?this.pickingReadback.issue(n,o.x,o.y,1,1):!0}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel()}takePickLinkResult(){if(!this.pickingReadback)return;let e=this.pickingReadback.poll();if(e)return Pc(e)??null}getAnimatedWidth(e,i){var n;let o=this.data.getResolvedLinkWidth(e),r=(n=this.sourceWidthData)==null?void 0:n[e],s=r===void 0||Number.isNaN(r)?this.config.linkDefaultWidth:r;return r===void 0?o:s+(o-s)*i}setTransitionProgress(e,i=!1,n=!1,o=!1,r=!1){let s=r&&this.hasArrowsAtTarget;e!==this.transitionProgress&&(i||n||o||s)&&(this.isLinkIndexBufferStale=!0),this.shouldAnimatePointSizes=r,this.transitionProgress=e,this.shouldAnimateLinkColors=i,this.shouldAnimateLinkWidths=n,this.shouldAnimatePositions=o}destroy(){var e,i,n,o,r,s,a;for(let l of[this.standardModels,this.targetModels])(e=l.visible)==null||e.destroy(),(i=l.index)==null||i.destroy(),(n=l.picking)==null||n.destroy(),l.visible=void 0,l.index=void 0,l.picking=void 0;(o=this.fillSampledLinksFboCommand)==null||o.destroy(),this.fillSampledLinksFboCommand=void 0,(r=this.pickingReadback)==null||r.destroy(),this.pickingReadback=void 0,this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexFbo=void 0,this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=void 0,this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=void 0,this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=void 0,this.linkStatusState=void 0,this.linkStatusTextureSize=0,(s=this.drawLineUniformStore)==null||s.destroy(),this.drawLineUniformStore=void 0,(a=this.fillSampledLinksUniformStore)==null||a.destroy(),this.fillSampledLinksUniformStore=void 0,this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=void 0,this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.sourceWidthBuffer&&!this.sourceWidthBuffer.destroyed&&this.sourceWidthBuffer.destroy(),this.sourceWidthBuffer=void 0,this.targetWidthBuffer&&!this.targetWidthBuffer.destroyed&&this.targetWidthBuffer.destroy(),this.targetWidthBuffer=void 0,this.previousWidthData=void 0,this.sourceWidthData=void 0,this.arrowBuffer&&!this.arrowBuffer.destroyed&&this.arrowBuffer.destroy(),this.arrowBuffer=void 0,this.linkStyleBuffer&&!this.linkStyleBuffer.destroyed&&this.linkStyleBuffer.destroy(),this.linkStyleBuffer=void 0,this.curveLineBuffer&&!this.curveLineBuffer.destroyed&&this.curveLineBuffer.destroy(),this.curveLineBuffer=void 0,this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=void 0}getCursorPickingPixel(){if(!this.linkIndexFbo||this.linkIndexFbo.destroyed)return;let[e,i]=this.store.screenSize;if(!e||!i)return;let n=Math.floor(this.store.screenMousePosition[0]*(this.linkIndexFbo.width/e)),o=Math.floor(this.store.screenMousePosition[1]*(this.linkIndexFbo.height/i));return{x:Math.min(Math.max(n,0),this.linkIndexFbo.width-1),y:Math.min(Math.max(o,0),this.linkIndexFbo.height-1)}}createDrawCurveCommand(e){var i;if(!this.drawLineUniformStore)throw new Error(`Draw line uniforms must be initialized before creating link draw commands`);return new Z(this.device,{vs:_y,fs:Ay,modules:[Ls,Gc,...this.hasArrowsAtTarget?[di,Fs,Ty]:[]],topology:`triangle-strip`,vertexCount:((i=this.curveLineGeometry)==null?void 0:i.length)??0,attributes:this.getDrawCurveCommandAttributes(),bufferLayout:[{name:`position`,format:`float32x2`},{name:`pointA`,format:`float32x2`,stepMode:`instance`},{name:`pointB`,format:`float32x2`,stepMode:`instance`},{name:`sourceColor`,format:`float32x4`,stepMode:`instance`},{name:`targetColor`,format:`float32x4`,stepMode:`instance`},{name:`sourceWidth`,format:`float32`,stepMode:`instance`},{name:`targetWidth`,format:`float32`,stepMode:`instance`},{name:`arrow`,format:`float32`,stepMode:`instance`},{name:`linkIndices`,format:`float32`,stepMode:`instance`},{name:`linkStyle`,format:`float32`,stepMode:`instance`}],defines:s$1(r$1({USE_UNIFORM_BUFFERS:!0,EXIT_DEFAULT_COLOR_CHANNEL:Ut(Qs)},this.hasArrowsAtTarget&&{TARGET_ARROWS:!0,EXIT_DEFAULT_SIZE:Ut(Ks)}),{EDGE_RAMP_PX:Ut(Oc)}),bindings:{drawLineUniforms:this.drawLineUniformStore.getManagedUniformBuffer(`drawLineUniforms`),drawLineFragmentUniforms:this.drawLineUniformStore.getManagedUniformBuffer(`drawLineFragmentUniforms`)},parameters:e})}getDrawCurveCommandAttributes(){let e={};return this.curveLineBuffer&&(e.position=this.curveLineBuffer),this.pointABuffer&&(e.pointA=this.pointABuffer),this.pointBBuffer&&(e.pointB=this.pointBBuffer),this.sourceColorBuffer&&(e.sourceColor=this.sourceColorBuffer),this.targetColorBuffer&&(e.targetColor=this.targetColorBuffer),this.sourceWidthBuffer&&(e.sourceWidth=this.sourceWidthBuffer),this.targetWidthBuffer&&(e.targetWidth=this.targetWidthBuffer),this.arrowBuffer&&(e.arrow=this.arrowBuffer),this.linkIndexBuffer&&(e.linkIndices=this.linkIndexBuffer),this.linkStyleBuffer&&(e.linkStyle=this.linkStyleBuffer),e}setDrawCurveCommandAttributes(e){var i;for(let n of[this.standardModels,this.targetModels])for(let o of[n.visible,n.index,n.picking])o&&(o.setAttributes(e),e.position&&o.setVertexCount(((i=this.curveLineGeometry)==null?void 0:i.length)??0))}getLinkBlendParameters(e){let i=s$1(r$1({},K),{cullMode:`back`});return e?s$1(r$1({},i),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`}):s$1(r$1({},i),{blend:!1})}ensureLinkStatusPlaceholder(){this.linkStatusTexture&&!this.linkStatusTexture.destroyed||(this.linkStatusTexture=this.device.createTexture({width:1,height:1,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST,data:(/* @__PURE__ */ new Float32Array(4)).fill(0)}),this.linkStatusTextureSize=0)}getDrawUniforms(e,i=1,n=0){let{config:o,store:r}=this,s=o.highlightedLinkIndices!==void 0,a=(e===1?void 0:r.hostHoveredLinkIndex)??r.hoveredLinkIndex??-1;return{drawLineUniforms:{transformationMatrix:r.transformationMatrix4x4,widthScale:o.linkWidthScale,linkArrowsSizeScale:o.linkArrowsSizeScale,worldOrigin:r.worldOrigin,screenSize:ue(r.screenSize,[0,0]),linkVisibilityDistanceRange:ue(o.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:o.linkVisibilityMinTransparency,linkOpacity:o.linkOpacity,greyoutOpacity:o.linkGreyoutOpacity,curvedWeight:o.curvedLinkWeight,curvedLinkControlPointDistance:o.curvedLinkControlPointDistance,curvedLinkSegments:this.curveSegments,scaleLinksOnZoom:o.scaleLinksOnZoom?1:0,maxPointSize:r.maxPointSize,renderMode:e,hoveredLinkIndex:a,hoveredLinkWidthIncrease:o.hoveredLinkWidthIncrease,isLinkHighlightingActive:s?1:0,linkStatusTextureSize:this.linkStatusTextureSize,focusedLinkIndex:o.focusedLinkIndex??-1,focusedLinkWidthIncrease:o.focusedLinkWidthIncrease,transitionProgress:this.transitionProgress,animateColors:this.shouldAnimateLinkColors?1:0,animateWidths:this.shouldAnimateLinkWidths?1:0,animatePositions:this.shouldAnimatePositions?1:0,pointDefaultColor:be(this.data.defaultRgba,[0,0,0,1]),linkDefaultColor:be(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:o.linkDefaultWidth,linkColorInterpolateFromEndpoints:o.linkColorInterpolateFromEndpoints?1:0,linkBlending:o.linkBlending?1:0,pixelRatio:o.pixelRatio,pointSizeScale:o.pointSizeScale,scalePointsOnZoom:o.scalePointsOnZoom?1:0,pointDefaultSize:o.pointDefaultSize,animatePointSizes:this.shouldAnimatePointSizes?1:0},drawLineFragmentUniforms:{renderMode:e,pickingAlpha:i,pickingIndexOffset:n,linkDashLength:o.linkDashLength,linkDashGap:o.linkDashGap,linkColorInterpolateFromEndpoints:o.linkColorInterpolateFromEndpoints?1:0,hoveredLinkIndex:a,hoveredLinkColor:be(r.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:o.linkBlending?1:0}}}getPointSizesTexture(e){if(!this.hasArrowsAtTarget)return;let i=e.getDrawnSizeTexture();return e.drawnSizeVersion!==this.drawnSizeVersion&&(this.drawnSizeVersion=e.drawnSizeVersion,this.isLinkIndexBufferStale=!0),i}getDrawBindings(e){return s$1(r$1({},this.hasArrowsAtTarget&&{pointSizesTexture:this.getPointSizesTexture(e)??e.currentPositionTexture}),{positionsTexture:e.currentPositionTexture,linkStatus:this.linkStatusTexture,exitTexture:e.exitTexture,pointColorsTexture:e.pointColorsTexture??e.currentPositionTexture})}};var Ms=class{constructor(e,i){this.eventTransform=gt,this.behavior=cu().scaleExtent([1e-6,1/0]).filter(n=>!this.config.enableZoom&&(n.type===`wheel`||n.type===`dblclick`||n.type===`touchend`||`touches`in n&&n.touches.length>1)?!1:(!n.ctrlKey||n.type===`wheel`)&&(n.button??0)===0).on(`start`,n=>{var o,r;this.isRunning=!0;let s=!!n.sourceEvent;s&&(this.shouldEnableSimulationDuringZoomOverride=void 0),(r=(o=this.config).onZoomStart)==null||r.call(o,n,s)}).on(`zoom`,n=>{var o,r;this.applyEventTransform(n.transform);let s=!!n.sourceEvent;(r=(o=this.config).onZoom)==null||r.call(o,n,s)}).on(`end`,n=>{var o,r;this.isRunning=!1;let s=!!n.sourceEvent;(r=(o=this.config).onZoomEnd)==null||r.call(o,n,s)}),this.isRunning=!1,this.shouldEnableSimulationDuringZoomOverride=void 0,this.store=e,this.config=i}applyEventTransform(e){this.eventTransform=e;let{eventTransform:{x:i,y:n,k:o},store:{transform:r,screenSize:s}}=this,a=s[0],l=s[1];!a||!l||(it.projection(r,a,l),it.translate(r,r,[i,n]),it.scale(r,r,[o,o]),it.translate(r,r,[a/2,l/2]),it.scale(r,r,[a/2,l/2]),it.scale(r,r,[1,-1]))}getTransform(e,i,n=.1){if(e.length===0)return this.eventTransform;let{store:{screenSize:o}}=this,r=o[0],s=o[1],a=1/0,l=-1/0,u=1/0,d=-1/0;for(let v=0;v<e.length;v+=2){let y=e[v],w=e[v+1];!Number.isFinite(y)||!Number.isFinite(w)||(y<a&&(a=y),y>l&&(l=y),w<u&&(u=w),w>d&&(d=w))}if(!Number.isFinite(a)||!Number.isFinite(u))return this.eventTransform;let c=[this.store.scaleX(a),this.store.scaleX(l)],h=[this.store.scaleY(u),this.store.scaleY(d)];c[0]===c[1]&&(c[0]-=.5,c[1]+=.5),h[0]===h[1]&&(h[0]+=.5,h[1]-=.5);let p=r*(1-n*2)/(c[1]-c[0]),m=s*(1-n*2)/(h[0]-h[1]),S=my(i??Math.min(p,m),...this.behavior.scaleExtent()),C=(c[1]+c[0])/2,P=(h[1]+h[0])/2,R=r/2-C*S,T=s/2-P*S;return gt.translate(R,T).scale(S)}getDistanceToPoint(e){let{x:i,y:n,k:o}=this.eventTransform,r=this.getTransform(e,o),s=i-r.x,a=n-r.y;return Math.sqrt(s*s+a*a)}getMiddlePointTransform(e){if(!Number.isFinite(e[0])||!Number.isFinite(e[1]))return this.eventTransform;let{store:{screenSize:i},eventTransform:{x:n,y:o,k:r}}=this,s=i[0],a=i[1],l=(s/2-n)/r,u=(a/2-o)/r,d=this.store.scaleX(e[0]),c=this.store.scaleY(e[1]),h=(l+d)/2,p=(u+c)/2,m=1,S=s/2-h*m,C=a/2-p*m;return gt.translate(S,C).scale(m)}convertScreenToSpacePosition(e){let{eventTransform:{x:i,y:n,k:o},store:{screenSize:r,worldOrigin:s}}=this,a=r[0],l=r[1],u=(e[0]-i)/o,d=(e[1]-n)/o,c=s[0]-a/2,h=s[1]+l/2;return[c+u,h-d]}convertSpaceToScreenPosition(e){return[this.eventTransform.applyX(this.store.scaleX(e[0])),this.eventTransform.applyY(this.store.scaleY(e[1]))]}convertSpaceToScreenRadius(e){let{config:{scalePointsOnZoom:i,pixelRatio:n},store:{maxPointSize:o},eventTransform:{k:r}}=this,s=e*2;return i?s*=r:s*=Math.min(5,Math.max(1,r*.01)),s<=0?0:Math.min(Math.max(s,1/n),o)/2}};var Ns=class{constructor(e,i,n){this.isActive=!1,this.behavior=uu().subject(o=>{if(!(this.transition.isActiveFor(ie.Positions)||this.transition.isActiveFor(ie.PointSizes)))return this.store.hoveredPoint&&!this.store.isSpaceKeyPressed?{x:o.x,y:o.y}:void 0}).on(`start`,o=>{var r,s;this.store.hoveredPoint&&(this.store.draggingPointIndex=this.store.hoveredPoint.index,this.isActive=!0,(s=(r=this.config).onDragStart)==null||s.call(r,o))}).on(`drag`,o=>{var r,s;(s=(r=this.config).onDrag)==null||s.call(r,o)}).on(`end`,o=>{var r,s;this.isActive=!1,this.store.draggingPointIndex=void 0,(s=(r=this.config).onDragEnd)==null||s.call(r,o)}),this.store=e,this.config=i,this.transition=n}};var Ny=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
// Per point: (targetX, targetY, strength, hasTarget). \`hasTarget\` is 0 for a point
// without an attractor, so the pass writes zero velocity for it.
uniform highp sampler2D attractorTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAttractorUniforms {
  float alpha;
  float attractorCoefficient;
} forceAttractor;

#define alpha forceAttractor.alpha
#define attractorCoefficient forceAttractor.attractorCoefficient
#else
uniform float alpha;
uniform float attractorCoefficient;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 attractor = texelFetch(attractorTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // no attractor, so no force
  if (attractor.a > 0.5) {
    vec2 distVector = attractor.xy - pointPosition.xy;
    float dist = length(distVector);
    // A point sitting on its target has no direction to normalize; the same test is
    // false for a NaN position, which the integrator leaves untouched anyway.
    if (dist > 0.0) {
      float addV = alpha * dist * attractorCoefficient * attractor.b;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}
`;var ve=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord; // Vertex coordinates in normalized device coordinates

void main() {
    gl_Position = vec4(vertexCoord, 0, 1);
}
`;var Bs=class extends Be{constructor(){super(...arguments),this.hasTargets=!1}get isActive(){return this.data.pointAttractors!==void 0&&this.hasTargets}create(){let{device:e,store:i,data:n}=this,{pointsTextureSize:o}=i,{pointsNumber:r,pointAttractors:s,pointAttractorStrength:a}=n;if(this.hasTargets=!1,r===void 0||!o||s===void 0)return;let l=new Float32Array(o*o*4);for(let d=0;d<r;++d){let c=s[d*2],h=s[d*2+1];if(c===void 0||h===void 0||!Number.isFinite(c)||!Number.isFinite(h))continue;let p=a?.[d];l[d*4+0]=c,l[d*4+1]=h,l[d*4+2]=p!==void 0&&Number.isFinite(p)?p:1,l[d*4+3]=1,this.hasTargets=!0}let u=this.previousPointsTextureSize!==o;(!this.attractorTexture||this.attractorTexture.destroyed||u)&&(this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=e.createTexture({width:o,height:o,format:`rgba32float`,usage:N.SAMPLE|N.COPY_DST})),this.attractorTexture.copyImageData({data:l,bytesPerRow:Y(`rgba32float`,o),mipLevel:0,x:0,y:0}),this.previousPointsTextureSize=o}initPrograms(){let{device:e,points:i,store:n}=this;!i||!n.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new Rr$1(e,{forceAttractorUniforms:{uniformTypes:{alpha:`f32`,attractorCoefficient:`f32`}}})),this.runCommand||(this.runCommand=new Z(e,{fs:Ny,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAttractorUniforms:this.uniformStore.getManagedUniformBuffer(`forceAttractorUniforms`)},parameters:K})))}run(){let{device:e,points:i,store:n}=this;if(!i||!this.isActive||!this.runCommand||!this.uniformStore||!this.attractorTexture||this.attractorTexture.destroyed||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceAttractorUniforms:{alpha:n.alpha,attractorCoefficient:this.config.simulationAttractor}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture,attractorTexture:this.attractorTexture});let o=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(o),o.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=void 0,this.previousPointsTextureSize=void 0,this.hasTargets=!1,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}};var By=`#version 300 es
precision highp float;

in vec4 rgba;
out vec4 fragColor;

void main() {
  fragColor = rgba;
}`;var Oy=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to the centroid \u2014 a NaN position would
  // poison the sum and break the force for every point. (exit.G = current absence)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`;var Uy=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCenterUniforms {
  float centerForce;
  float alpha;
} forceCenter;

#define centerForce forceCenter.centerForce
#define alpha forceCenter.alpha
#else
uniform float centerForce;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 centermassValues = texelFetch(centermassTexture, ivec2(0), 0);
  vec2 centermassPosition = centermassValues.xy / centermassValues.b;
  vec2 distVector = centermassPosition - pointPosition.xy;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float addV = alpha * centerForce * dist * 0.01;
    velocity.rg += addV * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`;var Os=class extends Be{create(){var e;let{device:i,store:n}=this,{pointsTextureSize:o}=n;if(o){if(this.centermassTexture||(this.centermassTexture=i.createTexture({width:1,height:1,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST})),this.centermassTexture.copyImageData({data:(/* @__PURE__ */ new Float32Array(4)).fill(0),bytesPerRow:Y(`rgba32float`,1),mipLevel:0,x:0,y:0}),this.centermassFbo||(this.centermassFbo=i.createFramebuffer({width:1,height:1,colorAttachments:[this.centermassTexture]})),!this.pointIndices||this.previousPointsTextureSize!==n.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let r=Qi(n.pointsTextureSize);this.pointIndices=i.createBuffer({data:r,usage:y.VERTEX|y.COPY_DST}),(e=this.calculateCentermassCommand)==null||e.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=o}}initPrograms(){let{device:e,store:i,points:n}=this;!n||!i.pointsTextureSize||!this.centermassFbo||this.centermassFbo.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||(this.forceVertexCoordBuffer||(this.forceVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.forceUniformStore||(this.forceUniformStore=new Rr$1(e,{forceCenterUniforms:{uniformTypes:{centerForce:`f32`,alpha:`f32`}}})),this.calculateCentermassCommand||(this.calculateCentermassCommand=new Z(e,{fs:By,vs:Oy,topology:`point-list`,attributes:r$1({},this.pointIndices&&{pointIndices:this.pointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`})})),this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.runCommand||(this.runCommand=new Z(e,{fs:Uy,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCenterUniforms:this.forceUniformStore.getManagedUniformBuffer(`forceCenterUniforms`)},parameters:K})))}run(){let{device:e,store:i,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.runCommand||!this.forceUniformStore||!this.centermassFbo||!this.centermassTexture||!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!n.exitTexture||n.exitTexture.destroyed||i.pointsTextureSize!==this.previousPointsTextureSize||!this.pointIndices)return;let o=e.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});this.calculateCentermassCommand.setBindings({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture}),this.calculateCentermassCommand.draw(o),o.end(),this.forceUniformStore.setUniforms({forceCenterUniforms:{centerForce:this.config.simulationCenter,alpha:i.alpha}}),this.runCommand.setBindings({positionsTexture:n.previousPositionTexture,centermassTexture:this.centermassTexture});let r=e.beginRenderPass({framebuffer:n.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,i,n;(e=this.calculateCentermassCommand)==null||e.destroy(),this.calculateCentermassCommand=void 0,(i=this.runCommand)==null||i.destroy(),this.runCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(n=this.forceUniformStore)==null||n.destroy(),this.forceUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0,this.previousPointsTextureSize=void 0}};var Gy=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014
// point indices go far higher.
precision highp int;

// Exact pairwise collision for small graphs: one fragment per point, looping
// over every other point. Used at or below ALL_PAIRS_MAX_POINTS (index.ts);
// above it, force-collision-slots.frag tests real per-cell neighbours instead.
//
// Both replaced a grid that reacted to each cell's *average* occupant. In a
// dense pile that stalled: a point got no push unless it overlapped an
// average, so two points could sit inside each other while every cell mean was
// out of range, and near-coincident points saw the same field and never parted.
// Here every overlapping pair is resolved directly, d3-force style: the pair
// is projected to contact along the line between the centers, and the
// correction is split by r\xB2 so the smaller disc yields to the bigger one.
//
// The output is a position correction, not a force: by default it is not
// scaled by alpha (collision is a constraint that must hold while the layout
// cools; \`collisionCooling\` opts into alpha^cooling), the integrator applies it
// with friction 1, and its magnitude is capped at one own radius per pass so a
// deep pile unwinds over a few passes instead of flinging apart.
// \`collisionStrength\` is the relaxation factor (1 = full projection per pass).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float maxRadius; // the largest effective radius in the graph: the pair-reject bound
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
} forceCollisionAllPairs;

#define pointsTextureSize forceCollisionAllPairs.pointsTextureSize
#define pointsNumber forceCollisionAllPairs.pointsNumber
#define collisionStrength forceCollisionAllPairs.collisionStrength
#define collisionRadius forceCollisionAllPairs.collisionRadius
#define collisionPadding forceCollisionAllPairs.collisionPadding
#define maxRadius forceCollisionAllPairs.maxRadius
#define alpha forceCollisionAllPairs.alpha
#define collisionCooling forceCollisionAllPairs.collisionCooling
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float maxRadius;
uniform float alpha;
uniform float collisionCooling;
#endif

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the grid path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // No pair can touch beyond selfRadius + maxRadius: reject on the position
  // alone before paying for the size and exit fetches.
  float rejectDistance = selfRadius + maxRadius;
  float rejectDistance2 = rejectDistance * rejectDistance;

  vec2 correction = vec2(0.0);
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    float dist2 = dot(distVector, distVector);
    // Written as \`!(dist2 < bound)\` so a NaN position is rejected too \u2014 a NaN
    // fails every comparison, and \`>=\` would let it through.
    if (!(dist2 < rejectDistance2)) continue;
    // Absent points are skipped through exit.G, never by their position: a point
    // removed with an animated setPointPositions keeps its last finite position
    // on the GPU after the fade. Same test as the slot peel and the many-body pass.
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    float otherRadius = effectiveRadius(texelFetch(sizeTexture, texel, 0).r);
    float contact = selfRadius + otherRadius;
    if (dist2 >= contact * contact) continue;

    float dist = sqrt(dist2);
    vec2 direction;
    if (dist > 1e-4) {
      direction = distVector / dist;
    } else {
      // Coincident points have no separation direction. Push along a
      // per-point golden-angle direction: consecutive indices fan out in
      // well-separated directions, so a stack disperses deterministically.
      float angle = float(selfIndex) * 2.399963229728653;
      direction = vec2(cos(angle), sin(angle));
      dist = 0.0;
    }

    // Project the pair to contact; the bigger disc yields less (d3's r\xB2 split).
    float otherRadius2 = otherRadius * otherRadius;
    float overlap = contact - dist;
    correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`;var Wy=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014
// point indices go far higher.
precision highp int;

// Pairwise collision for large graphs, against depth-peeled per-cell slots.
// Used above ALL_PAIRS_MAX_POINTS (index.ts); below it the all-pairs pass tests
// every pair instead.
//
// The grid cell spans the contact range (\u2265 2 \xD7 the largest radius), so every
// point this one can touch is in the 3\xD73 block around its cell. Each hash
// bucket's K slots hold a uniform random K-subset of its occupants, re-drawn
// every pass (build-nearfield-slots.vert). A bucket with K or fewer points is
// listed in full; denser buckets supply a fresh sample. Distant cells share
// this slot budget; the world-cell check below rejects aliased candidates.
// The cap below keeps each step bounded. No cell mean is ever used \u2014 a contact test
// against a mean cannot see a pair that overlaps while the mean sits out of
// range, which is how the previous grid path stalled in dense piles.
//
// The pairwise response is the all-pairs shader's and must stay identical to
// it: project the pair to contact along the line of centers, split by r\xB2 so
// the smaller disc yields, scale by \`collisionStrength\`, cap at one own radius
// per pass. Like it, this is a position correction and not a force: no alpha
// unless \`collisionCooling\` opts in, integrated with friction 1.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;
// One layer per peeling pass, [point index, hash] per cell. Float data \u2014
// highp, the default sampler precision is lowp.
uniform highp sampler2DArray slotsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionSlotsUniforms {
  float pointsTextureSize;
  float gridSize;
  float slotCount;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
} forceCollisionSlots;

#define pointsTextureSize forceCollisionSlots.pointsTextureSize
#define gridSize forceCollisionSlots.gridSize
#define slotCount forceCollisionSlots.slotCount
#define collisionStrength forceCollisionSlots.collisionStrength
#define collisionRadius forceCollisionSlots.collisionRadius
#define collisionPadding forceCollisionSlots.collisionPadding
#define alpha forceCollisionSlots.alpha
#define collisionCooling forceCollisionSlots.collisionCooling
#define cellsPerUnit forceCollisionSlots.cellsPerUnit
#define rotationSeed forceCollisionSlots.rotationSeed
#define collisionOrigin forceCollisionSlots.collisionOrigin
#else
uniform float pointsTextureSize;
uniform float gridSize;
uniform float slotCount;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float alpha;
uniform float collisionCooling;
uniform float cellsPerUnit;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#endif

// @collision-grid

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the all-pairs path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // Must match the cell formula of the peel pass exactly.
  int cells = int(gridSize);
  highp ivec2 pointCell = collisionCell(position, collisionOrigin, cellsPerUnit);

  vec2 correction = vec2(0.0);
  int slots = int(slotCount);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      highp ivec2 cell = pointCell + ivec2(i, j);
      ivec2 slotCell = collisionTexel(cell, rotationSeed, cells);

      // An exhausted cell peels empty slots (index -1) for the remaining
      // layers; empty layers can't be followed by occupied ones within a cell.
      for (int s = 0; s < slots; s += 1) {
        float slotIndex = texelFetch(slotsTexture, ivec3(slotCell, s), 0).r;
        if (slotIndex < 0.0) break;
        // Exact \`==\` on a float-stored index holds for whole numbers below 2^24
        // \u2014 every realistic graph (a points texture bigger than 4096\xB2).
        int other = int(slotIndex);
        if (other == selfIndex) continue;

        ivec2 otherTexel = ivec2(other % size, other / size);
        vec2 otherPosition = texelFetch(positionsTexture, otherTexel, 0).rg;
        // Hash aliases share the slot budget, but never create a phantom contact
        // or count one neighbour twice when two scanned cells share a texel.
        if (any(notEqual(collisionCell(otherPosition, collisionOrigin, cellsPerUnit), cell))) continue;
        vec2 distVector = position - otherPosition;
        float dist2 = dot(distVector, distVector);

        float otherRadius = effectiveRadius(texelFetch(sizeTexture, otherTexel, 0).r);
        float contact = selfRadius + otherRadius;
        if (dist2 >= contact * contact) continue;

        float dist = sqrt(dist2);
        vec2 direction;
        if (dist > 1e-4) {
          direction = distVector / dist;
        } else {
          // Coincident points have no separation direction. Push along a
          // per-point golden-angle direction: consecutive indices fan out in
          // well-separated directions, so a stack disperses deterministically.
          float angle = float(selfIndex) * 2.399963229728653;
          direction = vec2(cos(angle), sin(angle));
          dist = 0.0;
        }

        // Project the pair to contact; the bigger disc yields less (d3's r\xB2 split).
        float otherRadius2 = otherRadius * otherRadius;
        float overlap = contact - dist;
        correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
      }
    }
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`;var Wc=`#version 300 es
precision highp float;

// One depth-peeling pass of a per-cell point-slot build. Shared by the
// many-body near field and the collision force (ForceCollision/index.ts),
// which bind their own grid size, splice in their own cell formula, and hand
// the previous pass over in their own kind of target (COLLISION_SLOTS).
//
// A grid's near field needs actual point-to-point interactions (cell centroids
// alone exert a purely radial force that flattens dense hubs into disks and
// spikes, and a contact test against a centroid cannot see a pair that overlaps
// while the cell mean sits out of range). Each peeling pass selects, per cell,
// the not-yet-peeled point with the smallest per-tick random hash: the depth
// test keeps the smallest \`hashValue\` among eligible points, and eligibility
// excludes points already captured by the previous slot (hash <= previous
// slot's hash). Running K passes yields a uniform random K-subset per cell,
// re-randomized every tick via \`randomSeed\`; force-nearfield.frag turns it into
// an unbiased estimate of the cell's exact all-pairs repulsion (Monte-Carlo
// P3M), and force-collision-slots.frag resolves contacts against it directly.

uniform highp sampler2D positionsTexture;
#ifdef COLLISION_SLOTS
// The collision force peels into a pair of 2D targets and copies each pass into
// its layer of the array it reads (ForceCollision/index.ts): pass k\u22121's target.
uniform highp sampler2D previousSlot;
#else
// The slot array holding pass k\u22121 (the other one of the two, see NearFieldSlots
// in index.ts); previousLayer is its layer. Float data \u2014 highp.
uniform highp sampler2DArray previousSlot;
#endif
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform buildNearFieldSlotsUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float hasPreviousSlot;
  float randomSeed;
#ifdef COLLISION_SLOTS
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
#else
  float previousLayer;
#endif
} buildNearFieldSlots;

#define pointsTextureSize buildNearFieldSlots.pointsTextureSize
#define levelGridSize buildNearFieldSlots.levelGridSize
#define hasPreviousSlot buildNearFieldSlots.hasPreviousSlot
#define randomSeed buildNearFieldSlots.randomSeed
#ifdef COLLISION_SLOTS
#define collisionScale buildNearFieldSlots.cellsPerUnit
#define rotationSeed buildNearFieldSlots.rotationSeed
#define collisionOrigin buildNearFieldSlots.collisionOrigin
#else
#define previousLayer buildNearFieldSlots.previousLayer
#endif
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float hasPreviousSlot;
uniform float randomSeed;
#ifdef COLLISION_SLOTS
uniform float collisionScale;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#else
uniform float previousLayer;
#endif
#endif

#ifdef COLLISION_SLOTS
// @collision-grid
#else
// @grid-cell
#endif

in vec2 pointIndices;

out vec2 slotData; // [point index, hash]

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not be captured as neighbors \u2014 a NaN position bins to an
  // undefined cell and its distance poisons the force of every point sampling
  // that slot. Same guard as calculate-level.vert. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    slotData = vec2(-1.0, 1.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 1.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  float index = pointIndices.y * pointsTextureSize + pointIndices.x;

  // Per-tick random ordering via an integer hash (lowbias32). A fract(sin(...))
  // hash breaks down here: at large point indices GPU sin() loses precision
  // (differently per vendor), producing correlated or colliding hashes \u2014 and a
  // hash collision makes the peeling test below silently drop a point from the
  // sample. Integer ops are exact everywhere, and both inputs are exact (the
  // index is an integer-valued float; floatBitsToUint reinterprets seed bits).
  uint h = uint(index) ^ floatBitsToUint(randomSeed);
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  // Top 24 bits only, so the value is exactly representable in a float32 and
  // round-trips bit-exactly through the slot texture into the next pass's
  // comparison. Kept strictly inside (0, 1) so the depth range is safe.
  float hashValue = (float(h >> 8u) + 0.5) / 16777216.0;
  hashValue = 0.001 + hashValue * 0.998;

  // The cell formula shared with the aggregation and force shaders (grid-cell.ts).
#ifdef COLLISION_SLOTS
  highp ivec2 worldCell = collisionCell(pointPosition.rg, collisionOrigin, collisionScale);
  ivec2 cell = collisionTexel(worldCell, rotationSeed, int(levelGridSize));
#else
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);
#endif

  if (hasPreviousSlot > 0.5) {
#ifdef COLLISION_SLOTS
    vec2 previous = texelFetch(previousSlot, cell, 0).rg;
#else
    vec2 previous = texelFetch(previousSlot, ivec3(cell, int(previousLayer)), 0).rg;
#endif
    // Eligible only if the previous slot captured a point with a smaller hash.
    // An empty previous slot (index -1) means the cell is exhausted \u2014 otherwise
    // this pass would re-capture already-peeled points and double-count them.
    if (previous.x < 0.0 || hashValue <= previous.y) {
      slotData = vec2(-1.0, 1.0);
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
  }

  slotData = vec2(index, hashValue);
  vec2 ndc = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  // The depth test (less) keeps the eligible point with the smallest hash.
  gl_Position = vec4(ndc, hashValue * 2.0 - 1.0, 1.0);
  gl_PointSize = 1.0;
}
`;var Vc=`#version 300 es
precision highp float;

in vec2 slotData;
out vec4 fragColor;

void main() {
  fragColor = vec4(slotData, 0.0, 0.0);
}
`;var Vy=1024;var ro=[[667,902],[155,118]];var Hy=t=>t*397&Vy-1;var ks=`// @collision-grid`;var Hc=`
// The cell holding a world position, counted from the anchor \u2014 the world
// origin, bound by the host as a uniform and passed in \u2014 unbounded:
// collisionTexel wraps it onto the grid. contactPerUnit is 1 / the cell size,
// the same bits in every program.
highp ivec2 collisionCell(vec2 worldPosition, vec2 anchor, float contactPerUnit) {
  // The only rounded steps: one subtraction, one multiplication, one floor.
  vec2 cell = floor((worldPosition - anchor) * contactPerUnit);
  // Bounded to whole numbers an int holds exactly, so an infinite position
  // lands on a cell instead of an undefined conversion.
  return ivec2(clamp(cell, vec2(-16777216.0), vec2(16777216.0)));
}

// How far one axis of a cell's texel is rotated: by r(k) = a\xB7k\xB2 + b\xB7k (mod the
// grid), k the cell's block along the OTHER axis, counted from the anchor's
// block (whose r is 0). Quadratic, so the centroid of two cells symmetric
// about a third never lands on it. uint arithmetic: it wraps modulo 2^32,
// which keeps the low bits \u2014 all the mask keeps \u2014 exact.
highp int collisionRotation(highp int block, highp uint square, highp uint linear, highp int texelMask) {
  highp uint k = uint(block);
  return int((square * k * k + linear * k) & uint(texelMask));
}

// The texel a cell hashes to this tick: the cell, rotated by its blocks,
// modulo the grid per axis \u2014 in [0, texelsPerAxis - 1] for any cell, negative
// ones included. Inside the anchor's block it is the cell itself. tickSeed is
// this tick's collisionRotationSeed, the same bits in every program.
highp ivec2 collisionTexel(highp ivec2 cell, float tickSeed, highp int texelsPerAxis) {
  highp int texelMask = texelsPerAxis - 1;
  highp ivec2 block = cell >> int(log2(float(texelsPerAxis)) + 0.5);
  highp uint tick = uint(tickSeed);
  highp ivec2 rotation = ivec2(
    collisionRotation(block.y, ${ro[0][0]}u, ${ro[0][1]}u + tick, texelMask),
    collisionRotation(block.x, ${ro[1][0]}u, ${ro[1][1]}u + tick, texelMask));
  return (cell + rotation) & texelMask;
}
`;var $y=new Set(Hc.replace(/\/\/.*$/gm,``).match(/\b[A-Za-z_]\w*\b/g));function Tc(t){if(!t.includes(ks))throw new Error(`Shader is missing the "${ks}" marker for the shared collision-grid code`);for(let e of t.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){let i=e.replace(/^[ \t]*#define[ \t]+/,``);if($y.has(i))throw new Error(`Shader macro "${i}" collides with an identifier of the shared collision-grid code`)}return t.replace(ks,Hc)}var qy=512;var Ki=t=>Math.min(qy,Math.max(8,Math.pow(2,Math.ceil(Math.log2(2*Math.sqrt(t))))));var $c=t=>t<=16384?32:t<=65536?16:8;var Xy=4096;var Yi=2;var Us=class extends Be{constructor(){super(...arguments),this.tick=0,this.slotCount=0,this.peelTargets=[],this.gridSize=0,this.cellSize=0,this.maxRadius=0}get resolvedSizeTexture(){if(!(!this.sizeTexture||this.sizeTexture.destroyed))return this.sizeTexture}get usesAllPairs(){return(this.data.pointsNumber??0)<=Xy}create(){var e;let{device:i,store:n,data:o,config:r}=this;if(!n.pointsTextureSize||o.pointsNumber===void 0)return;let s=r.pointDefaultSize??Te.pointDefaultSize;if(o.pointSizes&&o.pointsNumber!==void 0)for(let d=0;d<o.pointsNumber;d++)s=Math.max(s,o.getResolvedPointSize(d));let a=r.simulationCollisionRadius??0,l=r.simulationCollisionPadding??0;this.maxRadius=(a>0?a:s*.5)+l,this.usesAllPairs?(this.destroySlotTargets(),this.gridSize=0,this.cellSize=0):(this.gridSize=Ki(o.pointsNumber),this.cellSize=Math.max(this.maxRadius*2,8),this.createSlotTargets());let u=new Float32Array(n.pointsTextureSize*n.pointsTextureSize*4);for(let d=0;d<o.pointsNumber;d++)u[d*4]=o.getResolvedPointSize(d);(!this.sizeTexture||this.sizeTexture.destroyed||this.sizeTexture.width!==n.pointsTextureSize||this.sizeTexture.height!==n.pointsTextureSize)&&(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=i.createTexture({width:n.pointsTextureSize,height:n.pointsTextureSize,format:`rgba32float`,usage:N.SAMPLE|N.COPY_DST})),this.sizeTexture.copyImageData({data:u,bytesPerRow:Y(`rgba32float`,n.pointsTextureSize),mipLevel:0,x:0,y:0}),(!this.pointIndices||this.previousPointsTextureSize!==n.pointsTextureSize)&&(this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=i.createBuffer({data:Qi(n.pointsTextureSize),usage:y.VERTEX|y.COPY_DST}),(e=this.peelCommand)==null||e.setAttributes({pointIndices:this.pointIndices})),this.previousPointsTextureSize=n.pointsTextureSize}initPrograms(){let{device:e,store:i,data:n}=this;!n.pointsNumber||!i.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.forceAllPairsUniformStore||(this.forceAllPairsUniformStore=new Rr$1(e,{forceCollisionAllPairsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,collisionStrength:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,maxRadius:`f32`,alpha:`f32`,collisionCooling:`f32`}}})),this.forceAllPairsCommand||(this.forceAllPairsCommand=new Z(e,{fs:Gy,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer(`forceCollisionAllPairsUniforms`)},parameters:K})),this.peelUniformStore||(this.peelUniformStore=new Rr$1(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,hasPreviousSlot:`f32`,randomSeed:`f32`,cellsPerUnit:`f32`,rotationSeed:`f32`,collisionOrigin:`vec2<f32>`}}})),this.peelCommand||(this.peelCommand=new Z(e,{fs:Vc,vs:Tc(Wc),topology:`point-list`,vertexCount:n.pointsNumber,attributes:r$1({},this.pointIndices&&{pointIndices:this.pointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0,COLLISION_SLOTS:!0},bindings:{buildNearFieldSlotsUniforms:this.peelUniformStore.getManagedUniformBuffer(`buildNearFieldSlotsUniforms`)},parameters:s$1(r$1({},K),{blend:!1,depthWriteEnabled:!0,depthCompare:`less`})})),this.forceSlotsUniformStore||(this.forceSlotsUniformStore=new Rr$1(e,{forceCollisionSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,gridSize:`f32`,slotCount:`f32`,collisionStrength:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,alpha:`f32`,collisionCooling:`f32`,cellsPerUnit:`f32`,rotationSeed:`f32`,collisionOrigin:`vec2<f32>`}}})),this.forceSlotsCommand||(this.forceSlotsCommand=new Z(e,{fs:Tc(Wy),vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionSlotsUniforms:this.forceSlotsUniformStore.getManagedUniformBuffer(`forceCollisionSlotsUniforms`)},parameters:K})))}run(){let{store:e,data:i,points:n}=this;n&&i.pointsNumber!==void 0&&(!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.exitTexture||n.exitTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!this.sizeTexture||this.sizeTexture.destroyed||e.pointsTextureSize===this.previousPointsTextureSize&&(this.usesAllPairs?this.drawAllPairs():this.drawSlots()))}destroy(){var e,i,n,o,r,s;(e=this.peelCommand)==null||e.destroy(),this.peelCommand=void 0,(i=this.forceSlotsCommand)==null||i.destroy(),this.forceSlotsCommand=void 0,(n=this.forceAllPairsCommand)==null||n.destroy(),this.forceAllPairsCommand=void 0,this.destroySlotTargets(),this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,(o=this.peelUniformStore)==null||o.destroy(),this.peelUniformStore=void 0,(r=this.forceSlotsUniformStore)==null||r.destroy(),this.forceSlotsUniformStore=void 0,(s=this.forceAllPairsUniformStore)==null||s.destroy(),this.forceAllPairsUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}drawAllPairs(){let{device:e,store:i,data:n,points:o,config:r}=this;if(!o||!o.previousPositionTexture||!o.exitTexture||!o.velocityFbo||!this.sizeTexture||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceCollisionAllPairsUniforms:{pointsTextureSize:i.pointsTextureSize??0,pointsNumber:n.pointsNumber,collisionStrength:r.simulationCollision??0,collisionRadius:r.simulationCollisionRadius??0,collisionPadding:r.simulationCollisionPadding??0,maxRadius:this.maxRadius,alpha:i.alpha,collisionCooling:r.simulationCollisionCooling??0}}),this.forceAllPairsCommand.setBindings({positionsTexture:o.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:o.exitTexture});let s=e.beginRenderPass({framebuffer:o.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(s),s.end()}drawSlots(){let{device:e,store:i,data:n,points:o,config:r}=this;if(!o||!o.previousPositionTexture||!o.exitTexture||!o.velocityFbo||!this.sizeTexture||!this.peelCommand||!this.peelUniformStore||!this.forceSlotsCommand||!this.forceSlotsUniformStore||!this.pointIndices||!n.pointsNumber||this.peelTargets.length!==Yi||!this.slotsArrayTexture||this.slotsArrayTexture.destroyed||!this.gridSize||!this.slotCount)return;let s=1/this.cellSize,a=Hy(this.tick++),l=i.getRandomFloat(0,1);this.peelCommand.setVertexCount(n.pointsNumber);for(let d=0;d<this.slotCount;d+=1){let c=this.peelTargets[d%Yi],h=this.peelTargets[(d+1)%Yi];if(!c||c.fbo.destroyed||!h||h.texture.destroyed)continue;this.peelUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:i.pointsTextureSize??0,levelGridSize:this.gridSize,hasPreviousSlot:d===0?0:1,randomSeed:l,cellsPerUnit:s,rotationSeed:a,collisionOrigin:i.worldOrigin}}),this.peelCommand.setBindings({positionsTexture:o.previousPositionTexture,exitTexture:o.exitTexture,previousSlot:d===0?o.previousPositionTexture:h.texture});let p=e.beginRenderPass({framebuffer:c.fbo,clearColor:[-1,1,0,0],clearDepth:1});this.peelCommand.draw(p),p.end();let m=e.createCommandEncoder();m.copyTextureToTexture({sourceTexture:c.texture,destinationTexture:this.slotsArrayTexture,destinationOrigin:[0,0,d],width:this.gridSize,height:this.gridSize}),e.submit(m.finish())}this.forceSlotsUniformStore.setUniforms({forceCollisionSlotsUniforms:{pointsTextureSize:i.pointsTextureSize??0,gridSize:this.gridSize,slotCount:this.slotCount,collisionStrength:r.simulationCollision??0,collisionRadius:r.simulationCollisionRadius??0,collisionPadding:r.simulationCollisionPadding??0,alpha:i.alpha,collisionCooling:r.simulationCollisionCooling??0,cellsPerUnit:s,rotationSeed:a,collisionOrigin:i.worldOrigin}}),this.forceSlotsCommand.setBindings({positionsTexture:o.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:o.exitTexture,slotsTexture:this.slotsArrayTexture});let u=e.beginRenderPass({framebuffer:o.velocityFbo,clearColor:[0,0,0,0]});this.forceSlotsCommand.draw(u),u.end()}createSlotTargets(){let{device:e}=this,i=$c(this.data.pointsNumber??0),n=this.peelTargets[0];if(!(n&&!n.texture.destroyed&&n.texture.width===this.gridSize&&n.texture.height===this.gridSize&&this.peelTargets.length===Yi&&this.slotsArrayTexture&&!this.slotsArrayTexture.destroyed&&this.slotCount===i)){this.destroySlotTargets(),this.slotCount=i;for(let o=0;o<Yi;o+=1){let r=e.createTexture({width:this.gridSize,height:this.gridSize,format:`rg32float`,usage:N.SAMPLE|N.RENDER|N.COPY_SRC}),s=e.createFramebuffer({width:this.gridSize,height:this.gridSize,colorAttachments:[r],depthStencilAttachment:`depth24plus`});this.peelTargets.push({texture:r,fbo:s})}this.slotsArrayTexture=e.createTexture({dimension:`2d-array`,width:this.gridSize,height:this.gridSize,depth:i,format:`rg32float`,usage:N.SAMPLE|N.COPY_DST})}}destroySlotTargets(){for(let e of this.peelTargets)e.fbo.destroyed||e.fbo.destroy();for(let e of this.peelTargets)e.texture.destroyed||e.texture.destroy();this.peelTargets=[],this.slotsArrayTexture&&!this.slotsArrayTexture.destroyed&&this.slotsArrayTexture.destroy(),this.slotsArrayTexture=void 0,this.slotCount=0}};var jy=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceGravityUniforms {
  float gravity;
  vec2 worldOrigin;
  float alpha;
} forceGravity;

#define gravity forceGravity.gravity
#define worldOrigin forceGravity.worldOrigin
#define alpha forceGravity.alpha
#else
uniform float gravity;
uniform vec2 worldOrigin;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  vec4 velocity = vec4(0.0);

  // A linear spring toward the fixed world origin (the centre of the space)
  vec2 distVector = worldOrigin - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float additionalVelocity = alpha * gravity * dist * 0.1;
    velocity.rg += additionalVelocity * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`;var Gs=class extends Be{initPrograms(){let{device:e,points:i,store:n}=this;!i||!n.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new Rr$1(e,{forceGravityUniforms:{uniformTypes:{gravity:`f32`,worldOrigin:`vec2<f32>`,alpha:`f32`}}})),this.runCommand||(this.runCommand=new Z(e,{fs:jy,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceGravityUniforms:this.uniformStore.getManagedUniformBuffer(`forceGravityUniforms`)},parameters:K})))}run(){let{device:e,points:i,store:n}=this;if(!i||!this.runCommand||!this.uniformStore||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceGravityUniforms:{gravity:this.config.simulationGravity,worldOrigin:n.worldOrigin,alpha:n.alpha}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture});let o=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(o),o.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}};function Yy(t){return`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;
uniform highp sampler2D linkInfoTexture; // Texture storing first link indices and amount
uniform highp sampler2D linkNeighborAndSpringTexture; // Neighbor texel in RG, bias and strength in BA
uniform highp sampler2D linkRandomDistanceTexture;
// Resolved point sizes (r channel), laid out like the positions texture. Only
// read while useCollisionRadii is set; otherwise a placeholder is bound.
uniform highp sampler2D sizeTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLinkUniforms {
  float linkSpring;
  float linkDistance;
  vec2 linkDistRandomVariationRange;
  float linksTextureSize;
  float alpha;
  float collisionRadius;   // > 0: one fixed radius for every point; 0: size / 2
  float collisionPadding;
  float useCollisionRadii; // 1 while collision is on: rest length >= contact distance
} forceLink;

#define linkSpring forceLink.linkSpring
#define linkDistance forceLink.linkDistance
#define linkDistRandomVariationRange forceLink.linkDistRandomVariationRange
#define linksTextureSize forceLink.linksTextureSize
#define alpha forceLink.alpha
#define collisionRadius forceLink.collisionRadius
#define collisionPadding forceLink.collisionPadding
#define useCollisionRadii forceLink.useCollisionRadii
#else
uniform float linkSpring;
uniform float linkDistance;
uniform vec2 linkDistRandomVariationRange;
uniform float linksTextureSize;
uniform float alpha;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float useCollisionRadii;
#endif

out vec4 fragColor;

const float MAX_LINKS = ${t}.0;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // This point's collision radius, for the rest-length floor below.
  float selfRadius = 0.0;
  if (useCollisionRadii > 0.5) {
    float selfSize = texelFetch(sizeTexture, pointTexel, 0).r;
    selfRadius = (collisionRadius > 0.0 ? collisionRadius : selfSize * 0.5) + collisionPadding;
  }

  vec4 linkInfo = texelFetch(linkInfoTexture, pointTexel, 0);
  float iCount = linkInfo.r;
  float jCount = linkInfo.g;
  float linkAmount = linkInfo.b;
  if (linkAmount > 0.0) {
    for (float i = 0.0; i < MAX_LINKS; i += 1.0) {
      if (i < linkAmount) {
        if (iCount >= linksTextureSize) {
          iCount = 0.0;
          jCount += 1.0;
        }
        ivec2 linkTexel = ivec2(iCount, jCount);
        vec4 neighborAndSpring = texelFetch(linkNeighborAndSpringTexture, linkTexel, 0);
        float randomMinDistance = texelFetch(linkRandomDistanceTexture, linkTexel, 0).r;
        float bias = neighborAndSpring.b;
        float strength = neighborAndSpring.a;
        float randomMinLinkDist = randomMinDistance * (linkDistRandomVariationRange.g - linkDistRandomVariationRange.r) + linkDistRandomVariationRange.r;
        randomMinLinkDist *= linkDistance;

        iCount += 1.0;

        ivec2 connectedTexel = ivec2(neighborAndSpring.rg);

        // Skip a link to an absent point \u2014 its position would poison the spring
        // force. (exit.G = current absence)
        vec4 connectedExit = texelFetch(exitTexture, connectedTexel, 0);
        if (connectedExit.g > 0.5) {
          continue;
        }

        // While collision is on, a spring must never ask for less than the
        // contact distance: a rest length inside the two radii pulls the pair
        // into overlap every tick, and the two forces settle wherever they
        // balance \u2014 a guaranteed partial overlap. Lifting the rest length to the
        // contact distance removes the fight instead of relying on collision to
        // win it; collision then only cleans up transients.
        if (useCollisionRadii > 0.5) {
          float otherSize = texelFetch(sizeTexture, connectedTexel, 0).r;
          float otherRadius = (collisionRadius > 0.0 ? collisionRadius : otherSize * 0.5) + collisionPadding;
          randomMinLinkDist = max(randomMinLinkDist, selfRadius + otherRadius);
        }

        vec4 connectedPointPosition = texelFetch(positionsTexture, connectedTexel, 0);
        float x = connectedPointPosition.x - (pointPosition.x + velocity.x);
        float y = connectedPointPosition.y - (pointPosition.y + velocity.y);
        float l = sqrt(x * x + y * y);

        // Apply the link force
        l = max(l, randomMinLinkDist * 0.99);
        l = (l - randomMinLinkDist) / l;
        l *= linkSpring * alpha;
        l *= strength;
        l *= bias;
        x *= l;
        y *= l;
        velocity.x += x;
        velocity.y += y;
      }
    }
  }

  fragColor = vec4(velocity.rg, 0.0, 0.0);
}
  `}var Ws=(t=>(t.OUTGOING=`outgoing`,t.INCOMING=`incoming`,t))(Ws||{});var mo=class extends Be{constructor(){super(...arguments),this.linkFirstIndicesAndAmount=/* @__PURE__ */ new Float32Array,this.maxPointDegree=0}create(e){var i,n,o,r;let{device:s,store:{pointsTextureSize:a,linksTextureSize:l},data:u}=this;if(!a||!l)return;this.linkFirstIndicesAndAmount=new Float32Array(a*a*4);let d=l*l,c=new Float32Array(d*4),h=new Float32Array(d),p=e===`incoming`?u.linksBySource:u.linksByTarget;if(this.maxPointDegree=0,p){let{offsets:C,neighbors:P,linkIndices:R}=p;for(let T=0;T<C.length-1;T++){let v=C[T],y=C[T+1],w=y-v;if(w!==0){this.linkFirstIndicesAndAmount[T*4+0]=v%l,this.linkFirstIndicesAndAmount[T*4+1]=Math.floor(v/l),this.linkFirstIndicesAndAmount[T*4+2]=w;for(let _=v;_<y;_++){let D=P[_],B=R[_],U=_*4;c[U]=D%a,c[U+1]=Math.floor(D/a);let j=((i=u.degree)==null?void 0:i[D])??0,N=((n=u.degree)==null?void 0:n[T])??0,X=j+N,x=X!==0?j/X:.5,z=Math.min(j,N),I=(o=u.linkStrength)==null?void 0:o[B];(I===void 0||!Number.isFinite(I)||I<0)&&(I=1/Math.max(z,1)),c[U+2]=x,c[U+3]=Math.sqrt(I),h[_]=this.store.getRandomFloat(0,1)}this.maxPointDegree=Math.max(this.maxPointDegree,w)}}}let m=!this.linkFirstIndicesAndAmountTexture||this.linkFirstIndicesAndAmountTexture.width!==a||this.linkFirstIndicesAndAmountTexture.height!==a,S=!this.neighborAndSpringTexture||!this.randomDistanceTexture||this.neighborAndSpringTexture.destroyed||this.neighborAndSpringTexture.width!==l||this.neighborAndSpringTexture.height!==l||this.randomDistanceTexture.destroyed;m&&(this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=s.createTexture({width:a,height:a,format:`rgba32float`,usage:N.SAMPLE|N.COPY_DST})),this.linkFirstIndicesAndAmountTexture.copyImageData({data:this.linkFirstIndicesAndAmount,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0}),S&&(this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.neighborAndSpringTexture=s.createTexture({width:l,height:l,format:`rgba32float`,usage:N.SAMPLE|N.COPY_DST}),this.randomDistanceTexture=s.createTexture({width:l,height:l,format:`r32float`,usage:N.SAMPLE|N.COPY_DST})),this.neighborAndSpringTexture.copyImageData({data:c,bytesPerRow:Y(`rgba32float`,l),mipLevel:0,x:0,y:0}),this.randomDistanceTexture.copyImageData({data:h,bytesPerRow:Y(`r32float`,l),mipLevel:0,x:0,y:0}),this.previousMaxPointDegree!==void 0&&this.previousMaxPointDegree!==this.maxPointDegree&&((r=this.runCommand)==null||r.destroy(),this.runCommand=void 0),this.previousMaxPointDegree=this.maxPointDegree,this.previousPointsTextureSize=a,this.previousLinksTextureSize=l}initPrograms(){let{device:e,store:i,points:n}=this;!n||!i.pointsTextureSize||!i.linksTextureSize||!this.linkFirstIndicesAndAmountTexture||!this.neighborAndSpringTexture||!this.randomDistanceTexture||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new Rr$1(e,{forceLinkUniforms:{uniformTypes:{linkSpring:`f32`,linkDistance:`f32`,linkDistRandomVariationRange:`vec2<f32>`,linksTextureSize:`f32`,alpha:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,useCollisionRadii:`f32`}}})),this.runCommand||(this.runCommand=new Z(e,{fs:Yy(this.maxPointDegree),vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLinkUniforms:this.uniformStore.getManagedUniformBuffer(`forceLinkUniforms`)},parameters:K})))}run(e){let{device:i,store:n,points:o,config:r}=this;if(!o||!this.runCommand||!this.uniformStore||!o.previousPositionTexture||o.previousPositionTexture.destroyed||!o.exitTexture||o.exitTexture.destroyed||!this.linkFirstIndicesAndAmountTexture||!this.neighborAndSpringTexture||!this.randomDistanceTexture||!o.velocityFbo||o.velocityFbo.destroyed||n.pointsTextureSize!==this.previousPointsTextureSize||n.linksTextureSize!==this.previousLinksTextureSize)return;let s=(r.simulationCollision??0)>0&&e!==void 0&&!e.destroyed;this.uniformStore.setUniforms({forceLinkUniforms:{linkSpring:r.simulationLinkSpring,linkDistance:r.simulationLinkDistance,linkDistRandomVariationRange:ue(r.simulationLinkDistRandomVariationRange,[0,0]),linksTextureSize:n.linksTextureSize,alpha:n.alpha,collisionRadius:r.simulationCollisionRadius??0,collisionPadding:r.simulationCollisionPadding??0,useCollisionRadii:s?1:0}}),this.runCommand.setBindings({positionsTexture:o.previousPositionTexture,exitTexture:o.exitTexture,linkInfoTexture:this.linkFirstIndicesAndAmountTexture,linkNeighborAndSpringTexture:this.neighborAndSpringTexture,linkRandomDistanceTexture:this.randomDistanceTexture,sizeTexture:s?e:o.previousPositionTexture});let a=i.beginRenderPass({framebuffer:o.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(a),a.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=void 0,this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.neighborAndSpringTexture=void 0,this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.randomDistanceTexture=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}};var Zy=`#version 300 es
precision highp float;

in vec4 vColor;
out vec4 fragColor;

void main() {
  fragColor = vColor;
}`;var Ky=`#version 300 es
precision highp float;

// Aggregates each point into its grid cell. A level is a plain 2D grid of
// \`levelGridSize\` cells per axis over this tick's data bounds, rendered one
// texel per cell; additive blending accumulates [sum(x), sum(y), count, 0] per
// cell via calculate-level.frag.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateLevelsPreciseUniforms {
  float levelGridSize;
} calculateLevelsPrecise;

#define levelGridSize calculateLevelsPrecise.levelGridSize
#else
uniform float levelGridSize;
#endif

// @grid-cell

in vec2 pointIndices;

out vec4 vColor;

void main() {
  vColor = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not enter the grid \u2014 a NaN position bins to a NaN cell and
  // poisons the centermass that drives repulsion for every point. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vColor = vec4(pointPosition.rg, 1.0, 0.0);

  // The shared cell formula (grid-cell.ts): the force shaders must bin every
  // point exactly as the aggregation does, or it falls out of the level
  // decomposition's exactly-once coverage.
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);

  vec2 levelPosition = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  gl_Position = vec4(levelPosition, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`;var Qy=`#version 300 es
precision highp float;

// One grid level of precise many-body repulsion (Barnes-Hut-style approximation).
//
// Levels are 2D grids of increasing resolution (8\xB2, 16\xB2, \u2026) holding
// [sum(x), sum(y), count, 0] per cell. The decomposition tiles space exactly
// once across the level passes: after level L the only un-accumulated region is
// a shell of Chebyshev radius r around the point's cell \u2014 5\xD75 or 3\xD73 on every
// level but the finest by simulationRepulsionQuality, 3\xD73 there (getShellRadius
// in index.ts) \u2014 which the next level
// refines as its aligned (4r+2)\xB2 child block, and which force-nearfield.frag
// finally covers at the finest level. Every level divides this tick's data
// bounds (grid-cell.ts), not the space, shifted by a fresh random offset every
// tick so the boundaries where that split changes never stay on one line
// (ForceManyBody's class doc).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLevelPreciseUniforms {
  float levelGridSize;
  float isFirstLevel;
  float alpha;
  float repulsion;
  float shellRadius;
  float parentShellRadius;
} forceLevelPrecise;

#define levelGridSize forceLevelPrecise.levelGridSize
#define isFirstLevel forceLevelPrecise.isFirstLevel
#define alpha forceLevelPrecise.alpha
#define repulsion forceLevelPrecise.repulsion
#define shellRadius forceLevelPrecise.shellRadius
#define parentShellRadius forceLevelPrecise.parentShellRadius
#else
uniform float levelGridSize;
uniform float isFirstLevel;
uniform float alpha;
uniform float repulsion;
// Chebyshev radius of the shell this level leaves to the next (2 = 5\xD75,
// 1 = 3\xD73), and the radius the coarser level left, which sizes the child block
// refined here (0 on the coarsest level, which has no parent).
uniform float shellRadius;
uniform float parentShellRadius;
#endif

// @grid-cell

out vec4 fragColor;

// Repulsion from one cell's center of mass \u2014 a d3-style clamped
// inverse-distance falloff.
vec2 cellVelocity(ivec2 cell, vec2 position) {
  vec4 centermass = texelFetch(levelTexture, cell, 0);
  // Count-only guard: zero coordinate sums are legitimate, but dividing by a zero
  // count would produce NaN that additive blending propagates into the velocity FBO.
  if (centermass.b <= 0.0) return vec2(0.0);
  vec2 centermassPosition = centermass.rg / centermass.b;
  vec2 distVector = position - centermassPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) return vec2(0.0);
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion * centermass.b / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;

  int gridSize = int(levelGridSize);
  // The aggregation shader's cell formula (grid-cell.ts), shared exactly.
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  // The shell is the cells left to the next level. A centroid is only ever used
  // from outside it, so from at least shellRadius cells away.
  int shell = int(shellRadius);
  if (isFirstLevel > 0.5) {
    // Coarsest level: every cell except the shell, which finer levels refine.
    for (int j = 0; j < gridSize; j += 1) {
      for (int i = 0; i < gridSize; i += 1) {
        ivec2 cell = ivec2(i, j);
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  } else {
    // The coarser level left its (2r+1)\xB2 shell unhandled; those cells refine to
    // the aligned (4r+2)\xB2 child block at this level. Sample it minus this
    // level's own shell (always strictly inside the block).
    int parentShell = int(parentShellRadius);
    int blockSize = 2 * (2 * parentShell + 1);
    ivec2 base = (pointCell / 2) * 2 - 2 * parentShell;
    for (int j = 0; j < blockSize; j += 1) {
      for (int i = 0; i < blockSize; i += 1) {
        ivec2 cell = base + ivec2(i, j);
        // Bounds check must precede texelFetch (out-of-range fetches are undefined).
        if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  }

  fragColor = vec4(velocity, 0.0, 0.0);
}
`;var Jy=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014
// point indices go far higher.
precision highp int;

// Near-field pass of the precise grid repulsion (P3M-style). After the finest
// level pass, the only un-accumulated region is the 3\xD73 neighborhood of the
// point's cell.
//
// Cell centroids exert a purely radial force there, which flattens dense hubs
// into disks and petals \u2014 even as a residual for unsampled mass, the centroid
// bias dominates (tangential repulsion scaled by ~K/n never spreads a dense
// clump before alpha decays). So the near field is a pure Monte-Carlo estimator
// instead: the K depth-peeled points of a cell are a uniform random subset
// (re-drawn every tick by build-nearfield-slots.vert), and weighting each
// sampled pairwise force by count/sampled makes the expected force equal the
// exact all-pairs sum \u2014 unbiased, no centroid term. Cells holding \u2264 K points
// are sampled exhaustively, so their forces are exact. The per-tick sampling
// noise acts as annealed jitter: it shrinks with alpha and is precisely what
// breaks clumps apart. The point itself is excluded from both the sample and
// the count.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;
uniform highp sampler2D randomValues;
// The near-field slots live in two array textures (one layer per depth-peeling
// pass), so the slot count is a runtime uniform instead of a hard-wired list
// of sampler2Ds: even slots in one array, odd slots in the other, slot s at
// layer s / 2 (see NearFieldSlots in index.ts). Float data \u2014 highp, the
// default sampler precision is lowp.
uniform highp sampler2DArray slotsEven;
uniform highp sampler2DArray slotsOdd;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceNearFieldUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float maxStep;
  float alpha;
  float repulsion;
  float slotCount;
} forceNearField;

#define pointsTextureSize forceNearField.pointsTextureSize
#define levelGridSize forceNearField.levelGridSize
#define maxStep forceNearField.maxStep
#define alpha forceNearField.alpha
#define repulsion forceNearField.repulsion
#define slotCount forceNearField.slotCount
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float maxStep;
uniform float alpha;
uniform float repulsion;
uniform float slotCount;
#endif

// @grid-cell

out vec4 fragColor;

// Same clamped inverse-distance falloff as the level passes (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an inverse-distance
    // force is undefined and they would stay stacked forever \u2014 a stack's cell count
    // then repels everything around it, carving a void ring. Kick along this point's
    // random vector instead (each point has a different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

// One peeled slot of a cell: the unweighted pairwise force from the sampled
// point, counting it toward the sample size. Empty slots and the point itself
// contribute nothing.
vec2 slotVelocity(vec2 slot, vec2 position, float selfIndex, vec2 randomDir, inout float sampled) {
  float index = slot.x;
  // Skip empty slots (index -1) and the point itself. This exact \`==\` \u2014 and the
  // texel math just below \u2014 count on a point index fitting exactly in a float,
  // which only holds for whole numbers up to ~16.7M (2^24). That's every
  // realistic graph; you'd need a points texture bigger than 4096\xB2 to get there.
  // Past that, indices start rounding, so a point could sample the wrong texel or
  // fail to skip itself \u2014 but you'd hit memory limits long before it matters.
  if (index < 0.0 || index == selfIndex) return vec2(0.0);
  int size = int(pointsTextureSize);
  int i = int(index);
  vec4 other = texelFetch(positionsTexture, ivec2(i % size, i / size), 0);
  sampled += 1.0;
  return pairwiseVelocity(position, other.rg, randomDir);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;
  // One fragment per point: the fragment's pixel is the point's texel.
  float selfIndex = floor(gl_FragCoord.y) * pointsTextureSize + floor(gl_FragCoord.x);
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  int gridSize = int(levelGridSize);
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      ivec2 cell = pointCell + ivec2(i, j);
      if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;

      // [sum(x), sum(y), count, 0] \u2014 only the count is used here.
      vec4 aggregate = texelFetch(levelTexture, cell, 0);
      // The count never includes the point itself in the estimate.
      bool ownCell = (i == 0 && j == 0);
      float others = aggregate.b - (ownCell ? 1.0 : 0.0);
      if (others <= 0.0) continue;

      vec2 pairSum = vec2(0.0);
      float sampled = 0.0;
      // One layer per depth-peeling pass. An exhausted cell peels empty slots
      // (index -1) for the remaining layers; the early break skips them \u2014
      // empty layers can't be followed by occupied ones within a cell.
      int slots = int(slotCount);
      for (int s = 0; s < slots; s += 1) {
        ivec3 layer = ivec3(cell, s >> 1);
        vec2 slot = (s & 1) == 0 ? texelFetch(slotsEven, layer, 0).rg : texelFetch(slotsOdd, layer, 0).rg;
        if (slot.x < 0.0) break;
        pairSum += slotVelocity(slot, position, selfIndex, random.rg, sampled);
      }

      // Horvitz\u2013Thompson weighting: the sample is uniform among the cell's
      // other points (conditioned on whether the point itself was peeled),
      // so scaling by others/sampled gives E[force] = exact all-pairs sum.
      // Exhaustively peeled cells (others == sampled) are exact. The
      // conditioning needs a sampled other whenever the cell has one, which
      // two or more slots guarantee (MIN_REPULSION_SAMPLES): a single slot can
      // hold the point itself, and skipping that tick would bias the sum low.
      if (sampled > 0.0) velocity += (others / sampled) * pairSum;
    }
  }

  // Random jitter proportional to the velocity, to keep points from sticking.
  velocity += velocity * random.rg;

  // Bound the per-tick kick to a fixed length. The estimator is unbiased
  // but high-variance: in a cell holding far more points than sampled slots, the
  // count/sampled weight can turn a few close samples into a huge one-tick kick.
  // Unbounded, that flings points across the screen at startup and \u2014 because the
  // weight is largest where density is highest \u2014 ejects points from dense cluster
  // centers, leaving voids. Clamping the magnitude keeps the spreading direction
  // while capping the fling; genuine spreading kicks are far below this bound and
  // pass through untouched. The far-field grid levels still drive bulk expansion.
  //
  // maxStep is 2 \xD7 spaceSize / the finest grid size (getMaxStep, index.ts), not
  // 2 \xD7 this tick's cell: the grid follows the data, and a cell-relative
  // bound would tighten as a layout contracts \u2014 throttling the kicks that break
  // dense clumps apart exactly when they are needed \u2014 and would stop matching
  // the all-pairs pass's bound, which keeps the dynamics continuous across the
  // point-count threshold between the two paths.
  float speed = length(velocity);
  if (speed > maxStep) velocity *= maxStep / speed;

  fragColor = vec4(velocity, 0.0, 0.0);
}
`;var eS=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014
// point indices go far higher.
precision highp int;

// Exact all-pairs repulsion for small graphs. One fragment per point, looping
// over every other point \u2014 O(n\xB2) total, but below the brute-force threshold a
// single pass is both cheaper than the grid pyramid's sequential depth-peeling
// passes and exact at any cell occupancy: no Monte-Carlo sampling, hence none
// of the per-tick re-sampling noise that shows up as shimmer in dense layouts
// (see force-nearfield.frag for the sampled path used above the threshold).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D randomValues;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float alpha;
  float repulsion;
  float maxStep;
} forceAllPairs;

#define pointsTextureSize forceAllPairs.pointsTextureSize
#define pointsNumber forceAllPairs.pointsNumber
#define alpha forceAllPairs.alpha
#define repulsion forceAllPairs.repulsion
#define maxStep forceAllPairs.maxStep
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float alpha;
uniform float repulsion;
uniform float maxStep;
#endif

out vec4 fragColor;

// Same clamped inverse-distance falloff as the grid-path shaders (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an
    // inverse-distance force is undefined and they would stay stacked forever.
    // Kick along this point's random vector instead (each point has a
    // different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point must neither move nor repel (its position is NaN).
  vec4 selfExit = texelFetch(exitTexture, pointTexel, 0);
  if (selfExit.g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  // Pairs are split at maxStep (getMaxStep in index.ts): 2 \xD7 the finest cell
  // of a layout spanning the space at this point count, the fixed length the
  // grid path's near-field pass bounds its kick with. Closer pairs are treated
  // the way that pass treats its sum \u2014 jittered and bounded below \u2014 farther
  // pairs the way its level passes are, unbounded. Sharing that length keeps
  // the dynamics continuous across the point-count threshold between the two
  // paths.
  vec2 nearVelocity = vec2(0.0);
  vec2 farVelocity = vec2(0.0);
  float nearRadius2 = maxStep * maxStep;
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    vec2 pairVelocity = pairwiseVelocity(position, otherPosition, random.rg);
    if (dot(distVector, distVector) < nearRadius2) nearVelocity += pairVelocity;
    else farVelocity += pairVelocity;
  }

  // Random jitter proportional to the near velocity, to keep points from
  // sticking (same as the near-field pass).
  nearVelocity += nearVelocity * random.rg;

  // Bound the per-tick near kick. Exactness alone does not bound it: the
  // falloff still diverges at near-zero separations, and a coincident stack
  // sums n\u22121 same-direction random kicks into one fling. The clamp caps the
  // magnitude and keeps the direction.
  float speed = length(nearVelocity);
  if (speed > maxStep) nearVelocity *= maxStep / speed;

  fragColor = vec4(farVelocity + nearVelocity, 0.0, 0.0);
}
`;var tS=`#version 300 es
precision highp float;
precision highp int;
// @min-auto-slots

// Finest-cell occupancy statistics for the near-field sample count. The
// finest level texture holds [sum(x), sum(y), count, \u2026] per cell; this pass
// reduces its count channel over blocks of cells, one fragment per block, into
// [points, points in cells of more than MIN_AUTO_SLOTS, twice and four times it].
// A point in a cell fuller than the sample count is sampled rather than listed,
// and its force jitters from tick to tick; the CPU sums the blocks and picks the
// smallest count that leaves few enough points so (getWantedSlotCount). The
// thresholds are the automatic counts below the ceiling of 64: MIN_AUTO_SLOTS,
// defined from index.ts at the marker above, and its doublings. One pass over 512\xB2 cells into 16\xB2 blocks is
// 1024 fetches per fragment, well under a tenth of a millisecond.

uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform occupancyUniforms {
  float levelTextureWidth;
  float levelTextureHeight;
  float blockWidth;
  float blockHeight;
} occupancy;

#define levelTextureWidth occupancy.levelTextureWidth
#define levelTextureHeight occupancy.levelTextureHeight
#define blockWidth occupancy.blockWidth
#define blockHeight occupancy.blockHeight
#else
uniform float levelTextureWidth;
uniform float levelTextureHeight;
uniform float blockWidth;
uniform float blockHeight;
#endif

out vec4 fragColor;

void main() {
  ivec2 block = ivec2(gl_FragCoord.xy);
  ivec2 size = ivec2(levelTextureWidth, levelTextureHeight);
  ivec2 origin = block * ivec2(blockWidth, blockHeight);
  ivec2 end = min(origin + ivec2(blockWidth, blockHeight), size);

  vec4 points = vec4(0.0);
  for (int y = origin.y; y < end.y; y += 1) {
    for (int x = origin.x; x < end.x; x += 1) {
      float count = texelFetch(levelTexture, ivec2(x, y), 0).b;
      if (count <= 0.0) continue;
      // Counts are whole numbers: a step at n + 0.5 is "more than n"
      points += count * vec4(1.0, step(float(MIN_AUTO_SLOTS) + 0.5, count),
        step(float(MIN_AUTO_SLOTS * 2) + 0.5, count), step(float(MIN_AUTO_SLOTS * 4) + 0.5, count));
    }
  }

  fragColor = points;
}
`;var ws=`// @grid-cell`;var qc=`
// This tick's data bounds, one texel: [originX, originY, extent, 1 / extent]
// (DataBounds). Float data \u2014 highp, the default sampler precision is lowp.
uniform highp sampler2D dataBoundsTexture;

// The cell holding a world position on a level of cellsPerAxis\xB2 cells covering
// the data bounds. Positions outside the box clamp to the edge cells. No
// division: see grid-cell.ts for why every operation here is correctly rounded.
ivec2 gridCell(vec2 worldPosition, float cellsPerAxis) {
  vec4 dataBox = texelFetch(dataBoundsTexture, ivec2(0), 0);
  // Cells per world unit: the shared reciprocal times a power of two \u2014 exact.
  float cellsPerUnit = dataBox.w * cellsPerAxis;
  ivec2 lastCell = ivec2(int(cellsPerAxis) - 1);
  return clamp(ivec2(floor((worldPosition - dataBox.xy) * cellsPerUnit)), ivec2(0), lastCell);
}
`;var iS=new Set(qc.replace(/\/\/.*$/gm,``).match(/\b[A-Za-z_]\w*\b/g));function so(t){if(!t.includes(ws))throw new Error(`Shader is missing the "${ws}" marker for the shared grid-cell code`);for(let e of t.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){let i=e.replace(/^[ \t]*#define[ \t]+/,``);if(iS.has(i))throw new Error(`Shader macro "${i}" collides with an identifier of the shared grid-cell code`)}return t.replace(ws,qc)}var nS=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014 the
// point index below runs up to the point count.
precision highp int;

// First pass of the data-bounds reduction (see data-bounds.ts): every live
// point folded into a small grid of partial boxes, one per fragment. Each
// fragment strides through the point list (bucket b takes points b, b + B\xB2,
// b + 2\xB7B\xB2, \u2026), so the work splits evenly however the points are laid out in
// the texture or in space.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBucketsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float bucketGridSize;
} reduceBoundsBuckets;

#define pointsTextureSize reduceBoundsBuckets.pointsTextureSize
#define pointsNumber reduceBoundsBuckets.pointsNumber
#define bucketGridSize reduceBoundsBuckets.bucketGridSize
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float bucketGridSize;
#endif

// Larger than any coordinate a layout can usefully reach (float32 resolves
// nothing near the force kernel's 1-unit scale past ~1e7), small enough that
// the last pass's sums and differences of two such values stay finite.
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

// A coordinate the box may include: finite and within BOUNDS_LIMIT. The
// infinity/NaN test reads the exponent bits rather than comparing: a compiler
// allowed to assume no NaNs may fold a comparison-based test away, and a
// single NaN taken into the box would make every cell index of the whole grid
// undefined.
bool isUsable(vec2 position) {
  uvec2 exponent = floatBitsToUint(position) & 0x7f800000u;
  if (any(equal(exponent, uvec2(0x7f800000u)))) return false;
  return all(lessThanEqual(abs(position), vec2(BOUNDS_LIMIT)));
}

void main() {
  int size = int(pointsTextureSize);
  int buckets = int(bucketGridSize);
  int count = int(pointsNumber);

  ivec2 bucket = ivec2(gl_FragCoord.xy);
  int stride = buckets * buckets;

  // An empty bucket stays neutral under the second pass's min/max.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);

  for (int i = bucket.y * buckets + bucket.x; i < count; i += stride) {
    ivec2 texel = ivec2(i % size, i / size);

    // Absent points hold no live coordinate (NaN, or a stale last position).
    // Same guard as calculate-level.vert. (exit.G = absent)
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    vec2 position = texelFetch(positionsTexture, texel, 0).rg;
    if (!isUsable(position)) continue;

    lo = min(lo, position);
    hi = max(hi, position);
  }

  bounds = vec4(lo, hi);
}
`;var oS=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Middle pass of the data-bounds reduction (see data-bounds.ts): each fragment
// folds one blockSize \xD7 blockSize block of the first pass's partial boxes into
// one, so the final pass's single fragment reads a handful of texels instead of
// every partial box in sequence.

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBlocksUniforms {
  float blockSize;
} reduceBoundsBlocks;

#define blockSize reduceBoundsBlocks.blockSize
#else
uniform float blockSize;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

void main() {
  int size = int(blockSize);
  ivec2 first = ivec2(gl_FragCoord.xy) * size;

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, first + ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  bounds = vec4(lo, hi);
}
`;var rS=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Last pass of the data-bounds reduction (see data-bounds.ts): the middle
// pass's partial boxes folded into the one texel every consumer reads,
// [originX, originY, extent, 1 / extent] \u2014 a square of side \`extent\` whose
// lower-left corner is the origin. Optionally padded by one cell of the
// consumer's coarsest grid and shifted by the part of it the consumer asks for
// (DataBoundsRunOptions.originShift).

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsFinalUniforms {
  float partialGridSize;
  float minExtent;
  float shiftCellsPerAxis;
  float shiftOffsetX;
  float shiftOffsetY;
} reduceBoundsFinal;

#define partialGridSize reduceBoundsFinal.partialGridSize
#define minExtent reduceBoundsFinal.minExtent
#define shiftCellsPerAxis reduceBoundsFinal.shiftCellsPerAxis
#define shiftOffsetX reduceBoundsFinal.shiftOffsetX
#define shiftOffsetY reduceBoundsFinal.shiftOffsetY
#else
uniform float partialGridSize;
uniform float minExtent;
// 0 = no shift: the box is fitted to the points.
uniform float shiftCellsPerAxis;
// How far the origin slides back inside the padding cell, per axis, in [0, 1).
uniform float shiftOffsetX;
uniform float shiftOffsetY;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [originX, originY, extent, 1 / extent]

void main() {
  int size = int(partialGridSize);

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  // No usable point at all (every point absent or non-finite): collapse to a
  // degenerate box at the origin rather than turning the sentinels into an
  // extent; the floor below makes it a valid grid.
  if (hi.x < lo.x) {
    lo = vec2(0.0);
    hi = vec2(0.0);
  }

  // Square, because the consumers' grids are square and halve exactly level
  // to level; a non-square box would give non-square cells.
  vec2 centre = 0.5 * (lo + hi);
  float span = max(hi.x - lo.x, hi.y - lo.y);

  // Fitted to the points, with no margin: the outermost points sit on the
  // box's edge, where the consumers' edge clamp files them into the last cell
  // the same way on every level. A margin would only widen the cells over the
  // data and leave the layout's edge mid-cell on every level, which measurably
  // costs the far field accuracy at the edge. The origin shift below accepts
  // that cost to move the cell boundaries off fixed lines.
  //
  // The floor is what makes a zero-size box (one point, or every point
  // stacked) usable: consumers divide the extent into cells and need a
  // non-zero cell size. The caller sets it from its own smallest meaningful
  // cell.
  float extent = max(span, minExtent);
  vec2 origin = centre - 0.5 * extent;

  // Origin shift: grow the box by one cell of the consumer's coarsest grid and
  // slide it back by the given part of that cell. The fitted square stays
  // inside whatever the offset, since the padding is exactly the slide's range,
  // while every cell boundary of every level lands somewhere new. With G cells
  // per axis over the padded box, one cell is extent / (G - 1) of the fitted one.
  if (shiftCellsPerAxis > 1.0) {
    float cell = extent / (shiftCellsPerAxis - 1.0);
    origin -= vec2(shiftOffsetX, shiftOffsetY) * cell;
    extent += cell;
  }

  // The reciprocal is the one inexact step of the consumers' cell formula,
  // taken once here so every shader that bins a point reads the same bits
  // (grid-cell.ts).
  bounds = vec4(origin, extent, 1.0 / extent);
}
`;var ao=8;var Vs=64;var sS=128;var aS=64;var lS=t=>Math.max(Vs,Math.min(sS,2**Math.ceil(Math.log2(Math.sqrt(t/aS)))));var Hs=class{constructor(e){this.device=e}get texture(){var e;let i=(e=this.boundsTarget)==null?void 0:e.texture;return i&&!i.destroyed?i:void 0}run(e){let{device:i}=this,{positionsTexture:n,exitTexture:o,pointsTextureSize:r,pointsNumber:s,minExtent:a,originShift:l}=e;if(!s||!r||n.destroyed||o.destroyed)return;let u=lS(s),d=u/ao;this.ensureResources(u,d);let c=this.bucketsTarget,h=this.blocksTarget,p=this.boundsTarget;if(!c||c.fbo.destroyed||!h||h.fbo.destroyed||!p||p.fbo.destroyed||!this.bucketsCommand||!this.bucketsUniformStore||!this.blocksCommand||!this.blocksUniformStore||!this.finalCommand||!this.finalUniformStore)return;this.bucketsUniformStore.setUniforms({reduceBoundsBucketsUniforms:{pointsTextureSize:r,pointsNumber:s,bucketGridSize:u}}),this.bucketsCommand.setBindings({positionsTexture:n,exitTexture:o});let m=i.beginRenderPass({framebuffer:c.fbo,clearColor:[0,0,0,0]});this.bucketsCommand.draw(m),m.end(),this.blocksUniformStore.setUniforms({reduceBoundsBlocksUniforms:{blockSize:ao}}),this.blocksCommand.setBindings({partialsTexture:c.texture});let S=i.beginRenderPass({framebuffer:h.fbo,clearColor:[0,0,0,0]});this.blocksCommand.draw(S),S.end(),this.finalUniformStore.setUniforms({reduceBoundsFinalUniforms:{partialGridSize:d,minExtent:a,shiftCellsPerAxis:l?.cellsPerAxis??0,shiftOffsetX:l?.offset[0]??0,shiftOffsetY:l?.offset[1]??0}}),this.finalCommand.setBindings({partialsTexture:h.texture});let C=i.beginRenderPass({framebuffer:p.fbo,clearColor:[0,0,0,0]});this.finalCommand.draw(C),C.end()}destroy(){var e,i,n,o,r,s;(e=this.bucketsCommand)==null||e.destroy(),this.bucketsCommand=void 0,(i=this.blocksCommand)==null||i.destroy(),this.blocksCommand=void 0,(n=this.finalCommand)==null||n.destroy(),this.finalCommand=void 0;for(let a of[this.bucketsTarget,this.blocksTarget,this.boundsTarget])a&&(a.fbo.destroyed||a.fbo.destroy(),a.texture.destroyed||a.texture.destroy());this.bucketsTarget=void 0,this.blocksTarget=void 0,this.boundsTarget=void 0,(o=this.bucketsUniformStore)==null||o.destroy(),this.bucketsUniformStore=void 0,(r=this.blocksUniformStore)==null||r.destroy(),this.blocksUniformStore=void 0,(s=this.finalUniformStore)==null||s.destroy(),this.finalUniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}ensureResources(e,i){let{device:n}=this;this.bucketsTarget=this.ensureTarget(this.bucketsTarget,e),this.blocksTarget=this.ensureTarget(this.blocksTarget,i),this.boundsTarget=this.ensureTarget(this.boundsTarget,1),this.vertexCoordBuffer||(this.vertexCoordBuffer=n.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.bucketsUniformStore||(this.bucketsUniformStore=new Rr$1(n,{reduceBoundsBucketsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,bucketGridSize:`f32`},defaultUniforms:{pointsTextureSize:0,pointsNumber:0,bucketGridSize:Vs}}})),this.bucketsCommand||(this.bucketsCommand=this.createPass(nS,{reduceBoundsBucketsUniforms:this.bucketsUniformStore.getManagedUniformBuffer(`reduceBoundsBucketsUniforms`)})),this.blocksUniformStore||(this.blocksUniformStore=new Rr$1(n,{reduceBoundsBlocksUniforms:{uniformTypes:{blockSize:`f32`},defaultUniforms:{blockSize:ao}}})),this.blocksCommand||(this.blocksCommand=this.createPass(oS,{reduceBoundsBlocksUniforms:this.blocksUniformStore.getManagedUniformBuffer(`reduceBoundsBlocksUniforms`)})),this.finalUniformStore||(this.finalUniformStore=new Rr$1(n,{reduceBoundsFinalUniforms:{uniformTypes:{partialGridSize:`f32`,minExtent:`f32`,shiftCellsPerAxis:`f32`,shiftOffsetX:`f32`,shiftOffsetY:`f32`},defaultUniforms:{partialGridSize:Vs/ao,minExtent:1,shiftCellsPerAxis:0,shiftOffsetX:0,shiftOffsetY:0}}})),this.finalCommand||(this.finalCommand=this.createPass(rS,{reduceBoundsFinalUniforms:this.finalUniformStore.getManagedUniformBuffer(`reduceBoundsFinalUniforms`)}))}ensureTarget(e,i){return e&&!e.texture.destroyed&&!e.fbo.destroyed&&e.texture.width===i?e:(e&&(e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy()),this.createTarget(i))}createTarget(e){let i=this.device.createTexture({width:e,height:e,format:`rgba32float`,usage:N.SAMPLE|N.RENDER});return{texture:i,fbo:this.device.createFramebuffer({width:e,height:e,colorAttachments:[i]})}}createPass(e,i){return new Z(this.device,{fs:e,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:i,parameters:K})}};var Ts=8;var uS=25e3;var Cc=(t,e,i)=>i&&t!==e-1?2:1;var Ac=(t,e)=>t/Ki(e);var dS=.25;var xo=8;var Xc=Js;var cS=16e5;var hS=33554432;var fS=30;var pS=.01;var mS=.01;var gS=tS.replace(`// @min-auto-slots`,`#define MIN_AUTO_SLOTS ${xo}`);var $e=16;var vS=(t,e,i)=>Math.min(i,Math.max(e,Math.pow(2,Math.floor(Math.log2(t)))));var _c=t=>{let e=Ki(t)**2*8;return vS(Math.min(cS/Math.max(1,t),hS/e),xo,Xc)};var xS=(t,e)=>{let i=xo;for(let n of e){if(n<=mS*t)return i;i*=2}return Math.min(i,Xc)};var yS=4096;var lo=2;var $s=class extends Be{constructor(){super(...arguments),this.levels=0,this.levelTargets=/* @__PURE__ */ new Map,this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.occupancyNotBefore=0}get isOccupancyReadbackPending(){var e;return((e=this.occupancyReadback)==null?void 0:e.isPending)??!1}get hasPendingOccupancyReadback(){var e;return((e=this.occupancyReadback)==null?void 0:e.inFlight)??!1}get usesAllPairs(){return(this.data.pointsNumber??0)<=yS}get preciseFarField(){let e=this.config.simulationRepulsionQuality;return e===`precise`?!0:e===`fast`?!1:(this.data.pointsNumber??0)<=uS}get nearFieldSlotCount(){let e=this.config.simulationRepulsionSamples;if(Ds(e))return e;let i=this.data.pointsNumber??0;return Math.min(this.autoSlotCount??$c(i),_c(i))}get usesAutoSlotCount(){return!Ds(this.config.simulationRepulsionSamples)}create(){var e,i;let{device:n,store:o}=this;if(!o.pointsTextureSize)return;this.data.pointsNumber!==this.previousPointsNumber&&this.restartOccupancyMeasurement(),this.usesAllPairs?(this.destroyLevelTargets(),this.levels=0):this.createLevels();let r=o.pointsTextureSize*o.pointsTextureSize,s=new Float32Array(r*4);for(let a=0;a<r;++a)s[a*4]=o.getRandomFloat(-1,1)*1e-5,s[a*4+1]=o.getRandomFloat(-1,1)*1e-5;if((!this.randomValuesTexture||this.randomValuesTexture.destroyed||this.randomValuesTexture.width!==o.pointsTextureSize||this.randomValuesTexture.height!==o.pointsTextureSize)&&(this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=n.createTexture({width:o.pointsTextureSize,height:o.pointsTextureSize,format:`rgba32float`,usage:N.SAMPLE|N.COPY_DST})),this.randomValuesTexture.copyImageData({data:s,bytesPerRow:Y(`rgba32float`,o.pointsTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==o.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let a=Qi(o.pointsTextureSize);this.pointIndices=n.createBuffer({data:a,usage:y.VERTEX|y.COPY_DST}),(e=this.calculateLevelsCommand)==null||e.setAttributes({pointIndices:this.pointIndices}),(i=this.buildNearFieldSlotsCommand)==null||i.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=o.pointsTextureSize,this.previousPointsNumber=this.data.pointsNumber}initPrograms(){let{device:e,store:i,data:n,points:o}=this;if(!(!n.pointsNumber||!o||!i.pointsTextureSize)){if(this.forceVertexCoordBuffer||(this.forceVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.dataBounds||(this.dataBounds=new Hs(e)),this.occupancyUniformStore||(this.occupancyUniformStore=new Rr$1(e,{occupancyUniforms:{uniformTypes:{levelTextureWidth:`f32`,levelTextureHeight:`f32`,blockWidth:`f32`,blockHeight:`f32`},defaultUniforms:{levelTextureWidth:0,levelTextureHeight:0,blockWidth:0,blockHeight:0}}})),this.occupancyCommand||(this.occupancyCommand=new Z(e,{fs:gS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{occupancyUniforms:this.occupancyUniformStore.getManagedUniformBuffer(`occupancyUniforms`)},parameters:s$1(r$1({},K),{depthWriteEnabled:!1,depthCompare:`always`})})),!this.occupancyTarget||this.occupancyTarget.texture.destroyed){let r=e.createTexture({width:$e,height:$e,format:`rgba32float`,usage:N.SAMPLE|N.RENDER}),s=e.createFramebuffer({width:$e,height:$e,colorAttachments:[r]});this.occupancyTarget={texture:r,fbo:s}}this.calculateLevelsUniformStore||(this.calculateLevelsUniformStore=new Rr$1(e,{calculateLevelsPreciseUniforms:{uniformTypes:{levelGridSize:`f32`},defaultUniforms:{levelGridSize:0}}})),this.calculateLevelsCommand||(this.calculateLevelsCommand=new Z(e,{fs:Zy,vs:so(Ky),topology:`point-list`,vertexCount:n.pointsNumber,attributes:r$1({},this.pointIndices&&{pointIndices:this.pointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateLevelsPreciseUniforms:this.calculateLevelsUniformStore.getManagedUniformBuffer(`calculateLevelsPreciseUniforms`)},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`})})),this.forceLevelUniformStore||(this.forceLevelUniformStore=new Rr$1(e,{forceLevelPreciseUniforms:{uniformTypes:{levelGridSize:`f32`,isFirstLevel:`f32`,alpha:`f32`,repulsion:`f32`,shellRadius:`f32`,parentShellRadius:`f32`},defaultUniforms:{levelGridSize:0,isFirstLevel:0,alpha:i.alpha,repulsion:this.config.simulationRepulsion,shellRadius:2,parentShellRadius:0}}})),this.forceLevelCommand||(this.forceLevelCommand=new Z(e,{fs:so(Qy),vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLevelPreciseUniforms:this.forceLevelUniformStore.getManagedUniformBuffer(`forceLevelPreciseUniforms`)},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`})})),this.buildNearFieldSlotsUniformStore||(this.buildNearFieldSlotsUniformStore=new Rr$1(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,hasPreviousSlot:`f32`,randomSeed:`f32`,previousLayer:`f32`},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,levelGridSize:0,hasPreviousSlot:0,randomSeed:0,previousLayer:0}}})),this.buildNearFieldSlotsCommand||(this.buildNearFieldSlotsCommand=new Z(e,{fs:Vc,vs:so(Wc),topology:`point-list`,vertexCount:n.pointsNumber,attributes:r$1({},this.pointIndices&&{pointIndices:this.pointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{buildNearFieldSlotsUniforms:this.buildNearFieldSlotsUniformStore.getManagedUniformBuffer(`buildNearFieldSlotsUniforms`)},parameters:s$1(r$1({},K),{blend:!1,depthWriteEnabled:!0,depthCompare:`less`})})),this.forceNearFieldUniformStore||(this.forceNearFieldUniformStore=new Rr$1(e,{forceNearFieldUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,maxStep:`f32`,alpha:`f32`,repulsion:`f32`,slotCount:`f32`},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,levelGridSize:0,maxStep:0,alpha:i.alpha,repulsion:this.config.simulationRepulsion,slotCount:0}}})),this.forceAllPairsUniformStore||(this.forceAllPairsUniformStore=new Rr$1(e,{forceAllPairsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,alpha:`f32`,repulsion:`f32`,maxStep:`f32`},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,pointsNumber:n.pointsNumber,alpha:i.alpha,repulsion:this.config.simulationRepulsion,maxStep:0}}})),this.forceAllPairsCommand||(this.forceAllPairsCommand=new Z(e,{fs:eS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer(`forceAllPairsUniforms`)},parameters:K})),this.forceNearFieldCommand||(this.forceNearFieldCommand=new Z(e,{fs:so(Jy),vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceNearFieldUniforms:this.forceNearFieldUniformStore.getManagedUniformBuffer(`forceNearFieldUniforms`)},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`})}))}}run(e=!1){var i;if(this.store.pointsTextureSize!==this.previousPointsTextureSize||this.data.pointsNumber!==this.previousPointsNumber)return;if(this.usesAllPairs){this.drawAllPairsForce();return}this.nearField&&this.nearField.count!==this.nearFieldSlotCount&&this.createLevels();let n=this.levelTargets.get(this.levels-1);!n||!this.nearField||(this.drawBounds(),(i=this.dataBounds)!=null&&i.texture&&(this.drawLevels(),this.measureOccupancy(n.texture,n.gridSize,e),this.drawNearFieldSlots(),this.drawForces()))}destroy(){var e,i,n,o,r,s,a,l,u,d,c,h,p,m;(e=this.calculateLevelsCommand)==null||e.destroy(),this.calculateLevelsCommand=void 0,(i=this.forceLevelCommand)==null||i.destroy(),this.forceLevelCommand=void 0,(n=this.buildNearFieldSlotsCommand)==null||n.destroy(),this.buildNearFieldSlotsCommand=void 0,(o=this.forceNearFieldCommand)==null||o.destroy(),this.forceNearFieldCommand=void 0,(r=this.forceAllPairsCommand)==null||r.destroy(),this.forceAllPairsCommand=void 0,(s=this.occupancyCommand)==null||s.destroy(),this.occupancyCommand=void 0,(a=this.occupancyReadback)==null||a.destroy(),this.occupancyReadback=void 0,this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=void 0,this.destroyLevelTargets(),this.occupancyTarget&&(this.occupancyTarget.fbo.destroyed||this.occupancyTarget.fbo.destroy(),this.occupancyTarget.texture.destroyed||this.occupancyTarget.texture.destroy(),this.occupancyTarget=void 0),(l=this.dataBounds)==null||l.destroy(),this.dataBounds=void 0,(u=this.calculateLevelsUniformStore)==null||u.destroy(),this.calculateLevelsUniformStore=void 0,(d=this.forceLevelUniformStore)==null||d.destroy(),this.forceLevelUniformStore=void 0,(c=this.buildNearFieldSlotsUniformStore)==null||c.destroy(),this.buildNearFieldSlotsUniformStore=void 0,(h=this.forceNearFieldUniformStore)==null||h.destroy(),this.forceNearFieldUniformStore=void 0,(p=this.forceAllPairsUniformStore)==null||p.destroy(),this.forceAllPairsUniformStore=void 0,(m=this.occupancyUniformStore)==null||m.destroy(),this.occupancyUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0}issueOccupancy(){var e;if(!this.isOccupancyIssueWanted||(e=this.occupancyReadback)!=null&&e.inFlight||(this.isOccupancyIssueWanted=!1,!this.occupancyTarget||this.occupancyTarget.fbo.destroyed))return;let i=this.device.gl,n=this.occupancyTarget.fbo.handle;!i||!n||(this.occupancyReadback||(this.occupancyReadback=new bt(i,$e*$e*4)),this.occupancyReadback.issue(n,0,0,$e,$e))}collectOccupancy(e=0){var i;let n=(i=this.occupancyReadback)==null?void 0:i.poll();if((n||e>0)&&(this.occupancyNotBefore=performance.now()+e/pS),!n)return;let o=0,r=[0,0,0];for(let a=0;a<$e*$e;a+=1){o+=n[a*4];for(let l=0;l<r.length;l+=1)r[l]=r[l]+n[a*4+1+l]}if(!(o>0)||!r.every(Number.isFinite))return;let s=xS(o,r);this.autoSlotCount===void 0||s===this.proposedSlotCount?(this.autoSlotCount=s,this.proposedSlotCount=void 0):s!==this.autoSlotCount?this.proposedSlotCount=s:this.proposedSlotCount=void 0}cancelOccupancyReadback(){var e;(e=this.occupancyReadback)==null||e.cancel()}restartOccupancyMeasurement(){var e;(e=this.occupancyReadback)==null||e.cancel(),this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.lastOccupancyTick=void 0,this.proposedSlotCount=void 0,this.autoSlotCount=void 0}measureOccupancy(e,i,n){var o;let{device:r}=this;if(!this.usesAutoSlotCount||!n||_c(this.data.pointsNumber??0)<=xo)return;let s=this.occupancyTick;if(this.occupancyTick+=1,this.lastOccupancyTick!==void 0&&s-this.lastOccupancyTick<fS||performance.now()<this.occupancyNotBefore||!this.occupancyCommand||!this.occupancyUniformStore||!this.occupancyTarget||this.occupancyTarget.fbo.destroyed||e.destroyed||(o=this.occupancyReadback)!=null&&o.inFlight)return;let a=Math.ceil(i/$e);this.occupancyUniformStore.setUniforms({occupancyUniforms:{levelTextureWidth:i,levelTextureHeight:i,blockWidth:a,blockHeight:a}}),this.occupancyCommand.setBindings({levelTexture:e});let l=r.beginRenderPass({framebuffer:this.occupancyTarget.fbo,clearColor:[0,0,0,0]});this.occupancyCommand.draw(l),l.end(),this.lastOccupancyTick=s,this.isOccupancyIssueWanted=!0}drawAllPairsForce(){let{device:e,store:i,data:n,points:o}=this;if(!o||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!o.previousPositionTexture||o.previousPositionTexture.destroyed||!o.exitTexture||o.exitTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!o.velocityFbo||o.velocityFbo.destroyed||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceAllPairsUniforms:{pointsTextureSize:i.pointsTextureSize??0,pointsNumber:n.pointsNumber,alpha:i.alpha,repulsion:this.config.simulationRepulsion,maxStep:Ac(i.kickSpan,n.pointsNumber)}}),this.forceAllPairsCommand.setBindings({positionsTexture:o.previousPositionTexture,randomValues:this.randomValuesTexture,exitTexture:o.exitTexture});let r=e.beginRenderPass({framebuffer:o.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(r),r.end()}drawBounds(){let{store:e,data:i,points:n}=this;!n||!this.dataBounds||!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.exitTexture||n.exitTexture.destroyed||!i.pointsNumber||!e.pointsTextureSize||this.dataBounds.run({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture,pointsTextureSize:e.pointsTextureSize,pointsNumber:i.pointsNumber,minExtent:Ki(i.pointsNumber)*dS,originShift:{cellsPerAxis:Ts,offset:[e.getRandomFloat(0,1),e.getRandomFloat(0,1)]}})}drawLevels(){var e;let{device:i,data:n,points:o}=this;if(!o||!this.calculateLevelsCommand||!this.calculateLevelsUniformStore)return;let r=(e=this.dataBounds)==null?void 0:e.texture;if(r&&!(!o.previousPositionTexture||o.previousPositionTexture.destroyed)&&!(!o.exitTexture||o.exitTexture.destroyed)&&n.pointsNumber&&this.pointIndices)for(let s=0;s<this.levels;s+=1){let a=this.levelTargets.get(s);if(!a||a.fbo.destroyed||a.texture.destroyed)continue;this.calculateLevelsUniformStore.setUniforms({calculateLevelsPreciseUniforms:{levelGridSize:a.gridSize}}),this.calculateLevelsCommand.setVertexCount(n.pointsNumber),this.calculateLevelsCommand.setBindings({positionsTexture:o.previousPositionTexture,exitTexture:o.exitTexture,dataBoundsTexture:r});let l=i.beginRenderPass({framebuffer:a.fbo,clearColor:[0,0,0,0]});this.calculateLevelsCommand.draw(l),l.end()}}drawNearFieldSlots(){var e;let{device:i,store:n,data:o,points:r,nearField:s}=this;if(!r||!this.buildNearFieldSlotsCommand||!this.buildNearFieldSlotsUniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!o.pointsNumber||!this.pointIndices||!s||s.arrays.some(d=>d.destroyed))return;let a=this.levelTargets.get(this.levels-1);if(!a||a.texture.destroyed)return;let l=(e=this.dataBounds)==null?void 0:e.texture;if(!l)return;let u=n.getRandomFloat(0,1);for(let d=0;d<s.count;d+=1){let c=s.fbos[d],h=s.arrays[(d+1)%lo];if(!c||c.destroyed||!h)continue;this.buildNearFieldSlotsUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:n.pointsTextureSize??0,levelGridSize:a.gridSize,hasPreviousSlot:d===0?0:1,randomSeed:u,previousLayer:Math.max(0,d-1)>>1}}),this.buildNearFieldSlotsCommand.setVertexCount(o.pointsNumber),this.buildNearFieldSlotsCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,previousSlot:h,dataBoundsTexture:l});let p=i.beginRenderPass({framebuffer:c,clearColor:[-1,1,0,0],clearDepth:1});this.buildNearFieldSlotsCommand.draw(p),p.end()}}drawForces(){var e;let{device:i,store:n,data:o,points:r,nearField:s}=this;if(!r||!this.forceLevelCommand||!this.forceLevelUniformStore||!this.forceNearFieldCommand||!this.forceNearFieldUniformStore||!s||s.arrays.some(d=>d.destroyed)||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!r.velocityFbo||r.velocityFbo.destroyed)return;let a=(e=this.dataBounds)==null?void 0:e.texture;if(!a)return;let l=i.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]}),u=this.preciseFarField;for(let d=0;d<this.levels;d+=1){let c=this.levelTargets.get(d);!c||c.texture.destroyed||(this.forceLevelUniformStore.setUniforms({forceLevelPreciseUniforms:{levelGridSize:c.gridSize,isFirstLevel:d===0?1:0,alpha:n.alpha,repulsion:this.config.simulationRepulsion,shellRadius:Cc(d,this.levels,u),parentShellRadius:d===0?0:Cc(d-1,this.levels,u)}}),this.forceLevelCommand.setBindings({positionsTexture:r.previousPositionTexture,levelTexture:c.texture,dataBoundsTexture:a}),this.forceLevelCommand.draw(l),d===this.levels-1&&(this.forceNearFieldUniformStore.setUniforms({forceNearFieldUniforms:{pointsTextureSize:n.pointsTextureSize??0,levelGridSize:c.gridSize,maxStep:Ac(n.kickSpan,o.pointsNumber??0),alpha:n.alpha,repulsion:this.config.simulationRepulsion,slotCount:s.count}}),this.forceNearFieldCommand.setBindings({positionsTexture:r.previousPositionTexture,levelTexture:c.texture,randomValues:this.randomValuesTexture,slotsEven:s.arrays[0],slotsOdd:s.arrays[1],dataBoundsTexture:a}),this.forceNearFieldCommand.draw(l)))}l.end()}createLevels(){let{device:e}=this,n=Ki(this.data.pointsNumber??0);this.levels=Math.log2(n/Ts)+1;for(let r=0;r<this.levels;r+=1){if(this.levelTargets.has(r))continue;let s=Ts*Math.pow(2,r),a=e.createTexture({width:s,height:s,format:`rgba32float`,usage:N.SAMPLE|N.RENDER}),l=e.createFramebuffer({width:s,height:s,colorAttachments:[a]});this.levelTargets.set(r,{texture:a,fbo:l,gridSize:s})}for(let[r,s]of Array.from(this.levelTargets.entries()))r>=this.levels&&(s.fbo.destroyed||s.fbo.destroy(),s.texture.destroyed||s.texture.destroy(),this.levelTargets.delete(r));let o=this.levelTargets.get(this.levels-1);o&&this.createNearFieldSlots(o)}createNearFieldSlots(e){let{device:i}=this,n=this.nearFieldSlotCount,o=this.nearField;if(o&&o.gridSize===e.gridSize&&o.count===n&&o.fbos.every(d=>!d.destroyed)&&o.arrays.every(d=>!d.destroyed)&&!o.depth.destroyed)return;this.destroyNearFieldSlots();let r=Math.ceil(n/lo),s=[];for(let d=0;d<lo;d+=1)s.push(i.createTexture({dimension:`2d-array`,width:e.gridSize,height:e.gridSize,depth:r,format:`rg32float`,usage:N.SAMPLE|N.RENDER}));let a=i.createTexture({width:e.gridSize,height:e.gridSize,format:`depth24plus`,usage:N.RENDER}),l=[],u=[];for(let d=0;d<n;d+=1){let c=s[d%lo].createView({dimension:`2d`,baseArrayLayer:d>>1,arrayLayerCount:1,mipLevelCount:1});l.push(c),u.push(i.createFramebuffer({width:e.gridSize,height:e.gridSize,colorAttachments:[c],depthStencilAttachment:a}))}this.nearField={count:n,gridSize:e.gridSize,arrays:s,depth:a,views:l,fbos:u}}destroyNearFieldSlots(){let{nearField:e}=this;if(e){for(let i of e.fbos)i.destroyed||i.destroy();for(let i of e.views)i.destroyed||i.destroy();for(let i of e.arrays)i.destroyed||i.destroy();e.depth.destroyed||e.depth.destroy(),this.nearField=void 0}}destroyLevelTargets(){for(let e of this.levelTargets.values())e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy();this.levelTargets.clear(),this.destroyNearFieldSlots()}};var SS=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceMouseUniforms {
  float repulsion;
  vec2 mousePos;
} forceMouse;

#define repulsion forceMouse.repulsion
#define mousePos forceMouse.mousePos
#else
uniform float repulsion;
uniform vec2 mousePos;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec2 mouse = mousePos;
  // Move particles away from the mouse position using a repulsive force
  vec2 distVector = mouse - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  dist = max(dist, 10.0);
  float angle = atan(distVector.y, distVector.x);
  float addV = 100.0 * repulsion / (dist * dist);
  velocity.rg -= addV * vec2(cos(angle), sin(angle));

  fragColor = velocity;
}`;var qs=class extends Be{initPrograms(){let{device:e,points:i}=this;i&&(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new Rr$1(e,{forceMouseUniforms:{uniformTypes:{repulsion:`f32`,mousePos:`vec2<f32>`}}})),this.runCommand||(this.runCommand=new Z(e,{fs:SS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceMouseUniforms:this.uniformStore.getManagedUniformBuffer(`forceMouseUniforms`)},parameters:K})))}run(){let{device:e,points:i,store:n}=this;if(!i||!this.runCommand||!this.uniformStore||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceMouseUniforms:{repulsion:this.config.simulationRepulsionFromMouse,mousePos:ue(n.mousePosition,[0,0])}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture});let o=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(o),o.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}};var bS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`;var PS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateCentermassUniforms {
  float clustersTextureSize;
} calculateCentermass;

#define clustersTextureSize calculateCentermass.clustersTextureSize
#else
uniform float clustersTextureSize;
#endif

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to their cluster's centroid. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Unclustered points ([-1, -1]) must not contribute mass to any cluster \u2014
  // a default position of (0, 0) is the framebuffer's center texel, a real
  // cluster's slot, so cull them off-screen instead.
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  if (pointClusterIndices.x < 0.0 || pointClusterIndices.y < 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  vec2 xy = 2.0 * (pointClusterIndices.xy + 0.5) / clustersTextureSize - 1.0;
  gl_Position = vec4(xy, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`;var kS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D clusterPositionsTexture;
uniform highp sampler2D clusterForceCoefficient;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform applyForcesUniforms {
  float alpha;
  float clusterCoefficient;
} applyForces;

#define alpha applyForces.alpha
#define clusterCoefficient applyForces.clusterCoefficient
#else
uniform float alpha;
uniform float clusterCoefficient;
#endif

out vec4 fragColor;


void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  // no cluster, so no forces
  if (pointClusterIndices.x >= 0.0 && pointClusterIndices.y >= 0.0) {
    // clusterTexture stores whole texel coordinates, so truncating to int is exact.
    ivec2 clusterTexel = ivec2(pointClusterIndices.xy);
    // Pulled to the cluster's custom position if it has one (.z = 1, set on the CPU:
    // any coordinate, negative ones included, is a position), else to its centre of mass
    vec3 clusterPosition = texelFetch(clusterPositionsTexture, clusterTexel, 0).xyz;
    vec2 clusterPositions = clusterPosition.xy;
    if (clusterPosition.z < 0.5) {
      vec4 centermassValues = texelFetch(centermassTexture, clusterTexel, 0);
      clusterPositions = centermassValues.xy / centermassValues.b;
    }
    vec4 clusterCustomCoeff = texelFetch(clusterForceCoefficient, pointTexel, 0);
    vec2 distVector = clusterPositions.xy - pointPosition.xy;
    float dist = length(distVector);
    if (dist > 0.0) {
      float addV = alpha * dist * clusterCoefficient * clusterCustomCoeff.r;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}`;var Xs=class extends Be{constructor(){super(...arguments),this.cachedCentroidPositions=null,this.isCentroidReadbackWanted=!1,this.lastCentroidReadStep=-1}get hasPendingCentroidReadback(){var e;return((e=this.centroidReadback)==null?void 0:e.inFlight)??!1}get isCentroidReadbackPending(){var e;return((e=this.centroidReadback)==null?void 0:e.isPending)??!1}get needsCentroidReadback(){var e;return this.isCentroidReadbackWanted&&((e=this.points)==null?void 0:e.areClusterCentroidsUpToDate)===!1}cancelCentroidReadback(){var e;(e=this.centroidReadback)!=null&&e.inFlight&&(this.centroidReadback.cancel(),this.points&&(this.points.areClusterCentroidsUpToDate=!1))}create(){var e,i,n;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0;let{device:o,store:r,data:s}=this,{pointsTextureSize:a}=r;if(s.pointsNumber===void 0||!s.pointClusters&&!s.clusterPositions)return;this.clusterCount=(s.pointClusters??[]).reduce((m,S)=>S===void 0||S<0?m:Math.max(m,S),0)+1,this.clustersTextureSize=Math.ceil(Math.sqrt(this.clusterCount));let l=this.previousPointsTextureSize!==a||this.previousClustersTextureSize!==this.clustersTextureSize||this.previousClusterCount!==this.clusterCount,u=a*a*4,d=this.clustersTextureSize*this.clustersTextureSize*4,c=new Float32Array(u),h=new Float32Array(d),p=new Float32Array(u).fill(1);if(s.clusterPositions)for(let m=0;m<this.clusterCount;++m){let S=s.clusterPositions[m*2+0],C=s.clusterPositions[m*2+1];!Number.isFinite(S)||!Number.isFinite(C)||(h[m*4+0]=S,h[m*4+1]=C,h[m*4+2]=1)}for(let m=0;m<s.pointsNumber;++m){let S=(i=s.pointClusters)==null?void 0:i[m];S===void 0?(c[m*4+0]=-1,c[m*4+1]=-1):(c[m*4+0]=S%this.clustersTextureSize,c[m*4+1]=Math.floor(S/this.clustersTextureSize)),s.clusterStrength&&(p[m*4+0]=s.clusterStrength[m]??1)}if(!this.clusterTexture||l?(this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=o.createTexture({width:a,height:a,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.clusterTexture.copyImageData({data:c,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0})):this.clusterTexture.copyImageData({data:c,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0}),!this.clusterPositionsTexture||l?(this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=o.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.clusterPositionsTexture.copyImageData({data:h,bytesPerRow:Y(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0})):this.clusterPositionsTexture.copyImageData({data:h,bytesPerRow:Y(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),!this.clusterForceCoefficientTexture||l?(this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=o.createTexture({width:a,height:a,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.clusterForceCoefficientTexture.copyImageData({data:p,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0})):this.clusterForceCoefficientTexture.copyImageData({data:p,bytesPerRow:Y(`rgba32float`,a),mipLevel:0,x:0,y:0}),!this.centermassTexture||this.previousClustersTextureSize!==this.clustersTextureSize?(this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=o.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:`rgba32float`,usage:N.SAMPLE|N.RENDER|N.COPY_DST}),this.centermassTexture.copyImageData({data:new Float32Array(d).fill(0),bytesPerRow:Y(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),this.centermassFbo=o.createFramebuffer({width:this.clustersTextureSize,height:this.clustersTextureSize,colorAttachments:[this.centermassTexture]})):this.centermassTexture.copyImageData({data:new Float32Array(d).fill(0),bytesPerRow:Y(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==a){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let m=Qi(r.pointsTextureSize);this.pointIndices=o.createBuffer({data:m,usage:y.VERTEX|y.COPY_DST}),(n=this.calculateCentermassCommand)==null||n.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=a,this.previousClustersTextureSize=this.clustersTextureSize,this.previousClusterCount=this.clusterCount}initPrograms(){let{device:e,store:i,data:n}=this;n.pointsNumber===void 0||!n.pointClusters&&!n.clusterPositions||(this.calculateCentermassUniformStore||(this.calculateCentermassUniformStore=new Rr$1(e,{calculateCentermassUniforms:{uniformTypes:{clustersTextureSize:`f32`},defaultUniforms:{clustersTextureSize:this.clustersTextureSize??0}}})),this.calculateCentermassCommand||(this.calculateCentermassCommand=new Z(e,{fs:bS,vs:PS,topology:`point-list`,vertexCount:n.pointsNumber??0,attributes:r$1({},this.pointIndices&&{pointIndices:this.pointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateCentermassUniforms:this.calculateCentermassUniformStore.getManagedUniformBuffer(`calculateCentermassUniforms`)},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`})})),this.applyForcesUniformStore||(this.applyForcesUniformStore=new Rr$1(e,{applyForcesUniforms:{uniformTypes:{alpha:`f32`,clusterCoefficient:`f32`},defaultUniforms:{alpha:i.alpha,clusterCoefficient:this.config.simulationCluster}}})),this.applyForcesVertexCoordBuffer||(this.applyForcesVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.applyForcesCommand||(this.applyForcesCommand=new Z(e,{fs:kS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.applyForcesVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{applyForcesUniforms:this.applyForcesUniformStore.getManagedUniformBuffer(`applyForcesUniforms`)},parameters:K})))}calculateCentermass(e){let{device:i,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.calculateCentermassUniformStore||!this.pointIndices||!this.centermassFbo||this.centermassFbo.destroyed||!this.clusterTexture||this.clusterTexture.destroyed||!e||e.destroyed||!n.exitTexture||n.exitTexture.destroyed)return!1;this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.calculateCentermassUniformStore.setUniforms({calculateCentermassUniforms:{clustersTextureSize:this.clustersTextureSize??0}}),this.calculateCentermassCommand.setBindings({clusterTexture:this.clusterTexture,positionsTexture:e,exitTexture:n.exitTexture});let o=i.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});return this.calculateCentermassCommand.draw(o),o.end(),!0}getCentroidPositions(e=!1){var i,n,o,r;let s=((i=this.points)==null?void 0:i.stepVersion)??0,a=s-this.lastCentroidReadStep>Fc;if(this.lastCentroidReadStep=s,(n=this.points)!=null&&n.areClusterCentroidsUpToDate&&this.cachedCentroidPositions&&!this.hasPendingCentroidReadback)return this.cachedCentroidPositions;if(e&&this.cachedCentroidPositions&&!a)return this.isCentroidReadbackWanted=!0,this.cachedCentroidPositions;if(this.isCentroidReadbackWanted=!1,(o=this.centroidReadback)==null||o.cancel(),this.calculateCentermass((r=this.points)==null?void 0:r.currentPositionTexture),!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return[];let l=this.cacheCentroidPositions(Me(this.device,this.centermassFbo));return this.points&&(this.points.areClusterCentroidsUpToDate=!0),l}requestCentroidReadback(){var e,i,n;if(!this.isCentroidReadbackWanted||((e=this.points)==null?void 0:e.areClusterCentroidsUpToDate)!==!1||(i=this.centroidReadback)!=null&&i.inFlight||!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return;let o=this.device.gl,r=this.centermassFbo.handle;if(!o||!r||!this.calculateCentermass((n=this.points)==null?void 0:n.currentPositionTexture))return;let{width:s,height:a}=this.centermassFbo;this.centroidReadback||(this.centroidReadback=new bt(o,s*a*4)),this.centroidReadback.issue(r,0,0,s,a)&&(this.isCentroidReadbackWanted=!1,this.points&&(this.points.areClusterCentroidsUpToDate=!0))}resolveCentroidReadback(){var e;if(!((e=this.centroidReadback)!=null&&e.inFlight))return;let i=this.centroidReadback.poll();i?this.cacheCentroidPositions(i):!this.centroidReadback.inFlight&&this.points&&(this.points.areClusterCentroidsUpToDate=!1)}run(){var e,i;if(!this.data.pointClusters&&!this.data.clusterPositions||(this.calculateCentermass((e=this.points)==null?void 0:e.previousPositionTexture),!this.applyForcesCommand||!this.applyForcesUniformStore)||!this.clusterTexture||this.clusterTexture.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||!this.clusterPositionsTexture||this.clusterPositionsTexture.destroyed||!this.clusterForceCoefficientTexture||this.clusterForceCoefficientTexture.destroyed||!((i=this.points)!=null&&i.previousPositionTexture)||this.points.previousPositionTexture.destroyed||!this.points.velocityFbo||this.points.velocityFbo.destroyed)return;this.applyForcesUniformStore.setUniforms({applyForcesUniforms:{alpha:this.store.alpha,clusterCoefficient:this.config.simulationCluster}}),this.applyForcesCommand.setBindings({clusterTexture:this.clusterTexture,centermassTexture:this.centermassTexture,clusterPositionsTexture:this.clusterPositionsTexture,clusterForceCoefficient:this.clusterForceCoefficientTexture,positionsTexture:this.points.previousPositionTexture});let n=this.device.beginRenderPass({framebuffer:this.points.velocityFbo,clearColor:[0,0,0,0]});this.applyForcesCommand.draw(n),n.end()}destroy(){var e,i,n,o,r;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0,(i=this.calculateCentermassCommand)==null||i.destroy(),this.calculateCentermassCommand=void 0,(n=this.applyForcesCommand)==null||n.destroy(),this.applyForcesCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=void 0,this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=void 0,this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(o=this.calculateCentermassUniformStore)==null||o.destroy(),this.calculateCentermassUniformStore=void 0,(r=this.applyForcesUniformStore)==null||r.destroy(),this.applyForcesUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.applyForcesVertexCoordBuffer&&!this.applyForcesVertexCoordBuffer.destroyed&&this.applyForcesVertexCoordBuffer.destroy(),this.applyForcesVertexCoordBuffer=void 0}cacheCentroidPositions(e){let i=[];i.length=(this.clusterCount??0)*2;for(let n=0;n<i.length/2;n+=1){let o=e[n*4+0],r=e[n*4+1],s=e[n*4+2];o!==void 0&&r!==void 0&&s!==void 0&&(i[n*2]=o/s,i[n*2+1]=r/s)}return this.cachedCentroidPositions=i,i}};var Cs=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D imageAtlasTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawFragmentUniforms {
  float greyoutOpacity;
  float pointOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  float outlineWidth;
  float renderMode;
  float pickingAlpha;
  float pickingIndexOffset;
} drawFragment;

#define greyoutOpacity drawFragment.greyoutOpacity
#define pointOpacity drawFragment.pointOpacity
#define isDarkenGreyout drawFragment.isDarkenGreyout
#define backgroundColor drawFragment.backgroundColor
#define outlineWidth drawFragment.outlineWidth
#define renderMode drawFragment.renderMode
#define pickingAlpha drawFragment.pickingAlpha
#define pickingIndexOffset drawFragment.pickingIndexOffset
#else
uniform float greyoutOpacity;
uniform float pointOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform float outlineWidth;
uniform float renderMode;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif


in vec4 resolvedRingColor;
in float pointShape;
in float isGreyedOut;
in float isOutlined;
in vec4 shapeColor;
in vec4 imageAtlasUV;
in float shapeSize;
in float imageSizeVarying;
in float overallSize;
#ifdef POINT_STROKE
in vec4 strokeColor;
in float strokeWidthPx;
#endif
flat in float vPointIndex;

out vec4 fragColor;

// Occlusion culling splits fragments between the opaque core pass (renderMode 1)
// and the blended fringe pass (renderMode 2) at this final-alpha threshold
const float OPAQUE_ALPHA_THRESHOLD = 0.999;

// Distance functions for different shapes
float circleDistance(vec2 p) {
    return dot(p, p);
}

// Function to apply greyout logic to image colors
vec4 applyGreyoutToImage(vec4 imageColor, float isGreyedOutValue) {
    vec3 finalColor = imageColor.rgb;
    float finalAlpha = imageColor.a;
    
    if (isGreyedOutValue > 0.0) {
        float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
        
        if (isDarkenGreyout > 0.0) {
            finalColor = mix(finalColor, vec3(0.2), blendFactor);
        } else {
            finalColor = mix(finalColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
        }
    }
    
    return vec4(finalColor, finalAlpha);
}

// The shapes' sizes (SQUARE_HALF_SIZE, \u2026) come from the shapeGeometry module, shared with the
// vertex stage, which caps the stroke by each shape's inradius. Every function returns the exact
// Euclidean distance to the shape's edge in core units (negative inside), so the edge ramp and
// the stroke band can scale it to pixels by the core's size alone (see edgeDistancePx).
float squareDistance(vec2 p) {
    vec2 d = abs(p) - vec2(SQUARE_HALF_SIZE);
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float triangleDistance(vec2 p) {
    const float k = sqrt(3.0);   // \u22481.732; slope of 60\xB0 lines for an equilateral triangle
    const float r = TRIANGLE_HALF_EDGE; // half the edge length; each edge is 2r
    p.x = abs(p.x) - r;          // fold the X axis and shift: the base corner is at the origin
    p.y += TRIANGLE_BASE;                 // move the base (y = -0.55 in the core) to y = 0. The centred offset is
                                 // r/k = 0.52; 0.55 keeps the apex at 1.01 rather than 1.04

    // Reflect across the corner's bisector: the slanted edge maps onto the x axis,
    // corner at x = 0, apex at x = -2r
    if (p.x + k * p.y > 0.0)
        p = vec2(p.x - k * p.y,  -k * p.x - p.y) / 2.0;

    // Distance to the edge as the segment [-2r, 0] on the x axis
    p.x -= clamp(p.x, -2.0 * r, 0.0);

    // Return signed distance: negative = inside; positive = outside
    return -length(p) * sign(p.y);
}

float diamondDistance(vec2 p) {
    // Rhombus signed-distance (Inigo Quilez): b holds the half-diagonals
    const vec2 b = vec2(DIAMOND_HALF_WIDTH, DIAMOND_HALF_WIDTH * DIAMOND_ASPECT);
    p = abs(p);
    float h = clamp(((b.x - 2.0 * p.x) * b.x - (b.y - 2.0 * p.y) * b.y) / dot(b, b), -1.0, 1.0);
    float d = length(p - 0.5 * b * vec2(1.0 - h, 1.0 + h));
    return d * sign(p.x * b.y + p.y * b.x - b.x * b.y);
}

float pentagonDistance(vec2 p) {
    // Regular pentagon signed-distance (Inigo Quilez)
    const float r = PENTAGON_APOTHEM;
    p = foldPentagon(p);

    // distance to the flat edge as a segment: every corner folds onto x = \xB1r\xB7tan 36\xB0
    p -= vec2(clamp(p.x, -r * PENTAGON_TAN, r * PENTAGON_TAN), r);

    // Return signed distance (negative \u2192 inside, positive \u2192 outside)
    return length(p) * sign(p.y);
}

float hexagonDistance(vec2 p) {
    const vec3 k = vec3(-HEXAGON_NORMAL.x, HEXAGON_NORMAL.y, 0.577350269);
    p = abs(p);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * HEXAGON_APOTHEM, k.z * HEXAGON_APOTHEM), HEXAGON_APOTHEM);
    return length(p) * sign(p.y);
}

float starDistance(vec2 p) {
    // 5-point star signed-distance function (adapted from Inigo Quilez)
    const float r = STAR_OUTER_RADIUS;
    p = foldStar(p);
    p.y -= r;
    const vec2 ba = STAR_EDGE;
    // Project the point onto that edge and clamp the projection to the segment
    float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r);

    // Return signed distance (negative => inside, positive => outside)
    return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}

float crossDistance(vec2 p) {
    // Signed distance function for a cross (union of two rectangles)
    // Adapted from Inigo Quilez (https://iquilezles.org/)
    // Each arm has half-sizes CROSS_HALF_THICKNESS and CROSS_HALF_LENGTH
    p = abs(p);
    if (p.y > p.x) p = p.yx;       // exploit symmetry

    vec2 q = p - vec2(CROSS_HALF_LENGTH, CROSS_HALF_THICKNESS); // subtract half-sizes (length, thickness)

    // Standard rectangle SDF, then take union of the two arms
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float getShapeDistance(vec2 p, float shape) {
    if (shape == SQUARE) return squareDistance(p);
    else if (shape == TRIANGLE) return triangleDistance(p);
    else if (shape == DIAMOND) return diamondDistance(p);
    else if (shape == PENTAGON) return pentagonDistance(p);
    else if (shape == HEXAGON) return hexagonDistance(p);
    else if (shape == STAR) return starDistance(p);
    else if (shape == CROSS) return crossDistance(p);
    else return circleDistance(p); // Default to circle
}

void main() {
    // Discard the fragment if the point is fully transparent and has no image
    if (shapeColor.a == 0.0 && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Discard the fragment if the point has no shape and no image
    if (pointShape == NONE && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Calculate coordinates within the point
    vec2 pointCoord = 2.0 * gl_PointCoord - 1.0;

    // pointCoord covers the full sprite, which is larger than the shape when the point is
    // outlined, carries a bigger image, or is under a pixel. Rescale it so the shape keeps
    // its intended size.
    vec2 shapeCoord = pointCoord;
    float shapeDiameterPx = overallSize;
    if (overallSize > shapeSize && shapeSize > 0.0) {
        shapeCoord = pointCoord * (overallSize / shapeSize);
        shapeDiameterPx = shapeSize;
    }

    vec4 finalShapeColor = vec4(0.0);
    vec4 finalImageColor = vec4(0.0);
    // Geometric coverage, before color alpha: what the host picking pass decides on
    float shapeCoverage = 0.0;
    bool imageCovered = false;
    
    // Ramp of EDGE_RAMP_PX device pixels centred on the shape edge. The sprite is the shape's own
    // size: the outer half of the ramp is clipped only where the shape touches the sprite's sides.
    // A shape under one device pixel is drawn as a one-pixel core with alpha shape\xB2 / core\xB2, the
    // ink of its true area; a size of 0 has no shape.
    if (pointShape != NONE && shapeSize > 0.0) {
        float coreDiameterPx = max(shapeDiameterPx, 1.0);
        float smallAlpha = min(1.0, (shapeDiameterPx * shapeDiameterPx) / (coreDiameterPx * coreDiameterPx));
        vec2 coreCoord = shapeCoord * (shapeDiameterPx / coreDiameterPx); // -1..1 across the core
        float halfRampPx = EDGE_RAMP_PX * 0.5;

        // Signed distance to the edge in device pixels (negative inside). The fill ramp and the
        // stroke band below are both read off it, so they anti-alias identically.
        float edgeDistancePx;
        if (pointShape == CIRCLE) {
            // Along the radius: a ramp in r\xB2 skews coverage outward on small discs.
            float rPx = length(coreCoord) * coreDiameterPx * 0.5;
            edgeDistancePx = rPx - coreDiameterPx * 0.5;
        } else {
            // The field is a true distance in core units, and the core spans -1..1 over
            // coreDiameterPx, so the pixel distance is the field times the core's radius. No
            // screen-space derivative: one taken across a fold of the field (a corner diagonal,
            // where the nearest edge changes) comes out short and would push band pixels to fill.
            edgeDistancePx = getShapeDistance(coreCoord, pointShape) * coreDiameterPx * 0.5;
        }
        float opacity = 1.0 - smoothstep(-halfRampPx, halfRampPx, edgeDistancePx);
        shapeCoverage = opacity;
        opacity *= smallAlpha * shapeColor.a;

        // Edge stroke: an inset band [-strokeWidthPx, 0] along the edge in the per-point stroke
        // color (resolved in the vertex stage: explicit, or a lightness step from the fill).
        // Inset, so the point never grows and the sprite needs no room for it. The width arrives
        // already capped by the shape's depth (vertex stage), so fill always remains inside it.
        vec3 shapeRgb = shapeColor.rgb;
#ifdef POINT_STROKE
        if (strokeWidthPx > 0.0) {
            float bandDistancePx = abs(edgeDistancePx + strokeWidthPx * 0.5) - strokeWidthPx * 0.5;
            float stroke = 1.0 - smoothstep(-halfRampPx, halfRampPx, bandDistancePx);
            shapeRgb = mix(shapeRgb, strokeColor.rgb, stroke * strokeColor.a);
        }
#endif

        finalShapeColor = vec4(shapeRgb, opacity);
    }

    // Handle image rendering with centering logic
    if (imageAtlasUV.x != -1.0) {
        // Calculate image coordinates with centering
        vec2 imageCoord = pointCoord;
        if (overallSize > imageSizeVarying && imageSizeVarying > 0.0) {
            // Image is smaller than overall size, center it
            float scale = imageSizeVarying / overallSize;
            imageCoord = pointCoord / scale;
            
            // Check if we're outside the valid image area
            if (abs(imageCoord.x) > 1.0 || abs(imageCoord.y) > 1.0) {
                // We're outside the image bounds, don't render the image
                finalImageColor = vec4(0.0);
            } else {
                // Sample from texture atlas
                vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
                vec4 imageColor = texture(imageAtlasTexture, atlasUV);
                finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
                imageCovered = true;
            }
        } else {
            // Image is same size or larger than overall size, no scaling needed
            // Sample from texture atlas
            vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
            vec4 imageColor = texture(imageAtlasTexture, atlasUV);
            finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
            imageCovered = true;
        }
    }

    // Host picking: a fragment counts where the shape covers at least half of it (and the
    // point is not fully transparent) or an image does; it carries the index and the host's
    // alpha, with no blending and no ramp \u2014 the hard edge is the picked outline
    if (renderMode > 2.5) {
        bool covered = (shapeCoverage >= 0.5 && shapeColor.a > 0.0) || imageCovered;
        if (!covered) discard;
        fragColor = vec4(encodePickingColor(vPointIndex + pickingIndexOffset), pickingAlpha);
        return;
    }

    float finalPointAlpha = max(finalShapeColor.a, finalImageColor.a);
    if (isGreyedOut > 0.0 && greyoutOpacity != -1.0) {
        finalPointAlpha *= greyoutOpacity;
    } else {
        finalPointAlpha *= pointOpacity;
    }

    // Blend image color above point color
    fragColor = vec4(
        mix(finalShapeColor.rgb, finalImageColor.rgb, finalImageColor.a),
        finalPointAlpha
    );

    // Outline ring: band [outlineWidth \xD7 R, R], R = POINT_RING_SCALE \xD7 point radius, device px.
    // Core at least a ramp wide, centred on the band, ramp centred on both edges. A ring is an
    // interface mark: thinner than the ramp it is widened at full alpha, not dimmed.
    //
    //          inner R      outer R
    //   \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2591\u2591\u2524\u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2591\u2591\u251C\u2591\u2591\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
    //            fade  core   fade
    if (isOutlined > 0.0) {
        // Sized from the drawn core (a shape under a pixel is drawn as one), inside the sprite,
        // which the hardware cap can clamp: the ring then tightens onto the body.
        float ringOuterPx = min(POINT_RING_SCALE * max(max(shapeSize, 1.0), imageSizeVarying), overallSize - EDGE_RAMP_PX) * 0.5;
        float ringInnerPx = outlineWidth * ringOuterPx;
        float ringCentrePx = (ringOuterPx + ringInnerPx) * 0.5;
        float ringHalfCorePx = max(ringOuterPx - ringInnerPx, EDGE_RAMP_PX) * 0.5;
        float rPx = length(pointCoord) * overallSize * 0.5;
        float ringAlpha = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - ringCentrePx) - ringHalfCorePx);

        // Grey out the ring color when the point is greyed
        vec3 ringColor = resolvedRingColor.rgb;
        if (isGreyedOut > 0.0) {
            float blendFactor = 0.65;
            if (isDarkenGreyout > 0.0) {
                ringColor = mix(ringColor, vec3(0.2), blendFactor);
            } else {
                ringColor = mix(ringColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
            }
        }

        float ringOpacity = ringAlpha * resolvedRingColor.a;
        // Source-over of the ring onto the fragment. A plain mix would tint the ring with a
        // transparent body's colour, and the blend would then apply the ring's alpha twice.
        float outAlpha = ringOpacity + fragColor.a * (1.0 - ringOpacity);
        vec3 outRgb = outAlpha > 0.0
            ? (ringColor * ringOpacity + fragColor.rgb * fragColor.a * (1.0 - ringOpacity)) / outAlpha
            : fragColor.rgb;
        fragColor = vec4(outRgb, outAlpha);
    }

    // Occlusion culling: split every fragment between the opaque core pass
    // (depth-writing, unblended) and the blended fringe pass. The same
    // final-alpha rule runs in both passes so each fragment renders exactly once.
    if (renderMode > 1.5) {
        if (fragColor.a >= OPAQUE_ALPHA_THRESHOLD) discard; // already drawn by core pass
    } else if (renderMode > 0.5) {
        if (fragColor.a < OPAQUE_ALPHA_THRESHOLD) discard;  // left for fringe pass
    }
}
`;var As=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;
in float sourceSize;
in float targetSize;
in vec4 sourceColor;
in vec4 targetColor;
in float shape;
in float imageIndex;
in float imageSize;
#ifdef POINT_STROKE
in vec4 sourceStrokeColor;
in vec4 targetStrokeColor;
in float sourceStrokeWidth;
in float targetStrokeWidth;
#endif
// Position of this point in the render order: 0 is drawn first (bottom)
in float renderRank;
#ifdef POINT_RING_COLORS
in vec4 pointRingColor;
#endif
out vec4 resolvedRingColor;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D imageAtlasCoords;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawVertexUniforms {
  float ratio;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec4 greyoutColor;
  vec4 backgroundColor;
  float scalePointsOnZoom;
  float maxPointSize;
  float isDarkenGreyout;
  float skipHighlighted;
  float skipGreyed;
  float hasImages;
  float imageCount;
  float imageAtlasCoordsTextureSize;
  float transitionProgress;
  float animateColors;
  float animateSizes;
  float animatePositions;
  vec4 pointDefaultColor;
  float pointDefaultSize;
  float pointsNumber;
  float strokeContrast;
  float strokeDefaultShade;
  float strokeDefaultWidth;
  vec4 strokeDefaultColor;
  float animateStrokeColors;
  float animateStrokeWidths;
  vec4 ringDefaultColor;
  float ringDefaultShade;
  float ringContrast;
} drawVertex;

#define ratio drawVertex.ratio
#define transformationMatrix drawVertex.transformationMatrix
#define pointsTextureSize drawVertex.pointsTextureSize
#define sizeScale drawVertex.sizeScale
#define worldOrigin drawVertex.worldOrigin
#define screenSize drawVertex.screenSize
#define greyoutColor drawVertex.greyoutColor
#define backgroundColor drawVertex.backgroundColor
#define scalePointsOnZoom drawVertex.scalePointsOnZoom
#define maxPointSize drawVertex.maxPointSize
#define isDarkenGreyout drawVertex.isDarkenGreyout
#define skipHighlighted drawVertex.skipHighlighted
#define skipGreyed drawVertex.skipGreyed
#define hasImages drawVertex.hasImages
#define imageCount drawVertex.imageCount
#define imageAtlasCoordsTextureSize drawVertex.imageAtlasCoordsTextureSize
#define transitionProgress drawVertex.transitionProgress
#define animateColors drawVertex.animateColors
#define animateSizes drawVertex.animateSizes
#define animatePositions drawVertex.animatePositions
#define pointDefaultColor drawVertex.pointDefaultColor
#define pointDefaultSize drawVertex.pointDefaultSize
#define pointsNumber drawVertex.pointsNumber
#define strokeContrast drawVertex.strokeContrast
#define strokeDefaultShade drawVertex.strokeDefaultShade
#define strokeDefaultWidth drawVertex.strokeDefaultWidth
#define strokeDefaultColor drawVertex.strokeDefaultColor
#define animateStrokeColors drawVertex.animateStrokeColors
#define animateStrokeWidths drawVertex.animateStrokeWidths
#define ringDefaultColor drawVertex.ringDefaultColor
#define ringDefaultShade drawVertex.ringDefaultShade
#define ringContrast drawVertex.ringContrast
#else
uniform float ratio;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec4 greyoutColor;
uniform vec4 backgroundColor;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float isDarkenGreyout;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float hasImages;
uniform float imageCount;
uniform float imageAtlasCoordsTextureSize;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateSizes;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform float pointDefaultSize;
uniform float pointsNumber;
uniform float strokeContrast;
uniform float strokeDefaultShade;
uniform float strokeDefaultWidth;
uniform vec4 strokeDefaultColor;
uniform float animateStrokeColors;
uniform float animateStrokeWidths;
uniform vec4 ringDefaultColor;
uniform float ringDefaultShade;
uniform float ringContrast;
#endif

out float pointShape;
out float isGreyedOut;
out float isOutlined;
out vec4 shapeColor;
out vec4 imageAtlasUV;
out float shapeSize;
out float imageSizeVarying;
out float overallSize;
// Fills above this OKLab lightness darken in auto mode; darker fills lighten.
const float AUTO_LIGHTNESS_THRESHOLD = 0.6;

// A perceptual lightness step that preserves hue by reducing out-of-gamut chroma.
// Direction: -1 darken, 1 lighten, 0 choose from the fill. The gamut helper clamps lightness.
vec3 shadeColor(vec3 fill, float direction, float contrast) {
  vec3 lab = srgbToOklab(fill);
  if (direction == 0.0) direction = lab.x > AUTO_LIGHTNESS_THRESHOLD ? -1.0 : 1.0;
  lab.x += direction * contrast;
  return oklabToSrgb(oklabClampChroma(lab));
}

// The stroke is compiled in only while some point can have one (POINT_STROKE, see
// Points.isStrokeWanted): without it the draw carries no stroke attributes, varyings or
// per-fragment branch, so a graph that never strokes pays nothing for the feature.
#ifdef POINT_STROKE
out vec4 strokeColor;
out float strokeWidthPx;

// Per-point stroke color. An explicit per-point color (no NaN channel) wins; otherwise the
// default: an explicit default color (shade 2), or a shade derived from the fill. A greyed-out
// point always gets the derived shade of its greyed fill, so the stroke fades with the point
// instead of staying a bright rim. Per point in the vertex stage: the color depends on nothing
// the fragment knows.
vec4 resolveStrokeColor(vec4 explicit, vec3 fill, float greyed) {
  if (greyed <= 0.0) {
    if (!any(isnan(explicit))) return explicit;
    if (strokeDefaultShade > 1.5) return strokeDefaultColor;
  }
  float direction = strokeDefaultShade > 1.5 ? 0.0 : strokeDefaultShade;
  return vec4(shadeColor(fill, direction, strokeContrast), 1.0);
}

// Per-point stroke width in CSS px; NaN = the config default.
float resolveStrokeWidth(float width) {
  return isnan(width) ? strokeDefaultWidth : width;
}
#endif
// The point's index, for the host picking pass
flat out float vPointIndex;

// The size rule is the shared pointSize module, so drawing, picking and selection agree on it.
float calculatePointSize(float size) {
  return pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

// Read-time resolution of NaN channels \u2014 input arrays are used verbatim and never
// edited, so "use the default" stays encoded as NaN all the way to the GPU. A NaN
// resolves to the config default blended toward the exit default along the animated
// exit ramp (0 = present, 1 = gone), so the enter/exit fade of default-valued
// channels drives itself \u2014 no size/color transition needed for a removal. Explicit
// (real) values pass through. EXIT_DEFAULT_* are #defines injected from variables.ts,
// shared with the CPU resolvers (GraphData.getResolvedPoint*). The ramp and the size
// rule are the shared exitRamp module (exit-ramp.glsl), which the hover/focus ring
// draws by too; only the sprite resolves colors.
vec4 resolveColor(vec4 color, float exit) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exit);
  return mix(color, defaultColor, isnan(color));
}

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Read point status texture: R = greyout, G = outlined
  vec4 status = texelFetch(pointStatus, pointTexel, 0);
  isGreyedOut = status.r;
  isOutlined = status.g;
  float isHighlighted = (status.r == 0.0) ? 1.0 : 0.0;

  // Discard point based on rendering mode
  if (skipHighlighted > 0.0 && isHighlighted > 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Exit ramp (exit-ramp.glsl): 0 = present, 1 = gone. The caller drives the visual
  // fade via setPointSizes/setPointColors; here we only remove the point once it is
  // fully gone.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    // Fully gone \u2014 skip. Also avoids using a NaN position on the snapped path.
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Position
  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates: worldOrigin lands at the centre of
  // the screen and one world unit spans one CSS pixel at zoom 1, whatever the space
  // size. The transformation matrix applies zoom and pan on top.
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  vPointIndex = pointIndices.y * pointsTextureSize + pointIndices.x;
  // Depth encodes stacking order: later in the render order = drawn on top = nearer
  // (smaller z). The rank equals the point index unless setPointRenderOrder is used.
  // Harmless when depth testing is off (depthCompare 'always').
  float depthZ = 1.0 - 2.0 * (renderRank + 0.5) / max(pointsNumber, 1.0);
  gl_Position = vec4(finalPosition.rg, depthZ, 1.0);

  // Resolve NaN channels against the animated exit ramp before mixing \u2014 default
  // sizes/colors of an entering or leaving point fade with the ramp regardless of
  // whether a size/color transition is active.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  vec4 pointColor = animateColors > 0.0
    ? mix(resolveColor(sourceColor, exit), resolveColor(targetColor, exit), transitionProgress)
    : resolveColor(targetColor, exit);


  // Calculate sizes for shape and image. A point without an image has no image
  // size: the attribute still holds a value (a copy of the target point size when
  // none was given), and letting it into the sprite footprint would hold the
  // outline ring at the target while the shape is still transitioning.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(pointSize * sizeScale);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale) : 0.0;

  // A size of 0 draws nothing; the sprite below is never smaller than a pixel.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Use the larger of the shape, image, and 1-pixel minimum. The sprite is the shape's own size:
  // the ramp stays centred on the edge, and its outer half is clipped where the shape meets the
  // sprite's sides.
  float overallSizeValue = max(max(shapeSizeValue, 1.0), imageSizeValue);

  // Outlined: scale the drawn core (a shape is never under a pixel) to the ring size, then add
  // ramp room on both sides.
  if (isOutlined > 0.0) {
    overallSizeValue = POINT_RING_SCALE * max(max(shapeSizeValue, 1.0), imageSizeValue) + 2.0 * EDGE_RAMP_PX;
  }
  // Clamp to the hardware limit; the fragment shader preserves the shape size.
  overallSizeValue = min(overallSizeValue, maxPointSize * ratio);

  gl_PointSize = overallSizeValue;

  // Pass size information to fragment shader
  shapeSize = shapeSizeValue;
  imageSizeVarying = imageSizeValue;
  overallSize = overallSizeValue;

  shapeColor = pointColor;
  pointShape = shape;

  resolvedRingColor = ringDefaultColor;
  if (isOutlined > 0.0) {
#ifdef POINT_RING_COLORS
    if (!any(isnan(pointRingColor))) resolvedRingColor = pointRingColor;
    else
#endif
    if (ringDefaultShade != 2.0) {
      resolvedRingColor = vec4(shadeColor(pointColor.rgb, ringDefaultShade, ringContrast), 1.0);
    }
  }

  // Adjust color of greyed-out points
  if (isGreyedOut > 0.0) {
    if (greyoutColor[0] != -1.0) {
      shapeColor = greyoutColor;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65;

      if (isDarkenGreyout > 0.0) {
        shapeColor.rgb = mix(shapeColor.rgb, vec3(0.2), blendFactor);
      } else {
        shapeColor.rgb = mix(shapeColor.rgb, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }
  }

#ifdef POINT_STROKE
  // Stroke: the per-point channels have their own transition properties, so a stroke change
  // never restarts the fill's transition (whose source buffer holds older colors) and vice versa.
  float strokeWidth = animateStrokeWidths > 0.0
    ? mix(resolveStrokeWidth(sourceStrokeWidth), resolveStrokeWidth(targetStrokeWidth), transitionProgress)
    : resolveStrokeWidth(targetStrokeWidth);
  // Capped at STROKE_MAX_DEPTH of the shape's depth (shapeGeometry module): a small point keeps
  // a narrower band and its fill, and the band never switches off as a point shrinks.
  strokeWidthPx = min(max(strokeWidth, 0.0) * ratio, shapeSizeValue * 0.5 * shapeInradius(shape) * STROKE_MAX_DEPTH);
  strokeColor = vec4(0.0);
  if (strokeWidthPx > 0.0) {
    strokeColor = animateStrokeColors > 0.0
      ? mix(resolveStrokeColor(sourceStrokeColor, shapeColor.rgb, isGreyedOut),
            resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut), transitionProgress)
      : resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut);
  }
#endif

  if (!hasImage) {
    imageAtlasUV = vec4(-1.0);
  } else {
    int atlasTexSize = int(imageAtlasCoordsTextureSize);
    int atlasCoordIndex = int(imageIndex);
    ivec2 atlasTexel = ivec2(atlasCoordIndex % atlasTexSize, atlasCoordIndex / atlasTexSize);
    vec4 atlasCoords = texelFetch(imageAtlasCoords, atlasTexel, 0);
    imageAtlasUV = atlasCoords;
  }
}
`;var Ic=`
vec3 srgbToLinear(vec3 c) {
  vec3 lo = c / 12.92;
  vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
  return mix(lo, hi, step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(0.0031308, c));
}

vec3 linearToOklab(vec3 c) {
  const mat3 rgbToLms = mat3(
    0.4122214708, 0.2119034982, 0.0883024619,
    0.5363325363, 0.6806995451, 0.2817188376,
    0.0514459929, 0.1073969566, 0.6299787005
  );
  const mat3 lmsToLab = mat3(
     0.2104542553,  1.9779984951,  0.0259040371,
     0.7936177850, -2.4285922050,  0.7827717662,
    -0.0040720468,  0.4505937099, -0.8086757660
  );
  vec3 lms = rgbToLms * c;
  lms = sign(lms) * pow(abs(lms), vec3(1.0 / 3.0)); // cube root, safe for tiny negatives
  return lmsToLab * lms;
}

vec3 oklabToLinear(vec3 lab) {
  const mat3 labToLms = mat3(
    1.0,           1.0,           1.0,
    0.3963377774, -0.1055613458, -0.0894841775,
    0.2158037573, -0.0638541728, -1.2914855480
  );
  const mat3 lmsToRgb = mat3(
     4.0767416621, -1.2684380046, -0.0041960863,
    -3.3077115913,  2.6097574011, -0.7034186147,
     0.2309699292, -0.3413193965,  1.7076147010
  );
  vec3 lms = labToLms * lab;
  return lmsToRgb * (lms * lms * lms);
}

vec3 srgbToOklab(vec3 srgb) { return linearToOklab(srgbToLinear(srgb)); }
vec3 oklabToSrgb(vec3 lab) { return linearToSrgb(oklabToLinear(lab)); }

bool isInSrgbGamut(vec3 linear) {
  const float eps = 1e-4;
  return all(greaterThanEqual(linear, vec3(-eps))) && all(lessThanEqual(linear, vec3(1.0 + eps)));
}

// Gamut mapping that keeps lightness and hue: scale chroma down until the color fits in
// sRGB. The grey axis (chroma 0) is always in gamut for L in 0..1, so the bisection always
// converges; 8 steps give a chroma scale accurate to 1/256.
vec3 oklabClampChroma(vec3 lab) {
  lab.x = clamp(lab.x, 0.0, 1.0);
  if (isInSrgbGamut(oklabToLinear(lab))) return lab;
  float lo = 0.0;
  float hi = 1.0;
  for (int i = 0; i < 8; i++) {
    float mid = 0.5 * (lo + hi);
    if (isInSrgbGamut(oklabToLinear(vec3(lab.x, lab.yz * mid)))) lo = mid; else hi = mid;
  }
  return vec3(lab.x, lab.yz * lo);
}
`;var wS={name:`oklab`,vs:Ic,fs:Ic};var TS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointSize;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInRectUniforms {
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  mat4 transformationMatrix;
  vec2 rect0;
  vec2 rect1;
  float scalePointsOnZoom;
  float maxPointSize;
  float centerOnly;
} findPointsInRect;

#define sizeScale findPointsInRect.sizeScale
#define worldOrigin findPointsInRect.worldOrigin
#define screenSize findPointsInRect.screenSize
#define ratio findPointsInRect.ratio
#define transformationMatrix findPointsInRect.transformationMatrix
#define rect0 findPointsInRect.rect0
#define rect1 findPointsInRect.rect1
#define scalePointsOnZoom findPointsInRect.scalePointsOnZoom
#define maxPointSize findPointsInRect.maxPointSize
#define centerOnly findPointsInRect.centerOnly
#else
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform mat3 transformationMatrix;
uniform vec2 rect0;
uniform vec2 rect1;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float centerOnly;
#endif

out vec4 fragColor;

// Base selection diameter with the draw shader's one-device-pixel floor.
// Uses target sizes, excludes outline rings, and returns CSS pixels like rect0/rect1.
float pointSizeF(float size) {
  return max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points \u2014 never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 pSize = texelFetch(pointSize, pointTexel, 0);
  float size = pSize.r * sizeScale;
  // A size of 0 draws nothing (draw-points.vert), so it is not selectable either.
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  vec2 closest = clamp(screenPos, rect0, rect1);
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  if (centerOnly > 0.5) {
    fragColor.r = float(all(equal(screenPos, closest)));
    return;
  }

  vec2 delta = screenPos - closest;
  float radius = 0.5 * pointSizeF(size);

  bool overlaps = pSize.g > 0.5
    ? all(lessThanEqual(abs(delta), vec2(radius * SQUARE_HALF_SIZE)))
    : dot(delta, delta) <= radius * radius;
  if (overlaps) {
    fragColor.r = 1.0;
  }
}
`;var CS=`#version 300 es
#ifdef GL_ES
precision highp float;
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D polygonPathTexture; // Segment endpoints in XY and ZW
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointSize;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInPolygonUniforms {
  vec2 worldOrigin;
  vec2 screenSize;
  mat4 transformationMatrix;
  float polygonPathLength;
  float sizeScale;
  float ratio;
  float scalePointsOnZoom;
  float maxPointSize;
  vec2 polygonBounds0;
  vec2 polygonBounds1;
  float centerOnly;
} findPointsInPolygon;

#define worldOrigin findPointsInPolygon.worldOrigin
#define screenSize findPointsInPolygon.screenSize
#define transformationMatrix findPointsInPolygon.transformationMatrix
#define polygonPathLength int(findPointsInPolygon.polygonPathLength)
#define sizeScale findPointsInPolygon.sizeScale
#define ratio findPointsInPolygon.ratio
#define scalePointsOnZoom findPointsInPolygon.scalePointsOnZoom
#define maxPointSize findPointsInPolygon.maxPointSize
#define polygonBounds0 findPointsInPolygon.polygonBounds0
#define polygonBounds1 findPointsInPolygon.polygonBounds1
#define centerOnly findPointsInPolygon.centerOnly
#else
uniform vec2 polygonBounds0;
uniform vec2 polygonBounds1;
uniform float centerOnly;
uniform float sizeScale;
uniform float ratio;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform int polygonPathLength;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 fragColor;

// Separating-axis test for a segment and an axis-aligned square.
// Includes endpoints, tangency and zero-length segments.
bool segmentTouchesSquare(vec2 a, vec2 b, vec2 center, float halfSize) {
  // Work relative to the center so even a very narrow edge preserves its endpoints.
  vec2 start = a - center;
  vec2 end = b - center;
  if (any(greaterThan(min(start, end), vec2(halfSize))) ||
      any(lessThan(max(start, end), vec2(-halfSize)))) return false;
  vec2 edge = abs(b - a);
  return abs(start.x * end.y - start.y * end.x) <= halfSize * (edge.x + edge.y);
}

// Edge intersection or center containment by ray casting.
bool overlapsPolygon(vec2 point, float extent, bool square, highp sampler2D pathTexture, int pathLength) {
  bool inside = false;
  int width = textureSize(pathTexture, 0).x;
  ivec2 texel = ivec2(0);

  for (int i = 0; i < pathLength; i++) {
    
    // Advance the row-major cursor without per-edge integer division/modulo.
    vec4 segment = texelFetch(pathTexture, texel, 0);
    texel.x++;
    if (texel.x == width) {
      texel.x = 0;
      texel.y++;
    }
    vec2 pi = segment.xy;
    vec2 pj = segment.zw;
    
    // A circle touches an edge when its centre is within its radius of
    // the nearest point on that segment. Repeated vertices are valid.
    if (square) {
      if (segmentTouchesSquare(pi, pj, point, extent)) return true;
    } else {
      vec2 edge = pj - pi;
      float lengthSquared = dot(edge, edge);
      float t = lengthSquared > 0.0 ? clamp(dot(point - pi, edge) / lengthSquared, 0.0, 1.0) : 0.0;
      vec2 delta = point - (pi + t * edge);
      if (dot(delta, delta) <= extent * extent) return true;
    }

    if (((pi.y > point.y) != (pj.y > point.y)) &&
        (point.x < (pj.x - pi.x) * (point.y - pi.y) / (pj.y - pi.y) + pi.x)) {
      inside = !inside;
    }
  }
  
  return inside;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points \u2014 never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 footprint = texelFetch(pointSize, pointTexel, 0);
  float size = footprint.r * sizeScale;
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  // A square with zero half-width tests whether the center lies on an edge.
  bool center = centerOnly > 0.5;
  bool square = center || footprint.g > 0.5;
  float radius = center ? 0.0
    : 0.5 * max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
  float extent = square ? radius * SQUARE_HALF_SIZE : radius;

  // Convert to screen coordinates for polygon check
  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  
  // Only points whose footprints reach the polygon's bounds need to scan
  // its edges. Strict comparisons preserve tangency at the bounds.
  if (any(lessThan(screenPos + extent, polygonBounds0)) ||
      any(greaterThan(screenPos - extent, polygonBounds1))) return;

  if (overlapsPolygon(screenPos, extent, square, polygonPathTexture, polygonPathLength)) {
    fragColor.r = 1.0;
  }
}
`;var AS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define width drawHighlighted.width
#else
uniform float width;
uniform float pixelRatio;
#endif

in vec2 vertexPosition;
in float pointOpacity;
in vec3 rgbColor;
flat in float ringRadiusPx;
flat in float quadHalfPx;

out vec4 fragColor;

// Ring band [sqrt(width) \xD7 R, R], R the outer radius in device px (\`width\` is the inner
// edge as a squared radius). Core at least EDGE_RAMP_PX wide, centred on the band, ramp
// centred on both edges. A ring is an interface mark: thinner than the ramp it is widened
// at full alpha, not dimmed.
void main () {
  float rPx = length(vertexPosition) * quadHalfPx;
  float innerPx = sqrt(width) * ringRadiusPx;
  float centrePx = (ringRadiusPx + innerPx) * 0.5;
  float halfCorePx = max(ringRadiusPx - innerPx, EDGE_RAMP_PX) * 0.5;
  float ring = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - centrePx) - halfCorePx);
  fragColor = vec4(rgbColor, ring * pointOpacity);
}`;var _S=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define sourceSize drawHighlighted.sourceSize
#define targetSize drawHighlighted.targetSize
#define imageSize drawHighlighted.imageSize
#define pixelRatio drawHighlighted.pixelRatio
#define transformationMatrix drawHighlighted.transformationMatrix
#define pointsTextureSize drawHighlighted.pointsTextureSize
#define sizeScale drawHighlighted.sizeScale
#define worldOrigin drawHighlighted.worldOrigin
#define screenSize drawHighlighted.screenSize
#define scalePointsOnZoom drawHighlighted.scalePointsOnZoom
#define pointIndex drawHighlighted.pointIndex
#define maxPointSize drawHighlighted.maxPointSize
#define color drawHighlighted.color
#define universalPointOpacity drawHighlighted.universalPointOpacity
#define greyoutOpacity drawHighlighted.greyoutOpacity
#define isDarkenGreyout drawHighlighted.isDarkenGreyout
#define backgroundColor drawHighlighted.backgroundColor
#define greyoutColor drawHighlighted.greyoutColor
#define animatePositions drawHighlighted.animatePositions
#define transitionProgress drawHighlighted.transitionProgress
#define animateSizes drawHighlighted.animateSizes
#define pointDefaultSize drawHighlighted.pointDefaultSize
#else
uniform float sourceSize;
uniform float targetSize;
uniform float imageSize;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float scalePointsOnZoom;
uniform float pointIndex;
uniform float maxPointSize;
uniform vec4 color;
uniform float universalPointOpacity;
uniform float greyoutOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform vec4 greyoutColor;
uniform float animatePositions;
uniform float transitionProgress;
uniform float animateSizes;
uniform float pointDefaultSize;
uniform float width;
uniform float pixelRatio;
#endif
out vec2 vertexPosition;
out float pointOpacity;
out vec3 rgbColor;
// Ring outer radius and quad half-size, device px: the ring plus a full ramp per side.
flat out float ringRadiusPx;
flat out float quadHalfPx;

// The drawn size (draw-points.vert), so the ring follows it. The sizes are uniforms here.
float calculatePointSize(float pointSize) {
  return pointSizePx(pointSize, pixelRatio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

void main () {
  vertexPosition = vertexCoord;

  int pointTexSize = int(pointsTextureSize);
  int pointLinearIndex = int(pointIndex);
  // Integer % and / are undefined on a negative or zero operand, and pointIndex
  // defaults to -1 (no point highlighted). Nothing to draw in that case anyway.
  if (pointLinearIndex < 0 || pointTexSize <= 0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  ivec2 pointTexel = ivec2(pointLinearIndex % pointTexSize, pointLinearIndex / pointTexSize);

  // Exit ramp (exit-ramp.glsl), the sprite's: drop the ring only once the point is fully
  // gone, so it stays on the body while that fades out or in.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  rgbColor = color.rgb;
  pointOpacity = color.a * universalPointOpacity;
  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  if (greyoutStatus.r > 0.0) {
    if (greyoutColor[0] != -1.0) {
      rgbColor = greyoutColor.rgb;
      pointOpacity = greyoutColor.a;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
      
      if (isDarkenGreyout > 0.0) {
        // Darken the color
        rgbColor = mix(rgbColor, vec3(0.2), blendFactor);
      } else {
        // Lighten the color
        rgbColor = mix(rgbColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }

    if (greyoutOpacity != -1.0) {
      pointOpacity *= greyoutOpacity;
    }
  }

  // The sprite's footprint this frame: its size by the shared rule (exit-ramp.glsl), and
  // the image size (0 for a point without an image) when larger.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  float footprint = max(calculatePointSize(pointSize * sizeScale), calculatePointSize(imageSize * sizeScale));

  // A size of 0 draws nothing (draw-points.vert culls the sprite), so it has no ring; the
  // quad below is never narrower than the ramp.
  if (footprint <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Ring radius from the drawn core, device px: a shape under a device pixel is drawn as one.
  ringRadiusPx = max(footprint, 1.0) * POINT_RING_SCALE * 0.5;
  quadHalfPx = ringRadiusPx + EDGE_RAMP_PX;
  float radius = quadHalfPx / pixelRatio / transformationMatrix[0][0];

  // Calculate point position in screen space
  vec2 a = pointPosition.xy;
  vec2 b = pointPosition.xy + vec2(0.0, radius);
  vec2 xBasis = b - a;
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
  vec2 pointPositionInScreenSpace = a + xBasis * vertexCoord.x + yBasis * radius * vertexCoord.y;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPositionInScreenSpace - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}`;var IS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  // Circular sprite: hover is radius-based, like the rendered point shape.
  vec2 fromCenter = 2.0 * gl_PointCoord - 1.0;
  if (dot(fromCenter, fromCenter) > 1.0) discard;
  fragColor = rgba;
}
`;var RS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

// Fills the screen-space picking buffer: every point rasterizes its sprite at
// its projected screen position, carrying [index, x, y] to the fragment shader.
// Hover detection then only reads a small window of this buffer under the
// cursor \u2014 it never has to touch the point set again until the scene changes
// (see Points.updatePickingBuffer / Graph.findHoveredItem).
//
// The two-pass highlight priority mirrors the draw order: greyed first, then
// highlighted (top-most wins), since later points overwrite earlier ones with
// the depth test off.

in vec2 pointIndices;
in float size;
in float imageSize;
in float imageIndex;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillPickingBufferUniforms {
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  float pickingPixelRatio;
  mat4 transformationMatrix;
  float scalePointsOnZoom;
  float maxPointSize;
  float skipHighlighted;
  float skipGreyed;
  float pointDefaultSize;
  float hasImages;
  float imageCount;
} fillPickingBuffer;

#define pointsTextureSize fillPickingBuffer.pointsTextureSize
#define sizeScale fillPickingBuffer.sizeScale
#define worldOrigin fillPickingBuffer.worldOrigin
#define screenSize fillPickingBuffer.screenSize
#define ratio fillPickingBuffer.ratio
#define pickingPixelRatio fillPickingBuffer.pickingPixelRatio
#define transformationMatrix fillPickingBuffer.transformationMatrix
#define scalePointsOnZoom fillPickingBuffer.scalePointsOnZoom
#define maxPointSize fillPickingBuffer.maxPointSize
#define skipHighlighted fillPickingBuffer.skipHighlighted
#define skipGreyed fillPickingBuffer.skipGreyed
#define pointDefaultSize fillPickingBuffer.pointDefaultSize
#define hasImages fillPickingBuffer.hasImages
#define imageCount fillPickingBuffer.imageCount
#else
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform float pickingPixelRatio;
uniform mat3 transformationMatrix;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float pointDefaultSize;
uniform float hasImages;
uniform float imageCount;
#endif

out vec4 rgba;

// Keep tiny points pickable: below this sprite footprint (in picking-buffer
// pixels) a point could fall between the buffer's texels.
const float minPickingSize = 2.0;

// The drawn size (draw-points.vert), so the pickable footprint is the rendered point.
float calculatePointSize(float size, float pxPerUnit) {
  return pointSizePx(size, ratio, pxPerUnit, scalePointsOnZoom, maxPointSize);
}

void main() {
  // Fully clipped: a skipped point must not rasterize anywhere in the buffer.
  rgba = vec4(-1.0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 1.0;

  ivec2 pointTexel = ivec2(pointIndices);

  // Skip absent (faded-out) points so hover never lands on a removed one. Their
  // size/position may still look hittable mid-fade (only alpha faded), so the exit
  // status is the reliable signal. exit.G = current absence.
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) return;

  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  float isHighlighted = (greyoutStatus.r == 0.0) ? 1.0 : 0.0;

  if (skipHighlighted > 0.0 && isHighlighted > 0.0) return;
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) return;

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  float pxPerUnit = transformationMatrix[0][0];
  vec2 ndc = finalPosition.xy;

  // Resolve a NaN size at read time. The absent-point guard above already returned,
  // so a NaN here means "use the config default".
  float resolvedSize = isnan(size) ? pointDefaultSize : size;

  // Same footprint as draw-points.vert: the image size counts only for a point
  // that draws an image.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(resolvedSize * sizeScale, pxPerUnit);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale, pxPerUnit) : 0.0;
  // A size of 0 draws nothing (draw-points.vert), so it is not hoverable either.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) return;

  // Device px \u2192 CSS px \u2192 picking-buffer px (the buffer is smaller than the screen)
  float spriteSize = max(shapeSizeValue, imageSizeValue) / ratio * pickingPixelRatio;

  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, pointPosition.rg, 0.0);
  gl_PointSize = max(spriteSize, minPickingSize);
  // 2D: later points overwrite earlier ones (depth test off), matching draw order.
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`;var DS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`;var LS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledPointsUniforms {
  float pointsTextureSize;
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
} fillSampledPoints;

#define pointsTextureSize fillSampledPoints.pointsTextureSize
#define transformationMatrix fillSampledPoints.transformationMatrix
#define worldOrigin fillSampledPoints.worldOrigin
#define screenSize fillSampledPoints.screenSize
#else
uniform float pointsTextureSize;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Keep absent (faded-out) points out of the sample. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    rgba = vec4(0.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, 1.0, pointPosition.xy);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}`;var zS=`#version 300 es
#ifdef GL_ES
precision highp float;
// isFiniteVector reads the exponent bits of a 32-bit float.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D velocity;
uniform highp sampler2D pinnedStatusTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform updatePositionUniforms {
  float friction;
  float maxStep;
} updatePosition;

#define friction updatePosition.friction
#define maxStep updatePosition.maxStep
#else
uniform float friction;
uniform float maxStep;
#endif

out vec4 fragColor;

// Neither component is NaN or an infinity. Read from the exponent bits, as the
// data bounds do (reduce-bounds-buckets.frag): ANGLE's Metal backend compiles
// with fast math, which may assume no NaNs and fold a comparison-based test
// away. Only ever applied to a value loaded from a texture, which a compiler
// cannot assume to be finite.
bool isFiniteVector(vec2 v) {
  uvec2 exponent = floatBitsToUint(v) & 0x7f800000u;
  return all(notEqual(exponent, uvec2(0x7f800000u)));
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 pointVelocity = texelFetch(velocity, pointTexel, 0);

  // Check if point is pinned
  // pinnedStatusTexture has the same size and layout as positionsTexture
  // Each pixel corresponds to a point: red channel > 0.5 means the point is pinned
  vec4 pinnedStatus = texelFetch(pinnedStatusTexture, pointTexel, 0);
  
  // If pinned, don't update position
  if (pinnedStatus.r > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // If absent (current absence = exit.G), leave it untouched \u2014 don't integrate
  // it (a NaN position plus a step is still NaN, and the point must keep it).
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // Positions are not bounded: a layout grows as far as its forces take it, and
  // \`spaceSize\` only places the world origin. What is bounded is one sub-step.
  //
  // A non-finite velocity is dropped \u2014 the point does not move this sub-step.
  // There is no direction in a NaN or an infinity to keep, and integrating one
  // would leave the position non-finite for good, and with it, through the
  // many-body and collision sums, every other point's forces. This, not the
  // length bound below, is what guards against a diverged force: positions
  // start finite (an infinite input coordinate is placed on the space's edge
  // when it is uploaded) and a finite step keeps them finite.
  if (!isFiniteVector(pointVelocity.rg)) {
    fragColor = pointPosition;
    return;
  }

  // A step longer than maxStep is shortened to maxStep, keeping its direction.
  // maxStep is the width of the space: the per-axis ceiling the position clamp
  // this replaces implied, since neither coordinate of a point inside the space
  // could move further than that in one sub-step (a diagonal step of that size
  // is \u221A2 longer and is shortened here; no settling layout takes one). It is
  // not a stability bound \u2014 a 4096-unit step contains nothing \u2014 only a ceiling
  // on how far one runaway sub-step throws a point.
  //
  // The step is velocity \xD7 friction (at most 1). Its length is never more than
  // \u221A2 times its largest component, so only a step whose largest component
  // exceeds half of maxStep can be too long, and only those take the length \u2014
  // off a direction scaled to that component, so it cannot overflow however
  // large a finite velocity is. The step itself is formed only on the common
  // path below, exactly as it always was, so a step whose largest component is
  // at most half of maxStep \u2014 every step of a settling layout \u2014 moves a point by
  // the same bits as before. A step past that half that still fits the bound
  // takes the same path, but a compiler may then fuse its friction and position
  // update into one rounding (ANGLE's Metal backend does): a last-bit
  // difference, and only on steps of thousands of units.
  float largestVelocity = max(abs(pointVelocity.r), abs(pointVelocity.g));
  float largest = largestVelocity * abs(friction);
  if (largest > 0.5 * maxStep) {
    // Brought below 1e30 before dividing by its largest component: under fast
    // math a division by a value past 2^126 can go through its reciprocal, a
    // denormal, flushed to zero \u2014 and the direction with it.
    vec2 scaled = largestVelocity > 1.0e30 ? pointVelocity.rg * 1.0e-30 : pointVelocity.rg;
    vec2 direction = scaled / max(abs(scaled.x), abs(scaled.y)) * sign(friction);
    float directionLength = length(direction); // 1 \u2026 \u221A2
    if (largest > maxStep / directionLength) {
      pointPosition.rg += direction * (maxStep / directionLength);
      fragColor = pointPosition;
      return;
    }
  }

  // Friction
  pointVelocity.rg *= friction;

  pointPosition.rg += pointVelocity.rg;

  fragColor = pointPosition;
}
`;var FS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D sourceTexture;
uniform highp sampler2D targetTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform interpolatePositionUniforms {
  float progress;
} interpolatePosition;

#define progress interpolatePosition.progress
#else
uniform float progress;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 source = texelFetch(sourceTexture, pointTexel, 0);
  vec4 target = texelFetch(targetTexture, pointTexel, 0);
  // NaN means absent (ingest normalizes half-NaN to full-NaN, so checking one
  // channel suffices). Hold the real side so the point stays put while it fades,
  // never interpolating to/from NaN:
  //   \xB7 exiting  (target NaN): freeze at source.
  //   \xB7 entering (source NaN): appear at target (no slide in from NaN).
  vec2 src = isnan(source.r) ? target.rg : source.rg;
  vec2 tgt = isnan(target.r) ? src : target.rg;
  vec2 position = mix(src, tgt, progress);
  fragColor = vec4(position, source.b, 1.0);
}
`;var ES=`#version 300 es
#ifdef GL_ES
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 \u2014
// point indices go far higher.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D trackedIndices;

out vec4 fragColor;

void main() {
  ivec2 trackedTexel = ivec2(gl_FragCoord.xy);

  // The table holds raw point indices (-1 = unused slot). The texel is derived
  // here, from the width the positions texture has right now \u2014 the grid relayouts
  // when the point count changes, so a texel computed at bake time would keep
  // addressing the old layout. textureSize() is valid here because this shader
  // samples positionsTexture itself.
  float index = texelFetch(trackedIndices, trackedTexel, 0).r;
  if (index < 0.0) discard;

  int i = int(index);
  int w = textureSize(positionsTexture, 0).x;
  // An index past the point count fetches out of range and yields zeros; the
  // CPU readback owns range validation and drops such entries.
  vec4 pointPosition = texelFetch(positionsTexture, ivec2(i % w, i / w), 0);

  fragColor = vec4(pointPosition.rg, 1.0, 1.0);
}
`;var MS=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform dragPointUniforms {
  vec2 mousePos;
  float index;
} dragPoint;

#define mousePos dragPoint.mousePos
#define index dragPoint.index
#else
uniform vec2 mousePos;
uniform float index;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  // Check if a point is being dragged
  if (index >= 0.0 && index == pointPosition.b) {
    pointPosition.rg = mousePos.rg;
  }

  fragColor = pointPosition;
}`;function NS(t,e=16384){if(!(t!=null&&t.length))return null;let i=0;for(let u of t){let d=Math.max(u.width,u.height);d>i&&(i=d)}if(i===0)return console.warn(`Invalid image dimensions: all images have zero width or height`),null;let n=i,o=Math.ceil(Math.sqrt(t.length)),r=o*i,s=1;r>e&&(s=e/r,i=Math.max(1,Math.floor(i*s)),r=Math.max(1,Math.floor(r*s)),console.warn(`\u{1F5BC}\uFE0F  Atlas scaling required: Original size ${(n*o).toLocaleString()}px exceeds WebGL limit ${e.toLocaleString()}px. Scaling down to ${r.toLocaleString()}px (${Math.round(s*100)}% of original quality)`));let a=new Uint8Array(r*r*4).fill(0),l=new Float32Array(o*o*4).fill(-1);for(let[u,d]of t.entries()){let c=d.width,h=d.height;if(c===0||h===0)continue;let p=Math.min(1,i/Math.max(c,h)),m=Math.floor(c*p),S=Math.floor(h*p),C=Math.floor(u/o),P=u%o*i,R=C*i;l[u*4]=P/r,l[u*4+1]=R/r,l[u*4+2]=(P+m)/r,l[u*4+3]=(R+S)/r;for(let T=0;T<S;T++)for(let v=0;v<m;v++){let y=Math.floor(v*(c/m)),w=(Math.floor(T*(h/S))*c+y)*4,_=((R+T)*r+(P+v))*4;a[_]=d.data[w]??0,a[_+1]=d.data[w+1]??0,a[_+2]=d.data[w+2]??0,a[_+3]=d.data[w+3]??255}}return{atlasData:a,atlasSize:r,atlasCoords:l,atlasCoordsSize:o}}function go(t,e){return t===1/0?e:t===-1/0?0:t}function BS(t,e,i,n){let o=new Float32Array(e*e*4);if(!t)return o;for(let r=0;r<i;++r){let s=Ee(t,r);o[r*4+0]=s?NaN:go(t[r*2+0],n),o[r*4+1]=s?NaN:go(t[r*2+1],n),o[r*4+2]=r}return o}function OS(t,e,i,n,o){let r=new Float32Array(o*o*4);for(let s=0;s<i;s+=1)r[s*4+0]=t[s*4+0],r[s*4+1]=t[s*4+1],r[s*4+2]=s;for(let s=i;s<n;s+=1)r[s*4+0]=e[s*4+0],r[s*4+1]=e[s*4+1],r[s*4+2]=s;return r}var jc={blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`};var Rc=r$1(r$1({},K),jc);var US=s$1(r$1({},K),{blend:!1,depthWriteEnabled:!0,depthCompare:`less`});var GS=s$1(r$1(r$1({},K),jc),{depthCompare:`less`});var Dc={EXIT_DEFAULT_SIZE:Ut(Ks),EXIT_DEFAULT_COLOR_CHANNEL:Ut(Qs),EDGE_RAMP_PX:Ut(Oc),POINT_RING_SCALE:Ut(Sy)};function Lc(t){return Number.isFinite(t)?t:Te.simulationFriction}var js=class extends Be{constructor(){super(...arguments),this.isPickingBufferStale=!0,this.imageCount=0,this.positionVersion=0,this.pointListVersion=0,this.stepVersion=0,this.drawnSizeVersion=0,this.areClusterCentroidsUpToDate=!1,this.hasAnyAbsentPoint=!1,this.pointListCount=0,this.trackers=/* @__PURE__ */ new Set,this.isSampledReadbackWanted=!1,this.sampledOrderVersion=0,this.isSizeTextureStale=!0,this.isDrawnSizeTextureStale=!0,this.polygonPathLength=0,this.polygonBounds0=[0,0],this.polygonBounds1=[0,0],this.isOcclusionCullingActive=!1,this.transitionProgress=1,this.shouldAnimatePointColors=!1,this.shouldAnimatePointSizes=!1,this.shouldAnimateStrokeColors=!1,this.shouldAnimateStrokeWidths=!1,this.isStrokeCompiled=!1,this.isRingColorCompiled=!1,this.shouldAnimatePointPositions=!1}get hasPendingPickReadback(){var e;return((e=this.pickingReadback)==null?void 0:e.inFlight)??!1}get hasPendingTrackedReadback(){for(let e of this.trackers)if(e.hasPendingReadback)return!0;return!1}get hasPendingSampledReadback(){var e;return this.isSampledReadbackWanted||(((e=this.sampledReadback)==null?void 0:e.inFlight)??!1)}get isReadbackPending(){var e,i;if((e=this.pickingReadback)!=null&&e.isPending||(i=this.sampledReadback)!=null&&i.isPending)return!0;for(let n of this.trackers)if(n.isReadbackPending)return!0;return!1}get isStrokeWanted(){return this.data.hasPointStroke}get isStrokeVariantWanted(){var e,i;let n=((e=this.transition)==null?void 0:e.isActiveFor(ie.PointStrokeWidths))===!0||((i=this.transition)==null?void 0:i.isActiveFor(ie.PointStrokeColors))===!0;return this.isStrokeWanted||this.isStrokeCompiled&&n}cancelPendingReadbacks(){var e;this.discardPendingPick(),(e=this.sampledReadback)==null||e.cancel(),this.isSampledReadbackWanted=!1;for(let i of this.trackers)i.cancelReadback()}updatePositions(){var e,i;this.resetSampledReadback();let{device:n,store:o,data:r,config:{rescalePositions:s,enableSimulation:a}}=this,{pointsTextureSize:l}=o;if(!l||!r.pointPositions||r.pointsNumber===void 0)return this.releaseStatusState(),this.pointListCount!==0&&(this.pointListCount=0,this.pointListVersion++),!1;let u=s;s===void 0&&!a&&(u=!0),this.shouldSkipRescale&&(u=!1),u?this.rescaleInitialNodePositions():this.shouldSkipRescale||(this.scaleX=void 0,this.scaleY=void 0),this.shouldSkipRescale=void 0;let d=r.sourcePointsNumber,c=r.targetPointsNumber,h=d===c,p=((e=this.transition)==null?void 0:e.isPendingFor(ie.Positions))===!0&&(((i=this.transition)==null?void 0:i.duration)??this.config.transitionDuration)>0&&!!this.currentPositionTexture,m=BS(r.pointPositions,l,c,o.infiniteInputEdge),S;if(p&&(this.createTransitionResources(),this.sourcePositionTexture&&this.targetPositionTexture)){if(h){let R=this.currentPositionTexture;if(R&&!R.destroyed){let T=this.device.createCommandEncoder();T.copyTextureToTexture({sourceTexture:R,destinationTexture:this.sourcePositionTexture,width:l,height:l}),this.device.submit(T.finish())}}else if(this.currentPositionFbo)S=OS(Me(n,this.currentPositionFbo),m,Math.min(d,c),c,l),this.writePositionTexture(this.sourcePositionTexture,S,l);else this.writePositionTexture(this.sourcePositionTexture,m,l);this.writePositionTexture(this.targetPositionTexture,m,l)}this.ensurePositionTextures(l),p?S&&(this.writePositionTexture(this.currentPositionTexture,S,l),this.writePositionTexture(this.previousPositionTexture,S,l)):(this.writePositionTexture(this.currentPositionTexture,m,l),this.writePositionTexture(this.previousPositionTexture,m,l)),this.areClusterCentroidsUpToDate=!1,this.markPositionsChanged(),!this.searchTexture||this.searchTexture.width!==l||this.searchTexture.height!==l?(this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchTexture=n.createTexture({width:l,height:l,format:`rgba32float`}),this.searchTexture.copyImageData({data:m,bytesPerRow:Y(`rgba32float`,l),mipLevel:0,x:0,y:0}),this.searchFbo=n.createFramebuffer({width:l,height:l,colorAttachments:[this.searchTexture]})):this.searchTexture.copyImageData({data:m,bytesPerRow:Y(`rgba32float`,l),mipLevel:0,x:0,y:0}),this.isPickingBufferStale=!0,this.discardPendingPick();let C=Qi(o.pointsTextureSize),P=C.byteLength;return!this.drawPointIndices||this.drawPointIndices.byteLength!==P?(this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=n.createBuffer({data:C,usage:y.VERTEX|y.COPY_DST})):this.drawPointIndices.write(C),this.drawCommand&&this.drawCommand.setAttributes({pointIndices:this.drawPointIndices}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({pointIndices:this.drawPointIndices}),this.updateRenderOrder(),!this.hoveredPointIndices||this.hoveredPointIndices.byteLength!==P?(this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=n.createBuffer({data:C,usage:y.VERTEX|y.COPY_DST})):this.hoveredPointIndices.write(C),!this.sampledPointIndices||this.sampledPointIndices.byteLength!==P?(this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=n.createBuffer({data:C,usage:y.VERTEX|y.COPY_DST})):this.sampledPointIndices.write(C),this.fillSampledPointsFboCommand&&this.fillSampledPointsFboCommand.setAttributes({pointIndices:this.sampledPointIndices}),this.updatePointStatus(),this.updatePinnedStatus(),this.updateExit(),this.updateSampledPointsGrid(),p||this.gatherTrackers(),p}initPrograms(){var e,i,n;let{device:o,config:r,store:s,data:a}=this;(!this.imageAtlasCoordsTexture||!this.imageAtlasTexture)&&this.createAtlas(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),this.pointStatusTexture||this.updatePointStatus(),r.enableSimulation&&this.ensureUpdatePositionProgram(),this.dragPointVertexCoordBuffer||(this.dragPointVertexCoordBuffer=o.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.dragPointUniformStore||(this.dragPointUniformStore=new Rr$1(o,{dragPointUniforms:{uniformTypes:{mousePos:`vec2<f32>`,index:`f32`},defaultUniforms:{mousePos:ue(s.mousePosition,[0,0]),index:((e=s.hoveredPoint)==null?void 0:e.index)??-1}}})),this.dragPointCommand||(this.dragPointCommand=new Z(o,{fs:MS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.dragPointVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{dragPointUniforms:this.dragPointUniformStore.getManagedUniformBuffer(`dragPointUniforms`)},parameters:K})),this.drawUniformStore||(this.drawUniformStore=new Rr$1(o,{drawVertexUniforms:{uniformTypes:{ratio:`f32`,transformationMatrix:`mat4x4<f32>`,pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,greyoutColor:`vec4<f32>`,backgroundColor:`vec4<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,isDarkenGreyout:`f32`,skipHighlighted:`f32`,skipGreyed:`f32`,hasImages:`f32`,imageCount:`f32`,imageAtlasCoordsTextureSize:`f32`,transitionProgress:`f32`,animateColors:`f32`,animateSizes:`f32`,animatePositions:`f32`,pointDefaultColor:`vec4<f32>`,pointDefaultSize:`f32`,pointsNumber:`f32`,strokeContrast:`f32`,strokeDefaultShade:`f32`,strokeDefaultWidth:`f32`,strokeDefaultColor:`vec4<f32>`,animateStrokeColors:`f32`,animateStrokeWidths:`f32`,ringDefaultColor:`vec4<f32>`,ringDefaultShade:`f32`,ringContrast:`f32`},defaultUniforms:s$1(r$1(r$1({ratio:r.pixelRatio,transformationMatrix:(()=>{let l=s.transform??[1,0,0,0,1,0,0,0,1];return[l[0],l[1],l[2],0,l[3],l[4],l[5],0,l[6],l[7],l[8],0,0,0,0,1]})(),pointsTextureSize:s.pointsTextureSize??0,sizeScale:r.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0]),greyoutColor:be(s.greyoutPointColor,[0,0,0,1]),backgroundColor:be(s.backgroundColor,[0,0,0,1]),scalePointsOnZoom:r.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,skipHighlighted:0,skipGreyed:0,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:1,animateColors:0,animateSizes:0,animatePositions:0,pointDefaultColor:be(qe(r.pointDefaultColor),[0,0,0,1]),pointDefaultSize:r.pointDefaultSize,pointsNumber:a.pointsNumber??0},this.getStrokeUniforms()),this.getRingUniforms()),{animateStrokeColors:0,animateStrokeWidths:0})},drawFragmentUniforms:{uniformTypes:{greyoutOpacity:`f32`,pointOpacity:`f32`,isDarkenGreyout:`f32`,backgroundColor:`vec4<f32>`,outlineWidth:`f32`,renderMode:`f32`,pickingAlpha:`f32`,pickingIndexOffset:`f32`},defaultUniforms:{pickingAlpha:1,pickingIndexOffset:0,greyoutOpacity:r.pointGreyoutOpacity??-1,pointOpacity:r.pointOpacity,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,backgroundColor:be(s.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0}}})),this.drawCommand||(this.isStrokeCompiled=this.isStrokeVariantWanted,this.isRingColorCompiled=!!this.ringColorBuffer),this.drawCommand||(this.drawCommand=new Z(o,{fs:Cs,vs:As,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:Rc})),this.drawCoreCommand||(this.drawCoreCommand=new Z(o,{fs:Cs,vs:As,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:a.pointsNumber??0,indexBuffer:this.reversedPointIndexBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:US})),this.findPointsInRectVertexCoordBuffer||(this.findPointsInRectVertexCoordBuffer=o.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.findPointsInRectUniformStore||(this.findPointsInRectUniformStore=new Rr$1(o,{findPointsInRectUniforms:{uniformTypes:{sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,ratio:`f32`,transformationMatrix:`mat4x4<f32>`,rect0:`vec2<f32>`,rect1:`vec2<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,centerOnly:`f32`},defaultUniforms:{sizeScale:r.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0]),ratio:r.pixelRatio,transformationMatrix:s.transformationMatrix4x4,rect0:ue((i=s.searchArea)==null?void 0:i[0],[0,0]),rect1:ue((n=s.searchArea)==null?void 0:n[1],[0,0]),scalePointsOnZoom:r.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,centerOnly:r.pointSelectionMode===`center`?1:0}}})),this.findPointsInRectCommand||(this.findPointsInRectCommand=new Z(o,{fs:TS,vs:ve,modules:[di,co],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.findPointsInRectVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInRectUniforms:this.findPointsInRectUniformStore.getManagedUniformBuffer(`findPointsInRectUniforms`)},parameters:K})),this.findPointsInPolygonVertexCoordBuffer||(this.findPointsInPolygonVertexCoordBuffer=o.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.findPointsInPolygonUniformStore||(this.findPointsInPolygonUniformStore=new Rr$1(o,{findPointsInPolygonUniforms:{uniformTypes:{worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,transformationMatrix:`mat4x4<f32>`,polygonPathLength:`f32`,sizeScale:`f32`,ratio:`f32`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,polygonBounds0:`vec2<f32>`,polygonBounds1:`vec2<f32>`,centerOnly:`f32`},defaultUniforms:{worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0]),transformationMatrix:s.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:r.pointSizeScale,ratio:r.pixelRatio,scalePointsOnZoom:r.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:r.pointSelectionMode===`center`?1:0}}})),this.findPointsInPolygonCommand||(this.findPointsInPolygonCommand=new Z(o,{fs:CS,vs:ve,modules:[di,co],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.findPointsInPolygonVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInPolygonUniforms:this.findPointsInPolygonUniformStore.getManagedUniformBuffer(`findPointsInPolygonUniforms`)},parameters:K})),this.fillPickingBufferUniformStore||(this.fillPickingBufferUniformStore=new Rr$1(o,{fillPickingBufferUniforms:{uniformTypes:{pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,ratio:`f32`,pickingPixelRatio:`f32`,transformationMatrix:`mat4x4<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,skipHighlighted:`f32`,skipGreyed:`f32`,pointDefaultSize:`f32`,hasImages:`f32`,imageCount:`f32`},defaultUniforms:{pointsTextureSize:s.pointsTextureSize??0,sizeScale:r.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0]),ratio:r.pixelRatio,pickingPixelRatio:zs,transformationMatrix:s.transformationMatrix4x4,scalePointsOnZoom:r.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,skipHighlighted:0,skipGreyed:0,pointDefaultSize:r.pointDefaultSize,hasImages:0,imageCount:0}}})),this.fillPickingBufferCommand||(this.fillPickingBufferCommand=new Z(o,{fs:IS,vs:RS,modules:[di],topology:`point-list`,vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:r$1(r$1(r$1(r$1({},this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices}),this.targetSizeBuffer&&{size:this.targetSizeBuffer}),this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer}),this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}),bufferLayout:[{name:`pointIndices`,format:`float32x2`},{name:`size`,format:`float32`},{name:`imageSize`,format:`float32`},{name:`imageIndex`,format:`float32`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillPickingBufferUniforms:this.fillPickingBufferUniformStore.getManagedUniformBuffer(`fillPickingBufferUniforms`)},parameters:K})),this.fillSampledPointsUniformStore||(this.fillSampledPointsUniformStore=new Rr$1(o,{fillSampledPointsUniforms:{uniformTypes:{pointsTextureSize:`f32`,transformationMatrix:`mat4x4<f32>`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`},defaultUniforms:{pointsTextureSize:s.pointsTextureSize??0,transformationMatrix:s.transformationMatrix4x4,worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0])}}})),this.fillSampledPointsFboCommand||(this.fillSampledPointsFboCommand=new Z(o,{fs:DS,vs:LS,topology:`point-list`,vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:r$1({},this.sampledPointIndices&&{pointIndices:this.sampledPointIndices}),bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledPointsUniforms:this.fillSampledPointsUniformStore.getManagedUniformBuffer(`fillSampledPointsUniforms`)},parameters:K})),this.drawHighlightedVertexCoordBuffer||(this.drawHighlightedVertexCoordBuffer=o.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.drawHighlightedUniformStore||(this.drawHighlightedUniformStore=new Rr$1(o,{drawHighlightedUniforms:{uniformTypes:{sourceSize:`f32`,targetSize:`f32`,imageSize:`f32`,transformationMatrix:`mat4x4<f32>`,pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,scalePointsOnZoom:`f32`,pointIndex:`f32`,maxPointSize:`f32`,color:`vec4<f32>`,universalPointOpacity:`f32`,greyoutOpacity:`f32`,isDarkenGreyout:`f32`,backgroundColor:`vec4<f32>`,greyoutColor:`vec4<f32>`,animatePositions:`f32`,transitionProgress:`f32`,animateSizes:`f32`,pointDefaultSize:`f32`,width:`f32`,pixelRatio:`f32`},defaultUniforms:{sourceSize:1,targetSize:1,imageSize:0,transformationMatrix:s.transformationMatrix4x4,pointsTextureSize:s.pointsTextureSize??0,sizeScale:r.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ue(s.screenSize,[0,0]),scalePointsOnZoom:r.scalePointsOnZoom?1:0,pointIndex:-1,maxPointSize:s.maxPointSize,color:[0,0,0,1],universalPointOpacity:r.pointOpacity,greyoutOpacity:r.pointGreyoutOpacity??-1,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,backgroundColor:be(s.backgroundColor,[0,0,0,1]),greyoutColor:be(s.greyoutPointColor,[0,0,0,1]),animatePositions:0,transitionProgress:1,animateSizes:0,pointDefaultSize:r.pointDefaultSize,width:.85,pixelRatio:r.pixelRatio}}})),this.drawHighlightedCommand||(this.drawHighlightedCommand=new Z(o,{fs:AS,vs:_S,modules:[di,Fs],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.drawHighlightedVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:r$1({USE_UNIFORM_BUFFERS:!0},Dc),bindings:{drawHighlightedUniforms:this.drawHighlightedUniformStore.getManagedUniformBuffer(`drawHighlightedUniforms`)},parameters:s$1(r$1({},K),{blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`,depthWriteEnabled:!1,depthCompare:`always`})})),this.trackPointsVertexCoordBuffer||(this.trackPointsVertexCoordBuffer=o.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.trackPointsCommand||(this.trackPointsCommand=new Z(o,{fs:ES,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.trackPointsVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:K}))}updateColor(){let{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;let o=n.pointColors,{source:r,target:s,previous:a}=hi(this.device,o,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=r,this.targetColorBuffer=s,this.previousColorData=a;let l=r$1(r$1({},this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer}),this.targetColorBuffer&&{targetColor:this.targetColorBuffer});if(this.drawCommand&&this.drawCommand.setAttributes(l),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(l),this.config.linkColorInterpolateFromEndpoints){let u=new Float32Array(i*i*4);u.set(o.subarray(0,Math.min(o.length,u.length))),(!this.pointColorsTexture||this.pointColorsTexture.width!==i||this.pointColorsTexture.height!==i)&&(this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=e.createTexture({width:i,height:i,format:`rgba32float`})),this.pointColorsTexture.copyImageData({data:u,bytesPerRow:Y(`rgba32float`,i),mipLevel:0,x:0,y:0})}else this.pointColorsTexture&&(this.pointColorsTexture.destroyed||this.pointColorsTexture.destroy(),this.pointColorsTexture=void 0)}isPointHighlighted(e){var i;return this.config.highlightedPointIndices!==void 0&&this.data.isPointIndex(e)&&((i=this.pointStatusState)==null?void 0:i[e*4])===0}isPointOutlined(e){var i;return this.config.outlinedPointIndices!==void 0&&this.data.isPointIndex(e)&&((i=this.pointStatusState)==null?void 0:i[e*4+1])===1}releaseStatusState(){this.pointStatusState=void 0}updatePointStatus(){var e;let{device:i,config:n,data:o,store:{pointsTextureSize:r}}=this;if(!r||!o.pointsNumber){this.releaseStatusState();return}this.isPickingBufferStale=!0;let{highlightedPointIndices:s,outlinedPointIndices:a}=n,l=s!==void 0,u=a!==void 0,d=r*r*4;((e=this.pointStatusState)==null?void 0:e.length)!==d?this.pointStatusState=new Float32Array(d):this.pointStatusState.fill(0);let c=this.pointStatusState;if(l){for(let p=0;p<c.length;p+=4)c[p]=1;for(let p of s)Number.isInteger(p)&&p>=0&&p<o.pointsNumber&&(c[p*4]=0)}if(u)for(let p of a)Number.isInteger(p)&&p>=0&&p<o.pointsNumber&&(c[p*4+1]=1);let h={data:c,bytesPerRow:Y(`rgba32float`,r),mipLevel:0,x:0,y:0};!this.pointStatusTexture||this.pointStatusTexture.width!==r||this.pointStatusTexture.height!==r?(this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=i.createTexture({width:r,height:r,format:`rgba32float`}),this.pointStatusTexture.copyImageData(h)):this.pointStatusTexture.copyImageData(h),!l&&!u&&this.releaseStatusState()}updatePinnedStatus(){let{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;let o=new Float32Array(i*i*4).fill(0);if(n.inputPinnedPoints&&n.pointsNumber!==void 0)for(let r of n.inputPinnedPoints)r>=0&&r<n.pointsNumber&&(o[r*4]=1);!this.pinnedStatusTexture||this.pinnedStatusTexture.width!==i||this.pinnedStatusTexture.height!==i?(this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=e.createTexture({width:i,height:i,format:`rgba32float`}),this.pinnedStatusTexture.copyImageData({data:o,bytesPerRow:Y(`rgba32float`,i),mipLevel:0,x:0,y:0})):this.pinnedStatusTexture.copyImageData({data:o,bytesPerRow:Y(`rgba32float`,i),mipLevel:0,x:0,y:0})}updateExit(){let{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;let o=n.pointsNumber??0,r=this.previousExitData,s=this.hasAnyAbsentPoint,a=new Float32Array(o),l=!1,u=o!==this.pointListCount;for(let h=0;h<o;h++){let p=n.pointPositions&&Ee(n.pointPositions,h)?1:0;a[h]=p,p&&(l=!0),!u&&r?.[h]!==p&&(u=!0)}if(this.previousExitData=a,this.hasAnyAbsentPoint=l,u&&(this.pointListCount=o,this.pointListVersion++),!l&&!s){if(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.width===1)return;this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:1,height:1,format:`rg32float`}),this.exitTexture.copyImageData({data:/* @__PURE__ */ new Float32Array(2),bytesPerRow:Y(`rg32float`,1),mipLevel:0,x:0,y:0});return}let d=new Float32Array(i*i*2);for(let h=0;h<o;h++){let p=a[h],m=h<(r?.length??0)?r[h]:p;d[h*2]=m,d[h*2+1]=p}let c=!!this.exitTexture&&this.exitTexture.width===i&&this.exitTexture.height===i;(!this.exitTexture||!c)&&(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:i,height:i,format:`rg32float`})),this.exitTexture.copyImageData({data:d,bytesPerRow:Y(`rg32float`,i),mipLevel:0,x:0,y:0})}updateSize(){let{store:{pointsTextureSize:e},data:i}=this;if(!e||i.pointsNumber===void 0)return;this.markFootprintsStale();let n=i.pointSizes,{source:o,target:r,previous:s,sourceData:a}=hi(this.device,n,this.sourceSizeBuffer,this.targetSizeBuffer,this.previousSizeData,1);this.sourceSizeBuffer=o,this.targetSizeBuffer=r,this.previousSizeData=s,this.sourceSizeData=a;let l=r$1(r$1({},this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer}),this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer});this.drawCommand&&this.drawCommand.setAttributes(l),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(l)}updateRingColor(){var e,i;let n=this.data.pointsNumber,o=this.data.inputPointRingColors;if(!n||o?.length!==n*4){this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0;return}if(!this.ringColorBuffer||this.ringColorBuffer.destroyed||this.ringColorBuffer.byteLength!==o.byteLength?(this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=this.device.createBuffer({data:o,usage:y.VERTEX|y.COPY_DST})):this.ringColorBuffer.write(o),!this.isRingColorCompiled)return;let r={pointRingColor:this.ringColorBuffer};(e=this.drawCommand)==null||e.setAttributes(r),(i=this.drawCoreCommand)==null||i.setAttributes(r)}updateStrokeColor(){var e,i;let{store:{pointsTextureSize:n},data:o}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;let r=o.pointStrokeColors,{source:s,target:a,previous:l}=hi(this.device,r,this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.previousStrokeColorData??new Float32Array(r.length).fill(NaN),4);if(this.sourceStrokeColorBuffer=s,this.targetStrokeColorBuffer=a,this.previousStrokeColorData=l,!this.isStrokeCompiled)return;let u=r$1(r$1({},this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer}),this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer});(e=this.drawCommand)==null||e.setAttributes(u),(i=this.drawCoreCommand)==null||i.setAttributes(u)}updateStrokeWidth(){var e,i;let{store:{pointsTextureSize:n},data:o}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;let r=o.pointStrokeWidths,{source:s,target:a,previous:l}=hi(this.device,r,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer,this.previousStrokeWidthData??new Float32Array(r.length).fill(NaN),1);if(this.sourceStrokeWidthBuffer=s,this.targetStrokeWidthBuffer=a,this.previousStrokeWidthData=l,!this.isStrokeCompiled)return;let u=r$1(r$1({},this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer}),this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer});(e=this.drawCommand)==null||e.setAttributes(u),(i=this.drawCoreCommand)==null||i.setAttributes(u)}updateShape(){this.isSizeTextureStale=!0,this.isDrawnSizeTextureStale=!0;let{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointShapes===void 0)return;let n=i.pointShapes,o=n.byteLength;!this.shapeBuffer||this.shapeBuffer.byteLength!==o?(this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=e.createBuffer({data:n,usage:y.VERTEX|y.COPY_DST})):this.shapeBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({shape:this.shapeBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({shape:this.shapeBuffer})}updateImageIndices(){let{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointImageIndices===void 0)return;let n=i.pointImageIndices,o=n.byteLength;!this.imageIndicesBuffer||this.imageIndicesBuffer.byteLength!==o?(this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=e.createBuffer({data:n,usage:y.VERTEX|y.COPY_DST})):this.imageIndicesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.markFootprintsStale()}updateImageSizes(){let{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointImageSizes===void 0)return;let n=i.pointImageSizes,o=n.byteLength;!this.imageSizesBuffer||this.imageSizesBuffer.byteLength!==o?(this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=e.createBuffer({data:n,usage:y.VERTEX|y.COPY_DST})):this.imageSizesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.markFootprintsStale()}updateRenderOrder(){var e,i,n,o,r,s,a,l,u,d;let{device:c,data:h}=this,p=h.pointsNumber??0;if(p===0)return;let m=p*4,S=((e=h.pointRenderOrder)==null?void 0:e.length)===p?h.pointRenderOrder:void 0;if(S===this.appliedRenderOrder&&((i=this.renderRankBuffer)==null?void 0:i.byteLength)===m&&((n=this.reversedPointIndexBuffer)==null?void 0:n.byteLength)===m)return;this.appliedRenderOrder=S;let C=new Float32Array(p),P=new Uint32Array(p);if(S)for(let v=0;v<p;v++){let y=S[v];C[y]=v,P[p-1-v]=y}else for(let v=0;v<p;v++)C[v]=v,P[v]=p-1-v;this.renderRankBuffer=ho(c,this.renderRankBuffer,C),(o=this.drawCommand)==null||o.setAttributes({renderRank:this.renderRankBuffer}),(r=this.drawCoreCommand)==null||r.setAttributes({renderRank:this.renderRankBuffer}),this.reversedPointIndexBuffer=this.writeIndexBuffer(this.reversedPointIndexBuffer,P),(s=this.drawCoreCommand)==null||s.setIndexBuffer(this.reversedPointIndexBuffer);let R=this.pointRenderOrderBuffer;this.pointRenderOrderBuffer=S?this.writeIndexBuffer(R,S):void 0;let T=this.pointRenderOrderBuffer??null;(a=this.drawCommand)==null||a.setIndexBuffer(T),(l=this.drawPickingCommand)==null||l.setIndexBuffer(T),(u=this.fillPickingBufferCommand)==null||u.setIndexBuffer(T),(d=this.fillSampledPointsFboCommand)==null||d.setIndexBuffer(T),this.sampledOrderVersion++,!S&&R&&!R.destroyed&&R.destroy(),this.isPickingBufferStale=!0}createAtlas(){var e;let{device:i,data:n,store:o}=this;if(this.markFootprintsStale(),!((e=n.inputImageData)!=null&&e.length))return this.imageCount=0,this.imageAtlasCoordsTextureSize=0,this.imageAtlasCoordsTexture||(this.imageAtlasCoordsTexture=i.createTexture({data:(/* @__PURE__ */ new Float32Array(4)).fill(0),width:1,height:1,format:`rgba32float`})),this.imageAtlasTexture||(this.imageAtlasTexture=i.createTexture({data:(/* @__PURE__ */ new Uint8Array(4)).fill(0),width:1,height:1,format:`rgba8unorm`})),!0;let r=NS(n.inputImageData,o.webglMaxTextureSize);if(!r)return console.warn(`Failed to create atlas from image data`),!1;this.imageCount=n.inputImageData.length;let{atlasData:s,atlasSize:a,atlasCoords:l,atlasCoordsSize:u}=r;return this.imageAtlasCoordsTextureSize=u,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=i.createTexture({width:a,height:a,format:`rgba8unorm`}),this.imageAtlasTexture.copyImageData({data:s,bytesPerRow:Y(`rgba8unorm`,a),rowsPerImage:a,mipLevel:0,x:0,y:0}),this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=i.createTexture({width:u,height:u,format:`rgba32float`}),this.imageAtlasCoordsTexture.copyImageData({data:l,bytesPerRow:Y(`rgba32float`,u),rowsPerImage:u,mipLevel:0,x:0,y:0}),!0}updateSampledPointsGrid(){let{store:{screenSize:e},config:{pointSamplingDistance:i},device:n}=this,o=i??Math.min(...e)/2;o===0&&(o=Te.pointSamplingDistance);let r=Math.ceil(e[0]/o),s=Math.ceil(e[1]/o);r===0||s===0||(!this.sampledPointsFbo||this.sampledPointsFbo.width!==r||this.sampledPointsFbo.height!==s)&&(this.resetSampledReadback(),this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=n.createFramebuffer({width:r,height:s,colorAttachments:[`rgba32float`]}))}gatherTrackers(){for(let e of this.trackers)e.gather()}gatherTrackedPositions(e,i){if(!this.trackPointsCommand||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return!1;let n=this.trackPointsCommand,o=this.currentPositionTexture,r=()=>{n.setBindings({positionsTexture:o,trackedIndices:e});let s=this.device.beginRenderPass({framebuffer:i});n.draw(s),s.end()};return this.withHostState?this.withHostState(r):r(),!0}addTracker(e){e.attach(this)&&this.trackers.add(e)}removeTracker(e){this.trackers.delete(e)}getAnimatedSize(e,i){var n;let o=this.data.getResolvedPointSize(e),r=(n=this.sourceSizeData)==null?void 0:n[e];if(r===void 0)return o;let s=this.data.resolvePointSize(e,r);return s+(o-s)*i}setTransitionProgress(e,i=!1,n=!1,o=!1,r=!1,s=!1){this.transitionProgress=e,this.shouldAnimatePointColors=i,this.shouldAnimatePointSizes=n,this.shouldAnimateStrokeColors=r,this.shouldAnimateStrokeWidths=s,this.shouldAnimatePointPositions=o}drawPicking(e,i,n=0){let{data:o,store:r}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||((!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)&&this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!o.pointsNumber||!r.screenSize||r.screenSize[0]===0||r.screenSize[1]===0)return;this.drawPickingCommand||(this.drawPickingCommand=new Z(this.device,{fs:Cs,vs:As,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:o.pointsNumber,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:K})),this.drawPickingCommand.setAttributes(this.getDrawCommandAttributes()),this.drawPickingCommand.setVertexCount(o.pointsNumber);let{vertex:s,fragment:a}=this.getDrawUniforms(),l=s$1(r$1({},a),{renderMode:3,pickingAlpha:i,pickingIndexOffset:n});this.drawPickingCommand.setBindings(this.getDrawTextureBindings());let u=this.config.highlightedPointIndices!==void 0?[{skipHighlighted:1,skipGreyed:0},{skipHighlighted:0,skipGreyed:1}]:[{skipHighlighted:0,skipGreyed:0}];for(let d of u)this.drawUniformStore.setUniforms({drawVertexUniforms:r$1(r$1({},s),d),drawFragmentUniforms:l}),this.drawPickingCommand.draw(e)}draw(e){var i,n;let{data:o,config:r,store:s}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)&&(this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!o.pointsNumber||o.pointsNumber===0||!s.screenSize||s.screenSize[0]===0||s.screenSize[1]===0)return;this.drawCommand.setVertexCount(o.pointsNumber);let{vertex:a,fragment:l}=this.getDrawUniforms(),u=this.getDrawTextureBindings(),d=r.highlightedPointIndices!==void 0,c=r.pointOcclusionCulling&&r.pointOpacity>=1&&!d&&!!this.drawCoreCommand&&((i=this.reversedPointIndexBuffer)==null?void 0:i.byteLength)===o.pointsNumber*4;c!==this.isOcclusionCullingActive&&(this.drawCommand.setParameters(c?GS:Rc),this.isOcclusionCullingActive=c),c&&this.drawCoreCommand?(this.drawUniformStore.setUniforms({drawVertexUniforms:s$1(r$1({},a),{skipHighlighted:0,skipGreyed:0}),drawFragmentUniforms:s$1(r$1({},l),{renderMode:1})}),this.drawCoreCommand.setVertexCount(o.pointsNumber),this.drawCoreCommand.setBindings(u),this.drawCoreCommand.draw(e),this.drawUniformStore.setUniforms({drawFragmentUniforms:s$1(r$1({},l),{renderMode:2})}),this.drawCommand.setBindings(u),this.drawCommand.draw(e)):d?(this.drawUniformStore.setUniforms({drawVertexUniforms:s$1(r$1({},a),{skipHighlighted:1,skipGreyed:0}),drawFragmentUniforms:l}),this.drawCommand.setBindings(u),this.drawCommand.draw(e),this.drawUniformStore.setUniforms({drawVertexUniforms:s$1(r$1({},a),{skipHighlighted:0,skipGreyed:1}),drawFragmentUniforms:l}),this.drawCommand.setBindings(u),this.drawCommand.draw(e)):(this.drawUniformStore.setUniforms({drawVertexUniforms:s$1(r$1({},a),{skipHighlighted:0,skipGreyed:0}),drawFragmentUniforms:l}),this.drawCommand.setBindings(u),this.drawCommand.draw(e));let h=r.renderHoveredPointRing?(n=s.hoveredPoint)==null?void 0:n.index:void 0,p=s.hostHoveredPointIndex,m=p!==void 0&&Number.isInteger(p)&&p>=0&&p<(this.data.pointsNumber??0)?p:void 0;h!==void 0&&this.drawPointRing(e,h,s.hoveredPointRingColor),m!==void 0&&m!==h&&this.drawPointRing(e,m,s.hoveredPointRingColor),s.focusedPoint&&this.drawPointRing(e,s.focusedPoint.index,s.focusedPointRingColor)}updatePosition(e=this.config.simulationFriction){if(!this.updatePositionCommand||!this.updatePositionUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.velocityTexture||this.velocityTexture.destroyed||!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed)return;this.updatePositionUniformStore.setUniforms({updatePositionUniforms:{friction:Lc(e),maxStep:this.store.stepGuard}}),this.updatePositionCommand.setBindings({positionsTexture:this.previousPositionTexture,velocity:this.velocityTexture,pinnedStatusTexture:this.pinnedStatusTexture,exitTexture:this.exitTexture});let i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.updatePositionCommand.draw(i),i.end(),this.markPositionsChanged()}drag(){var e;if(!this.dragPointCommand||!this.dragPointUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed)return;this.dragPointUniformStore.setUniforms({dragPointUniforms:{mousePos:ue(this.store.mousePosition,[0,0]),index:((e=this.store.hoveredPoint)==null?void 0:e.index)??-1}}),this.dragPointCommand.setBindings({positionsTexture:this.previousPositionTexture});let i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.dragPointCommand.draw(i),i.end(),this.markPositionsChanged()}setPointPositionsByIndices(e,i){var n,o;let{store:{pointsTextureSize:r},data:s}=this;if(!r||s.pointsNumber===void 0||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return;let a=[this.currentPositionTexture];if((n=this.transition)!=null&&n.isActiveFor(ie.Positions)||(o=this.transition)!=null&&o.isPendingFor(ie.Positions))for(let u of[this.sourcePositionTexture,this.targetPositionTexture])u&&!u.destroyed&&a.push(u);let l=/* @__PURE__ */ new Float32Array(4);for(let u=0,d=e.length;u<d;u+=1){let c=e[u];if(!(!Number.isInteger(c)||c<0||c>=s.pointsNumber)&&!(s.pointPositions&&Ee(s.pointPositions,c))&&(l[0]=i[u*2],l[1]=i[u*2+1],!(Number.isNaN(l[0])||Number.isNaN(l[1])))){l[0]=go(l[0],this.store.infiniteInputEdge),l[1]=go(l[1],this.store.infiniteInputEdge),l[2]=c;for(let h of a)h.copyImageData({data:l,x:c%r,y:Math.floor(c/r),width:1,height:1,bytesPerRow:Y(`rgba32float`,1),mipLevel:0})}}this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}setPointPinnedStatus(e,i){let{store:{pointsTextureSize:n},data:o}=this;if(!(!n||o.pointsNumber===void 0)&&!(e<0||e>=o.pointsNumber)){if(!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||this.pinnedStatusTexture.width!==n||this.pinnedStatusTexture.height!==n){this.updatePinnedStatus();return}this.pinnedStatusTexture.copyImageData({data:new Float32Array([i?1:0,0,0,0]),x:e%n,y:Math.floor(e/n),width:1,height:1,bytesPerRow:Y(`rgba32float`,1),mipLevel:0})}}async readPositionPixelsAsync(){let{device:e,store:{pointsTextureSize:i},data:{pointsNumber:n}}=this;if(!i||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;let o=i*i*4*4,r=e.createBuffer({byteLength:o,usage:y.COPY_DST|y.MAP_READ});try{let s=e.createCommandEncoder();if(s.copyTextureToBuffer({sourceTexture:this.currentPositionFbo,width:i,height:i,destinationBuffer:r}),e.submit(s.finish()),await this.waitForGpu(),this.store.pointsTextureSize!==i||this.data.pointsNumber!==n||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;let a=await r.readAsync();return new Float32Array(a.buffer,a.byteOffset,o/4)}finally{r.destroy()}}releaseDrawnSizeTexture(){this.drawnSizeTexture&&!this.drawnSizeTexture.destroyed&&this.drawnSizeTexture.destroy(),this.drawnSizeTexture=void 0,this.isDrawnSizeTextureStale=!0}getDrawnSizeTexture(){var e,i,n;if(!this.isDrawnSizeTextureStale&&this.drawnSizeTexture&&!this.drawnSizeTexture.destroyed)return this.drawnSizeTexture;let{device:o,store:{pointsTextureSize:r},data:s}=this;if(!r||s.pointsNumber===void 0||!s.pointSizes)return;let a=new Float32Array(r*r*4),l=s.pointSizes,u=((e=this.sourceSizeData)==null?void 0:e.length)===l.length?this.sourceSizeData:l;for(let d=0;d<s.pointsNumber;d++){a[d*4]=u[d],a[d*4+1]=l[d];let c=s.pointDrawsImage(d),h=((i=s.pointShapes)==null?void 0:i[d])??ci.Circle;a[d*4+2]=c?((n=s.pointImageSizes)==null?void 0:n[d])??0:0,a[d*4+3]=c||h===ci.None?ci.Circle:h}return(!this.drawnSizeTexture||this.drawnSizeTexture.destroyed||this.drawnSizeTexture.width!==r||this.drawnSizeTexture.height!==r)&&(this.drawnSizeTexture&&!this.drawnSizeTexture.destroyed&&this.drawnSizeTexture.destroy(),this.drawnSizeTexture=o.createTexture({width:r,height:r,format:`rgba32float`})),this.drawnSizeTexture.copyImageData({data:a,bytesPerRow:Y(`rgba32float`,r),mipLevel:0,x:0,y:0}),this.isDrawnSizeTextureStale=!1,this.drawnSizeVersion++,this.drawnSizeTexture}findPointsInRect(){var e,i;if(!this.findPointsInRectCommand||!this.findPointsInRectUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInRectUniformStore.setUniforms({findPointsInRectUniforms:{worldOrigin:this.store.worldOrigin,screenSize:ue(this.store.screenSize,[0,0]),sizeScale:this.config.pointSizeScale,transformationMatrix:this.store.transformationMatrix4x4,ratio:this.config.pixelRatio,rect0:ue((e=this.store.searchArea)==null?void 0:e[0],[0,0]),rect1:ue((i=this.store.searchArea)==null?void 0:i[1],[0,0]),scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,maxPointSize:this.store.maxPointSize,centerOnly:this.config.pointSelectionMode===`center`?1:0}}),this.findPointsInRectCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,exitTexture:this.exitTexture});let n=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInRectCommand.draw(n),n.end(),!0}findPointsInPolygon(){if(!this.findPointsInPolygonCommand||!this.findPointsInPolygonUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||!this.polygonPathTexture||this.polygonPathTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInPolygonUniformStore.setUniforms({findPointsInPolygonUniforms:{worldOrigin:this.store.worldOrigin,screenSize:ue(this.store.screenSize,[0,0]),transformationMatrix:this.store.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:this.config.pointSizeScale,ratio:this.config.pixelRatio,scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,maxPointSize:this.store.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:this.config.pointSelectionMode===`center`?1:0}}),this.findPointsInPolygonCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,polygonPathTexture:this.polygonPathTexture,exitTexture:this.exitTexture});let e=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInPolygonCommand.draw(e),e.end(),!0}updatePolygonPath(e){let{device:i}=this;if(this.polygonPathLength=e.length,e.length===0){this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0;return}let n=Math.ceil(Math.sqrt(e.length)),o=new Float32Array(n*n*4),r=1/0,s=1/0,a=-1/0,l=-1/0;for(let[u,d]of e.entries()){let[c,h]=d;o[u*4]=c,o[u*4+1]=h;let[p,m]=e[(u+1)%e.length];o[u*4+2]=p,o[u*4+3]=m;let S=o[u*4],C=o[u*4+1];r=Math.min(r,S),s=Math.min(s,C),a=Math.max(a,S),l=Math.max(l,C)}this.polygonBounds0=[r,s],this.polygonBounds1=[a,l],!this.polygonPathTexture||this.polygonPathTexture.width!==n||this.polygonPathTexture.height!==n?(this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=i.createTexture({width:n,height:n,format:`rgba32float`}),this.polygonPathTexture.copyImageData({data:o,bytesPerRow:Y(`rgba32float`,n),mipLevel:0,x:0,y:0})):this.polygonPathTexture.copyImageData({data:o,bytesPerRow:Y(`rgba32float`,n),mipLevel:0,x:0,y:0})}updatePickingBuffer(){if(!this.isPickingBufferStale||!this.ensurePickingBuffer()||!this.pickingFbo||this.pickingFbo.destroyed||!this.fillPickingBufferCommand||!this.fillPickingBufferUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.pointStatusTexture||this.updatePointStatus(),!this.pointStatusTexture||this.pointStatusTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return;this.fillPickingBufferCommand.setVertexCount(this.data.pointsNumber??0),this.fillPickingBufferCommand.setAttributes(r$1(r$1(r$1(r$1({},this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices}),this.targetSizeBuffer&&{size:this.targetSizeBuffer}),this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer}),this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}));let e=ue(this.store.screenSize,[0,0]),i={ratio:this.config.pixelRatio,sizeScale:this.config.pointSizeScale,pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:e,scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,pickingPixelRatio:e[0]>0?this.pickingFbo.width/e[0]:zs,maxPointSize:this.store.maxPointSize,pointDefaultSize:this.config.pointDefaultSize,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount},n={positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture},o=this.device.beginRenderPass({framebuffer:this.pickingFbo,clearColor:[-1,0,0,0],clearDepth:1});this.config.highlightedPointIndices!==void 0?(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:s$1(r$1({},i),{skipHighlighted:1,skipGreyed:0})}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(o),this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:s$1(r$1({},i),{skipHighlighted:0,skipGreyed:1})}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(o)):(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:s$1(r$1({},i),{skipHighlighted:0,skipGreyed:0})}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(o)),o.end(),this.isPickingBufferStale=!1}pickPointSync(){this.updatePickingBuffer();let e=this.getCursorPickingWindow();if(!e||!this.pickingFbo||this.pickingFbo.destroyed)return;return kc(Me(this.device,this.pickingFbo,e.x,e.y,De,De),e.centerX-e.x,e.centerY-e.y)}requestPickPoint(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updatePickingBuffer(),!this.pickingFbo||this.pickingFbo.destroyed)return!0;let i=this.device.gl,n=this.pickingFbo.handle;if(!i||!n)return!0;this.pickingReadback||(this.pickingReadback=new bt(i,De*De*4));let o=this.getCursorPickingWindow();return o?this.pickingReadback.issue(n,o.x,o.y,De,De)?(this.issuedPickingWindow=o,!0):!1:!0}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0}takePickResult(){if(!this.pickingReadback||!this.issuedPickingWindow)return;let e=this.pickingReadback.poll();if(!e)return;let i=this.issuedPickingWindow;return this.issuedPickingWindow=void 0,kc(e,i.centerX-i.x,i.centerY-i.y)??null}requestTrackedPositionsReadback(){for(let e of this.trackers)e.requestReadback()}resolveTrackedPositionsReadback(){for(let e of this.trackers)e.resolveReadback()}getSampledPointPositionsMap(e=!1){let i=/* @__PURE__ */ new Map,n=this.readSampledPoints(e);if(!n)return i;for(let o=0;o<n.length;o+=4)n[o+1]&&i.set(n[o],[n[o+2],n[o+3]]);return i}getSampledPoints(e=!1){let i=[],n=[],o=this.readSampledPoints(e);if(o)for(let r=0;r<o.length;r+=4)o[r+1]&&(i.push(o[r]),n.push(o[r+2],o[r+3]));return{indices:i,positions:n}}requestSampledReadback(){var e,i;if(!this.isSampledReadbackWanted||(e=this.sampledReadback)!=null&&e.inFlight)return;this.isSampledReadbackWanted=!1;let n=this.sampledPointsFbo,o=this.device.gl,r=n?.handle;if(!n||n.destroyed||!o||!r||!this.data.pointsNumber)return;let s=this.sampledPointsKey();if(((i=this.sampledCache)==null?void 0:i.key)===s||!this.drawSampledPoints(n))return;let{width:a,height:l}=n;this.sampledReadback||(this.sampledReadback=new bt(o,a*l*4)),this.sampledReadback.issue(r,0,0,a,l)&&(this.sampledReadbackKey=s)}resolveSampledReadback(){var e;let i=(e=this.sampledReadback)==null?void 0:e.poll();i&&this.sampledReadbackKey!==void 0&&(this.sampledCache={key:this.sampledReadbackKey,pixels:i})}resetSampledReadback(){var e;(e=this.sampledReadback)==null||e.destroy(),this.sampledReadback=void 0,this.sampledReadbackKey=void 0,this.isSampledReadbackWanted=!1,this.sampledCache=void 0}destroy(){var e,i,n,o,r,s,a,l,u,d,c,h,p,m,S,C,P,R,T,v,y,w;this.resetSampledReadback(),(e=this.drawCommand)==null||e.destroy(),(i=this.drawPickingCommand)==null||i.destroy(),this.drawPickingCommand=void 0,this.drawCommand=void 0,(n=this.drawCoreCommand)==null||n.destroy(),this.drawCoreCommand=void 0,this.isOcclusionCullingActive=!1,(o=this.drawHighlightedCommand)==null||o.destroy(),this.drawHighlightedCommand=void 0,(r=this.interpolatePositionCommand)==null||r.destroy(),this.interpolatePositionCommand=void 0,(s=this.updatePositionCommand)==null||s.destroy(),this.updatePositionCommand=void 0,(a=this.dragPointCommand)==null||a.destroy(),this.dragPointCommand=void 0,(l=this.findPointsInRectCommand)==null||l.destroy(),this.findPointsInRectCommand=void 0,(u=this.findPointsInPolygonCommand)==null||u.destroy(),this.findPointsInPolygonCommand=void 0,(d=this.fillPickingBufferCommand)==null||d.destroy(),this.fillPickingBufferCommand=void 0,(c=this.fillSampledPointsFboCommand)==null||c.destroy(),this.fillSampledPointsFboCommand=void 0,(h=this.trackPointsCommand)==null||h.destroy(),this.trackPointsCommand=void 0,(p=this.pickingReadback)==null||p.destroy(),this.pickingReadback=void 0;for(let _ of this.trackers)_.release();this.trackers.clear(),this.issuedPickingWindow=void 0,this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionFbo=void 0,this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionFbo=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchFbo=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingFbo=void 0,this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=void 0,this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionTexture=void 0,this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionTexture=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0,this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchTexture=void 0,this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=void 0,this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=void 0,this.pointStatusState=void 0,this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=void 0,this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,this.releaseDrawnSizeTexture(),this.isSizeTextureStale=!0,this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=void 0,this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=void 0,this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=void 0,this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=void 0,this.hasAnyAbsentPoint=!1,(m=this.interpolatePositionUniformStore)==null||m.destroy(),this.interpolatePositionUniformStore=void 0,(S=this.updatePositionUniformStore)==null||S.destroy(),this.updatePositionUniformStore=void 0,(C=this.dragPointUniformStore)==null||C.destroy(),this.dragPointUniformStore=void 0,(P=this.drawUniformStore)==null||P.destroy(),this.drawUniformStore=void 0,(R=this.findPointsInRectUniformStore)==null||R.destroy(),this.findPointsInRectUniformStore=void 0,(T=this.findPointsInPolygonUniformStore)==null||T.destroy(),this.findPointsInPolygonUniformStore=void 0,(v=this.fillPickingBufferUniformStore)==null||v.destroy(),this.fillPickingBufferUniformStore=void 0,(y=this.fillSampledPointsUniformStore)==null||y.destroy(),this.fillSampledPointsUniformStore=void 0,(w=this.drawHighlightedUniformStore)==null||w.destroy(),this.drawHighlightedUniformStore=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.destroyStrokeBuffers(),this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0,this.sourceSizeBuffer&&!this.sourceSizeBuffer.destroyed&&this.sourceSizeBuffer.destroy(),this.sourceSizeBuffer=void 0,this.targetSizeBuffer&&!this.targetSizeBuffer.destroyed&&this.targetSizeBuffer.destroy(),this.targetSizeBuffer=void 0,this.previousSizeData=void 0,this.sourceSizeData=void 0,this.previousExitData=void 0,this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=void 0,this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=void 0,this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=void 0,this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=void 0,this.reversedPointIndexBuffer&&!this.reversedPointIndexBuffer.destroyed&&this.reversedPointIndexBuffer.destroy(),this.reversedPointIndexBuffer=void 0,this.pointRenderOrderBuffer&&!this.pointRenderOrderBuffer.destroyed&&this.pointRenderOrderBuffer.destroy(),this.pointRenderOrderBuffer=void 0,this.renderRankBuffer&&!this.renderRankBuffer.destroyed&&this.renderRankBuffer.destroy(),this.renderRankBuffer=void 0,this.appliedRenderOrder=void 0,this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=void 0,this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.dragPointVertexCoordBuffer&&!this.dragPointVertexCoordBuffer.destroyed&&this.dragPointVertexCoordBuffer.destroy(),this.dragPointVertexCoordBuffer=void 0,this.findPointsInRectVertexCoordBuffer&&!this.findPointsInRectVertexCoordBuffer.destroyed&&this.findPointsInRectVertexCoordBuffer.destroy(),this.findPointsInRectVertexCoordBuffer=void 0,this.findPointsInPolygonVertexCoordBuffer&&!this.findPointsInPolygonVertexCoordBuffer.destroyed&&this.findPointsInPolygonVertexCoordBuffer.destroy(),this.findPointsInPolygonVertexCoordBuffer=void 0,this.drawHighlightedVertexCoordBuffer&&!this.drawHighlightedVertexCoordBuffer.destroyed&&this.drawHighlightedVertexCoordBuffer.destroy(),this.drawHighlightedVertexCoordBuffer=void 0,this.trackPointsVertexCoordBuffer&&!this.trackPointsVertexCoordBuffer.destroyed&&this.trackPointsVertexCoordBuffer.destroy(),this.trackPointsVertexCoordBuffer=void 0}ensureSimulationResources(){let{store:{pointsTextureSize:e},device:i}=this;e&&(this.ensureUpdatePositionProgram(),!(this.velocityTexture&&this.velocityTexture.width===e&&this.velocityTexture.height===e)&&(this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=i.createTexture({width:e,height:e,format:`rgba32float`}),this.velocityTexture.copyImageData({data:new Float32Array(e*e*4),bytesPerRow:Y(`rgba32float`,e),mipLevel:0,x:0,y:0}),this.velocityFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.velocityTexture]})))}createTransitionResources(){let{store:{pointsTextureSize:e},device:i}=this;if(!e)return;let n=new Float32Array(e*e*4).fill(0),o=N.SAMPLE|N.RENDER|N.COPY_SRC|N.COPY_DST;(!this.sourcePositionTexture||this.sourcePositionTexture.width!==e||this.sourcePositionTexture.height!==e)&&(this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=i.createTexture({width:e,height:e,format:`rgba32float`,usage:o}),this.sourcePositionFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.sourcePositionTexture]})),this.sourcePositionTexture.copyImageData({data:n,bytesPerRow:Y(`rgba32float`,e),mipLevel:0,x:0,y:0}),(!this.targetPositionTexture||this.targetPositionTexture.width!==e||this.targetPositionTexture.height!==e)&&(this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=i.createTexture({width:e,height:e,format:`rgba32float`,usage:o}),this.targetPositionFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.targetPositionTexture]})),this.targetPositionTexture.copyImageData({data:n,bytesPerRow:Y(`rgba32float`,e),mipLevel:0,x:0,y:0}),this.interpolatePositionVertexCoordBuffer||(this.interpolatePositionVertexCoordBuffer=i.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.interpolatePositionUniformStore||(this.interpolatePositionUniformStore=new Rr$1(i,{interpolatePositionUniforms:{uniformTypes:{progress:`f32`},defaultUniforms:{progress:0}}})),this.interpolatePositionCommand||(this.interpolatePositionCommand=new Z(i,{fs:FS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.interpolatePositionVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{interpolatePositionUniforms:this.interpolatePositionUniformStore.getManagedUniformBuffer(`interpolatePositionUniforms`)},parameters:K}))}destroyTransitionResources(){var e,i;(e=this.interpolatePositionCommand)==null||e.destroy(),this.interpolatePositionCommand=void 0,(i=this.interpolatePositionUniformStore)==null||i.destroy(),this.interpolatePositionUniformStore=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0}interpolatePosition(e){if(!this.interpolatePositionCommand||!this.interpolatePositionUniformStore||!this.sourcePositionTexture||this.sourcePositionTexture.destroyed||!this.targetPositionTexture||this.targetPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;this.interpolatePositionUniformStore.setUniforms({interpolatePositionUniforms:{progress:e}}),this.interpolatePositionCommand.setBindings({sourceTexture:this.sourcePositionTexture,targetTexture:this.targetPositionTexture});let i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.interpolatePositionCommand.draw(i),i.end(),this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}destroySimulationResources(){var e,i;(e=this.updatePositionCommand)==null||e.destroy(),this.updatePositionCommand=void 0,(i=this.updatePositionUniformStore)==null||i.destroy(),this.updatePositionUniformStore=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0}swapFbo(){if(!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionFbo||this.previousPositionFbo.destroyed)return;let e=this.previousPositionTexture,i=this.previousPositionFbo;this.previousPositionTexture=this.currentPositionTexture,this.previousPositionFbo=this.currentPositionFbo,this.currentPositionTexture=e,this.currentPositionFbo=i,this.areClusterCentroidsUpToDate=!1,this.positionVersion++}readSampledPoints(e){var i,n,o,r;let s=this.sampledPointsFbo;if(!this.data.pointsNumber||!s||s.destroyed)return;if(!e)return this.drawSampledPoints(s)?Me(this.device,s):void 0;this.resolveSampledReadback();let a=this.sampledPointsKey(),l=(i=this.sampledReadback)!=null&&i.inFlight?this.sampledReadbackKey:(n=this.sampledCache)==null?void 0:n.key;return this.isSampledReadbackWanted=l!==a,this.isSampledReadbackWanted&&!((o=this.requestTick)!=null&&o.call(this))&&this.requestSampledReadback(),(r=this.sampledCache)==null?void 0:r.pixels}sampledPointsKey(){let{screenSize:e,worldOrigin:i,transform:n}=this.store;return[this.positionVersion,this.pointListVersion,this.sampledOrderVersion,...e,...i,...n].join(`,`)}drawSampledPoints(e){let i=this.fillSampledPointsFboCommand,n=this.fillSampledPointsUniformStore;if(!i||!n||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;i.setVertexCount(this.data.pointsNumber??0),n.setUniforms({fillSampledPointsUniforms:{pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ue(this.store.screenSize,[0,0])}}),i.setBindings({positionsTexture:this.currentPositionTexture,exitTexture:this.exitTexture});let o=this.device.beginRenderPass({framebuffer:e,clearColor:[0,0,0,0]});return i.draw(o),o.end(),!0}markFootprintsStale(){this.isPickingBufferStale=!0,this.isSizeTextureStale=!0,this.isDrawnSizeTextureStale=!0}updateSizeTexture(){var e;let{device:i,store:{pointsTextureSize:n},data:o}=this;if(!n||o.pointsNumber===void 0)return;let r=new Float32Array(n*n*4);for(let s=0;s<o.pointsNumber;s++)r[s*4]=o.getResolvedPointFootprint(s),r[s*4+1]=!o.pointDrawsImage(s)&&((e=o.pointShapes)==null?void 0:e[s])===ci.Square?1:0;(!this.sizeTexture||this.sizeTexture.width!==n||this.sizeTexture.height!==n)&&(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=i.createTexture({width:n,height:n,format:`rgba32float`})),this.sizeTexture.copyImageData({data:r,bytesPerRow:Y(`rgba32float`,n),mipLevel:0,x:0,y:0}),this.isSizeTextureStale=!1}markPositionsChanged(){this.positionVersion++}drawPointRing(e,i,n){let{config:o,store:r}=this;!this.drawHighlightedCommand||!this.drawHighlightedUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(this.drawHighlightedUniformStore.setUniforms({drawHighlightedUniforms:s$1(r$1({},this.getRingSizeUniforms(i)),{transformationMatrix:r.transformationMatrix4x4,pointsTextureSize:r.pointsTextureSize??0,sizeScale:o.pointSizeScale,worldOrigin:r.worldOrigin,screenSize:ue(r.screenSize,[0,0]),scalePointsOnZoom:o.scalePointsOnZoom?1:0,pointIndex:i,maxPointSize:r.maxPointSize,color:be(n,[0,0,0,1]),universalPointOpacity:o.pointOpacity,greyoutOpacity:o.pointGreyoutOpacity??-1,isDarkenGreyout:r.isDarkenGreyout??!1?1:0,backgroundColor:be(r.backgroundColor,[0,0,0,1]),greyoutColor:be(r.greyoutPointColor,[0,0,0,1]),animatePositions:this.shouldAnimatePointPositions?1:0,transitionProgress:this.transitionProgress,animateSizes:this.shouldAnimatePointSizes?1:0,pointDefaultSize:o.pointDefaultSize,width:.85,pixelRatio:o.pixelRatio})}),this.drawHighlightedCommand.setBindings({positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture}),this.drawHighlightedCommand.draw(e))}getRingSizeUniforms(e){var i,n,o;let{data:r}=this,s=((i=r.pointSizes)==null?void 0:i[e])??NaN;return{sourceSize:((n=this.sourceSizeData)==null?void 0:n[e])??s,targetSize:s,imageSize:r.pointDrawsImage(e)?((o=r.pointImageSizes)==null?void 0:o[e])??0:0}}ensureDrawVariant(){var e,i;if(!this.drawCommand)return;let n=this.isStrokeVariantWanted,o=!!this.ringColorBuffer;this.isStrokeCompiled===n&&this.isRingColorCompiled===o||(this.drawCommand.destroy(),this.drawCommand=void 0,(e=this.drawCoreCommand)==null||e.destroy(),this.drawCoreCommand=void 0,(i=this.drawPickingCommand)==null||i.destroy(),this.drawPickingCommand=void 0,this.isOcclusionCullingActive=!1,this.isStrokeCompiled=n,this.isRingColorCompiled=o,n||this.destroyStrokeBuffers(),this.initPrograms())}destroyStrokeBuffers(){for(let e of[this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer])e&&!e.destroyed&&e.destroy();this.sourceStrokeColorBuffer=void 0,this.targetStrokeColorBuffer=void 0,this.previousStrokeColorData=void 0,this.sourceStrokeWidthBuffer=void 0,this.targetStrokeWidthBuffer=void 0,this.previousStrokeWidthData=void 0}getDrawCommandDefines(){return r$1(r$1(r$1({USE_UNIFORM_BUFFERS:!0},Dc),this.isStrokeCompiled&&{POINT_STROKE:!0}),this.isRingColorCompiled&&{POINT_RING_COLORS:!0})}getDrawCommandModules(){return[co,di,Fs,wS,Gc]}getDrawCommandBufferLayout(){return[{name:`pointIndices`,format:`float32x2`},{name:`sourceSize`,format:`float32`},{name:`targetSize`,format:`float32`},{name:`sourceColor`,format:`float32x4`},{name:`targetColor`,format:`float32x4`},{name:`shape`,format:`float32`},{name:`imageIndex`,format:`float32`},{name:`imageSize`,format:`float32`},...this.isStrokeCompiled?[{name:`sourceStrokeColor`,format:`float32x4`},{name:`targetStrokeColor`,format:`float32x4`},{name:`sourceStrokeWidth`,format:`float32`},{name:`targetStrokeWidth`,format:`float32`}]:[],...this.isRingColorCompiled?[{name:`pointRingColor`,format:`float32x4`}]:[],{name:`renderRank`,format:`float32`}]}getRingUniforms(){return{ringDefaultColor:be(this.store.outlinedPointRingColor,[1,1,1,1]),ringDefaultShade:this.store.outlinedPointRingShade,ringContrast:Number.isFinite(this.config.outlinedPointRingContrast)?Math.min(1,Math.max(0,this.config.outlinedPointRingContrast)):Te.outlinedPointRingContrast}}getStrokeUniforms(){let{config:e,store:i}=this;return{strokeContrast:Math.min(1,Math.max(0,e.pointStrokeContrast)),strokeDefaultShade:i.pointDefaultStrokeShade,strokeDefaultWidth:Math.max(0,e.pointDefaultStrokeWidth),strokeDefaultColor:i.pointDefaultStrokeRgba??[0,0,0,1]}}ensurePositionTextures(e){(!this.currentPositionTexture||this.currentPositionTexture.width!==e||this.currentPositionTexture.height!==e)&&(this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionTexture=this.device.createTexture({width:e,height:e,format:`rgba32float`}),this.currentPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.currentPositionTexture]})),(!this.previousPositionTexture||this.previousPositionTexture.width!==e||this.previousPositionTexture.height!==e)&&(this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionTexture=this.device.createTexture({width:e,height:e,format:`rgba32float`}),this.previousPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.previousPositionTexture]}))}async waitForGpu(e=1e3){let i=this.device.createFence(),n;try{await Promise.race([i.signaled,new Promise(o=>{n=setTimeout(o,e)})])}finally{clearTimeout(n),i.destroy()}}writePositionTexture(e,i,n){e.copyImageData({data:i,bytesPerRow:Y(`rgba32float`,n),mipLevel:0,x:0,y:0})}ensurePickingBuffer(){var e;let{device:i,store:n}=this,[o,r]=n.screenSize;if(!o||!r)return!1;let{width:s,height:a}=zy(o,r);return this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.width===s&&this.pickingTexture.height===a||((e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=i.createTexture({width:s,height:a,format:`rgba32float`,usage:N.SAMPLE|N.RENDER}),this.pickingFbo=i.createFramebuffer({width:s,height:a,colorAttachments:[this.pickingTexture],depthStencilAttachment:`depth16unorm`}),this.isPickingBufferStale=!0),!0}getCursorPickingWindow(){if(!this.pickingFbo||this.pickingFbo.destroyed)return;let[e,i]=this.store.screenSize;if(!(!e||!i))return Fy(this.pickingFbo.width,this.pickingFbo.height,this.store.screenMousePosition[0],this.store.screenMousePosition[1],e,i)}ensureUpdatePositionProgram(){let{device:e,config:i,store:n}=this;this.updatePositionVertexCoordBuffer||(this.updatePositionVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.updatePositionUniformStore||(this.updatePositionUniformStore=new Rr$1(e,{updatePositionUniforms:{uniformTypes:{friction:`f32`,maxStep:`f32`},defaultUniforms:{friction:Lc(i.simulationFriction),maxStep:n.stepGuard}}})),this.updatePositionCommand||(this.updatePositionCommand=new Z(e,{fs:zS,vs:ve,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.updatePositionVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{updatePositionUniforms:this.updatePositionUniformStore.getManagedUniformBuffer(`updatePositionUniforms`)},parameters:K}))}rescaleInitialNodePositions(){if(!this.data.pointPositions)return;let e=this.data.pointPositions,i=e.length/2,n=this.store.referenceLength,o=n,r=n*n*.001,s=n*.1,a=n*Math.max(1.2,Math.sqrt(i)/n),[l,u]=this.store.worldOrigin,d=1/0,c=-1/0,h=1/0,p=-1/0;for(let y=0;y<e.length;y+=2){let w=e[y],_=e[y+1];Ee(e,y/2)||(d=Math.min(d,w),c=Math.max(c,w),h=Math.min(h,_),p=Math.max(p,_))}if(!Number.isFinite(d)){this.scaleX=void 0,this.scaleY=void 0;return}let m=c-d,S=p-h,C=Math.max(m,S);if(C===0){this.scaleX=y=>y-d+l,this.scaleY=y=>y-h+u;for(let y=0;y<i;y++)Ee(e,y)||(this.data.pointPositions[y*2]=this.scaleX(e[y*2]),this.data.pointPositions[y*2+1]=this.scaleY(e[y*2+1]));return}if(C>o){this.scaleX=void 0,this.scaleY=void 0;return}let P=i>r?a:s,R=P/C,T=(C-m)/2*R+(l-P/2),v=(C-S)/2*R+(u-P/2);this.scaleX=y=>(y-d)*R+T,this.scaleY=y=>(y-h)*R+v;for(let y=0;y<i;y++)Ee(e,y)||(this.data.pointPositions[y*2]=this.scaleX(e[y*2]),this.data.pointPositions[y*2+1]=this.scaleY(e[y*2+1]))}writeIndexBuffer(e,i){return!e||e.destroyed||e.byteLength!==i.byteLength?(e&&!e.destroyed&&e.destroy(),this.device.createBuffer({data:i,usage:y.INDEX|y.COPY_DST})):(e.write(i),e)}getDrawUniforms(){let{data:e,config:i,store:n}=this;return{vertex:s$1(r$1(r$1({ratio:i.pixelRatio,transformationMatrix:n.transformationMatrix4x4,pointsTextureSize:n.pointsTextureSize??0,sizeScale:i.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:ue(n.screenSize,[0,0]),greyoutColor:be(n.greyoutPointColor,[-1,-1,-1,-1]),backgroundColor:be(n.backgroundColor,[0,0,0,1]),scalePointsOnZoom:i.scalePointsOnZoom?1:0,maxPointSize:n.maxPointSize,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:this.transitionProgress,animateColors:this.shouldAnimatePointColors?1:0,animateSizes:this.shouldAnimatePointSizes?1:0,animatePositions:this.shouldAnimatePointPositions?1:0,pointDefaultColor:be(e.defaultRgba,[0,0,0,1]),pointDefaultSize:i.pointDefaultSize,pointsNumber:e.pointsNumber??0},this.getStrokeUniforms()),this.getRingUniforms()),{animateStrokeColors:this.shouldAnimateStrokeColors?1:0,animateStrokeWidths:this.shouldAnimateStrokeWidths?1:0}),fragment:{greyoutOpacity:i.pointGreyoutOpacity??-1,pointOpacity:i.pointOpacity,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,backgroundColor:be(n.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0}}}getDrawTextureBindings(){return{positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture,imageAtlasTexture:this.imageAtlasTexture,imageAtlasCoords:this.imageAtlasCoordsTexture}}getDrawCommandAttributes(){return r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1(r$1({},this.drawPointIndices&&{pointIndices:this.drawPointIndices}),this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer}),this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer}),this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer}),this.targetColorBuffer&&{targetColor:this.targetColorBuffer}),this.shapeBuffer&&{shape:this.shapeBuffer}),this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}),this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer}),this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer}),this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer}),this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer}),this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer}),this.ringColorBuffer&&{pointRingColor:this.ringColorBuffer}),this.renderRankBuffer&&{renderRank:this.renderRankBuffer})}};var Ys=class{constructor(e){this.isDestroyed=!1,this.gatheredVersion=-1,this.cachedVersion=-1,this.cachedPointList=-1,this.issuedVersion=-1,this.issuedPointList=-1,this.isReadbackWanted=!1,this.lastReadStep=-1,this.indices=[...e]}get hasPendingReadback(){var e;return((e=this.readback)==null?void 0:e.inFlight)??!1}get isReadbackPending(){var e;return((e=this.readback)==null?void 0:e.isPending)??!1}cancelReadback(){var e;(e=this.readback)!=null&&e.inFlight&&(this.readback.cancel(),this.issuedVersion=-1)}positions(e){var i,n;let{host:o}=this;if(!o||!this.indices.length)return/* @__PURE__ */ new Map;this.resolveReadback();let r=o.positionVersion,s=o.pointListVersion,a=o.stepVersion,l=a-this.lastReadStep>Fc;return this.lastReadStep=a,this.cached&&this.cachedVersion===r&&this.cachedPointList===s?this.cached:e!=null&&e.nonBlocking&&this.cached&&!l?(this.cachedPointList!==s&&this.dropGonePoints(),this.isReadbackWanted=!0,this.issuedVersion!==r&&!(((i=o.requestTick)==null?void 0:i.call(o))??!1)&&this.requestReadback(),this.cached):!this.positionsFbo||this.positionsFbo.destroyed?/* @__PURE__ */ new Map:(this.isReadbackWanted=!1,(n=this.readback)==null||n.cancel(),this.gather(),this.cached=this.buildMap(Me(o.device,this.positionsFbo)),this.cachedVersion=r,this.cachedPointList=s,this.issuedVersion=r,this.cached)}positionsArray(){let{host:e,indices:i}=this;if(!e||!i.length||!this.positionsFbo||this.positionsFbo.destroyed)return[];let n=new Array(i.length*2);this.gather();let o=Me(e.device,this.positionsFbo);for(let r=0,s=i.length;r<s;r+=1){let a=i[r],l=!e.data.isPointIndex(a)||e.data.pointPositions!==void 0&&Ee(e.data.pointPositions,a);n[r*2]=l?NaN:o[r*4],n[r*2+1]=l?NaN:o[r*4+1]}return n}setIndices(e){var i;this.indices=[...e],this.cached=void 0,this.cachedVersion=-1,this.issuedVersion=-1,this.isReadbackWanted=!1,(i=this.readback)==null||i.destroy(),this.readback=void 0,this.allocate()}destroy(){if(this.isDestroyed)return;this.isDestroyed=!0;let{host:e}=this;this.release(),e?.removeTracker(this)}attach(e){return this.isDestroyed?!1:(this.host=e,this.allocate(),!0)}release(){var e;(e=this.readback)==null||e.destroy(),this.readback=void 0,this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=void 0,this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=void 0,this.cached=void 0,this.host=void 0}gather(){let{host:e}=this;!e||!this.indices.length||this.gatheredVersion!==e.positionVersion&&(!this.indicesTexture||this.indicesTexture.destroyed||!this.positionsFbo||this.positionsFbo.destroyed||e.gatherTrackedPositions(this.indicesTexture,this.positionsFbo)&&(this.gatheredVersion=e.positionVersion))}requestReadback(){let{host:e}=this;if(!e||!this.isReadbackWanted||!this.indices.length)return;let i=e.positionVersion;if(this.issuedVersion===i||!this.positionsFbo||this.positionsFbo.destroyed)return;let n=e.device.gl,o=this.positionsFbo.handle;if(!n||!o)return;this.gather();let{width:r,height:s}=this.positionsFbo;this.readback||(this.readback=new bt(n,r*s*4)),this.readback.issue(o,0,0,r,s)&&(this.issuedVersion=i,this.issuedPointList=e.pointListVersion,this.isReadbackWanted=!1)}resolveReadback(){var e;let{host:i}=this;if(!i||!((e=this.readback)!=null&&e.inFlight))return;if(this.issuedPointList!==i.pointListVersion){this.readback.cancel(),this.issuedVersion=-1,this.isReadbackWanted=!0;return}let n=this.readback.poll();n?(this.cached=this.buildMap(n),this.cachedVersion=this.issuedVersion,this.cachedPointList=this.issuedPointList):this.readback.inFlight||(this.issuedVersion=-1)}allocate(){let{host:e,indices:i}=this;if(!e||!i.length)return;let n=Math.ceil(Math.sqrt(i.length)),o=new Float32Array(n*n*4).fill(-1);for(let[r,s]of i.entries())o[r*4]=s;(!this.indicesTexture||this.indicesTexture.destroyed||this.indicesTexture.width!==n)&&(this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=e.device.createTexture({width:n,height:n,format:`rgba32float`})),this.indicesTexture.copyImageData({data:o,bytesPerRow:Y(`rgba32float`,n),mipLevel:0,x:0,y:0}),(!this.positionsFbo||this.positionsFbo.destroyed||this.positionsFbo.width!==n)&&(this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=e.device.createFramebuffer({width:n,height:n,colorAttachments:[`rgba32float`]})),this.gatheredVersion=-1,this.gather()}dropGonePoints(){let{host:e,cached:i}=this;if(!e||!i)return;let n=/* @__PURE__ */ new Map;for(let[o,r]of i)e.data.isPointIndex(o)&&(e.data.pointPositions&&Ee(e.data.pointPositions,o)||n.set(o,r));this.cached=n,this.cachedPointList=e.pointListVersion}buildMap(e){let{host:i,indices:n}=this,o=/* @__PURE__ */ new Map;if(!i)return o;for(let r=0,s=n.length;r<s;r+=1){let a=n[r],l=e[r*4],u=e[r*4+1];l===void 0||u===void 0||i.data.isPointIndex(a)&&(i.data.pointPositions&&Ee(i.data.pointPositions,a)||o.set(a,[l,u]))}return o}};var Zs=class{constructor(e,i,n){if(this.isReady=!1,this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,this.isForceCollisionReady=!1,this._isDestroyed=!1,n?this.config=n:(this.config=ea(),e&&Zi(this.config,e)),this.store=new _s,this.store.adjustSpaceSize(this.config.spaceSize),this.data=new Is(this.config),i)this.deviceInitPromise=i,this.shouldDestroyDevice=!1;else{let r=document.createElement(`canvas`);this.deviceInitPromise=this.createDevice(r),this.shouldDestroyDevice=!0}let o=this.deviceInitPromise.then(r=>{var s;return this._isDestroyed?(this.shouldDestroyDevice&&((s=r.canvasContext)==null||s.destroy(),r.destroy()),r):(this._device=r,this.store.setWebGLMaxTextureSize(r.limits.maxTextureDimension2D),this.store.maxPointSize=Ec(r,this.config.pixelRatio),this.store.isSimulationRunning=this.config.enableSimulation,this.points=new js(r,this.config,this.store,this.data),this.points.withHostState=a=>this.withExternalDeviceState(a),this.config.enableSimulation&&this.ensureSimulationModules(),this.clusters=new Xs(r,this.config,this.store,this.data,this.points),this.config.randomSeed!==void 0&&this.store.addRandomSeed(this.config.randomSeed),this.isReady=!0,r)}).catch(r=>{throw this._device=void 0,this.isReady=!1,console.error(`Device initialization failed:`,r),r});this.ready=o.then(()=>{})}get device(){return this._device}get ownsDevice(){return this.shouldDestroyDevice}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return this._isDestroyed?!1:this.store.isSimulationRunning}get hasPendingCentroidReadback(){var e;return((e=this.clusters)==null?void 0:e.hasPendingCentroidReadback)??!1}get hasPendingOccupancyReadback(){var e;return((e=this.forceManyBody)==null?void 0:e.hasPendingOccupancyReadback)??!1}get isReadbackPending(){var e,i,n;return(((e=this.points)==null?void 0:e.isReadbackPending)??!1)||(((i=this.clusters)==null?void 0:i.isCentroidReadbackPending)??!1)||(((n=this.forceManyBody)==null?void 0:n.isOccupancyReadbackPending)??!1)}restartOccupancyMeasurement(){var e;(e=this.forceManyBody)==null||e.restartOccupancyMeasurement()}cancelPendingReadbacks(){var e,i,n;(e=this.points)==null||e.cancelPendingReadbacks(),(i=this.clusters)==null||i.cancelCentroidReadback(),(n=this.forceManyBody)==null||n.cancelOccupancyReadback()}setConfig(e){var i;if(this._isDestroyed||(fo(e),this.ensureDevice(()=>this.setConfig(e))))return;let n=r$1({},this.config);Zi(this.config,e,!0),this.applyEnableSimulationConfigChange(n),n.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.restartOccupancyMeasurement(),n.pointDefaultSize!==this.config.pointDefaultSize&&(this.data.updatePointSize(),(i=this.points)==null||i.updateSize()),(n.simulationCollisionRadius!==this.config.simulationCollisionRadius||n.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&n.pointDefaultSize!==this.config.pointDefaultSize)&&(this.isForceCollisionReady=!1),n.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.update(this.store.isSimulationRunning?this.store.alpha:0))}setPointPositions(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,i))||(this.data.inputPointPositions=e,this.points&&(this.points.shouldSkipRescale=i),this.isPointPositionsUpdateNeeded=!0,this.isPointSizeUpdateNeeded=!0,this.isPointClusterUpdateNeeded=!0,this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0)}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.data.inputPointSizes=e,this.isPointSizeUpdateNeeded=!0)}setLinks(e){this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.data.inputLinks=e,this.isForceLinkUpdateNeeded=!0)}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||(this.data.inputLinkStrength=e,this.isForceLinkUpdateNeeded=!0)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||(this.data.inputPointClusters=e,this.isPointClusterUpdateNeeded=!0)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||(this.data.inputClusterPositions=e,this.isPointClusterUpdateNeeded=!0)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||(this.data.inputClusterStrength=e,this.isPointClusterUpdateNeeded=!0)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||(this.data.inputPointAttractors=e,this.isForceAttractorUpdateNeeded=!0)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||(this.data.inputPointAttractorStrength=e,this.isForceAttractorUpdateNeeded=!0)}setPinnedPoints(e){var i;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e)))return;let n=e?.filter(r=>Number.isInteger(r)&&r>=0),o=n&&n.length>0?[...new Set(n)]:void 0;this.data.inputPinnedPoints=o,(i=this.points)==null||i.updatePinnedStatus()}setPinnedPoint(e,i){var n;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,i))||!Number.isInteger(e)||e<0)return;let o=new Set(this.data.inputPinnedPoints);i?o.add(e):o.delete(e),this.data.inputPinnedPoints=o.size>0?[...o]:void 0,(n=this.points)==null||n.setPointPinnedStatus(e,i)}isPointPinned(e){var i;return this._isDestroyed?!1:((i=this.data.inputPinnedPoints)==null?void 0:i.includes(e))??!1}setPointPosition(e,i,n){this.setPointPositionsByIndices([e],[i,n])}setPointPositionsByIndices(e,i){if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,i)))return;if(e.length*2!==i.length){console.warn(`setPointPositionsByIndices: expected ${e.length*2} coordinates for ${e.length} indices, got ${i.length}. Call ignored.`);return}let n=this.points;n&&this.withExternalDeviceState(()=>{n.setPointPositionsByIndices(e,i),n.gatherTrackers()})}applyData(e){this._isDestroyed||this.ensureDevice(()=>this.applyData(e))||this.update(e)}start(e=1){var i,n;if(this._isDestroyed||this.ensureDevice(()=>this.start(e))||!this.config.enableSimulation||!this.data.pointsNumber)return;let o=this.store.isSimulationRunning;this.store.isSimulationRunning=!0,this.store.simulationProgress=0,this.store.alpha=e,o||(n=(i=this.config).onSimulationStart)==null||n.call(i)}stop(){var e,i;if(this._isDestroyed||this.ensureDevice(()=>this.stop()))return;let n=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.simulationProgress=0,this.store.alpha=0,n&&((i=(e=this.config).onSimulationEnd)==null||i.call(e))}pause(){var e,i;this._isDestroyed||this.ensureDevice(()=>this.pause())||this.store.isSimulationRunning&&(this.store.isSimulationRunning=!1,(i=(e=this.config).onSimulationPause)==null||i.call(e))}unpause(){var e,i;this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.store.isSimulationRunning=!0,(i=(e=this.config).onSimulationUnpause)==null||i.call(e)))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),this.store.alpha<fi&&this.store.isSimulationRunning&&this.end())}getPointPositions(){return Array.from(this.getPointPositionsArray())}getPointPositionsArray(e){if(this._isDestroyed||!this._device||!this.points)return/* @__PURE__ */ new Float32Array(0);if(this.data.pointsNumber===void 0||!this.points.currentPositionFbo)return/* @__PURE__ */ new Float32Array(0);let i=Me(this._device,this.points.currentPositionFbo);return this.composePointPositions(i,e)}async getPointPositionsAsync(e){if(this._isDestroyed||!this._device||!this.points)return/* @__PURE__ */ new Float32Array(0);if(this.data.pointsNumber===void 0)return/* @__PURE__ */ new Float32Array(0);let i=await this.points.readPositionPixelsAsync();return!i||this._isDestroyed?/* @__PURE__ */ new Float32Array(0):this.composePointPositions(i,e)}getPointPositionTexture(){if(this._isDestroyed||!this.points)return;let e=this.points.currentPositionTexture;if(!(!e||e.destroyed||!this.store.pointsTextureSize))return{texture:e,pointCount:this.data.pointsNumber??0,textureSize:this.store.pointsTextureSize,version:this.points.positionVersion}}trackPoints(e){let i=new Ys(e);if(this._isDestroyed)return i;let n=()=>{var o;return(o=this.points)==null?void 0:o.addTracker(i)};return this.isReady?n():this.ensureDevice(n),i}getClusterPositions(e){if(this._isDestroyed||!this._device||!this.clusters)return[];if(this.data.pointClusters===void 0||this.clusters.clusterCount===void 0)return[];let i=this.clusters;return this.withExternalDeviceState(()=>{var n,o;e!=null&&e.nonBlocking&&i.resolveCentroidReadback();let r=i.getCentroidPositions(e?.nonBlocking);return e!=null&&e.nonBlocking&&i.needsCentroidReadback&&!(((o=(n=this.points)==null?void 0:n.requestTick)==null?void 0:o.call(n))??!1)&&i.requestCentroidReadback(),r})}collectReadbacks(e){var i,n,o,r,s;(i=this.points)==null||i.resolveTrackedPositionsReadback(),(n=this.points)==null||n.resolveSampledReadback(),(o=this.clusters)==null||o.resolveCentroidReadback(),e===void 0?(r=this.forceManyBody)==null||r.cancelOccupancyReadback():(s=this.forceManyBody)==null||s.collectOccupancy(e)}issueReadbacks(){var e,i,n,o;(e=this.points)==null||e.requestTrackedPositionsReadback(),(i=this.points)==null||i.requestSampledReadback(),(n=this.clusters)==null||n.requestCentroidReadback(),(o=this.forceManyBody)==null||o.issueOccupancy()}destroy(){var e,i,n,o;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,(e=this.points)==null||e.destroy(),(i=this.clusters)==null||i.destroy(),this.destroySimulationModules(),(n=this.forceMouse)==null||n.destroy(),this.forceMouse=void 0,this._device&&this.shouldDestroyDevice&&(this._device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this._device.submit(),(o=this._device.canvasContext)==null||o.destroy(),this._device.destroy()))}updateTextureSizes(){this.store.pointsTextureSize=Math.ceil(Math.sqrt(this.data.pointsNumber??0)),this.store.linksTextureSize=Math.ceil(Math.sqrt(this.data.linksNumber??0))}applyDataUpdates(){var e,i,n,o,r,s;let a=this.isPointPositionsUpdateNeeded;return this.points?(this.config.enableSimulation&&this.points.ensureSimulationResources(),this.isPointPositionsUpdateNeeded&&this.points.updatePositions(),this.isPointSizeUpdateNeeded&&this.points.updateSize(),this.isForceManyBodyUpdateNeeded&&((e=this.forceManyBody)==null||e.create()),(this.isForceManyBodyUpdateNeeded||this.isPointSizeUpdateNeeded)&&(this.isForceCollisionReady=!1),this.isForceLinkUpdateNeeded&&((i=this.forceLinkIncoming)==null||i.create(Ws.INCOMING),(n=this.forceLinkOutgoing)==null||n.create(Ws.OUTGOING)),this.isForceCenterUpdateNeeded&&((o=this.forceCenter)==null||o.create()),this.isForceAttractorUpdateNeeded&&(this.data.updateAttractors(),(r=this.forceAttractor)==null||r.create()),this.isPointClusterUpdateNeeded&&((s=this.clusters)==null||s.create()),this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,{positionsUpdated:a}):{positionsUpdated:!1}}initPrograms(){var e,i,n,o,r,s,a;this._isDestroyed||!this.points||!this.clusters||(this.points.initPrograms(),(e=this.forceGravity)==null||e.initPrograms(),(i=this.forceManyBody)==null||i.initPrograms(),(n=this.forceCenter)==null||n.initPrograms(),(o=this.forceLinkIncoming)==null||o.initPrograms(),(r=this.forceLinkOutgoing)==null||r.initPrograms(),(s=this.forceMouse)==null||s.initPrograms(),(a=this.forceAttractor)==null||a.initPrograms(),this.clusters.initPrograms())}runSimulationStep(e=!1,i){var n;return i!=null&&i.held||(n=this.forceManyBody)==null||n.cancelOccupancyReadback(),this.config.enableSimulation?this.withExternalDeviceState(()=>this.runStepPasses(e,i)):!1}end(){var e,i;this.store.isSimulationRunning=!1,this.store.simulationProgress=1,(i=(e=this.config).onSimulationEnd)==null||i.call(e)}withExternalDeviceState(e){let i=this._device;if(this.shouldDestroyDevice||!i)return e();let n=i.gl,o=n?D.get(n):void 0,r=o?.stateStack.length??0;try{return i.withParametersWebGL({blend:!1,depthTest:!1,depthMask:!0,scissorTest:!1,stencilTest:!1,cull:!1,colorMask:[!0,!0,!0,!0],nocatch:!0},e)}finally{if(o)for(;o.stateStack.length>r;)o.pop()}}ensureSimulationModules(){!this._device||!this.points||(this.forceGravity||(this.forceGravity=new Gs(this._device,this.config,this.store,this.data,this.points)),this.forceCenter||(this.forceCenter=new Os(this._device,this.config,this.store,this.data,this.points)),this.forceManyBody||(this.forceManyBody=new $s(this._device,this.config,this.store,this.data,this.points)),this.forceLinkIncoming||(this.forceLinkIncoming=new mo(this._device,this.config,this.store,this.data,this.points)),this.forceLinkOutgoing||(this.forceLinkOutgoing=new mo(this._device,this.config,this.store,this.data,this.points)),this.forceMouse||(this.forceMouse=new qs(this._device,this.config,this.store,this.data,this.points)),this.forceCollision||(this.forceCollision=new Us(this._device,this.config,this.store,this.data,this.points)),this.forceAttractor||(this.forceAttractor=new Bs(this._device,this.config,this.store,this.data,this.points)))}destroySimulationModules(){var e,i,n,o,r,s,a,l,u;(e=this.forceGravity)==null||e.destroy(),this.forceGravity=void 0,(i=this.forceCenter)==null||i.destroy(),this.forceCenter=void 0,(n=this.forceManyBody)==null||n.destroy(),this.forceManyBody=void 0,(o=this.forceLinkIncoming)==null||o.destroy(),this.forceLinkIncoming=void 0,(r=this.forceLinkOutgoing)==null||r.destroy(),this.forceLinkOutgoing=void 0,(s=this.forceMouse)==null||s.destroy(),this.forceMouse=void 0,(a=this.forceCollision)==null||a.destroy(),this.forceCollision=void 0,(l=this.forceAttractor)==null||l.destroy(),this.forceAttractor=void 0,this.isForceCollisionReady=!1,(u=this.points)==null||u.destroySimulationResources()}markForcesDirty(){this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0}invalidateCollisionResources(){this.isForceCollisionReady=!1}runStepPasses(e,i){var n,o,r,s,a,l,u,d,c,h,p,m,S,C,P,R,T,v,y,w,_,D,B,U,j,N,X,x,z,I,E,H,$,W,ee;let{config:{simulationGravity:ae,simulationCenter:Se,simulationCollision:le},store:{isSimulationRunning:Ce}}=this;i!=null&&i.applyMouseRepulsion&&((n=this.points)==null||n.swapFbo(),(o=this.forceMouse)==null||o.run(),(r=this.points)==null||r.updatePosition());let _e=e||Ce&&!(i!=null&&i.blockedByInteraction);if(_e){le&&!this.isForceCollisionReady&&((s=this.forceCollision)==null||s.create(),(a=this.forceCollision)==null||a.initPrograms(),this.isForceCollisionReady=!0);let Pe=le?(l=this.forceCollision)==null?void 0:l.resolvedSizeTexture:void 0;if(ae&&((u=this.points)==null||u.swapFbo(),(d=this.forceGravity)==null||d.run(),(c=this.points)==null||c.updatePosition()),Se&&((h=this.points)==null||h.swapFbo(),(p=this.forceCenter)==null||p.run(),(m=this.points)==null||m.updatePosition()),(S=this.points)==null||S.swapFbo(),(C=this.forceManyBody)==null||C.run(i?.held===!0),(P=this.points)==null||P.updatePosition(),this.store.linksTextureSize&&((R=this.points)==null||R.swapFbo(),(T=this.forceLinkIncoming)==null||T.run(Pe),(v=this.points)==null||v.updatePosition(),(y=this.points)==null||y.swapFbo(),(w=this.forceLinkOutgoing)==null||w.run(Pe),(_=this.points)==null||_.updatePosition()),(this.data.pointClusters||this.data.clusterPositions)&&((D=this.points)==null||D.swapFbo(),(B=this.clusters)==null||B.run(),(U=this.points)==null||U.updatePosition()),(j=this.forceAttractor)!=null&&j.isActive&&((N=this.points)==null||N.swapFbo(),this.forceAttractor.run(),(X=this.points)==null||X.updatePosition()),le){let Ie=this.config.simulationCollisionIterations,ne=Number.isFinite(Ie)?Math.max(1,Math.floor(Ie)):1;for(let Ji=0;Ji<ne;Ji++)(x=this.points)==null||x.swapFbo(),(z=this.forceCollision)==null||z.run(),(I=this.points)==null||I.updatePosition(1)}this.store.alpha+=this.store.addAlpha(this.config.simulationDecay),i!=null&&i.applyMouseRepulsion&&(this.store.alpha=Math.max(this.store.alpha,.1)),this.store.simulationProgress=Math.sqrt(Math.min(1,fi/this.store.alpha)),this.points&&(this.points.stepVersion+=1),(W=($=this.config).onSimulationTick)==null||W.call($,this.store.alpha,(E=this.store.hoveredPoint)==null?void 0:E.index,(H=this.store.hoveredPoint)==null?void 0:H.position)}return(ee=this.points)==null||ee.gatherTrackers(),_e}applyEnableSimulationConfigChange(e){var i,n,o,r;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.ensureSimulationModules(),this.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,(n=(i=this.config).onSimulationStart)==null||n.call(i);return}let s=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,s&&((r=(o=this.config).onSimulationEnd)==null||r.call(o)),this.destroySimulationModules()}update(e=this.store.alpha){this.data.update(),this.updateTextureSizes(),this.applyDataUpdates(),this.initPrograms(),this.store.alpha=e}ensureDevice(e){return this.isReady?!1:(this.ready.then(()=>{this._isDestroyed||e()}).catch(i=>{console.error(`Device initialization failed`,i)}),!0)}async createDevice(e){return await Gs$1.createDevice({type:`webgl`,adapters:[Xn$1],webgl:{antialias:!1},createCanvasContext:{canvas:e,useDevicePixels:this.config.pixelRatio,autoResize:!0,width:void 0,height:void 0}})}composePointPositions(e,i){let n=this.data.pointsNumber??0,o=i&&i.length>=n*2?i:new Float32Array(n*2);for(let r=0;r<n;r+=1){if(this.data.pointPositions&&Ee(this.data.pointPositions,r)){o[r*2]=NaN,o[r*2+1]=NaN;continue}o[r*2]=e[r*4+0],o[r*2+1]=e[r*4+1]}return o}};var WS=500;var zc=10;var vo=class{constructor(e,i,n){this.config=ea(),this.isReady=!1,this.requestAnimationFrameId=0,this.readbackWaitTimeoutId=0,this.readbackWaitStartedAt=0,this._shouldSyncScreenSize=!1,this.isRightClickMouse=!1,this._longPressStartX=0,this._longPressStartY=0,this._shouldSuppressNextClick=!1,this._instanceId=py(),this._findHoveredItemExecutionCount=0,this._isPointerOnCanvas=!1,this._lastMouseX=0,this._lastMouseY=0,this._lastCheckedMouseX=0,this._lastCheckedMouseY=0,this._shouldForceHoverDetection=!1,this._lastPickingMatrix=[],this._isFirstRenderAfterInit=!0,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointRingColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointShapeUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkArrowUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this._isDestroyed=!1,i&&Zi(this.config,i),this._isHeadless=!e,this.simulation=new Zs(void 0,n,this.config),this.store=this.simulation.store,this.graph=this.simulation.data,this.zoomInstance=new Ms(this.store,this.config),this.transition=new Rs(this.config),this.dragInstance=new Ns(this.store,this.config,this.transition);let o=this.simulation.ready.then(async()=>{let r=this.simulation.device;if(!(this._isDestroyed||!r)){if(this.device=r,!this._isHeadless){let s=this.validateDevice(r);n&&s.setProps({useDevicePixels:this.config.pixelRatio}),this.store.div=e;let a=s.canvas;if(a.parentNode!==this.store.div&&(a.parentNode&&a.parentNode.removeChild(a),this.store.div.appendChild(a)),this.addAttribution(),a.style.width=`100%`,a.style.height=`100%`,this.canvas=a,this.updateCanvasTouchAction(),await Promise.race([s.initialized,new Promise(l=>{setTimeout(l,500)})]),this._isDestroyed)return;typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(()=>{this._shouldSyncScreenSize=!0,this.requestRender()}),this.resizeObserver.observe(this.canvas))}this._isHeadless||this.initInteractions(),this.points=this.simulation.points,this.points&&(this.points.transition=this.transition),this.points&&(this.points.requestTick=()=>this._isHeadless||!this.config.enableRenderLoop?!1:(this.requestRender(),!0)),this.lines=new Es(r,this.config,this.store,this.graph,this.points),this.store.backgroundColor=qe(this.config.backgroundColor),this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),this.config.focusedPointIndex!==void 0&&this.store.setFocusedPoint(this.config.focusedPointIndex),this.store.setGreyoutPointColor(this.config.pointGreyoutColor),this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),this.store.setHoveredLinkColor(this.config.hoveredLinkColor),this.store.updateLinkHoveringEnabled(this.config),!this._isHeadless&&this.config.showFPSMonitor&&(this.fpsMonitor=new po(this.canvas,this.store.div)),this.isReady=!0,this.setZoomLevel(this.config.initialZoomLevel??1)}}).catch(r=>{throw this.device=void 0,this.isReady=!1,console.error(`Device initialization failed:`,r),r});this.ready=o.then(()=>{})}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return this._isDestroyed?!1:this.store.isSimulationRunning}get maxPointSize(){return this._isDestroyed?0:this.store.maxPointSize}setConfig(e){if(this._isDestroyed||(fo(e),this.ensureDevice(()=>this.setConfig(e))))return;let i=r$1({},this.config);by(this.config),Zi(this.config,e),this.preserveInitOnlyFields(i),this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateStateFromConfig(i)}setConfigPartial(e){if(this._isDestroyed||(fo(e),this.ensureDevice(()=>this.setConfigPartial(e))))return;let i=r$1({},this.config);Zi(this.config,e,!0),this.preserveInitOnlyFields(i),`linkDefaultColor`in e&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),this.updateStateFromConfig(i)}setPointPositions(e,i){var n;if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,i)))return;this.simulation.setPointPositions(e,i);let o=(n=this.points)==null?void 0:n.currentPositionTexture;o&&!o.destroyed&&this.transition.queue(ie.Positions),this.isLinksUpdateNeeded=!0,this.isPointColorUpdateNeeded=!0,this.isPointStrokeColorUpdateNeeded=!0,this.isPointStrokeWidthUpdateNeeded=!0,this.isPointShapeUpdateNeeded=!0,this.isPointImageIndicesUpdateNeeded=!0,this.isPointImageSizesUpdateNeeded=!0}setPointColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointColors(e))||(this.graph.inputPointColors=e,this.isPointColorUpdateNeeded=!0,this.transition.queue(ie.PointColors))}getPointColors(){if(this._isDestroyed)return/* @__PURE__ */ new Float32Array;if(this.graph.pointColors===void 0||this.graph.pointsNumber===void 0)return/* @__PURE__ */ new Float32Array;let e=new Float32Array(this.graph.pointsNumber*4);for(let i=0;i<this.graph.pointsNumber;i++)for(let n=0;n<4;n++)e[i*4+n]=this.graph.getResolvedPointColorChannel(i,n);return e}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.simulation.setPointSizes(e),this.isPointImageSizesUpdateNeeded=!0,this.transition.queue(ie.PointSizes))}setPointRingColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRingColors(e))||(this.graph.inputPointRingColors=e,this.isPointRingColorUpdateNeeded=!0)}setPointStrokeColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeColors(e))||(this.graph.inputPointStrokeColors=e,this.isPointStrokeColorUpdateNeeded=!0,this.graph.hasPointStroke&&this.transition.queue(ie.PointStrokeColors))}setPointStrokeWidths(e){if(this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeWidths(e)))return;let i=this.graph.hasPointStroke;this.graph.inputPointStrokeWidths=e,this.graph.hasPositiveStrokeWidth=e.some(n=>n>0),this.isPointStrokeWidthUpdateNeeded=!0,(i||this.graph.hasPointStroke)&&this.transition.queue(ie.PointStrokeWidths)}setPointShapes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointShapes(e))||(this.graph.inputPointShapes=e,this.isPointShapeUpdateNeeded=!0)}setImageData(e){var i;if(this._isDestroyed||this.ensureDevice(()=>this.setImageData(e)))return;let n=this.graph.inputImageData;this.graph.inputImageData=e,((i=this.points)==null?void 0:i.createAtlas())===!1&&(this.graph.inputImageData=n),this.requestRender()}setPointImageIndices(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageIndices(e))||(this.graph.inputPointImageIndices=e,this.isPointImageIndicesUpdateNeeded=!0)}setPointImageSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageSizes(e))||(this.graph.inputPointImageSizes=e,this.isPointImageSizesUpdateNeeded=!0)}setPointRenderOrder(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRenderOrder(e))||(this.graph.inputPointRenderOrder=e??void 0)}getPointSizes(){if(this._isDestroyed)return/* @__PURE__ */ new Float32Array;if(this.graph.pointSizes===void 0||this.graph.pointsNumber===void 0)return/* @__PURE__ */ new Float32Array;let e=new Float32Array(this.graph.pointsNumber);for(let i=0;i<this.graph.pointsNumber;i++)e[i]=this.graph.getResolvedPointSize(i);return e}setLinks(e){var i;this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.simulation.setLinks(e),this.isLinksUpdateNeeded=!0,this.isLinkColorUpdateNeeded=!0,this.isLinkWidthUpdateNeeded=!0,e.length!==((i=this.graph.links)==null?void 0:i.length)&&(this.isLinkArrowUpdateNeeded=!0),this.isLinkStyleUpdateNeeded=!0)}setLinkColors(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkColors(e))||(this.graph.inputLinkColors=e,this.isLinkColorUpdateNeeded=!0,this.transition.queue(ie.LinkColors))}getLinkColors(){if(this._isDestroyed)return/* @__PURE__ */ new Float32Array;let e=this.graph.linkColors;if(!e)return/* @__PURE__ */ new Float32Array;let i=new Float32Array(e.length);for(let n=0;n<e.length;n++)i[n]=this.graph.getResolvedLinkColorChannel(Math.floor(n/4),n%4);return i}setLinkWidths(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkWidths(e))||(this.graph.inputLinkWidths=e,this.isLinkWidthUpdateNeeded=!0,this.transition.queue(ie.LinkWidths))}getLinkWidths(){if(this._isDestroyed)return/* @__PURE__ */ new Float32Array;let e=this.graph.linkWidths;return e?Float32Array.from(e,(i,n)=>this.graph.getResolvedLinkWidth(n)):/* @__PURE__ */ new Float32Array}getLinkWidthByIndex(e){var i;if(!(this._isDestroyed||((i=this.graph.linkWidths)==null?void 0:i[e])===void 0))return this.lines&&this.transition.isActiveFor(ie.LinkWidths)?this.lines.getAnimatedWidth(e,this.transition.progress):this.graph.getResolvedLinkWidth(e)}setLinkArrows(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkArrows(e))||(this.graph.linkArrowsBoolean=e,this.isLinkArrowUpdateNeeded=!0)}setLinkArrowPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkArrowPositions(e))||(this.graph.inputLinkArrowPositions=e,this.isLinkArrowUpdateNeeded=!0)}getLinkArrowPositions(){if(this._isDestroyed)return/* @__PURE__ */ new Float32Array;let e=new Float32Array(this.graph.linksNumber??0);for(let i=0;i<e.length;i++)e[i]=this.graph.getResolvedLinkArrowPosition(i);return e}setLinkStyles(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStyles(e))||(this.graph.inputLinkStyles=e,this.isLinkStyleUpdateNeeded=!0)}getLinkStyles(){return this._isDestroyed?/* @__PURE__ */ new Float32Array:this.graph.linkStyles??/* @__PURE__ */ new Float32Array}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||this.simulation.setLinkStrength(e)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||this.simulation.setPointClusters(e)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||this.simulation.setClusterPositions(e)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||this.simulation.setPointClusterStrength(e)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||this.simulation.setPointAttractors(e)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||this.simulation.setPointAttractorStrength(e)}setPinnedPoints(e){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e))||(this.simulation.setPinnedPoints(e),this.requestRender())}setPinnedPoint(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,i))||(this.simulation.setPinnedPoint(e,i),this.requestRender())}isPointPinned(e){return this._isDestroyed?!1:this.simulation.isPointPinned(e)}setPointPosition(e,i,n){this.setPointPositionsByIndices([e],[i,n])}setPointPositionsByIndices(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,i))||(this.simulation.setPointPositionsByIndices(e,i),this.markPickingBuffersStale(),this.requestRender())}render(e,i){var n,o,r,s,a,l,u;if(this._isDestroyed||this.ensureDevice(()=>this.render(e,i)))return;this.graph.updatePoints(),this.graph.updateLinks();let{fitViewOnInit:d,fitViewDelay:c,fitViewPadding:h,fitViewDuration:p,fitViewByPointsInRect:m,fitViewByPointIndices:S,initialZoomLevel:C}=this.config;if(!this.graph.pointsNumber&&!this.graph.linksNumber){this.updateGraphData(),(n=this.points)==null||n.updateRingColor(),(o=this.points)==null||o.resetSampledReadback(),(r=this.points)==null||r.releaseStatusState(),(s=this.lines)==null||s.releaseStatusState(),this.stopFrames(),this._isHeadless||(pe(this.canvas).style(`cursor`,null),this.device&&(this.device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this.device.submit()));return}!this._isHeadless&&this._isFirstRenderAfterInit&&d&&C===void 0&&(this._fitViewOnInitTimeoutID=window.setTimeout(()=>{S?this.fitViewByPointIndices(S,p,h):m?this.setZoomTransformByPointPositions(new Float32Array(this.flatten(m)),p,void 0,h):this.fitView(p,h)},c)),this.transition.setDurationOverride(this._isHeadless?0:i),this.update(e,{animate:!0}),this.transition.isPendingFor(ie.Positions)&&this.store.isSimulationRunning&&this.transition.duration>0&&!this._isFirstRenderAfterInit&&(this.store.isSimulationRunning=!1,(l=(a=this.config).onSimulationPause)==null||l.call(a));let P=(u=this.points)==null?void 0:u.currentPositionTexture;this.transition.isPending&&(!P||P.destroyed)&&this.transition.abort(),this.transition.start(),this._shouldForceHoverDetection=!0,this.requestRender(),this._isFirstRenderAfterInit=!1}zoomToPointByIndex(e,i=700,n=3,o=!0,r=!0){if(this._isDestroyed||this.ensureDevice(()=>this.zoomToPointByIndex(e,i,n,o,r))||!this.device||!this.points||!this.canvasD3Selection)return;let s=this.graph.pointPositions;if(!s||Ee(s,e))return;let{store:{screenSize:a}}=this,l=Me(this.device,this.points.currentPositionFbo);if(e===void 0)return;let u=l[e*4+0],d=l[e*4+1];if(u===void 0||d===void 0)return;let c=this.zoomInstance.getDistanceToPoint([u,d]),h=o?n:Math.max(this.getZoomLevel(),n);if(c<Math.min(a[0],a[1]))this.setZoomTransformByPointPositions(new Float32Array([u,d]),i,h,void 0,r);else{this.zoomInstance.shouldEnableSimulationDuringZoomOverride=r;let p=this.zoomInstance.getTransform([u,d],h),m=this.zoomInstance.getMiddlePointTransform([u,d]);this.canvasD3Selection.transition().ease(lr).duration(i/2).call(this.zoomInstance.behavior.transform,m).transition().ease(ur).duration(i/2).call(this.zoomInstance.behavior.transform,p)}}zoom(e,i=0,n=!0){this._isDestroyed||this.setZoomLevel(e,i,n)}setZoomLevel(e,i=0,n=!0){this._isDestroyed||this.ensureDevice(()=>this.setZoomLevel(e,i,n))||this.canvasD3Selection&&(this.zoomInstance.shouldEnableSimulationDuringZoomOverride=n,i===0?this.canvasD3Selection.call(this.zoomInstance.behavior.scaleTo,e):this.canvasD3Selection.transition().duration(i).call(this.zoomInstance.behavior.scaleTo,e))}getZoomLevel(){return this._isDestroyed?0:this.zoomInstance.eventTransform.k}getPointPositions(){return this._isDestroyed?[]:this.simulation.getPointPositions()}getPointPositionsArray(e){return this._isDestroyed?/* @__PURE__ */ new Float32Array(0):this.simulation.getPointPositionsArray(e)}async getPointPositionsAsync(e){return this._isDestroyed?/* @__PURE__ */ new Float32Array(0):await this.simulation.getPointPositionsAsync(e)}getPointPositionTexture(){if(!this._isDestroyed)return this.simulation.getPointPositionTexture()}getClusterPositions(e){return this._isDestroyed?[]:this.simulation.getClusterPositions(e)}fitView(e=250,i=.1,n=!0){this._isDestroyed||this.ensureDevice(()=>this.fitView(e,i,n))||this.setZoomTransformByPointPositions(this.getFitViewPositions(),e,void 0,i,n)}fitViewByPointIndices(e,i=250,n=.1,o=!0){if(this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointIndices(e,i,n,o)))return;let r=this.getFitViewPositions(),s=new Float32Array(e.length*2);for(let[a,l]of e.entries())s[a*2]=r[l*2],s[a*2+1]=r[l*2+1];this.setZoomTransformByPointPositions(s,i,void 0,n,o)}fitViewByPointPositions(e,i=250,n=.1,o=!0){this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointPositions(e,i,n,o))||this.setZoomTransformByPointPositions(new Float32Array(e),i,void 0,n,o)}setZoomTransformByPointPositions(e,i=250,n,o=.1,r=!0){var s;if(this._isDestroyed||this.ensureDevice(()=>this.setZoomTransformByPointPositions(e,i,n,o,r)))return;this.zoomInstance.shouldEnableSimulationDuringZoomOverride=r,this.syncScreenSize();let a=this.zoomInstance.getTransform(e,n,o);(s=this.canvasD3Selection)==null||s.transition().ease(dr).duration(i).call(this.zoomInstance.behavior.transform,a)}findPointsInRect(e){if(this._isDestroyed)return[];if(!this.isReady||!this.device||!this.points)return[];let[[i,n],[o,r]]=e,s=Math.min(i,o),a=Math.max(i,o),l=Math.min(n,r),u=Math.max(n,r),d=this.store.screenSize[1];return this.store.searchArea=[[s,d-u],[a,d-l]],this.points.findPointsInRect()?yc(Me(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}findPointsInPolygon(e){if(this._isDestroyed)return[];if(!this.isReady||!this.device||!this.points)return[];if(e.length<3)return console.warn(`Polygon path requires at least 3 points to form a polygon.`),[];let i=this.store.screenSize[1],n=e.map(([o,r])=>[o,i-r]);return this.points.updatePolygonPath(n),this.points.findPointsInPolygon()?yc(Me(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}getNeighboringPointIndices(e){return this._isDestroyed?[]:this.graph.getNeighboringPointIndices(e)}getConnectedLinkIndices(e){return this._isDestroyed?[]:this.graph.getConnectedLinkIndices(e)}getConnectedPointIndices(e){return this._isDestroyed?[]:this.graph.getConnectedPointIndices(e)}spaceToScreenPosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertSpaceToScreenPosition(e)}screenToSpacePosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertScreenToSpacePosition(e)}spaceToScreenRadius(e){return this._isDestroyed?0:this.zoomInstance.convertSpaceToScreenRadius(e)}getPointRadiusByIndex(e){if(this._isDestroyed||this.graph.pointSizes===void 0&&this.graph.pointImageSizes===void 0||!this.graph.isPointIndex(e))return;let i=this.points&&this.transition.isActiveFor(ie.PointSizes)?this.points.getAnimatedSize(e,this.transition.progress):void 0;return this.graph.getResolvedPointFootprint(e,i)}trackPointPositionsByIndices(e){if(this._isDestroyed)return;let i=e??[];this.tracker?this.tracker.setIndices(i):this.tracker=this.simulation.trackPoints(i)}getTrackedPointPositionsMap(e){return this._isDestroyed||!this.tracker?/* @__PURE__ */ new Map:this.tracker.positions(e)}getTrackedPointPositionsArray(){return this._isDestroyed||!this.tracker?[]:this.tracker.positionsArray()}getSampledPointPositionsMap(e){let i=this.points;return this._isDestroyed||!i?/* @__PURE__ */ new Map:this.simulation.withExternalDeviceState(()=>i.getSampledPointPositionsMap(e?.nonBlocking))}getSampledPoints(e){let i=this.points;return this._isDestroyed||!i?{indices:[],positions:[]}:this.simulation.withExternalDeviceState(()=>i.getSampledPoints(e?.nonBlocking))}getSampledLinkPositionsMap(){return this._isDestroyed||!this.lines?/* @__PURE__ */ new Map:this.lines.getSampledLinkPositionsMap()}getSampledLinks(){return this._isDestroyed||!this.lines?{indices:[],positions:[],angles:[]}:this.lines.getSampledLinks()}getScaleX(){if(!(this._isDestroyed||!this.points))return this.points.scaleX}getScaleY(){if(!(this._isDestroyed||!this.points))return this.points.scaleY}start(e=1){this._isDestroyed||this.ensureDevice(()=>this.start(e))||this.config.enableSimulation&&this.graph.pointsNumber&&(this.transition.isActiveFor(ie.Positions)&&this.transition.end(!0),this.simulation.start(e),this.requestRender())}stop(){this._isDestroyed||this.simulation.stop()}pause(){this._isDestroyed||this.ensureDevice(()=>this.pause())||this.simulation.pause()}unpause(){this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.transition.isActiveFor(ie.Positions)&&this.transition.end(!0),this.simulation.unpause(),this.requestRender()))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),(this._isHeadless||!this.config.enableRenderLoop)&&this.store.alpha<fi&&this.store.isSimulationRunning&&this.end(),this.requestRender())}setViewTransform(e,i){var n;if(!this._isDestroyed&&!this.ensureDevice(()=>this.setViewTransform(e,i))){if(i){let[o,r]=i,[s,a]=this.store.screenSize;this.store.updateScreenSize(o,r),(o!==s||r!==a)&&((n=this.points)==null||n.updateSampledPointsGrid())}this.zoomInstance.applyEventTransform(gt.translate(e.x,e.y).scale(e.k)),this.markPickingBuffersStale(),this.requestRender()}}drawToRenderPass(e,i){var n,o,r;this._isDestroyed||!this.device||!this.store.pointsTextureSize||((i?.links??!0)&&this.config.renderLinks!==!1&&this.store.linksTextureSize&&this.graph.linksNumber&&this.graph.linksNumber>0&&((n=this.lines)==null||n.draw(e,i?.picking)),(i?.points??!0)&&(i!=null&&i.picking?(o=this.points)==null||o.drawPicking(e,i.picking.alpha):(r=this.points)==null||r.draw(e)))}setHostHoveredPoint(e){this._isDestroyed||(this.store.hostHoveredPointIndex=e,this.requestRender())}setHostHoveredLink(e){this._isDestroyed||(this.store.hostHoveredLinkIndex=e,this.requestRender())}renderOneFrame(){this._isDestroyed||this.ensureDevice(()=>this.renderOneFrame())||this._isHeadless||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.store.alpha<fi&&this.store.isSimulationRunning&&this.end(),this.renderFrame())}destroy(){var e,i,n,o,r;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,this.transition.abort(),window.clearTimeout(this._fitViewOnInitTimeoutID),this.cancelLongPress(),this.stopFrames(),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=void 0,this.canvasD3Selection&&this.canvasD3Selection.on(`.cosmos`,null).on(`.drag`,null).on(`.zoom`,null),pe(document).on(`.cosmos-${this._instanceId}`,null),(i=this.zoomInstance)!=null&&i.behavior&&this.zoomInstance.behavior.on(`start.detect`,null).on(`zoom.detect`,null).on(`end.detect`,null),(n=this.dragInstance)!=null&&n.behavior&&this.dragInstance.behavior.on(`start.detect`,null).on(`drag.detect`,null).on(`end.detect`,null),(o=this.fpsMonitor)==null||o.destroy(),(r=this.lines)==null||r.destroy(),this.simulation.destroy(),this.simulation.ownsDevice&&this.canvas&&this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),this.attributionDivElement&&this.attributionDivElement.parentNode&&this.attributionDivElement.parentNode.removeChild(this.attributionDivElement),this.canvasD3Selection=void 0,this.attributionDivElement=void 0)}create(){if(this._isDestroyed||this.ensureDevice(()=>this.create())||!this.points||!this.lines)return;let{positionsUpdated:e}=this.simulation.applyDataUpdates();e&&(this.lines.isLinkIndexBufferStale=!0),(this.isPointRingColorUpdateNeeded||e)&&this.points.updateRingColor(),this.isPointColorUpdateNeeded&&this.points.updateColor(),this.isPointStrokeColorUpdateNeeded&&this.points.updateStrokeColor(),this.isPointStrokeWidthUpdateNeeded&&this.points.updateStrokeWidth(),this.isPointImageIndicesUpdateNeeded&&this.points.updateImageIndices(),this.isPointImageSizesUpdateNeeded&&this.points.updateImageSizes(),this.points.updateRenderOrder(),this.isLinksUpdateNeeded&&this.lines.updatePointsBuffer(),this.isLinkColorUpdateNeeded&&this.lines.updateColor(),this.isLinkWidthUpdateNeeded&&this.lines.updateWidth(),this.isLinkStyleUpdateNeeded&&this.lines.updateStyle(),this.isPointRingColorUpdateNeeded=!1,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.requestRender()}flatten(e){return e.flat()}pair(e){let i=Math.floor(e.length/2),n=new Array(i);for(let o=0;o<i;o++)n[o]=[e[o*2],e[o*2+1]];return n}preserveInitOnlyFields(e){this.config.initialZoomLevel=e.initialZoomLevel,this.config.randomSeed=e.randomSeed,this.config.attribution=e.attribution}getFitViewPositions(){return this.transition.isActive&&this.transition.isActiveFor(ie.Positions)&&this.graph.pointPositions&&this.graph.pointPositions?new Float32Array(this.graph.pointPositions):new Float32Array(this.getPointPositions())}updateStateFromConfig(e){var i,n,o,r,s,a,l,u,d,c,h,p,m,S,C;let P=this.graph.linkArrowOverrides,R=!P&&e.linkDefaultArrows!==this.config.linkDefaultArrows,T=(P||this.config.linkDefaultArrows)&&e.linkDefaultArrowPosition!==this.config.linkDefaultArrowPosition;(R||T)&&(e.spaceSize!==this.config.spaceSize||!e.enableSimulation&&this.config.enableSimulation?this.isLinkArrowUpdateNeeded=!0:(i=this.lines)==null||i.updateArrow(),this._shouldForceHoverDetection=!0),this.applyEnableSimulationConfigChange(e),e.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.simulation.restartOccupancyMeasurement(),e.pointDefaultColor!==this.config.pointDefaultColor&&(this.graph.updatePointColor(),(n=this.points)==null||n.updateColor()),e.pointDefaultSize!==this.config.pointDefaultSize&&(this.graph.updatePointSize(),(o=this.points)==null||o.updateSize(),this.graph.updatePointImageSizes(),(r=this.points)==null||r.updateImageSizes()),e.pointDefaultShape!==this.config.pointDefaultShape&&(this.graph.updatePointShape(),(s=this.points)==null||s.updateShape(),this._shouldForceHoverDetection=!0),e.linkDefaultColor!==this.config.linkDefaultColor&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),e.linkDefaultWidth!==this.config.linkDefaultWidth&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),e.linkDefaultStyle!==this.config.linkDefaultStyle&&(this.graph.updateLinkStyles(),(a=this.lines)==null||a.updateStyle()),e.linkColorInterpolateFromEndpoints!==this.config.linkColorInterpolateFromEndpoints&&((l=this.points)==null||l.updateColor()),e.linkBlending!==this.config.linkBlending&&((u=this.lines)==null||u.updateLinkBlending()),(e.curvedLinkSegments!==this.config.curvedLinkSegments||e.curvedLinks!==this.config.curvedLinks)&&((d=this.lines)==null||d.updateCurveLineGeometry()),e.backgroundColor!==this.config.backgroundColor&&(this.store.backgroundColor=qe(this.config.backgroundColor)),e.hoveredPointRingColor!==this.config.hoveredPointRingColor&&this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),e.focusedPointRingColor!==this.config.focusedPointRingColor&&this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),e.pointGreyoutColor!==this.config.pointGreyoutColor&&this.store.setGreyoutPointColor(this.config.pointGreyoutColor),e.hoveredLinkColor!==this.config.hoveredLinkColor&&this.store.setHoveredLinkColor(this.config.hoveredLinkColor),e.focusedPointIndex!==this.config.focusedPointIndex&&this.store.setFocusedPoint(this.config.focusedPointIndex),e.outlinedPointRingColor!==this.config.outlinedPointRingColor&&this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),e.pointDefaultStrokeColor!==this.config.pointDefaultStrokeColor&&this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),(e.highlightedPointIndices!==this.config.highlightedPointIndices||e.outlinedPointIndices!==this.config.outlinedPointIndices)&&((c=this.points)==null||c.updatePointStatus()),e.highlightedLinkIndices!==this.config.highlightedLinkIndices&&((h=this.lines)==null||h.updateLinkStatus()),(e.simulationCollisionRadius!==this.config.simulationCollisionRadius||e.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&e.pointDefaultSize!==this.config.pointDefaultSize)&&this.simulation.invalidateCollisionResources(),e.pixelRatio!==this.config.pixelRatio&&(p=this.device)!=null&&p.canvasContext&&(this.device.canvasContext.setProps({useDevicePixels:this.config.pixelRatio}),this.store.maxPointSize=Ec(this.device,this.config.pixelRatio)),e.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.syncScreenSize(!0),this.update(this.store.isSimulationRunning?this.store.alpha:0)),e.showFPSMonitor!==this.config.showFPSMonitor&&!this._isHeadless&&(this.config.showFPSMonitor?this.fpsMonitor=new po(this.canvas,this.store.div):((m=this.fpsMonitor)==null||m.destroy(),this.fpsMonitor=void 0)),e.enableRenderLoop!==this.config.enableRenderLoop&&!this.config.enableRenderLoop&&this.stopFrames(),(e.enableZoom!==this.config.enableZoom||e.enableDrag!==this.config.enableDrag)&&this.updateZoomDragBehaviors(),e.pointSamplingDistance!==this.config.pointSamplingDistance&&((S=this.points)==null||S.updateSampledPointsGrid()),e.linkSamplingDistance!==this.config.linkSamplingDistance&&((C=this.lines)==null||C.updateSampledLinksGrid()),(e.onLinkClick!==this.config.onLinkClick||e.onLinkContextMenu!==this.config.onLinkContextMenu||e.onLinkMouseOver!==this.config.onLinkMouseOver||e.onLinkMouseOut!==this.config.onLinkMouseOut)&&this.store.updateLinkHoveringEnabled(this.config),this.markPickingBuffersStale(),this.requestRender()}applyEnableSimulationConfigChange(e){var i,n,o,r;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.transition.end(!0),this.simulation.ensureSimulationModules(),this.simulation.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,this._shouldForceHoverDetection=!0,(n=(i=this.config).onSimulationStart)==null||n.call(i);return}let s=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,this._shouldForceHoverDetection=!0,s&&((r=(o=this.config).onSimulationEnd)==null||r.call(o)),this.simulation.destroySimulationModules()}ensureDevice(e){return this.isReady?!1:(this.ready.then(()=>{this._isDestroyed||e()}).catch(i=>{console.error(`Device initialization failed`,i)}),!0)}initInteractions(){let e=this.canvas.clientWidth,i=this.canvas.clientHeight;this.store.updateScreenSize(e,i),this.canvasD3Selection=pe(this.canvas).call(this.dragInstance.behavior).call(this.zoomInstance.behavior).on(`pointerenter.cosmos`,n=>{n.isPrimary&&(this._isPointerOnCanvas=!0,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.requestRender())}).on(`pointermove.cosmos`,n=>{var o,r,s,a;if(n.isPrimary){if(this._isPointerOnCanvas=!0,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.currentEvent=n,this.updateMousePosition(n),this.isRightClickMouse=(n.buttons&2)!==0,this._longPressTimerId!==void 0){let l=Math.abs(n.clientX-this._longPressStartX),u=Math.abs(n.clientY-this._longPressStartY);(l>zc||u>zc)&&this.cancelLongPress()}(a=(s=this.config).onMouseMove)==null||a.call(s,(o=this.store.hoveredPoint)==null?void 0:o.index,(r=this.store.hoveredPoint)==null?void 0:r.position,this.currentEvent),this.requestRender()}}).on(`pointerleave.cosmos pointercancel.cosmos`,n=>{n.isPrimary&&(this.cancelLongPress(),this._isPointerOnCanvas=!1,n.pointerType===`mouse`&&(this.currentEvent=n,this.store.hoveredPoint!==void 0&&this.config.onPointMouseOut&&this.config.onPointMouseOut(n),this.store.hoveredLinkIndex!==void 0&&this.config.onLinkMouseOut&&this.config.onLinkMouseOut(n),this.isRightClickMouse=!1,this.store.hoveredPoint=void 0,this.store.hoveredLinkIndex=void 0,this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateCanvasCursor(),this.requestRender()))}).on(`pointerdown.cosmos`,n=>{n.isPrimary&&(this.currentEvent=n,this._shouldSuppressNextClick=!1,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.updateMousePosition(n),this.findHoveredItem(!0),this.requestRender(),n.pointerType!==`mouse`&&(this._longPressStartX=n.clientX,this._longPressStartY=n.clientY,this.cancelLongPress(),this._longPressTimerId=window.setTimeout(()=>{this._longPressTimerId=void 0,!this._isDestroyed&&(this.findHoveredItem(!0),this.requestRender(),this._shouldSuppressNextClick=!0,this.fireContextMenu(n))},WS)))}).on(`pointerup.cosmos`,n=>{n.isPrimary&&(this.cancelLongPress(),this.isRightClickMouse=(n.buttons&2)!==0)}).on(`click.cosmos`,this.onClick.bind(this)).on(`contextmenu.cosmos`,this.onContextMenu.bind(this)),pe(document).on(`keydown.cosmos-${this._instanceId}`,n=>{n.code===`Space`&&(this.store.isSpaceKeyPressed=!0)}).on(`keyup.cosmos-${this._instanceId}`,n=>{n.code===`Space`&&(this.store.isSpaceKeyPressed=!1)}),this.zoomInstance.behavior.on(`start.detect`,n=>{this.currentEvent=n,this.requestRender()}).on(`zoom.detect`,n=>{n.sourceEvent&&this.updateMousePosition(n.sourceEvent),this.currentEvent=n,this.requestRender()}).on(`end.detect`,n=>{this.currentEvent=n,this._shouldForceHoverDetection=!0,this.requestRender()}),this.dragInstance.behavior.on(`start.detect`,n=>{this.currentEvent=n,this.updateCanvasCursor(),this.requestRender()}).on(`drag.detect`,n=>{this.dragInstance.isActive&&this.updateMousePosition(n),this.currentEvent=n,this.requestRender()}).on(`end.detect`,n=>{this.currentEvent=n,this.updateCanvasCursor(),this.requestRender()}),(!this.config.enableZoom||!this.config.enableDrag)&&this.updateZoomDragBehaviors()}validateDevice(e){let i=e.canvasContext;if(i===null||i.type===`offscreen-canvas`)throw new Error(`Device must have an HTMLCanvasElement canvas context. OffscreenCanvas and compute-only devices are not supported.`);return i}update(e=this.store.alpha,{animate:i=!1}={}){!i&&this.transition.isPending&&(this.transition.end(!0),this.transition.dequeueAll()),this.updateGraphData(),this.simulation.updateTextureSizes(),this.create(),this.initPrograms(),this.store.alpha=e}updateGraphData(){this.graph.update(),this.isPointShapeUpdateNeeded&&this.points&&this.graph.pointsNumber&&(this.points.updateShape(),this.isPointShapeUpdateNeeded=!1),this.isLinkArrowUpdateNeeded&&this.lines&&(this.lines.updateArrow(),this.isLinkArrowUpdateNeeded=!1)}runSimulationStep(e=!1,i=!1){if(!this.config.enableSimulation)return;let n=this.isRightClickMouse&&this.config.enableRightClickRepulsion,o=this.zoomInstance.shouldEnableSimulationDuringZoomOverride??this.config.enableSimulationDuringZoom,r=this.zoomInstance.isRunning&&!o;(this.simulation.runSimulationStep(e,{applyMouseRepulsion:n,blockedByInteraction:r,held:i})||n)&&this.markPickingBuffersStale()}initPrograms(){this._isDestroyed||!this.points||!this.lines||(this.simulation.initPrograms(),this.lines.initPrograms())}frame(){this._isDestroyed||this._isHeadless||!this.config.enableRenderLoop||this.requestAnimationFrameId||this.readbackWaitTimeoutId||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.requestAnimationFrameId=window.requestAnimationFrame(e=>{this.requestAnimationFrameId=0,this.runFrame(e)}))}runFrame(e){var i,n;if(this._isDestroyed)return;let o=this.simulation.hasPendingOccupancyReadback;if(this.simulation.isReadbackPending||(i=this.lines)!=null&&i.isPickReadbackPending){if(this.readbackWaitStartedAt||(this.readbackWaitStartedAt=e),e-this.readbackWaitStartedAt<dy){this.readbackWaitTimeoutId=window.setTimeout(()=>{this.readbackWaitTimeoutId=0,this.runFrame(performance.now())},uy);return}this.simulation.cancelPendingReadbacks(),(n=this.lines)==null||n.discardPendingPick()}let r=this.readbackWaitStartedAt&&o?e-this.readbackWaitStartedAt:0;this.readbackWaitStartedAt=0;let{store:{alpha:s,isSimulationRunning:a}}=this;s<fi&&a&&this.end(),this.renderFrame(e,this.simulation.ownsDevice?r:void 0),!this._isDestroyed&&this.shouldKeepRendering()&&this.frame()}requestRender(){this._isDestroyed||this.frame()}shouldKeepRendering(){var e,i,n,o;return!this.resizeObserver||this.fpsMonitor||this.store.isSimulationRunning||this.transition.isActive||this.dragInstance.isActive||this.zoomInstance.isRunning||this.isRightClickMouse&&this.config.enableRightClickRepulsion||(e=this.points)!=null&&e.hasPendingPickReadback||(i=this.lines)!=null&&i.hasPendingPickReadback||(n=this.points)!=null&&n.hasPendingTrackedReadback||(o=this.points)!=null&&o.hasPendingSampledReadback||this.simulation.hasPendingCentroidReadback||this.simulation.hasPendingOccupancyReadback?!0:this.hasPendingHoverWork()}hasPendingHoverWork(){if(!this._isPointerOnCanvas)return!1;if(this._shouldForceHoverDetection)return!0;let e=Math.abs(this._lastMouseX-this._lastCheckedMouseX),i=Math.abs(this._lastMouseY-this._lastCheckedMouseY);return e>oo||i>oo}renderFrame(e,i){this._isDestroyed||this.store.pointsTextureSize&&this.simulation.withExternalDeviceState(()=>this.drawFrame(e,i))}drawFrame(e,i){var n,o,r,s,a,l,u,d,c;let h=e??performance.now();(n=this.fpsMonitor)==null||n.begin(),(this._shouldSyncScreenSize||!this.resizeObserver)&&(this._shouldSyncScreenSize=!1,this.syncScreenSize()),this.simulation.collectReadbacks(i);let p=this.transition.isActiveFor(ie.Positions),m=this.transition.isActiveFor(ie.PointColors),S=this.transition.isActiveFor(ie.PointSizes),C=this.transition.isActiveFor(ie.PointStrokeColors),P=this.transition.isActiveFor(ie.PointStrokeWidths),R=this.transition.isActiveFor(ie.LinkColors),T=this.transition.isActiveFor(ie.LinkWidths);if(this.transition.isActive&&(this.transition.step(),p&&((o=this.points)==null||o.interpolatePosition(this.transition.progress),(r=this.points)==null||r.gatherTrackers(),this.markPickingBuffersStale())),(s=this.points)==null||s.setTransitionProgress(this.transition.progress,m,S,p,C,P),(a=this.lines)==null||a.setTransitionProgress(this.transition.progress,R,T,p,S),this.dragInstance.isActive||(this.resolvePendingPick(),this.findHoveredItem()),this.runSimulationStep(!1,i!==void 0),this.device){let v=this.store.backgroundColor??[0,0,0,1],y=this.device.beginRenderPass({clearColor:v,clearDepth:1,clearStencil:0});this.drawToRenderPass(y),this.dragInstance.isActive&&((l=this.points)==null||l.swapFbo(),(u=this.points)==null||u.drag(),(d=this.points)==null||d.gatherTrackers(),this.markPickingBuffersStale()),y.end(),this.device.submit()}this.simulation.issueReadbacks(),(c=this.fpsMonitor)==null||c.end(h),this.currentEvent=void 0}stopFrames(){this.requestAnimationFrameId&&(window.cancelAnimationFrame(this.requestAnimationFrameId),this.requestAnimationFrameId=0),this.readbackWaitTimeoutId&&(window.clearTimeout(this.readbackWaitTimeoutId),this.readbackWaitTimeoutId=0),this.readbackWaitStartedAt=0}end(){this.simulation.end(),this._shouldForceHoverDetection=!0}onClick(e){var i,n,o,r,s,a,l,u,d,c;if(this._shouldSuppressNextClick){this._shouldSuppressNextClick=!1;return}(r=(o=this.config).onClick)==null||r.call(o,(i=this.store.hoveredPoint)==null?void 0:i.index,(n=this.store.hoveredPoint)==null?void 0:n.position,e),this.store.hoveredPoint?(a=(s=this.config).onPointClick)==null||a.call(s,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex!==void 0?(u=(l=this.config).onLinkClick)==null||u.call(l,this.store.hoveredLinkIndex,e):(c=(d=this.config).onBackgroundClick)==null||c.call(d,e)}updateMousePosition(e){if(!e)return;let i=e.offsetX??e.x,n=e.offsetY??e.y;i===void 0||n===void 0||(this.store.mousePosition=this.zoomInstance.convertScreenToSpacePosition([i,n]),this.store.screenMousePosition=[i,this.store.screenSize[1]-n])}onContextMenu(e){e.preventDefault(),this.cancelLongPress(),this._shouldSuppressNextClick=!0,this.fireContextMenu(e)}cancelLongPress(){this._longPressTimerId!==void 0&&(window.clearTimeout(this._longPressTimerId),this._longPressTimerId=void 0)}fireContextMenu(e){var i,n,o,r,s,a,l,u,d,c;(r=(o=this.config).onContextMenu)==null||r.call(o,(i=this.store.hoveredPoint)==null?void 0:i.index,(n=this.store.hoveredPoint)==null?void 0:n.position,e),this.store.hoveredPoint?(a=(s=this.config).onPointContextMenu)==null||a.call(s,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex!==void 0?(u=(l=this.config).onLinkContextMenu)==null||u.call(l,this.store.hoveredLinkIndex,e):(c=(d=this.config).onBackgroundContextMenu)==null||c.call(d,e)}syncScreenSize(e=!1){var i,n,o,r;if(this._isHeadless||!this.canvas||this._isDestroyed)return;let s=this.canvas.clientWidth,a=this.canvas.clientHeight,[l,u]=this.store.screenSize;if(e||l!==s||u!==a){let{k:d}=this.zoomInstance.eventTransform,c=this.zoomInstance.convertScreenToSpacePosition([l/2,u/2]);this.store.updateScreenSize(s,a),(i=this.canvasD3Selection)==null||i.call(this.zoomInstance.behavior.transform,this.zoomInstance.getTransform(c,d)),(n=this.points)==null||n.updateSampledPointsGrid(),(o=this.lines)==null||o.updateSampledLinksGrid(),this.store.isLinkHoveringEnabled&&((r=this.lines)==null||r.updateLinkIndexFbo()),this.markPickingBuffersStale()}}updateZoomDragBehaviors(){var e,i,n,o;this._isHeadless||(this.config.enableDrag?(e=this.canvasD3Selection)==null||e.call(this.dragInstance.behavior):(i=this.canvasD3Selection)==null||i.call(this.dragInstance.behavior).on(`.drag`,null),this.config.enableZoom?(n=this.canvasD3Selection)==null||n.call(this.zoomInstance.behavior):(o=this.canvasD3Selection)==null||o.call(this.zoomInstance.behavior).on(`wheel.zoom`,null),this.updateCanvasTouchAction())}updateCanvasTouchAction(){this.canvas.style.touchAction=this.config.enableDrag||this.config.enableZoom?`none`:``}findHoveredItem(e=!1){var i,n,o,r;if(this._isDestroyed||!e&&!this._isPointerOnCanvas||this.transition.isActiveFor(ie.PointSizes))return;if(!e&&this._findHoveredItemExecutionCount<cy){this._findHoveredItemExecutionCount+=1;return}let s=Math.abs(this._lastMouseX-this._lastCheckedMouseX),a=Math.abs(this._lastMouseY-this._lastCheckedMouseY);if(!e&&!(s>oo||a>oo)&&!this._shouldForceHoverDetection)return;this.updatePickingBufferStaleness();let u=!!this.graph.linksNumber&&this.store.isLinkHoveringEnabled;if(e){(i=this.points)==null||i.discardPendingPick(),(n=this.lines)==null||n.discardPendingPick();let d=((o=this.points)==null?void 0:o.pickPointSync())??null,c;!d&&u&&(c=((r=this.lines)==null?void 0:r.pickLinkSync())??null),this.processHoverResult(d,c)}else{let d=this.points?this.points.requestPickPoint():!0,c=u&&this.lines?this.lines.requestPickLink():!0;if(!d||!c)return}this._findHoveredItemExecutionCount=0,this._lastCheckedMouseX=this._lastMouseX,this._lastCheckedMouseY=this._lastMouseY,this._shouldForceHoverDetection=!1}updatePickingBufferStaleness(){let e=this.store.transformationMatrix4x4;Ly(this._lastPickingMatrix,e)||(this._lastPickingMatrix=Array.from(e),this.markPickingBuffersStale())}markPickingBuffersStale(){this.points&&(this.points.isPickingBufferStale=!0),this.lines&&(this.lines.isLinkIndexBufferStale=!0)}resolvePendingPick(){var e,i;let n=(e=this.points)==null?void 0:e.takePickResult(),o=(i=this.lines)==null?void 0:i.takePickLinkResult();n===void 0&&o===void 0||this._isPointerOnCanvas&&this.processHoverResult(n,o)}processHoverResult(e,i){var n,o,r,s,a,l,u,d,c,h;if(this._isDestroyed)return;let p=e===void 0?{mouseover:!1,mouseout:!1}:this.applyPickedPoint(e),m={mouseover:!1,mouseout:!1};if(this.graph.linksNumber&&this.store.isLinkHoveringEnabled?this.store.hoveredPoint?m=this.applyPickedLink(null):i!==void 0&&(m=this.applyPickedLink(i)):this.store.hoveredLinkIndex!==void 0&&(m=this.applyPickedLink(null)),p.mouseout&&((o=(n=this.config).onPointMouseOut)==null||o.call(n,this.currentEvent)),m.mouseout&&((s=(r=this.config).onLinkMouseOut)==null||s.call(r,this.currentEvent)),p.mouseover&&this.store.hoveredPoint){let S=this.store.hoveredPoint.index;(d=(u=this.config).onPointMouseOver)==null||d.call(u,this.store.hoveredPoint.index,this.store.hoveredPoint.position,this.currentEvent,((a=this.points)==null?void 0:a.isPointHighlighted(S))??!1,((l=this.points)==null?void 0:l.isPointOutlined(S))??!1)}m.mouseover&&this.store.hoveredLinkIndex!==void 0&&((h=(c=this.config).onLinkMouseOver)==null||h.call(c,this.store.hoveredLinkIndex)),this.updateCanvasCursor()}applyPickedPoint(e){let i=!1,n=!1;return e&&e.index>=(this.graph.pointsNumber??0)&&(e=null),e?((this.store.hoveredPoint===void 0||this.store.hoveredPoint.index!==e.index)&&(i=!0),this.store.hoveredPoint=e):(this.store.hoveredPoint&&(n=!0),this.store.hoveredPoint=void 0),{mouseover:i,mouseout:n}}applyPickedLink(e){let i=!1,n=!1;return e!==null&&e>=(this.graph.linksNumber??0)&&(e=null),e!==null?(this.store.hoveredLinkIndex!==e&&(i=!0),this.store.hoveredLinkIndex=e):(this.store.hoveredLinkIndex!==void 0&&(n=!0),this.store.hoveredLinkIndex=void 0),(i||n)&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),{mouseover:i,mouseout:n}}updateCanvasCursor(){let{hoveredPointCursor:e,hoveredLinkCursor:i}=this.config;this.dragInstance.isActive?pe(this.canvas).style(`cursor`,`grabbing`):this.store.hoveredPoint?!this.config.enableDrag||this.store.isSpaceKeyPressed?pe(this.canvas).style(`cursor`,e):pe(this.canvas).style(`cursor`,`grab`):this.store.isLinkHoveringEnabled&&this.store.hoveredLinkIndex!==void 0?pe(this.canvas).style(`cursor`,i):pe(this.canvas).style(`cursor`,null)}addAttribution(){var e;this.config.attribution&&(this.attributionDivElement=document.createElement(`div`),this.attributionDivElement.style.cssText=`
      user-select: none;
      position: absolute;
      bottom: 0;
      right: 0;
      color: var(--cosmosgl-attribution-color);
      margin: 0 0.6rem 0.6rem 0;
      font-size: 0.7rem;
      font-family: inherit;
    `,this.attributionDivElement.innerHTML=gy(this.config.attribution,{ALLOWED_TAGS:[`a`,`b`,`i`,`em`,`strong`,`span`,`div`,`p`,`br`,`img`],ALLOWED_ATTR:[`href`,`target`,`class`,`id`,`style`,`src`,`alt`,`title`]}),(e=this.store.div)==null||e.appendChild(this.attributionDivElement))}};var VS=[.31,.55,.93];var Yc=[.6,.6,.6,.5];function HS(){return{index:new r,nodes:[],edges:[],edgeKeys:/* @__PURE__ */ new Set,removed:/* @__PURE__ */ new Set}}function $S(t){t.index.clear(),t.nodes.length=0,t.edges.length=0,t.edgeKeys.clear(),t.removed.clear()}function Zc(t,e,i){let n=[];for(let r of e){let{index:s,created:a}=t.index.ensure(r.id);t.nodes[s]=r,(a||t.removed.delete(s))&&n.push(s)}let o=r=>{let s=t.index.indexOf(r);return s!==void 0&&!t.removed.has(s)};for(let r of i){let s=r$2(r);!t.edgeKeys.has(s)&&o(r.from)&&o(r.to)&&(t.edgeKeys.add(s),t.edges.push(r))}return n}function qS(t,e,i=[]){let n=[],o=/* @__PURE__ */ new Set;for(let a of e){let l=t.index.indexOf(a);l===void 0||t.removed.has(l)||(t.removed.add(l),n.push(l),o.add(a))}let r=new Set(i),s=t.edges.filter(a=>{let l=r$2(a),u=!r.has(l)&&!o.has(a.from)&&!o.has(a.to);return u||t.edgeKeys.delete(l),u});return t.edges.length=0,t.edges.push(...s),n}function XS(t){let e=t>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function jS(t,e,i,n,o=()=>{}){let r=t.nodes.length,s$2=new Float32Array(r*2),a=new Float32Array(r*4),l=new Float32Array(r),u=new Float32Array(r).fill(-1),d=new Uint8Array(r);for(let y=0;y<r;y++){let w=t.nodes[y],[_,D,B]=s(w?.color)??VS;a.set([_,D,B,1],y*4),l[y]=w?.size??6,t.removed.has(y)?(s$2[y*2]=NaN,s$2[y*2+1]=NaN,d[y]=2):(w&&(u[y]=o(w)??-1),e&&y*2+1<e.length&&Number.isFinite(e[y*2])&&(s$2[y*2]=e[y*2],s$2[y*2+1]=e[y*2+1],d[y]=1))}let c=/* @__PURE__ */ new Map,h=t.edges.length,p=new Uint32Array(h*2),m=new Float32Array(h*4),S=new Float32Array(h),C=Array.from({length:h},()=>!1),P=new Float32Array(h);t.edges.forEach((y,w)=>{let _=t.index.indexOf(y.from),D=t.index.indexOf(y.to);p[w*2]=_,p[w*2+1]=D;let[B,U,j]=s(y.color)??Yc;m.set([B,U,j,Yc[3]],w*4),S[w]=y.width??1,C[w]=y.arrow!==void 0,P[w]=+(y.arrow===`end`),(c.get(_)??c.set(_,[]).get(_)).push(D),(c.get(D)??c.set(D,[]).get(D)).push(_)});let R=i/2,T=i/8,v=()=>(n()-.5)*40;for(let y=0;y<r;y++){if(d[y])continue;let w=c.get(y)?.find(_=>d[_]===1);w===void 0?(s$2[y*2]=R+(n()-.5)*T*2,s$2[y*2+1]=R+(n()-.5)*T*2):(s$2[y*2]=s$2[w*2]+v(),s$2[y*2+1]=s$2[w*2+1]+v()),d[y]=1}if(!e){let y=0,w=0,_=0;for(let D=0;D<r;D++)t.removed.has(D)||(y+=s$2[D*2],w+=s$2[D*2+1],_++);if(_>0){let D=R-y/_,B=R-w/_;for(let U=0;U<r;U++)t.removed.has(U)||(s$2[U*2]+=D,s$2[U*2+1]+=B)}}return{positions:s$2,colors:a,sizes:l,imageIndices:u,links:p,linkColors:m,linkWidths:S,linkArrows:C,linkArrowPositions:P}}function Kc(t){return{simulationLinkDistance:t.springLength/10,simulationLinkSpring:t.springConstant/4,simulationFriction:1-t.damping*.003,simulationRepulsion:t.repulsion/2e3,simulationGravity:t.gravity/3*.25}}function Qc(t){if(t.image)return`img:${t.image}`;if(t.icon){let{char:e,font:i,weight:n,color:o}=t.icon;return`icon:${i}:${n??400}:${o??`#ffffff`}:${e}`}}function eh(){let t=document.createElement(`canvas`);return t.width=64,t.height=64,t.getContext(`2d`,{willReadFrequently:!0})}async function YS(t){let e=`${t.weight??400} 40px "${t.font}"`;try{await document.fonts.load(e,t.char)}catch{}let i=eh();if(i)return i.font=e,i.fillStyle=t.color??`#ffffff`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(t.char,32,32),i.getImageData(0,0,64,64)}async function ZS(t){let e=new Image;e.crossOrigin=`anonymous`,e.src=t;try{await e.decode()}catch{return}let i=eh();if(!i)return;i.beginPath(),i.arc(32,32,32,0,Math.PI*2),i.clip();let n=Math.max(64/e.naturalWidth,64/e.naturalHeight),o=e.naturalWidth*n,r=e.naturalHeight*n;i.drawImage(e,(64-o)/2,(64-r)/2,o,r);try{return i.getImageData(0,0,64,64)}catch{return}}var KS=class{keys=[];images=[];failed=/* @__PURE__ */ new Set;indexOf(t){let e=Qc(t);if(e===void 0)return;let i=this.keys.indexOf(e);return i<0?void 0:i}async resolve(t){let e=/* @__PURE__ */ new Map;for(let o of t){let r=Qc(o);r&&!this.keys.includes(r)&&!this.failed.has(r)&&e.set(r,o)}if(e.size===0)return!1;let i=await Promise.all([...e].map(async([o,r])=>[o,r.image?await ZS(r.image):await YS(r.icon)])),n=!1;for(let[o,r]of i)r?(this.keys.push(o),this.images.push(r),n=!0):this.failed.add(o);return n}all(){return this.images}};var Jc=4096;var QS=.7;var JS=1e3;var Dw=class{events=new i$1;state=HS();random=XS(42);images=new KS;graph;fitTimers=[];overlayTimer;destroyed=!1;fitOnSettle=!1;pinnedForExpansion=!1;physics=n;sampled=/* @__PURE__ */ new Map;tracked=/* @__PURE__ */ new Set;container;linkColors;hoveredLink;hoveredNode;hoverHighlight=!0;selected=[];accent;async mount(t){this.container=t,t.addEventListener(`pointerleave`,this.onPointerLeave);let e=new vo(t,s$1(r$1({spaceSize:Jc,backgroundColor:[0,0,0,0],enableDrag:!0,fitViewOnInit:!1,curvedLinks:!1,linkDefaultArrows:!1,pointSamplingDistance:60,linkVisibilityMinTransparency:1,hoveredLinkWidthIncrease:0,simulationDecay:600},Kc(this.physics)),{onPointClick:i=>{let n=this.state.nodes[i];n&&!this.state.removed.has(i)&&this.events.emit(`nodeClick`,{id:n.id,node:n})},onLinkClick:i=>{let n=this.state.edges[i];n&&this.events.emit(`edgeClick`,{id:r$2(n),edge:n})},onPointMouseOver:i=>{let n=this.state.nodes[i];n&&!this.state.removed.has(i)&&(this.highlightNeighborhood(i),this.events.emit(`nodeHover`,{id:n.id,node:n}))},onPointMouseOut:()=>{this.highlightNeighborhood(void 0),this.events.emit(`nodeHover`,void 0)},onLinkMouseOver:i=>this.setHoveredLink(i),onLinkMouseOut:()=>this.setHoveredLink(void 0),onZoom:(i,n)=>{n&&this.cancelFits(),this.events.emit(`viewChange`)},onDrag:()=>this.events.emit(`viewChange`),onSimulationTick:()=>this.events.emit(`viewChange`),onSimulationEnd:()=>{this.events.emit(`viewChange`),this.pinnedForExpansion&&(this.pinnedForExpansion=!1,this.graph?.setPinnedPoints(null)),this.fitOnSettle&&(this.fitOnSettle=!1,this.fit())}}));this.graph=e,await e.ready,!this.destroyed&&this.events.emit(`ready`)}setData(t,e){$S(this.state),this.tracked.clear(),this.pinnedForExpansion=!1,this.graph?.setPinnedPoints(null),Zc(this.state,t,e),this.apply(this.build(void 0),0),this.loadImages(),this.scheduleFits([1500]),this.fitOnSettle=!0}addData(t,e){let i=this.graph;if(!i)return;let n=this.state.nodes.length?i.getPointPositionsArray():void 0,o=this.drawnIndices(),r=Zc(this.state,t,e);this.apply(this.build(n),0),this.loadImages(),r.length!==0&&(i.setPinnedPoints(o),this.pinnedForExpansion=!0,this.reheat(.3))}removeData(t,e=[]){let i=this.graph;if(!i)return;let n=i.getPointPositionsArray();qS(this.state,t,e),this.apply(this.build(n))}setPhysics(t){this.physics=t,this.graph?.setConfigPartial(Kc(t)),this.reheat(.3)}setEdgeHoverColor(t){this.accent=s(t),this.graph?.setConfigPartial({hoveredLinkColor:t,outlinedPointRingColor:t})}setHoverHighlight(t){this.hoverHighlight=t,t||this.highlightNeighborhood(void 0)}neighborIds(t){let e=/* @__PURE__ */ new Set;for(let i of this.state.edges)i.from===t?e.add(i.to):i.to===t&&e.add(i.from);return[...e]}highlightNeighborhood(t){let e=this.graph;if(!e||t===this.hoveredNode||t!==void 0&&!this.hoverHighlight)return;if(this.hoveredNode=t,t===void 0){e.setConfigPartial({highlightedPointIndices:this.selected.length?this.selected:void 0,highlightedLinkIndices:void 0,outlinedPointIndices:void 0}),this.linkColors&&e.setLinkColors(this.linkColors),e.render(void 0,0);return}let i=[],n=/* @__PURE__ */ new Set;this.state.edges.forEach((r,s)=>{let a=this.state.index.indexOf(r.from),l=this.state.index.indexOf(r.to);if(a===t&&l!==void 0)n.add(l);else if(l===t&&a!==void 0)n.add(a);else return;i.push(s)});let o=[...n].filter(r=>!this.state.removed.has(r));if(e.setConfigPartial({highlightedPointIndices:[t,...o],highlightedLinkIndices:i,outlinedPointIndices:o}),this.linkColors&&this.accent){let r=this.linkColors.slice();for(let s of i)r.set([...this.accent,1],s*4);e.setLinkColors(r)}e.render(void 0,0)}setHoveredLink(t){let e=this.graph;if(e&&this.linkColors&&t!==this.hoveredLink){if(this.hoveredLink=t,t===void 0)e.setLinkColors(this.linkColors);else{let i=this.linkColors.slice();i[t*4+3]=1,e.setLinkColors(i)}e.render(void 0,0)}}select(t){this.selected=t.map(e=>this.state.index.indexOf(e)).filter(e=>e!==void 0&&!this.state.removed.has(e)),this.hoveredNode===void 0&&this.graph?.setConfigPartial({highlightedPointIndices:this.selected.length?this.selected:void 0})}fit(){this.graph?.fitView(300,.2),this.refreshOverlaysSoon(400)}nodeScreenPosition(t){let e=this.graph,i=this.state.index.indexOf(t);if(!e||i===void 0||this.state.removed.has(i))return;let n=this.sampled.get(t);if(n)return n;this.tracked.has(i)||(this.tracked.add(i),e.trackPointPositionsByIndices([...this.tracked]));let o=e.getTrackedPointPositionsMap({nonBlocking:!0}).get(i);if(!o)return;let[r,s]=e.spaceToScreenPosition(o);return{x:r,y:s}}visibleNodeIds(){let t=this.graph;if(!t)return[];let e=this.drawnIndices();if(e.length<=JS)return this.allVisibleNodeIds(t,e);let i=/* @__PURE__ */ new Map;for(let[n,o]of t.getSampledPointPositionsMap({nonBlocking:!0})){let r=this.state.index.idAt(n);if(r===void 0||this.state.removed.has(n))continue;let[s,a]=t.spaceToScreenPosition(o);i.set(r,{x:s,y:a})}return this.sampled=i,[...i.keys()]}on(t,e){return this.events.on(t,e)}allVisibleNodeIds(t,e){e.some(r=>!this.tracked.has(r))&&(e.forEach(r=>this.tracked.add(r)),t.trackPointPositionsByIndices([...this.tracked]));let i=this.container?.clientWidth??1/0,n=this.container?.clientHeight??1/0,o=/* @__PURE__ */ new Map;for(let[r,s]of t.getTrackedPointPositionsMap({nonBlocking:!0})){let a=this.state.index.idAt(r);if(a===void 0||this.state.removed.has(r))continue;let[l,u]=t.spaceToScreenPosition(s);l>=0&&u>=0&&l<=i&&u<=n&&o.set(a,{x:l,y:u})}return this.sampled=o,[...o.keys()]}onPointerLeave=t=>{i(this.container,t)||(this.setHoveredLink(void 0),this.hoveredNode!==void 0&&(this.highlightNeighborhood(void 0),this.events.emit(`nodeHover`,void 0)))};destroy(){this.container?.removeEventListener(`pointerleave`,this.onPointerLeave),this.destroyed=!0,this.cancelFits(),clearTimeout(this.overlayTimer),this.events.clear(),this.graph?.destroy(),this.graph=void 0}reheat(t){this.graph?.start(t),this.graph?.unpause()}build(t){return jS(this.state,t,Jc,this.random,e=>this.images.indexOf(e))}drawnIndices(){let t=[];for(let e=0;e<this.state.nodes.length;e++)this.state.removed.has(e)||t.push(e);return t}imageSizes(){let t=new Float32Array(this.state.nodes.length);return this.state.nodes.forEach((e,i)=>{let n=e?.size??6;t[i]=e?.image?n:n*QS}),t}apply(t,e){let i=this.graph;i&&(i.setPointPositions(t.positions),i.setPointColors(t.colors),i.setPointSizes(t.sizes),i.setPointImageIndices(t.imageIndices),i.setPointImageSizes(this.imageSizes()),i.setLinks(t.links),i.setLinkColors(t.linkColors),this.linkColors=t.linkColors,this.hoveredLink=void 0,this.hoveredNode=void 0,i.setLinkWidths(t.linkWidths),i.setLinkArrows(t.linkArrows),i.setLinkArrowPositions(t.linkArrowPositions),i.render(void 0,e),this.refreshOverlaysSoon(250))}loadImages(){this.images.resolve(this.state.nodes.filter(Boolean)).then(t=>{let e=this.graph;if(!t||!e||this.destroyed)return;e.setImageData(this.images.all());let i=new Float32Array(this.state.nodes.length).fill(-1);this.state.nodes.forEach((n,o)=>{n&&!this.state.removed.has(o)&&(i[o]=this.images.indexOf(n)??-1)}),e.setPointImageIndices(i),e.setPointImageSizes(this.imageSizes()),e.render(void 0,0)})}refreshOverlaysSoon(t){clearTimeout(this.overlayTimer),this.overlayTimer=setTimeout(()=>this.events.emit(`viewChange`),t)}scheduleFits(t){this.cancelFits(),this.fitTimers=t.map(e=>setTimeout(()=>this.fit(),e))}cancelFits(){this.fitTimers.forEach(clearTimeout),this.fitTimers=[],this.fitOnSettle=!1}};export{Dw as CosmosEngine,hs$1 as t};