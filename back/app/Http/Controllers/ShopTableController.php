<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Shop;
use App\Models\ShopHour;
use Carbon\CarbonImmutable;

class ShopTableController extends Controller
{
    public function index(Request $request) {
        $query = Shop::with(['images:id,shop_id,image_url', 'hours'])
        ->select(
            'id',
            'is_cafe', 
            'name', 
            'description', 
            'genres',
            'min_budget', 
            'address',
            'phone_number',
            'latitude',
            'longitude',
            'google_place_id'
        );

        // 配列など、想定しない形の値は無視する
        $filters = array_filter($request->query(), 'is_scalar');

        if (isset($filters['min_budget'])) {
            $query->where('min_budget', '>=', (int)$filters['min_budget']);
        }
        if (isset($filters['max_budget'])) {
            $query->where(function($q) use ($filters) {
                $q->where('min_budget', '<=', (int)$filters['max_budget'])
                    ->orWhereNull('min_budget');
            });
        }

        if (isset($filters['genre']) && $filters['genre']) {
            $query->whereJsonContains('genres', $filters['genre']);
        }

        $shops = $query->get();

        $date = $this->parseDate($filters['date'] ?? null);
        if ($date !== null || isset($filters['staying_time'])) {
            $minutes = (int) ($filters['staying_time'] ?? 0);
            $from = $this->parseTime($filters['from_time'] ?? null);
            $shops = $shops->filter(fn (Shop $shop) => $shop->canStay($date, $minutes, $from))->values();
        }

        $shops->each(function ($shop) {
            $shop->image_urls = $shop->images->pluck('image_url');
            unset($shop->images);
        });

        return response()->json([
            "success" => true,
            "data" => $shops,
        ]);
    }

    public function show($id) {
        $shop = Shop::with(['images:id,shop_id,image_url', 'hours'])->find($id);
        if (!$shop){
            return response()->json([
                'success' => false,
                'message' => 'ショップ情報の取得に失敗しました。'
            ], 404);
        }
        
        // image_urlsに変換
        $shop->image_urls = $shop->images->pluck('image_url');
        unset($shop->images);
        
        return response()->json([
            'success' => true,
            'data' => $shop,
        ]);
    }

    // 「2026-12-16」の形だけを受け付ける。違う形なら null
    private function parseDate(mixed $value): ?CarbonImmutable
    {
        if (! preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', (string) $value, $m) || ! checkdate((int) $m[2], (int) $m[3], (int) $m[1])) {
            return null;
        }

        return CarbonImmutable::create((int) $m[1], (int) $m[2], (int) $m[3]);
    }

    // 「13:30」の形を、0時からの分数にする。違う形なら null
    private function parseTime(mixed $value): ?int
    {
        return preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', (string) $value) ? ShopHour::toMinute($value) : null;
    }
}
