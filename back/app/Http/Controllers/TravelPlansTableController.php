<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TravelPlansTableController extends Controller
{
    public function index(Request $request) {
        $travelPlans = $request->user()->travelPlans()->select(
            'id',
            'budget',
            'staying_time',
            'stay_at'
            )->get();

        return response()->json([
            "success" => true,
            "data" => $travelPlans,
        ]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'budget' => 'required|integer|min:0',
            'staying_time' => 'required|integer|min:0',
            'stay_at' => 'required|date_format:H:i,H:i:s',
        ]);

        $travelPlan = $request->user()->travelPlans()->create($validated);

        return response()->json([
            'success' => true,
            'data' => ['id' => $travelPlan->id],
        ], 201);
    }

    public function destroy(Request $request, int $id) {
        // 本人のプランだけを対象にする（他人のものは 404）
        $request->user()->travelPlans()->findOrFail($id)->delete();

        return response()->json(['success' => true]);
    }
}
