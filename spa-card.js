/*! SPA Card — https://github.com/xez7082/spa-card — MIT */
const SPA_CARD_VERSION = '33.12';

// Lit 3 (© Google LLC, BSD-3-Clause) est intégré ci-dessous : la carte ne dépend
// plus d'unpkg.com et fonctionne sans accès Internet. Ne pas modifier cette ligne.
const { LitElement, html, css } = (()=>{var L=Object.defineProperty;var ft=Object.getOwnPropertyDescriptor;var mt=Object.getOwnPropertyNames;var At=Object.prototype.hasOwnProperty;var gt=(r,t)=>{for(var e in t)L(r,e,{get:t[e],enumerable:!0})},yt=(r,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of mt(t))!At.call(r,i)&&i!==e&&L(r,i,{get:()=>t[i],enumerable:!(s=ft(t,i))||s.enumerable});return r};var vt=r=>yt(L({},"__esModule",{value:!0}),r);var Rt={};gt(Rt,{LitElement:()=>m,css:()=>D,html:()=>ut});var M=globalThis,N=M.ShadowRoot&&(M.ShadyCSS===void 0||M.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,k=Symbol(),Q=new WeakMap,b=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==k)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(N&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Q.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Q.set(e,t))}return t}toString(){return this.cssText}},X=r=>new b(typeof r=="string"?r:r+"",void 0,k),D=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new b(e,r,k)},Y=(r,t)=>{if(N)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=M.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},j=N?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return X(e)})(r):r;var{is:St,defineProperty:Et,getOwnPropertyDescriptor:bt,getOwnPropertyNames:Ct,getOwnPropertySymbols:wt,getPrototypeOf:xt}=Object,T=globalThis,tt=T.trustedTypes,Pt=tt?tt.emptyScript:"",Ut=T.reactiveElementPolyfillSupport,C=(r,t)=>r,B={toAttribute(r,t){switch(t){case Boolean:r=r?Pt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},st=(r,t)=>!St(r,t),et={attribute:!0,type:String,converter:B,reflect:!1,useDefault:!1,hasChanged:st};Symbol.metadata??=Symbol("metadata"),T.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=et){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Et(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=bt(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){let l=i?.call(this);o?.call(this,n),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??et}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let t=xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let e=this.properties,s=[...Ct(e),...wt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(j(i))}else t!==void 0&&e.push(j(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Y(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:B).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:B;this._$Em=i;let l=n.fromAttribute(e,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let n=this.constructor;if(i===!1&&(o=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??st)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[C("elementProperties")]=new Map,$[C("finalized")]=new Map,Ut?.({ReactiveElement:$}),(T.reactiveElementVersions??=[]).push("2.1.2");var F=globalThis,it=r=>r,R=F.trustedTypes,rt=R?R.createPolicy("lit-html",{createHTML:r=>r}):void 0,ct="$lit$",f=`lit$${Math.random().toFixed(9).slice(2)}$`,pt="?"+f,Ot=`<${pt}>`,y=document,x=()=>y.createComment(""),P=r=>r===null||typeof r!="object"&&typeof r!="function",J=Array.isArray,Ht=r=>J(r)||typeof r?.[Symbol.iterator]=="function",z=`[ 	
\f\r]`,w=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ot=/-->/g,nt=/>/g,A=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ht=/'/g,at=/"/g,dt=/^(?:script|style|textarea|title)$/i,Z=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),ut=Z(1),zt=Z(2),It=Z(3),v=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),lt=new WeakMap,g=y.createTreeWalker(y,129);function $t(r,t){if(!J(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return rt!==void 0?rt.createHTML(t):t}var Mt=(r,t)=>{let e=r.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",n=w;for(let l=0;l<e;l++){let h=r[l],c,d,a=-1,u=0;for(;u<h.length&&(n.lastIndex=u,d=n.exec(h),d!==null);)u=n.lastIndex,n===w?d[1]==="!--"?n=ot:d[1]!==void 0?n=nt:d[2]!==void 0?(dt.test(d[2])&&(i=RegExp("</"+d[2],"g")),n=A):d[3]!==void 0&&(n=A):n===A?d[0]===">"?(n=i??w,a=-1):d[1]===void 0?a=-2:(a=n.lastIndex-d[2].length,c=d[1],n=d[3]===void 0?A:d[3]==='"'?at:ht):n===at||n===ht?n=A:n===ot||n===nt?n=w:(n=A,i=void 0);let _=n===A&&r[l+1].startsWith("/>")?" ":"";o+=n===w?h+Ot:a>=0?(s.push(c),h.slice(0,a)+ct+h.slice(a)+f+_):h+f+(a===-2?l:_)}return[$t(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},U=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0,l=t.length-1,h=this.parts,[c,d]=Mt(t,e);if(this.el=r.createElement(c,s),g.currentNode=this.el.content,e===2||e===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(i=g.nextNode())!==null&&h.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let a of i.getAttributeNames())if(a.endsWith(ct)){let u=d[n++],_=i.getAttribute(a).split(f),H=/([.?@])?(.*)/.exec(u);h.push({type:1,index:o,name:H[2],strings:_,ctor:H[1]==="."?V:H[1]==="?"?W:H[1]==="@"?q:E}),i.removeAttribute(a)}else a.startsWith(f)&&(h.push({type:6,index:o}),i.removeAttribute(a));if(dt.test(i.tagName)){let a=i.textContent.split(f),u=a.length-1;if(u>0){i.textContent=R?R.emptyScript:"";for(let _=0;_<u;_++)i.append(a[_],x()),g.nextNode(),h.push({type:2,index:++o});i.append(a[u],x())}}}else if(i.nodeType===8)if(i.data===pt)h.push({type:2,index:o});else{let a=-1;for(;(a=i.data.indexOf(f,a+1))!==-1;)h.push({type:7,index:o}),a+=f.length-1}o++}}static createElement(t,e){let s=y.createElement("template");return s.innerHTML=t,s}};function S(r,t,e=r,s){if(t===v)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=P(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=S(r,i._$AS(r,t.values),i,s)),t}var I=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??y).importNode(e,!0);g.currentNode=i;let o=g.nextNode(),n=0,l=0,h=s[0];for(;h!==void 0;){if(n===h.index){let c;h.type===2?c=new O(o,o.nextSibling,this,t):h.type===1?c=new h.ctor(o,h.name,h.strings,this,t):h.type===6&&(c=new K(o,this,t)),this._$AV.push(c),h=s[++l]}n!==h?.index&&(o=g.nextNode(),n++)}return g.currentNode=y,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},O=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),P(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==v&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ht(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(y.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=U.createElement($t(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new I(i,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=lt.get(t.strings);return e===void 0&&lt.set(t.strings,e=new U(t)),e}k(t){J(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new r(this.O(x()),this.O(x()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=it(t).nextSibling;it(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let o=this.strings,n=!1;if(o===void 0)t=S(this,t,e,0),n=!P(t)||t!==this._$AH&&t!==v,n&&(this._$AH=t);else{let l=t,h,c;for(t=o[0],h=0;h<o.length-1;h++)c=S(this,l[s+h],e,h),c===v&&(c=this._$AH[h]),n||=!P(c)||c!==this._$AH[h],c===p?t=p:t!==p&&(t+=(c??"")+o[h+1]),this._$AH[h]=c}n&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},V=class extends E{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},W=class extends E{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},q=class extends E{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??p)===v)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},K=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var Nt=F.litHtmlPolyfillSupport;Nt?.(U,O),(F.litHtmlVersions??=[]).push("3.3.3");var _t=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new O(t.insertBefore(x(),o),o,void 0,e??{})}return i._$AI(r),i};var G=globalThis,m=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_t(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return v}};m._$litElement$=!0,m.finalized=!0,G.litElementHydrateSupport?.({LitElement:m});var Tt=G.litElementPolyfillSupport;Tt?.({LitElement:m});(G.litElementVersions??=[]).push("4.2.2");return vt(Rt);})();

// ═══════════════════════════════════════════════════════════════════
//  ÉDITEUR  —  V33.12  (LayZSpa intégré)
// ═══════════════════════════════════════════════════════════════════
class SpaCardEditor extends LitElement {

  static get properties() {
    return { hass: {}, _config: {}, _tab: { type: String }, _open: {} };
  }

  constructor() {
    super();
    this._tab  = 'gen';
    this._open = new Set(['a-disp', 'a-temps', 'a-layzspa', 'a-ph', 'a-cdim']);
  }

  // ha-form est chargé à la demande par Home Assistant : on force son chargement
  connectedCallback() {
    super.connectedCallback();
    if (customElements.get('ha-form')) return;
    window.loadCardHelpers?.()
      .then(h => h.createCardElement({ type:'entities', entities:[] }))
      .then(card => card?.constructor?.getConfigElement?.())
      .catch(() => {});
  }

  setConfig(config) { this._config = { ...config }; }

  _val(ev) {
    ev.stopPropagation();
    if (!this._config || !this.hass) return;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: ev.detail.value },
      bubbles: true, composed: true
    }));
  }

  _tog(id) {
    const o = new Set(this._open);
    o.has(id) ? o.delete(id) : o.add(id);
    this._open = o;
  }

  _acc(id, boxStyle, icon, title, schema) {
    const open = this._open.has(id);
    return html`
      <div class="acc ${open ? 'open' : ''}">
        <div class="ach" @click=${() => this._tog(id)}>
          <div class="aibox" style="${boxStyle}">${icon}</div>
          <span class="ach-title">${title}</span>
          <ha-icon class="arr" icon="mdi:chevron-down"></ha-icon>
        </div>
        <div class="acb"><div class="acbi">
          <ha-form .hass=${this.hass} .data=${this._config}
            .schema=${schema} .computeLabel=${f => f.label ?? f.name}
            @value-changed=${this._val}>
          </ha-form>
        </div></div>
      </div>`;
  }

  _renderGen() {
    return html`
      ${this._acc('a-disp','background:rgba(107,142,255,.18);color:#6b8eff;','GEN','Apparence générale',[
        { name:'card_title',       label:'Titre du spa',                selector:{ text:{} } },
        { name:'background_image', label:'Image de fond (URL)',          selector:{ text:{} } },
        { name:'card_height',      label:'Hauteur totale (ex : 580px)', selector:{ text:{} } },
        { name:'blur_amount',      label:'Intensité du flou (0–25 px)', selector:{ number:{ mode:'slider', min:0, max:25 } } },
        { name:'show_status',      label:"Afficher le bandeau d'état (prêt / en chauffe)", selector:{ boolean:{} } }
      ])}`;
  }

  _renderSens() {
    return html`
      ${this._acc('a-temps','background:rgba(52,211,153,.15);color:#10b981;','T°','Températures',[
        { name:'entity_water_temp',   label:'Temp. eau (actuelle)',  selector:{ entity:{ domain:'sensor' } } },
        { name:'entity_target_temp',  label:'Entité consigne',       selector:{ entity:{} } },
        { name:'target_temp_min',     label:'Consigne min (°C)',      selector:{ number:{ mode:'box', step:0.5 } } },
        { name:'target_temp_max',     label:'Consigne max (°C)',      selector:{ number:{ mode:'box', step:0.5 } } },
        { name:'entity_ext_temp',     label:'Temp. extérieure',       selector:{ entity:{ domain:'sensor' } } },
        { name:'entity_spa_air_temp', label:'Temp. air spa',          selector:{ entity:{ domain:'sensor' } } }
      ])}
      ${this._acc('a-layzspa','background:rgba(251,191,36,.15);color:#f59e0b;','SPA','LayZSpa — états & maintenance',[
        { name:'entity_lz_ready',     label:'Prêt (binary_sensor.layzspa_ready)',       selector:{ entity:{ domain:'binary_sensor' } } },
        { name:'entity_lz_heater',    label:'Chauffage actif (binary_sensor…heater)',   selector:{ entity:{ domain:'binary_sensor' } } },
        { name:'entity_lz_conn',      label:'Connexion WiFi (binary_sensor…connection)',selector:{ entity:{ domain:'binary_sensor' } } },
        { name:'entity_lz_filter',    label:'Âge filtre — jours (sensor…filter_age)',  selector:{ entity:{ domain:'sensor' } } },
        { name:'lz_filter_max',       label:'Alerter filtre après (jours)',             selector:{ number:{ mode:'box', min:1, max:365 } } },
        { name:'entity_lz_chlorine',  label:'Âge chlore — jours (sensor…chlorine_age)',selector:{ entity:{ domain:'sensor' } } },
        { name:'lz_chlorine_max',     label:'Alerter chlore après (jours)',             selector:{ number:{ mode:'box', min:1, max:365 } } },
        { name:'entity_lz_energy',    label:'Énergie totale kWh (sensor…energy)',       selector:{ entity:{ domain:'sensor' } } },
        { name:'entity_lz_rssi',      label:'Signal WiFi RSSI (sensor…rssi)',           selector:{ entity:{ domain:'sensor' } } },
        { name:'lz_volume',           label:'Volume eau (litres, défaut 500)',           selector:{ number:{ mode:'box', min:100, max:5000 } } },
        { name:'lz_power_w',          label:'Puissance chauffe (W, défaut 1942)',        selector:{ number:{ mode:'box', min:500, max:5000 } } },
        { name:'lz_heat_loss',        label:'Pertes thermiques (%, défaut 30)',          selector:{ number:{ mode:'slider', min:0, max:60 } } },
        { name:'entity_lz_reset_filter',  label:'Bouton reset filtre (button.layzspa_reset_filter_change_timer)',  selector:{ entity:{ domain:'button' } } },
        { name:'entity_lz_reset_chlore',  label:'Bouton reset chlore (button.layzspa_reset_chlorine_timer)',       selector:{ entity:{ domain:'button' } } },
        { name:'entity_lz_schedule',      label:'Programmation — helper heure (input_datetime.spa_ready_at)',    selector:{ entity:{ domain:'input_datetime' } } }
      ])}
      ${this._acc('a-hum','background:rgba(52,211,153,.15);color:#10b981;','~','Humidité & Énergie',[
        { name:'entity_ext_hum',   label:'Humidité extérieure',    selector:{ entity:{ domain:'sensor' } } },
        { name:'entity_spa_hum',   label:'Humidité spa',            selector:{ entity:{ domain:'sensor' } } },
        { name:'main_cons_entity', label:'Puissance instantanée (W)', selector:{ entity:{ domain:'sensor' } } }
      ])}
      ${this._acc('a-flood','background:rgba(56,189,248,.15);color:#0ea5e9;','💧',"Capteur d'inondation",[
        { name:'entity_water_leak', label:'Détecteur fuite eau',   selector:{ entity:{ domain:'binary_sensor' } } },
        { name:'entity_tamper',     label:'Alerte sabotage',       selector:{ entity:{ domain:'binary_sensor' } } },
        { name:'entity_flood_bat',  label:'Batterie capteur (%)',  selector:{ entity:{ domain:'sensor' } } }
      ])}`;
  }

  _renderChem() {
    return html`
      ${this._acc('a-ph',  'background:rgba(167,139,250,.15);color:#8b5cf6;','pH', 'pH',[
        { name:'entity_ph', label:'Entité pH',  selector:{ entity:{ domain:'sensor' } } },
        { name:'ph_min',    label:'pH Minimum', selector:{ number:{ step:0.1, mode:'box' } } },
        { name:'ph_max',    label:'pH Maximum', selector:{ number:{ step:0.1, mode:'box' } } }
      ])}
      ${this._acc('a-orp', 'background:rgba(167,139,250,.15);color:#8b5cf6;','ORP','ORP (mV)',[
        { name:'entity_orp', label:'Entité ORP',  selector:{ entity:{ domain:'sensor' } } },
        { name:'orp_min',    label:'ORP Minimum', selector:{ number:{ mode:'box' } } },
        { name:'orp_max',    label:'ORP Maximum', selector:{ number:{ mode:'box' } } }
      ])}
      ${this._acc('a-tds', 'background:rgba(167,139,250,.15);color:#8b5cf6;','TDS','TDS (ppm)',[
        { name:'entity_tds', label:'Entité TDS',  selector:{ entity:{ domain:'sensor' } } },
        { name:'tds_min',    label:'TDS Minimum', selector:{ number:{ mode:'box' } } },
        { name:'tds_max',    label:'TDS Maximum', selector:{ number:{ mode:'box' } } }
      ])}
      ${this._acc('a-salt','background:rgba(167,139,250,.15);color:#8b5cf6;','SEL','Sel (ppm)',[
        { name:'entity_salt', label:'Entité sel',  selector:{ entity:{ domain:'sensor' } } },
        { name:'salt_min',    label:'Sel Minimum', selector:{ number:{ mode:'box' } } },
        { name:'salt_max',    label:'Sel Maximum', selector:{ number:{ mode:'box' } } }
      ])}`;
  }

  _renderCam() {
    return html`
      ${this._acc('a-cdim','background:rgba(56,189,248,.15);color:#0ea5e9;','CAM','Caméra & dimensions',[
        { name:'entity_camera', label:'Entité caméra',         selector:{ entity:{ domain:'camera' } } },
        { name:'cam_w_px',      label:'Largeur caméra (px) — vide = 50% auto', selector:{ number:{ mode:'box', min:40, max:800 } } },
        { name:'cam_h_px',      label:'Hauteur caméra (px) — vide = hauteur auto', selector:{ number:{ mode:'box', min:40, max:800 } } },
        { name:'cam_radius',    label:'Arrondi des coins (px)', selector:{ number:{ mode:'slider', min:0, max:50 } } }
      ])}
      ${this._acc('a-cpos','background:rgba(56,189,248,.15);color:#0ea5e9;','XY','Position',[
        { name:'cam_x', label:'Décalage horizontal X (px)', selector:{ number:{ mode:'box', min:-500, max:500 } } },
        { name:'cam_y', label:'Décalage vertical Y (px)',   selector:{ number:{ mode:'box', min:-500, max:500 } } }
      ])}`;
  }

  _renderSw() {
    const schema = Array.from({ length:10 }, (_,i) => [
      { name:`switch_${i+1}`,      label:`Entité bouton ${i+1}`, selector:{ entity:{} } },
      { name:`name_switch_${i+1}`, label:`Nom bouton ${i+1}`,    selector:{ text:{} } }
    ]).flat();
    return html`
      ${this._acc('a-sw','background:rgba(251,146,60,.15);color:#f97316;','SW','10 interrupteurs configurables',schema)}`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const TABS = [
      { id:'gen',  s:'background:rgba(107,142,255,.18);color:#6b8eff;', i:'GEN', l:'Général'  },
      { id:'sens', s:'background:rgba(52,211,153,.15);color:#10b981;',  i:'T°',  l:'Capteurs' },
      { id:'chem', s:'background:rgba(167,139,250,.15);color:#8b5cf6;', i:'pH',  l:'Chimie'   },
      { id:'cam',  s:'background:rgba(56,189,248,.15);color:#0ea5e9;',  i:'CAM', l:'Caméra'   },
      { id:'sw',   s:'background:rgba(251,146,60,.15);color:#f97316;',  i:'SW',  l:'Switches' }
    ];
    const content = {
      gen:  this._renderGen(),
      sens: this._renderSens(),
      chem: this._renderChem(),
      cam:  this._renderCam(),
      sw:   this._renderSw()
    };
    return html`
      <div class="editor-wrap">
        <div class="tabs">
          ${TABS.map(t => html`
            <button class="tab ${this._tab===t.id?'on':''}" @click=${()=>{ this._tab=t.id; }}>
              <div class="tbox" style="${t.s}">${t.i}</div>
              <span class="tlbl">${t.l}</span>
            </button>`)}
        </div>
        <div class="sections">${content[this._tab]}</div>
      </div>`;
  }

  static styles = css`
    :host { display: block; }
    .tabs {
      display:flex; gap:3px;
      background:var(--secondary-background-color,rgba(0,0,0,.05));
      border-radius:14px; padding:5px; margin-bottom:12px;
    }
    .tab {
      flex:1; display:flex; flex-direction:column; align-items:center;
      gap:4px; padding:5px 2px 7px; cursor:pointer; border:none;
      background:transparent; border-radius:9px; transition:background .18s;
      font-family:var(--paper-font-body1_-_font-family,sans-serif);
    }
    .tab:hover { background:rgba(0,0,0,.04); }
    .tab.on    { background:var(--card-background-color,#fff); box-shadow:0 1px 4px rgba(0,0,0,.1); }
    .tbox {
      width:32px; height:32px; border-radius:9px;
      display:flex; align-items:center; justify-content:center;
      font-size:12px; font-weight:700; letter-spacing:-.3px; transition:.18s;
    }
    .tlbl {
      font-size:12px; color:var(--secondary-text-color,#888);
      letter-spacing:.2px; transition:color .18s; white-space:nowrap;
    }
    .tab.on .tlbl { color:var(--primary-text-color,#212121); font-weight:500; }
    .sections { display:flex; flex-direction:column; }
    .acc { border:1px solid var(--divider-color,rgba(0,0,0,.12)); border-radius:12px; margin-bottom:8px; overflow:hidden; }
    .ach {
      display:flex; align-items:center; gap:10px; padding:11px 13px;
      cursor:pointer; background:var(--secondary-background-color,rgba(0,0,0,.03));
      transition:background .15s; user-select:none;
    }
    .ach:hover { background:rgba(0,0,0,.06); }
    .aibox {
      width:32px; height:32px; border-radius:9px;
      display:flex; align-items:center; justify-content:center;
      font-size:12px; font-weight:700; flex-shrink:0; letter-spacing:-.3px;
    }
    .ach-title { flex:1; font-size:13px; font-weight:500; color:var(--primary-text-color,#212121); }
    .arr { --mdc-icon-size:20px; color:var(--secondary-text-color,#aaa); transition:transform .28s cubic-bezier(.4,0,.2,1); }
    .acc.open .arr { transform:rotate(180deg); }
    .acb { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s cubic-bezier(.4,0,.2,1); }
    .acc.open .acb { grid-template-rows:1fr; }
    .acb > div { overflow:hidden; }
    .acbi { padding:6px 6px 14px; }
  `;
}
if (!customElements.get('spa-card-editor')) customElements.define('spa-card-editor', SpaCardEditor);


// ═══════════════════════════════════════════════════════════════════
//  CARTE  —  V33.12  (LayZSpa intégré)
// ═══════════════════════════════════════════════════════════════════
class SpaCard extends LitElement {

  static getConfigElement() { return document.createElement('spa-card-editor'); }

  static getStubConfig() {
    return {
      card_title:'MY LAYZSPA', blur_amount:15, card_height:'640px',
      // Températures LayZSpa
      entity_water_temp:  'sensor.layzspa_temp_c',
      entity_target_temp: 'climate.layzspa_temperature_control',
      target_temp_min: 20, target_temp_max: 40,
      // LayZSpa
      entity_lz_ready:   'binary_sensor.layzspa_ready',
      entity_lz_heater:  'binary_sensor.layzspa_heater',
      entity_lz_conn:    'binary_sensor.layzspa_connection',
      entity_lz_filter:  'sensor.layzspa_filter_age',
      lz_volume:      500,
      lz_power_w:     1942,
      lz_heat_loss:   30,
      entity_lz_reset_filter: 'button.layzspa_reset_filter_change_timer',
      entity_lz_schedule:     'input_datetime.spa_ready_at',
      entity_lz_reset_chlore: 'button.layzspa_reset_chlorine_timer',
      lz_filter_max:     60,
      entity_lz_chlorine:'sensor.layzspa_chlorine_age',
      lz_chlorine_max:   14,
      entity_lz_energy:  'sensor.layzspa_energy',
      entity_lz_rssi:    'sensor.layzspa_rssi',
      main_cons_entity:  'sensor.layzspa_power',
      // Inondation
      entity_water_leak: 'binary_sensor.innondation_spa_water_leak',
      entity_tamper:     'binary_sensor.innondation_spa_tamper',
      entity_flood_bat:  'sensor.innondation_spa_battery',
      // Chimie
      ph_min:7.2, ph_max:7.6,
      orp_min:650, orp_max:800,
      tds_min:500, tds_max:1500,
      salt_min:2500, salt_max:3500,
      // Switches LayZSpa
      switch_1:'switch.layzspa_pump',         name_switch_1:'Pompe',
      switch_2:'switch.layzspa_jets',          name_switch_2:'Jets',
      switch_3:'switch.layzspa_airbubbles',    name_switch_3:'Bulles',
      switch_4:'switch.layzspa_heat_regulation',name_switch_4:'Chauffe',
      switch_5:'switch.layzspa_power_switch',  name_switch_5:'Alimentation',
      switch_6:'switch.layzspa_lock',          name_switch_6:'Verrouillage'
    };
  }

  static get properties() {
    return { hass:{}, config:{}, _tab:{ type:String }, _camExpanded:{ type:Boolean } };
  }

  constructor() { super(); this._tab = 'home'; this._camExpanded = false; }
  setConfig(config) {
    if (!config) throw new Error('spa-card : configuration manquante');
    this.config = config;
    // Entités utilisées par la carte (pour ne redessiner que si l'une change)
    this._ids = Object.values(config).filter(v => typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v));
  }

  shouldUpdate(changed) {
    if (!this.config || !this.hass) return false;
    if (changed.size > 1 || !changed.has('hass')) return true;
    const old = changed.get('hass');
    return !old || this._ids.some(id => old.states[id] !== this.hass.states[id]);
  }

  // hui-image est chargé à la demande par Home Assistant : on force son chargement
  firstUpdated() {
    const cam = this.config.entity_camera;
    if (!cam || customElements.get('hui-image')) return;
    window.loadCardHelpers?.()
      .then(h => h.createCardElement({ type:'picture-entity', entity:cam, camera_image:cam }))
      .catch(() => {});
  }

  updated() {
    const dlg = this.renderRoot.querySelector('dialog.cam-modal');
    if (dlg && !dlg.open) dlg.showModal();
  }

  disconnectedCallback() { super.disconnectedCallback(); this._camExpanded = false; }

  getCardSize() { return Math.ceil((parseInt(this.config?.card_height)||640)/50); }

  _exists(id) {
    if (!id || !this.hass?.states[id]) return false;
    return !['unavailable','unknown','none','--',''].includes(
      String(this.hass.states[id].state).toLowerCase()
    );
  }

  // Entité configurée et connue de HA, mais qui ne répond plus
  _lost(id) { return !!id && !!this.hass?.states[id] && !this._exists(id); }

  _num(id) {
    const v = this._exists(id) ? parseFloat(this._state(id)) : NaN;
    return isNaN(v) ? null : v;
  }

  _state(id) { return this._exists(id) ? this.hass.states[id].state : null; }
  _attr(id, a) { return this.hass?.states[id]?.attributes?.[a] ?? null; }

  _changeTemp(offset) {
    const id  = this.config.entity_target_temp;
    const cur = parseFloat(this._targetTemp());
    if (isNaN(cur)) return;
    const mn   = Number(this.config.target_temp_min ?? this._attr(id,'min_temp') ?? this._attr(id,'min') ?? 10);
    const mx   = Number(this.config.target_temp_max ?? this._attr(id,'max_temp') ?? this._attr(id,'max') ?? 45);
    // Respecte le pas de l'appareil (un thermostat au degré près refuse 0,5)
    const step = Number(this._attr(id,'target_temp_step') ?? this._attr(id,'step')) || 0.5;
    const move = Math.sign(offset) * Math.max(Math.abs(offset), step);
    const val  = Math.min(mx, Math.max(mn, Number((Math.round((cur+move)/step)*step).toFixed(2))));
    const domain = id.split('.')[0];
    if (domain==='climate') {
      this.hass.callService('climate','set_temperature',{ entity_id:id, temperature:val });
    } else if (domain==='input_number' || domain==='number') {
      this.hass.callService(domain,'set_value',{ entity_id:id, value:val });
    }
  }

  // ── Température affichée sur la jauge (climate → current_temperature) ──
  _waterTemp() {
    const wid = this.config.entity_water_temp;
    const cid = this.config.entity_target_temp;
    if (this._exists(wid)) return this._state(wid);
    // Fallback : current_temperature de l'entité climate
    if (cid && this.hass?.states[cid]) {
      const cur = this._attr(cid,'current_temperature');
      if (cur !== null) return String(cur);
    }
    return null;
  }

  // ── Consigne affichée ──
  _targetTemp() {
    const id = this.config.entity_target_temp;
    if (!this._exists(id)) return null;
    // Un climate éteint peut ne plus avoir de consigne : ne pas afficher « off° »
    const v = parseFloat(id.startsWith('climate.') ? this._attr(id,'temperature') : this._state(id));
    return isNaN(v) ? null : String(v);
  }

  // ═══════════════════════════════════════════════
  //  ACCUEIL
  // ═══════════════════════════════════════════════
  _renderHome() {
    const c = this.config;
    const wTemp  = this._waterTemp();
    const tTemp  = this._targetTemp();

    return html`
      <div class="home-view">

        ${this._renderHeatingControl()}
        ${this.config.show_status ? this._renderLayzspaStatus() : ''}

        <div class="flex-row-center">
          <div class="side-col">
            ${this._exists(c.entity_ext_temp) ? html`
              <div class="side-info">
                <div class="val-big">${this._state(c.entity_ext_temp)}°</div>
                <div class="label-tiny">EXTÉRIEUR</div>
              </div>` : ''}
            ${this._exists(c.entity_ext_hum) ? html`
              <div class="hum-pill">${this._state(c.entity_ext_hum)}% HR</div>` : ''}
          </div>

          <div class="gauge-container">
            ${tTemp !== null ? html`
              <button class="temp-btn" aria-label="Augmenter"
                   @click=${()=>this._changeTemp(0.5)}>
                <ha-icon icon="mdi:chevron-up"></ha-icon>
              </button>` : ''}
            <div class="center-gauge">
              <div class="outer-ring"></div>
              <div class="inner-circle">
                ${wTemp ? html`
                  <span class="water-label">EAU</span>
                  <span class="water-val">${wTemp}°</span>` : ''}
                ${tTemp ? html`
                  <div class="target-box">CIBLE ${tTemp}°</div>` : ''}
              </div>
            </div>
            ${tTemp !== null ? html`
              <button class="temp-btn" aria-label="Diminuer"
                   @click=${()=>this._changeTemp(-0.5)}>
                <ha-icon icon="mdi:chevron-down"></ha-icon>
              </button>` : ''}
          </div>

          <div class="side-col">
            ${this._exists(c.entity_spa_air_temp) ? html`
              <div class="side-info">
                <div class="val-big">${this._state(c.entity_spa_air_temp)}°</div>
                <div class="label-tiny">AIR SPA</div>
              </div>` : ''}
            ${this._exists(c.entity_spa_hum) ? html`
              <div class="hum-pill">${this._state(c.entity_spa_hum)}% HR</div>` : ''}
          </div>
        </div>

        ${this._renderFooterRow()}
        ${this._renderMaintenance()}
        ${this._renderFlood()}
      </div>`;
  }

  // ─── Formats ─────────────────────────────────────────────────
  _fmtDuration(hours) {
    const t = Math.max(1, Math.round(hours * 60));
    const h = Math.floor(t / 60), m = t % 60;
    return h ? `${h}h${m ? String(m).padStart(2,'0') : ''}` : `${m} min`;
  }

  _fmtTime(d) {
    return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  }

  // ─── Programmation : heure voulue + heure de démarrage estimée ──
  _schedule() {
    const id = this.config.entity_lz_schedule;
    const st = id && this.hass.states[id];
    if (!st) return null;
    // "HH:MM:SS" ou "AAAA-MM-JJ HH:MM:SS"
    const m    = /(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(st.state);
    const h    = m ? Number(m[1]) : 12;
    const min  = m ? Number(m[2]) : 0;
    const calc = this._calcHeatingTime();
    let info = '';
    if (m && calc === 0) info = 'déjà à température';
    else if (m && calc) {
      const now   = new Date();
      const ready = new Date(now);
      ready.setHours(h, min, 0, 0);
      if (ready < now) ready.setDate(ready.getDate() + 1); // demain
      const start = new Date(ready.getTime() - calc.timeH * 3600000);
      info = start > now
        ? `démarrage à ${this._fmtTime(start)}`
        : `prêt vers ${this._fmtTime(new Date(now.getTime() + calc.timeH * 3600000))}`;
    }
    const readyStr = m ? `${String(h).padStart(2,'0')}:${String(min).padStart(2,'0')}` : '--:--';
    const change = (delta) => {
      const t = (((h * 60 + min + delta) % 1440) + 1440) % 1440;
      this.hass.callService('input_datetime', 'set_datetime', {
        entity_id: id,
        time: `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}:00`
      });
    };
    // Simple confirmation : c'est l'automatisation HA qui lance la chauffe (voir README)
    const confirm = () => {
      this.hass.callService('persistent_notification', 'create', {
        title: '🛁 Spa programmé',
        message: `Prêt à ${readyStr}${info ? ` — ${info}` : ''}`,
        notification_id: 'spa_schedule'
      });
    };
    return { readyStr, info, change, confirm };
  }

  // ─── État du thermostat ──────────────────────────────────────
  _heat() {
    const id = this.config.entity_target_temp;
    if (!id?.startsWith('climate.') || !this.hass.states[id]) return null;
    const ok = this._exists(id);
    const on = ok && ['heat','auto','heat_cool'].includes(this._state(id));
    const toggle = () => this.hass.callService('climate', 'set_hvac_mode', {
      entity_id: id, hvac_mode: on ? 'off' : 'heat'
    });
    return { ok, on, toggle };
  }

  // ─── Contrôle chauffe : démarrer / arrêter / consigne ────────
  _renderHeatingControl() {
    const heat = this._heat();
    if (!heat) return html``;
    const tgt    = this._targetTemp();
    const atTemp = parseFloat(this._waterTemp()) >= parseFloat(tgt) - 0.5;

    return html`
      <div class="heat-ctrl">
        <button class="heat-btn ${heat.on ? 'heat-on' : 'heat-off'}" ?disabled=${!heat.ok} @click=${heat.toggle}>
          <ha-icon icon="${heat.on ? 'mdi:radiator' : 'mdi:radiator-off'}"></ha-icon>
          <span>${!heat.ok ? 'Indisponible' : heat.on ? (atTemp ? 'Maintien' : 'Chauffe ON') : 'Chauffe OFF'}</span>
        </button>
        ${tgt !== null ? html`
          <div class="heat-temps">
            <button class="heat-t-btn" aria-label="Baisser la consigne" @click=${()=>this._changeTemp(-1)}>
              <ha-icon icon="mdi:minus"></ha-icon>
            </button>
            <div class="heat-target">${tgt}°</div>
            <button class="heat-t-btn" aria-label="Monter la consigne" @click=${()=>this._changeTemp(1)}>
              <ha-icon icon="mdi:plus"></ha-icon>
            </button>
          </div>` : ''}
      </div>`;
  }

  // ─── Calcul du temps de chauffe (volume, puissance, pertes) ───
  _calcHeatingTime() {
    const c = this.config;
    const volume     = Number(c.lz_volume) || 500;                               // litres
    const lossRatio  = Math.min(90, Math.max(0, Number(c.lz_heat_loss ?? 30))) / 100;
    const efficiency = 1 - lossRatio;                                            // ex. 0.70

    // Puissance : config > sonde en W/kW si le chauffage tourne > défaut 1942 W
    let powerW = Number(c.lz_power_w) || 0;
    if (!powerW) {
      const unit = String(this._attr(c.main_cons_entity, 'unit_of_measurement') ?? '').toLowerCase();
      const raw  = this._num(c.main_cons_entity) ?? 0;
      const w    = unit === 'kw' ? raw * 1000 : unit === 'w' ? raw : 0;
      powerW = w >= 500 ? w : 1942;
    }

    // Températures
    const curTemp = parseFloat(this._waterTemp() ?? NaN);
    const tgtTemp = parseFloat(this._targetTemp() ?? NaN);
    if (isNaN(curTemp) || isNaN(tgtTemp)) return null;

    const deltaT = tgtTemp - curTemp;
    if (deltaT <= 0.5) return 0; // déjà à température

    // Q (Wh) = volume × 1.163 Wh/L/°C × ΔT
    const whNeeded      = volume * 1.163 * deltaT;
    const effectivePower = powerW * efficiency;
    const timeH          = whNeeded / effectivePower;

    return { timeH, deltaT, curTemp, tgtTemp, powerW, efficiency };
  }

  // ─── Bandeau statut LayZSpa (prêt / en chauffe / déconnecté) ───
  _renderLayzspaStatus() {
    const c = this.config;
    const hasStatus = this._exists(c.entity_lz_ready) || this._exists(c.entity_lz_conn);
    if (!hasStatus) return html``;

    const connected = !this._exists(c.entity_lz_conn) || this._state(c.entity_lz_conn) === 'on';
    const ready     = this._state(c.entity_lz_ready) === 'on';
    const heating   = this._state(c.entity_lz_heater) === 'on';

    // ── Calcul du temps réel basé sur physique ──
    const calc = this._calcHeatingTime();

    let icon, label, cls;
    if (!connected) {
      icon='mdi:wifi-off';    label='Déconnecté';  cls='lz-disconnected';
    } else if (ready || (calc !== null && calc === 0)) {
      icon='mdi:hot-tub';     label='Prêt !';       cls='lz-ready';
    } else if (heating) {
      if (calc) {
        label = `En chauffe — ${this._fmtDuration(calc.timeH)} restantes`;
      } else {
        label = 'En chauffe…';
      }
      icon='mdi:radiator'; cls='lz-heating';
    } else {
      // En veille mais on indique quand même le temps nécessaire
      if (calc) {
        label = `En veille — ${this._fmtDuration(calc.timeH)} pour ${calc.tgtTemp}°`;
      } else {
        label = 'En veille';
      }
      icon='mdi:power-sleep'; cls='lz-standby';
    }

    // Signal WiFi
    const rssi = this._exists(c.entity_lz_rssi) ? parseInt(this._state(c.entity_lz_rssi)) : null;
    const rssiIcon = rssi===null ? '' : rssi>=-60 ? 'mdi:wifi-strength-4'
      : rssi>=-70 ? 'mdi:wifi-strength-3'
      : rssi>=-80 ? 'mdi:wifi-strength-2'
      : 'mdi:wifi-strength-1';

    return html`
      <div class="lz-status ${cls}">
        <ha-icon class="lz-icon" icon="${icon}"></ha-icon>
        <span class="lz-label">${label}</span>
        ${rssiIcon ? html`<ha-icon class="lz-wifi" icon="${rssiIcon}" title="${rssi} dBm"></ha-icon>` : ''}
      </div>`;
  }

  // ─── Ligne du bas : conso + énergie ──────────────────────────
  _renderFooterRow() {
    const c = this.config;
    const hasCons = this._exists(c.main_cons_entity);
    const energy    = this._num(c.entity_lz_energy);
    const hasEnergy = energy !== null;
    if (!hasCons && !hasEnergy) return html``;

    return html`
      <div class="footer-row">
        ${hasCons ? html`
          <div class="footer-pill">
            <ha-icon icon="mdi:lightning-bolt" class="anim-pulse"></ha-icon>
            <span>${this._state(c.main_cons_entity)} ${this._attr(c.main_cons_entity,'unit_of_measurement')??''}</span>
          </div>` : ''}
        ${hasEnergy ? html`
          <div class="footer-pill">
            <ha-icon icon="mdi:flash"></ha-icon>
            <span>${energy.toFixed(2)} ${this._attr(c.entity_lz_energy,'unit_of_measurement')??'kWh'}</span>
          </div>` : ''}
      </div>`;
  }

  // ─── Alertes maintenance filtre / chlore + boutons reset ────────
  _renderMaintenance() {
    const c = this.config;
    const filterAge  = this._num(c.entity_lz_filter);
    const chloreAge  = this._num(c.entity_lz_chlorine);
    const filterMax  = Number(c.lz_filter_max)   || 60;
    const chloreMax  = Number(c.lz_chlorine_max) || 14;

    const hasResetF = !!this.hass.states[c.entity_lz_reset_filter];
    const hasResetC = !!this.hass.states[c.entity_lz_reset_chlore];

    if (filterAge === null && chloreAge === null) return html``;

    const filterWarn = filterAge !== null && filterAge > filterMax;
    const chloreWarn = chloreAge !== null && chloreAge > chloreMax;
    const filterPct  = filterAge !== null ? Math.min(100, filterAge / filterMax * 100) : 0;
    const chlorePct  = chloreAge !== null ? Math.min(100, chloreAge / chloreMax * 100) : 0;

    const pressReset = (entityId) => {
      this.hass.callService('button', 'press', { entity_id: entityId });
    };

    return html`
      <div class="maint-row">
        ${filterAge !== null ? html`
          <div class="maint-item ${filterWarn ? 'maint-warn' : ''}">
            <div class="maint-head">
              <ha-icon icon="mdi:air-filter"></ha-icon>
              <span>Filtre</span>
              ${hasResetF ? html`
                <button class="maint-reset-btn" title="Filtre changé — remettre à zéro" aria-label="Filtre changé — remettre à zéro"
                  @click=${() => pressReset(c.entity_lz_reset_filter)}>
                  ✓
                </button>` : ''}
            </div>
            <div class="maint-bar">
              <div class="maint-fill ${filterWarn?'maint-fill-warn':''}"
                   style="width:${filterPct}%"></div>
            </div>
            <div class="maint-val">${filterWarn ? html`<span class="maint-badge">À changer</span>` : ''}${Math.round(filterAge)} j / ${filterMax} j</div>
          </div>` : ''}
        ${chloreAge !== null ? html`
          <div class="maint-item ${chloreWarn ? 'maint-warn' : ''}">
            <div class="maint-head">
              <ha-icon icon="mdi:flask-outline"></ha-icon>
              <span>Chlore</span>
              ${hasResetC ? html`
                <button class="maint-reset-btn" title="Chlore renouvelé — remettre à zéro" aria-label="Chlore renouvelé — remettre à zéro"
                  @click=${() => pressReset(c.entity_lz_reset_chlore)}>
                  ✓
                </button>` : ''}
            </div>
            <div class="maint-bar">
              <div class="maint-fill ${chloreWarn?'maint-fill-warn':''}"
                   style="width:${chlorePct}%"></div>
            </div>
            <div class="maint-val">${chloreWarn ? html`<span class="maint-badge">À renouveler</span>` : ''}${Math.round(chloreAge)} j / ${chloreMax} j</div>
          </div>` : ''}
      </div>`;
  }

  // ─── Capteur inondation ───────────────────────────────────────
  _renderFlood() {
    const c = this.config;
    const lost   = this._lost(c.entity_water_leak);
    const hasAny = lost||this._exists(c.entity_water_leak)||this._exists(c.entity_tamper)||this._exists(c.entity_flood_bat);
    if (!hasAny) return html``;

    const leak   = this._state(c.entity_water_leak) === 'on';
    const tamper = this._state(c.entity_tamper)      === 'on';
    const bat    = this._num(c.entity_flood_bat);
    const alerting = leak || tamper;
    const batLow = bat !== null && bat < 20;
    const batIcon = bat===null ? 'mdi:battery-unknown'
      : bat>=90 ? 'mdi:battery'
      : bat>=70 ? 'mdi:battery-80'
      : bat>=50 ? 'mdi:battery-60'
      : bat>=30 ? 'mdi:battery-40'
      : bat>=15 ? 'mdi:battery-20'
      : 'mdi:battery-alert';

    return html`
      <div class="flood-bar ${alerting?'flood-alert':lost?'flood-lost':'flood-ok'}">
        <div class="flood-left">
          <ha-icon icon="${leak?'mdi:water-alert':lost?'mdi:water-off':'mdi:water-check'}"
                   class="flood-icon ${leak?'flood-icon-alert':''}"></ha-icon>
          <span class="flood-label">${leak?'FUITE DÉTECTÉE !':tamper?'SABOTAGE DÉTECTÉ !':lost?'Capteur de fuite muet':this._exists(c.entity_water_leak)?'Pas de fuite':'Capteur OK'}</span>
        </div>
        <div class="flood-right">
          ${this._exists(c.entity_tamper) ? html`
            <ha-icon icon="${tamper?'mdi:shield-alert':'mdi:shield-check'}"
                     class="flood-pill ${tamper?'pill-warn':'pill-ok'}"
                     title="${tamper?'Sabotage !':'Intégrité OK'}"></ha-icon>` : ''}
          ${bat !== null ? html`
            <div class="flood-pill ${batLow?'pill-warn':'pill-ok'}">
              <ha-icon icon="${batIcon}"></ha-icon>
              <span>${Math.round(bat)}%</span>
            </div>` : ''}
        </div>
      </div>`;
  }

  // ═══════════════════════════════════════════════
  //  CHIMIE — jauges horizontales
  // ═══════════════════════════════════════════════
  _renderChem() {
    const c = this.config;
    const n = v => (v!==undefined&&v!==null&&v!=='') ? Number(v) : undefined;
    const DISPLAY = {
      ph:   {lo:6.0, hi:9.0,  dec:1},
      orp:  {lo:-200,hi:1000, dec:0},
      tds:  {lo:0,   hi:3000, dec:0},
      salt: {lo:0,   hi:6000, dec:0}
    };
    const sensors = [
      {id:c.entity_ph,   key:'ph',   label:'pH',  icon:'mdi:flask',          min:n(c.ph_min),   max:n(c.ph_max),   u:''   },
      {id:c.entity_orp,  key:'orp',  label:'ORP', icon:'mdi:lightning-bolt',  min:n(c.orp_min),  max:n(c.orp_max),  u:'mV' },
      {id:c.entity_tds,  key:'tds',  label:'TDS', icon:'mdi:water-percent',   min:n(c.tds_min),  max:n(c.tds_max),  u:'ppm'},
      {id:c.entity_salt, key:'salt', label:'SEL', icon:'mdi:shaker-outline',  min:n(c.salt_min), max:n(c.salt_max), u:'ppm'}
    ].filter(s => this._num(s.id) !== null);
    return html`
      <div class="chem-list">
        ${sensors.map(s => this._chemGauge(s, DISPLAY[s.key]))}
      </div>`;
  }

  _chemGauge(s, d) {
    const val    = this._num(s.id);
    const hasR   = s.min!==undefined && s.max!==undefined && !isNaN(s.min) && !isNaN(s.max);
    const tooLow = hasR && val < s.min;
    const tooHigh= hasR && val > s.max;
    const oor    = tooLow||tooHigh;
    // L'échelle s'élargit si les seuils configurés en sortent
    const lo = hasR ? Math.min(d.lo, s.min) : d.lo;
    const hi = hasR ? Math.max(d.hi, s.max) : d.hi;
    const toPos  = v => Math.min(100,Math.max(0,(v-lo)/(hi-lo)*100));
    const cp     = toPos(val);
    const mnP    = hasR ? toPos(s.min) : 0;
    const mxP    = hasR ? toPos(s.max) : 100;
    const cc     = oor ? '#ff9800' : '#00f9f9';
    const slabel = tooLow ? 'TROP BAS' : tooHigh ? 'TROP HAUT' : 'OK';
    return html`
      <div class="cg-row ${oor?'cg-oor':''}">
        <div class="cg-top">
          <div class="cg-left">
            <ha-icon class="cg-icon ${oor?'cg-icon-warn':''}" icon="${s.icon}"></ha-icon>
            <span class="cg-label">${s.label}</span>
          </div>
          <div class="cg-val">${val.toFixed(d.dec)}<span class="cg-unit">${s.u}</span></div>
          ${hasR ? html`<div class="cg-status ${oor?'cs-warn':'cs-ok'}">${slabel}</div>` : ''}
        </div>
        <div class="cg-track-wrap">
          <div class="cg-track">
            ${hasR ? html`
              <div class="cg-zone cg-danger" style="left:0%;width:${mnP}%"></div>
              <div class="cg-zone cg-ok"     style="left:${mnP}%;width:${mxP-mnP}%"></div>
              <div class="cg-zone cg-danger" style="left:${mxP}%;width:${100-mxP}%"></div>
              <div class="cg-sep" style="left:${mnP}%"></div>
              <div class="cg-sep" style="left:${mxP}%"></div>` : ''}
            <div class="cg-cursor" style="left:${cp}%;background:${cc};box-shadow:0 0 8px ${cc}80;">
              <div class="cg-needle" style="border-top-color:${cc}"></div>
            </div>
          </div>
          ${hasR ? html`
            <div class="cg-labs">
              <div class="cg-lab" style="left:${mnP}%">${s.min}</div>
              <div class="cg-lab" style="left:${mxP}%">${s.max}</div>
            </div>` : ''}
        </div>
      </div>`;
  }

  // ═══════════════════════════════════════════════
  //  INTERRUPTEURS
  // ═══════════════════════════════════════════════
  // Un bouton jamais pressé a l'état « unknown » : il reste utilisable
  _usable(id) {
    const st = id && this.hass.states[id];
    if (!st) return false;
    return ['button','input_button','scene','script'].includes(id.split('.')[0])
      ? st.state !== 'unavailable' : this._exists(id);
  }

  _renderSwitches() {
    const c = this.config;
    const ICONS = {
      'switch.layzspa_pump':          'mdi:pump',
      'switch.layzspa_jets':          'mdi:hydro-power',
      'switch.layzspa_airbubbles':    'mdi:chart-bubble',
      'switch.layzspa_heat_regulation':'mdi:radiator',
      'switch.layzspa_power_switch':  'mdi:power',
      'switch.layzspa_lock':          'mdi:lock'
    };
    const sws = Array.from({length:10},(_,i)=>({
      id:c[`switch_${i+1}`], n:c[`name_switch_${i+1}`]
    })).filter(s => this._usable(s.id));
    return html`
      <div class="sw-grid">
        ${sws.map(s => {
          const domain = s.id.split('.')[0];
          const isBtn  = ['button','input_button','scene','script'].includes(domain);
          const isOn   = !isBtn && ['on','unlocked','open','heat'].includes(this._state(s.id));
          const icon   = isBtn ? 'mdi:gesture-tap-button'
            : ICONS[s.id] ?? (isOn?'mdi:power':'mdi:power-off');
          const [dom, srv] = domain==='button' || domain==='input_button' ? [domain,'press']
            : isBtn ? [domain,'turn_on']
            : domain==='lock' ? ['lock', isOn?'lock':'unlock']
            : ['homeassistant','toggle'];
          const onClick = () => this.hass.callService(dom, srv, { entity_id:s.id });
          return html`
            <button class="sw-card ${isOn?'active':''}"
                 aria-label="${s.n||this._attr(s.id,'friendly_name')||'Bouton'}"
                 @click=${onClick}>
              <ha-icon icon="${icon}"></ha-icon>
              <span>${s.n||this._attr(s.id,'friendly_name')||'Bouton'}</span>
            </button>`;
        })}
      </div>`;
  }

  // ═══════════════════════════════════════════════
  //  CAMÉRA + PROGRAMMATION (layout côte à côte)
  // ═══════════════════════════════════════════════
  _image(fit) {
    const c = this.config;
    const pos = fit === 'cover' && (c.cam_x || c.cam_y)
      ? `transform:translate(${Number(c.cam_x)||0}px,${Number(c.cam_y)||0}px)` : '';
    return html`
      <hui-image .hass=${this.hass} .cameraImage=${c.entity_camera} .cameraView=${'live'}
                 .fitMode=${fit} style="${pos}"></hui-image>`;
  }

  // Hors de ha-card et dans la couche supérieure du navigateur : vrai plein écran
  _renderCamModal() {
    if (!this._camExpanded || !this._exists(this.config.entity_camera)) return '';
    const close = () => { this._camExpanded = false; };
    return html`
      <dialog class="cam-modal" @close=${close}>
        <button class="cam-modal-close" aria-label="Fermer" @click=${close}>✕</button>
        ${this._image('contain')}
      </dialog>`;
  }

  _renderCamera() {
    const c         = this.config;
    const rad       = c.cam_radius ?? 14;
    const camW      = c.cam_w_px ? `${c.cam_w_px}px` : '50%';
    const camH      = c.cam_h_px ? `${c.cam_h_px}px` : '100%';
    const sched     = this._schedule();
    const heat      = this._heat();
    const calc      = this._calcHeatingTime();
    const isHeating = this._state(c.entity_lz_heater) === 'on';
    const isReady   = this._state(c.entity_lz_ready)  === 'on';
    const offline   = this._lost(c.entity_lz_ready) || this._lost(c.entity_lz_heater);

    return html`
      <div class="cam-split">
        ${c.entity_camera ? html`
          <div class="cam-left" style="flex:0 1 ${camW};">
            ${this._exists(c.entity_camera) ? html`
              <button class="cam-crop-side" style="border-radius:${rad}px;height:${camH};"
                      aria-label="Agrandir la caméra" @click=${()=>{ this._camExpanded = true; }}>
                ${this._image('cover')}
                <span class="cam-expand-hint"><ha-icon icon="mdi:fullscreen"></ha-icon></span>
              </button>` : html`
              <div class="cam-crop-side cam-unavailable" style="border-radius:${rad}px;height:${camH};">
                <ha-icon icon="mdi:camera-off"></ha-icon>
                <span>Caméra indisponible</span>
              </div>`}
          </div>` : ''}

        <div class="prog-right">
          <div class="prog-status-row">
            <span class="prog-status-pill ${isReady?'ps-ready':isHeating?'ps-heat':'ps-idle'}">
              ${offline ? 'Hors ligne' : isReady ? '✓ Prêt' : isHeating ? '🔥 Chauffe' : '⏸ Veille'}
            </span>
          </div>

          <div class="prog-temps-mini">
            <span class="ptm-val">${this._waterTemp() ?? '--'}°</span>
            <span class="ptm-arr">→</span>
            <span class="ptm-val ptm-accent">${this._targetTemp() ?? '--'}°</span>
            ${calc ? html`<span class="ptm-dur">${this._fmtDuration(calc.timeH)}</span>` : ''}
          </div>

          ${sched ? html`
            <div class="prog-time-mini">
              <div class="ptm-label">Prêt à</div>
              <div class="prog-time-display">${sched.readyStr}</div>
              <div class="ptm-row">
                <button class="prog-adj-btn" aria-label="Une heure plus tôt" @click=${()=>sched.change(-60)}>−1h</button>
                <button class="prog-adj-btn" aria-label="15 minutes plus tôt" @click=${()=>sched.change(-15)}>−15</button>
                <button class="prog-adj-btn" aria-label="15 minutes plus tard" @click=${()=>sched.change(15)}>+15</button>
                <button class="prog-adj-btn" aria-label="Une heure plus tard" @click=${()=>sched.change(60)}>+1h</button>
              </div>
              ${sched.info ? html`<div class="prog-start-mini">${sched.info}</div>` : ''}
            </div>` : ''}

          <div class="prog-actions-mini">
            ${heat ? html`
              <button class="prog-action-btn ${heat.on?'pab-on':'pab-off'}" ?disabled=${!heat.ok} @click=${heat.toggle}>
                <ha-icon icon="${heat.on?'mdi:radiator':'mdi:radiator-off'}"></ha-icon>
                ${!heat.ok ? 'Indisponible' : heat.on ? 'Arrêter la chauffe' : 'Chauffer'}
              </button>` : ''}
            ${sched ? html`
              <button class="prog-action-btn pab-sched" ?disabled=${sched.readyStr==='--:--'} @click=${sched.confirm}>
                <ha-icon icon="mdi:alarm-check"></ha-icon>
                Confirmer ${sched.readyStr}
              </button>` : ''}
          </div>
        </div>
      </div>`;
  }

  _renderTab(tab) {
    switch (tab) {
      case 'home': return this._renderHome();
      case 'chem': return this._renderChem();
      case 'sw':   return this._renderSwitches();
      case 'cam':  return this._renderCamera();
      default:     return html``;
    }
  }

  render() {
    const c    = this.config;
    const blur = c.blur_amount !== undefined ? c.blur_amount : 15;
    const nav  = [{id:'home',i:'mdi:home-variant',label:'Accueil'}];
    // La programmation est dans cet onglet : il doit rester accessible sans caméra
    if (this.hass.states[c.entity_camera] || this.hass.states[c.entity_lz_schedule])
      nav.push(c.entity_camera
        ? {id:'cam', i:'mdi:camera',         label:'Caméra'}
        : {id:'cam', i:'mdi:calendar-clock', label:'Programme'});
    if ([c.entity_ph,c.entity_orp,c.entity_tds,c.entity_salt].some(id=>this._num(id)!==null))
      nav.push({id:'chem',i:'mdi:flask-round-bottom', label:'Chimie'});
    if (Array.from({length:10},(_,i)=>c[`switch_${i+1}`]).some(id=>this._usable(id)))
      nav.push({id:'sw',  i:'mdi:tune-vertical',      label:'Équipements'});
    const tab = nav.some(n=>n.id===this._tab) ? this._tab : 'home';
    const bg  = String(c.background_image||'/local/sparond2.png').replace(/["'\\()\s]/g, encodeURIComponent)
      .replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29');

    return html`
      <ha-card style="height:${c.card_height||'640px'};">
        <div class="bg" style="background-image:url('${bg}'),linear-gradient(160deg,#12303a,#05080c);">
          <div class="overlay"
               style="backdrop-filter:blur(${blur}px);-webkit-backdrop-filter:blur(${blur}px);">
            <div class="header">${c.card_title||'MY SPA'}</div>
            <div class="main-content">${this._renderTab(tab)}</div>
            ${nav.length>1 ? html`
              <nav class="nav" aria-label="Navigation">
                ${nav.map(n=>html`
                  <button class="${tab===n.id?'active':''}" aria-current="${tab===n.id}"
                          @click=${()=>{ this._tab=n.id; }}>
                    <ha-icon icon="${n.i}"></ha-icon>
                    <span>${n.label}</span>
                  </button>`)}
              </nav>` : ''}
          </div>
        </div>
      </ha-card>
      ${this._renderCamModal()}`;
  }

  static styles = css`
    :host { --accent:#00f9f9; --glass:rgba(255,255,255,.08); --warn:#ff9800; }

    * { box-sizing:border-box; }
    button { font-family:inherit; color:inherit; }
    button:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
    button:disabled { opacity:.6; cursor:not-allowed; }

    ha-card { border-radius:30px; overflow:hidden; background:#000; color:#fff; border:none; }
    .bg     { background-size:cover; background-position:center; height:100%; width:100%; }
    .overlay {
      height:100%;
      background:linear-gradient(180deg,rgba(0,0,0,.2) 0%,rgba(0,0,0,.85) 100%);
      display:flex; flex-direction:column; padding:12px 16px 14px; box-sizing:border-box;
    }
    .header { text-align:center; opacity:.85; font-size:12px; letter-spacing:3px; margin-bottom:2px; }
    .main-content { flex:1; display:flex; align-items:safe center; justify-content:center; overflow:hidden auto; position:relative; min-height:0; container-type:inline-size; }

    /* ── Statut LayZSpa (option show_status) ── */
    .lz-icon { --mdc-icon-size:18px; }
    .lz-label { flex:1; }
    .lz-wifi  { --mdc-icon-size:14px; opacity:.85; }
    .lz-ready       { background:rgba(52,211,153,.12);  border-color:rgba(52,211,153,.4);  color:#34d399; }
    .lz-heating     { background:rgba(251,146,60,.1);   border-color:rgba(251,146,60,.35); color:#fb923c; }
    .lz-standby     { background:rgba(255,255,255,.05); border-color:rgba(255,255,255,.1); color:rgba(255,255,255,.85); }
    .lz-disconnected{ background:rgba(255,80,80,.1);    border-color:rgba(255,80,80,.4);   color:#f87171; }

    /* ── Accueil ── */
    .home-view {
      width:100%; min-height:100%; display:flex; flex-direction:column;
      align-items:center; justify-content:flex-start; padding-top:4px; gap:0;
    }

    /* Bandeau statut LayZSpa */
    .lz-status {
      width:100%; display:flex; align-items:center; gap:8px;
      padding:8px 14px; border-radius:14px; box-sizing:border-box;
      margin-bottom:7px; border:1px solid; font-size:12px; font-weight:600;
      letter-spacing:.3px; transition:all .4s;
      background:rgba(0,0,0,.6) !important;
      backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
      text-shadow:0 1px 4px rgba(0,0,0,.8);
    }

    /* Contrôle chauffe */
    .heat-ctrl { background:rgba(0,0,0,.6); border-radius:14px; padding:6px 8px;
      backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px); }
    .heat-btn { font-size:12px; }
    .heat-target { font-size:20px; }

    .flex-row-center { display:flex; align-items:center; justify-content:center; width:100%; gap:6px; }

    /* Colonnes latérales — fond noir lisible */
    .side-col  { flex:1; display:flex; flex-direction:column; align-items:center; min-width:64px; }
    .side-info {
      display:flex; flex-direction:column; align-items:center; gap:3px;
      background:rgba(0,0,0,.65); border-radius:12px; padding:8px 10px;
      border:1px solid rgba(255,255,255,.08);
      backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
      width:100%; box-sizing:border-box;
    }
    .val-big   { font-size:22px; font-weight:300; text-shadow:0 1px 6px rgba(0,0,0,1); }
    .label-tiny{ font-size:12px; opacity:.85; text-align:center; letter-spacing:.5px; font-weight:500; }
    .hum-pill  {
      font-size:12px; color:var(--accent); font-weight:600;
      background:rgba(0,0,0,.6); padding:3px 8px;
      border-radius:8px; margin-top:4px; border:1px solid rgba(0,249,249,.25);
    }

    /* Jauge centrale */
    .gauge-container { flex:0 0 150px; display:flex; flex-direction:column; align-items:center; gap:6px; }
    .center-gauge    { position:relative; width:150px; height:150px; display:flex; align-items:center; justify-content:center; }
    .outer-ring {
      position:absolute; width:100%; height:100%; border-radius:50%;
      border:1px solid rgba(0,249,249,.15); border-top:2px solid var(--accent);
      animation:rotate 8s linear infinite;
    }
    .inner-circle {
      width:124px; height:124px;
      background:rgba(0,0,0,.75);
      border-radius:50%;
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      border:1px solid rgba(0,249,249,.15);
      box-shadow:0 0 20px rgba(0,0,0,.8), inset 0 0 20px rgba(0,0,0,.4);
    }
    .water-val   { font-size:44px; font-weight:100; color:var(--accent); line-height:1; text-shadow:0 0 20px rgba(0,249,249,.5); }
    .water-label { font-size:12px; opacity:.85; letter-spacing:2px; font-weight:500; }
    .target-box  {
      margin-top:5px; background:rgba(0,0,0,.7);
      padding:3px 10px; border-radius:10px; font-size:12px;
      font-weight:600; border:1px solid rgba(0,249,249,.2); color:rgba(255,255,255,.85);
    }
    .temp-btn {
      width:48px; height:48px; padding:0; color:#fff; border-radius:50%; background:rgba(0,0,0,.7);
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; border:1px solid rgba(255,255,255,.2); transition:background .2s,border-color .2s;
    }
    .temp-btn:hover  { background:rgba(0,249,249,.2); border-color:var(--accent); }
    .temp-btn:active { transform:scale(.92); }

    /* ── Footer conso + énergie ── */
    .footer-row { display:flex; gap:6px; margin-top:7px; flex-wrap:wrap; justify-content:center; }
    .footer-pill {
      background:rgba(0,0,0,.65); padding:5px 12px; border-radius:12px;
      display:flex; align-items:center; gap:6px; font-size:12px; font-weight:500;
      border:1px solid rgba(255,255,255,.12);
      text-shadow:0 1px 3px rgba(0,0,0,.8);
    }

    /* ── Maintenance filtre / chlore ── */
    .maint-row { display:flex; gap:7px; margin-top:7px; width:100%; }
    .maint-item {
      flex:1; background:rgba(0,0,0,.68); border:1px solid rgba(255,255,255,.12);
      border-radius:13px; padding:8px 10px; transition:.3s;
      backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
    }
    .maint-item.maint-warn { border-color:rgba(255,152,0,.6); background:rgba(20,8,0,.8); }
    .maint-head {
      display:flex; align-items:center; gap:5px;
      font-size:12px; font-weight:600; opacity:.85; margin-bottom:5px;
      --mdc-icon-size:14px;
    }
    .maint-badge {
      margin-right:auto; font-size:12px; font-weight:700;
      background:rgba(255,152,0,.3); color:#ffb040; padding:2px 7px; border-radius:6px;
    }
    .maint-bar { height:5px; background:rgba(255,255,255,.1); border-radius:3px; overflow:hidden; }
    .maint-fill      { height:100%; background:rgba(0,249,249,.7); border-radius:3px; transition:width .5s; }
    .maint-fill-warn { background:#ff9800; }
    .maint-val { font-size:12px; opacity:.85; margin-top:4px; display:flex; justify-content:flex-end; align-items:center; gap:6px; flex-wrap:wrap; font-weight:500; }

    /* ── Inondation ── */
    .flood-bar {
      margin-top:7px; width:100%;
      display:flex; align-items:center; justify-content:space-between;
      padding:8px 14px; border-radius:14px; box-sizing:border-box; border:1px solid; transition:all .3s;
    }
    .flood-ok    {
      background:rgba(0,0,0,.68); border-color:rgba(0,249,249,.25);
      backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
    }
    .flood-lost  { background:rgba(20,8,0,.8); border-color:rgba(255,152,0,.7); color:#ffb040; }
    .flood-alert { background:rgba(60,0,0,.8); border-color:rgba(255,80,80,.7); animation:flood-pulse 1.2s ease-in-out infinite; }
    @keyframes flood-pulse { 0%,100%{box-shadow:0 0 0 rgba(255,50,50,0)} 50%{box-shadow:0 0 14px rgba(255,80,80,.5)} }
    .flood-left  { display:flex; align-items:center; gap:7px; }
    .flood-icon  { --mdc-icon-size:20px; color:var(--accent); }
    .flood-icon-alert { color:#ff5555; animation:pulse 1s infinite; }
    .flood-label { font-size:12px; font-weight:600; letter-spacing:.4px; }
    .flood-right { display:flex; align-items:center; gap:6px; }
    .flood-pill  { display:flex; align-items:center; gap:3px; padding:3px 8px; border-radius:8px; font-size:12px; font-weight:600; --mdc-icon-size:14px; }
    .pill-ok     { background:rgba(0,249,249,.15); color:var(--accent); border:1px solid rgba(0,249,249,.2); }
    .pill-warn   { background:rgba(255,152,0,.25); color:#ffb040; border:1px solid rgba(255,152,0,.3); }

    /* ── Chimie ── */
    .chem-list { display:flex; flex-direction:column; gap:10px; width:100%; padding:4px 6px; }
    .cg-row {
      background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08);
      border-radius:16px; padding:10px 13px 12px; transition:border-color .3s,background .3s;
    }
    .cg-row.cg-oor { border-color:rgba(255,152,0,.5); background:rgba(255,152,0,.07); }
    .cg-top  { display:flex; align-items:center; gap:8px; margin-bottom:9px; }
    .cg-left { display:flex; align-items:center; gap:5px; flex:0 0 64px; }
    .cg-icon      { --mdc-icon-size:16px; opacity:.85; }
    .cg-icon-warn { color:var(--warn); opacity:1; }
    .cg-label { font-size:12px; font-weight:500; letter-spacing:.8px; opacity:.85; }
    .cg-val   { flex:1; font-size:22px; font-weight:200; color:var(--accent); line-height:1; text-align:center; }
    .cg-unit  { font-size:12px; opacity:.85; margin-left:2px; }
    .cg-status{ font-size:12px; font-weight:600; letter-spacing:.8px; padding:3px 8px; border-radius:8px; }
    .cs-ok    { background:rgba(0,249,249,.12); color:#00f9f9; }
    .cs-warn  { background:rgba(255,152,0,.18); color:#ff9800; }
    .cg-track-wrap { position:relative; padding-bottom:14px; }
    .cg-track { position:relative; height:8px; border-radius:4px; overflow:visible; background:rgba(255,255,255,.06); }
    .cg-zone  { position:absolute; top:0; height:100%; border-radius:0; }
    .cg-danger{ background:rgba(255,80,80,.25); }
    .cg-ok    { background:rgba(0,249,249,.22); }
    .cg-sep   { position:absolute; top:-2px; height:12px; width:1.5px; background:rgba(255,255,255,.25); transform:translateX(-50%); }
    .cg-cursor{ position:absolute; top:50%; transform:translate(-50%,-50%); width:13px; height:13px; border-radius:50%; transition:left .5s cubic-bezier(.4,0,.2,1); z-index:2; }
    .cg-needle{ position:absolute; top:100%; left:50%; transform:translateX(-50%) translateY(2px); width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent; border-top:5px solid; }
    .cg-labs  { position:relative; height:14px; margin-top:3px; }
    .cg-lab   { position:absolute; transform:translateX(-50%); font-size:12px; opacity:.85; white-space:nowrap; }

    /* ── Interrupteurs ── */
    .sw-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(90px,1fr)); gap:12px; width:100%; }
    .sw-card {
      background:rgba(0,0,0,.6); color:#fff; min-height:76px; padding:15px 10px; border-radius:20px; text-align:center;
      border:1px solid rgba(255,255,255,.1); transition:border-color .3s,background .3s,transform .15s;
      cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; font-size:12px;
    }
    .sw-card:hover  { background:rgba(255,255,255,.12); }
    .sw-card:active { transform:scale(.95); }
    .sw-card.active { border-color:var(--accent); background:rgba(0,249,249,.1); color:var(--accent); }
    .sw-card ha-icon { --mdc-icon-size:22px; }

    /* ── Caméra ── */
    .cam-crop-side.cam-unavailable { cursor:default; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; opacity:.85; font-size:12px; }

    /* ── Contrôle chauffe ── */
    .heat-ctrl {
      display:flex; align-items:center; gap:8px; width:100%;
      margin-bottom:6px;
    }
    .heat-btn {
      flex:1; display:flex; align-items:center; justify-content:center; gap:6px;
      padding:8px 12px; min-height:48px; border-radius:14px; border:1px solid; cursor:pointer;
      font-size:12px; font-weight:600; letter-spacing:.4px;
      transition:all .25s; font-family:var(--paper-font-body1_-_font-family,sans-serif);
      --mdc-icon-size:16px;
    }
    .heat-on  { background:rgba(251,146,60,.15); border-color:rgba(251,146,60,.5); color:#fb923c; }
    .heat-off { background:rgba(255,255,255,.06); border-color:rgba(255,255,255,.15); color:rgba(255,255,255,.85); }
    .heat-btn:active { transform:scale(.96); }
    .heat-temps {
      display:flex; align-items:center; gap:6px;
      background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12);
      border-radius:14px; padding:5px 10px;
    }
    .heat-target { font-size:18px; font-weight:200; color:var(--accent); min-width:38px; text-align:center; }
    .heat-t-btn {
      width:48px; height:48px; padding:0; color:#fff; border-radius:50%;
      background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12);
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; --mdc-icon-size:22px; transition:.15s;
    }
    .heat-t-btn:hover  { background:rgba(0,249,249,.15); border-color:var(--accent); }
    .heat-t-btn:active { transform:scale(.9); }

    /* Bouton ✓ reset maintenance */
    .maint-reset-btn {
      width:48px; height:48px; margin:-4px -6px -4px auto; background:rgba(52,211,153,.15);
      border:1px solid rgba(52,211,153,.4); color:#34d399;
      border-radius:12px; padding:0; font-size:20px; font-weight:700;
      cursor:pointer; transition:.15s; line-height:1.4;
    }
    .maint-reset-btn:hover  { background:rgba(52,211,153,.3); }
    .maint-reset-btn:active { transform:scale(.93); }

    /* ── Caméra + programmation (split gauche/droite) ── */
    .cam-split {
      display:flex; gap:10px; width:100%; min-height:100%;
      align-items:stretch;
    }

    /* Gauche — caméra */
    .cam-left { flex:1; display:flex; align-items:center; justify-content:center; }
    .cam-crop-side {
      position:relative; display:block; width:100%; height:100%; min-height:160px; padding:0;
      overflow:hidden; cursor:pointer;
      border:1px solid rgba(255,255,255,.15); background:#000;
      box-shadow:0 4px 16px rgba(0,0,0,.5);
      transition:box-shadow .2s;
    }
    .cam-crop-side:hover { box-shadow:0 4px 24px rgba(0,249,249,.2); }
    .cam-crop-side hui-image { display:block; width:100%; height:100%; pointer-events:none; }
    .cam-expand-hint {
      position:absolute; bottom:6px; right:6px;
      background:rgba(0,0,0,.5); border-radius:6px; padding:3px 5px;
      --mdc-icon-size:14px; color:#fff;
    }

    /* Plein écran */
    .cam-modal { width:100vw; height:100vh; max-width:none; max-height:none; margin:0; padding:0; border:none; background:#000; }
    .cam-modal::backdrop { background:#000; }
    .cam-modal hui-image { display:block; width:100%; height:100%; }
    .cam-modal-close {
      position:absolute; top:12px; right:12px; z-index:10; width:56px; height:56px;
      background:rgba(0,0,0,.75); border:2px solid #fff; color:#fff; border-radius:14px; font-size:22px; cursor:pointer;
    }

    /* Droite — programmation */
    .prog-right {
      flex:1; min-width:110px; display:flex; flex-direction:column;
      gap:10px;
      background:rgba(0,0,0,.72);
      border-radius:14px;
      padding:10px 9px;
      box-sizing:border-box;
      border:1px solid rgba(255,255,255,.06);
      backdrop-filter:blur(6px);
      -webkit-backdrop-filter:blur(6px);
    }

    /* Badge statut */
    .prog-status-row { display:flex; }
    .prog-status-pill {
      font-size:13px; font-weight:700; padding:6px 13px;
      border-radius:10px; letter-spacing:.3px;
    }
    .ps-ready { background:rgba(52,211,153,.18); color:#34d399; }
    .ps-heat  { background:rgba(251,146,60,.18);  color:#fb923c; }
    .ps-idle  { background:rgba(255,255,255,.08); color:rgba(255,255,255,.85); }

    /* Températures */
    .prog-temps-mini {
      display:flex; align-items:center; gap:6px;
      background:rgba(255,255,255,.05); border-radius:12px;
      padding:10px 12px; flex-wrap:wrap;
    }
    .ptm-val    { font-size:28px; font-weight:200; }
    .ptm-accent { color:var(--accent); }
    .ptm-arr    { font-size:16px; opacity:.3; }
    .ptm-dur    {
      font-size:14px; font-weight:500; opacity:.85;
      margin-left:auto; color:var(--accent);
    }

    /* Sélecteur heure */
    .prog-time-mini { display:flex; flex-direction:column; gap:5px; }
    .ptm-label {
      font-size:12px; text-transform:uppercase; letter-spacing:1px; opacity:.85; font-weight:500;
    }
    .ptm-row {
      display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:4px;
    }
    .prog-adj-btn {
      background:rgba(107,142,255,.14); border:1px solid rgba(107,142,255,.35);
      color:#9db4ff; border-radius:10px; min-height:48px; padding:4px 0;
      font-size:13px; font-weight:700; cursor:pointer;
      transition:.15s; font-family:inherit; flex:1;
    }
    .prog-adj-btn:hover  { background:rgba(107,142,255,.28); }
    .prog-adj-btn:active { transform:scale(.93); }

    /* Heure affichée */
    .prog-time-display {
      font-size:36px; font-weight:200; color:#9db4ff;
      text-align:center; line-height:1.1; letter-spacing:.5px;
    }

    /* Ligne démarrage */
    .prog-start-mini {
      font-size:13px; opacity:.85; text-align:center;
      background:rgba(255,255,255,.04); border-radius:8px; padding:6px 8px;
    }

    /* Boutons action */
    .prog-actions-mini { display:flex; flex-direction:column; gap:6px; margin-top:auto; }
    .prog-action-btn {
      display:flex; align-items:center; justify-content:center;
      gap:6px; min-height:48px; padding:8px; border-radius:12px; border:1px solid;
      cursor:pointer; font-size:14px; font-weight:700; letter-spacing:.2px;
      transition:all .2s; font-family:inherit; --mdc-icon-size:18px;
      width:100%;
    }
    .pab-on    { background:rgba(251,146,60,.15); border-color:rgba(251,146,60,.5); color:#fb923c; }
    .pab-off   { background:rgba(255,255,255,.06); border-color:rgba(255,255,255,.18); color:rgba(255,255,255,.85); }
    .pab-sched { background:rgba(107,142,255,.15); border-color:rgba(107,142,255,.45); color:#9db4ff; }
    .prog-action-btn:hover  { filter:brightness(1.2); }
    .prog-action-btn:active { transform:scale(.96); }

    /* ── Nav ── */
    .nav { display:flex; justify-content:space-around; gap:4px; padding-top:8px; margin-top:8px; border-top:1px solid rgba(255,255,255,.2); }
    .nav button {
      flex:1; min-width:48px; min-height:52px; padding:4px 2px; border:none; border-radius:12px; background:transparent;
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px;
      font-size:12px; font-weight:600; opacity:.8; cursor:pointer; --mdc-icon-size:24px; transition:opacity .2s,color .2s;
    }
    .nav button:hover  { opacity:1; }
    .nav button.active { opacity:1; color:var(--accent); background:rgba(0,249,249,.12); }

    /* ── Petits écrans : caméra au-dessus de la programmation ── */
    @container (max-width:430px) {
      .cam-split { flex-direction:column; }
      .cam-left  { flex:0 0 auto !important; }
      .cam-left .cam-crop-side { height:190px !important; }
    }
    @media (prefers-reduced-motion:reduce) { * { animation:none !important; } }

    /* ── Animations ── */
    @keyframes rotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    .anim-pulse { animation:pulse 2s infinite; color:var(--accent); }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
  `;
}

if (!customElements.get('spa-card')) customElements.define('spa-card', SpaCard);

console.info(`SPA-CARD V${SPA_CARD_VERSION}`);

window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'spa-card')) window.customCards.push({
  type:        'spa-card',
  name:        `Spa Master V${SPA_CARD_VERSION} — LayZSpa`,
  description: 'Supervision spa — températures, statut LayZSpa, chimie, maintenance, caméra, équipements.',
  preview:     true
});
