import OperaCard from "@/components/OperaCard";
import Link from 'next/link';

async function getPeriodo(id: string) {
    try {
        const res = await fetch(`http://localhost:3001/api/periodi/${id}`, { cache: 'no-store' });
        if (!res.ok) return null;
        return res.json();
    } catch (e) {
        return null;
    }
}

export default async function PeriodoPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const periodo = await getPeriodo(resolvedParams.id);

    if (!periodo) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Periodo non trovato</h2>
                <Link href="/" className="text-primary hover:underline mt-4 inline-block">Torna alla Home</Link>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="border-b border-gray-200 pb-8">
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary mb-4 inline-block">&larr; Torna ai Periodi</Link>
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-2">{periodo.nome_periodo}</h1>
                <div className="flex flex-wrap gap-4 text-sm font-semibold text-accent mb-4">
                    <span className="bg-stone-100 px-3 py-1 rounded-full">{periodo.luogo}</span>
                    <span className="bg-stone-100 px-3 py-1 rounded-full">{periodo.anno_inizio} - {periodo.anno_fine}</span>
                </div>
                <p className="text-lg text-gray-700 max-w-4xl leading-relaxed">
                    {periodo.stile}
                </p>
            </div>

            <section>
                <h2 className="text-2xl font-bold font-serif mb-6 text-stone-800">Opere del Periodo</h2>
                {periodo.opere && periodo.opere.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {periodo.opere.map((opera: any) => (
                            <OperaCard key={opera.id_opera} opera={opera} />
                        ))}
                    </div>
                ) : (
                    <div className="p-12 bg-stone-50 rounded-lg text-center text-gray-500 italic">
                        Nessuna opera registrata per questo periodo.
                    </div>
                )}
            </section>
        </div>
    );
}
