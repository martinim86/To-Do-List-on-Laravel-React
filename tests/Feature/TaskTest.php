<?php

namespace Tests\Feature;

use App\Models\Task;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_shows_tasks(): void
    {
        Task::factory()->create(['title' => 'Купить молоко']);

        $this->get('/tasks')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Tasks/Index')
                ->has('tasks', 1)
                ->where('tasks.0.title', 'Купить молоко')
            );
    }

    public function test_can_create_task(): void
    {
        $this->post('/tasks', ['title' => 'Новая задача'])
            ->assertRedirect();

        $this->assertDatabaseHas('tasks', [
            'title' => 'Новая задача',
            'completed' => false,
        ]);
    }

    public function test_title_is_required(): void
    {
        $this->post('/tasks', ['title' => ''])
            ->assertSessionHasErrors('title');
    }

    public function test_can_toggle_task(): void
    {
        $task = Task::factory()->create(['completed' => false]);

        $this->patch("/tasks/{$task->id}", ['completed' => true])
            ->assertRedirect();

        $this->assertTrue($task->fresh()->completed);
    }

    public function test_can_delete_task(): void
    {
        $task = Task::factory()->create();

        $this->delete("/tasks/{$task->id}")->assertRedirect();

        $this->assertDatabaseMissing('tasks', ['id' => $task->id]);
    }
}