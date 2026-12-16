<?php

namespace Tests\Unit;

use App\Models\Shop;
use App\Models\ShopHour;
use Carbon\CarbonImmutable;
use PHPUnit\Framework\TestCase;

class ShopCanStayTest extends TestCase
{
    // [曜日, 開店, 閉店, 営業する週] の一覧から店を作る
    private function shop(array ...$rows): Shop
    {
        return (new Shop)->setRelation('hours', collect($rows)->map(
            fn ($row) => (new ShopHour)->forceFill([
                'day_of_week' => $row[0],
                'opens_at' => $row[1],
                'closes_at' => $row[2],
                'weeks' => $row[3] ?? null,
            ])
        ));
    }

    private function canStay(Shop $shop, string $date, int $minutes, ?string $from = null): bool
    {
        return $shop->canStay(CarbonImmutable::parse($date), $minutes, $from ? ShopHour::toMinute($from) : null);
    }

    public function test_休憩の前後を別々に数える(): void
    {
        $shop = $this->shop([1, '11:00', '15:00'], [1, '17:00', '19:00']); // 2026-12-14 は月曜

        $this->assertTrue($this->canStay($shop, '2026-12-14', 180));
        $this->assertFalse($this->canStay($shop, '2026-12-14', 300)); // 4時間と2時間を足さない
        $this->assertTrue($this->canStay($shop, '2026-12-14', 120, '14:30')); // 17時から
        $this->assertFalse($this->canStay($shop, '2026-12-14', 150, '14:30'));
    }

    public function test_定休日は出さない(): void
    {
        $shop = $this->shop([1, '11:00', '15:00']);

        $this->assertTrue($this->canStay($shop, '2026-12-14', 0));
        $this->assertFalse($this->canStay($shop, '2026-12-15', 0));
    }

    public function test_第1と第3の曜日だけ休む(): void
    {
        $shop = $this->shop([3, '09:00', '22:00', [2, 4, 5]]);

        $this->assertFalse($this->canStay($shop, '2026-12-02', 60)); // 第1水曜
        $this->assertTrue($this->canStay($shop, '2026-12-09', 60));  // 第2水曜
        $this->assertFalse($this->canStay($shop, '2026-12-16', 60)); // 第3水曜
        $this->assertTrue($this->canStay($shop, '2026-12-30', 60));  // 第5水曜
    }

    public function test_閉店が翌日になる店(): void
    {
        $shop = $this->shop([1, '18:00', '02:00']); // 月曜の夜だけ

        $this->assertTrue($this->canStay($shop, '2026-12-14', 180, '23:00'));
        $this->assertFalse($this->canStay($shop, '2026-12-14', 240, '23:00'));
        // 火曜の深夜1時は、月曜の営業の残り1時間
        $this->assertTrue($this->canStay($shop, '2026-12-15', 60, '01:00'));
        $this->assertFalse($this->canStay($shop, '2026-12-15', 90, '01:00'));
        $this->assertFalse($this->canStay($shop, '2026-12-15', 30, '03:00'));
    }

    public function test_0時に閉まる店と閉店後(): void
    {
        $shop = $this->shop([1, '11:00', '00:00']);

        $this->assertTrue($this->canStay($shop, '2026-12-14', 60, '23:00'));
        $this->assertFalse($this->canStay($shop, '2026-12-14', 90, '23:00'));
        $this->assertFalse($this->canStay($shop, '2026-12-15', 0, '00:00'));
    }

    public function test_日付がなければ曜日を問わない(): void
    {
        $shop = $this->shop([1, '11:00', '15:00']);

        $this->assertTrue($shop->canStay(null, 240));
        $this->assertFalse($shop->canStay(null, 241));
    }
}
