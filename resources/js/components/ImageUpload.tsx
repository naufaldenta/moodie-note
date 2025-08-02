import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import axios from 'axios';

interface ImageUploadProps {
    onImageUploaded: (url: string, path: string) => void;
    onImageRemoved?: () => void;
    currentImage?: string;
    type: 'background' | 'content';
    className?: string;
    label?: string;
    description?: string;
}

export default function ImageUpload({
    onImageUploaded,
    onImageRemoved,
    currentImage,
    type,
    className = '',
    label = 'Upload Gambar',
    description = 'Drag & drop atau klik untuk memilih gambar'
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string | null>(currentImage || null);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;

        setUploading(true);
        
        // Show preview immediately
        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);

        try {
            const formData = new FormData();
            formData.append('image', file);

            const endpoint = type === 'background' ? '/upload/background' : '/upload/content';
            const response = await axios.post(endpoint, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                }
            });

            if (response.data.success) {
                onImageUploaded(response.data.url, response.data.path);
                // Update preview with actual uploaded URL
                setPreview(response.data.url);
            }
        } catch (error) {
            console.error('Upload failed:', error);
            setPreview(null);
            alert('Gagal mengupload gambar. Silakan coba lagi.');
        } finally {
            setUploading(false);
        }
    }, [onImageUploaded, type]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
        },
        maxFiles: 1,
        maxSize: 5 * 1024 * 1024, // 5MB
    });

    const handleRemove = () => {
        setPreview(null);
        if (onImageRemoved) {
            onImageRemoved();
        }
    };

    if (preview && !uploading) {
        return (
            <Card className={`relative overflow-hidden ${className}`}>
                <CardContent className="p-0">
                    <div className="relative">
                        <img
                            src={preview}
                            alt="Preview"
                            className={`w-full object-cover ${
                                type === 'background' ? 'h-48 md:h-64' : 'h-32'
                            }`}
                        />
                        <div className="absolute inset-0 bg-black/20" />
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={handleRemove}
                            className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/90 hover:bg-white"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                        <div className="absolute bottom-2 left-2">
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                                <p className="text-xs font-medium text-slate-700">
                                    {type === 'background' ? 'Background Image' : 'Content Image'}
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={className}>
            <CardContent className="p-6">
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                        isDragActive
                            ? 'border-slate-400 bg-slate-50'
                            : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                    } ${uploading ? 'pointer-events-none opacity-50' : ''}`}
                >
                    <input {...getInputProps()} />
                    
                    <div className="flex flex-col items-center gap-4">
                        {uploading ? (
                            <Loader2 className="h-12 w-12 text-slate-400 animate-spin" />
                        ) : (
                            <div className="flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full">
                                {isDragActive ? (
                                    <Upload className="h-8 w-8 text-slate-600" />
                                ) : (
                                    <ImageIcon className="h-8 w-8 text-slate-600" />
                                )}
                            </div>
                        )}
                        
                        <div>
                            <p className="text-sm font-medium text-slate-900 mb-1">
                                {uploading ? 'Mengupload...' : label}
                            </p>
                            <p className="text-xs text-slate-500">
                                {uploading ? 'Mohon tunggu sebentar' : description}
                            </p>
                            <p className="text-xs text-slate-400 mt-2">
                                JPEG, PNG, GIF, WebP (Max 5MB)
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
