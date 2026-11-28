(function(){
window.__E=window.__E||{};
var nf=window.fetch.bind(window);
function dec(s){var b=atob(s),n=b.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=b.charCodeAt(i);return u}
var mime={wasm:"application/wasm",webp:"image/webp",txt:"text/plain",bin:"application/octet-stream"};
window.fetch=function(input,init){
  try{
    var u=typeof input==="string"?input:(input&&input.url)||String(input);
    var E=window.__E;
    if(u.indexOf("blob:")!==0&&u.indexOf("data:")!==0){
      var name=u.split("?")[0].split("#")[0].split("/").pop();
      if(Object.prototype.hasOwnProperty.call(E,name)){
        var ext=name.split(".").pop();
        return Promise.resolve(new Response(dec(E[name]),{status:200,headers:{"Content-Type":mime[ext]||"application/octet-stream"}}));
      }
    }
  }catch(e){}
  return nf(input,init);
};
})();