import { useState, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
    Home,
    Plus,
    Search,
    Settings,
    User,
    LogOut,
    BookOpen,
    Menu,
    X,
    Folder,
    Heart,
    ChevronLeft,
    ChevronRight,
    Tags,
} from 'lucide-react';

interface AppLayoutProps {
    children: React.ReactNode;
}

interface SharedData {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        };
    };
    [key: string]: any;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const { auth } = usePage<SharedData>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('sidebar-collapsed') === 'true';
        }
        return false;
    });

    const currentPath = window.location.pathname;


    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', sidebarCollapsed.toString());
    }, [sidebarCollapsed]);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Catatan Baru', href: '/notes/create', icon: Plus },
        { name: 'Pencarian', href: '/dashboard?search=', icon: Search },
        { name: 'Favorit', href: '/dashboard?favorit=1', icon: Heart },
        { name: 'Folder', href: '/folders', icon: Folder },
        { name: 'Tag', href: '/tags', icon: Tags },
    ];


    const mobileNavigation = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Buat', href: '/notes/create', icon: Plus },
        { name: 'Favorit', href: '/dashboard?favorit=1', icon: Heart },
    ];

    const handleLogout = () => {
        router.post('/logout');
    };

    const isActive = (href: string) => {
        if (href === '/dashboard') {
            return currentPath === '/dashboard' && !window.location.search;
        }
        return currentPath.startsWith(href) || window.location.href.includes(href);
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <div className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ease-in-out shadow-lg ${sidebarCollapsed ? 'lg:w-20' : 'lg:w-80'
                }`}>
                <div className="flex grow flex-col overflow-y-auto bg-white border-r border-slate-200">

                    <div className={`flex h-20 shrink-0 items-center ${sidebarCollapsed ? 'justify-center px-4' : 'justify-between px-6'} border-b border-slate-100`}>
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 shadow-md">
                                <BookOpen className="h-7 w-7 text-white" />
                            </div>
                            {!sidebarCollapsed && (
                                <div className="flex flex-col">
                                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Moodie</h1>
                                    <p className="text-sm text-slate-500 font-medium">Catatan Digital</p>
                                </div>
                            )}
                        </div>
                        {!sidebarCollapsed && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                                className="h-9 w-9 p-0 hover:bg-slate-100 transition-colors duration-200"
                            >
                                <ChevronLeft className="h-5 w-5 text-slate-600" />
                            </Button>
                        )}
                    </div>

                 
                    {sidebarCollapsed && (
                        <div className="px-4 py-3 border-b border-slate-100">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                                className="h-10 w-full hover:bg-slate-100 transition-colors duration-200"
                                title="Expand Sidebar"
                            >
                                <ChevronRight className="h-5 w-5 text-slate-600" />
                            </Button>
                        </div>
                    )}

         
                    <nav className="flex flex-1 flex-col px-4 py-6">
                        <ul role="list" className="flex flex-1 flex-col gap-y-2">
                            {navigation.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={`group flex items-center gap-x-3 rounded-xl p-3 text-sm font-medium transition-all duration-200 ${isActive(item.href)
                                                ? 'bg-slate-800 text-white shadow-md'
                                                : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                                            } ${sidebarCollapsed ? 'justify-center px-3' : ''}`}
                                        title={sidebarCollapsed ? item.name : undefined}
                                    >
                                        <item.icon
                                            className={`h-5 w-5 shrink-0 transition-colors ${isActive(item.href) ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'
                                                }`}
                                        />
                                        {!sidebarCollapsed && (
                                            <span className="transition-opacity duration-200">{item.name}</span>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                       
                        <div className="mt-auto pt-4 border-t border-slate-100">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className={`w-full gap-x-3 p-3 rounded-xl hover:bg-slate-100 transition-colors duration-200 ${sidebarCollapsed ? 'justify-center' : 'justify-start'
                                            }`}
                                        title={sidebarCollapsed ? auth.user.name : undefined}
                                    >
                                        <Avatar className="h-8 w-8 ring-2 ring-slate-200">
                                            <AvatarFallback className="bg-gradient-to-br from-slate-800 to-slate-700 text-white text-sm font-semibold">
                                                {auth.user.name.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        {!sidebarCollapsed && (
                                            <div className="text-left flex-1 min-w-0">
                                                <div className="text-sm font-semibold text-slate-900 truncate">{auth.user.name}</div>
                                                <div className="text-xs text-slate-500 truncate">{auth.user.email}</div>
                                            </div>
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-56 shadow-lg">
                                    <DropdownMenuItem className="p-3">
                                        <User className="mr-3 h-4 w-4" />
                                        <span>Profil</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="p-3">
                                        <Settings className="mr-3 h-4 w-4" />
                                        <span>Pengaturan</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout} className="p-3 text-red-600 focus:text-red-600">
                                        <LogOut className="mr-3 h-4 w-4" />
                                        <span>Keluar</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </nav>
                </div>
            </div>

        
            <div className="sticky top-0 z-40 flex items-center gap-x-6 bg-white px-4 py-4 shadow-sm sm:px-6 lg:hidden">
                <button
                    type="button"
                    className="-m-2.5 p-2.5 text-slate-700 lg:hidden"
                    onClick={() => setSidebarOpen(true)}
                >
                    <Menu className="h-6 w-6" />
                </button>
                <div className="flex-1 text-sm font-semibold leading-6 text-slate-900">
                    <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-slate-800" />
                        Moodie
                    </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                            <Avatar className="h-6 w-6">
                                <AvatarFallback className="bg-slate-800 text-white text-xs">
                                    {auth.user.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <User className="mr-2 h-4 w-4" />
                            <span>Profil</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="mr-2 h-4 w-4" />
                            <span>Pengaturan</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Keluar</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

    
            {sidebarOpen && (
                <div className="relative z-50 lg:hidden">
        
                    <div
                        className="fixed inset-0 bg-slate-900/80"
                        onClick={() => setSidebarOpen(false)}
                    />

    
                    <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-slate-900/10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800">
                                    <BookOpen className="h-5 w-5 text-white" />
                                </div>
                                <h1 className="text-lg font-bold text-slate-900">Moodie</h1>
                            </div>
                            <button
                                type="button"
                                className="-m-2.5 rounded-md p-2.5 text-slate-700"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                        <nav className="mt-6">
                            <ul role="list" className="space-y-1">
                                {navigation.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 ${isActive(item.href)
                                                    ? 'bg-slate-800 text-white'
                                                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                                                }`}
                                        >
                                            <item.icon
                                                className={`h-6 w-6 shrink-0 ${isActive(item.href) ? 'text-white' : 'text-slate-400'
                                                    }`}
                                            />
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            )}

         
            <div className={`transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-80'
                }`}>
                <main className="min-h-screen py-4 lg:py-8">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

       
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-lg lg:hidden">
                <div className="grid grid-cols-3 py-2">
                    {mobileNavigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex flex-col items-center justify-center py-3 px-2 transition-colors duration-200 ${isActive(item.href)
                                    ? 'text-slate-800'
                                    : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            <div className={`p-2 rounded-full transition-colors duration-200 ${isActive(item.href) ? 'bg-slate-100' : ''
                                }`}>
                                <item.icon className={`h-5 w-5 ${isActive(item.href) ? 'text-slate-800' : 'text-slate-400'
                                    }`} />
                            </div>
                            <span className={`text-xs font-medium mt-1 ${isActive(item.href) ? 'text-slate-800' : 'text-slate-500'
                                }`}>
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>

      
            <div className="h-20 lg:hidden" />
        </div>
    );
}
