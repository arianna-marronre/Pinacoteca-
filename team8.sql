-- Adminer 5.4.1 MariaDB 10.6.24-MariaDB-ubu2204 dump

SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `Curiosita`;
CREATE TABLE `Curiosita` (
  `id_curiosita` int(11) NOT NULL AUTO_INCREMENT,
  `aneddoto` text NOT NULL,
  `opera_id` int(11) NOT NULL,
  PRIMARY KEY (`id_curiosita`),
  KEY `opera_id` (`opera_id`),
  CONSTRAINT `Curiosita_ibfk_1` FOREIGN KEY (`opera_id`) REFERENCES `Opera` (`id_opera`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `Curiosita` (`id_curiosita`, `aneddoto`, `opera_id`) VALUES
(1,	'Si pensa che Van Gogh abbia dipinto The Starry Night dalla finestra della sua stanza di degenza all’ospedale psichiatrico di Saint-Rémy-de-Provence, ma al tempo gli era proibito dipingere in camera.',	5),
(2,	'Il cipresso, che domina il primo piano in The Starry Night, è spesso visto come un simbolo di morte e immortalità nel lavoro di Van Gogh.',	5),
(3,	'Van Gogh considerava Irises solo uno \"studio\" e non una vera opera finita, motivo per cui non lo firmò.',	6),
(4,	'Irises fu dipinto durante il primo anno di degenza di Van Gogh nella clinica, un periodo in cui poteva dedicarsi al giardinaggio e alla pittura all\'aperto.',	6),
(5,	'Almond Blossoms fu uno dei dipinti preferiti di Van Gogh e fu appeso sopra il letto del fratello Theo e sua moglie Johanna, per celebrare la nascita del loro figlio, Vincent Willem.',	7),
(6,	'La composizione di Almond Blossoms è insolita per l’epoca, influenzata dall’arte giapponese e dalle stampe Ukiyo-e, con rami che sembrano fluttuare su uno sfondo piatto.',	7),
(7,	'Wheatfield with Crows è spesso (erroneamente) considerata la sua ultima opera, a causa della sua drammaticità, ma in realtà dipinse diverse altre opere subito dopo.',	8),
(8,	'Il dipinto Wheatfield with Crows è uno dei pochi in cui Van Gogh ha usato una doppia tela quadrata, un formato inusuale per lui.',	8),
(9,	'The Potato Eaters fu il primo grande \"quadro di figura\" di Van Gogh. Tentò di ricreare le mani rugose e la pelle scura dei contadini, simbolo della loro vita passata a scavare la terra.',	1),
(10,	'Prima di dipingere la versione finale di The Potato Eaters, Van Gogh realizzò diverse litografie e studi preparatori, ossessionato dall\'accuratezza emotiva.',	1),
(11,	'Van Gogh dipinse cinque grandi tele di Girasoli ad Arles. Alcune erano destinate a decorare la \"Casa Gialla\".',	2),
(12,	'Il pigmento \"giallo cromo\" usato per i Girasoli è noto per essere instabile e scurirsi nel tempo, alterando parzialmente la luminosità originale dell\'opera.',	2),
(13,	'Café Terrace at Night è l\'unico dipinto notturno di Van Gogh in cui non usò il nero. I colori scuri sono resi con il blu cobalto e viola.',	3),
(14,	'La posizione delle stelle nel Café Terrace at Night è stata studiata dagli astronomi, i quali hanno confermato che la costellazione del Grande Carro è visibile come rappresentata.',	3),
(15,	'La prima versione di Bedroom in Arles fu danneggiata da un\'inondazione, spingendo Van Gogh a dipingerne una seconda copia in ospedale.',	4),
(16,	'Le tre versioni di Bedroom in Arles si differenziano leggermente per le opere appese alle pareti e per la palette di colori utilizzata.',	4),
(17,	'Esistono due versioni autentiche del Portrait of Dr. Gachet. La prima (quella più famosa) fu venduta a un collezionista privato e non è più esposta pubblicamente dal 1990.',	10),
(18,	'Il dottor Gachet incoraggiò Van Gogh a usare i toni blu cobalto e i verdi acidi, colori spesso associati alla malinconia nell\'arte.',	10),
(19,	'La chiesa in The Church at Auvers è una vera struttura che esiste ancora oggi, ma Van Gogh la dipinse con una deformazione prospettica che ne amplifica il senso di isolamento.',	11),
(20,	'La donna che si vede camminare nel sentiero di The Church at Auvers è stata interpretata come una metafora della solitudine e della ricerca di un senso di appartenenza.',	11),
(21,	'Self-Portrait with Bandaged Ear fu dipinto subito dopo la sua lite con Paul Gauguin, che portò all\'automutilazione a dicembre 1888.',	9),
(22,	'La stampa giapponese sullo sfondo di Self-Portrait with Bandaged Ear raffigura un monte Fuji innevato, un simbolo di purezza e serenità, contrastante con la condizione dell\'artista.',	9),
(23,	'Gli ulivi in Olive Trees with Yellow Sky and Sun vennero dipinti da Van Gogh come soggetti difficili ma stimolanti, paragonando le loro forme contorte a figure umane sofferenti.',	12),
(24,	'Durante il suo soggiorno a Saint-Rémy, Van Gogh dipinse ben 18 tele dedicate agli uliveti, studiandoli in tutte le condizioni di luce e colore.',	12),
(25,	'The Night Café porta la firma di Van Gogh con un \"rosso vivo\" sulla sedia, volendo sottolineare l\'ambiente caotico e sgradevole.',	13),
(26,	'Van Gogh scrisse a Theo riguardo a The Night Café che era uno dei dipinti \"più brutti che abbia mai fatto\", ma riteneva fosse necessario per esprimere il \"terribile potere dell\'uomo\".',	13),
(27,	'Il Periodo di Arles (Periodo 1) è spesso chiamato il \"Periodo della Casa Gialla\" in riferimento alla casa che Van Gogh affittò con l\'intenzione di fondare una comunità di artisti.',	1),
(28,	'Durante il Periodo di Saint-Rémy (Periodo 2), Van Gogh realizzò molte copie di opere di artisti che ammirava, come Millet, come forma di terapia e studio.',	2),
(29,	'Van Gogh si trasferì ad Auvers-sur-Oise (Periodo 3) su suggerimento di Theo, per stare sotto la cura del Dr. Gachet, esperto in artisti \"malati\".',	3),
(30,	'Nella versione originale del Self-Portrait with Bandaged Ear, Gauguin afferma che l\'orecchio fosse completamente tagliato, ma Van Gogh si amputò solo una parte del lobo.',	9),
(31,	'Il valore di Portrait of Dr. Gachet ha raggiunto cifre record all\'asta nel 1990, venduto per 82,5 milioni di dollari, rendendolo all\'epoca il dipinto più costoso del mondo.',	10),
(32,	'I pigmenti rossi utilizzati in The Night Café, come il minio, sono noti per essere tossici, un dettaglio che aggiunge un livello di pericolo latente alla scena.',	13),
(33,	'Il formato verticale di The Starry Night (opera 5) è relativamente raro nei paesaggi di Van Gogh, che preferiva spesso i formati orizzontali o quadrati.',	5),
(34,	'Si stima che Van Gogh abbia dipinto circa 74 quadri nei soli 70 giorni trascorsi ad Auvers (Periodo 3), dimostrando una frenetica attività creativa.',	3);

DROP TABLE IF EXISTS `Opera`;
CREATE TABLE `Opera` (
  `id_opera` int(11) NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  `descrizione` text DEFAULT NULL,
  `significato` text DEFAULT NULL,
  `analisi_personaggio` text DEFAULT NULL,
  `palette_cromatica` text DEFAULT NULL,
  `tecniche_materiali_usate` text DEFAULT NULL,
  `anno_creazione` int(11) DEFAULT NULL,
  `periodo_id` int(11) NOT NULL,
  PRIMARY KEY (`id_opera`),
  KEY `periodo_id` (`periodo_id`),
  CONSTRAINT `Opera_ibfk_1` FOREIGN KEY (`periodo_id`) REFERENCES `Periodo` (`id_periodo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `Opera` (`id_opera`, `nome`, `descrizione`, `significato`, `analisi_personaggio`, `palette_cromatica`, `tecniche_materiali_usate`, `anno_creazione`, `periodo_id`) VALUES
(1,	'The Potato Eaters',	'Scena di genere in cui una famiglia di contadini si siede attorno a un tavolo scuro per mangiare patate sotto una lampada a olio.',	'Espressione della dignità del lavoro contadino e della vita semplice, dipinta con una tavolozza terrosa e scura.',	'Empatia e realismo crudo nella rappresentazione delle figure umane; attenzione alla verità della miseria.',	'Marrone scuro, verde oliva, ocra, nero carbone.',	'Olio su tela. Pennellata densa e ruvida per creare texture e rilievo.',	1885,	1),
(2,	'Sunflowers (Vase with Fifteen Sunflowers)',	'Vaso di terracotta con un ricco mazzo di quindici girasoli in diverse fasi di fioritura, dipinto su uno sfondo giallo brillante.',	'Simbolo di gratitudine, speranza e amicizia; Van Gogh lo dipinse per decorare la stanza dell\'ospite (Gauguin) ad Arles.',	'Amore ossessivo per il colore giallo, massima espressione della Provenza e del sole.',	'Diversi toni di Giallo cromo, giallo ocra, verde smeraldo.',	'Olio su tela. Impasto spesso, texture delle infiorescenze molto dettagliata.',	1888,	1),
(3,	'Café Terrace at Night',	'Veduta esterna di un caffè illuminato ad Arles, con un cielo notturno pieno di stelle, contrasto tra il giallo del caffè e il blu scuro della notte.',	'Il primo dipinto in cui Van Gogh ha usato un fondo stellato, cercando di esprimere il \"terribile potere dell\'essere umano\" attraverso il colore.',	'Ricerca di un effetto cromatico potente e contrastante tra caldo (caffè) e freddo (notte).',	'Giallo cromo brillante, blu oltremare e viola intenso per il cielo, bianco avorio.',	'Olio su tela. Uso di prospettiva marcata che trascina l\'occhio dentro la scena.',	1888,	1),
(5,	'The Starry Night',	'Paesaggio notturno con un cielo stellato dinamico e vorticoso che domina la composizione; un cipresso in primo piano si staglia contro il cielo, e un tranquillo villaggio riposa sotto le colline.',	'Espressione della turbolenza emotiva e dell’introspezione. Il cielo dinamico è un riflesso dello stato mentale agitato ma spirituale di Van Gogh.',	'Visione interiore del mondo onirico e tormentato; esplorazione del rapporto tra arte e stato psicologico.',	'Dominio di blu cobalto e oltremare, con lune e stelle in giallo-oro e bianco di zinco.',	'Olio su tela. Pennellate spesse e direzionali (Impasto), che creano un forte senso di movimento.',	1889,	2),
(6,	'Irises',	'Vaso con iris in fiore, drappeggiati in colore blu-viola su sfondo verde/terra. Una composizione ricca di fiori di iris blu-viola, con un fiore bianco in evidenza.',	'Simbolo di vita, speranza e rinascita durante il soggiorno in clinica. L\'atto di dipingere i fiori del giardino era terapeutico.',	'Ricerca di quiete e bellezza nella natura come forma di conforto psicologico; l\'attenzione ai dettagli floreali mostra un ritorno alla lucidità.',	'Tonalità ricche di violetti/blu oltremare, verdi smeraldo e tocchi di giallo cromo e terra bruciata.',	'Olio su tela. Uso di contorni decisi (Cloisonnisme), influenzato dalle stampe giapponesi.',	1889,	2),
(7,	'Almond Blossoms',	'Grossi rami di mandorlo in fiore, dipinti da vicino, che si stagliano su un cielo azzurro brillante, quasi una macro-fotografia floreale.',	'Simbolo potente di rinascita e nuova vita; fu dipinto per celebrare la nascita del nipote, chiamato Vincent Willem in onore dell\'artista.',	'Espressione di gioia, tenerezza e amore fraterno; un raro momento di ottimismo e serenità nel lavoro di Van Gogh.',	'Azzurro ceruleo e oltremare per il cielo, con fiori in bianco tenue e rami in bruno scuro.',	'Olio su tela. Influenza dell\'arte giapponese (Ukiyo-e) nella composizione piatta e audace.',	1890,	2),
(8,	'Wheatfield with Crows',	'Un vasto campo di grano sotto un cielo tempestoso di un blu-nero, percorso da tre sentieri e sorvolato da corvi in volo.',	'Generalmente interpretata come espressione di inquietudine, solitudine e turbamento emotivo negli ultimi giorni di vita, ma è anche una potente celebrazione del paesaggio.',	'Alto contenuto emotivo, senso di angoscia e isolamento; un\'ultima, intensa pennellata di disperazione e bellezza.',	'Forti contrasti tra i gialli cromo e ocra del grano, il nero/blu indaco del cielo e dei corvi.',	'Olio su tela. Uso di una doppia tela quadrata; pennellate vigorose e cariche, che amplificano l\'atmosfera drammatica.',	1890,	3),
(9,	'Self-Portrait with Bandaged Ear',	'Autoritratto con una benda sull\'orecchio e una pipa. Indossa un cappello di pelliccia e un cappotto verde-blu. Uno sfondo neutro, spesso con una stampa giapponese.',	'Documenta l\'episodio di automutilazione (dicembre 1888) e il suo stato di convalescenza e isolamento.',	'Intensità emotiva e sguardo penetrante; è un\'indagine sulla propria condizione psicologica dopo la crisi.',	'Verde, blu, arancio pallido per la pelle, rosso intenso per il sangue (sotto la benda).',	'Olio su tela. Pennellata energica e definita, tipica di Arles/post-crisi.',	1889,	1),
(11,	'The Church at Auvers',	'Veduta laterale della chiesa del paese, con una donna che cammina lungo il sentiero in primo piano, sotto un cielo di un blu intenso.',	'Il senso di oppressione e solitudine si riflette nell\'architettura deformata e nell\'ombra della chiesa, che sembra instabile.',	'Pennellate vorticose e nervose, uso di linee di contorno spesse.',	'Blu cobalto, verde prato, giallo ocra per il sentiero.',	'Olio su tela. Stile unico del periodo Auvers, che deforma la realtà per esprimere l\'emozione.',	1890,	3);

DROP TABLE IF EXISTS `Periodo`;
CREATE TABLE `Periodo` (
  `id_periodo` int(11) NOT NULL AUTO_INCREMENT,
  `nome_periodo` varchar(100) NOT NULL,
  `luogo` varchar(100) DEFAULT NULL,
  `anno_inizio` int(11) DEFAULT NULL,
  `anno_fine` int(11) DEFAULT NULL,
  `stile` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`id_periodo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `Periodo` (`id_periodo`, `nome_periodo`, `luogo`, `anno_inizio`, `anno_fine`, `stile`) VALUES
(1,	'Periodo Arles / Provence',	'Arles / Provenza',	1888,	1889,	'Colori forti, sperimentazione luce e natura (gialli intensi, blu, viola); focus su girasoli, caffè notturni, paesaggi, ritratti e interni post-impressionisti.'),
(2,	'Periodo Saint-Rémy',	'Saint-Rémy-de-Provence (Ospedale Saint-Paul-de-Mausole)',	1889,	1890,	'Dipinti intensi, vorticosi, notturni e floreali; pennellata energica e sensibile che riflette l\'introspezione e la turbolenza emotiva. Alto contenuto di cipressi e ulivi.'),
(3,	'Ultimo periodo (Auvers)',	'Auvers-sur-Oise',	1890,	1890,	'Paesaggi agitati (campi di grano), pennellata nervosa e veloce; focus sui ritratti del Dr. Gachet e sul paesaggio rurale. Stile pre-espressionista, molto emotivo.');

-- 2025-12-10 11:42:52 UTC
