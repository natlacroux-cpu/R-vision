/* Compléments de cours de Première : notions contextualisées par chapitre.
   Ces fiches sont des supports de révision à confronter au cours du professeur et au programme suivi. */
(()=> {
const N={
maths:{
'Vocabulaire, logique et algorithmique':[
['Réciproque et contraposée','La réciproque de « si P alors Q » est « si Q alors P » ; elle n’est pas automatiquement vraie. La contraposée est « si non Q alors non P » et elle est logiquement équivalente à l’implication initiale.'],
['Ensemble de définition','L’ensemble de définition regroupe les valeurs de x pour lesquelles l’expression de la fonction a un sens. Il faut notamment exclure les dénominateurs nuls et vérifier les conditions des racines carrées ou logarithmes lorsqu’ils interviennent.'],
['Invariant de boucle','Un invariant est une propriété vraie avant et après chaque passage d’une boucle. Il permet de justifier qu’un algorithme conserve une propriété et, avec une condition d’arrêt, d’établir son résultat.']],
'Suites numériques':[
['Terme général','Le terme général uₙ donne directement la valeur de la suite au rang n. Une formule explicite évite de calculer tous les termes précédents ; une définition par récurrence demande de connaître un terme initial.'],
['Raison et quotient','La raison r d’une suite arithmétique est la différence constante uₙ₊₁−uₙ. Le quotient q d’une suite géométrique est le rapport constant uₙ₊₁/uₙ lorsque le dénominateur est non nul.'],
['Évolution en pourcentage','Une hausse de t % correspond à multiplier par 1+t/100 ; une baisse de t % correspond à multiplier par 1−t/100. Des évolutions successives se composent en multipliant leurs coefficients multiplicateurs.']],
'Polynômes du second degré':[
['Forme canonique','La forme a(x−α)²+β fait apparaître le sommet S(α;β). Elle permet de lire immédiatement le minimum si a>0 ou le maximum si a<0.'],
['Discriminant nul ou négatif','Si Δ=0, le trinôme possède une racine double et garde le signe de a sauf en cette racine. Si Δ<0, il ne s’annule jamais et garde partout le signe de a.'],
['Factorisation et signe','Lorsque les racines x₁ et x₂ existent, ax²+bx+c=a(x−x₁)(x−x₂). Cette écriture permet de résoudre une inéquation en étudiant le signe de chaque facteur.']],
'Dérivation et variations':[
['Nombre dérivé','f′(a) est la limite du taux de variation lorsque le second point se rapproche du point d’abscisse a. Il représente la pente de la tangente et le taux de variation instantané.'],
['Règles de dérivation','La dérivée d’une somme est la somme des dérivées ; (ku)′=ku′ ; (uv)′=u′v+uv′. Pour une composée simple, on utilise notamment (u²)′=2uu′.'],
['Extremum local','Un extremum local est une valeur maximale ou minimale au voisinage d’un point. Un changement de signe de f′ permet de repérer un maximum ou un minimum ; f′(a)=0 seul ne suffit pas.']],
'Fonction exponentielle':[
['Relation fonctionnelle','Pour tous réels a et b, e^(a+b)=e^a×e^b. On en déduit e^(a−b)=e^a/e^b et e^(−a)=1/e^a.'],
['Équation exponentielle','Comme la fonction exponentielle est strictement croissante et injective, e^u=e^v équivaut à u=v. Pour comparer deux exponentielles, on peut donc comparer leurs exposants.'],
['Croissance exponentielle','La fonction exponentielle est positive, strictement croissante et égale à sa propre dérivée. Elle modélise des évolutions dont le taux de croissance est proportionnel à la quantité présente.']],
'Trigonométrie':[
['Radian','Le radian mesure un angle par le rapport entre la longueur de l’arc et le rayon. Un tour complet vaut 2π radians, un demi-tour π et un quart de tour π/2.'],
['Valeurs remarquables','Les angles 0, π/6, π/4, π/3 et π/2 possèdent des valeurs exactes usuelles pour sinus et cosinus. Elles se retrouvent grâce au cercle trigonométrique et aux triangles remarquables.'],
['Équations trigonométriques','Sinus et cosinus sont périodiques de période 2π. Une solution trouvée sur le cercle doit être complétée par les angles qui lui sont égaux modulo 2π dans l’intervalle demandé.']],
'Vecteurs et produit scalaire':[
['Orthogonalité','Deux vecteurs non nuls sont orthogonaux si leur produit scalaire est nul. Cette propriété permet de démontrer qu’un triangle est rectangle ou que deux droites sont perpendiculaires.'],
['Norme d’un vecteur','La norme ||u|| est la longueur du vecteur. En coordonnées, ||u||=√(x²+y²), et u·u=||u||².'],
['Projection et angle','Le produit scalaire u·v=||u||||v||cos(θ) relie les longueurs et l’angle entre les vecteurs. Son signe indique si l’angle est aigu, droit ou obtus.']],
'Géométrie repérée':[
['Coordonnées d’un vecteur','Si A(xA;yA) et B(xB;yB), alors AB=(xB−xA;yB−yA). Les coordonnées du vecteur se calculent en faisant arrivée moins départ.'],
['Colinéarité','Deux vecteurs du plan sont colinéaires si leurs coordonnées sont proportionnelles, ou si leur déterminant est nul. Cela permet de prouver que trois points sont alignés ou que deux droites sont parallèles.'],
['Équation de droite','Une droite non verticale peut s’écrire y=mx+p : m est le coefficient directeur et p l’ordonnée à l’origine. Une équation cartésienne ax+by+c=0 convient aussi aux droites verticales.']],
'Probabilités conditionnelles et indépendance':[
['Arbre pondéré','Dans un arbre, les probabilités des branches issues d’un même nœud ont une somme égale à 1. La probabilité d’un chemin est le produit des probabilités inscrites sur ses branches.'],
['Formule des probabilités totales','Si B₁,…,Bₙ forment une partition, P(A)=ΣP(A∩Bᵢ)=ΣP(Bᵢ)P(A|Bᵢ). Elle permet de calculer une probabilité en séparant plusieurs cas.'],
['Indépendance et conditionnement','A et B sont indépendants lorsque P(A∩B)=P(A)P(B). Si P(B)>0, cela équivaut à P(A|B)=P(A) : savoir que B est réalisé ne change pas la probabilité de A.']],
'Variables aléatoires':[
['Loi de probabilité','La loi associe à chaque valeur possible xᵢ la probabilité P(X=xᵢ). Toutes les probabilités sont positives ou nulles et leur somme vaut 1.'],
['Espérance','E(X)=ΣxᵢP(X=xᵢ) est la moyenne théorique des valeurs sur un grand nombre de répétitions. Elle ne garantit pas que cette valeur sera obtenue lors d’une seule expérience.'],
['Dispersion','V(X)=Σ(xᵢ−E(X))²P(X=xᵢ)=E(X²)−E(X)² mesure la dispersion. L’écart-type σ(X)=√V(X) donne une mesure dans la même unité que X.']]
},
francais:{
'La poésie du XIXe au XXIe siècle':[
['Versification','La versification étudie les vers, les strophes, les mètres, les rimes et les rythmes. Un alexandrin compte traditionnellement douze syllabes, avec des règles de diction à prendre en compte.'],
['Rythme et enjambement','Le rejet place au début d’un vers un élément bref lié syntaxiquement au vers précédent ; le contre-rejet le place à la fin. Ces ruptures attirent l’attention et modifient le rythme.'],
['Registres poétiques','Le lyrisme exprime une sensibilité personnelle ; l’élégie développe la plainte ou la mélancolie ; le registre épique amplifie les actions et les personnages. Un même poème peut mêler plusieurs registres.']],
'La littérature d’idées du XVIe au XVIIIe siècle':[
['Humanisme et Lumières','L’humanisme valorise l’éducation, les savoirs et la dignité humaine. Les Lumières défendent l’usage critique de la raison, la diffusion des connaissances et la remise en question des pouvoirs arbitraires.'],
['Convaincre, persuader, délibérer','Convaincre mobilise des arguments logiques ; persuader cherche à toucher les émotions ; délibérer confronte plusieurs positions pour examiner une question.'],
['Satire et apologue','La satire critique les travers d’une personne ou d’une société, souvent par le ridicule. L’apologue est un récit bref qui transmet indirectement une leçon ou une réflexion.']],
'Le roman et le récit du Moyen Âge au XXIe siècle':[
['Ordre et rythme du récit','Une analepse revient sur un événement antérieur ; une prolepse annonce un événement futur. Sommaire, scène, pause et ellipse modifient la vitesse du récit.'],
['Personnage et caractérisation','Le personnage se construit par son portrait physique et moral, ses paroles, ses actes et le regard des autres. Son évolution peut révéler les enjeux sociaux ou psychologiques du roman.'],
['Réalisme et point de vue','Le réalisme cherche un effet de vraisemblance par les détails concrets et les milieux sociaux. Le point de vue narratif organise les informations auxquelles le lecteur a accès.']],
'Le théâtre du XVIIe au XXIe siècle':[
['Comédie et tragédie','La comédie met en scène des conflits souvent résolus et peut critiquer les comportements par le rire. La tragédie confronte les personnages à des conflits graves, à la fatalité ou à des passions destructrices.'],
['Conflit dramatique','Le conflit naît d’objectifs incompatibles entre personnages ou entre un personnage et la société. Il fait progresser l’action et peut être révélé par les répliques, les silences et les gestes.'],
['Mise en scène','Décor, lumière, costumes, déplacements, rythme et jeu des acteurs construisent une interprétation. Une même pièce peut produire des effets différents selon la mise en scène.']],
'Contraction de texte et essai':[
['Thèse et progression','La contraction doit conserver la thèse, les arguments essentiels, les étapes du raisonnement et les nuances du texte source, sans ajouter d’opinion personnelle.'],
['Reformulation fidèle','Il faut remplacer le vocabulaire et les structures du texte par ses propres formulations tout en conservant exactement le sens. Les exemples secondaires peuvent être condensés.'],
['Essai argumenté','Un essai répond à une question par une position nuancée, des arguments hiérarchisés et des exemples précis. Chaque paragraphe doit contribuer à la réponse et comporter une explication.']],
'Commentaire et dissertation':[
['Analyse linéaire et commentaire','L’analyse linéaire suit le texte dans son ordre ; le commentaire organise les observations par axes. Dans les deux cas, chaque interprétation doit s’appuyer sur des procédés précis.'],
['Introduction et problématique','L’introduction situe le texte ou l’œuvre, présente l’enjeu et formule une problématique claire. Le développement répond progressivement à cette question et la conclusion dresse un bilan.'],
['Argument et exemple littéraire','En dissertation, un argument explique une idée ; un exemple tiré d’une œuvre l’illustre et doit être analysé. Une simple référence à un titre ne suffit pas.']]
},
anglais:{
'Identités et échanges':[
['Belonging','Belonging means feeling accepted as part of a family, community or country. It can be shaped by language, memories, citizenship and shared experiences.'],
['Migration and integration','Migration is the movement of people from one place to another. Integration describes participation in a new society while keeping the possibility of maintaining one’s cultural identity.'],
['Cultural diversity','Cultural diversity refers to the coexistence of different languages, beliefs and traditions. It can encourage creativity and mutual understanding, but discrimination may create tensions.']],
'Diversité et inclusion':[
['Equality and equity','Equality means giving everyone the same rights or treatment. Equity takes different needs and obstacles into account to make opportunities fairer.'],
['Stereotype and prejudice','A stereotype is an oversimplified belief about a group; prejudice is a preconceived judgement. Both can lead to discrimination when they influence behaviour or decisions.'],
['Representation','Representation concerns who is visible and heard in media, institutions and culture. Diverse representation can challenge stereotypes and make experiences more widely recognised.']],
'Art et pouvoir':[
['Censorship','Censorship is the control or suppression of information and artistic expression. Governments or other powerful groups may use it to limit criticism or protect an official narrative.'],
['Protest art','Protest art uses images, music, literature or performance to question authority, expose injustice and mobilise audiences. Its impact depends on context and reception.'],
['Soft power','Soft power is the ability to influence others through attraction, culture, values and ideas rather than coercion or military force.']],
'Innovations scientifiques et responsabilité':[
['Breakthrough','A breakthrough is an important discovery or advance that changes what people can do or understand. Its benefits and risks must be assessed in context.'],
['Ethical issue','An ethical issue raises questions about what is fair, responsible or harmful. Scientific innovation may require balancing progress, privacy, safety and equality.'],
['Evidence-based decision','An evidence-based decision relies on reliable data, methods and critical evaluation rather than rumours or unsupported claims.']],
'L’être humain et la nature':[
['Biodiversity','Biodiversity is the variety of living organisms, genes and ecosystems. It supports food systems, pollination, clean water and the resilience of natural environments.'],
['Sustainability','Sustainability means meeting present needs while preserving the ability of future generations to meet theirs. It involves environmental, social and economic choices.'],
['Climate change','Climate change refers to long-term shifts in temperatures and weather patterns. Human greenhouse-gas emissions are the main driver of current global warming.']],
'Axe propre à l’aire anglophone':[
['Commonwealth','The Commonwealth is a voluntary association of independent countries, many of which have historical links with the British Empire. Its members have diverse political systems and societies.'],
['Postcolonial legacy','A postcolonial legacy is the lasting influence of colonial rule on language, borders, institutions, inequalities and cultural identities.'],
['Multicultural society','A multicultural society includes communities with different cultural backgrounds. Public debate often concerns inclusion, shared values and equal participation.']]
},
llcer:{
'Imaginaires':[
['Dystopia','A dystopia depicts an oppressive or deeply flawed society, often exaggerating present-day problems to warn readers about possible futures.'],
['Myth and retelling','A myth is a traditional story explaining beliefs or origins. A retelling adapts an older narrative to question values or speak to a new audience.'],
['Narrative voice','Narrative voice is the perspective and style through which a story is told. First-person narration can create intimacy but may offer a limited or unreliable account.']],
'Rencontres':[
['Otherness','Otherness describes the way individuals or groups are presented as different from a dominant norm. Literature can reinforce or challenge such representations.'],
['Cross-cultural encounter','A cross-cultural encounter brings people with different references into contact. It can produce curiosity, misunderstanding, negotiation or new forms of identity.'],
['Exile and displacement','Exile is forced or chosen separation from one’s homeland; displacement is movement away from a usual place of residence. Both can affect memory and belonging.']],
'Savoirs, création et innovation':[
['Scientific progress','Scientific progress results from observation, experimentation, debate and the revision of explanations. It can transform societies but also raise ethical questions.'],
['Intellectual property','Intellectual property protects creations and inventions through legal rights. Debates concern the balance between rewarding creators and sharing knowledge.'],
['Digital culture','Digital culture includes practices and works shaped by networked technologies. It changes how information is created, distributed, accessed and evaluated.']],
'Représentations':[
['Point of view','Point of view determines whose experience or interpretation is presented. Comparing perspectives can reveal bias, power relations and missing voices.'],
['Representation and power','Representations shape how people and places are perceived. They may legitimise dominant narratives or give visibility to marginalised experiences.'],
['Visual literacy','Visual literacy is the ability to interpret images by considering composition, symbols, framing, audience and context rather than treating an image as neutral.']],
'Faire société':[
['Social contract','The social contract is the idea that political authority and social rules are justified through an agreement, explicit or implicit, among members of a society.'],
['Civil rights','Civil rights protect individuals against unequal treatment and guarantee participation and freedoms. Their scope and enforcement can change through laws and social movements.'],
['Collective memory','Collective memory is the way groups select, transmit and reinterpret accounts of the past through education, monuments, ceremonies and cultural works.']],
'Environnements en mutation':[
['Environmental justice','Environmental justice examines how environmental harms and resources are distributed. Vulnerable communities may face greater exposure to pollution and climate risks.'],
['Anthropocene','The Anthropocene is a proposed term for an era in which human activities have become a major influence on Earth systems; its formal geological status is debated.'],
['Adaptation and mitigation','Mitigation reduces the causes of climate change, especially greenhouse-gas emissions. Adaptation prepares societies and ecosystems for impacts that can no longer be avoided.']]
},
histoire:{
'L’Europe face aux révolutions (1789-1848)':[
['Souveraineté nationale','La souveraineté nationale affirme que le pouvoir appartient à la nation et non au seul monarque. Elle transforme la légitimité politique et inspire les constitutions révolutionnaires.'],
['Restauration et ordre européen','Après 1815, les puissances réunies au congrès de Vienne cherchent à rétablir l’équilibre européen et les dynasties. Les idées libérales et nationales continuent cependant de circuler.'],
['Printemps des peuples','Les révolutions de 1848 mêlent revendications libérales, sociales et nationales. Elles contestent les monarchies et les empires, avec des résultats variables selon les territoires.']],
'La France dans l’Europe des nationalités (1848-1871)':[
['Deuxième République','Proclamée en 1848, elle instaure le suffrage universel masculin et abolit l’esclavage dans les colonies françaises. Les tensions sociales et politiques fragilisent rapidement le régime.'],
['Second Empire','Napoléon III établit un régime autoritaire en 1852, puis celui-ci évolue vers davantage de libéralisme. Modernisation économique et politique extérieure transforment la France.'],
['Unifications nationales','L’unité italienne et l’unité allemande se réalisent par des mouvements politiques, diplomatiques et militaires. Elles modifient profondément l’équilibre des puissances en Europe.']],
'La IIIe République avant 1914':[
['Installation du régime','Après la défaite de 1870 et la crise de 1871, la République s’installe progressivement. Les lois constitutionnelles de 1875 organisent durablement les institutions républicaines.'],
['Culture républicaine','L’école laïque, gratuite et obligatoire, les symboles nationaux et les libertés publiques contribuent à diffuser une culture républicaine, sans faire disparaître les oppositions.'],
['Affaire Dreyfus','L’affaire Dreyfus révèle l’antisémitisme, les tensions entre armée et justice et les divisions politiques. La mobilisation des intellectuels et de l’opinion devient un moment important de la vie républicaine.']],
'La Première Guerre mondiale':[
['Guerre totale','La guerre mobilise soldats, économies, industries, sciences et populations civiles. Les États organisent la production, la propagande et l’encadrement des sociétés.'],
['Expérience combattante','Les soldats connaissent violence de masse, artillerie, tranchées, blessures et conditions de vie difficiles. Les expériences varient selon les fronts, les périodes et les individus.'],
['Génocide des Arméniens','En 1915-1916, les autorités ottomanes organisent des déportations et massacres de masse contre les Arméniens. Cet événement est reconnu comme un génocide par de nombreux États et historiens.']],
'La fin des empires européens':[
['Traités de paix','Les traités de 1919-1923 redessinent les frontières et organisent de nouveaux États. Ils créent aussi des frustrations et des tensions durables.'],
['Révolutions russes','En 1917, deux révolutions renversent le régime impérial puis le gouvernement provisoire. Les bolcheviks prennent le pouvoir en octobre et engagent la construction d’un nouvel État.'],
['Mandats et décolonisation','La disparition de l’Empire ottoman conduit à des mandats confiés à la France et au Royaume-Uni. Les aspirations nationales et les contestations de la domination européenne se renforcent.']],
'L’industrialisation et ses transformations':[
['Industrialisation','L’industrialisation correspond à l’essor de la production mécanisée et de l’usine, d’abord dans certains secteurs et régions. Elle s’appuie sur les énergies, les capitaux, les innovations et les marchés.'],
['Urbanisation et société','L’industrialisation accélère l’urbanisation et transforme les conditions de travail, les mobilités et les modes de vie. Elle contribue à l’essor du monde ouvrier et des classes moyennes.'],
['Question sociale','Les conditions de travail et les inégalités suscitent des mobilisations ouvrières, des syndicats et des débats sur la protection sociale. Les réponses politiques évoluent progressivement.']]
},
geo:{
'La métropolisation : un processus mondial différencié':[
['Métropole','Une métropole concentre population, emplois qualifiés, fonctions de commandement, services et infrastructures. Son influence dépasse souvent son agglomération.'],
['Métropolisation','La métropolisation est la concentration croissante des populations et fonctions stratégiques dans les grandes villes. Elle renforce certains centres tout en produisant des inégalités et des spécialisations.'],
['Réseaux et hiérarchies','Les métropoles sont reliées par des flux de capitaux, d’informations, de personnes et de marchandises. Elles forment une hiérarchie mondiale inégale, dominée par quelques grandes villes.']],
'Une diversification des espaces et des acteurs de la production':[
['Chaîne de valeur','La chaîne de valeur regroupe les étapes de conception, fabrication, transport, commercialisation et service d’un produit. Ces étapes peuvent être réparties entre plusieurs pays.'],
['Acteurs de la production','Firmes transnationales, États, sous-traitants, travailleurs et consommateurs participent à l’organisation de la production. Leurs intérêts et leur pouvoir de décision sont inégaux.'],
['Relocalisation et flux','Les entreprises peuvent déplacer ou rapprocher leurs activités selon les coûts, les compétences, les risques et les marchés. Les chaînes de production restent dépendantes des transports et des échanges.']],
'Les espaces ruraux : multifonctionnalité ou fragmentation ?':[
['Multifonctionnalité','Les espaces ruraux cumulent des fonctions agricoles, résidentielles, touristiques, industrielles et environnementales. Leur importance varie selon les régions et les acteurs.'],
['Périurbanisation','La périurbanisation correspond à l’extension de l’habitat et des activités urbaines dans les espaces proches des villes. Elle augmente les mobilités et peut transformer les terres agricoles.'],
['Conflits d’usage','Les conflits d’usage apparaissent lorsque différents acteurs souhaitent utiliser un même espace pour des activités incompatibles ou concurrentes, par exemple agriculture, habitat et protection de la nature.']],
'La Chine : des recompositions spatiales multiples':[
['Littoralisation','La littoralisation concentre populations, industries et échanges sur les littoraux. En Chine, les zones côtières sont fortement intégrées aux échanges mondiaux.'],
['Inégalités territoriales','Les régions littorales, intérieures, urbaines et rurales connaissent des rythmes de développement différents. Les politiques d’aménagement cherchent à réduire certains écarts.'],
['Urbanisation chinoise','La croissance des villes transforme les paysages, les mobilités et les modes de vie. Elle s’accompagne de défis liés au logement, aux transports, à la pollution et aux migrations internes.']]
},
espagnol:{
'Identités et échanges':[
['La identidad','La identidad es la manera en que una persona o un grupo se define y es reconocido. Puede cambiar con la lengua, la familia, la memoria y los encuentros culturales.'],
['La migración','La migración es el desplazamiento de personas entre territorios. Para estudiarla, se analizan las causas, las rutas, las experiencias y las consecuencias sociales.'],
['El mestizaje cultural','El mestizaje cultural es la mezcla y transformación de prácticas, lenguas y tradiciones. Puede enriquecer una sociedad, aunque también puede generar debates sobre pertenencia.']],
'Diversité et inclusion':[
['La discriminación','La discriminación consiste en tratar injustamente a una persona por su origen, género, discapacidad, religión u otra característica. Puede ser individual o institucional.'],
['La igualdad y la equidad','La igualdad reconoce los mismos derechos para todos; la equidad tiene en cuenta las diferencias y los obstáculos para garantizar oportunidades justas.'],
['La inclusión','La inclusión busca que todas las personas puedan participar plenamente en la sociedad, la escuela y el trabajo, sin barreras ni exclusiones.']],
'Art et pouvoir':[
['La censura','La censura limita la difusión de ideas, obras o informaciones. Puede utilizarse para controlar la opinión pública y proteger a quienes ejercen el poder.'],
['El arte comprometido','El arte comprometido denuncia injusticias, defiende causas y provoca reflexión. Puede expresarse mediante la pintura, la literatura, el cine o la música.'],
['La memoria colectiva','La memoria colectiva reúne los recuerdos y relatos que una sociedad transmite sobre su pasado. Los monumentos, las obras y las conmemoraciones participan en su construcción.']],
'Innovations scientifiques et responsabilité':[
['El progreso científico','El progreso científico se basa en la observación, la experimentación y la discusión de resultados. Puede mejorar la vida, pero también plantea riesgos y dilemas éticos.'],
['La inteligencia artificial','La inteligencia artificial permite realizar tareas que requieren análisis de datos o reconocimiento de patrones. Su uso plantea preguntas sobre privacidad, sesgos y responsabilidad.'],
['La responsabilidad ética','La responsabilidad ética consiste en evaluar las consecuencias de una innovación para las personas, la sociedad y el medio ambiente antes de aplicarla.']],
'L’être humain et la nature':[
['La biodiversidad','La biodiversidad es la variedad de especies, genes y ecosistemas. Es esencial para el equilibrio de los medios naturales y para numerosas actividades humanas.'],
['El desarrollo sostenible','El desarrollo sostenible satisface las necesidades actuales sin comprometer las de las generaciones futuras. Combina dimensiones ambientales, sociales y económicas.'],
['El cambio climático','El cambio climático es una modificación duradera del clima. El aumento de los gases de efecto invernadero provocado por las actividades humanas es la causa principal del calentamiento actual.']],
'Axe propre à l’aire hispanophone':[
['La memoria histórica','La memoria histórica estudia cómo una sociedad recuerda los conflictos y las dictaduras. En España y América Latina, los debates sobre memoria y justicia siguen siendo importantes.'],
['La diversidad lingüística','El español convive con lenguas como el catalán, el gallego, el euskera y numerosas lenguas indígenas americanas. La diversidad lingüística forma parte de la identidad de los territorios.'],
['La cooperación','La cooperación entre países permite responder a problemas comunes como la pobreza, las migraciones, la educación y la protección del medio ambiente.']]
},
sciences:{
'Mouvement et interactions':[
['Référentiel','Un référentiel est un objet de référence auquel on associe un repère spatial et une horloge pour décrire un mouvement. La description du mouvement dépend du référentiel choisi.'],
['Vitesse et accélération','La vitesse décrit l’évolution de la position au cours du temps. L’accélération décrit la variation du vecteur vitesse ; elle peut modifier la valeur ou la direction de la vitesse.'],
['Principe d’inertie','Dans un référentiel galiléen, si les forces se compensent, un corps reste au repos ou en mouvement rectiligne uniforme. Une variation du mouvement indique une résultante des forces non nulle.']],
'L’énergie : conversions et transferts':[
['Conservation de l’énergie','L’énergie se transfère et se convertit ; elle ne se crée ni ne disparaît dans un système isolé. Une partie peut être dissipée sous une forme moins facilement utilisable, souvent thermique.'],
['Puissance','La puissance est l’énergie transférée ou convertie par unité de temps : P=E/Δt. Elle s’exprime en watts et permet de comparer la rapidité d’un transfert énergétique.'],
['Rendement','Le rendement est le rapport entre l’énergie utile obtenue et l’énergie reçue. Il est inférieur ou égal à 1 dans un bilan usuel, car des pertes existent.']],
'Ondes et signaux':[
['Fréquence et période','La période T est la durée d’un motif élémentaire ; la fréquence f est le nombre de périodes par seconde. Elles sont liées par f=1/T.'],
['Propagation d’une onde','Une onde transporte de l’énergie et de l’information sans transport global de matière. Sa célérité dépend du milieu et se relie à la longueur d’onde par v=λf.'],
['Signal sonore','La hauteur d’un son dépend principalement de sa fréquence fondamentale ; son intensité est liée à l’amplitude et son timbre à la composition spectrale.']],
'Constitution et transformations de la matière':[
['Atome et ion','Un atome est électriquement neutre avec autant de protons que d’électrons. Un ion est une espèce chargée qui a gagné ou perdu un ou plusieurs électrons.'],
['Transformation chimique','Une transformation chimique réorganise les atomes : les réactifs sont consommés et les produits apparaissent. Les atomes et la charge totale se conservent dans l’équation ajustée.'],
['Quantité de matière','La quantité de matière n se mesure en moles. Elle est reliée au nombre d’entités par N=n×N_A et, pour une solution, à la concentration molaire par n=C×V.']]
},
ses:{
'Comment un marché concurrentiel fonctionne-t-il ?':[
['Concurrence pure et parfaite','Le modèle de concurrence pure et parfaite repose sur atomicité, homogénéité, libre entrée et sortie, transparence et mobilité des facteurs. Il sert de référence théorique, rarement réalisé parfaitement.'],
['Loi de la demande et de l’offre','Toutes choses égales par ailleurs, une hausse du prix réduit généralement la quantité demandée et augmente la quantité offerte. Les autres facteurs peuvent déplacer les courbes.'],
['Surplus','Le surplus du consommateur mesure l’écart entre sa disposition à payer et le prix payé ; celui du producteur mesure l’écart entre le prix reçu et son prix minimal de vente.']],
'Comment les marchés imparfaitement concurrentiels fonctionnent-ils ?':[
['Pouvoir de marché','Une entreprise dispose d’un pouvoir de marché lorsqu’elle peut influencer le prix ou les conditions de vente. Il dépend notamment du nombre de concurrents, des barrières à l’entrée et de la différenciation.'],
['Monopole et oligopole','Un monopole comporte un seul offreur ; un oligopole en comporte quelques-uns. Les décisions de chaque entreprise peuvent dépendre de celles de ses concurrentes.'],
['Différenciation','Les entreprises différencient leurs produits par la qualité, la marque, le service ou la publicité. Cette stratégie réduit la substituabilité et peut renforcer leur pouvoir de marché.']],
'Quelles sont les principales défaillances du marché ?':[
['Externalité','Une externalité est un effet positif ou négatif d’une activité sur un tiers sans compensation par un prix. La pollution est une externalité négative ; la vaccination peut produire des effets positifs.'],
['Bien collectif','Un bien collectif est non rival et non excluable. Ces caractéristiques peuvent conduire à une production insuffisante par le marché et justifier une intervention collective.'],
['Asymétrie d’information','Une asymétrie d’information existe lorsque les parties d’un échange ne disposent pas des mêmes informations. Elle peut provoquer sélection adverse ou aléa moral.']],
'Comment les agents économiques se financent-ils ?':[
['Autofinancement et financement externe','L’autofinancement utilise l’épargne propre de l’agent. Le financement externe fait appel au crédit bancaire ou aux marchés financiers par émission de titres.'],
['Actions et obligations','Une action représente une part du capital d’une entreprise et peut donner droit à un dividende. Une obligation est un titre de dette donnant lieu à des intérêts et à un remboursement selon des conditions prévues.'],
['Taux d’intérêt','Le taux d’intérêt est le prix du crédit ou la rémunération d’un prêt. Il influence le coût de financement, l’épargne et les décisions d’investissement.']],
'Qu’est-ce que la monnaie et comment est-elle créée ?':[
['Fonctions de la monnaie','La monnaie est intermédiaire des échanges, unité de compte et réserve de valeur. Elle facilite les transactions par rapport au troc.'],
['Monnaie fiduciaire et scripturale','La monnaie fiduciaire comprend billets et pièces ; la monnaie scripturale correspond aux dépôts inscrits sur les comptes bancaires et utilisés par les paiements.'],
['Création monétaire','Les banques commerciales créent de la monnaie scripturale lorsqu’elles accordent des crédits. Le remboursement du principal détruit la monnaie correspondante ; la banque centrale encadre le système.']],
'Comment la socialisation contribue-t-elle à expliquer les différences de comportement ?':[
['Socialisation primaire et secondaire','La socialisation primaire se déroule surtout pendant l’enfance, notamment dans la famille et à l’école. La socialisation secondaire se poursuit à l’âge adulte dans le travail, les groupes et les institutions.'],
['Normes et valeurs','Les valeurs sont des idéaux jugés souhaitables ; les normes sont des règles de conduite qui traduisent ces valeurs dans des situations concrètes.'],
['Socialisation différenciée','Les expériences de socialisation varient selon le milieu social, le genre, la génération et les contextes. Elles contribuent à expliquer des pratiques et trajectoires différentes sans les déterminer mécaniquement.']],
'Comment se construisent et évoluent les liens sociaux ?':[
['Sociabilité','La sociabilité désigne les relations et interactions qu’un individu entretient avec les autres. Elle se développe dans la famille, les groupes, les associations, le travail et les espaces numériques.'],
['Solidarité mécanique et organique','La solidarité mécanique repose sur la ressemblance et des croyances communes ; la solidarité organique repose sur la complémentarité et l’interdépendance liées à la division du travail.'],
['Individualisation','L’individualisation renforce l’autonomie des choix personnels, mais ne signifie pas la disparition des liens sociaux. Les formes d’appartenance et de solidarité se transforment.']],
'Quels sont les processus sociaux qui contribuent à la déviance ?':[
['Déviance et norme','La déviance est un comportement qui transgresse une norme sociale. Elle dépend du contexte, des règles en vigueur et de la manière dont le comportement est interprété.'],
['Étiquetage','L’étiquetage est le processus par lequel un individu est désigné comme déviant. Cette qualification peut modifier son identité sociale et ses relations avec les institutions.'],
['Contrôle social','Le contrôle social regroupe les mécanismes formels et informels qui encouragent le respect des normes : lois, sanctions, approbation, réputation et habitudes.']],
'Comment se forme et s’exprime l’opinion publique ?':[
['Opinion publique','L’opinion publique désigne les opinions exprimées ou attribuées à une population sur des questions collectives. Elle est diverse et évolue selon les événements, les médias et les échanges.'],
['Sondage','Un sondage interroge un échantillon pour estimer les opinions d’une population. Sa fiabilité dépend de la méthode d’échantillonnage, de la taille, des questions et de la date.'],
['Agenda médiatique','L’agenda médiatique correspond à l’importance accordée à certains sujets par les médias. La visibilité d’un thème peut influencer les sujets dont le public débat.']],
'Voter : une affaire individuelle ou collective ?':[
['Participation électorale','La participation électorale dépend de ressources, de l’intérêt politique, de l’offre électorale et du contexte. L’abstention peut être intermittente, contrainte ou exprimer une distance à la politique.'],
['Variables du vote','L’âge, le diplôme, la position sociale, la religion, le territoire et les trajectoires peuvent être associés aux choix électoraux, sans déterminer mécaniquement le vote individuel.'],
['Vote et socialisation politique','La socialisation politique transmet des valeurs, des repères et des habitudes de participation. Elle se construit dans la famille, l’école, les groupes et les expériences personnelles.']],
'Comment l’assurance et la protection sociale contribuent-elles à la gestion des risques ?':[
['Risque social','Un risque social est un événement pouvant réduire les revenus ou augmenter les dépenses, comme la maladie, le chômage, la vieillesse ou les charges familiales.'],
['Assurance et mutualisation','L’assurance répartit le coût de risques entre de nombreux cotisants. Chacun verse une prime ou cotisation et peut recevoir une indemnisation si le risque couvert survient.'],
['Protection sociale','La protection sociale regroupe les dispositifs qui protègent contre les risques : assurance sociale, assistance et prestations. Elle repose sur des financements et des principes de solidarité.']],
'Comment lutter contre le chômage ?':[
['Mesure du chômage','Au sens du BIT, un chômeur est sans emploi, disponible pour travailler et en recherche active. Le taux de chômage rapporte le nombre de chômeurs à la population active.'],
['Chômage conjoncturel et structurel','Le chômage conjoncturel est lié à une activité économique insuffisante. Le chômage structurel peut résulter d’inadéquations de compétences, de mobilités, d’institutions ou de transformations durables.'],
['Politiques de l’emploi','Les politiques peuvent soutenir la demande, réduire le coût du travail, améliorer la formation, accompagner les recherches d’emploi ou agir sur les institutions du marché du travail.']]
},
hggsp:{
'Comprendre un régime politique : la démocratie':[
['Souveraineté populaire','La souveraineté populaire signifie que le pouvoir politique tire sa légitimité du peuple. Elle peut s’exprimer directement ou par l’élection de représentants.'],
['État de droit et libertés','Dans un État de droit, les gouvernants sont soumis aux lois, les droits fondamentaux sont protégés et une justice indépendante peut contrôler les décisions publiques.'],
['Démocratie libérale et illibéralisme','Une démocratie libérale associe élections compétitives, pluralisme, libertés et contre-pouvoirs. Un régime illibéral peut conserver des élections tout en affaiblissant les libertés et les contrôles.']],
'Analyser les dynamiques des puissances internationales':[
['Puissance','La puissance est la capacité d’un acteur à agir sur les autres et à défendre ses intérêts. Elle repose sur des ressources économiques, militaires, diplomatiques, technologiques et culturelles.'],
['Hard power et soft power','Le hard power utilise la contrainte économique ou militaire ; le soft power repose sur l’attraction culturelle, les valeurs et l’influence. Les États combinent souvent ces moyens.'],
['Puissance et rivalités','Les puissances coopèrent et s’affrontent pour l’accès aux ressources, aux marchés, aux territoires et aux normes. Leur influence évolue avec les alliances et les transformations mondiales.']],
'Étudier les divisions politiques du monde : les frontières':[
['Frontière','Une frontière délimite un territoire sur lequel s’exerce une souveraineté. Elle peut être matérialisée, contrôlée, ouverte ou contestée.'],
['Fonctions de la frontière','Une frontière sépare, filtre et met en relation. Elle contrôle les circulations, affirme une autorité politique et peut devenir un espace d’échanges ou de tensions.'],
['Délimitation et contestation','Les frontières résultent de processus historiques, juridiques et politiques. Leur tracé peut être contesté lorsque des acteurs revendiquent un territoire ou une ressource.']],
'S’informer : un regard critique sur les sources et modes de communication':[
['Source et fiabilité','Évaluer une source suppose d’identifier son auteur, sa date, son objectif, ses preuves et le contexte de publication. Une information doit être recoupée avec d’autres sources indépendantes.'],
['Désinformation','La désinformation diffuse volontairement des contenus trompeurs pour influencer les perceptions ou les comportements. Elle peut utiliser images sorties de leur contexte, faux comptes et récits émotionnels.'],
['Liberté de la presse','La liberté de la presse permet d’enquêter, de critiquer le pouvoir et d’informer le public. Elle dépend de protections juridiques, du pluralisme et de conditions réelles d’indépendance.']],
'Analyser les relations entre États et religions':[
['Sécularisation','La sécularisation désigne la transformation de la place du religieux dans les sociétés. Elle peut s’accompagner d’une différenciation entre institutions politiques et institutions religieuses.'],
['Laïcité','La laïcité organise la liberté de conscience et la neutralité de l’État à l’égard des religions dans le cadre juridique français. Elle ne signifie pas l’interdiction générale des croyances dans l’espace public.'],
['Religion et pouvoir','Les autorités religieuses et politiques peuvent coopérer, se concurrencer ou s’opposer. Leurs relations varient selon les histoires nationales, les institutions et les contextes sociaux.']]
},
'ens-scient':{
'Une longue histoire de la matière':[
['Nucléosynthèse','Les éléments chimiques se forment par différents processus : nucléosynthèse primordiale après le Big Bang, réactions nucléaires dans les étoiles et événements stellaires violents.'],
['Atome et noyau','Un atome comporte un noyau constitué de protons et de neutrons, entouré d’électrons. Le numéro atomique Z indique le nombre de protons et caractérise l’élément.'],
['Radioactivité','La radioactivité est la transformation spontanée de noyaux instables. La demi-vie est la durée au bout de laquelle la moitié des noyaux radioactifs initiaux se sont désintégrés en moyenne.']],
'Le Soleil, notre source d’énergie':[
['Fusion nucléaire','Dans le cœur du Soleil, des noyaux légers fusionnent pour former des noyaux plus lourds. Une partie de la masse est convertie en énergie selon E=mc².'],
['Rayonnement solaire','Le Soleil émet un rayonnement électromagnétique qui transporte de l’énergie jusqu’à la Terre. La puissance reçue dépend notamment de la distance, de l’angle d’incidence et de l’atmosphère.'],
['Bilan radiatif terrestre','La température moyenne de la Terre dépend de l’énergie solaire absorbée et du rayonnement infrarouge émis. L’atmosphère et les gaz à effet de serre modifient ce bilan.']],
'La Terre, un astre singulier':[
['Eau liquide et habitabilité','La présence durable d’eau liquide à la surface terrestre dépend de la température, de la pression et de la distance au Soleil. L’atmosphère et l’effet de serre contribuent à ces conditions.'],
['Effet de serre','Certains gaz atmosphériques absorbent et réémettent une partie du rayonnement infrarouge terrestre. L’effet de serre naturel rend la Terre habitable ; son renforcement réchauffe le climat.'],
['Biodiversité et évolution','La biodiversité résulte d’une longue histoire évolutive. Mutations, sélection naturelle, dérive génétique et isolement contribuent à la diversité du vivant.']],
'Son et musique, porteurs d’information':[
['Fréquence et hauteur','La fréquence fondamentale d’un son périodique contribue à sa hauteur perçue : une fréquence élevée correspond généralement à un son aigu.'],
['Timbre','Le timbre dépend de la composition en harmoniques et de l’évolution temporelle du son. Il permet de distinguer deux instruments jouant la même note.'],
['Numérisation du son','Un signal analogique peut être numérisé par échantillonnage et quantification. La fréquence d’échantillonnage et le nombre de bits influencent la fidélité et la taille du fichier.']],
'Projet expérimental et numérique':[
['Protocole expérimental','Un protocole décrit le matériel, les étapes, les grandeurs mesurées et les conditions de l’expérience. Il doit permettre de répéter la mesure et de limiter les biais.'],
['Incertitude','Une mesure comporte une incertitude liée à l’instrument, à la méthode et aux variations. Répéter les mesures aide à estimer la dispersion et à discuter la précision.'],
['Modélisation numérique','Un modèle numérique simplifie un phénomène à l’aide de variables et de relations. Il doit être confronté aux données et ses limites doivent être explicitées.']],
'Mathématiques intégrées : données, fonctions et modèles':[
['Statistique descriptive','La moyenne, la médiane, les quartiles et l’écart-type résument une série de données. Le choix de l’indicateur dépend de la distribution et de la question posée.'],
['Corrélation et causalité','Une corrélation indique une association statistique entre deux variables, mais ne prouve pas qu’une variable cause l’autre. Un facteur tiers peut expliquer l’association.'],
['Modèle et fonction','Une fonction relie une variable d’entrée à une variable de sortie. Un modèle est utile s’il décrit suffisamment les données dans son domaine d’utilisation, tout en explicitant ses hypothèses.']]
}
};
window.CURRICULUM_EXPANSIONS=N;
})();