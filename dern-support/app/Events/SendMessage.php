<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class SendMessage implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */
    public $message;
    public $user_id;
    public $receiver_id;
    public $ticket_id;
    public function __construct($message, $user_id, $receiver_id , $ticket_id)
    {
        $this->message = $message;
        $this->user_id = $user_id;
        $this->receiver_id = $receiver_id;
        $this->ticket_id = $ticket_id;

    }

    // public function broadcastWith()
    // {
    //     return [
    //         "message" => "df"
    //     ];
    // }
    public function broadcastOn()
    {
        return new PrivateChannel('chat.' . $this->user_id . '.' . $this->receiver_id . "." . $this->ticket_id);
    }
}
