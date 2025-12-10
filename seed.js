const { sequelize, Periodo, Opera, Curiosita } = require('./models');

async function seed() {
    try {
        await sequelize.sync({ force: true });
        console.log('Database synced');

        const periodos = await Periodo.bulkCreate([
            {
                id_periodo: 1,
                nome_periodo: 'Periodo Arles / Provence',
                luogo: 'Arles / Provenza',
                anno_inizio: 1888,
                anno_fine: 1889,
                stile: 'Colori forti, sperimentazione luce e natura / fiori, paesaggi, interni'
            },
            {
                id_periodo: 2,
                nome_periodo: 'Periodo Saint-Rémy',
                luogo: 'Saint-Rémy-de-Provence',
                anno_inizio: 1889,
                anno_fine: 1890,
                stile: 'Dipinti intensi, notturni, sperimentali, sensibili, introspezione'
            },
            {
                id_periodo: 3,
                nome_periodo: 'Ultimo periodo (Auvers)',
                luogo: 'Auvers-sur-Oise',
                anno_inizio: 1890,
                anno_fine: 1890,
                stile: 'Paesaggi agitati, pennellata nervosa, esiti emotivi intensi'
            }
        ]);

        const operas = await Opera.bulkCreate([
            {
                id_opera: 5,
                nome: 'The Starry Night',
                descrizione: 'Paesaggio notturno con cielo stellato, cipresso in primo piano e villaggio sottostante',
                significato: 'Espressione della turbolenza emotiva e dell’introspezione durante la degenza a Saint-Rémy',
                analisi_personaggio: 'Visione interiore del mondo onirico e tormentato',
                palette_cromatica: 'blu notte, giallo-oro, nero, verde scuro',
                tecniche_materiali_usate: 'olio su tela',
                anno_creazione: 1889,
                periodo_id: 2
            },
            {
                id_opera: 6,
                nome: 'Irises',
                descrizione: 'Vaso con iris in fiore, drappeggiati in colore blu-viola su sfondo verde/terra',
                significato: 'Segno di vita e speranza durante il soggiorno in clinica',
                analisi_personaggio: 'Ricerca di quiete e bellezza',
                palette_cromatica: 'violetti/blu, verdi, tocchi terra',
                tecniche_materiali_usate: 'olio su tela',
                anno_creazione: 1889,
                periodo_id: 2
            },
            {
                id_opera: 7,
                nome: 'Almond Blossoms',
                descrizione: 'Rami in fiore su cielo azzurro, soggetto floreale e luminoso',
                significato: 'Simbolo di rinascita e speranza — celebrava la nascita del nipote di Van Gogh',
                analisi_personaggio: 'Espressione di gioia e speranza',
                palette_cromatica: 'azzurro cielo, bianco tenue, verde',
                tecniche_materiali_usate: 'olio su tela',
                anno_creazione: 1890,
                periodo_id: 2
            },
            {
                id_opera: 8,
                nome: 'Wheatfield with Crows',
                descrizione: 'Campo di grano sotto cielo cupo con corvi — un’atmosfera carica e drammatica',
                significato: 'Interpretata come espressione di inquietudine, solitudine e turbamento emotivo negli ultimi mesi di vita',
                analisi_personaggio: 'Alto contenuto emotivo, senso di angoscia',
                palette_cromatica: 'gialli/miele, neri, grigi-blu cielo',
                tecniche_materiali_usate: 'olio su tela',
                anno_creazione: 1890,
                periodo_id: 3
            }
        ]);

        await Curiosita.bulkCreate([
            {
                aneddoto: 'Si pensa che Van Gogh abbia dipinto The Starry Night dalla finestra della sua stanza di degenza all’ospedale psichiatrico di Saint-Rémy-de-Provence, ma al tempo gli era proibito dipingere in camera.',
                opera_id: 5
            },
            {
                aneddoto: 'Il cipresso, che domina il primo piano, è spesso visto come un simbolo di morte e immortalità nel lavoro di Van Gogh.',
                opera_id: 5
            },
            {
                aneddoto: 'Van Gogh considerava Irises solo uno "studio" e non una vera opera finita, motivo per cui non lo firmò.',
                opera_id: 6
            },
            {
                aneddoto: 'Irises fu dipinto durante il primo anno di degenza di Van Gogh nella clinica, un periodo in cui poteva dedicarsi al giardinaggio.',
                opera_id: 6
            },
            {
                aneddoto: 'Almond Blossoms fu uno dei dipinti preferiti di Van Gogh e fu appeso sopra il letto del fratello Theo e sua moglie Johanna, per celebrare la nascita del loro figlio, Vincent Willem.',
                opera_id: 7
            },
            {
                aneddoto: 'La composizione di Almond Blossoms è insolita per l’epoca, influenzata dall’arte giapponese e dalle stampe Ukiyo-e.',
                opera_id: 7
            },
            {
                aneddoto: 'Wheatfield with Crows è spesso (erroneamente) considerata la sua ultima opera, a causa della sua drammaticità, ma in realtà dipinse diverse altre opere subito dopo.',
                opera_id: 8
            },
            {
                aneddoto: 'Il dipinto Wheatfield with Crows è uno dei pochi in cui Van Gogh ha usato una doppia tela quadrata.',
                opera_id: 8
            }
        ]);

        console.log('Seeding completed');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
