import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowLeft,
    Edit,
    Trash2,
    Heart,
    Share2,
    MoreHorizontal,
    Calendar,
    User,
    Tag
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

interface Note {
    id: number;
    judul: string;
    isi: string;
    background_image?: string;
    is_favorit: boolean;
    is_publik: boolean;
    created_at: string;
    updated_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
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

interface PageProps {
    note: Note;
    [key: string]: any;
}

export default function ShowNote() {
    const { note } = usePage<PageProps>().props;

    const handleToggleFavorite = () => {
        router.patch(`/notes/${note.id}/favorite`, {}, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const handleDelete = () => {
        if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
            router.delete(`/notes/${note.id}`);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const renderMarkdownContent = (content: string) => {
        if (!content) return null;


        let html = content
          
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
      
            .replace(/^## (.*$)/gm, '<h2 class="text-xl font-semibold mt-6 mb-3 text-slate-900">$1</h2>')
         
            .replace(/^### (.*$)/gm, '<h3 class="text-lg font-semibold mt-4 mb-2 text-slate-900">$1</h3>')
         
            .replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-slate-300 pl-4 py-2 my-4 bg-slate-50 italic text-slate-700">$1</blockquote>')
     
            .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc">$1</li>')
     
            .replace(/^\d+\. (.*$)/gm, '<li class="ml-4 list-decimal">$1</li>')

            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">$1</a>')
    
            .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="max-w-full h-auto rounded-lg my-4 mx-auto block" />')
       
            .replace(/\n/g, '<br>');

    
        html = html.replace(/(<li class="ml-4 list-disc">.*?<\/li>)(?:\s*<br>\s*<li class="ml-4 list-disc">.*?<\/li>)*/g, (match) => {
            const items = match.replace(/<br>\s*/g, '').trim();
            return `<ul class="space-y-1 my-3">${items}</ul>`;
        });

        html = html.replace(/(<li class="ml-4 list-decimal">.*?<\/li>)(?:\s*<br>\s*<li class="ml-4 list-decimal">.*?<\/li>)*/g, (match) => {
            const items = match.replace(/<br>\s*/g, '').trim();
            return `<ol class="space-y-1 my-3">${items}</ol>`;
        });

        return <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: html }}
        />;
    };

    return (
        <>
            <Head title={`${note.judul} - Moodie`} />

            <AppLayout>
                <div className="max-w-4xl mx-auto space-y-6">
            
                    <div className="relative overflow-hidden rounded-lg">
                        {note.background_image ? (
                            <div className="relative h-48 md:h-64">
                                <img
                                    src={note.background_image}
                                    alt="Background"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <Link href="/dashboard">
                                                <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-slate-900">
                                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                                    Kembali
                                                </Button>
                                            </Link>
                                            <div className="text-white">
                                                <h1 className="text-2xl font-bold">{note.judul}</h1>
                                                <p className="text-white/80">Dibuat oleh {note.user.name}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={handleToggleFavorite}
                                                className={`bg-white/90 hover:bg-white ${note.is_favorit ? 'text-red-600' : 'text-slate-900'}`}
                                            >
                                                <Heart className={`h-4 w-4 mr-2 ${note.is_favorit ? 'fill-current' : ''}`} />
                                                {note.is_favorit ? 'Favorit' : 'Favorit'}
                                            </Button>

                                            <Link href={`/notes/${note.id}/edit`}>
                                                <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-slate-900">
                                                    <Edit className="h-4 w-4 mr-2" />
                                                    Edit
                                                </Button>
                                            </Link>

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-slate-900">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <Share2 className="h-4 w-4 mr-2" />
                                                        Bagikan
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                                                        <Trash2 className="h-4 w-4 mr-2" />
                                                        Hapus
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gradient-to-br from-slate-100 to-slate-200 p-6">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <Link href="/dashboard">
                                            <Button variant="outline" size="sm">
                                                <ArrowLeft className="h-4 w-4 mr-2" />
                                                Kembali
                                            </Button>
                                        </Link>
                                        <div>
                                            <h1 className="text-2xl font-bold text-slate-900">{note.judul}</h1>
                                            <p className="text-slate-600">Dibuat oleh {note.user.name}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={handleToggleFavorite}
                                            className={note.is_favorit ? 'text-red-600 border-red-200' : ''}
                                        >
                                            <Heart className={`h-4 w-4 mr-2 ${note.is_favorit ? 'fill-current' : ''}`} />
                                            {note.is_favorit ? 'Favorit' : 'Favorit'}
                                        </Button>

                                        <Link href={`/notes/${note.id}/edit`}>
                                            <Button variant="outline" size="sm">
                                                <Edit className="h-4 w-4 mr-2" />
                                                Edit
                                            </Button>
                                        </Link>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" size="sm">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Share2 className="h-4 w-4 mr-2" />
                                                    Bagikan
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    Hapus
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

              
                    <Card>
                        <CardHeader className="pb-4">
                            <div className="space-y-3">
                    
                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        {note.user.name}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        Dibuat {formatDate(note.created_at)}
                                    </div>
                                    {note.updated_at !== note.created_at && (
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            Diperbarui {formatDate(note.updated_at)}
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    {note.folder && (
                                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
                                            <div
                                                className="w-3 h-3 rounded-sm"
                                                style={{ backgroundColor: note.folder.warna }}
                                            />
                                            <span className="text-sm font-medium">{note.folder.nama}</span>
                                        </div>
                                    )}

                                    {note.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {note.tags.map((tag) => (
                                                <Badge key={tag.id} variant="outline" className="gap-1">
                                                    <Tag className="h-3 w-3" />
                                                    {tag.nama}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            {note.isi ? (
                                <div className="space-y-4">
                                    {renderMarkdownContent(note.isi)}
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-500">
                                    <p className="italic">Catatan ini tidak memiliki konten</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

        
                    <div className="flex justify-center">
                        <div className="flex gap-3">
                            <Link href="/dashboard">
                                <Button variant="outline">
                                    Lihat Semua Catatan
                                </Button>
                            </Link>
                            <Link href="/notes/create">
                                <Button className="bg-slate-800 hover:bg-slate-700">
                                    Buat Catatan Baru
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
