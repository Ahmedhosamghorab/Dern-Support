<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;
/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Ticket>
 */
class TicketFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    // $table->id();
    // $table->enum("ticket_type" , ["individual" , "businesses"]);
    // $table->foreignId("user_id")->constrained("users" , "id")->onDelete("cascade");
    // $table->string("ticket_header");
    // $table->string("ticket_body");
    // $table->enum("ticket_status" , ["opened" , "in progress" , "canceld" , "done"]);
    // $table->timestamps();
    public function definition(): array
    {
        return [
            "ticket_type" => fake()->randomElement(["individual" , "businesses"]),
            "user_id" => User::inRandomOrder()->first(),
            "ticket_header" => fake()->name(),
            "ticket_body" => fake()->name(),
            "ticket_status" => fake()->randomElement(["opened" , "in progress" , "canceled" , "done"]),


        ];
    }
}
