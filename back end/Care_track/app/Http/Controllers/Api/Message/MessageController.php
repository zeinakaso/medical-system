<?php

namespace App\Http\Controllers\Api\Message;

use App\Http\Controllers\Controller;
use Carbon\Carbon;
use App\Models\Message;
use App\Models\Conversation;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    /**
     * جلب كل الرسائل داخل محادثة واحدة
     */
    public function index($conversationId)
    {
        $user = auth()->user();

        $conversation = Conversation::where('id', $conversationId)
            ->where(function ($q) use ($user) {
                $q->whereHas('doctor', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                })
                ->orWhereHas('patient', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                });
            })
            ->first();

        if (!$conversation) {
            return response()->json([
                'message' => 'Unauthorized or conversation not found'
            ], 403);
        }

        $messages = $conversation->messages()
            ->with('sender')
            ->orderBy('id', 'asc')
            ->get()
            ->map(function ($msg) {
                return [
                    'id' => $msg->id,
                    'conversation_id' => $msg->conversation_id,
                    'sender_id' => $msg->sender_id,
                    'body' => $msg->body,
                    'attachment' => $msg->attachment
                        ? asset('storage/' . $msg->attachment)
                        : null,
                    'attachment_type' => $msg->attachment_type,
                    'read_at' => $msg->read_at,
                    'edited_at' => $msg->edited_at,
                    'created_at' => $msg->created_at,
                    'sender' => $msg->sender,
                ];
            });

        return response()->json([
            'data' => $messages
        ]);
    }

    /**
     * إرسال رسالة (نص + ملف + صورة)
     */
    public function store(Request $request, $conversationId)
    {
        $user = auth()->user();

        $request->validate([
            'body' => 'nullable|string',
            'attachment' => 'nullable|file|max:10240', // 10MB
        ]);

        $conversation = Conversation::where('id', $conversationId)
            ->where(function ($q) use ($user) {
                $q->whereHas('doctor', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                })
                ->orWhereHas('patient', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                });
            })
            ->first();

        if (!$conversation) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        // =========================
        // رفع الملف
        // =========================
        $attachmentPath = null;
        $attachmentType = null;

        if ($request->hasFile('attachment')) {
            $file = $request->file('attachment');

            $attachmentPath = $file->store('messages', 'public');

            $mime = $file->getMimeType();

            if (str_contains($mime, 'image')) {
                $attachmentType = 'image';
            } elseif (str_contains($mime, 'video')) {
                $attachmentType = 'video';
            } else {
                $attachmentType = 'file';
            }
        }

        // =========================
        // إنشاء الرسالة
        // =========================
        $message = Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => $user->id,
            'body' => $request->body,
            'attachment' => $attachmentPath,
            'attachment_type' => $attachmentType,
        ]);

        // realtime broadcast
        event(new \App\Events\MessageSent($message->load('sender')));

        $conversation->update([
            'last_message_at' => now()
        ]);

        return response()->json([
            'data' => [
                'id' => $message->id,
                'conversation_id' => $message->conversation_id,
                'sender_id' => $message->sender_id,
                'body' => $message->body,
                'attachment' => $message->attachment
                    ? asset('storage/' . $message->attachment)
                    : null,
                'attachment_type' => $message->attachment_type,
                'created_at' => $message->created_at,
                'sender' => $message->sender,
            ]
        ]);
    }

    /**
     * تعديل رسالة
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'body' => 'required|string'
        ]);

        $message = Message::findOrFail($id);

        if ($message->sender_id !== auth()->id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($message->deleted_at) {
            return response()->json(['message' => 'Message already deleted'], 410);
        }

        $message->update([
            'body' => $request->body,
            'edited_at' => now()
        ]);

        event(new \App\Events\MessageUpdated($message->load('sender')));

        return response()->json([
            'data' => $message->load('sender')
        ]);
    }

    /**
     * حذف رسالة (Soft Delete)
     */
    public function destroy($id)
    {
        $message = Message::findOrFail($id);

        if ($message->sender_id !== auth()->id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $messageId = $message->id;
        $conversationId = $message->conversation_id;

        $message->delete();

        event(new \App\Events\MessageDeleted([
            'id' => $messageId,
            'conversation_id' => $conversationId
        ]));

        return response()->json([
            'message' => 'Message deleted successfully',
            'id' => $messageId
        ]);
    }

    /**
     * عدد الرسائل غير المقروءة
     */
    public function unreadCount($conversationId)
    {
        $user = auth()->user();

        $conversation = Conversation::where('id', $conversationId)
            ->where(function ($q) use ($user) {
                $q->whereHas('doctor', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                })
                ->orWhereHas('patient', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                });
            })
            ->first();

        if (!$conversation) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $count = $conversation->messages()
            ->whereNull('read_at')
            ->where('sender_id', '!=', $user->id)
            ->count();

        return response()->json([
            'unread_count' => $count
        ]);
    }

    /**
     * mark as read
     */
    public function markAsRead($conversationId)
    {
        $user = auth()->user();

        $conversation = Conversation::where('id', $conversationId)
            ->where(function ($q) use ($user) {
                $q->whereHas('doctor', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                })
                ->orWhereHas('patient', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                });
            })
            ->first();

        if (!$conversation) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        Message::where('conversation_id', $conversation->id)
            ->whereNull('read_at')
            ->where('sender_id', '!=', $user->id)
            ->update([
                'read_at' => Carbon::now()
            ]);

        return response()->json([
            'message' => 'Messages marked as read'
        ]);
    }
}