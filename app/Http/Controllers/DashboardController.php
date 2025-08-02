<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\Folder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        $notes = Note::where('user_id', $user->id)
            ->with(['folder', 'tags'])
            ->when($request->search, function($query, $search) {
                $query->where('judul', 'like', "%{$search}%")
                      ->orWhere('isi', 'like', "%{$search}%");
            })
            ->when($request->folder_id, function($query, $folderId) {
                $query->where('folder_id', $folderId);
            })
            ->when($request->favorit, function($query) {
                $query->where('is_favorit', true);
            })
            ->orderBy('updated_at', 'desc')
            ->paginate(12);

        $folders = Folder::where('user_id', $user->id)
            ->withCount('notes')
            ->get();

        return Inertia::render('Dashboard', [
            'notes' => $notes,
            'folders' => $folders,
            'filters' => $request->only(['search', 'folder_id', 'favorit']),
        ]);
    }
}
