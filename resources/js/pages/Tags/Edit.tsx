import { FormEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save, Tag, Trash2 } from 'lucide-react';

interface Tag {
    id: number;
    nama: string;
    warna: string;
}

interface PageProps {
    tag: Tag;
    [key: string]: any;
}

interface TagForm {
    nama: string;
    warna: string;
}

const colorOptions = [
    { name: 'Biru', value: '#3B82F6' },
    { name: 'Hijau', value: '#10B981' },
    { name: 'Kuning', value: '#F59E0B' },
    { name: 'Merah', value: '#EF4444' },
    { name: 'Ungu', value: '#8B5CF6' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Abu-abu', value: '#6B7280' },
    { name: 'Indigo', value: '#6366F1' },
    { name: 'Teal', value: '#14B8A6' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Lime', value: '#84CC16' },
    { name: 'Cyan', value: '#06B6D4' },
];

export default function EditTag() {
    const { tag } = usePage<PageProps>().props;
    const { data, setData, patch, processing, errors } = useForm<TagForm>({
        nama: tag.nama,
        warna: tag.warna,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        patch(`/tags/${tag.id}`);
    };

    return (
        <>
            <Head title={`Edit ${tag.nama} - Moodie`} />
            
            <AppLayout>
                <div className="max-w-2xl mx-auto space-y-6">
     
                    <div className="flex items-center gap-4">
                        <Link href="/tags">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Kembali
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Edit Tag</h1>
                            <p className="text-slate-600">Perbarui informasi tag</p>
                        </div>
                    </div>

        
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Tag className="h-5 w-5" />
                                Detail Tag
                            </CardTitle>
                            <CardDescription>
                                Edit informasi tag Anda
                            </CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
                   
                                <div className="space-y-2">
                                    <Label htmlFor="nama">Nama Tag</Label>
                                    <Input
                                        id="nama"
                                        type="text"
                                        value={data.nama}
                                        onChange={(e) => setData('nama', e.target.value)}
                                        placeholder="Masukkan nama tag"
                                        className="h-11"
                                        required
                                    />
                                    {errors.nama && (
                                        <p className="text-sm text-red-600">{errors.nama}</p>
                                    )}
                                </div>

                         
                                <div className="space-y-2">
                                    <Label>Warna Tag</Label>
                                    <div className="grid grid-cols-6 gap-2">
                                        {colorOptions.map((color) => (
                                            <button
                                                key={color.value}
                                                type="button"
                                                onClick={() => setData('warna', color.value)}
                                                className={`relative w-full h-12 rounded-lg border-2 transition-all hover:scale-105 ${
                                                    data.warna === color.value
                                                        ? 'border-slate-800 shadow-md ring-2 ring-slate-200'
                                                        : 'border-slate-200 hover:border-slate-300'
                                                }`}
                                                style={{ backgroundColor: color.value }}
                                                title={color.name}
                                            >
                                                {data.warna === color.value && (
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <Tag className="h-4 w-4 text-white" />
                                                    </div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                    {errors.warna && (
                                        <p className="text-sm text-red-600">{errors.warna}</p>
                                    )}
                                </div>

                
                                <div className="space-y-2">
                                    <Label>Preview</Label>
                                    <div className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div 
                                                className="w-8 h-8 rounded-full flex items-center justify-center"
                                                style={{ backgroundColor: data.warna }}
                                            >
                                                <Tag className="h-4 w-4 text-white" />
                                            </div>
                                            <div 
                                                className="px-3 py-1 rounded-full text-sm font-medium text-white"
                                                style={{ backgroundColor: data.warna }}
                                            >
                                                #{data.nama || 'nama-tag'}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                     
                                <div className="flex justify-between items-center pt-4 border-t">
                                    <Button 
                                        variant="destructive" 
                                        type="button"
                                        onClick={() => {
                                            if (confirm('Apakah Anda yakin ingin menghapus tag ini? Tag akan dihapus dari semua catatan.')) {
                                                window.location.href = `/tags/${tag.id}`;
                                            }
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Hapus Tag
                                    </Button>
                                    
                                    <div className="flex gap-3">
                                        <Link href="/tags">
                                            <Button variant="outline" type="button">
                                                Batal
                                            </Button>
                                        </Link>
                                        <Button 
                                            type="submit" 
                                            className="bg-slate-800 hover:bg-slate-700"
                                            disabled={processing}
                                        >
                                            <Save className="h-4 w-4 mr-2" />
                                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </AppLayout>
        </>
    );
}
