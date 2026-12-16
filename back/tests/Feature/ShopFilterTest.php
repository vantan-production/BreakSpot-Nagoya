<?php

namespace Tests\Feature;

use Database\Seeders\ShopHourSeeder;
use Database\Seeders\ShopSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ShopFilterTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed([ShopSeeder::class, ShopHourSeeder::class]);
    }

    private function ids(string $query): array
    {
        return $this->getJson("/api/shop?$query")->assertOk()->json('data.*.id');
    }

    public function test_日付と滞在時間で絞り込む(): void
    {
        $this->assertCount(40, $this->ids(''));
        // 13 は平日11〜14時が休み、日曜は定休
        $this->assertContains(13, $this->ids('date=2026-12-14&staying_time=120&from_time=12:00'));
        $this->assertNotContains(13, $this->ids('date=2026-12-14&staying_time=120&from_time=15:30'));
        $this->assertNotContains(13, $this->ids('date=2026-12-20'));
        // 19 は第1・第3水曜が休み
        $this->assertNotContains(19, $this->ids('date=2026-12-16'));
        $this->assertContains(19, $this->ids('date=2026-12-09'));
    }

    public function test_形の違う条件は無視する(): void
    {
        $this->assertCount(40, $this->ids('date=2026-02-31'));
        $this->assertCount(40, $this->ids('date[]=1&staying_time[]=1'));
    }

    public function test_初期データを入れ直しても重複しない(): void
    {
        $count = DB::table('shop_hours')->count();
        $this->seed(ShopHourSeeder::class);
        $this->assertSame($count, DB::table('shop_hours')->count());
    }

    public function test_店の情報に営業時間が入る(): void
    {
        $this->getJson('/api/shop/13')->assertOk()->assertJsonCount(11, 'data.hours');
        $this->getJson('/api/shop/999')->assertNotFound();
    }
}
