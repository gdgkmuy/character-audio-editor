importScripts('engine.js');
onmessage=e=>{try{const {a,b,srA,srB,text,wa,wb}=e.data,fa=ZiDSP.features(a,srA),fb=ZiDSP.features(b,srB),pair=ZiDSP.heuristic(fa,fb,text.length);postMessage({ok:[ZiDSP.refineASR(fa,text,wa||[],pair[0]),ZiDSP.refineASR(fb,text,wb||[],pair[1])]})}catch(e){postMessage({error:e.message})}};
