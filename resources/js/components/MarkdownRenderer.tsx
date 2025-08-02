interface MarkdownRendererProps {
    content: string;
    className?: string;
}

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
    // Simple markdown parser for basic formatting
    const parseMarkdown = (text: string) => {
        let html = text;
        
        // Headers
        html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-slate-900 mt-6 mb-3">$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-slate-900 mt-8 mb-4">$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-slate-900 mt-8 mb-4">$1</h1>');
        
        // Bold and Italic
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>');
        html = html.replace(/\*(.*?)\*/g, '<em class="italic text-slate-700">$1</em>');
        
        // Code (inline)
        html = html.replace(/`(.*?)`/g, '<code class="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>');
        
        // Links
        html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">$1</a>');
        
        // Images
        html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="max-w-full h-auto rounded-lg shadow-sm my-4 mx-auto block" />');
        
        // Quotes
        html = html.replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-slate-300 pl-4 py-2 my-4 italic text-slate-600 bg-slate-50">$1</blockquote>');
        
        // Line breaks and paragraphs
        html = html.replace(/\n\n/g, '</p><p class="mb-4 text-slate-700 leading-relaxed">');
        html = html.replace(/\n/g, '<br />');
        
        // Wrap in paragraph if doesn't start with heading/list
        if (!html.startsWith('<h') && !html.startsWith('<ul') && !html.startsWith('<ol') && !html.startsWith('<blockquote')) {
            html = '<p class="mb-4 text-slate-700 leading-relaxed">' + html + '</p>';
        }
        
        return html;
    };

    if (!content || content.trim() === '') {
        return (
            <div className={`text-slate-500 italic ${className}`}>
                Tidak ada konten untuk ditampilkan.
            </div>
        );
    }

    return (
        <div 
            className={`prose prose-slate max-w-none ${className}`}
            dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
            style={{
                fontSize: '15px',
                lineHeight: '1.6'
            }}
        />
    );
}
