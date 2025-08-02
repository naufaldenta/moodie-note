import { FormEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save, Folder, Trash2 } from 'lucide-react';

interface Folder {
    id: number;
    nama: string;
    warna: string;
}

interface PageProps {
    folder: Folder;
    [key: string]: any;
}

interface FolderForm {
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
];

export default function EditFolder() {
    const { folder } = usePage<PageProps>().props;
    const { data, setData, patch, processing, errors } = useForm<FolderForm>({
        nama: folder.nama,
        warna: folder.warna,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        patch(`/folders/${folder.id}`);
    };

    return (
        <>
            <Head title={`Edit ${folder.nama} - Moodie`} />
            
            <AppLayout>
                <div className="max-w-2xl mx-auto space-y-6">
                  
                    <div className="flex items-center gap-4">
                        <Link href="/folders">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Kembali
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Edit Folder</h1>
                            <p className="text-slate-600">Perbarui informasi folder</p>
                        </div>
                    </div>

          
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Folder className="h-5 w-5" />
                                Detail Folder
                            </CardTitle>
                            <CardDescription>
                                Edit informasi folder Anda
                            </CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
                         
                                <div className="space-y-2">
                                    <Label htmlFor="nama">Nama Folder</Label>
                                    <Input
                                        id="nama"
                                        type="text"
                                        value={data.nama}
                                        onChange={(e) => setData('nama', e.target.value)}
                                        placeholder="Masukkan nama folder"
                                        className="h-11"
                                        required
                                    />
                                    {errors.nama && (
                                        <p className="text-sm text-red-600">{errors.nama}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Warna Folder</Label>
                                    <div className="grid grid-cols-4 gap-3">
                                        {colorOptions.map((color) => (
                                            <button
                                                key={color.value}
                                                type="button"
                                                onClick={() => setData('warna', color.value)}
                                                className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                                                    data.warna === color.value
                                                        ? 'border-slate-800 shadow-md'
                                                        : 'border-slate-200 hover:border-slate-300'
                                                }`}
                                            >
                                                <div
                                                    className="w-full h-8 rounded-md flex items-center justify-center"
                                                    style={{ backgroundColor: color.value }}
                                                >
                                                    <Folder className="h-4 w-4 text-white" />
                                                </div>
                                                <p className="text-xs text-slate-600 mt-1 font-medium">
                                                    {color.name}
                                                </p>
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
                                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                style={{ backgroundColor: data.warna }}
                                            >
                                                <Folder className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">
                                                    {data.nama || 'Nama Folder'}
                                                </p>
                                                <p className="text-xs text-slate-500">Folder</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                         
                                <div className="flex justify-between items-center pt-4 border-t">
                                    <Button 
                                        variant="destructive" 
                                        type="button"
                                        onClick={() => {
                                            if (confirm('Apakah Anda yakin ingin menghapus folder ini? Catatan di dalamnya tidak akan terhapus.')) {
                                                window.location.href = `/folders/${folder.id}`;
                                            }
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Hapus Folder
                                    </Button>
                                    
                                    <div className="flex gap-3">
                                        <Link href="/folders">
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
