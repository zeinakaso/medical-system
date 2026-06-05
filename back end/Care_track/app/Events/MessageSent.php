<?php

namespace App\Events;

use App\Models\Message;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class MessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $message;

    public function __construct(Message $message)
{
    $this->message = $message->load('sender');

    \Log::info('🔥 MessageSent Event Fired', [
        'message_id' => $this->message->id,
        'conversation_id' => $this->message->conversation_id,
    ]);
}

    public function broadcastOn(): array
{
    return [
        new Channel('conversation.' . $this->message->conversation_id),
    ];
}

public function broadcastWith()
{
    return [
        'message' => $this->message->load('sender'),
        'conversation_id' => $this->message->conversation_id,
    ];
}

    public function broadcastAs(): string
    {
        return 'message.sent';
    }
}