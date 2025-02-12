<?php

namespace App\Http\Controllers;
use App\Models\Ticket;
use App\Models\User;
use Hash;
use Illuminate\Http\Request;
use Validator;
use Carbon\Carbon;

class UserController extends Controller
{
    // public function count_users(){
    //     $today = Carbon::today();
    //     $count = User::count();
    //     $individual = User::where("role" , "individual")->count();
    //     $businesses = User::where("role" , "businesses")->count();
    //     $today_tickets = Ticket::where("created_at" ,$today )->count();
    //     return response()->json(["message" => "success" , "total_users" => $count , "individual_count" => $individual , "businesses_count" => $businesses , "today_tickets" => $today_tickets],200);

    // }
    public function all_users(){
        $users = User::all();
        if($users->isEmpty()){
            return response()->json(["message" => "success" , "users" => "there is no users"],404);
        }
        return response()->json(["message" => "success" , "users" => $users],200);
    }
    public function latest_users(){
        $latest_users = User::latest()->take(5)->get();
        if($latest_users->isEmpty()){
            return response()->json(["message" => "success" , "latest-users" => "there is no users"],404);
        }
        return response()->json(["message" => "success" , "latest-users" => $latest_users],200);
    }
    public function register(Request $request){
        $validator = Validator::make([
            "email" => $request->email,
            "name" => $request->name,
            "password" => $request->password,
            "role" => $request->role,
        ],[
            'email' => 'required|email|unique:users,email',
            "name" => "string|min:3|required",
            "password" => "min:6|required",
            "role" => "required|in:individual,businesses,admin",
        ]);
        if($validator->fails())
        {
            return response()->json(["status" => "fail" , "message" => $validator->errors()],400);
        }

        $user = User::create($request->all());
        return response()->json(["status" => "success" , "message" => "user created successfully" , "user" => $user]);
    }
    public function login(Request $request){
        $validator = Validator::make([
            "email" => $request->email,
            "password" => $request->password,
        ],[
            "email" => "email|required|exists:users,email",
            "password" => "min:6|required",
        ]);
        if($validator->fails())
        {
            return response()->json(["status" => "fail" , "message" => "wrong credentials"],400);
        }
        $user = User::where("email" , $request->email)->first();
        if(!Hash::check($request->password , $user->password)){
            return response()->json(["status" => "fail" , "message" => "wrong credentials"],400);
        }
        if($user->tokens->isNotEmpty() ){
            $user->tokens->each(function($token){
                $token->delete();
            });
        }
        // , Carbon::now()->timezone("Africa/Cairo")->addHours(1)
        $token = $user->createToken('access_token', ["*"])->plainTextToken;
        return response()->json([
            "status" => "success",
            "message" => "logged in successsfully",
            "user" => $user,
            "token" => $token
        ]);
    }
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json([
            "status" => "success",
            "message" => "You are logged out"
        ]);
    }
    public function show($id)
    {
        $user = User::where("id" , $id)->first();

        if($user){
            $user_tickets = $user->tickets;
            return response()->json(["status" => "success" , "user" => $user , "user_Tickets" => $user_tickets],200);
        }
        return response()->json(["status" => "success" , "message" => "no user found"],404);

    }
    public function user_data(){
        return response()->json(["status" => "success" , "user" => auth()->user()]);
    }
}
