<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShopTableController;
use App\Http\Controllers\ShopGoogleController;
use App\Http\Controllers\TravelPlansTableController;
use App\Http\Controllers\WaypointTableController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BookmarkController;

Route::get('/shop', [ShopTableController::class, 'index']);
Route::get('/shop/{id}', [ShopTableController::class, 'show']);
Route::get('/shop/{id}/google', [ShopGoogleController::class, 'show'])->whereNumber('id');

Route::post('/user/register', [UserController::class, 'store']);
Route::post('/user/login', [UserController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [UserController::class, 'index']);
    Route::get('/bookmark', [BookmarkController::class, 'index']);
    Route::post('/bookmark/store', [BookmarkController::class, 'store']);

    Route::get('/travel_plan', [TravelPlansTableController::class, 'index']);
    Route::post('/travel_plan/store', [TravelPlansTableController::class, 'store']);
    Route::post('/travel_plan/{id}/del', [TravelPlansTableController::class, 'destroy'])->whereNumber('id');

    Route::post('/way_point', [WaypointTableController::class, 'index']);
    Route::post('/way_point/store', [WaypointTableController::class, 'store']);
    Route::post('/way_point/{id}/del', [WaypointTableController::class, 'destroy'])->whereNumber('id');
});
