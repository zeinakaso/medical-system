<?php

namespace App\Http\Controllers\Api\Conversation;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use Illuminate\Http\Request;

class ConversationController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();

        $conversations = Conversation::with([
            'doctor.user',
            'patient.user',
            'lastMessage'
        ])
        ->where(function ($query) use ($user) {

            $query->whereHas('doctor', function ($q) use ($user) {
                $q->where('user_id', $user->id);
            })
            ->orWhereHas('patient', function ($q) use ($user) {
                $q->where('user_id', $user->id);
            });

        })
        ->orderByDesc('last_message_at')
        ->get()
        ->map(function ($conv) use ($user) {

            //  unread messages count
            $conv->unread_count = $conv->messages()
                ->whereNull('read_at')
                ->where('sender_id', '!=', $user->id)
                ->count();

            return $conv;
        });

        return response()->json([
            'data' => $conversations
        ]);
    }
}