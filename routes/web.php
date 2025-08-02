<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\FolderController;
use App\Http\Controllers\TagController;
use App\Http\Controllers\ImageUploadController;
use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return redirect()->route('login');
});

// Auth routes
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');

// Protected routes
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Notes routes
    Route::resource('notes', NoteController::class);
    Route::patch('/notes/{note}/favorite', [NoteController::class, 'toggleFavorite'])->name('notes.favorite');
    
    // Folders routes
    Route::resource('folders', FolderController::class)->except(['show']);
    
    // Tags routes
    Route::resource('tags', TagController::class)->except(['show']);
    
    // Image upload routes
    Route::post('/upload/background', [ImageUploadController::class, 'uploadBackground'])->name('upload.background');
    Route::post('/upload/content', [ImageUploadController::class, 'uploadContent'])->name('upload.content');
    Route::delete('/upload/delete', [ImageUploadController::class, 'delete'])->name('upload.delete');
});
