import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { 
    Bold, 
    Italic, 
    List, 
    ListOrdered, 
    Link, 
    Image as ImageIcon,
    Type,
    Quote
} from 'lucide-react';
import ImageUpload from './ImageUpload';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export default function RichTextEditor({
    value,
    onChange,
    placeholder = 'Tulis catatan Anda...',
    className = ''
}: RichTextEditorProps) {
    const [showImageUpload, setShowImageUpload] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const insertText = (prefix: string, suffix: string = '') => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);
        
        const newText = value.substring(0, start) + 
                       prefix + selectedText + suffix + 
                       value.substring(end);
        
        onChange(newText);
        
        // Restore cursor position
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + prefix.length,
                start + prefix.length + selectedText.length
            );
        }, 0);
    };

    const insertImageMarkdown = (url: string) => {
        const imageMarkdown = `\n![Gambar](${url})\n`;
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const newText = value.substring(0, start) + 
                       imageMarkdown + 
                       value.substring(start);
        
        onChange(newText);
        setShowImageUpload(false);
        
        // Focus back to textarea
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + imageMarkdown.length,
                start + imageMarkdown.length
            );
        }, 0);
    };

    const formatButtons = [
        {
            icon: Bold,
            label: 'Bold',
            action: () => insertText('**', '**')
        },
        {
            icon: Italic,
            label: 'Italic',
            action: () => insertText('*', '*')
        },
        {
            icon: Type,
            label: 'Heading',
            action: () => insertText('## ')
        },
        {
            icon: Quote,
            label: 'Quote',
            action: () => insertText('> ')
        },
        {
            icon: List,
            label: 'Bullet List',
            action: () => insertText('- ')
        },
        {
            icon: ListOrdered,
            label: 'Numbered List',
            action: () => insertText('1. ')
        },
        {
            icon: Link,
            label: 'Link',
            action: () => insertText('[', '](url)')
        },
        {
            icon: ImageIcon,
            label: 'Insert Image',
            action: () => setShowImageUpload(true)
        }
    ];

    return (
        <Card className={className}>
            <CardContent className="p-0">
                {/* Toolbar */}
                <div className="border-b border-slate-200 p-3">
                    <div className="flex flex-wrap gap-1">
                        {formatButtons.map((button, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                size="sm"
                                onClick={button.action}
                                className="h-8 w-8 p-0 hover:bg-slate-100"
                                title={button.label}
                            >
                                <button.icon className="h-4 w-4" />
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Image Upload Modal */}
                {showImageUpload && (
                    <div className="border-b border-slate-200 p-4 bg-slate-50">
                        <div className="mb-3">
                            <h4 className="text-sm font-medium text-slate-900 mb-1">Upload Gambar ke Konten</h4>
                            <p className="text-xs text-slate-500">Gambar akan disisipkan ke dalam teks</p>
                        </div>
                        <ImageUpload
                            type="content"
                            onImageUploaded={insertImageMarkdown}
                            label="Upload Gambar"
                            description="Gambar akan disisipkan ke dalam catatan"
                            className="mb-3"
                        />
                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setShowImageUpload(false)}
                            >
                                Batal
                            </Button>
                        </div>
                    </div>
                )}

                {/* Editor */}
                <div className="p-4">
                    <Textarea
                        ref={textareaRef}
                        value={value}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
                        placeholder={placeholder}
                        className="min-h-[200px] border-0 p-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                        style={{ fontSize: '15px', lineHeight: '1.6' }}
                    />
                </div>

                {/* Help Text */}
                <div className="border-t border-slate-200 p-3 bg-slate-50">
                    <p className="text-xs text-slate-500">
                        Tips: Gunakan **bold**, *italic*, ## Heading, &gt; Quote, - List, [Link](url), ![Image](url)
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
