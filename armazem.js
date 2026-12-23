// Banco de dados do app: fica só neste celular (IndexedDB).
// 'marcacoes' tem um registro por dia, com a data como chave; 'ajustes' guarda o cadastro da pessoa.
// ATENÇÃO em atualizações futuras: não mudar NOME nem os nomes das lojas, ou o que já foi gravado deixa de aparecer.
{
const NOME='registro-de-ponto',VERSAO_BANCO=2,LOJA='marcacoes',AJUSTES='ajustes';
let base=null;const ouvintes=new Set();
const abrir=()=>base||=new Promise((ok,erro)=>{
  const p=indexedDB.open(NOME,VERSAO_BANCO);
  p.onupgradeneeded=()=>{for(const l of[LOJA,AJUSTES])if(!p.result.objectStoreNames.contains(l))p.result.createObjectStore(l)};
  p.onsuccess=()=>{p.result.onversionchange=()=>{p.result.close();base=null};p.result.onclose=()=>{base=null};ok(p.result)};
  p.onerror=()=>{base=null;erro(p.error)}});
async function ler(){
  const b=await abrir();
  return new Promise((ok,erro)=>{
    const t=b.transaction(LOJA),l=t.objectStore(LOJA),k=l.getAllKeys(),v=l.getAll();
    t.oncomplete=()=>ok({docs:k.result.map((id,i)=>({id,data:()=>v.result[i]})),metadata:{fromCache:false}});
    t.onerror=t.onabort=()=>erro(t.error)})}
// "strict": só confirma depois que o registro está gravado no armazenamento do aparelho
async function gravar(fn){
  const b=await abrir();
  await new Promise((ok,erro)=>{const t=b.transaction([LOJA,AJUSTES],'readwrite',{durability:'strict'});fn(t.objectStore(LOJA),t);t.oncomplete=ok;t.onerror=t.onabort=()=>erro(t.error||new Error('gravação cancelada'))});
  const q=await ler();ouvintes.forEach(f=>f(q))}
self.armazem={
  doc(caminho){const id=caminho.split('/')[1];return{
    set:v=>gravar(l=>l.put(v,id)),
    update:v=>gravar((l,t)=>{const r=l.get(id);r.onsuccess=()=>r.result?l.put({...r.result,...v},id):t.abort()}),
    delete:()=>gravar(l=>l.delete(id))}},
  collection:()=>({get:ler,onSnapshot(f,erro){ouvintes.add(f);ler().then(f,erro)}}),
  async lerCadastro(){
    const b=await abrir();
    return new Promise((ok,erro)=>{const r=b.transaction(AJUSTES).objectStore(AJUSTES).get('cadastro');r.onsuccess=()=>ok(r.result||null);r.onerror=()=>erro(r.error)})},
  gravarCadastro:c=>gravar((l,t)=>t.objectStore(AJUSTES).put(c,'cadastro')),
  // restauração: ou entra tudo, ou não entra nada
  restaurar:(lista,c)=>gravar((l,t)=>{lista.forEach(([id,v])=>l.put(v,id));if(c)t.objectStore(AJUSTES).put(c,'cadastro')})};
}
