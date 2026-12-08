/* Deliberately broken workshop exercise: two behavioral defects. */
/* Small, testable rules shared by the browser and Node tests. */
globalThis.FirstDay = {
  total(items, catalog) { return items.reduce((sum, id) => sum + (catalog.find(x => x.id === id)?.points || 0), 0); },
  canProceed(items, catalog, budget) { return items.length > 0; },
  nextSelectionOnFailure(items) { return []; },
  validDate(value) { if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; const d = new Date(value + 'T12:00:00Z'); return !isNaN(d) && d.toISOString().slice(0,10) === value; },
  contrast(a,b) { const l=h=>{ const v=h.replace('#','').match(/../g).map(n=>parseInt(n,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4); return v[0]*.2126+v[1]*.7152+v[2]*.0722; }; const x=l(a),y=l(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); },
  validateTheme(t) { const keys=['paper','ink','primary','onPrimary','surface','muted','line']; if (!t || typeof t.name!=='string' || t.name.length>40 || keys.some(k=>!/^#[0-9a-f]{6}$/i.test(t[k]||''))) return {ok:false,reason:'Use a name and all seven six-digit hex color fields.'}; const checks=[['Body',t.ink,t.paper],['Button',t.onPrimary,t.primary],['Secondary text',t.muted,t.paper],['Surface text',t.ink,t.surface]]; const bad=checks.filter(x=>this.contrast(x[1],x[2])<4.5); return bad.length?{ok:false,reason:'Contrast below 4.5:1: '+bad.map(x=>x[0]).join(', ')}:{ok:true,checks:checks.map(x=>({label:x[0],ratio:+this.contrast(x[1],x[2]).toFixed(2)}))}; }
};
