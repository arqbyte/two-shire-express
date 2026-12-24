'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
    const pathname = usePathname()

    return (
        <nav className="fixed bottom-0 z-30 w-full bg-card md:sticky md:top-0 ">
            <ul className="grid grid-cols-4">
                <li>
                    <Link
                        href="/"
                        className={`block w-full px-1 py-3 text-center text-sm font-medium transition-colors ${pathname === '/'
                                ? 'bg-primary text-background'
                                : 'text-foreground hover:bg-primary/10'
                            }`}
                    >
                        Home
                    </Link>
                </li>

                <li>
                    <Link
                        href="/events"
                        className={`block w-full px-1 py-3 text-center text-sm font-medium transition-colors ${pathname.startsWith('/events')
                                ? 'bg-primary text-background'
                                : 'text-foreground hover:bg-primary/10'
                            }`}
                    >
                        Events
                    </Link>
                </li>

                <li>
                    <Link
                        href="/locomotives"
                        className={`block w-full px-1 py-3 text-center text-sm font-medium transition-colors ${pathname.startsWith('/locomotives')
                                ? 'bg-primary text-background'
                                : 'text-foreground hover:bg-primary/10'
                            }`}
                    >
                        Locomotives
                    </Link>
                </li>

                <li>
                    <Link
                        href="/support-us"
                        className={`block w-full px-1 py-3 text-center text-sm font-medium transition-colors ${pathname.startsWith('/support-us')
                                ? 'bg-primary text-background'
                                : 'text-foreground hover:bg-primary/10'
                            }`}
                    >
                        Support Us
                    </Link>
                </li>
            </ul>
        </nav>
    )
}