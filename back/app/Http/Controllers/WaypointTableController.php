<?php

namespace App\Http\Controllers;

use App\Models\Waypoint;
use Illuminate\Http\Request;

class WaypointTableController extends Controller
{
    // どの処理も、本人の旅行プランだけを対象にする（他人のものは 404）

    public function index(Request $request) {
        $validated = $request->validate(['travel_plan_id' => 'required|integer']);

        $waypoints = $request->user()->travelPlans()
            ->findOrFail($validated['travel_plan_id'])
            ->waypoints()
            ->with('shop:id,name,description,min_budget,opens_at,closes_at')
            ->get();

        return response()->json([
            "success" => true,
            "data" => [
                'time' => $waypoints->pluck('time'),
            ],
            "shop" => $waypoints->pluck('shop'),
        ]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'travel_plan_id' => 'required|integer',
            'shop_id' => 'required|integer|exists:shops,id',
            'time' => 'required|date_format:H:i,H:i:s',
        ]);

        $waypoint = $request->user()->travelPlans()
            ->findOrFail($validated['travel_plan_id'])
            ->waypoints()
            ->create($validated);

        return response()->json([
            "success" => true,
            "data" => ["id" => $waypoint->id],
        ], 201);
    }

    public function destroy(Request $request, int $id) {
        Waypoint::whereIn('travel_plan_id', $request->user()->travelPlans()->select('id'))
            ->findOrFail($id)
            ->delete();

        return response()->json(['success' => true]);
    }
}
