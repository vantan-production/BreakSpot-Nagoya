<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table("shops", function (Blueprint $table) {
            // 画面のジャンルタブと同じ英語の名前を配列で持つ（例: ["coffee", "morning"]）
            $table->json("genres")->nullable();
        });
    }

    public function down(): void
    {
        Schema::table("shops", function (Blueprint $table) {
            $table->dropColumn("genres");
        });
    }
};
