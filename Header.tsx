import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-primary text-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold font-serif hover:text-secondary transition-colors">
                    Pinacoteca Digitale
                    <span className="block text-xs font-sans font-normal opacity-80">Vincent Van Gogh</span>
                </Link>
                <nav>
                    <ul className="flex space-x-6">
                        <li>
                            <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
                        </li>
                        <li>
                            <Link href="/" className="hover:text-secondary transition-colors">Periodi</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
