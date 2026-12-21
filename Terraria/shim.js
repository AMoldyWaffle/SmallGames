(function(){
var A=window.__ASSETS,orig=window.fetch.bind(window),cache={};
var types={wasm:'application/wasm',webp:'image/webp',txt:'text/plain',bin:'application/octet-stream'};
function bytes(name){
  if(cache[name])return cache[name];
  var s=atob(A[name]),n=s.length,u=new Uint8Array(n);
  for(var i=0;i<n;i++)u[i]=s.charCodeAt(i);
  A[name]=null;return(cache[name]=u);
}
window.fetch=function(input,init){
  var u=typeof input==='string'?input:(input&&input.url)||String(input);
  var m=/^(?:\.\/)?([^\/?#:]+)(?:[?#].*)?$/.exec(u);
  if(m&&(m[1] in A)){
    var name=m[1];
    return Promise.resolve(new Response(bytes(name).slice(),{status:200,headers:{'Content-Type':types[name.split('.').pop()]||'application/octet-stream'}}));
  }
  return orig(input,init);
};
})();
