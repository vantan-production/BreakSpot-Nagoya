<?php

namespace Database\Seeders;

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
        $this->call(ShopSeeder::class);
        $this->call(ShopHourSeeder::class);
        $this->call(GooglePlaceSeeder::class);
        $this->call(ImageSeeder::class);
    }
}
