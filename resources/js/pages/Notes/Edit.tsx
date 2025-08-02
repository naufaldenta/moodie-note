import { FormEvent, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, FileText, Trash2, Image as ImageIcon, X } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import RichTextEditor from '@/components/RichTextEditor';

interface Note {
    id: number;
    judul: string;
    isi: string;
    background_image?: string;
    is_favorit: boolean;
    is_publik: boolean;
    folder_id?: number;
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
}

interface Tag {
    id: number;
    nama: string;
    warna: string;
}

interface PageProps {
    note: Note;
    folders: Folder[];
    tags: Tag[];
    [key: string]: any;
}

interface NoteForm {
    judul: string;
    isi: string;
    background_image?: string;
    folder_id?: number;
    tags: number[];
    [key: string]: any;
}

export default function EditNote() {
    const { note, folders, tags } = usePage<PageProps>().props;
    const [showBackgroundUpload, setShowBackgroundUpload] = useState(false);

    const { data, setData, patch, processing, errors } = useForm<NoteForm>({
        judul: note.judul,
        isi: note.isi,
        background_image: note.background_image,
        folder_id: note.folder_id,
        tags: note.tags.map(tag => tag.id),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        patch(`/notes/${note.id}`);
    };

    const handleTagToggle = (tagId: number) => {
        const currentTags = [...data.tags];
        const tagIndex = currentTags.indexOf(tagId);

        if (tagIndex === -1) {
            currentTags.push(tagId);
        } else {
            currentTags.splice(tagIndex, 1);
        }

        setData('tags', currentTags);
    };

    const handleBackgroundImageUpload = (url: string) => {
        setData('background_image', url);
        setShowBackgroundUpload(false);
    };

    const handleRemoveBackgroundImage = () => {
        setData('background_image', undefined);
    };

    return (
        <>
            <Head title={`Edit ${note.judul} - Moodie`} />

            <AppLayout>
                <div className="max-w-4xl mx-auto space-y-6">
     
                    <div className="relative overflow-hidden rounded-lg">
                        {data.background_image ? (
                            <div className="relative h-48 md:h-64">
                                <img
                                    src={data.background_image}
                                    alt="Background"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40" />
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={handleRemoveBackgroundImage}
                                    className="absolute top-4 right-4 h-8 w-8 p-0 bg-white/90 hover:bg-white"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="flex items-center gap-4">
                                        <Link href={`/notes/${note.id}`}>
                                            <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-slate-900">
                                                <ArrowLeft className="h-4 w-4 mr-2" />
                                                Kembali
                                            </Button>
                                        </Link>
                                        <div className="text-white">
                                            <h1 className="text-2xl font-bold">Edit Catatan</h1>
                                            <p className="text-white/80">Perbarui catatan Anda</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gradient-to-br from-slate-100 to-slate-200 p-6">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <Link href={`/notes/${note.id}`}>
                                            <Button variant="outline" size="sm">
                                                <ArrowLeft className="h-4 w-4 mr-2" />
                                                Kembali
                                            </Button>
                                        </Link>
                                        <div>
                                            <h1 className="text-2xl font-bold text-slate-900">Edit Catatan</h1>
                                            <p className="text-slate-600">Perbarui catatan Anda</p>
                                        </div>
                                    </div>
                                    <Button
                                        variant="outline"
                                        onClick={() => setShowBackgroundUpload(true)}
                                        className="gap-2"
                                    >
                                        <ImageIcon className="h-4 w-4" />
                                        {data.background_image ? 'Ubah Background' : 'Tambah Background'}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

             
                    {showBackgroundUpload && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <ImageIcon className="h-5 w-5" />
                                    Background Image
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ImageUpload
                                    type="background"
                                    onImageUploaded={handleBackgroundImageUpload}
                                    currentImage={data.background_image}
                                    onImageRemoved={handleRemoveBackgroundImage}
                                    label="Upload Background Image"
                                    description="Pilih gambar untuk background header catatan"
                                />
                                <div className="flex gap-3 mt-4">
                                    <Button
                                        variant="outline"
                                        onClick={() => setShowBackgroundUpload(false)}
                                    >
                                        Batal
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}

               
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" />
                                Detail Catatan
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
               
                                <div className="space-y-2">
                                    <Label htmlFor="judul">Judul Catatan</Label>
                                    <Input
                                        id="judul"
                                        type="text"
                                        value={data.judul}
                                        onChange={(e) => setData('judul', e.target.value)}
                                        placeholder="Masukkan judul catatan"
                                        className="h-11 text-lg font-medium"
                                        required
                                    />
                                    {errors.judul && (
                                        <p className="text-sm text-red-600">{errors.judul}</p>
                                    )}
                                </div>

                       
                                {folders.length > 0 && (
                                    <div className="space-y-2">
                                        <Label htmlFor="folder">Folder (Opsional)</Label>
                                        <Select
                                            value={data.folder_id?.toString() || 'none'}
                                            onValueChange={(value) => setData('folder_id', value === 'none' ? undefined : parseInt(value))}
                                        >
                                            <SelectTrigger className="h-11">
                                                <SelectValue placeholder="Pilih folder" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">Tanpa folder</SelectItem>
                                                {folders.map((folder) => (
                                                    <SelectItem key={folder.id} value={folder.id.toString()}>
                                                        <div className="flex items-center gap-2">
                                                            <div
                                                                className="w-3 h-3 rounded-sm"
                                                                style={{ backgroundColor: folder.warna }}
                                                            />
                                                            {folder.nama}
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.folder_id && (
                                            <p className="text-sm text-red-600">{errors.folder_id}</p>
                                        )}
                                    </div>
                                )}

                        
                                <div className="space-y-2">
                                    <Label htmlFor="isi">Konten</Label>
                                    <RichTextEditor
                                        value={data.isi}
                                        onChange={(value) => setData('isi', value)}
                                        placeholder="Tulis catatan Anda di sini..."
                                    />
                                    {errors.isi && (
                                        <p className="text-sm text-red-600">{errors.isi}</p>
                                    )}
                                </div>

             
                                {tags.length > 0 && (
                                    <div className="space-y-2">
                                        <Label>Tag (Opsional)</Label>
                                        <div className="flex flex-wrap gap-2 p-3 border border-slate-200 rounded-md">
                                            {tags.map((tag) => (
                                                <button
                                                    key={tag.id}
                                                    type="button"
                                                    onClick={() => handleTagToggle(tag.id)}
                                                    className={`px-3 py-1 text-sm rounded-full border transition-colors ${data.tags.includes(tag.id)
                                                            ? 'bg-slate-800 text-white border-slate-800'
                                                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                                                        }`}
                                                >
                                                    {tag.nama}
                                                </button>
                                            ))}
                                        </div>
                                        {errors.tags && (
                                            <p className="text-sm text-red-600">{errors.tags}</p>
                                        )}
                                    </div>
                                )}

                      
                                <div className="flex justify-between items-center pt-4 border-t">
                                    <Button
                                        variant="destructive"
                                        type="button"
                                        onClick={() => {
                                            if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
                                                window.location.href = `/notes/${note.id}`;
                                            }
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Hapus Catatan
                                    </Button>

                                    <div className="flex gap-3">
                                        <Link href={`/notes/${note.id}`}>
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
