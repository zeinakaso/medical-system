<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Conversation extends Model
{
    protected $fillable = [
        'doctor_id',
        'patient_id',
        'last_message_at',
    ];

    /**
     * الطبيب صاحب المحادثة
     */
    public function doctor(): BelongsTo
    {
        return $this->belongsTo(Doctor::class);
    }

    /**
     * المريض صاحب المحادثة
     */
    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    /**
     * الرسائل داخل المحادثة
     */
    public function messages(): HasMany
    {
        return $this->hasMany(Message::class);
    }
   
    public function lastMessage()
{
    return $this->hasOne(Message::class)->latestOfMany();
}
}