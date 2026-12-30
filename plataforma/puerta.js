"use strict";
/* Puerta de las páginas privadas. Pregunta al servidor (mi_acceso) si esta sesión tiene acceso ahora:
   nada guardado en el navegador ni escrito en la dirección alcanza para entrar. Los datos, además, los protege RLS. */
/* espera, pero nunca para siempre: Safari a veces no responde y la página quedaría trabada */
const conLimite=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error("sin respuesta")),ms))]);
async function abrePuerta(login){
  const sb=supabase.createClient(NUBE_URL,NUBE_CLAVE),fuera=(h="")=>location.replace(login+h);let saliendo=false;const marco=self!==top; // el atlas dentro del panel: del cierre se ocupa el panel
  const cierra=async h=>{saliendo=true;try{await conLimite(sb.auth.signOut({scope:"local"}),4000)}catch{}
    for(const k of Object.keys(localStorage))if(/^sb-.+-auth-token/.test(k))localStorage.removeItem(k); // aunque el servidor no conteste, acá no queda la sesión
    fuera(h)};
  const corte=()=>{document.body.hidden=false;document.body.textContent="No pude verificar tu acceso. Revisá internet y recargá la página.";document.body.style.cssText="padding:32px;font:18px/1.5 system-ui,sans-serif";throw Error("sin conexión")};
  const {data:{session},error}=await sb.auth.getSession();
  if(!session){if(error?.name==="AuthRetryableFetchError")corte();fuera();return new Promise(()=>{})}
  /* true: sigue con acceso. Si lo perdió, cierra la sesión y lleva a la pantalla que corresponde. */
  const verifica=async()=>{
    const {data,error}=await sb.rpc("mi_acceso");if(error)throw error;if(data==="ativo")return true;
    if(data==="clave"){fuera("#primeiro");return false}
    await cierra("#"+({pendente:"pendiente",vencido:"vencido",otro:"otro"}[data]||"bloqueado"));return false;
  };
  let bien;try{bien=await verifica()}catch{corte()}if(!bien)return new Promise(()=>{});
  const {data:yo,error:e2}=await sb.from("profiles").select("id,usuario,nombre,role,trato,materia").eq("id",session.user.id).single();if(e2)corte();
  sb.auth.onAuthStateChange((ev,s)=>{if(saliendo||marco)return;if(ev==="SIGNED_OUT")fuera();else if(s&&s.user.id!==yo.id)location.reload()});
  /* bloqueado, vencido o abierto en otro aparato: la página lo nota en 20 segundos; el banco lo corta al instante */
  const mira=()=>{if(!saliendo&&!marco&&!document.hidden)verifica().catch(()=>{})};setInterval(mira,20000);addEventListener("visibilitychange",mira);
  return{sb,yo,cierra};
}
/* ?v= es la versión publicada: sin eso el navegador mezcla archivos viejos y nuevos */
const VERSION=new URL(document.currentScript.src).search;
const cargaScripts=(...l)=>{for(const s of l){const e=document.createElement("script");e.src=s+VERSION;e.async=false;document.body.append(e)}};
