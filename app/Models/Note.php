<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Note extends Model
{
    protected $fillable = [
        'judul',
        'isi',
        'background_image',
        'is_favorit',
        'is_publik',
        'user_id',
        'folder_id',
    ];

    protected $casts = [
        'is_favorit' => 'boolean',
        'is_publik' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function folder(): BelongsTo
    {
        return $this->belongsTo(Folder::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class, 'note_tags');
    }

    public function sharedNotes(): HasMany
    {
        return $this->hasMany(SharedNote::class);
    }
}
