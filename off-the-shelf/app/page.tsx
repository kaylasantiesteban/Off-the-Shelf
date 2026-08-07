"use client";

import { useEffect, useMemo, useState } from "react";
import { ToolsHub } from "./tools-hub";
import { CaseLab } from "./case-lab";
import { stateProfiles } from "./state-data";

const states = [
  ["WA",2,1],["MT",3,2],["ND",4,2],["MN",5,2],["WI",6,2],["MI",7,2],["VT",10,2],["NH",11,2],["ME",12,2],
  ["OR",2,3],["ID",3,3],["WY",4,3],["SD",5,3],["IA",6,3],["IL",7,3],["IN",8,3],["OH",9,3],["PA",10,3],["NY",11,3],["MA",12,3],
  ["NV",2,4],["UT",3,4],["CO",4,4],["NE",5,4],["MO",6,4],["KY",7,4],["WV",8,4],["VA",9,4],["MD",10,4],["NJ",11,4],["CT",12,4],["RI",13,4],
  ["CA",1,5],["AZ",3,5],["NM",4,5],["KS",5,5],["AR",6,5],["TN",7,5],["NC",8,5],["SC",9,5],["DC",10,5],["DE",11,5],
  ["OK",5,6],["LA",6,6],["MS",7,6],["AL",8,6],["GA",9,6],["FL",10,7],["AK",1,7],["HI",2,7],["TX",5,7]
] as const;

const alaHighActivity = new Set(["CO","CT","FL","ID","IL","IA","KY","MD","MO","NC","OH","PA","TN","TX","UT","VA","WI"]);

type Book = {title:string;author:string;reason:string;color:string;year:string;format:string;summary:string};
const books: Book[] = [
  {title:"Gender Queer",author:"Maia Kobabe",reason:"LGBTQ+ content",color:"#8d153a",year:"2019",format:"Graphic memoir",summary:"A candid illustrated memoir about identity, self-discovery, and what it means to be nonbinary and asexual."},
  {title:"The Bluest Eye",author:"Toni Morrison",reason:"Race & sexual violence",color:"#9a8e7b",year:"1970",format:"Novel",summary:"Morrison’s first novel examines racism, beauty standards, childhood, and trauma in 1940s Ohio."},
  {title:"All Boys Aren’t Blue",author:"George M. Johnson",reason:"LGBTQ+ content",color:"#e8b9ce",year:"2020",format:"Memoir-manifesto",summary:"Personal essays for young adults about growing up Black and queer in New Jersey and Virginia."},
  {title:"The Perks of Being a Wallflower",author:"Stephen Chbosky",reason:"Sexual content",color:"#64594d",year:"1999",format:"Epistolary novel",summary:"Letters from an observant teenager trace friendship, grief, first love, and recovery."},
  {title:"Flamer",author:"Mike Curato",reason:"LGBTQ+ content",color:"#b4455e",year:"2020",format:"Graphic novel",summary:"At summer camp in 1995, a Filipino American teen confronts bullying, faith, and his emerging identity."},
  {title:"Looking for Alaska",author:"John Green",reason:"Sexual content",color:"#c2b6a3",year:"2005",format:"Young adult novel",summary:"A boarding-school friendship story about longing, loss, guilt, and the search for meaning."},
  {title:"The Hate U Give",author:"Angie Thomas",reason:"Race & violence",color:"#332d29",year:"2017",format:"Young adult novel",summary:"A teenager finds her voice after witnessing the fatal police shooting of her childhood friend."},
  {title:"Sold",author:"Patricia McCormick",reason:"Sexual exploitation",color:"#cf789a",year:"2006",format:"Verse novel",summary:"A Nepalese girl trafficked into sexual slavery holds onto memory, hope, and the possibility of escape."},
  {title:"Me and Earl and the Dying Girl",author:"Jesse Andrews",reason:"Sexual content",color:"#7b6f60",year:"2012",format:"Young adult novel",summary:"An awkward filmmaker’s senior year changes when he reconnects with a classmate who has leukemia."},
  {title:"Tricks",author:"Ellen Hopkins",reason:"Sexual content",color:"#a52548",year:"2009",format:"Verse novel",summary:"Five teenagers’ lives intersect as vulnerability and circumstance pull them toward exploitation."},
  {title:"This Book Is Gay",author:"Juno Dawson",reason:"LGBTQ+ content",color:"#dda6bd",year:"2014",format:"Nonfiction guide",summary:"An inclusive guide to identity, coming out, relationships, and LGBTQ+ history for young readers."},
  {title:"Crank",author:"Ellen Hopkins",reason:"Drug use",color:"#5c5148",year:"2004",format:"Verse novel",summary:"A teenager’s addiction to methamphetamine reshapes her identity, family, and choices."},
  {title:"Lawn Boy",author:"Jonathan Evison",reason:"Sexual content",color:"#8f6f62",year:"2018",format:"Novel",summary:"A Mexican American landscaper in Washington State wrestles with class, work, sexuality, and belonging."},
  {title:"The Absolutely True Diary of a Part-Time Indian",author:"Sherman Alexie",reason:"Sexual content",color:"#d4a6b9",year:"2007",format:"Young adult novel",summary:"A Native teenager leaves his reservation school while navigating poverty, friendship, and identity."},
  {title:"Out of Darkness",author:"Ashley Hope Pérez",reason:"Race & sexual violence",color:"#423935",year:"2015",format:"Historical novel",summary:"An interracial love story unfolds in 1930s Texas against the backdrop of the New London school explosion."},
  {title:"The Handmaid’s Tale",author:"Margaret Atwood",reason:"Sexual content",color:"#a8183c",year:"1985",format:"Dystopian novel",summary:"In a theocratic state, a woman resists a regime built on surveillance and reproductive control."},
  {title:"Beloved",author:"Toni Morrison",reason:"Race & violence",color:"#6f6255",year:"1987",format:"Novel",summary:"A family haunted by slavery confronts memory, motherhood, grief, and the unfinished past."},
  {title:"The Color Purple",author:"Alice Walker",reason:"Race & sexual violence",color:"#b65b77",year:"1982",format:"Epistolary novel",summary:"Letters chart a Black woman’s journey toward independence, love, community, and self-worth."},
  {title:"The Kite Runner",author:"Khaled Hosseini",reason:"Sexual violence",color:"#b9aa92",year:"2003",format:"Novel",summary:"A friendship fractured in Afghanistan becomes a lifelong story of guilt, exile, and redemption."},
  {title:"Speak",author:"Laurie Halse Anderson",reason:"Sexual violence",color:"#473e38",year:"1999",format:"Young adult novel",summary:"After an assault, a high-school freshman slowly reclaims her voice through art and truth-telling."},
  {title:"Maus",author:"Art Spiegelman",reason:"Violence & language",color:"#92324e",year:"1986",format:"Graphic memoir",summary:"A son records his father’s Holocaust testimony in a landmark work about survival, memory, and inheritance."},
  {title:"Fun Home",author:"Alison Bechdel",reason:"LGBTQ+ content",color:"#c79caf",year:"2006",format:"Graphic memoir",summary:"A literary memoir about family secrets, sexuality, art, and the author’s complicated relationship with her father."},
  {title:"The 1619 Project",author:"Nikole Hannah-Jones",reason:"Race & history",color:"#685b50",year:"2021",format:"History & essays",summary:"Essays, fiction, and poetry examine slavery’s legacy and its place in the American story."},
  {title:"Stamped",author:"Jason Reynolds & Ibram X. Kendi",reason:"Race & history",color:"#ce6f8c",year:"2020",format:"Young adult nonfiction",summary:"A fast-moving remix of the history of racist ideas and the choices people make around them."},
  {title:"Melissa",author:"Alex Gino",reason:"LGBTQ+ content",color:"#a89280",year:"2015",format:"Middle grade novel",summary:"A transgender fourth grader wants her friends and family to see her for who she is."},
  {title:"Beyond Magenta",author:"Susan Kuklin",reason:"LGBTQ+ content",color:"#3d3531",year:"2014",format:"Interview collection",summary:"Six transgender and nonbinary young adults share their experiences in their own words."},
  {title:"A Court of Mist and Fury",author:"Sarah J. Maas",reason:"Sexual content",color:"#9f2144",year:"2016",format:"Fantasy novel",summary:"A young woman rebuilds her life and power amid war, romance, and a dangerous magical court."},
  {title:"Nineteen Minutes",author:"Jodi Picoult",reason:"Violence",color:"#d0a8b8",year:"2007",format:"Novel",summary:"A community confronts the causes and aftermath of a devastating school shooting."},
  {title:"Thirteen Reasons Why",author:"Jay Asher",reason:"Suicide & sexual violence",color:"#76695d",year:"2007",format:"Young adult novel",summary:"Recordings left by a classmate force a teenager to confront bullying, harm, and missed chances to help."},
  {title:"The Glass Castle",author:"Jeannette Walls",reason:"Abuse & language",color:"#bc526e",year:"2005",format:"Memoir",summary:"A journalist recalls a brilliant but deeply unstable family life shaped by poverty and neglect."},
  {title:"The Curious Incident of the Dog in the Night-Time",author:"Mark Haddon",reason:"Language & religion",color:"#a79b88",year:"2003",format:"Mystery novel",summary:"A mathematically gifted teenager investigates a neighborhood mystery and uncovers family secrets."},
  {title:"1984",author:"George Orwell",reason:"Political content",color:"#332d29",year:"1949",format:"Dystopian novel",summary:"A surveillance state rewrites truth while one citizen attempts to preserve memory and private thought."},
  {title:"Fahrenheit 451",author:"Ray Bradbury",reason:"Political content",color:"#a52548",year:"1953",format:"Dystopian novel",summary:"A fireman charged with burning books begins to question a society built on distraction and censorship."},
  {title:"Brave New World",author:"Aldous Huxley",reason:"Sexual & political content",color:"#786b5f",year:"1932",format:"Dystopian novel",summary:"A technologically engineered society trades freedom, family, and individuality for stability."},
  {title:"The Catcher in the Rye",author:"J. D. Salinger",reason:"Language & sexual content",color:"#d09caf",year:"1951",format:"Novel",summary:"A grieving teenager wanders New York City while resisting adulthood and searching for connection."},
  {title:"I Know Why the Caged Bird Sings",author:"Maya Angelou",reason:"Race & sexual violence",color:"#5f544b",year:"1969",format:"Memoir",summary:"Angelou recounts childhood trauma, racism, literature, and the discovery of her own voice."},
  {title:"And Tango Makes Three",author:"Justin Richardson & Peter Parnell",reason:"LGBTQ+ content",color:"#d8a6bb",year:"2005",format:"Picture book",summary:"Two male penguins at the Central Park Zoo raise a chick together in a story based on real animals."},
  {title:"Drama",author:"Raina Telgemeier",reason:"LGBTQ+ content",color:"#8d153a",year:"2012",format:"Graphic novel",summary:"A middle-school stage crew navigates friendship, crushes, identity, and the joyful chaos of putting on a musical."},
  {title:"The Prince and the Dressmaker",author:"Jen Wang",reason:"LGBTQ+ content",color:"#bda997",year:"2018",format:"Graphic novel",summary:"A prince and a talented dressmaker form a friendship around fashion, secrecy, and the freedom to be fully seen."},
  {title:"Heartstopper",author:"Alice Oseman",reason:"LGBTQ+ content",color:"#cc6f8d",year:"2019",format:"Graphic novel",summary:"Two British schoolboys become friends and fall in love while building a supportive community around them."},
  {title:"Last Night at the Telegraph Club",author:"Malinda Lo",reason:"LGBTQ+ content",color:"#574c43",year:"2021",format:"Historical novel",summary:"A Chinese American teenager discovers San Francisco’s lesbian community during the Red Scare."},
  {title:"Aristotle and Dante Discover the Secrets of the Universe",author:"Benjamin Alire Sáenz",reason:"LGBTQ+ content",color:"#a52548",year:"2012",format:"Young adult novel",summary:"Two Mexican American teenagers form a life-changing friendship and slowly understand themselves and each other."},
  {title:"Red, White & Royal Blue",author:"Casey McQuiston",reason:"LGBTQ+ & sexual content",color:"#e2adc1",year:"2019",format:"Romance novel",summary:"The U.S. president’s son and a British prince turn a public rivalry into a secret relationship."},
  {title:"A Day in the Life of Marlon Bundo",author:"Jill Twiss",reason:"LGBTQ+ & political content",color:"#74675b",year:"2018",format:"Picture book",summary:"A lonely bunny falls in love with another boy bunny and their community votes for acceptance."},
  {title:"The Black Friend",author:"Frederick Joseph",reason:"Race & history",color:"#b43e5f",year:"2020",format:"Young adult nonfiction",summary:"Personal stories and conversations offer readers a candid guide to understanding and confronting racism."},
  {title:"How to Be an Antiracist",author:"Ibram X. Kendi",reason:"Race & political content",color:"#3f3733",year:"2019",format:"Nonfiction",summary:"Kendi combines history, ethics, and memoir to argue that neutrality is insufficient in the face of racism."},
  {title:"Between the World and Me",author:"Ta-Nehisi Coates",reason:"Race & political content",color:"#b98f7e",year:"2015",format:"Essay & memoir",summary:"A father writes to his son about race, history, fear, and the experience of inhabiting a Black body in America."},
  {title:"The New Jim Crow",author:"Michelle Alexander",reason:"Race & political content",color:"#d396ad",year:"2010",format:"Nonfiction",summary:"An examination of mass incarceration and the racial structures embedded in the American criminal legal system."},
  {title:"Monday’s Not Coming",author:"Tiffany D. Jackson",reason:"Race & violence",color:"#675b51",year:"2018",format:"Young adult mystery",summary:"A teenager searches for her missing best friend while the adults and institutions around them fail to act."},
  {title:"Dear Martin",author:"Nic Stone",reason:"Race & violence",color:"#991d42",year:"2017",format:"Young adult novel",summary:"A Black honors student writes to Martin Luther King Jr. while confronting racism, policing, and public judgment."},
  {title:"Monster",author:"Walter Dean Myers",reason:"Race & violence",color:"#c4ad9a",year:"1999",format:"Young adult novel",summary:"A sixteen-year-old on trial processes fear and identity by imagining his experience as a film screenplay."},
  {title:"Native Son",author:"Richard Wright",reason:"Race & violence",color:"#4d433d",year:"1940",format:"Novel",summary:"Wright’s searing novel examines systemic racism, poverty, fear, and violence in 1930s Chicago."},
  {title:"Their Eyes Were Watching God",author:"Zora Neale Hurston",reason:"Race & sexual content",color:"#c45e7d",year:"1937",format:"Novel",summary:"Janie Crawford recounts her journey through love, loss, independence, and self-realization in early twentieth-century Florida."},
  {title:"Of Mice and Men",author:"John Steinbeck",reason:"Language & violence",color:"#8a7a6b",year:"1937",format:"Novella",summary:"Two migrant workers pursue a fragile dream of stability during the Great Depression."},
  {title:"Slaughterhouse-Five",author:"Kurt Vonnegut",reason:"Language & sexual content",color:"#b82c52",year:"1969",format:"Antiwar novel",summary:"A soldier becomes unstuck in time in Vonnegut’s darkly comic response to war, trauma, and the bombing of Dresden."},
  {title:"A Clockwork Orange",author:"Anthony Burgess",reason:"Sexual violence",color:"#d0a3b6",year:"1962",format:"Dystopian novel",summary:"A violent teenager undergoes state conditioning in a provocative exploration of free will and social control."},
  {title:"The Things They Carried",author:"Tim O’Brien",reason:"Violence & language",color:"#665a50",year:"1990",format:"Linked stories",summary:"Interwoven stories blur memory and invention to explore the emotional burdens carried by soldiers in Vietnam."},
  {title:"The House on Mango Street",author:"Sandra Cisneros",reason:"Sexual violence & language",color:"#9f2144",year:"1984",format:"Vignette novel",summary:"A Latina girl observes her Chicago neighborhood while imagining a home and future of her own."},
  {title:"The Giver",author:"Lois Lowry",reason:"Violence & political content",color:"#b5a28f",year:"1993",format:"Dystopian novel",summary:"A boy chosen to hold his community’s memories discovers the human cost of enforced sameness."},
  {title:"A Wrinkle in Time",author:"Madeleine L’Engle",reason:"Religious content",color:"#4b423c",year:"1962",format:"Science-fantasy novel",summary:"Three children travel across space and time to rescue a missing father and resist a force demanding conformity."},
  {title:"Harry Potter and the Sorcerer’s Stone",author:"J. K. Rowling",reason:"Religious & supernatural content",color:"#8d153a",year:"1997",format:"Fantasy novel",summary:"An orphan discovers a hidden magical world, a new school, and the truth about his family’s past."},
  {title:"Captain Underpants",author:"Dav Pilkey",reason:"Language & disruptive behavior",color:"#d6a1b7",year:"1997",format:"Illustrated chapter book",summary:"Two prank-loving friends accidentally turn their strict principal into the superhero they invented."},
  {title:"The Lorax",author:"Dr. Seuss",reason:"Political & environmental content",color:"#75685c",year:"1971",format:"Picture book",summary:"A creature who speaks for the trees warns about unchecked consumption and environmental destruction."},
  {title:"Where the Wild Things Are",author:"Maurice Sendak",reason:"Behavior & frightening imagery",color:"#b52f52",year:"1963",format:"Picture book",summary:"After being sent to his room, Max sails to a land of monsters and returns to the comfort of home."},
  {title:"In the Night Kitchen",author:"Maurice Sendak",reason:"Nudity",color:"#bca994",year:"1970",format:"Picture book",summary:"A sleeping child tumbles into a surreal nighttime bakery and helps prepare the morning cake."},
  {title:"It’s Perfectly Normal",author:"Robie H. Harris",reason:"Sexual education",color:"#4e453f",year:"1994",format:"Youth nonfiction",summary:"An illustrated, age-aware guide to bodies, puberty, relationships, reproduction, and sexual health."},
  {title:"Julián Is a Mermaid",author:"Jessica Love",reason:"Gender expression",color:"#c45f7e",year:"2018",format:"Picture book",summary:"A child inspired by glamorous mermaids creates a costume and receives loving affirmation from his grandmother."},
  {title:"When Aidan Became a Brother",author:"Kyle Lukoff",reason:"Gender identity",color:"#9d2144",year:"2019",format:"Picture book",summary:"A transgender boy prepares to welcome a new sibling while reflecting on names, identity, and being understood."},
  {title:"Prince & Knight",author:"Daniel Haack",reason:"LGBTQ+ content",color:"#d1a5b7",year:"2018",format:"Picture book",summary:"A prince and a brave knight defeat a dragon and discover that their partnership is also love."},
  {title:"Nasreen’s Secret School",author:"Jeanette Winter",reason:"Political & religious content",color:"#66594f",year:"2009",format:"Picture book",summary:"In Taliban-controlled Afghanistan, a girl attends a secret school and gradually reconnects with the world."},
  {title:"Separate Is Never Equal",author:"Duncan Tonatiuh",reason:"Race & history",color:"#ac2a4e",year:"2014",format:"Picture-book history",summary:"The true story of a Mexican American family whose school-desegregation case helped change California education."},
  {title:"Something Happened in Our Town",author:"Marianne Celano, Marietta Collins & Ann Hazzard",reason:"Race & police violence",color:"#ae9987",year:"2018",format:"Picture book",summary:"Two families discuss a police shooting and help their children understand racial injustice and allyship."},
  {title:"New Kid",author:"Jerry Craft",reason:"Race & class",color:"#3f3733",year:"2019",format:"Graphic novel",summary:"A Black seventh grader navigates an elite private school where he is one of very few students of color."},
  {title:"Class Act",author:"Jerry Craft",reason:"Race & class",color:"#c75e7d",year:"2020",format:"Graphic novel",summary:"Friends at an elite school confront code-switching, privilege, assumptions, and what belonging really requires."},
  {title:"When Stars Are Scattered",author:"Victoria Jamieson & Omar Mohamed",reason:"Political & refugee content",color:"#827366",year:"2020",format:"Graphic memoir",summary:"Two Somali brothers grow up in a Kenyan refugee camp while hoping for education and a permanent home."},
  {title:"Persepolis",author:"Marjane Satrapi",reason:"Political content & violence",color:"#a61f44",year:"2000",format:"Graphic memoir",summary:"Satrapi recounts growing up during the Iranian Revolution and coming of age between Iran and Europe."},
  {title:"V for Vendetta",author:"Alan Moore & David Lloyd",reason:"Political content & violence",color:"#d2a5b7",year:"1988",format:"Graphic novel",summary:"A masked revolutionary challenges a fascist surveillance state in a morally complicated struggle for freedom."},
  {title:"Watchmen",author:"Alan Moore & Dave Gibbons",reason:"Sexual content & violence",color:"#5f534b",year:"1987",format:"Graphic novel",summary:"Former superheroes investigate a murder as Cold War fears expose the costs of power and vigilantism."},
  {title:"The Sandman",author:"Neil Gaiman",reason:"Sexual content & violence",color:"#932043",year:"1989",format:"Graphic fantasy",summary:"The immortal lord of dreams rebuilds his realm through stories that blend mythology, horror, history, and compassion."},
  {title:"Blankets",author:"Craig Thompson",reason:"Sexual & religious content",color:"#bca792",year:"2003",format:"Graphic memoir",summary:"A coming-of-age memoir explores first love, evangelical faith, family, art, and the search for an authentic life."},
  {title:"American Born Chinese",author:"Gene Luen Yang",reason:"Race & sexual content",color:"#c85473",year:"2006",format:"Graphic novel",summary:"Three interwoven stories examine stereotypes, assimilation, shame, friendship, and Chinese American identity."},
  {title:"Palestine",author:"Joe Sacco",reason:"Political content & violence",color:"#453c37",year:"1996",format:"Graphic journalism",summary:"Reported scenes and interviews document daily Palestinian life in the West Bank and Gaza in the early 1990s."},
  {title:"A People’s History of the United States",author:"Howard Zinn",reason:"Political content & history",color:"#a72448",year:"1980",format:"History",summary:"An account of American history centered on workers, Indigenous peoples, women, and movements often left at the margins."},
  {title:"Lies My Teacher Told Me",author:"James W. Loewen",reason:"Political content & history",color:"#d2a1b5",year:"1995",format:"History criticism",summary:"Loewen analyzes how American history textbooks simplify conflict, omit context, and discourage critical thinking."},
  {title:"Nickel and Dimed",author:"Barbara Ehrenreich",reason:"Political content & language",color:"#706257",year:"2001",format:"Investigative nonfiction",summary:"Ehrenreich works low-wage jobs to examine housing, labor, dignity, and the realities of surviving on poverty wages."},
  {title:"Just Mercy",author:"Bryan Stevenson",reason:"Race & criminal justice",color:"#b72f54",year:"2014",format:"Memoir & legal nonfiction",summary:"A civil-rights lawyer recounts cases that expose wrongful convictions, extreme punishment, poverty, and racial bias."},
  {title:"The Autobiography of Malcolm X",author:"Malcolm X & Alex Haley",reason:"Race & political content",color:"#b19b88",year:"1965",format:"Autobiography",summary:"Malcolm X traces his transformation through crime, prison, faith, activism, travel, and an evolving vision of justice."},
  {title:"Invisible Man",author:"Ralph Ellison",reason:"Race & sexual content",color:"#403833",year:"1952",format:"Novel",summary:"An unnamed Black narrator moves through American institutions that insist on defining—and refusing to see—him."},
  {title:"Go Tell It on the Mountain",author:"James Baldwin",reason:"LGBTQ+, sexual & religious content",color:"#b74261",year:"1953",format:"Novel",summary:"A Harlem teenager wrestles with family history, religious authority, desire, and the possibility of self-knowledge."},
  {title:"Song of Solomon",author:"Toni Morrison",reason:"Race & sexual content",color:"#caa2b2",year:"1977",format:"Novel",summary:"A man searching for family history travels toward an inheritance of names, stories, flight, and responsibility."},
  {title:"Lord of the Flies",author:"William Golding",reason:"Violence & language",color:"#62564d",year:"1954",format:"Novel",summary:"Schoolboys stranded on an island attempt self-government as fear and power unravel their fragile society."},
  {title:"Animal Farm",author:"George Orwell",reason:"Political content",color:"#9f2446",year:"1945",format:"Political fable",summary:"Farm animals overthrow their owner only to watch revolutionary ideals harden into a new authoritarian order."},
  {title:"Catch-22",author:"Joseph Heller",reason:"Language & sexual content",color:"#c397aa",year:"1961",format:"Satirical novel",summary:"A bombardier confronts the circular logic, bureaucracy, absurdity, and violence of war."},
  {title:"One Flew Over the Cuckoo’s Nest",author:"Ken Kesey",reason:"Sexual content & language",color:"#726459",year:"1962",format:"Novel",summary:"A charismatic patient challenges the rigid authority of a psychiatric ward and its controlling head nurse."},
  {title:"Bridge to Terabithia",author:"Katherine Paterson",reason:"Death & religious content",color:"#ad2c50",year:"1977",format:"Middle grade novel",summary:"Two friends create an imaginary kingdom that gives them courage, belonging, and a way through devastating loss."},
  {title:"The Chocolate War",author:"Robert Cormier",reason:"Violence, language & sexual content",color:"#d0a6b7",year:"1974",format:"Young adult novel",summary:"A student’s refusal to join a school fundraiser exposes coercion, group power, and institutional complicity."},
];

const resources = [
  {n:"01",title:"Report censorship",org:"American Library Association",copy:"Confidential support for library workers, educators, students, and community members facing a challenge.",href:"https://www.ala.org/tools/challengesupport/report"},
  {n:"02",title:"Track the research",org:"PEN America",copy:"Read the latest Index of School Book Bans and understand the policies driving removals.",href:"https://pen.org/book-bans/"},
  {n:"03",title:"Build a local coalition",org:"Unite Against Book Bans",copy:"Toolkits, talking points, and organizing support for defending the freedom to read.",href:"https://uniteagainstbookbans.org/"},
];

export default function Home() {
  const [selected,setSelected] = useState("FL");
  const [mapView,setMapView] = useState<"bans"|"challenges">("challenges");
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("All");
  const [menu,setMenu] = useState(false);
  const [selectedBook,setSelectedBook] = useState<Book|null>(null);
  const [readingList,setReadingList] = useState<string[]>([]);
  const [readingListReady,setReadingListReady] = useState(false);
  const [shareNotice,setShareNotice] = useState("");
  useEffect(()=>{try{const shared=new URLSearchParams(location.search).get("reading");setReadingList(shared?shared.split("|").filter(title=>books.some(book=>book.title===title)):JSON.parse(localStorage.getItem("off-the-shelf-reading-list")||"[]"))}catch{}finally{setReadingListReady(true)}},[]);
  useEffect(()=>{if(readingListReady)localStorage.setItem("off-the-shelf-reading-list",JSON.stringify(readingList))},[readingList,readingListReady]);
  useEffect(()=>{if(!selectedBook)return; const close=(e:KeyboardEvent)=>e.key==="Escape"&&setSelectedBook(null); window.addEventListener("keydown",close); return()=>window.removeEventListener("keydown",close)},[selectedBook]);
  const info = stateProfiles[selected];
  const filters = ["All","LGBTQ+","Race","Sexual","Violence","Political"];
  const visible = useMemo(()=>books.filter(b=>(filter==="All"||b.reason.includes(filter))&&(b.title+b.author+b.reason).toLowerCase().includes(query.toLowerCase())),[query,filter]);
  const shelves = useMemo(()=>Array.from({length:Math.ceil(visible.length/12)},(_,i)=>visible.slice(i*12,i*12+12)),[visible]);
  const toggleReadingList=(title:string)=>setReadingList(current=>current.includes(title)?current.filter(item=>item!==title):[...current,title]);
  const shareReadingList=async()=>{const url=new URL(location.href);url.searchParams.set("reading",readingList.join("|"));url.hash="shelf";try{await navigator.clipboard.writeText(url.toString());setShareNotice("Share link copied!")}catch{location.href=url.toString()}setTimeout(()=>setShareNotice(""),2500)};

  return <main>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Off the Shelf home"><span>OFF THE</span><strong>SHELF.</strong></a>
      <nav className={menu?"open":""} aria-label="Main navigation">
        <a href="#map" onClick={()=>setMenu(false)}>Map</a><a href="#shelf" onClick={()=>setMenu(false)}>Library</a><a href="#timeline" onClick={()=>setMenu(false)}>Timeline</a><a href="#case-lab" onClick={()=>setMenu(false)}>Case lab</a><a href="#tools" onClick={()=>setMenu(false)}>Action</a><a href="#sources" onClick={()=>setMenu(false)}>Sources</a>
      </nav>
      <button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?"Close":"Menu"}</button>
    </header>

    <section className="hero" id="top">
      <div className="capitol-backdrop" aria-hidden="true"/>
      <div className="hero-star" aria-hidden="true">✦</div>
      <div className="eyebrow"><span/> A LIVING RECORD OF CENSORSHIP</div>
      <div className="hero-title"><span className="read-note">READ BANNED BOOKS!</span><h1>Stories don’t<br/>belong <em>off</em><br/>the shelf.</h1></div>
      <div className="hero-panel"><span>START HERE</span><p>Explore where books are being removed, meet the stories behind the statistics, and find one concrete thing you can do today.</p><a className="round-link" href="#map">Start exploring <b>↓</b></a></div>
      <div className="book-stack stack-left" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="book-stack stack-right" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="speech" aria-hidden="true">OPEN<br/>MINDS</div>
    </section>

    <section className="stat-strip" aria-label="Key statistic">
      <p><strong>6,870</strong><span>documented public-school book-ban instances across 23 states in 2024–25</span><a href="https://pen.org/book-bans/pen-america-index-of-school-book-bans-2024-2025/" target="_blank" rel="noreferrer">PEN America ↗</a></p>
    </section>

    <section className="map-section" id="map">
      <div className="section-heading"><p>01 / THE MAP</p><h2>Where stories<br/>are disappearing.</h2><span>Switch lenses to compare documented school bans with broader challenges. A blank count means “not available in this source,” never “zero.”</span></div>
      <div className="map-switch" role="group" aria-label="Map data lens"><button className={mapView==="challenges"?"active":""} onClick={()=>setMapView("challenges")}>Broader challenges</button><button className={mapView==="bans"?"active":""} onClick={()=>setMapView("bans")}>Documented school bans</button></div>
      <div className="map-layout">
        <div className="tile-map" aria-label="Interactive tile map of the United States">
          {states.map(([abbr,col,row])=>{const d=stateProfiles[abbr]; const high=alaHighActivity.has(abbr); const level=mapView==="challenges"?(high?2:1):(!d.count?0:d.count>1500?4:d.count>500?3:2); const label=mapView==="challenges"?(high?"100 or more titles targeted in ALA's 2023 state threshold list":"no exact statewide total in this ALA threshold list"):(d.count?`${d.count} documented 2024–25 school-ban instances`:"no exact 2024–25 count displayed"); return <button key={abbr} onMouseEnter={()=>setSelected(abbr)} onFocus={()=>setSelected(abbr)} onClick={()=>setSelected(abbr)} className={`state level-${level} ${selected===abbr?"active":""}`} style={{gridColumn:col,gridRow:row}} aria-label={`${d.name}: ${label}`}>{abbr}</button>})}
        </div>
        <aside className="state-card" aria-live="polite">
          <div><span>{mapView==="challenges"?"CHALLENGE SIGNAL":"BAN SNAPSHOT"}</span><b>{selected}</b></div><h3>{info.name}</h3>
          {mapView==="challenges"?<><p className="big-number">{alaHighActivity.has(selected)?"100+":"↗"}</p><p className="metric">{alaHighActivity.has(selected)?"TITLES TARGETED IN 2023":"CHECK LOCAL REPORTS"}</p><div className="hairline"/><p>{alaHighActivity.has(selected)?"ALA identified this state among 17 with more than 100 different titles targeted in 2023 across school and public-library settings.":"This state was not in ALA’s 2023 ‘more than 100 titles’ group. That is not a zero: smaller, informal, local, and unreported challenges may still exist."}</p></>:<><p className="big-number">{info.count?.toLocaleString()||"—"}</p><p className="metric">DOCUMENTED 2024–25 SCHOOL-BAN INSTANCES</p><div className="hairline"/><p>{info.note}</p>{info.districts&&<p className="district"><strong>{info.districts}</strong> reporting school districts</p>}</>}
          <a href={`/states/${selected.toLowerCase()}`}>Open {info.name} profile →</a>
        </aside>
      </div>
      <div className="map-legend"><span><i className="legend-high"/>100+ titles targeted (ALA 2023)</span><span><i className="legend-watch"/>Below threshold or exact total unavailable</span><span><i className="legend-missing"/>No exact PEN 2024–25 count displayed</span></div>
      <p className="data-note">The challenge lens uses ALA’s published 2023 threshold list; the ban lens uses PEN America’s 2024–25 school-ban index. PEN documented 6,870 ban instances in 23 states that year and more than 22,800 in 45 states since 2021. ALA recorded 821 censorship attempts involving 2,452 unique titles in 2024 and warns that many challenges go unreported. These sources measure different things and should not be added together.</p>
    </section>

    <section className="shelf-section" id="shelf">
      <div className="section-heading light"><p>02 / THE SHELF</p><h2>Pick up a<br/>challenged story.</h2><span>{books.length} records across multiple shelves. Select any spine for context, research links, and a reading-list tool.</span></div>
      <div className="shelf-tools"><label><span>Search the collection</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Title, author, or topic…"/></label><div className="filters">{filters.map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
      <div className="collection-count"><span>{visible.length} books shown</span><span>{readingList.length} on your reading list</span>{readingList.length>0&&<button onClick={shareReadingList}>Share my list ↗</button>}{shareNotice&&<b role="status">{shareNotice}</b>}</div>
      <div className="shelves">{shelves.map((shelf,shelfIndex)=><div className="book-shelf" key={shelfIndex}>
        <div className="shelf-label">SHELF {String(shelfIndex+1).padStart(2,"0")}</div>
        <div className="books">{shelf.map((b,i)=><button onClick={()=>setSelectedBook(b)} className="book" key={b.title} style={{"--book":b.color,"--h":`${190+((i+shelfIndex)%4)*18}px`} as React.CSSProperties} aria-haspopup="dialog" aria-label={`Open details for ${b.title} by ${b.author}`}><span className="book-title">{b.title}</span><span className="book-author">{b.author}</span><span className="book-detail"><b>{b.year}</b>{b.reason}<em>Open record →</em></span>{readingList.includes(b.title)&&<span className="saved-dot" aria-label="On your reading list">★</span>}</button>)}</div>
        <div className="wood"/>
      </div>)}</div>
      {!visible.length&&<p className="empty">No books on this shelf match that search.</p>}
      <p className="shelf-hint">↖ Select any spine to open its full record. Your reading list is saved on this device.</p>
    </section>

    <section className="timeline" id="timeline">
      <div className="section-heading"><p>03 / THE TIMELINE</p><h2>Censorship has<br/>a long memory.</h2><span>Book restriction in the United States changes form across eras—from prosecution and customs seizures to local challenges and coordinated mass removals.</span></div>
      <div className="timeline-track">
        <article><time>1637</time><h3>New English Canaan</h3><p>Thomas Morton’s critique of Puritan society is suppressed by colonial authorities—often cited as an early banned book in what became the United States.</p></article>
        <article><time>1873</time><h3>The Comstock Act</h3><p>Federal law criminalizes mailing material deemed “obscene,” including information about contraception and reproductive health.</p></article>
        <article><time>1933</time><h3>Ulysses reaches court</h3><p>A landmark federal decision allows James Joyce’s novel into the country and narrows the legal test for literary obscenity.</p></article>
        <article><time>1982</time><h3>Island Trees v. Pico</h3><p>The Supreme Court says school boards may not remove library books simply because they dislike the ideas inside them.</p></article>
        <article><time>2000s</time><h3>Challenges become networked</h3><p>Online organizing makes it easier for title lists and template objections to travel quickly between districts and states.</p></article>
        <article><time>2021–24</time><h3>A historic acceleration</h3><p>PEN America records thousands of public-school removals, with stories about race, gender, and LGBTQ+ lives disproportionately affected.</p></article>
      </div>
      <p className="timeline-note">A selective timeline—not a complete history. Legal standards, school policy, and library practice are distinct and continue to evolve.</p>
    </section>

    <section className="context" id="history">
      <div className="context-title"><p>04 / THE CONTEXT</p><h2>A challenge<br/>is not a ban.</h2></div>
      <div className="definition-grid"><article><span>CHALLENGE</span><h3>An attempt to remove or restrict access.</h3><p>A complaint, formal or informal, asking a school or library to reconsider a title.</p></article><article><span>BAN</span><h3>A book is removed or access is restricted.</h3><p>Removal may be temporary during review or ongoing after a decision.</p></article><article className="quote"><blockquote>“Libraries should provide materials and information presenting all points of view.”</blockquote><cite>— Library Bill of Rights</cite></article></div>
    </section>

    <section className="action" id="act">
      <div className="action-copy"><p>TAKE ACTION</p><h2>Move a story<br/><em>back</em> into reach.</h2><p>Most censorship decisions happen locally. Show up informed, write clearly, and support the people keeping shelves open.</p></div>
      <div className="action-card"><span>START HERE</span><h3>Find the people who represent you.</h3><p>Use the official USAGov directory to locate your federal, state, and local elected officials—then ask where they stand on the freedom to read.</p><a href="https://www.usa.gov/elected-officials/" target="_blank" rel="noreferrer">Find my representatives <b>↗</b></a><small>Opens the official USAGov directory</small></div>
    </section>

    <ToolsHub />

    <CaseLab />

    <section className="resources">
      <div className="section-heading"><p>KEEP GOING</p><h2>Tools for the<br/>next chapter.</h2></div>
      <div className="resource-list">{resources.map(r=><a href={r.href} target="_blank" rel="noreferrer" key={r.n}><span>{r.n}</span><div><small>{r.org}</small><h3>{r.title}</h3><p>{r.copy}</p></div><b>↗</b></a>)}</div>
    </section>

    <section className="sources-section" id="sources">
      <div className="section-heading light"><p>07 / SOURCES + CREDITS</p><h2>Receipts belong<br/>on the shelf.</h2><span>Every major factual layer is attributed here. Off the Shelf’s summaries, interface copy, CSS collage, and data explanations are original editorial work created for this project.</span></div>
      <div className="source-grid">
        <article><span>DATA</span><h3>PEN America</h3><p>The current ban lens and national total use PEN America’s 2024–25 Index. PEN counts documented instances in which access in public schools was removed or diminished, including temporary restrictions; the dataset is not exhaustive.</p><a href="https://pen.org/book-bans/pen-america-index-of-school-book-bans-2024-2025/" target="_blank" rel="noreferrer">2024–25 Index ↗</a><a href="https://pen.org/book-bans/pen-america-book-ban-index-data/" target="_blank" rel="noreferrer">All index years ↗</a></article>
        <article><span>DEFINITIONS + CHALLENGES</span><h3>American Library Association</h3><p>The broader challenge lens uses ALA’s state threshold list. ALA’s 2024 report supplies the national attempt and unique-title totals and cautions that many incidents are never reported.</p><a href="https://www.ala.org/news/mediapresscenter/presskits/surge-book-challenges-press-kit" target="_blank" rel="noreferrer">2023 state threshold list ↗</a><a href="https://www.ala.org/news/state-americas-libraries-report-2025" target="_blank" rel="noreferrer">2024 censorship data ↗</a></article>
        <article><span>LEGAL HISTORY</span><h3>Courts and public records</h3><p>The timeline is a selective educational overview. The Island Trees v. Pico entry is supported by the case record; historical entries should be expanded with a full scholarly bibliography before academic publication.</p><a href="https://www.oyez.org/cases/1981/80-2043" target="_blank" rel="noreferrer">Island Trees v. Pico ↗</a><a href="https://www.loc.gov/item/2004664419/" target="_blank" rel="noreferrer">Library of Congress collections ↗</a></article>
        <article><span>CIVIC ACTION</span><h3>Official and nonprofit directories</h3><p>Representative lookup links to USAGov. Advocacy and meeting resources link to ALA state chapters, Unite Against Book Bans, NCAC, and official local calendars discovered by the visitor.</p><a href="https://www.usa.gov/elected-officials/" target="_blank" rel="noreferrer">USAGov officials directory ↗</a><a href="https://uniteagainstbookbans.org/" target="_blank" rel="noreferrer">Unite Against Book Bans ↗</a></article>
        <article><span>IMAGE CREDIT</span><h3>U.S. Capitol photograph</h3><p>The hero uses “Front view of the United States Capitol in 2019,” made available under the CC0 public-domain dedication on Wikimedia Commons. It is transformed with original color, grain, and collage treatments.</p><a href="https://commons.wikimedia.org/wiki/File:Front_view_of_the_United_States_Capitol_in_2019.jpg" target="_blank" rel="noreferrer">Image and license ↗</a></article>
        <article><span>VISUAL INSPIRATION</span><h3>Editorial collage reference</h3><p>The user supplied a public Instagram post by @famousblonde as visual inspiration for the Capitol backdrop, halftone texture, serif display type, and cut-paper composition. No imagery from the post is reproduced.</p><a href="https://www.instagram.com/p/DMYawEJp72c/?img_index=1" target="_blank" rel="noreferrer">View reference ↗</a></article>
        <article><span>ORIGINAL + GENERATED WORK</span><h3>Project authorship note</h3><p>Book descriptions are newly written summaries—not copied jacket copy. Case-lab records and scorecards are clearly labeled demonstrations. The social-sharing card was generated specifically for Off the Shelf; the interface, layout, and interaction design are original to this project.</p><a href="#shelf">Review the library methodology ↑</a></article>
        <article><span>RECOMMENDED CITATION</span><h3>Cite Off the Shelf</h3><p><cite>Off the Shelf. “A Living Record of Challenged Stories—and What You Can Do.” Interactive web project, 2026. Data adapted from PEN America and the American Library Association. Accessed [date].</cite></p><button onClick={()=>navigator.clipboard.writeText('Off the Shelf. “A Living Record of Challenged Stories—and What You Can Do.” Interactive web project, 2026. Data adapted from PEN America and the American Library Association. Accessed [date].')}>Copy citation</button></article>
      </div>
      <div className="methodology-box"><strong>Important methodology note</strong><p>“Challenge,” “restriction,” and “ban” are not interchangeable. Counts differ by organization, time period, institution type, and methodology. Prototype case records must be checked against their linked source before quotation. For academic or journalistic use, cite the original source—not this interface alone.</p><span>Source review date: August 7, 2026</span></div>
    </section>

    {selectedBook&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedBook(null)}}>
      <section className="book-modal" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
        <button className="modal-close" onClick={()=>setSelectedBook(null)} aria-label="Close book record">Close ×</button>
        <div className="modal-spine" style={{"--book":selectedBook.color} as React.CSSProperties}><span>{selectedBook.title}</span><small>{selectedBook.author}</small></div>
        <div className="modal-copy"><p className="record-label">BOOK RECORD / {selectedBook.year}</p><h2 id="book-modal-title">{selectedBook.title}</h2><h3>by {selectedBook.author}</h3><p className="book-summary">{selectedBook.summary}</p>
          <dl><div><dt>Format</dt><dd>{selectedBook.format}</dd></div><div><dt>Frequently challenged for</dt><dd>{selectedBook.reason}</dd></div></dl>
          <p className="record-note">Challenge reasons summarize commonly reported objections—not an endorsement of those objections. Local outcomes and editions vary.</p>
          <div className="modal-actions"><button onClick={()=>toggleReadingList(selectedBook.title)}>{readingList.includes(selectedBook.title)?"★ Remove from my list":"☆ Add to my reading list"}</button><a target="_blank" rel="noreferrer" href={`https://search.worldcat.org/search?q=${encodeURIComponent(selectedBook.title+" "+selectedBook.author)}`}>Find at a library ↗</a><a target="_blank" rel="noreferrer" href={`https://www.ala.org/bbooks/search-results?search_api_fulltext=${encodeURIComponent(selectedBook.title)}`}>Research challenges ↗</a></div>
          <div className="related-books"><span>KEEP READING</span>{books.filter(b=>b.title!==selectedBook.title&&(b.reason.includes(selectedBook.reason.split(" ")[0])||b.format===selectedBook.format)).slice(0,3).map(b=><button key={b.title} onClick={()=>setSelectedBook(b)}><b>{b.title}</b><small>{b.author}</small></button>)}</div>
        </div>
      </section>
    </div>}

    <footer><div className="footer-mark"><span>OFF THE</span><strong>SHELF.</strong></div><p>Built for readers, librarians, educators, and everyone who believes curiosity belongs in public.</p><div><a href="#map">Map</a><a href="#shelf">Shelf</a><a href="#act">Act</a><a href="https://www.ala.org/bbooks" target="_blank" rel="noreferrer">Sources ↗</a></div><small>Data is for education, not a complete legal record. Last reviewed August 2026.</small></footer>
  </main>;
}
