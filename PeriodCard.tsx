import Link from 'next/link';

interface PeriodoProps {
    id_periodo: number;
    nome_periodo: string;
    luogo: string;
    anno_inizio: number;
    anno_fine: number;
    stile: string;
}

export default function PeriodCard({ periodo }: { periodo: PeriodoProps }) {
    return (
        <Link href={`/periodo/${periodo.id_periodo}`} className="block group">
            <div className="bg-card text-card-foreground p-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-transparent hover:border-secondary">
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                    {periodo.nome_periodo}
                </h3>
                <p className="text-sm font-semibold text-accent mb-4">
                    {periodo.luogo} • {periodo.anno_inizio} - {periodo.anno_fine}
                </p>
                <p className="text-muted-foreground line-clamp-3">
                    {periodo.stile}
                </p>
                <div className="mt-4 text-right">
                    <span className="text-secondary font-bold text-sm uppercase tracking-wide group-hover:underline">Esplora Opere &rarr;</span>
                </div>
            </div>
        </Link>
    );
}
