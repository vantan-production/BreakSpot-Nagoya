<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\Bookmark;
use App\Models\Shop;

class BookmarkController extends Controller
{
    public function index(Request $request) {

        try {

            /** @var User $user */
            $user = Auth::User();
            // 画像は shops ではなく images テーブルにあるので、まとめて読み込んで image_urls にする
            $bookmarks = $user->bookmarked()
                ->with('images:id,shop_id,image_url')
                ->select(
                    'shops.id',
                    'shops.is_cafe',
                    'shops.name',
                    'shops.description',
                    'shops.opens_at',
                    'shops.closes_at',
                    'shops.min_budget',
                    'shops.latitude',
                    'shops.longitude'
                )
                ->get()
                ->map(function ($shop) {
                    $shop->image_urls = $shop->images->pluck('image_url');
                    unset($shop->images, $shop->pivot);
                    return $shop;
                });

            return response()->json([
                "success" => true,
                "data" => $bookmarks,
            ]);
        } catch(\Exception $e) {
            report($e);
            return response()->json([
                "success" => false,
                "message" => "ブックマークの取得に失敗しました。",
            ], 500);

        }
    }

    public function store(Request $request) {
        // 入力の誤りは 422 で返す
        $validated = $request->validate([
            'shop_id' => 'required|integer|exists:shops,id',
        ]);

        try {
            $shop_id = $validated['shop_id'];
            /** @var User $user */
            $user = Auth::User();
            $user->bookmarked()->syncWithoutDetaching([$shop_id]); // 二重に登録しない
        } catch(\Exception $e) {
            report($e); // 詳しい内容はサーバーの記録だけに残す
            return response()->json([
                'success' => false,
                'message' => 'ブックマークの紐付けに失敗しました'
            ], 500);
        }

        return response()->json([
            'success' => true,
        ]);
    }
}
