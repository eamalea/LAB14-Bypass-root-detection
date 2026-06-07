// anti_frida.js — Masque quelques indices Frida côté Java

Java.perform(function(){
  try { 
    const Sys = Java.use('java.lang.System');
    Sys.getenv.overload('java.lang.String').implementation = function(name){
      if (name && name.toLowerCase().includes('frida')) { 
        console.log('[+] Hide env', name); 
        return null; 
      }
      return this.getenv(name);
    }; 
  } catch(e){}
});
