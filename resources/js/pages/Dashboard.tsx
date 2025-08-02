import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Search, 
    Plus, 
    BookOpen, 
    Star, 
    Folder,
    MoreHorizontal,
    Heart,
    Edit,
    Trash2,
    Eye
} from 'lucide-react';
import { 
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Note {
    id: number;
    judul: string;
    isi: string;
    is_favorit: boolean;
    is_publik: boolean;
    created_at: string;
    updated_at: string;
    folder?: {
        id: number;
        nama: string;
        warna: string;
    };
    tags: Array<{
        id: number;
        nama: string;
        warna: string;
    }>;
}

interface Folder {
    id: number;
    nama: string;
    warna: string;
    notes_count: number;
}

interface PageProps {
    notes: {
        data: Note[];
        links?: unknown;
        meta?: { total?: number } | unknown;
        total?: number;
        per_page?: number;
        current_page?: number;
        last_page?: number;
    };
    folders: Folder[];
    filters: {
        search?: string;
        folder_id?: number;
        favorit?: boolean;
    };
    [key: string]: any;
}

export default function Dashboard() {
    const { notes, folders, filters } = usePage<PageProps>().props;
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/dashboard', { 
            search: search || undefined,
            folder_id: filters.folder_id,
            favorit: filters.favorit,
        }, { 
            preserveState: true, 
            preserveScroll: true 
        });
    };

    const handleFilterFolder = (folderId?: number) => {
        router.get('/dashboard', {
            search: filters.search,
            folder_id: folderId || undefined,
            favorit: filters.favorit,
        }, { 
            preserveState: true, 
            preserveScroll: true 
        });
    };

    const handleFilterFavorite = () => {
        router.get('/dashboard', {
            search: filters.search,
            folder_id: filters.folder_id,
            favorit: !filters.favorit || undefined,
        }, { 
            preserveState: true, 
            preserveScroll: true 
        });
    };

    const handleToggleFavorite = (noteId: number) => {
        router.patch(`/notes/${noteId}/favorite`, {}, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const handleDeleteNote = (noteId: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
            router.delete(`/notes/${noteId}`, {
                preserveScroll: true,
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const truncateText = (text: string, maxLength: number = 100) => {
        if (text.length <= maxLength) return text;
        return text.slice(0, maxLength) + '...';
    };

    const getTotalNotes = () => {
        if (notes.meta && typeof notes.meta === 'object' && 'total' in notes.meta) {
            return notes.meta.total;
        }
        return notes.total || notes.data.length;
    };

    return (
        <>
            <Head title="Dashboard - Moodie" />
            
            <AppLayout>
                <div className="space-y-6">
             
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                            <p className="text-slate-600">Kelola semua catatan Anda</p>
                        </div>
                        <Link href="/notes/create">
                            <Button className="bg-slate-800 hover:bg-slate-700">
                                <Plus className="h-4 w-4 mr-2" />
                                Buat Catatan
                            </Button>
                        </Link>
                    </div>

              
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                        <div className="lg:col-span-3">
                            <form onSubmit={handleSearch} className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    type="text"
                                    placeholder="Cari catatan..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10 h-11"
                                />
                            </form>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant={filters.favorit ? "default" : "outline"}
                                onClick={handleFilterFavorite}
                                className="flex-1"
                            >
                                <Star className="h-4 w-4 mr-2" />
                                Favorit
                            </Button>
                        </div>
                    </div>

                 
                    {folders.length > 0 && (
                        <div className="space-y-3">
                            <h2 className="text-lg font-semibold text-slate-900">Folder</h2>
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant={!filters.folder_id ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => handleFilterFolder()}
                                >
                                    Semua
                                </Button>
                                {folders.map((folder) => (
                                    <Button
                                        key={folder.id}
                                        variant={filters.folder_id === folder.id ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => handleFilterFolder(folder.id)}
                                        className="gap-2"
                                    >
                                        <div 
                                            className="w-3 h-3 rounded-sm"
                                            style={{ backgroundColor: folder.warna }}
                                        />
                                        {folder.nama}
                                        <Badge variant="secondary" className="text-xs">
                                            {folder.notes_count}
                                        </Badge>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}

             
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-slate-900">
                                Catatan {filters.favorit && 'Favorit'}
                            </h2>
                            <span className="text-sm text-slate-600">
                                {getTotalNotes()} catatan
                            </span>
                        </div>

                        {notes.data.length === 0 ? (
                            <Card className="text-center py-12">
                                <CardContent>
                                    <BookOpen className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                                    <CardTitle className="mb-2">Belum ada catatan</CardTitle>
                                    <p className="text-slate-600 mb-4">
                                        Mulai mencatat dengan membuat catatan pertama Anda
                                    </p>
                                    <Link href="/notes/create">
                                        <Button>
                                            <Plus className="h-4 w-4 mr-2" />
                                            Buat Catatan Pertama
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {notes.data.map((note) => (
                                    <Card key={note.id} className="hover:shadow-md transition-shadow">
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <CardTitle className="text-base truncate">
                                                        {note.judul}
                                                    </CardTitle>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        {note.folder && (
                                                            <span className="text-xs text-slate-600 flex items-center gap-1">
                                                                {note.folder.nama}
                                                            </span>
                                                        )}
                                                        <span className="text-xs text-slate-500">
                                                            {formatDate(note.updated_at)}
                                                        </span>
                                                    </div>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/notes/${note.id}`}>
                                                                <Eye className="h-4 w-4 mr-2" />
                                                                Lihat
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/notes/${note.id}/edit`}>
                                                                <Edit className="h-4 w-4 mr-2" />
                                                                Edit
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleToggleFavorite(note.id)}>
                                                            <Heart className={`h-4 w-4 mr-2 ${note.is_favorit ? 'fill-current text-red-500' : ''}`} />
                                                            {note.is_favorit ? 'Hapus Favorit' : 'Tambah Favorit'}
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem 
                                                            onClick={() => handleDeleteNote(note.id)}
                                                            className="text-red-600 focus:text-red-600"
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                            Hapus
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                                                {note.isi ? truncateText(note.isi) : 'Tidak ada konten'}
                                            </p>
                                            
                                            {note.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                    {note.tags.map((tag) => (
                                                        <Badge key={tag.id} variant="outline" className="text-xs">
                                                            {tag.nama}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
