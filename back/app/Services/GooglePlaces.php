<?php

namespace App\Services;

use Illuminate\Contracts\Cache\LockTimeoutException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class GooglePlaces
{
    private const BASE_URL = 'https://places.googleapis.com/v1/';

    private const FIELDS = [
        'displayName',
        'formattedAddress',
        'nationalPhoneNumber',
        'regularOpeningHours.weekdayDescriptions',
        'rating',
        'userRatingCount',
        'businessStatus',
        'googleMapsUri',
        'photos',
    ];

    /**
     * 店舗の情報と写真1枚を取得する。取得できないときは null。
     * Google の規約により、結果は保存もキャッシュもしない。
     */
    public function find(string $placeId, string $language): ?array
    {
        $key = config('services.google_places.key');
        if (! $key || ! $this->withinDailyLimit()) {
            return null;
        }

        $response = Http::timeout(8)
            ->withHeaders([
                'X-Goog-Api-Key' => $key,
                'X-Goog-FieldMask' => implode(',', self::FIELDS),
            ])
            ->get(self::BASE_URL.'places/'.rawurlencode($placeId), [
                'languageCode' => $language,
                'regionCode' => 'JP',
            ]);

        if (! $response->successful()) {
            logger()->warning('Places API の取得に失敗しました。', ['status' => $response->status()]);

            return null;
        }

        $place = $response->json();

        return [
            'name' => $place['displayName']['text'] ?? null,
            'address' => $place['formattedAddress'] ?? null,
            'phone_number' => $place['nationalPhoneNumber'] ?? null,
            'opening_hours' => $place['regularOpeningHours']['weekdayDescriptions'] ?? [],
            'rating' => $place['rating'] ?? null,
            'rating_count' => $place['userRatingCount'] ?? null,
            'business_status' => $place['businessStatus'] ?? null,
            'maps_url' => $place['googleMapsUri'] ?? null,
            'photo' => isset($place['photos'][0]) ? $this->photo($place['photos'][0], $key) : null,
        ];
    }

    private function photo(array $photo, string $key): ?array
    {
        // skipHttpRedirect を付けると、鍵を含まない画像の URL だけが返る
        try {
            $response = Http::timeout(8)
                ->withHeaders(['X-Goog-Api-Key' => $key])
                ->get(self::BASE_URL.$photo['name'].'/media', [
                    'maxWidthPx' => 600,
                    'skipHttpRedirect' => 'true',
                ]);
        } catch (ConnectionException $e) {
            // 写真だけ取れなかったときも、店舗の情報は返す
            logger()->warning('Places API の写真を取得できませんでした。');

            return null;
        }

        if (! $response->successful() || ! $response->json('photoUri')) {
            return null;
        }

        return [
            'url' => $response->json('photoUri'),
            // 撮影者は全員を表示する（Google の規約）
            'authors' => array_map(fn (array $author) => [
                'name' => $author['displayName'] ?? null,
                'url' => $author['uri'] ?? null,
            ], $photo['authorAttributions'] ?? []),
            'maps_url' => $photo['googleMapsUri'] ?? null,
        ];
    }

    /**
     * 無料枠（月1,000回）を超えないよう、1日の回数を制限する。
     * DB を毎晩作り直すデモ環境でも数え続けられるよう、ファイルに記録する。
     */
    private function withinDailyLimit(): bool
    {
        $cache = Cache::store('file');
        $counter = 'google-places:'.now('Asia/Tokyo')->toDateString();

        try {
            // 同時に来ても数え漏れないよう、1件ずつ数える
            return $cache->lock($counter.':lock', 5)->block(3, function () use ($cache, $counter) {
                $cache->add($counter, 0, now()->addDays(2));

                return $cache->increment($counter) <= config('services.google_places.daily_limit');
            });
        } catch (LockTimeoutException $e) {
            return false;
        }
    }
}
