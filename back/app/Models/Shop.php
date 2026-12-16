<?php

namespace App\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

class Shop extends Model
{
    protected $casts = [
        "genres" => "array",
    ];

    public function images() {
        return $this->hasMany(Image::class);
    }

    public function hours() {
        return $this->hasMany(ShopHour::class)->orderBy('day_of_week')->orderBy('opens_at');
    }

    /**
     * その日に、続けて指定の分数だけ滞在できるか調べる。
     * 休憩をはさむ店は、休憩の前と後を別々に見る。
     *
     * @param  CarbonImmutable|null  $date  null のときは曜日を問わない
     * @param  int|null  $from  今の時刻（0時からの分数）。指定があれば、それより後だけを見る
     */
    public function canStay(?CarbonImmutable $date, int $minutes = 0, ?int $from = null): bool
    {
        foreach ($this->hours as $hour) {
            if ($date === null || $hour->appliesOn($date)) {
                $start = max($hour->opensMinute(), $from ?? 0);
                $end = $hour->closesMinute();
                if ($end > $start && $end - $start >= $minutes) {
                    return true;
                }
            }

            // 前の日の夜から続いている営業（18:00〜翌2:00 の店に、深夜1:00 に入るときなど）
            if ($date !== null && $from !== null && $hour->appliesOn($date->subDay())) {
                $end = $hour->closesMinute() - ShopHour::DAY;
                if ($end > $from && $end - $from >= $minutes) {
                    return true;
                }
            }
        }

        return false;
    }
}
