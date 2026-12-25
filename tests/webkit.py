import sys,os,threading,http.server,functools,json
import gi
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
W,H,out,at,js,wait,st=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4],sys.argv[5],int(sys.argv[6]),sys.argv[7]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')))
threading.Thread(target=sv.serve_forever,daemon=True).start()
shim="{const R=Date,off=new R('%s').getTime()-R.now();window.Date=class extends R{constructor(...a){a.length?super(...a):super(R.now()+off)}static now(){return R.now()+off}};window.ERR=[];addEventListener('error',e=>{ERR.push(e.message);console.log('ERR '+e.message+' '+e.filename+':'+e.lineno)});}"%at
if st=='sample':shim+="localStorage.setItem('glass-planner','sample');"
elif st!='none':shim+="localStorage.setItem('glass-planner','mine');localStorage.setItem('glass-planner-mine',%s);"%json.dumps(open(st).read())
m=WebKit2.UserContentManager();m.add_script(WebKit2.UserScript(shim,WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
w=Gtk.Window();w.set_default_size(W,H);w.set_decorated(False);v=WebKit2.WebView.new_with_user_content_manager(m);s=v.get_settings()
for k,x in[('enable-webgl',True),('enable-write-console-messages-to-stdout',True)]:s.set_property(k,x)
s.set_property('hardware-acceleration-policy',WebKit2.HardwareAccelerationPolicy.ALWAYS)
w.add(v);w.show_all();w.move(0,0);steps=js.split('||')
def shot(n):os.system('import -window root %s'%(out.replace('%d','%02d'%n)))
def nxt(i):
    if i>=len(steps):Gtk.main_quit();return False
    if steps[i]:v.evaluate_javascript(steps[i],-1,None,None,None,None)
    GLib.timeout_add(wait if i else wait+4500,lambda:(shot(i),nxt(i+1))[1] and False)
    return False
v.connect('load-changed',lambda _,e:e==WebKit2.LoadEvent.FINISHED and GLib.timeout_add(300,lambda:nxt(0)))
v.load_uri('http://127.0.0.1:%d/'%sv.server_port);GLib.timeout_add_seconds(170,Gtk.main_quit);Gtk.main()
