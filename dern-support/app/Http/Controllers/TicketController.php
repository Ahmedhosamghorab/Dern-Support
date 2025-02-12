<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;
use Validator;

class TicketController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $tickets = Ticket::with('user')->orderByDesc("created_at")->get();  // Eager load the user associated with each ticket

        if ($tickets->isEmpty()) {
            return response()->json([
                "status" => "fail",
                "message" => "There are no tickets found"
            ]);
        }
        return response()->json([
            "status" => "success",
            "tickets" => $tickets->map(function ($ticket) {
                return [
                    'ticket' => $ticket,
                    'user' => $ticket->user
                ];
            })
        ]);
    }


    public function user_tickets()
    {
        $user = auth()->user();
        $tickets = $user->tickets;
        if ($tickets->isEmpty()) {
            return response()->json(["status" => "success", "tickets" => $tickets], 200);
        }
        return response()->json(["status" => "success", "message" => "no tickets found"]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = auth()->user();
        $user_role = $user->role;
        $user_id = $user->id;
        $ticket_statuses = ["opened", "in progress", "canceld", "done"];
        $validator = Validator::make($request->all(), [
            // "ticket_type" => "required|in:individual,businesses",
            "ticket_header" => "required|string",
            "ticket_body" => "required|string",
            // "ticket_status" => "required|in:".implode("," , $ticket_statuses),
            // "user_id" => "exists:users,id"

        ]);
        if ($validator->fails()) {
            return response()->json(["status" => "fail", "message" => $validator->errors()], 400);
        }
        $ticket = Ticket::create([
            "ticket_type" => $user_role,
            "ticket_header" => $request->ticket_header,
            "ticket_body" => $request->ticket_body,
            "ticket_status" => "opened",
            "user_id" => $user_id
        ]);
        return response()->json(["status" => "success", "message" => "ticket created successfully", "ticket" => $ticket], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $ticket = Ticket::where("id", $id)->first();
        if ($ticket) {
            return response()->json(["status" => "success", "ticket" => $ticket], 200);
        }
        return response()->json(["status" => "success", "message" => "no ticket found"], 200);

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ticket $ticket)
    {
        $ticket_statuses = ["opened", "in progress", "canceled", "done"];
        $validator = Validator::make($request->all(),
        ["ticket_status" => "string|required|in:".implode(",", $ticket_statuses)]);
        if($validator->fails()){
            return response()->json(["status" => "fail" , "message" => $validator->errors()],400);
        }
        if(!$ticket){
            return response()->json(["status" => "fail" , "message" => "no ticket found"]);
        }
        $ticket->update($request->all());
        return response()->json(["status" => "success" , "message" => "ticket updated successfully"]) ;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ticket $ticket)
    {
        //
    }
}
