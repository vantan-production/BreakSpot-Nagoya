<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const DAYS = ['is_sun', 'is_mon', 'is_tue', 'is_wed', 'is_thu', 'is_fri', 'is_sat'];

    public function up(): void
    {
        Schema::create('shop_hours', function (Blueprint $table) {
            $table->id();
            $table->foreignId('shop_id')->constrained('shops')->cascadeOnDelete();
            // 0=日曜 〜 6=土曜。休憩のある日は、同じ曜日に2件入れる。行のない曜日は定休日
            $table->unsignedTinyInteger('day_of_week');
            // その月の何回目の曜日に営業するか（例: [2, 4, 5]）。毎週なら null
            $table->json('weeks')->nullable();
            $table->time('opens_at');
            // 開店より早い時刻は、翌日の閉店を表す
            $table->time('closes_at');
        });

        // 曜日や休憩で変わる時間を表せないため、shops の列は使わない
        Schema::table('shops', function (Blueprint $table) {
            $table->dropColumn(['opens_at', 'closes_at', ...self::DAYS]);
        });
    }

    public function down(): void
    {
        Schema::table('shops', function (Blueprint $table) {
            $table->time('opens_at')->default('00:00');
            $table->time('closes_at')->default('00:00');
            foreach (self::DAYS as $day) {
                $table->boolean($day)->default(true);
            }
        });

        Schema::dropIfExists('shop_hours');
    }
};
