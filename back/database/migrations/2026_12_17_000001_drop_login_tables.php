<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

// ログインと、ログインが前提だった機能の表を消す
return new class extends Migration
{
    public function up(): void
    {
        // ほかの表から参照されている表は、あとに消す
        foreach (['bookmark', 'waypoints', 'travel_plans', 'personal_access_tokens', 'password_reset_tokens', 'users'] as $table) {
            Schema::dropIfExists($table);
        }
    }

    public function down(): void
    {
        // 消した会員などのデータは戻せないので、何もしない
    }
};
