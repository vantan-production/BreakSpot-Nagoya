<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShopTableController;
use App\Http\Controllers\ShopGoogleController;

Route::get('/shop', [ShopTableController::class, 'index']);
Route::get('/shop/{id}', [ShopTableController::class, 'show']);
Route::get('/shop/{id}/google', [ShopGoogleController::class, 'show'])->whereNumber('id');
