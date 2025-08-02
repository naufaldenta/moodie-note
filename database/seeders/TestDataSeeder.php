<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Buat user test
        $user = \App\Models\User::create([
            'name' => 'Test User',
            'email' => 'test@moodie.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
        ]);

        // Buat folders
        $workFolder = \App\Models\Folder::create([
            'nama' => 'Pekerjaan',
            'warna' => '#3B82F6',
            'user_id' => $user->id,
        ]);

        $personalFolder = \App\Models\Folder::create([
            'nama' => 'Pribadi',
            'warna' => '#10B981',
            'user_id' => $user->id,
        ]);

        $ideaFolder = \App\Models\Folder::create([
            'nama' => 'Ide',
            'warna' => '#F59E0B',
            'user_id' => $user->id,
        ]);

        // Buat tags
        $urgentTag = \App\Models\Tag::create([
            'nama' => 'Urgent',
            'warna' => '#EF4444',
            'user_id' => $user->id,
        ]);

        $importantTag = \App\Models\Tag::create([
            'nama' => 'Penting',
            'warna' => '#F59E0B',
            'user_id' => $user->id,
        ]);

        $todoTag = \App\Models\Tag::create([
            'nama' => 'Todo',
            'warna' => '#3B82F6',
            'user_id' => $user->id,
        ]);

        // Buat notes
        $note1 = \App\Models\Note::create([
            'judul' => 'Rencana Meeting Project Alpha',
            'isi' => "Agenda meeting:\n1. Review progress minggu ini\n2. Diskusi kendala yang dihadapi\n3. Planning untuk minggu depan\n4. Resource allocation\n\nWaktu: Senin, 09:00 WIB\nLokasi: Ruang meeting lantai 3",
            'user_id' => $user->id,
            'folder_id' => $workFolder->id,
            'is_favorit' => true,
        ]);
        $note1->tags()->attach([$urgentTag->id, $importantTag->id]);

        $note2 = \App\Models\Note::create([
            'judul' => 'Ide Fitur Baru Aplikasi',
            'isi' => "Beberapa ide untuk pengembangan aplikasi:\n\n1. Dark mode toggle\n2. Export notes ke PDF\n3. Kolaborasi real-time\n4. Voice notes\n5. Smart categorization dengan AI\n6. Integration dengan calendar\n\nPerlu riset lebih lanjut untuk feasibility masing-masing fitur.",
            'user_id' => $user->id,
            'folder_id' => $ideaFolder->id,
        ]);
        $note2->tags()->attach([$todoTag->id]);

        $note3 = \App\Models\Note::create([
            'judul' => 'Resep Nasi Goreng Spesial',
            'isi' => "Bahan-bahan:\n- 2 piring nasi putih\n- 2 butir telur\n- 100gr udang\n- 2 siung bawang putih\n- 1 buah cabai merah\n- Kecap manis secukupnya\n- Garam dan merica\n\nCara membuat:\n1. Tumis bawang putih hingga harum\n2. Masukkan telur, orak-arik\n3. Tambahkan udang, masak hingga matang\n4. Masukkan nasi, aduk rata\n5. Tambahkan bumbu-bumbu\n6. Sajikan dengan kerupuk",
            'user_id' => $user->id,
            'folder_id' => $personalFolder->id,
            'is_favorit' => true,
        ]);

        $note4 = \App\Models\Note::create([
            'judul' => 'Checklist Liburan Akhir Tahun',
            'isi' => "To-do list sebelum liburan:\n\n✓ Book hotel di Yogyakarta\n✓ Beli tiket pesawat\n□ Cek cuaca dan siapkan pakaian\n□ Download maps offline\n□ Siapkan itinerary harian\n□ Booking transport lokal\n□ Cari rekomendasi kuliner\n□ Siapkan powerbank dan charger\n\nBudget: Rp 5.000.000\nTanggal: 25-30 Desember",
            'user_id' => $user->id,
            'folder_id' => $personalFolder->id,
        ]);
        $note4->tags()->attach([$todoTag->id, $importantTag->id]);

        $note5 = \App\Models\Note::create([
            'judul' => 'Learning Path Frontend Development',
            'isi' => "Roadmap belajar frontend development:\n\n1. HTML & CSS Fundamentals\n   - Semantic HTML\n   - CSS Grid & Flexbox\n   - Responsive design\n\n2. JavaScript\n   - ES6+ features\n   - DOM manipulation\n   - Async programming\n\n3. React.js\n   - Components & JSX\n   - State management\n   - Hooks\n   - Router\n\n4. Advanced Topics\n   - TypeScript\n   - Testing (Jest, React Testing Library)\n   - Build tools (Webpack, Vite)\n   - Performance optimization\n\nTarget selesai: 6 bulan",
            'user_id' => $user->id,
            'folder_id' => $ideaFolder->id,
        ]);
        $note5->tags()->attach([$todoTag->id]);

        $note6 = \App\Models\Note::create([
            'judul' => 'Quick Notes',
            'isi' => "- Beli susu di minimarket\n- Call dentist untuk appointment\n- Update CV\n- Backup data laptop\n- Ganti oli motor",
            'user_id' => $user->id,
        ]);
        $note6->tags()->attach([$todoTag->id]);
    }
}
