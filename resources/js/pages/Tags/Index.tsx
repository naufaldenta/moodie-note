import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Tag, 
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

interface Tag {
    id: number;
    nama: string;
    warna: string;
    notes_count: number;
    created_at: string;
    updated_at: string;
}

interface PageProps {
    tags: Tag[];
    [key: string]: any;
}

export default function TagsIndex() {
    const { tags } = usePage<PageProps>().props;

    const handleDelete = (tagId: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus tag ini? Tag akan dihapus dari semua catatan.')) {
            router.delete(`/tags/${tagId}`);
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
            <Head title="Kelola Tag - Moodie" />
            
            <AppLayout>
                <div className="space-y-6">
         
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Kelola Tag</h1>
                            <p className="text-slate-600">Kategorikan catatan dengan tag</p>
                        </div>
                        <Link href="/tags/create">
                            <Button className="bg-slate-800 hover:bg-slate-700">
                                <Plus className="h-4 w-4 mr-2" />
                                Buat Tag
                            </Button>
                        </Link>
                    </div>

              
                    {tags.length === 0 ? (
                        <Card className="text-center py-12">
                            <CardContent>
                                <Tag className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                                <CardTitle className="mb-2">Belum ada tag</CardTitle>
                                <CardDescription className="mb-4">
                                    Buat tag untuk mengkategorikan catatan Anda
                                </CardDescription>
                                <Link href="/tags/create">
                                    <Button>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Buat Tag Pertama
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {tags.map((tag) => (
                                <Card key={tag.id} className="hover:shadow-md transition-shadow">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div 
                                                    className="w-10 h-10 rounded-full flex items-center justify-center"
                                                    style={{ backgroundColor: tag.warna }}
                                                >
                                                    <Tag className="h-4 w-4 text-white" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <CardTitle className="text-base truncate">
                                                        {tag.nama}
                                                    </CardTitle>
                                                    <p className="text-xs text-slate-500">
                                                        {formatDate(tag.created_at)}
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
                                                        <Link href={`/tags/${tag.id}/edit`}>
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        onClick={() => handleDelete(tag.id)}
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
                                            <Badge 
                                                variant="outline" 
                                                className="text-xs"
                                                style={{ 
                                                    borderColor: tag.warna,
                                                    color: tag.warna
                                                }}
                                            >
                                                {tag.notes_count} catatan
                                            </Badge>
                                            <div 
                                                className="px-2 py-1 rounded-full text-xs font-medium text-white"
                                                style={{ backgroundColor: tag.warna }}
                                            >
                                                #{tag.nama}
                                            </div>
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
