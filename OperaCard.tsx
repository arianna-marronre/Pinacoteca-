import Link from 'next/link';

interface OperaProps {
    id_opera: number;
    nome: string;
    anno_creazione: number;
    tecniche_materiali_usate: string;
    descrizione: string;
}

export default function OperaCard({ opera }: { opera: OperaProps }) {
    return (
        <Link href={`/opera/${opera.id_opera}`} className="block group h-full">
            <div className="bg-white text-card-foreground rounded-lg shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-gray-100 hover:border-accent">
                {/* Placeholder for Image - in a real app this would be an img tag */}
                <div className="h-48 bg-gradient-to-br from-primary to-blue-800 flex items-center justify-center p-4">
                    <span className="text-white opacity-50 font-serif italic text-center px-4">{opera.nome}</span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold font-serif mb-1 group-hover:text-accent transition-colors">
                        {opera.nome}
                    </h3>
                    <p className="text-xs text-stone-500 mb-3 font-mono">
                        {opera.anno_creazione} | {opera.tecniche_materiali_usate}
                    </p>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                        {opera.descrizione}
                    </p>
                    <div className="mt-auto pt-4 border-t border-gray-100">
                        <span className="text-primary text-sm font-semibold group-hover:text-secondary transition-colors">Vedi Dettagli</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
