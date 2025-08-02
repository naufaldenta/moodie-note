<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\Folder;
use App\Models\Tag;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class NoteController extends Controller
{
    use AuthorizesRequests;
    public function index(Request $request)
    {
        return redirect()->route('dashboard');
    }

    public function create()
    {
        $folders = Folder::where('user_id', auth()->id())->get();
        $tags = Tag::where('user_id', auth()->id())->get();

        return Inertia::render('Notes/Create', [
            'folders' => $folders,
            'tags' => $tags,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'nullable|string',
            'folder_id' => 'nullable|exists:folders,id',
            'tags' => 'array',
            'tags.*' => 'exists:tags,id',
        ]);

        $note = Note::create([
            'judul' => $request->judul,
            'isi' => $request->isi,
            'folder_id' => $request->folder_id,
            'user_id' => auth()->id(),
        ]);

        if ($request->tags) {
            $note->tags()->attach($request->tags);
        }

        return redirect()->route('dashboard')->with('success', 'Catatan berhasil dibuat!');
    }

    public function show(Note $note)
    {
        $this->authorize('view', $note);
        
        $note->load(['folder', 'tags', 'user']);
        
        return Inertia::render('Notes/Show', [
            'note' => $note,
        ]);
    }

    public function edit(Note $note)
    {
        $this->authorize('update', $note);

        $note->load(['folder', 'tags']);
        $folders = Folder::where('user_id', auth()->id())->get();
        $tags = Tag::where('user_id', auth()->id())->get();

        return Inertia::render('Notes/Edit', [
            'note' => $note,
            'folders' => $folders,
            'tags' => $tags,
        ]);
    }

    public function update(Request $request, Note $note)
    {
        $this->authorize('update', $note);

        $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'nullable|string',
            'folder_id' => 'nullable|exists:folders,id',
            'tags' => 'array',
            'tags.*' => 'exists:tags,id',
        ]);

        $note->update([
            'judul' => $request->judul,
            'isi' => $request->isi,
            'folder_id' => $request->folder_id,
        ]);

        if ($request->has('tags')) {
            $note->tags()->sync($request->tags);
        }

        return redirect()->route('notes.show', $note)->with('success', 'Catatan berhasil diperbarui!');
    }

    public function destroy(Note $note)
    {
        $this->authorize('delete', $note);

        $note->delete();

        return redirect()->route('dashboard')->with('success', 'Catatan berhasil dihapus!');
    }

    public function toggleFavorite(Note $note)
    {
        $this->authorize('update', $note);

        $note->update([
            'is_favorit' => !$note->is_favorit,
        ]);

        return back()->with('success', $note->is_favorit ? 'Ditambahkan ke favorit!' : 'Dihapus dari favorit!');
    }
}
