// Relatório do período em PDF, uma folha A4. Tudo é gerado no próprio celular, sem internet.
{
function desenha(doc,d){
  const AZUL=[38,56,176],TINTA=[20,24,61],SUAVE=[90,95,128],LINHA=[205,209,228],CLARO=[240,242,252],VERM=[190,32,24];
  const M=14,L=210-2*M,f=(w,t,c)=>{doc.setFont('Barlow',w);doc.setFontSize(t);doc.setTextColor(...c)};
  const T=(s,x,y,o)=>doc.text(Array.isArray(s)?s:String(s),x,y,o);
  // cabeçalho
  doc.setFillColor(...AZUL);doc.rect(0,0,210,25,'F');
  f('b',20,[255,255,255]);T('Registro de ponto',M,15.8);
  f('m',11,[223,227,255]);T('Período',210-M,10.5,{align:'right'});f('b',13,[255,255,255]);T(d.periodo,210-M,17,{align:'right'});
  f('m',9,SUAVE);T('Colaborador',M,33);T(d.mudou?'Jornada desde '+d.mudou+' (antes valia outra escala)':'Jornada',M+68,33);
  f('b',14,TINTA);T(doc.splitTextToSize(d.nome,62).slice(0,2),M,39.5);
  let y=38.6;d.jornada.forEach(([a,b,c])=>{f('s',10,TINTA);T(a,M+68,y);f('m',10,TINTA);T(b,M+68+36,y);T(c,210-M,y,{align:'right'});y+=4.7});
  doc.setDrawColor(...LINHA);doc.setLineWidth(.2);doc.line(M+68,y-3,210-M,y-3);
  f('b',10,TINTA);T('Jornada semanal',M+68,y+1.4);T(d.semanal,210-M,y+1.4,{align:'right'});f('m',10,SUAVE);T('1h de almoço por dia, já descontada',M+68+36,y+1.4);
  y=Math.max(y+6,53);
  // resumo
  doc.setFillColor(...CLARO);doc.rect(M,y,L,14.5,'F');
  d.resumo.forEach(([v,n,al],i)=>{const x=M+5+i*(L/d.resumo.length);f('b',15,al?VERM:TINTA);T(v,x,y+7);f('m',8.5,SUAVE);T(n,x,y+11.6)});
  y+=19;
  // tabela
  const X=[M+1.5,M+17,M+42,M+59,M+76,M+93,M+111,M+128,M+138],cab=['Data','Dia','Entrada','Almoço','Retorno','Saída','Total','A mais','Observação'],mei=i=>i>1&&i<8;
  const FIM=279,alt=Math.min(6.4,(FIM-y-7-7)/d.dias.length),px=i=>mei(i)?X[i]:X[i];
  f('b',9,TINTA);cab.forEach((c,i)=>T(c,px(i),y+4,{align:mei(i)?'center':'left'}));
  doc.setDrawColor(...TINTA);doc.setLineWidth(.4);doc.line(M,y+6,210-M,y+6);y+=6;
  d.dias.forEach(r=>{
    const b=y+alt*.68;
    if(r.folga){doc.setFillColor(...CLARO);doc.rect(M,y+.12,L,alt-.12,'F')}
    f('s',9.5,TINTA);T(r.data,X[0],b);f('m',9.5,r.folga?SUAVE:TINTA);T(r.dia,X[1],b);
    if(r.texto){f('m',9.5,r.pend?VERM:SUAVE);T(r.texto,(X[2]+X[5])/2,b,{align:'center'})}
    else if(r.horas)r.horas.forEach((h,i)=>{const s=h==='SR';f(s?'s':'m',s?8.5:9.5,s?VERM:TINTA);T(s?'sem reg.':h||'–',X[2+i],b,{align:'center'})});
    f('b',9.5,TINTA);if(r.total)T(r.total,X[6],b,{align:'center'});
    f('s',9.5,AZUL);if(r.mais)T('+'+r.mais,X[7],b,{align:'center'});
    if(r.obs){let t=8.5;f(r.rh?'s':'m',t,r.rh||r.pend?VERM:SUAVE);while(t>5&&doc.getTextWidth(r.obs)>210-M-X[8])doc.setFontSize(t-=.25);T(r.obs,X[8],b)}
    y+=alt;doc.setDrawColor(...LINHA);doc.setLineWidth(.15);doc.line(M,y,210-M,y)});
  doc.setDrawColor(...TINTA);doc.setLineWidth(.4);doc.line(M,y,210-M,y);
  f('b',10,TINTA);T('Total do período',X[0],y+5);T(d.total,X[6],y+5,{align:'center'});doc.setTextColor(...AZUL);T(d.mais,X[7],y+5,{align:'center'});
  // rodapé
  f('m',8,SUAVE);T('Controle pessoal do colaborador. Não substitui o registro oficial de ponto da empresa.',M,289);T('Gerado em '+d.gerado,210-M,289,{align:'right'});
}

// a biblioteca e as letras só são carregadas quando a tela Banco de dados abre
let pronto=null;
const b64=async u=>{const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
const preparar=()=>pronto||=(async()=>{
  const lib=new Promise((ok,erro)=>{if(self.jspdf)return ok();const s=document.createElement('script');s.src='bibliotecas/jspdf.umd.min.js';s.onload=ok;s.onerror=()=>erro(new Error('biblioteca'));document.head.append(s)});
  const[m,s,b]=await Promise.all([b64('fontes/barlow-500.ttf'),b64('fontes/barlow-600.ttf'),b64('fontes/barlow-700.ttf'),lib]);return{m,s,b}
})().catch(e=>{pronto=null;throw e});
self.relatorio={preparar,async gerar(d){
  const letras=await preparar(),doc=new self.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  for(const n in letras){doc.addFileToVFS(n+'.ttf',letras[n]);doc.addFont(n+'.ttf','Barlow',n)}
  doc.setProperties({title:'Registro de ponto '+d.periodo});desenha(doc,d);return doc.output('arraybuffer')}};
}
