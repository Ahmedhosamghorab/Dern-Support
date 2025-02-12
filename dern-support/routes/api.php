<?php

use App\Events\testEvent;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\Admin;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\User;
use Carbon\Carbon;
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::controller(UserController::class)->group(function (){
    Route::post("register" , "register");
    Route::post("login" , "login");
    Route::post("logout" , "logout")->middleware("auth:sanctum");
    Route::get("dashboard/latest-users" , "latest_users");
    Route::get("dashboard/all-users" , "all_users");
    Route::get("dashboard/users/{id}","show");
    Route::post("user-data" , "user_data")->middleware("auth:sanctum");
    // Route::get("/dashboard/total-users " , "user_count")->middleware(["auth:sanctum" , Admin::class]);
});
Route::controller(TicketController::class)->group(function(){
    Route::post("open-ticket","store");
    Route::get("dashboard/tickets","index");
    Route::get("tickets","user_tickets");
    Route::get("tickets/{ticket}","show");
    Route::put("tickets/{ticket}","update");
});
Route::get('/dashboard/details', function (){
    $today = Carbon::today();
    $count = User::count();
    $individual = User::where("role", "individual")->count();
    $businesses = User::where("role", "businesses")->count();
    $today_tickets = Ticket::whereDate("created_at", $today)->count();
    return response()->json(["message" => "success" , "total_users" => $count , "individual_count" => $individual , "businesses_count" => $businesses , "today_tickets" => $today_tickets],200);

});
Route::controller(MessageController::class)->middleware("auth:sanctum")->group(function(){
    Route::post("send-message" , "store");
    Route::post("chat-messages" , "index");

});
//
