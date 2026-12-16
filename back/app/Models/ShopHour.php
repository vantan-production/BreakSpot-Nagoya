<?php

namespace App\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

// 営業時間の1区切り。休憩のある日は、同じ曜日に2件以上になる
class ShopHour extends Model
{
    public const DAY = 24 * 60;

    public $timestamps = false;

    protected $casts = [
        'weeks' => 'array',
    ];

    protected $hidden = ['id', 'shop_id'];

    // その日に営業する区切りか。weeks があれば、その月の何回目の曜日かも見る
    public function appliesOn(CarbonImmutable $date): bool
    {
        return $this->day_of_week === $date->dayOfWeek
            && ($this->weeks === null || in_array(intdiv($date->day - 1, 7) + 1, $this->weeks, true));
    }

    public function opensMinute(): int
    {
        return self::toMinute($this->opens_at);
    }

    // 閉店が翌日になるときは、24時間を足した値
    public function closesMinute(): int
    {
        $closes = self::toMinute($this->closes_at);

        return $closes <= $this->opensMinute() ? $closes + self::DAY : $closes;
    }

    public static function toMinute(string $time): int
    {
        [$hour, $minute] = explode(':', $time);

        return (int) $hour * 60 + (int) $minute;
    }
}
