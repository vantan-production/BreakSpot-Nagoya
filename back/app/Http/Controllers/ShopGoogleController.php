<?php

namespace App\Http\Controllers;

use App\Models\Shop;
use App\Services\GooglePlaces;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Request;

class ShopGoogleController extends Controller
{
    private const LANGUAGES = ['ja' => 'ja', 'en' => 'en', 'kr' => 'ko', 'cn' => 'zh-CN'];

    public function show(Request $request, GooglePlaces $places, int $id)
    {
        $placeId = Shop::find($id)?->google_place_id;
        $lang = $request->query('lang');
        $language = is_string($lang) ? (self::LANGUAGES[$lang] ?? 'ja') : 'ja';

        try {
            $data = $placeId ? $places->find($placeId, $language) : null;
        } catch (ConnectionException $e) {
            logger()->warning('Places API に接続できませんでした。');
            $data = null;
        }

        // 取得できないときは data を null で返し、画面側で登録済みの情報を表示する
        return response()
            ->json(['success' => $data !== null, 'data' => $data])
            ->header('Cache-Control', 'no-store');
    }
}
