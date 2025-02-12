<?php

namespace App\Http\Controllers;

use App\Events\SendMessage;
use App\Models\Message;
use Event;
use Illuminate\Http\Request;
use Validator;

class MessageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
{
    $userId = auth()->id(); // المستخدم الحالي
    $otherUserId = $request->user_id; // المستخدم الآخر
    $ticketId = $request->ticket_id; // تذكرة الدعم

    // جلب كل الرسائل بين المستخدمين الاثنين مع مراعاة تذكرة الدعم
    $messages = Message::where(function ($query) use ($userId, $otherUserId, $ticketId) {
            $query->where('sender_id', $userId)
                  ->where('receiver_id', $otherUserId)
                  ->where('ticket_id', $ticketId); // إضافة شرط تذكرة الدعم
        })
        ->orWhere(function ($query) use ($userId, $otherUserId, $ticketId) {
            $query->where('sender_id', $otherUserId)
                  ->where('receiver_id', $userId)
                  ->where('ticket_id', $ticketId); // إضافة شرط تذكرة الدعم
        })
        ->with(['sender', 'receiver']) // تحميل بيانات المرسل والمستلم
        ->orderBy('created_at', 'asc') // ترتيب الرسائل تصاعديًا حسب التاريخ
        ->get();

    return response()->json(["messages" => $messages]);
}


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make(
            ["receiver_id" => $request->receiver_id , "message" => $request->message , "ticket_id" => $request->ticket_id],
            [
                "receiver_id" => "required|exists:users,id",
                "message" => "required|string",
                "ticket_id" => "required|exists:tickets,id",


            ]
        );
        if($validator->fails()){
            return response()->json(["status" => "fail" , "message" => $validator->errors()]);
        }
        $message = Message::create([
            "sender_id" => auth()->user()->id,
            "receiver_id" => $request->receiver_id,
            "ticket_id" => $request->ticket_id,
            "message" => $request->message
        ]);
        event(new SendMessage($message , auth()->user()->id , $request->receiver_id , $request->ticket_id));
        return response()->json(["status" => "success" , "message" => $message]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Message $message)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Message $message)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Message $message)
    {
        //
    }
}
