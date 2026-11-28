// Structured content migrated from the Wix site + the CV PDF linked on it.
// section/category -> rendered as page + tab on the new site.
const E = [];
let n = 0;
const add = (section, category, year, title, details = '', link = '') =>
  E.push({ section, category, year, title, details, link, order: (n += 10) });

// ---------- ABOUT: Education ----------
add('education', 'Degrees', '2014 – Present', 'Doctoral Candidate in Landscape Architecture — University of Illinois at Urbana-Champaign (UIUC)',
  'Thesis: “An Architecture of the Land”: Louis Kahn’s National Assembly Building Complex in Dhaka. Advisor: Dr. D. Fairchild Ruggles.');
add('education', 'Degrees', '2003', 'Master of Architecture (M.Arch) and Master of Urban Design (M.U.D), with Distinction — University of Michigan, Ann Arbor',
  'Taubman College of Architecture and Urban Planning (TCAUP).');
add('education', 'Degrees', '2001', 'Bachelor of Architecture — Bangladesh University of Engineering & Technology (BUET), Dhaka',
  '1st position in final year (2nd throughout) and Dean’s List.');
add('education', 'Workshops & Summer Schools', 'Summer 2023', 'School of Criticism and Theory (SCT), Cornell University, Ithaca, NY',
  'Seminar faculty: Professor Sandra Laugier, University of Paris 1 Panthéon-Sorbonne. Non-degree studies with the Nicholson Fellowship from UIUC.');
add('education', 'Workshops & Summer Schools', 'Summer 2018', 'Summer Workshop Fellow — Dumbarton Oaks, Harvard University, Washington DC',
  'Supervisors: Anatole Tchikine and John Beardsley.');

// ---------- ACADEMIC ENGAGEMENTS ----------
const T = 'Teaching';
add('academic', T, '2010 – 2012', 'Assistant Professor of Architecture, Howard University, Washington DC',
  'Co-taught Design Communications I & II (freshman), Design Studio III and IV (3rd year), Non-Western Survey: South Asian Art and Architecture (2500 BC–1984), and the independent class Green Architecture, Mega City.');
add('academic', T, 'Summer 2009', 'Faculty, NJ Scholars Program, Lawrenceville School, NJ',
  'Taught Art and Architecture of South Asia: weekly lecture and discussion, guided art and architecture projects.');
add('academic', T, '2005', 'Assistant Professor (visiting), University of Asia Pacific, Dhaka',
  'Sophomore Design Studio, concentration in landscape — forms derived from mapping human activity and movement; development of Dhanmondi Lake.');
add('academic', T, '2015 – 2022', 'Teaching Assistant, LA 222: Islamic Gardens and Landscape, University of Illinois',
  'Instructor: Professor D. Fairchild Ruggles. Grading, advising, discussion classes.');
add('academic', T, '2019', 'Teaching Assistant, ARCH 577: Architectural History and Theory, University of Illinois',
  'Instructor: Professor John Stallmeyer. Lectures, discussion classes, advising, grading. Voted a high-ranked TA of excellence.');
add('academic', T, '2019', 'Design Studio Instructor, LA 335: Community Design (Juniors), University of Illinois',
  'Instructor: Tim Bartlett, Park District, Illinois.');
add('academic', T, '2018', 'Teaching Assistant, LA 314/513: World History of Landscape Architecture, University of Illinois',
  'Core history class for BLA/MLA students, by Professor Katherine Kraszewska.');
add('academic', T, '2018', 'Design Studio Instructor, LA 233: Foundation Studio, University of Illinois',
  'Theme: 21st Century. Instructor: Professor Stephen Sears.');
add('academic', T, '2017', 'Teaching Assistant, LA 101/501: Introduction to Landscape Architecture, University of Illinois',
  'Instructor: Professor David L. Hays. Projects: designing a campus garden and a public space in downtown Urbana.');
add('academic', T, '2004', 'Teaching Assistant, Introduction to Architecture, University of Michigan',
  'Instructor: Professor Robert Fishman. Discussion classes and grading.');
add('academic', T, '2022', 'Mentorship: guiding students on the Ph.D. path and applications',
  'With Tanzil Shafique, Assistant Professor, University of Sheffield. Organized by Open Studio / Estudio Abierto.', 'https://www.youtube.com/watch?v=HT-OiNsxpDo');
add('academic', T, '2020', 'Workshop: A Path to Higher Studies (for female students)',
  'Organized with Nahid Akram on the IFB (Inspiring Female BUET-ians) online platform.');
add('academic', T, '2012', 'Workshop on making a portfolio, Howard University, Washington DC');
add('academic', T, '2021 – 2022', 'Research Assistant — Islamic Landscape, University of Illinois',
  'Supervisor: Professor D. Fairchild Ruggles. Drawings and diagrams for Islamic gardens and landscapes.');
add('academic', T, '2019 – 2020', 'Research Assistant — “Global Film History from the Edges: Engineering a Comparative Public Humanities”',
  'Supervisor: Professor Rini Bhattacharya Mehta, Comparative Literature and Religion, UIUC. Collected rare books on South Asian film; primary research at the Bangladesh National Archives and National Library.');
add('academic', T, '2003 – 2004', 'Research Assistant — “The City of Learning: Schools as Agents for Urban Revitalization”',
  'Supervisor: Professor Roy Strickland, Urban Design Program, University of Michigan. Also worked in the University of Michigan Archive.');

const S = 'Invited Speaker';
add('academic', S, 'Summer 2023', '“Construction of a National Identity in the Post-Colonial Era: Louis Kahn’s National Assembly Building Complex, Bangladesh”', 'Research Symposium, School of Criticism and Theory, Cornell University.');
add('academic', S, 'Spring 2023', '“Democratizing Landscape and the Landscape of Democracy: Louis Kahn’s Capital Complex in Dhaka, Bangladesh”', 'CELA 2023 (Council of Educators in Landscape Architecture).');
add('academic', S, 'Spring 2022', '“Post-Memory of 1971: Photographic Ambivalences, and the Construction of a National Identity of Bangladesh”', '4th Conference of Holocaust, Genocide, and Memory Studies, UIUC.');
add('academic', S, 'Spring 2022', '“Construction of a National Identity in the Post-Colonial Era: Louis Kahn’s Capitol Complex”', 'CELA 2022, New Mexico, USA.');
add('academic', S, 'Spring 2022', '“Construction of a National Identity in the Post-Colonial Era: Louis Kahn’s National Assembly Building Complex, Bangladesh”', 'Invited by the Center of South Asian and Middle Eastern Studies (CSAMES), UIUC.');
add('academic', S, 'Spring 2022', 'A talk on the Ph.D. journey', 'Estudio Abierto / Open Studio.', 'https://youtu.be/HT-OiNsxpDo');
add('academic', S, '2021', 'Making a portfolio for grad school and the job search', 'BOITHOK — a student, alumni and faculty group of the University of Asia Pacific, Dhaka.');
add('academic', S, 'Fall 2020', '“Space to Breathe: George Floyd, BLM Plaza and the Monumentalization of Divided American Urban Landscapes”', 'Graduate Seminar — Globalization, Citizenship, and Education, Elliott School of International Affairs, George Washington University, Washington DC.', 'https://www.tandfonline.com/doi/full/10.1080/00131857.2020.1795980');
add('academic', S, 'Fall 2020', 'Graduate Seminar LA 515: History of Modern Landscape', 'UIUC.');
add('academic', S, 'Summer 2020', '“Portfolio — How and Why”', 'BOITHOK, University of Asia Pacific, Dhaka.');
add('academic', S, 'Summer 2020', '“Architecture Pathways in Bangladesh and Beyond: A Talk with Nubras Samayeen”', 'ContextBD.', 'https://contextbd.com/?s=Nubras');
add('academic', S, 'Summer 2020', '“Towards a New Normal: Rethinking Architecture and Urbanism in the Pandemic World”', 'Symposium organized by Bangladeshi Architects in Australia, by ContextBD.', 'https://contextbd.com/events/event/towards-new-normal-rethinking-architecture-urbanism-pandemic-world/');
add('academic', S, '2019', 'Applying for fellowships (focus on AAUW)', 'Graduate College Fellowship & Grant Competitions, University of Illinois.');
add('academic', S, 'Fall + Spring 2019', 'Alternative Urbanisms', 'Graduate Seminar, Design & Construction Future, UIUC.');
add('academic', S, 'Spring 2019', '“An Architecture of the Land”: Louis I. Kahn’s Work in Dhaka, Bangladesh', 'CSAMES, UIUC.');
add('academic', S, 'Fall 2018', 'Subaltern Urbanism: A Cellular City — Korail, Dhaka, Bangladesh', 'Erlanger House Series, UIUC.');
add('academic', S, 'Fall 2016', 'Pohela Boishakh Festival — Reinvention of Tradition and Creation of a National Identity of Bangladesh', 'CSAMES, UIUC.');
add('academic', S, 'Spring 2016', '“Duality Beyond the Wall”', 'MPCAA Conference, Chicago.');
add('academic', S, 'Spring 2010', 'Think Big', 'Howard University, Washington DC.');
add('academic', S, 'Fall 2009', 'Cellphone Technology and Its Effect on Urbanism', 'Senseable City Lab, Massachusetts Institute of Technology (MIT), Cambridge, MA.');

const G = 'Guest Critic';
add('academic', G, 'Winter 2021', 'Invited Critic, Urban Design Studio', 'TCAUP, University of Michigan, Ann Arbor, MI.');
add('academic', G, 'Fall 2020', 'Invited Critic, Graduate Landscape Architecture', 'University of Cincinnati, OH.');
add('academic', G, 'Fall 2020', 'Invited Critic, 3rd-year Architecture Studio review', 'University of Asia Pacific, Dhaka.');
add('academic', G, 'Fall 2012', 'Invited Juror, 4th-year Urban Design', 'Ryerson University, Toronto, ON.');
add('academic', G, 'Fall 2008', 'Invited Critic, Undergraduate and Graduate Fall Studio', 'Virginia Tech, Washington DC.');
add('academic', G, 'Winter 2007', 'Invited Critic, Undergraduate and Graduate Fall Landscape Studio', 'Rhode Island School of Design (RISD), RI.');

const SV = 'Services';
add('academic', SV, '2020/21', 'Ph.D. Students’ Representative', 'Department of Landscape Architecture, UIUC.');
add('academic', SV, '2020/21', 'Lecture Committee — Students’ Representative', 'Department of Landscape Architecture, UIUC.');
add('academic', SV, '2020', 'Community Leadership and Housing Aid', 'Orchard Downs Family Housing, UIUC.');
add('academic', SV, '2010 – 2012', 'Committee work, Howard University, Washington DC',
  'Lecture committee (invited speakers from practice); library committee (selected and purchased books); accreditation (NCARB) committee; organized the study-abroad program to South Asia.');
add('academic', SV, '2010', 'Selected to present at Pecha Kucha', 'ARCC Conference, Howard University, DC.');

const AF = 'Affiliation';
for (const a of [
  'SAH — Society of Architectural Historians',
  'NOMA — The National Organization of Minority Architects',
  'ASLA — The American Society of Landscape Architects',
  'Associate AIA — American Institute of Architects',
  'APA — American Planning Association',
  'IAB — Institute of Architects Bangladesh (and IAB Canada Chapter)',
  'GAHTC — Global Architectural History Teaching Collaborative, MIT',
  'USGBC — United States Green Building Council',
]) add('academic', AF, '', a);
add('academic', AF, '', 'LEED AP, USGBC');
add('academic', AF, '', 'Certified by the Unit for Criticism & Interpretive Theory, University of Illinois', '', 'https://criticism.illinois.edu/spotlight/student/nubras-samayeen');

const R = 'Research';
add('academic', R, '2014 – 2023', 'Louis Kahn, landscape and national identity',
  'Primary source research in several archives, including Kahn’s drawings and models at the University of Pennsylvania’s Louis I. Kahn Archive; field observation and spatial analysis of Kahn’s work in Dhaka, India and the USA; study of scholarship on Kahn’s landscape, national identity and modernism.');
add('academic', R, '2004 – 2012', 'Cell phones and their effect on urban spaces',
  'Surveys and interviews in informal settlements of Dhaka; spatial analysis of urban spaces. Presented at Professor Carlo Ratti’s Senseable City Lab, MIT.');

// ---------- PUBLICATIONS ----------
const J = 'Journal', B = 'Book Chapter', N = 'News Paper', O = 'Other Writing';
add('publications', J, '2023', '“Construction of a National Identity in the Postcolonial Era: Louis Kahn’s National Assembly Building Complex.”', 'Landscape Research Record, No. 11, Council of Educators in Landscape Architecture (CELA).', 'https://thecela.org/wp-content/uploads/LRR11.pdf');
add('publications', J, '2021', '“Re-Constructing ’71: The Visual Landscape of Bangladeshi Nationalism Now.”', 'Südasien-Chronik — South Asia Chronicle, Südasien-Seminar der Humboldt-Universität zu Berlin.', 'https://edoc.hu-berlin.de/bitstream/handle/18452/22994/05%20-%20Focus%20-%20Samayeen,%20Nubras%20-%20Re-Constructing%2071%20Now.pdf?sequence=1');
add('publications', J, '2020', '“Space to Breathe: George Floyd, BLM Plaza and the Monumentalization of Divided American Urban Landscapes.”', 'With Adrian Wong & Cameron McCarthy. Educational Philosophy and Theory, Taylor and Francis. Republished in Revista Enfoques Educacionales 17, no. 2 (2020): 73–88.', 'https://www.tandfonline.com/doi/full/10.1080/00131857.2020.1795980');
add('publications', J, '2019', '“An Intersection: Water in Louis Kahn’s Landscape.”', 'ARCC Conference Repository, 1(1).', 'https://www.arcc-journal.org/index.php/repository/article/view/606/480');
add('publications', J, '2012', '“Cellular City.”', 'Asian Mode: Slum Lab Asian Model, Edition 7, Spring 2012.');
add('publications', J, '2011', '“The Embodiment of Cellular Technology, Informal Sector & Transformation in Urban Spaces.”', 'CITY Conference, Simon Fraser University, Canada.');
add('publications', B, '2021', '“Post-71: Photographic Ambivalences, Archives, and the Construction of a National Identity of Bangladesh.”', 'In Film, Media, and Representation in Postcolonial South Asia, pp. 98–118. Routledge India.', 'https://www.taylorfrancis.com/chapters/edit/10.4324/9781003167655-9/post-71-nubras-samayeen');
add('publications', B, '2020', '“A Tale of Two Cities: Dhaka’s Urban Imaginary in 21st Century.”', 'In Spaces of New Colonialism: Reading Schools, Museums and Cities in the Tumult of Globalization, eds. Bulut, Goel, Sanya, Desai, Crichlow and McCarthy. New York: Peter Lang.', 'https://www.peterlang.com/document/1056620');
add('publications', B, '2016', '“The Cultural Landscape of Pohela Boishakh Festival and the Making of a National Identity of Bangladesh.”', 'With Sharif Imon. In Cultural Landscapes of South Asia, eds. Kapila Silva and Amita Sinha. Routledge.', 'https://www.taylorfrancis.com/chapters/edit/10.4324/9781315670041-21/cultural-landscape-pohela-boishakh-festival-making-national-identity-bangladesh-nubras-samayeen-sharif-shams-imon');
add('publications', N, '2020', '“Rethinking Dhaka’s Urbanism: A Child’s World in a Manmade City.”', 'With M. Monsur. The Daily Star, Dhaka.', 'https://www.thedailystar.net/in-focus/news/rethinking-dhakas-urbanism-childs-world-manmade-city-1921905');
add('publications', N, '2020', '“An Urban Demise on Its Way: How Can We Stop It?”', 'The Daily Star, Dhaka, March 23, 2020.', 'https://www.thedailystar.net/in-focus/news/urban-demise-its-way-how-can-we-stop-it-1884559');
add('publications', N, '2020', '“Spaces of Ambivalence.”', 'The Daily Star, Dhaka.', 'https://www.thedailystar.net/opinion/news/spaces-ambivalence-1875913');
add('publications', N, '2013', '“A Little Piece of Pohela Baishakh.”', 'The Daily Star, Dhaka.', 'http://www.thedailystar.net/news/a-little-piece-of-pahela-baishakh-in-toronto');
add('publications', O, '2022', '“A Landscape of 1971: Museums, Memories, and Aesthetics of a National Identity.”', 'MEMORY 500, Take On Art.', 'https://takeonartmagazine.com/');
add('publications', O, '2019', '“A Necropolitical Landscape: Life and Death in Great American Cities.”', 'With Cameron McCarthy. A response to Ananya Roy’s lecture for KRITIK, Unit for Criticism, University of Illinois.', 'https://unitforcriticism.wordpress.com/2019/03/14/racial-banishment-a-postcolonial-critique-of-the-urban-condition-in-america-a-lecture-by-ananya-roy-ucla-response-by-nubras-samayeen-landscape-architecture-and-prof-cameron-mccarth/');
add('publications', O, '2013', '“A Flâneur’s Day: Toronto vs Rotterdam — A Museum of Architecture.”', 'Profile 13, Architects Shaping Cities, Ontario Association of Architects.');

// ---------- PROFESSIONAL EXPERIENCE ----------
const P = 'Practice';
add('professional', P, '2018 – Present', 'Partner Architect, Reincarnation Ltd, Dhaka, Bangladesh', 'Advisor and project-based partner at a design consultancy and construction office.', 'http://www.reincarnation-bd.com/team');
add('professional', P, '2009', 'Junior Architect Intern, Shalom Baranes Associates, Washington DC', 'Worked on CCDC, an urban complex, with the Foster + Partners team. Construction drawings.');
add('professional', P, '2006 – 2009', 'Junior Urban Designer, Zimmer Gunsul Frasca (ZGF), Washington DC',
  'Washington DC Streetcar; Anacostia Redevelopment; Maryland Gateway with WMATA; Dana-Farber Cancer Institute, Harvard; National Institutes of Health (NIH), Maryland; Memorial Sloan Kettering Cancer Center, New York; Columbia Heights Redevelopment, Washington DC.');
add('professional', P, '2004 – 2006', 'Junior Urban Designer, Beyer Blinder Belle Architects & Planners LLP, New York', 'Including the Princeton University Master Plan.');
add('professional', P, '2004', 'Architect Intern, HOK, New York');
add('professional', P, '2002 / 2003', 'Spring Internship, Eisenman Architects, New York');

// ---------- ACHIEVEMENTS ----------
const AW = 'Awards', GR = 'Grants', HO = 'Honors', DA = 'Design Awards';
add('achievements', AW, '2023', 'Best Research Award, CELA 2023 (student category)');
add('achievements', AW, '2016', 'Natalie Albert Prize — Best Landscape Architecture History Paper, UIUC');
add('achievements', AW, '2018', 'George and Dorothy Fiel Travel Award', 'Department of Landscape Architecture, UIUC.');
add('achievements', AW, '2018', 'Kennedy Travel Award', 'Department of Landscape Architecture, UIUC.');
add('achievements', GR, '2023', 'Nicholson Fellowship', 'To study at the School of Criticism and Theory, Cornell University, Summer 2023.');
add('achievements', GR, '2023', 'Conference Travel Fellowship', 'Graduate College, UIUC.');
add('achievements', GR, '2022', 'Dissertation Completion Fellowship', 'Graduate College, UIUC.');
add('achievements', GR, '2022', 'Conference Travel Fellowship', 'Department of Landscape Architecture, UIUC.');
add('achievements', GR, '2020/21', 'HRI Graduate Fellowship', 'Humanities Research Institute (formerly IPRH), UIUC.', 'https://www.iprh.illinois.edu/people/current-fellows');
add('achievements', GR, '2018', 'AAUW International Fellowship', 'American Association of University Women.', 'https://blogs.illinois.edu/view/6397/673522');
add('achievements', GR, '2018', 'Dumbarton Oaks Summer Workshop Fellowship (international competition)', 'Harvard University, Washington DC.');
add('achievements', GR, '2018', 'Illinois Conference Travel Grant and Illinois Dissertation Travel Grant', 'UIUC.');
add('achievements', GR, '2014 – 15', 'Bellafiore Fellowship', 'Department of Landscape Architecture, UIUC.');
add('achievements', GR, '2001 – 2003', 'Henry Moore Fellowship', 'TCAUP, University of Michigan.');
add('achievements', HO, '2022', 'Finalist, Graham Foundation research award');
add('achievements', HO, '2019', 'Certificate, Unit for Criticism and Interpretive Theory, UIUC', '', 'https://criticism.english.illinois.edu/students/recently-certified-students');
add('achievements', HO, '2018 – 2019', 'Teachers Ranked as Excellent (ICES), UIUC');
add('achievements', HO, '2018', 'Shortlisted, Kate Neal Kinley Memorial Fellowship (nationwide competition)');
add('achievements', HO, '2002', 'Travel Scholarship, Prague Studio', 'TCAUP, University of Michigan.');
add('achievements', HO, '2001 – 2003', 'Women’s Scholarship and Merit Scholarship (2001, 2002, 2003)', 'University of Michigan.');
add('achievements', HO, '1995 – 2001', 'University Merit Scholarship, Government of Bangladesh', 'BUET, Dhaka.');
add('achievements', HO, '1998 – 1999', 'Sharfuddin Scholarship', 'BUET, Dhaka.');
add('achievements', DA, '2021', 'Winner (in team), Reimagining Canada’s Main Streets', 'Canadian Urban Institute, Canada.', 'https://bringbackmainstreet.ca/msdc-submissions/reimagining-canadas-main-streets');
add('achievements', DA, '2017', 'Runner-up (team lead), Designing Future Legacies of Canada — 150 Years, Toronto', '', 'https://www.thesitemagazine.com/competition');
add('achievements', DA, '2011', 'Winner, AIA|DC Unbuilt International Design Competition, Washington DC');
add('achievements', DA, '2010', '1st Prize, Swiss International Competition', 'Foreign Architects Switzerland.', 'http://faszine.blogspot.com/');
add('achievements', DA, '2010', 'Led the student team, USGBC Student Competition', 'Howard University, Washington DC.');
add('achievements', DA, '2007, 2008, 2009', 'Winner, Natural Talent Design Competition', 'USGBC, National Capital Region.');
add('achievements', DA, '2004', 'Nominated for the SOM Travel Fellowship', 'University of Michigan, Ann Arbor.');

// ---------- EXHIBITIONS ----------
const X = 'Exhibitions';
add('exhibitions', X, '2017', 'Designing Future Legacies of Canada — 150 Years', 'Toronto, Canada.');
add('exhibitions', X, '2016', 'Photographs selected for exhibition', 'Illinois Board of Higher Education, Illinois.');
add('exhibitions', X, '2011', 'AIA|DC Unbuilt International Design Competition', 'AIA, Washington DC.');
add('exhibitions', X, '2010', 'DE+ Re-Constructing Islam', 'AA, London, England, and SHoP Architects, New York.');
add('exhibitions', X, '2003', 'Glimpses of Bengal — photography exhibition', 'University of Michigan.');
add('exhibitions', X, '2003', 'Fleeting Urbanism — photography exhibition', 'University of Michigan.');
add('exhibitions', X, '2002', 'Defenestrating Praha — photography exhibition', 'University of Michigan.');
add('exhibitions', X, '1997, 1998', 'Photographer of the Month', 'Bangladesh Photographic Society (BPS), Dhaka.');

export default E;
