<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call(ShopSeeder::class);
        $this->call(GooglePlaceSeeder::class);
        $this->call(UserSeeder::class);
        $this->call(BookmarkSeeder::class);
        $this->call(TravelPlanSeeder::class);
        $this->call(WaypointSeeder::class);
        $this->call(ImageSeeder::class);
    }
}
