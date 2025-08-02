<?php

namespace App\Http\Controllers;

use App\Models\Folder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class FolderController extends Controller
{
    use AuthorizesRequests;
    public function index()
    {
        $folders = Folder::where('user_id', auth()->id())
            ->withCount('notes')
            ->orderBy('nama')
            ->get();

        return Inertia::render('Folders/Index', [
            'folders' => $folders,
        ]);
    }

    public function create()
    {
        return Inertia::render('Folders/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'warna' => 'required|string|max:7',
        ]);

        Folder::create([
            'nama' => $request->nama,
            'warna' => $request->warna,
            'user_id' => auth()->id(),
        ]);

        return redirect()->route('folders.index')->with('success', 'Folder berhasil dibuat!');
    }

    public function edit(Folder $folder)
    {
        $this->authorize('update', $folder);

        return Inertia::render('Folders/Edit', [
            'folder' => $folder,
        ]);
    }

    public function update(Request $request, Folder $folder)
    {
        $this->authorize('update', $folder);

        $request->validate([
            'nama' => 'required|string|max:255',
            'warna' => 'required|string|max:7',
        ]);

        $folder->update([
            'nama' => $request->nama,
            'warna' => $request->warna,
        ]);

        return redirect()->route('folders.index')->with('success', 'Folder berhasil diperbarui!');
    }

    public function destroy(Folder $folder)
    {
        $this->authorize('delete', $folder);

        $folder->delete();

        return redirect()->route('folders.index')->with('success', 'Folder berhasil dihapus!');
    }
}
