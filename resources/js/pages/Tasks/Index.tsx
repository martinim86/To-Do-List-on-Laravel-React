import { Head, router, useForm } from '@inertiajs/react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { Task } from '@/types';

interface Props {
    tasks: Task[];
}

export default function TasksIndex({ tasks }: Props) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (!data.title.trim()) return;

        post('/tasks', {
            preserveScroll: true,
            onSuccess: () => {
                reset('title');
                toast.success('Задача добавлена');
            },
        });
    };

    const toggle = (task: Task) => {
        router.patch(
            `/tasks/${task.id}`,
            { completed: !task.completed },
            { preserveScroll: true },
        );
    };

    const remove = (task: Task) => {
        router.delete(`/tasks/${task.id}`, {
            preserveScroll: true,
            onSuccess: () => toast.success('Задача удалена'),
        });
    };

    const remaining = tasks.filter((t) => !t.completed).length;

    return (
        <AppLayout>
            <Head title="Список задач" />

            <div className="mx-auto w-full max-w-2xl px-4 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Список задач
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Осталось выполнить: {remaining} из {tasks.length}
                    </p>
                </div>

                <form onSubmit={submit} className="mb-6 flex gap-2">
                    <Input
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="Что нужно сделать?"
                        aria-invalid={!!errors.title}
                        autoFocus
                    />
                    <Button type="submit" disabled={processing || !data.title.trim()}>
                        <Plus className="mr-2 h-4 w-4" />
                        Добавить
                    </Button>
                </form>
                {errors.title && (
                    <p className="mb-4 text-sm text-destructive">{errors.title}</p>
                )}

                <ul className="space-y-2">
                    {tasks.length === 0 && (
                        <li className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                            Пока нет задач. Добавь первую!
                        </li>
                    )}

                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            className="group flex items-center gap-3 rounded-lg border bg-card px-4 py-3 transition-colors hover:bg-accent/50"
                        >
                            <Checkbox
                                checked={task.completed}
                                onCheckedChange={() => toggle(task)}
                                aria-label="Отметить выполненной"
                                className="border-white data-[state=checked]:bg-white data-[state=checked]:text-black"
                            />
                            <span
                                className={
                                    'flex-1 text-sm ' +
                                    (task.completed
                                        ? 'text-muted-foreground line-through'
                                        : '')
                                }
                            >
                                {task.title}
                            </span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => remove(task)}
                                aria-label="Удалить задачу"
                                className="opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                            >
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </li>
                    ))}
                </ul>

                {tasks.length > 0 && tasks.every((t) => t.completed) && (
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-600">
                        <Check className="h-4 w-4" />
                        Все задачи выполнены!
                    </div>
                )}
            </div>
        </AppLayout>
    );
}