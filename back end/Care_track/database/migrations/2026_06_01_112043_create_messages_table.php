<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {

            $table->id();

            // المحادثة التي تنتمي إليها الرسالة
            $table->foreignId('conversation_id')
                ->constrained('conversations')
                ->onDelete('cascade');

            // المستخدم الذي أرسل الرسالة
            $table->foreignId('sender_id')
                ->constrained('users')
                ->onDelete('cascade');

            // نص الرسالة
            $table->text('body')
                ->nullable();

            // الملف أو الصورة
            $table->string('attachment')
                ->nullable();

            // نوع الملف
            $table->string('attachment_type')
                ->nullable();

            // وقت قراءة الرسالة
            $table->timestamp('read_at')
                ->nullable();

            // وقت تعديل الرسالة
            $table->timestamp('edited_at')
                ->nullable();

            // حذف ناعم
            $table->softDeletes();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};