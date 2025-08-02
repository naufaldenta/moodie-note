import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Folder, 
    Edit, 
    Trash2, 
    MoreHorizontal 
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Folder {
    id: number;
    nama: string;
    warna: string;
    notes_count: number;
    created_at: string;
    updated_at: string;
}

interface PageProps {
    folders: Folder[];
    [key: string]: any;
}

export default function FoldersIndex() {
    const { folders } = usePage<PageProps>().props;

    const handleDelete = (folderId: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus folder ini? Catatan di dalamnya tidak akan terhapus.')) {
            router.delete(`/folders/${folderId}`);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <>
            <Head title="Kelola Folder - Moodie" />
            
            <AppLayout>
                <div className="space-y-6">
               
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Kelola Folder</h1>
                            <p className="text-slate-600">Organisir catatan Anda dengan folder</p>
                        </div>
                        <Link href="/folders/create">
                            <Button className="bg-slate-800 hover:bg-slate-700">
                                <Plus className="h-4 w-4 mr-2" />
                                Buat Folder
                            </Button>
                        </Link>
                    </div>

                    {folders.length === 0 ? (
                        <Card className="text-center py-12">
                            <CardContent>
                                <Folder className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                                <CardTitle className="mb-2">Belum ada folder</CardTitle>
                                <CardDescription className="mb-4">
                                    Buat folder untuk mengorganisir catatan Anda
                                </CardDescription>
                                <Link href="/folders/create">
                                    <Button>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Buat Folder Pertama
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {folders.map((folder) => (
                                <Card key={folder.id} className="hover:shadow-md transition-shadow">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div 
                                                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                    style={{ backgroundColor: folder.warna }}
                                                >
                                                    <Folder className="h-5 w-5 text-white" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <CardTitle className="text-base truncate">
                                                        {folder.nama}
                                                    </CardTitle>
                                                    <p className="text-xs text-slate-500">
                                                        {formatDate(folder.created_at)}
                                                    </p>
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
                                                        <Link href={`/folders/${folder.id}/edit`}>
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        onClick={() => handleDelete(folder.id)}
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
                                        <div className="flex items-center justify-between">
                                            <Badge variant="outline" className="text-xs">
                                                {folder.notes_count} catatan
                                            </Badge>
                                            <Link 
                                                href={`/dashboard?folder_id=${folder.id}`}
                                                className="text-xs text-slate-500 hover:text-slate-700"
                                            >
                                                Lihat catatan →
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </AppLayout>
        </>
    );
}
