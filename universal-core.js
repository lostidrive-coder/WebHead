/* WEBHEAD Universal Media Core v1.
   Data-only manifests. Never eval, importScripts, or execute provider-supplied code. */
(function(){
  const allowedKinds=new Set(['metadata','reading','personal-server','catalogue']);
  function validateProviderManifest(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Manifest must be a JSON object.');
    const id=String(raw.id||'').trim(),name=String(raw.name||'').trim();
    if(!/^[a-z0-9][a-z0-9._-]{1,63}$/i.test(id))throw Error('Provider ID must be 2–64 letters, numbers, dots, underscores or hyphens.');
    if(!name||name.length>80)throw Error('Provider name must be 1–80 characters.');
    const kind=String(raw.kind||'metadata');
    if(!allowedKinds.has(kind))throw Error('Unsupported provider kind.');
    const url=String(raw.url||'');
    const search=String(raw.search||'');
    for(const candidate of [url,search.replace('{query}','test')]){
      if(candidate){
        let parsed;try{parsed=new URL(candidate)}catch(e){throw Error('Provider URLs must be valid absolute HTTPS URLs.')}
        if(parsed.protocol!=='https:')throw Error('Only HTTPS provider destinations are accepted.');
        if(parsed.username||parsed.password)throw Error('URLs must not contain embedded credentials.');
      }
    }
    if(!url&&!search)throw Error('Provide a destination URL or a search URL.');
    if(/<script|javascript:|data:|file:|blob:/i.test(url+' '+search))throw Error('Executable or local URL schemes are not permitted.');
    return {id,name,kind,description:String(raw.description||'').slice(0,500),url,search,available:true};
  }
  window.WEBHEAD_CORE=Object.freeze({validateProviderManifest});
})();
