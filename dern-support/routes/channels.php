<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});
Broadcast::channel('chat.{userId}.{receiverId}.{ticket_id}', function ($user, $userId, $receiverId , $ticket_id) {
    return $user->id == $userId || $user->id == $receiverId;
});

// Broadcast::channel('chat.{id}', function ($user, $id) {
//     return $user->id == $id;
// });
