/* KB's JAMB Services - shared question bank engine */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rnd(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const fx=n=>+(+n).toFixed(3);
function mk(stem,c,w,ex){
  c=String(c);const set=[c];w.forEach(x=>{x=String(x);if(!set.includes(x))set.push(x)});
  const n=parseFloat(c),suf=c.replace(/^-?[\d.]+/,'');let i=1;
  while(set.length<4){const x=isNaN(n)?c+"*".repeat(i):fx(n+i*(i%2?1:-1)*2)+suf;if(!set.includes(String(x)))set.push(String(x));i++}
  const o=shuffle(set.slice(0,4));return{stem,options:o,answer:o.indexOf(c),explanation:ex};
}
const GEN={
mathematics:[
()=>{const a=rnd(2,9),x=rnd(-6,12),b=rnd(1,15),c=a*x+b;return mk(`Solve for x: ${a}x + ${b} = ${c}`,x,[x+1,x-1,-x],`${a}x = ${c} − ${b} = ${c-b}, so x = ${x}.`)},
()=>{const p=pick([5,10,15,20,25,30,40,60,75]),n=rnd(2,40)*20,r=p*n/100;return mk(`What is ${p}% of ${n}?`,r,[r+n/20,r-n/20,p*n/10],`${p}/100 × ${n} = ${r}.`)},
()=>{const P=rnd(2,100)*500,R=rnd(2,15),T=rnd(1,6),I=P*R*T/100;return mk(`Find the simple interest on ₦${P} at ${R}% per annum for ${T} year(s).`,'₦'+I,['₦'+I*2,'₦'+(I+P),'₦'+P*R*T/10],`SI = PRT/100 = ${P}×${R}×${T}/100 = ₦${I}.`)},
()=>{const a=pick([2,3,5]),m=rnd(3,8),n=rnd(2,7),k=rnd(1,4);return mk(`Simplify ${a}^${m} × ${a}^${n} ÷ ${a}^${k}`,`${a}^${m+n-k}`,[`${a}^${m+n+k}`,`${a}^${m*n-k}`,`${a}^${Math.abs(m-n)+k}`],`Add powers when multiplying, subtract when dividing: ${m}+${n}−${k} = ${m+n-k}.`)},
()=>{let p,q;do{p=rnd(-7,7);q=rnd(-7,7)}while(p===q||p+q===0||!p||!q);const b=-(p+q),c=p*q,f=(x,y)=>`${Math.min(x,y)} and ${Math.max(x,y)}`;return mk(`Find the roots of x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)} = 0`,f(p,q),[f(-p,-q),f(p,-q),f(-p,q)],`Factorise: (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}) = 0, so x = ${p} or ${q}.`)},
()=>{const m=pick([-5,-4,-3,-2,-1,1,2,3,4,5,6]),dx=rnd(1,5),x1=rnd(-4,4),y1=rnd(-6,6);return mk(`Find the gradient of the line joining (${x1}, ${y1}) and (${x1+dx}, ${y1+m*dx}).`,m,[-m,m+1,m-1],`m = (y₂−y₁)/(x₂−x₁) = ${m*dx}/${dx} = ${m}.`)},
()=>{const mu=rnd(8,30),a=[0,0,0,0].map(()=>rnd(mu-6,mu+6)),e=5*mu-a.reduce((s,x)=>s+x,0);return mk(`Find the mean of ${[...a,e].join(', ')}.`,mu,[mu+1,mu-1,mu+2],`Sum = ${5*mu}; mean = ${5*mu}/5 = ${mu}.`)},
()=>{const r=7*rnd(1,6),A=22*r*(r/7);return mk(`Using π = 22/7, find the area of a circle of radius ${r} cm.`,A+' cm²',[44*r/7+' cm²',A/2+' cm²',A+22+' cm²'],`A = πr² = (22/7) × ${r}² = ${A} cm².`)}
],
physics:[
()=>{const u=rnd(0,20),a=rnd(1,9),t=rnd(2,12),v=u+a*t;return mk(`A body moving at ${u} m/s accelerates uniformly at ${a} m/s² for ${t} s. Its final velocity is`,v+' m/s',[v+a+' m/s',v-t+' m/s',v+u+t+' m/s'],`v = u + at = ${u} + ${a}×${t} = ${v} m/s.`)},
()=>{const I=rnd(1,9),R=rnd(2,25),V=I*R;return mk(`A current of ${I} A flows through a ${R} Ω resistor. The potential difference across it is`,V+' V',[I+R+' V',V+R+' V',V-I+' V'],`V = IR = ${I} × ${R} = ${V} V.`)},
()=>{const m=2*rnd(1,10),v=rnd(2,15),K=m*v*v/2;return mk(`The kinetic energy of a ${m} kg body moving at ${v} m/s is`,K+' J',[m*v*v+' J',m*v+' J',K+m+' J'],`KE = ½mv² = ½ × ${m} × ${v}² = ${K} J.`)},
()=>{const V=rnd(2,20),d=rnd(1,12),m=d*V;return mk(`A body of mass ${m} g occupies ${V} cm³. Its density is`,d+' g/cm³',[d+1+' g/cm³',d*2+' g/cm³',V+' g/cm³'],`Density = mass/volume = ${m}/${V} = ${d} g/cm³.`)},
()=>{const A=rnd(2,10),P=rnd(5,60),F=P*A;return mk(`A force of ${F} N acts on an area of ${A} m². The pressure is`,P+' Pa',[F*A+' Pa',P+A+' Pa',F-A+' Pa'],`P = F/A = ${F}/${A} = ${P} Pa.`)},
()=>{const t=rnd(2,10),F=t*rnd(1,5),d=rnd(2,15),P=F*d/t;return mk(`A force of ${F} N moves a body through ${d} m in ${t} s. The power developed is`,P+' W',[F*d+' W',F*d*t+' W',F+d+' W'],`Power = work/time = (${F}×${d})/${t} = ${P} W.`)}
],
chemistry:[
()=>{const [f,M]=pick([['NaCl',58.5],['H₂O',18],['CO₂',44],['CaCO₃',100],['NaOH',40],['H₂SO₄',98],['KOH',56],['HCl',36.5],['NH₃',17],['CH₄',16],['MgO',40],['Na₂CO₃',106],['CuSO₄',160]]),k=rnd(1,20)/2;return mk(`How many moles are present in ${fx(k*M)} g of ${f}? (Molar mass = ${M} g/mol)`,k+' mol',[k*2+' mol',fx(k/2)+' mol',k+1+' mol'],`n = mass/molar mass = ${fx(k*M)}/${M} = ${k} mol.`)},
()=>{const c=pick([0.05,0.1,0.2,0.25,0.4,0.5,0.8,1,1.5,2,2.5,3]),V=pick([0.1,0.25,0.5,0.75,1,1.5,2,2.5,4,5]),n=fx(c*V);return mk(`${n} mol of a solute is dissolved to make ${V} dm³ of solution. The concentration is`,c+' mol/dm³',[fx(n*V)+' mol/dm³',fx(c*2)+' mol/dm³',fx(c+0.5)+' mol/dm³'],`C = n/V = ${n}/${V} = ${c} mol/dm³.`)},
()=>{const C=rnd(1,10)*2,V=pick([10,20,25,50,100]),f=pick([2,4,5,10]);return mk(`${V} cm³ of ${C} mol/dm³ acid is diluted to ${V*f} cm³. The new concentration is`,fx(C/f)+' mol/dm³',[C*f+' mol/dm³',fx(C/2)+' mol/dm³',C+f+' mol/dm³'],`C₁V₁ = C₂V₂ → C₂ = ${C}×${V}/${V*f} = ${fx(C/f)} mol/dm³.`)}
]};

/* ---- built-in question bank: fact tables -> unique questions ---- */
const T=(subject,fwd,rev,rows,opt={})=>({subject,fwd,rev,rows:rows.trim().split('\n').map(r=>r.split('|').map(x=>x.trim())),...opt});
function near(a,pool,n=3){
  const num=!isNaN(a)&&a!=='';
  const sc=[...new Set(pool)].filter(x=>x!==a).map(x=>({x,d:((!isNaN(x)&&x!=='')!==num?1e4:0)+(num?Math.abs(+x-+a):Math.abs(x.length-a.length)*1.2)+Math.random()*(num?4:7)})).sort((p,q)=>p.d-q.d);
  return shuffle(sc.slice(0,7).map(o=>o.x)).slice(0,n);
}
function buildTable(t){
  const rows=[],used=new Set();
  for(const r of t.rows){if(r.length<2||!r[0]||!r[1])continue;if(t.lex&&(used.has(r[0])||used.has(r[1])))continue;used.add(r[0]);used.add(r[1]);rows.push(r)}
  const cnt=(i,v)=>rows.filter(r=>r[i]===v).length,out=[];
  rows.forEach(([a,b])=>{
    if(t.fwd&&cnt(0,a)===1)out.push({subject:t.subject,...mk(t.fwd.split('{t}').join(a),b,near(b,rows.filter(r=>r[1]!==b).map(r=>r[1])),t.ex?t.ex(a,b):`${a}: ${b}.`)});
    if(t.rev&&cnt(1,b)===1)out.push({subject:t.subject,...mk(t.rev.split('{a}').join(b),a,near(a,rows.filter(r=>r[1]!==b).map(r=>r[0])),t.ex?t.ex(a,b):`${a}: ${b}.`)});
  });
  return out;
}
const DEFQ=['Which of the following best describes "{t}"?','Which term is defined as: "{a}"?'];
const TABLES=[
/* ENGLISH */
T('english','Choose the word closest in meaning to "{t}"','Choose the word closest in meaning to "{a}"',`
abandon|desert
abundant|plentiful
accurate|correct
adequate|sufficient
ancient|old
assist|help
brave|courageous
brief|short
calm|serene
careful|cautious
cease|stop
clever|intelligent
conceal|hide
consume|eat
courteous|polite
decrease|reduce
delay|postpone
difficult|hard
diligent|hardworking
enormous|huge
essential|necessary
evident|obvious
fatigue|exhaustion
fortunate|lucky
generous|liberal
genuine|authentic
harmful|injurious
hesitate|pause
inform|notify
jovial|cheerful
keen|eager
lament|mourn
mend|repair
modest|humble
novice|beginner
obstinate|stubborn
permit|allow
precise|exact
prohibit|forbid
rapid|swift
reluctant|unwilling
scarce|rare
tranquil|peaceful
vacant|empty
wealthy|rich
weary|tired
zealous|enthusiastic
frugal|thrifty
candid|frank
fragile|delicate
hostile|unfriendly
vital|crucial
unite|combine
vague|unclear
trivial|petty
tremble|shake
ponder|reflect
pledge|promise
wander|roam
gaze|stare
`,{lex:true}),
T('english','Choose the word opposite in meaning to "{t}"','Choose the word opposite in meaning to "{a}"',`
artificial|natural
bold|timid
bright|dull
cheap|expensive
combine|separate
courage|cowardice
defeat|victory
depart|arrive
diligent|lazy
expand|contract
failure|success
fragile|sturdy
generous|stingy
humble|proud
increase|decrease
innocent|guilty
joy|sorrow
knowledge|ignorance
loose|tight
major|minor
noisy|quiet
optimist|pessimist
permanent|temporary
polite|rude
rapid|slow
rich|poor
scarce|abundant
shallow|deep
strong|weak
transparent|opaque
wise|foolish
accept|reject
admire|despise
ascend|descend
awake|asleep
build|demolish
clean|dirty
early|late
explicit|implicit
friend|enemy
honest|deceitful
victor|loser
praise|criticise
remember|forget
sweet|bitter
sharp|blunt
wide|narrow
modern|ancient
`,{lex:true}),
T('english','Choose the correct plural of "{t}"',null,`
child|children
criterion|criteria
phenomenon|phenomena
datum|data
analysis|analyses
crisis|crises
thesis|theses
bacterium|bacteria
medium|media
formula|formulae
radius|radii
cactus|cacti
nucleus|nuclei
stimulus|stimuli
hypothesis|hypotheses
knife|knives
leaf|leaves
wife|wives
tooth|teeth
mouse|mice
goose|geese
ox|oxen
potato|potatoes
hero|heroes
man|men
woman|women
foot|feet
louse|lice
`),
T('english','Choose the correct past participle of "{t}"',null,`
go|gone
see|seen
write|written
speak|spoken
break|broken
choose|chosen
begin|begun
drink|drunk
swim|swum
ring|rung
sing|sung
fly|flown
know|known
grow|grown
throw|thrown
take|taken
give|given
eat|eaten
fall|fallen
drive|driven
ride|ridden
rise|risen
steal|stolen
wear|worn
tear|torn
hide|hidden
forget|forgotten
bite|bitten
shake|shaken
`),
/* COMMERCE */
T('commerce',...DEFQ,`
Trade|The buying and selling of goods and services
Commerce|All activities that facilitate the exchange of goods and services
Retailer|A trader who sells goods in small quantities to final consumers
Wholesaler|A trader who buys in bulk from producers and sells to retailers
Middleman|An intermediary between producer and consumer
Barter|Direct exchange of goods for goods without money
Entrepot trade|Importing goods for re-export
Balance of trade|The difference between the value of visible exports and imports
Balance of payments|A record of all economic transactions between a country and the rest of the world
Tariff|A tax imposed on imported goods
Quota|A limit on the quantity of a good that may be imported
Insurance|A contract in which the insurer agrees to compensate the insured for a specified loss
Premium|The periodic payment made by the insured to the insurer
Indemnity|Restoring the insured to the same financial position as before the loss
Utmost good faith|The principle that both parties to an insurance contract must disclose all material facts
Insurable interest|The financial interest a person has in the subject matter of insurance
Subrogation|The right of the insurer to take over the rights of the insured after paying a claim
Bill of lading|A document issued by a shipping company acknowledging receipt of goods for shipment
Invoice|A document sent by the seller to the buyer showing details and prices of goods sold
Debit note|A document sent to a buyer to correct an undercharge on an invoice
Credit note|A document sent to a buyer to correct an overcharge or acknowledge returned goods
Cheque|A written order to a bank to pay a stated sum from the drawer's account
Warehouse|A building used for storing goods
Advertising|A paid form of communication used to promote goods and services
Sole proprietorship|A business owned and managed by one person
Partnership|A business owned by two or more persons who share profits
Limited liability company|A business whose owners' liability is limited to their capital contribution
Share|A unit of ownership in a company
Dividend|The part of company profit paid to shareholders
Debenture|A loan to a company that earns fixed interest
Cooperative society|A voluntary association of persons formed to promote members' economic interests
Stock exchange|A market where shares and securities are bought and sold
Central bank|The bank that regulates the money supply and acts as banker to the government and other banks
Commercial bank|A bank that accepts deposits and grants loans to the public
Overdraft|A facility allowing a customer to withdraw more than the balance in the current account
Hire purchase|A system of buying goods by instalments with ownership passing after the final payment
Consumer protection|Measures that safeguard buyers from unfair trade practices
Containerisation|Packing goods in standard-size containers for transport
Chain of distribution|The route by which goods pass from producer to consumer
Franchise|The right to use a company's brand and business system
Mail order|Selling goods through post or the internet based on catalogues
Supermarket|A large self-service retail store selling many types of goods
Bank draft|A cheque issued by a bank on its own funds
Standing order|An instruction to a bank to pay a fixed amount at regular intervals
`),
/* ECONOMICS */
T('economics',...DEFQ,`
Scarcity|The limited supply of resources relative to unlimited wants
Opportunity cost|The next best alternative forgone when a choice is made
Demand|The quantity of a good consumers are willing and able to buy at a given price
Supply|The quantity of a good producers are willing and able to offer at a given price
Equilibrium price|The price at which quantity demanded equals quantity supplied
Elasticity of demand|The responsiveness of quantity demanded to a change in price
Inflation|A persistent rise in the general price level
Deflation|A persistent fall in the general price level
GDP|The total value of goods and services produced within a country in a year
GNP|GDP plus net income from abroad
Division of labour|The breaking of production into specialised tasks
Monopoly|A market with a single seller
Oligopoly|A market dominated by a few sellers
Perfect competition|A market with many buyers and sellers of identical products
Fiscal policy|Government use of taxation and spending to influence the economy
Monetary policy|Central bank control of money supply and interest rates
Progressive tax|A tax whose rate rises as income rises
Regressive tax|A tax that takes a larger share of income from low-income earners
Direct tax|A tax paid directly by the person on whom it is imposed
Indirect tax|A tax whose burden can be shifted to another person, such as VAT
Budget deficit|A situation where government expenditure exceeds revenue
Public debt|The total amount a government owes
Wages|Payment for labour
Rent|Payment for the use of land
Interest|Payment for the use of capital
Profit|Reward for entrepreneurship
Factors of production|Land, labour, capital and entrepreneurship
Utility|The satisfaction derived from consuming a good or service
Law of diminishing returns|Adding more of a variable factor to a fixed factor eventually yields smaller additional output
Normal good|A good whose demand rises as consumer income rises
Inferior good|A good whose demand falls as consumer income rises
Complementary goods|Goods that are consumed together
Substitute goods|Goods that can be used in place of one another
Economies of scale|The fall in average cost as output increases
Fixed cost|A cost that does not vary with output
Variable cost|A cost that changes with the level of output
Exchange rate|The price of one currency in terms of another
Devaluation|A deliberate lowering of a currency's value against others
Unemployment|A situation where people able and willing to work cannot find jobs
Mixed economy|An economic system combining private and government ownership
Command economy|An economy in which the state makes the major production decisions
Production possibility curve|A curve showing the maximum combinations of two goods an economy can produce
Mobility of labour|The ease with which workers move between jobs or places
OPEC|An organisation of petroleum exporting countries
`),
/* GOVERNMENT */
T('government',...DEFQ,`
Constitution|The fundamental law that defines how a country is governed
Democracy|Government by the people through elected representatives
Sovereignty|The supreme power of a state to make and enforce laws
Federalism|A system where power is shared between central and regional governments
Unitary system|A system where all power is concentrated in the central government
Separation of powers|The division of government into executive, legislature and judiciary
Rule of law|The principle that everyone is subject to the law
Franchise|The right to vote
Bicameral legislature|A legislature with two chambers
Unicameral legislature|A legislature with one chamber
Judicial review|The power of courts to declare laws unconstitutional
By-election|An election held to fill a vacant seat
Referendum|A direct vote by the electorate on a specific issue
Plebiscite|A vote by the people to decide a territorial or political question
Manifesto|A published statement of a party's policies and programmes
Pressure group|An organised group that seeks to influence government policy without seeking power
Political party|An organisation that seeks to win political power through elections
Citizenship|Full membership of a state with its rights and duties
Totalitarianism|A system where the state has total control over public and private life
Indirect rule|The British colonial system of governing through traditional rulers
Ombudsman|An official who investigates citizens' complaints against public administration
Civil service|The body of permanent, non-political government employees
Delegated legislation|Laws made by bodies or persons under powers given by the legislature
Impeachment|The process of removing a public officer for misconduct
Veto|The power to reject a bill
Cabinet|A body of senior ministers that advises the head of government
Pan-Africanism|A movement promoting unity and solidarity among African peoples
Non-alignment|A policy of not joining major power blocs
Diplomacy|The conduct of relations between states
Nationalism|Devotion to the interests and independence of one's nation
Apartheid|The system of racial segregation formerly practised in South Africa
Colonialism|The control of one country by another for economic and political gain
Oligarchy|Rule by a small group of people
Monarchy|Government headed by a king or queen
Anarchy|A state of lawlessness without government
Local government|The tier of government closest to the people
Electoral commission|The body that organises and supervises elections
Constituency|An area represented by an elected member
Legitimacy|The acceptance of a government's right to rule
`),
/* HISTORY */
T('history','In which year did the following happen: {t}?','Which of the following events happened in {a}?',`
Nigeria gained independence|1960
Nigeria became a republic|1963
The Nigerian Civil War began|1967
The Nigerian Civil War ended|1970
The Amalgamation of Northern and Southern Nigeria|1914
The Organisation of African Unity was founded|1963
ECOWAS was founded|1975
Abuja became Nigeria's capital|1991
The Berlin Conference began|1884
Britain abolished the slave trade|1807
Mungo Park began his first expedition to the Niger|1795
The Richards Constitution came into force|1946
The Macpherson Constitution came into force|1951
The Lyttelton Constitution came into force|1954
The Clifford Constitution came into force|1922
Ghana became independent|1957
The Sharpeville massacre occurred|1960
The Sokoto jihad began|1804
Mansa Musa made his pilgrimage to Mecca|1324
The Battle of Tondibi ended the Songhai Empire's power|1591
Lagos was annexed by Britain|1861
The Aba Women's Riot took place|1929
The first military coup took place in Nigeria|1966
The Second Republic began in Nigeria|1979
The Fourth Republic began in Nigeria|1999
World War I began|1914
World War II began|1939
World War II ended|1945
The African Union replaced the OAU|2002
The Suez Crisis occurred|1956
Zimbabwe became independent|1980
Algeria became independent|1962
South Africa held its first democratic elections|1994
Namibia became independent|1990
Kenya became independent|1963
`),
/* GEOGRAPHY */
T('geography','What is the capital of {t} State, Nigeria?','{a} is the capital of which Nigerian state?',`
Abia|Umuahia
Adamawa|Yola
Akwa Ibom|Uyo
Anambra|Awka
Bauchi|Bauchi
Bayelsa|Yenagoa
Benue|Makurdi
Borno|Maiduguri
Cross River|Calabar
Delta|Asaba
Ebonyi|Abakaliki
Edo|Benin City
Ekiti|Ado-Ekiti
Enugu|Enugu
Gombe|Gombe
Imo|Owerri
Jigawa|Dutse
Kaduna|Kaduna
Kano|Kano
Katsina|Katsina
Kebbi|Birnin Kebbi
Kogi|Lokoja
Kwara|Ilorin
Lagos|Ikeja
Nasarawa|Lafia
Niger|Minna
Ogun|Abeokuta
Ondo|Akure
Osun|Osogbo
Oyo|Ibadan
Plateau|Jos
Rivers|Port Harcourt
Sokoto|Sokoto
Taraba|Jalingo
Yobe|Damaturu
Zamfara|Gusau
`,{ex:(a,b)=>`The capital of ${a} State is ${b}.`}),
T('geography','What is the capital of {t}?','{a} is the capital of which country?',`
Ghana|Accra
Kenya|Nairobi
Egypt|Cairo
Ethiopia|Addis Ababa
Senegal|Dakar
Cameroon|Yaounde
Tanzania|Dodoma
Algeria|Algiers
Morocco|Rabat
Libya|Tripoli
Sudan|Khartoum
Uganda|Kampala
Zambia|Lusaka
Zimbabwe|Harare
Angola|Luanda
Mali|Bamako
Chad|N'Djamena
Togo|Lome
Benin Republic|Porto-Novo
Liberia|Monrovia
Sierra Leone|Freetown
Gambia|Banjul
Rwanda|Kigali
Namibia|Windhoek
Botswana|Gaborone
Mozambique|Maputo
Madagascar|Antananarivo
Tunisia|Tunis
`,{ex:(a,b)=>`The capital of ${a} is ${b}.`}),
T('geography',...DEFQ,`
Weathering|The breaking down of rocks in place by weather and organisms
Erosion|The wearing away and transport of rock and soil by wind, water or ice
Igneous rock|Rock formed from cooled magma or lava
Sedimentary rock|Rock formed from compacted layers of deposited materials
Metamorphic rock|Rock changed by heat and pressure
Latitude|Angular distance north or south of the Equator
Longitude|Angular distance east or west of the Prime Meridian
Equator|The line of 0 degrees latitude
Prime Meridian|The line of 0 degrees longitude passing through Greenwich
Tropic of Cancer|The line of latitude 23.5 degrees north
Tropic of Capricorn|The line of latitude 23.5 degrees south
Delta|A landform at a river mouth formed by deposited sediment
Estuary|The tidal mouth of a river where fresh and sea water mix
Tributary|A smaller river that flows into a larger one
Watershed|The high ground separating adjacent river basins
Meander|A bend in a river's course
Population density|The average number of people per unit area
Census|An official count of a population
Migration|The movement of people from one place to another
Urbanisation|The growth in the proportion of people living in towns and cities
Savanna|A tropical grassland with scattered trees
Rainforest|A dense evergreen forest found in hot, wet regions
Harmattan|A dry, dusty north-easterly wind from the Sahara
Relief rainfall|Rain caused by moist air rising over highland
Convectional rainfall|Rain caused by strong heating and rising of moist air
Scale|The ratio between map distance and ground distance
Contour|A line on a map joining places of equal height
Plateau|A raised flat-topped area of land
Leaching|The washing of soluble minerals downward out of the soil
`),
/* BIOLOGY */
T('biology',...DEFQ,`
Photosynthesis|The process by which green plants make food using light, water and carbon dioxide
Respiration|The release of energy from food in living cells
Osmosis|Movement of water across a semi-permeable membrane from dilute to concentrated solution
Diffusion|Movement of particles from a region of higher to lower concentration
Active transport|Movement of substances against a concentration gradient using energy
Enzyme|A biological catalyst
Transpiration|Loss of water vapour from plant leaves
Germination|The growth of a seed into a seedling
Pollination|Transfer of pollen from anther to stigma
Fertilisation|Fusion of male and female gametes
Mitosis|Cell division producing two identical daughter cells
Meiosis|Cell division that halves the chromosome number
Chlorophyll|The green pigment that absorbs light for photosynthesis
Mitochondrion|The cell organelle where aerobic respiration occurs
Ribosome|The cell organelle where protein synthesis occurs
Nucleus|The organelle containing the cell's genetic material
Chloroplast|The organelle in which photosynthesis occurs
Gene|A unit of heredity carried on a chromosome
Allele|An alternative form of a gene
Genotype|The genetic make-up of an organism
Phenotype|The observable characteristics of an organism
Homeostasis|The maintenance of a constant internal environment
Habitat|The place where an organism lives
Ecosystem|A community of living things interacting with their environment
Food chain|A sequence showing the transfer of energy from one organism to another
Producer|An organism that makes its own food
Herbivore|An animal that feeds on plants only
Carnivore|An animal that feeds on other animals only
Omnivore|An animal that feeds on both plants and animals
Symbiosis|A close relationship between two different organisms
Parasitism|A relationship in which one organism benefits at the expense of its host
Saprophyte|An organism that feeds on dead organic matter
Excretion|The removal of metabolic waste products from the body
Peristalsis|Wave-like muscular contractions that move food along the gut
Vaccine|A preparation that stimulates immunity to a disease
Antibody|A protein produced to destroy a specific antigen
Hormone|A chemical messenger secreted by an endocrine gland
Reflex action|A rapid, automatic response to a stimulus
Evolution|Gradual change in species over successive generations
Adaptation|A feature that helps an organism survive in its environment
Taxonomy|The science of classifying organisms
Tropism|A growth response of a plant to a stimulus
Haemoglobin|The red pigment in blood that carries oxygen
Plasma|The liquid part of blood
`),
T('biology','The main function of the {t} is','Which organ is mainly responsible for {a}?',`
Liver|production of bile
Kidney|filtration of blood to form urine
Heart|pumping blood round the body
Lungs|gaseous exchange
Pancreas|secretion of insulin
Stomach|digestion of protein by pepsin
Small intestine|absorption of digested food
Large intestine|absorption of water from undigested food
Pituitary gland|secretion of growth hormone
Thyroid gland|secretion of thyroxine
Bone marrow|production of blood cells
`),
/* CHEMISTRY */
T('chemistry','What is the chemical symbol for {t}?','Which element has the chemical symbol {a}?',`
Hydrogen|H
Helium|He
Lithium|Li
Carbon|C
Nitrogen|N
Oxygen|O
Fluorine|F
Neon|Ne
Sodium|Na
Magnesium|Mg
Aluminium|Al
Silicon|Si
Phosphorus|P
Sulphur|S
Chlorine|Cl
Argon|Ar
Potassium|K
Calcium|Ca
Iron|Fe
Copper|Cu
Zinc|Zn
Silver|Ag
Gold|Au
Mercury|Hg
Lead|Pb
Tin|Sn
Nickel|Ni
Manganese|Mn
Barium|Ba
Boron|B
`),
T('chemistry','What is the atomic number of {t}?','Which element has atomic number {a}?',`
Hydrogen|1
Helium|2
Lithium|3
Beryllium|4
Boron|5
Carbon|6
Nitrogen|7
Oxygen|8
Fluorine|9
Neon|10
Sodium|11
Magnesium|12
Aluminium|13
Silicon|14
Phosphorus|15
Sulphur|16
Chlorine|17
Argon|18
Potassium|19
Calcium|20
`),
T('chemistry',...DEFQ,`
Acid|A substance that produces hydrogen ions in water
Base|A substance that neutralises acids to form salt and water
Alkali|A base that is soluble in water
Salt|A compound formed when the hydrogen of an acid is replaced by a metal
Neutralisation|The reaction between an acid and a base to form salt and water
Isotopes|Atoms of the same element with different mass numbers
Oxidation|The loss of electrons
Reduction|The gain of electrons
Catalyst|A substance that speeds up a reaction without being used up
Electrolysis|The decomposition of a compound by passing electric current through it
Covalent bond|A bond formed by sharing of electrons
Ionic bond|A bond formed by transfer of electrons
Metallic bond|The attraction between metal cations and a sea of delocalised electrons
Allotropy|The existence of an element in two or more physical forms
Distillation|Separation of a liquid from a mixture by boiling and condensing
Filtration|Separation of an insoluble solid from a liquid
Chromatography|Separation of substances based on their different rates of movement through a medium
Alloy|A mixture of a metal with other elements
Exothermic reaction|A reaction that gives out heat
Endothermic reaction|A reaction that absorbs heat
Mole|The amount of substance containing 6.02 x 10^23 particles
Hydrocarbon|A compound containing only carbon and hydrogen
Alkane|A saturated hydrocarbon with only single bonds
Alkene|An unsaturated hydrocarbon containing a carbon-carbon double bond
Polymerisation|The joining of many small molecules to form a large molecule
Fermentation|The conversion of sugar to ethanol and carbon dioxide by yeast
Saponification|The reaction of fats or oils with an alkali to form soap
Cracking|The breaking down of large hydrocarbon molecules into smaller ones
Efflorescence|The loss of water of crystallisation on exposure to air
Deliquescence|The absorption of moisture from air to form a solution
Rusting|The corrosion of iron in the presence of air and water
Noble gases|Elements in Group 18 with full outer shells
pH|A scale measuring acidity or alkalinity of a solution
`),
/* PHYSICS */
T('physics',...DEFQ,`
Velocity|Rate of change of displacement
Acceleration|Rate of change of velocity
Speed|Distance travelled per unit time
Force|That which changes or tends to change the state of rest or motion of a body
Momentum|The product of mass and velocity
Inertia|The reluctance of a body to change its state of rest or motion
Work|The product of force and distance moved in the direction of the force
Power|The rate of doing work
Energy|The capacity to do work
Pressure|Force acting per unit area
Density|Mass per unit volume
Weight|The force of gravity on a body
Moment of a force|The product of the force and its perpendicular distance from the pivot
Refraction|The bending of light as it passes from one medium to another
Reflection|The bouncing of light off a surface
Diffraction|The spreading of waves round obstacles or through gaps
Frequency|The number of complete oscillations per second
Wavelength|The distance between successive crests of a wave
Amplitude|The maximum displacement from the rest position
Resistance|The opposition to the flow of electric current
Potential difference|The work done per unit charge between two points
Current|The rate of flow of electric charge
Capacitor|A device that stores electric charge
Transformer|A device that changes the voltage of an alternating current
Radioactivity|The spontaneous disintegration of unstable nuclei
Half-life|The time taken for half of a radioactive sample to decay
Conduction|Transfer of heat through a solid without movement of the material
Convection|Transfer of heat by movement of fluid
Radiation|Transfer of heat by electromagnetic waves without a medium
Specific heat capacity|The heat required to raise the temperature of 1 kg of a substance by 1 K
Latent heat|The heat absorbed or released during a change of state at constant temperature
Echo|The reflection of sound from a surface
`),
/* ACCOUNTING */
T('accounting',...DEFQ,`
Asset|A resource owned by a business that has value
Liability|An amount a business owes to others
Capital|The owner's investment in the business
Revenue|Income earned from the sale of goods or services
Expense|A cost incurred in running the business
Debit|The left-hand side of a ledger account
Credit|The right-hand side of a ledger account
Trial balance|A list of ledger balances used to check arithmetical accuracy
Depreciation|The reduction in the value of a fixed asset over time
Gross profit|Sales less cost of goods sold
Net profit|Gross profit less expenses
Working capital|Current assets less current liabilities
Current asset|An asset expected to be converted to cash within a year
Fixed asset|An asset kept for long-term use in the business
Accrual|An expense incurred but not yet paid
Prepayment|An expense paid in advance
Bad debt|An amount owed by a customer that cannot be collected
Provision for doubtful debts|An estimate of debts that may not be recovered
Drawings|Cash or goods taken from the business by the owner for personal use
Bank reconciliation statement|A statement that explains differences between the cash book and bank statement
Petty cash|A small amount of cash kept for minor expenses
Imprest system|A petty cash system where the float is restored to a fixed amount periodically
Goodwill|The value of a business above its net assets
Balance sheet|A statement of assets, liabilities and capital at a given date
Income statement|A statement showing revenue, expenses and profit for a period
Double entry|The principle that every transaction affects two accounts
Journal|The book of original entry for non-routine transactions
Sales day book|A book of original entry for credit sales
Purchases day book|A book of original entry for credit purchases
Control account|A summary account used to check a ledger of many individual accounts
Straight-line method|Depreciation charged as an equal amount each year
Reducing balance method|Depreciation charged as a fixed percentage of the net book value
Capital expenditure|Spending on acquiring or improving fixed assets
Revenue expenditure|Spending on the day-to-day running of the business
Dishonoured cheque|A cheque that the bank refuses to pay
Contra entry|An entry made on both the debit and credit side of the cash book
`),
/* CRK */
T('crk','{t}',null,`
Who was the first man created by God, according to Genesis?|Adam
Who built the ark?|Noah
Who was the father of Isaac?|Abraham
Whom did Abraham take to Mount Moriah to sacrifice?|Isaac
Who was sold into Egypt by his brothers?|Joseph
Who led the Israelites out of Egypt?|Moses
Who succeeded Moses as leader of the Israelites?|Joshua
Who was the last judge of Israel?|Samuel
Who was the first king of Israel?|Saul
Who killed Goliath?|David
Who built the first temple in Jerusalem?|Solomon
Which prophet challenged the prophets of Baal on Mount Carmel?|Elijah
Who was Elijah's successor?|Elisha
Who was thrown into the lions' den?|Daniel
Who was swallowed by a great fish?|Jonah
Who baptised Jesus?|John the Baptist
Who betrayed Jesus?|Judas Iscariot
Who denied Jesus three times?|Peter
Which disciple doubted the resurrection until he saw Jesus' wounds?|Thomas
Who was the Roman governor that sentenced Jesus to death?|Pontius Pilate
Who was Saul renamed as after his conversion?|Paul
Who was the first Christian martyr?|Stephen
Who wrote the Acts of the Apostles?|Luke
Who was raised from the dead by Jesus after four days in the tomb?|Lazarus
Who was the mother of Jesus?|Mary
Who interpreted Pharaoh's dreams in Egypt?|Joseph
Who was the wife of Abraham?|Sarah
Who anointed David as king of Israel?|Samuel
Which woman became a judge and prophetess in Israel?|Deborah
Which strong man was betrayed by Delilah?|Samson
Who was Ruth's mother-in-law?|Naomi
Who rebuilt the walls of Jerusalem?|Nehemiah
Who was the king that married Esther?|Ahasuerus
Which boy served in the temple under Eli the priest?|Samuel
Who was the twin brother of Esau?|Jacob
Who was Moses' brother who served as high priest?|Aaron
Who was the father of John the Baptist?|Zechariah
Which tax collector became a disciple of Jesus?|Matthew
`),
T('crk','{t}',null,`
In which town was Jesus born?|Bethlehem
On which mountain did Moses receive the Ten Commandments?|Mount Sinai
On the road to which city did Saul meet the risen Jesus?|Damascus
On which day did the Holy Spirit descend on the apostles?|Pentecost
In which village did Jesus turn water into wine?|Cana
How many disciples did Jesus choose?|Twelve
Which is the first of the fruits of the Spirit listed in Galatians 5?|Love
In which garden did Jesus pray before his arrest?|Gethsemane
Which river was Jesus baptised in?|River Jordan
`),
/* IRK */
T('irk','{t}',null,`
Which angel brought revelation to Prophet Muhammad (SAW)?|Jibril
In which city was Prophet Muhammad (SAW) born?|Makkah
In which cave did the first revelation come to the Prophet?|Hira
How many pillars of Islam are there?|Five
What is the first pillar of Islam?|Shahadah
How many daily obligatory prayers do Muslims observe?|Five
In which month do Muslims observe compulsory fasting?|Ramadan
What is the Islamic pilgrimage to Makkah called?|Hajj
What is compulsory alms-giving in Islam called?|Zakat
What is the Prophet's migration from Makkah to Madinah called?|Hijrah
Which is the first chapter of the Qur'an?|Al-Fatihah
Which is the longest chapter of the Qur'an?|Al-Baqarah
Who was the first Caliph of Islam?|Abu Bakr
Who was the second Caliph of Islam?|Umar ibn al-Khattab
Who was the third Caliph of Islam?|Uthman ibn Affan
Who was the fourth Caliph of Islam?|Ali ibn Abi Talib
What is the Islamic call to prayer called?|Adhan
What is the Muslim place of worship called?|Mosque
What is the direction Muslims face during prayer called?|Qiblah
What is the festival at the end of Ramadan called?|Eid al-Fitr
Which festival commemorates Prophet Ibrahim's readiness to sacrifice his son?|Eid al-Adha
Who was the first wife of Prophet Muhammad (SAW)?|Khadijah
What is the record of the sayings and actions of the Prophet called?|Hadith
What is the ablution performed before prayer called?|Wudu
What is the Islamic term for the oneness of God?|Tawhid
Which was the first major battle fought by Muslims?|Badr
Which book was revealed to Prophet Musa (AS)?|Tawrah
Which book was revealed to Prophet Isa (AS)?|Injil
Which book was revealed to Prophet Dawud (AS)?|Zabur
Which city did the Prophet migrate to?|Madinah
`),
/* LITERATURE */
T('literature',...DEFQ,`
Simile|A direct comparison using like or as
Metaphor|An implied comparison without using like or as
Personification|Giving human qualities to non-human things
Hyperbole|Deliberate exaggeration for effect
Irony|Saying one thing while meaning the opposite
Paradox|A statement that seems contradictory but contains truth
Oxymoron|Two contradictory words placed together
Alliteration|Repetition of the same initial consonant sound
Assonance|Repetition of vowel sounds in nearby words
Onomatopoeia|A word that imitates the sound it describes
Pun|A play on words with double meaning
Allusion|An indirect reference to a person, event or work
Euphemism|A mild word used in place of an unpleasant one
Satire|Use of humour or ridicule to criticise vices or follies
Tragedy|A serious drama in which the hero meets downfall
Comedy|A drama with a happy ending intended to amuse
Soliloquy|A speech made by a character alone on stage
Aside|A remark by a character heard by the audience but not by others on stage
Monologue|A long speech by one character to others
Protagonist|The main character of a story
Antagonist|The character who opposes the protagonist
Flashback|A scene showing events that happened earlier
Foreshadowing|Hints of events that will happen later
Climax|The point of greatest tension in a plot
Denouement|The resolution at the end of a plot
Elegy|A poem of mourning for the dead
Ode|A poem praising a person, thing or idea
Sonnet|A fourteen-line poem
Ballad|A narrative poem often meant to be sung
Epic|A long narrative poem about heroic deeds
Stanza|A group of lines forming a unit in a poem
Couplet|Two successive rhyming lines of verse
Free verse|Poetry without regular rhyme or metre
Apostrophe|Direct address to an absent person or abstract idea
Imagery|Language that creates pictures in the reader's mind
Theme|The central idea of a literary work
Persona|The voice or character speaking in a poem
Rhyme scheme|The pattern of rhymes at the end of lines
`),
/* AGRICULTURE */
T('agriculture',...DEFQ,`
Agronomy|The science of crop production and soil management
Horticulture|The cultivation of fruits, vegetables and ornamental plants
Silviculture|The cultivation and management of forest trees
Apiculture|The rearing of bees
Aquaculture|The farming of fish and other aquatic organisms
Mulching|Covering the soil surface with plant residues to conserve moisture
Crop rotation|Growing different crops on the same land in a planned sequence
Shifting cultivation|Farming land and then leaving it fallow to regain fertility
Mixed farming|Growing crops and rearing animals on the same farm
Monoculture|Growing a single crop on a piece of land
Irrigation|The artificial supply of water to crops
Tillage|The preparation of land for planting
Weeding|Removal of unwanted plants from crop fields
Thinning|Removal of excess seedlings to give others room to grow
Nursery|A place where seedlings are raised before transplanting
Transplanting|Moving seedlings from nursery to the field
Pasture|Land covered with grass or herbage for livestock grazing
Silage|Fodder preserved by fermentation in airtight conditions
Hay|Dried grass used as livestock feed
Ruminant|An animal that chews the cud
Broiler|A chicken reared for meat
Layer|A chicken reared for egg production
Brooding|Providing warmth to chicks in their first weeks
Quarantine|Isolation of animals to prevent spread of disease
Compost|Decomposed organic matter used as manure
Fertiliser|A substance added to soil to supply plant nutrients
Pesticide|A chemical used to control pests
Land tenure|The system of owning or holding land
Subsistence farming|Farming to feed the farmer's family only
Cash crop|A crop grown mainly for sale
Soil texture|The relative proportion of sand, silt and clay in soil
Humus|The dark, decomposed organic part of soil
Loam|Soil with a balanced mixture of sand, silt and clay
`),
/* CIVIC EDUCATION */
T('civic',...DEFQ,`
Citizenship|Legal membership of a country with rights and duties
Democracy|Government by the people
Human rights|Basic freedoms to which every person is entitled
Fundamental rights|Rights guaranteed by the constitution to every citizen
Rule of law|Equality of all persons before the law
Constitution|The supreme law of a country
Pledge|A solemn promise of loyalty to one's country
Patriotism|Love for and loyalty to one's country
Corruption|Abuse of public office for private gain
Bribery|Giving or receiving a gift to influence an official's action
Due process|Following lawful procedures in handling cases
Drug abuse|The use of drugs for non-medical purposes
Cultism|Membership of a secret group often involved in violence
Human trafficking|The illegal trade in people for exploitation
Voting|The act of choosing a candidate or option in an election
Political apathy|Lack of interest in political activities
Popular participation|Involvement of citizens in the governance process
Duty|An obligation a citizen owes the state
Tolerance|Willingness to accept differing views and behaviour
Voter apathy|Failure of eligible citizens to vote
Public service|Work done in government institutions for the people
Integrity|Consistent adherence to strong moral principles
Leadership|The ability to guide others towards a goal
Obedience to law|Respect for rules and regulations
`),
/* COMPUTER STUDIES */
T('computer',...DEFQ,`
Hardware|The physical components of a computer
Software|Programs that instruct the computer
Operating system|Software that manages hardware and other software
CPU|The unit that processes instructions in a computer
RAM|Volatile memory used to hold data and programs in use
ROM|Non-volatile memory containing start-up instructions
Input device|A device used to enter data into a computer
Output device|A device that presents processed information
Monitor|An output device that displays information visually
Keyboard|An input device with keys for entering text
Mouse|A pointing input device
Printer|A device that produces paper copies of output
Scanner|A device that converts documents into digital form
Byte|A group of eight bits
Bit|The smallest unit of data in a computer
Database|An organised collection of data
Spreadsheet|A program for calculations in rows and columns
Word processor|A program for creating and editing text documents
Browser|A program for viewing web pages
Internet|A global network of interconnected computers
LAN|A network covering a small area such as a building
WAN|A network covering a wide geographical area
Email|Messages sent electronically over a network
Virus|A malicious program that spreads by attaching to files
Firewall|A system that controls network traffic for security
Algorithm|A step-by-step procedure for solving a problem
Flowchart|A diagrammatic representation of an algorithm
Compiler|A program that translates source code into machine code all at once
Interpreter|A program that translates and executes code line by line
URL|The address of a web page
Hard disk|A secondary storage device with magnetic platters
Cache memory|A small, fast memory between the CPU and RAM
Motherboard|The main circuit board of a computer
Booting|The process of starting up a computer
HTML|The standard markup language for web pages
`)
];
function seedQuestions(){
  const out=[];TABLES.forEach(t=>out.push(...buildTable(t)));
  for(const k in GEN){const seen=new Set();for(let i=0,n=0;n<TARGET_GEN&&i<6000;i++){const q=pick(GEN[k])();if(!seen.has(q.stem)){seen.add(q.stem);out.push({subject:k,...q});n++}}}
  return out;
}
var TARGET_GEN=300;

/* every Nigerian senior-secondary subject: [key, label, group, ALOC key | null] */
const SUBJECTS=[
['english','Use of English','Science','english'],['mathematics','Mathematics','Science','mathematics'],['physics','Physics','Science','physics'],
['chemistry','Chemistry','Science','chemistry'],['biology','Biology','Science','biology'],['agriculture','Agricultural Science','Science',null],
['further-maths','Further Mathematics','Science',null],['computer','Computer Studies','Science',null],['tech-drawing','Technical Drawing','Science',null],
['government','Government','Art','government'],['crk','Christian Religious Studies (CRK)','Art','crk'],['irk','Islamic Studies (IRS)','Art','irk'],
['economics','Economics','Art','economics'],['literature','Literature-in-English','Art','englishlit'],['commerce','Commerce','Art','commerce'],
['history','History','Art','history'],['civic','Civic Education','Art','civiledu'],['fine-art','Fine Art','Art',null],['music','Music','Art',null],
['accounting','Financial Accounting','Others','accounting'],['geography','Geography','Others','geography'],['insurance','Insurance','Others','insurance'],
['current-affairs','Current Affairs','Others','currentaffairs'],['home-econ','Home Economics','Others',null],['food-nutrition','Food & Nutrition','Others',null],
['phe','Physical & Health Education','Others',null],['hausa','Hausa','Others',null],['igbo','Igbo','Others',null],['yoruba','Yoruba','Others',null],['french','French','Others',null]];
const LBL=Object.fromEntries(SUBJECTS.map(s=>[s[0],s[1]]));

/* IndexedDB bank */
const DB=(()=>{let p;const open=()=>p||(p=new Promise((ok,no)=>{const r=indexedDB.open('kbqbank',1);r.onupgradeneeded=()=>r.result.createObjectStore('q',{keyPath:'id'}).createIndex('subject','subject');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const tx=async(m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('q',m);const o=f(t.objectStore('q'));t.oncomplete=()=>ok(o&&o.result!==undefined?o.result:o);t.onerror=()=>no(t.error)})};
return{add:a=>tx('readwrite',s=>a.forEach(q=>s.put(q))),by:k=>tx('readonly',s=>s.index('subject').getAll(k)),
counts:()=>tx('readonly',s=>{const o={};SUBJECTS.forEach(([k])=>{s.index('subject').count(k).onsuccess=e=>o[k]=e.target.result});return{result:o}})}})();
const hsh=s=>{let x=5381;for(const c of s)x=((x*33)^c.charCodeAt(0))>>>0;return x.toString(36)};
const clean=t=>String(t==null?'':t).replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').trim();
const qNorm=(sub,q,src)=>({id:sub+':'+hsh(q.stem),subject:sub,stem:q.stem,options:q.options,answer:q.answer,explanation:q.explanation||'',source:src});


/* Seeds the shared IndexedDB bank once (used by dashboard.html and questions.html). */
async function ensureBank(){
  if(localStorage.getItem('kb_qbank_seed')==='v2')return;
  await DB.add(TABLES.flatMap(buildTable).map(x=>qNorm(x.subject,x,'builtin')));
  for(const k of Object.keys(GEN)){
    const have=new Set((await DB.by(k)).map(x=>x.id)),add=[];let tries=0;
    while(have.size+add.length<300&&tries++<4000){const r=qNorm(k,pick(GEN[k])(),'generated');if(!have.has(r.id)&&!add.some(x=>x.id===r.id))add.push(r)}
    await DB.add(add);
  }
  localStorage.setItem('kb_qbank_seed','v2');
}
