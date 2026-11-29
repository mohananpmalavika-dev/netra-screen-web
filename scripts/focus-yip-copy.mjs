import {readFile,writeFile} from 'node:fs/promises';
import {COPY} from '../investor-copy.mjs';
const changes={
 0:['NETRA-SCREEN / YIP 9.0','NETRA-SCREEN / YIP 9.0'],
 4:['THE PROBLEM & PURPOSE','പ്രശ്നവും ലക്ഷ്യവും'],
 5:['A familiar phone.<br>A playful research question.','പരിചിതമായ ഫോൺ.<br>കളിയിലൂടെ ഒരു ഗവേഷണചോദ്യം.'],
 6:['Can playful targets on an everyday smartphone make supervised eye-movement observation easier to run and document? This is the question behind our YIP 9.0 prototype.','സാധാരണ ഫോണിലെ കളിയുടെ രൂപത്തിലുള്ള ലക്ഷ്യങ്ങൾ മേൽനോട്ടത്തിലുള്ള നേത്രചലന നിരീക്ഷണം എളുപ്പമാക്കുമോ? ഞങ്ങളുടെ YIP 9.0 പ്രോട്ടോടൈപ്പിന്റെ ഗവേഷണചോദ്യം ഇതാണ്.'],
 7:['The challenge','പ്രശ്നം'],
 8:['Young children may struggle to describe eye-coordination concerns or follow text-based instructions. We explore a visual, guided alternative for research observation.','കണ്ണുകളുടെ ഏകോപനത്തിലെ ബുദ്ധിമുട്ടുകൾ വിവരിക്കാനും വായിച്ചുള്ള നിർദ്ദേശങ്ങൾ പിന്തുടരാനും കുട്ടിക്ക് പ്രയാസമാകാം. ദൃശ്യലക്ഷ്യങ്ങളിലൂടെ ഗവേഷണ നിരീക്ഷണം എളുപ്പമാക്കാൻ ശ്രമിക്കുന്നു.'],
 9:['The first setting','ആദ്യ ഉപയോഗസാധ്യത'],
 10:['Supervised research with ophthalmology collaborators. User interviews and device trials will establish the practical requirements.','നേത്രഗവേഷകരുടെ സഹകരണത്തോടെയുള്ള മേൽനോട്ടത്തിലുള്ള ഗവേഷണം. അഭിമുഖങ്ങളും ഫോൺ പരീക്ഷണങ്ങളും പ്രായോഗിക ആവശ്യങ്ങൾ വ്യക്തമാക്കും.'],
 52:['OUR CONTRIBUTION & POTENTIAL IMPACT','ഞങ്ങളുടെ സംഭാവനയും സാധ്യതയുള്ള പ്രയോജനവും'],
 53:['Bring the workflow together.<br>Make the next step measurable.','പ്രവർത്തനക്രമം ഒന്നിപ്പിക്കാം.<br>അടുത്ത ലക്ഷ്യം അളക്കാം.'],
 54:['Protocol + quality checks','പാതകളും ഗുണനിലവാര പരിശോധനയും'],
 55:['Four target paths, capture-quality pauses and paired-eye trajectory reports turn landmark coordinates into a structured research workflow.','നാല് ദൃശ്യപാതകളും ചിത്രഗുണനിലവാര പരിശോധനയും ഇരുകണ്ണുകളുടെ ചലനഗ്രാഫുകളും ചേർന്ന് ക്രമബദ്ധമായ ഗവേഷണ പ്രവർത്തനക്രമം സൃഷ്ടിക്കുന്നു.'],
 56:['Designed for access','കൂടുതൽ ലഭ്യതയ്ക്കായി'],
 57:['An existing smartphone, English/Malayalam guidance and local processing. Offline web access follows the first successful download; no dedicated tracking accessory is required.','നിലവിലുള്ള സ്മാർട്ട്ഫോൺ, മലയാളം/ഇംഗ്ലീഷ് നിർദ്ദേശങ്ങൾ, ഉപകരണത്തിലെ പ്രോസസ്സിംഗ്. വെബിൽ ആദ്യ ഡൗൺലോഡിന് ശേഷം ഓഫ്‌ലൈൻ ഉപയോഗിക്കാം; പ്രത്യേക ട്രാക്കിംഗ് ഉപകരണം ആവശ്യമില്ല.'],
 58:['Evaluate the value','പ്രയോജനം വിലയിരുത്താം'],
 59:['Measure setup time, usable captures and report usefulness with intended research users. These results will guide refinement and the next study.','ഗവേഷകർക്കൊപ്പം സജ്ജീകരണ സമയം, ഉപയോഗിക്കാവുന്ന നിരീക്ഷണങ്ങൾ, റിപ്പോർട്ടിന്റെ പ്രയോജനം എന്നിവ അളക്കാം. ഫലങ്ങൾ അടുത്ത മെച്ചപ്പെടുത്തലിനെയും പഠനത്തെയും നയിക്കും.'],
 60:['Potential impact is a research goal. Clinical benefit and superiority over existing methods require separate evidence.','പ്രയോജനം ഗവേഷണലക്ഷ്യമാണ്. ക്ലിനിക്കൽ നേട്ടവും നിലവിലുള്ള രീതികളേക്കാൾ മികവും പ്രത്യേക തെളിവുകളിലൂടെ വിലയിരുത്തണം.'],
 61:['THE YIP 9.0 NEXT STEP','YIP 9.0 / അടുത്ത ഘട്ടം']
};
for(const [index,[en,ml]] of Object.entries(changes))COPY[+index]={en,ml};
await writeFile('investor-copy.mjs','// Shared bilingual YIP 9.0 overview copy; rebuild PDFs after changes.\nexport const COPY = '+JSON.stringify(COPY,null,2)+';\n');
let html=await readFile('presentation.html','utf8');
html=html.replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-pitch="(\d+)"[^>]*>)([\s\S]*?)(<\/\2>)/gi,(all,open,tag,index,body,close)=>open+COPY[+index].en+close);
html=html.replaceAll('YIP 9.0 Overview','YIP 9.0 Overview').replaceAll('YIP 9.0 overview','YIP 9.0 overview').replaceAll('YIP overview','YIP overview');
await writeFile('presentation.html',html);
for(const file of ['presentation.js','page-navigation.mjs','join.html','investor.html','about.html','demo.html','index.html','tracking.html']){
 let text=await readFile(file,'utf8');
 text=text.replaceAll('YIP 9.0 overview','YIP 9.0 overview').replaceAll('YIP overview slides','YIP overview slides').replaceAll('YIP overview','YIP overview').replaceAll('Investor pack','Project evidence').replaceAll('Investor & research partner pack','YIP 9.0 · Project evidence').replaceAll('Recorded summit demonstration.','Recorded YIP 9.0 demonstration.').replaceAll('YIP 9.0 · Team MindMesh · Team MindMesh','YIP 9.0 · Team MindMesh');
 if(file==='index.html'||file==='tracking.html'){
  const {PROJECT_COPY}=await import('../project-copy.mjs');
  text=text.replace(/(<p class="hero-desc" data-i18n="heroDesc">)[\s\S]*?(<\/p>)/,(_,a,b)=>a+PROJECT_COPY.en.heroDesc+b);
 }
 await writeFile(file,text);
}
console.log('Updated the bilingual YIP overview, fallback HTML and navigation.');
